export type EnemyPressureState = 'standoff' | 'enemyAdvantage' | 'pursuit' | 'playerPush';
export type EnemyDefenseRole = 'melee' | 'ranged' | 'mobile' | 'tank' | 'siege';
export type EnemyThreatProfile = 'none' | 'meleeBreakthrough' | 'rangedBombardment' | 'mobileRaid';

export const ENEMY_PRESSURE_BOOST = 1.08;

export interface EnemyPressureUnit {
    team: 'player' | 'enemy';
    tier: number;
    hp: number;
    maxHp: number;
    x: number;
    role?: EnemyDefenseRole;
}

export interface EnemyPressureConfig {
    playerBaseX: number;
    enemyBaseX: number;
    deepPushDistance: number;
}

export interface EnemySpawnPlanInput {
    era: 1 | 2 | 3;
    state: EnemyPressureState;
    requestedWaveUnits: number;
    speedEraMode?: boolean;
    phaseCap: number;
    playerCount: number;
    highThreatPlayerCount?: number;
    playerCombatValue?: number;
}

export interface EnemySpawnPlan {
    intervalMultiplier: number;
    waveSizeLimit: number;
    activeCap: number;
    /** 本波普通兵的战力预算，不扣除在场部队，也不随玩家当前兵力变化。 */
    combatValueCap: number;
}

export interface EnemyDefensePlanInput {
    state: EnemyPressureState;
    playerUnits: EnemyPressureUnit[];
    enemyBaseX: number;
    availableCapacity: number;
    affordableUnits: number;
}

export interface EnemyDefensePlan {
    active: boolean;
    highThreatPlayerCount: number;
    minimumUnits: number;
    waveSize: number;
    roles: EnemyDefenseRole[];
    threatProfile: EnemyThreatProfile;
}

export interface EnemyPressureMemory {
    state: EnemyPressureState;
    candidateState: EnemyPressureState;
    candidateSeconds: number;
}

export interface EnemyWaveBudgetInput {
    plannedTiers: number[];
    baseCosts: number[];
    food: number;
    combatValueCapacity: number;
    fallbackTier: number;
    minimumUnits: number;
    era?: 1 | 2 | 3;
}

export interface EnemyWaveBudgetResult {
    tiers: number[];
    costs: number[];
    totalCost: number;
    totalCombatValue: number;
    downgradedUnits: number;
}

export interface EnemyEraAdvanceInput {
    enemyEra: 1 | 2 | 3;
    playerProgressRatio?: number;
    enemyProgressRatio?: number;
    advanceProgressTarget?: number;
    playerEra?: 1 | 2 | 3;
}

export function canEnemyAdvanceEra(input: EnemyEraAdvanceInput): boolean {
    if (input.enemyEra >= 3 || input.enemyEra > (input.playerEra ?? 3)) {
        return false;
    }
    const progressRatio = Math.max(
        input.playerProgressRatio ?? 0,
        input.enemyProgressRatio ?? 0,
    );
    const progressTarget = Math.max(0.8, Math.min(1.1, input.advanceProgressTarget ?? 0.8));
    return progressRatio + Number.EPSILON >= progressTarget;
}

export function resolveEnemySpawnPlan(input: EnemySpawnPlanInput): EnemySpawnPlan {
    const state = input.speedEraMode && input.era === 3 && input.state === 'playerPush'
        ? 'standoff' : input.state;
    const finalEra = input.era === 3;
    const defending = state === 'playerPush';
    const ahead = state === 'enemyAdvantage' || state === 'pursuit';
    // 场面容量只由敌方时代阶段决定，玩家刚被清场不会把增援额度一起清掉。
    const activeCap = Math.max(5, Math.min(8, input.phaseCap));
    const normalWaveValue = input.era === 1 ? 6.5 : input.era === 2 ? 7 : 8.5;
    // 优势时派较轻的两兵组，守家时允许更强的编队；仅约束新的一波。
    const combatValueCap = ahead ? (input.era === 1 ? 3.4 : 3.6)
        : normalWaveValue + (defending ? 2 : 0);
    const statePace = state === 'pursuit' ? 1.15
        : state === 'enemyAdvantage' ? 1.1
        : defending ? 0.85 : 1;
    return {
        intervalMultiplier: (finalEra ? 0.92 : 1) * statePace,
        waveSizeLimit: Math.max(0, Math.min(input.requestedWaveUnits, ahead ? 2 : 4)),
        activeCap,
        combatValueCap: Number(combatValueCap.toFixed(2)),
    };
}

export function resolveEnemyWaveCooldown(
    baseInterval: number,
    intervalMultiplier: number,
    queuedReleaseUnits: number,
    releaseDelay: number,
): number {
    const fullInterval = Math.max(0, baseInterval) * Math.max(0, intervalMultiplier);
    const queuedReleaseTime = Math.max(0, queuedReleaseUnits) * Math.max(0, releaseDelay);
    return Math.max(0, fullInterval - queuedReleaseTime);
}

export function resolveEnemyWaveReleaseDelay(baseReleaseDelay: number): number {
    return Math.max(0, baseReleaseDelay) * 0.5;
}

const HIGH_THREAT_TIERS = new Set<number>([5, 10, 15, 104, 204, 206, 304]);

export function countHighThreatPlayerUnits(units: EnemyPressureUnit[]): number {
    return units.filter((unit) => unit.team === 'player'
        && unit.hp > 0
        && HIGH_THREAT_TIERS.has(unit.tier)).length;
}

export function resolveEnemyDefensePlan(input: EnemyDefensePlanInput): EnemyDefensePlan {
    const players = input.playerUnits.filter((unit) => unit.team === 'player' && unit.hp > 0);
    const highThreatPlayers = players.filter((unit) => HIGH_THREAT_TIERS.has(unit.tier));
    const highThreatPlayerCount = highThreatPlayers.length;
    const highThreatNearBase = highThreatPlayers.some((unit) => unit.x >= input.enemyBaseX - (unit.tier === 104 ? 800 : 1250));
    const openingRaiders = players.filter((unit) => unit.tier === 3);
    const openingMobileRaid = openingRaiders.length >= 2
        || openingRaiders.some((unit) => unit.x >= input.enemyBaseX - 1250);
    const nestThreat = players.some((unit) => unit.x >= input.enemyBaseX - 300);
    const active = input.state === 'playerPush' || highThreatNearBase || openingMobileRaid || nestThreat;

    if (!active) {
        return {
            active: false,
            highThreatPlayerCount,
            minimumUnits: 1,
            waveSize: 0,
            roles: [],
            threatProfile: 'none',
        };
    }

    const rangedPressure = players.filter((unit) => unit.role === 'ranged' || unit.role === 'siege').length;
    const meleePressure = players.filter((unit) => unit.role === 'melee' || unit.role === 'tank').length;
    const primaryHighThreat = [...highThreatPlayers]
        .sort((left, right) => enemyUnitCombatValue(right.tier) - enemyUnitCombatValue(left.tier))[0];
    const threatProfile: EnemyThreatProfile = !primaryHighThreat
        ? openingMobileRaid ? 'mobileRaid' : 'none'
        : primaryHighThreat.role === 'ranged' || primaryHighThreat.role === 'siege'
            ? 'rangedBombardment'
            : primaryHighThreat.role === 'mobile'
                ? 'mobileRaid'
                : 'meleeBreakthrough';
    const meleeCounterRoles: EnemyDefenseRole[] = primaryHighThreat?.tier === 204
        ? ['tank', 'ranged', 'tank', 'siege']
        : ['tank', 'ranged', 'ranged', 'siege'];
    const roles: EnemyDefenseRole[] = threatProfile === 'meleeBreakthrough'
        ? meleeCounterRoles
        : threatProfile === 'rangedBombardment'
            ? ['mobile', 'tank', 'mobile', 'ranged']
            : threatProfile === 'mobileRaid'
                ? openingMobileRaid && !primaryHighThreat
                    ? ['tank', 'ranged', 'melee', 'ranged']
                    : ['tank', 'melee', 'tank', 'ranged']
        : rangedPressure > meleePressure
            ? ['tank', 'mobile', 'melee', 'ranged']
            : ['tank', 'ranged', 'melee', 'mobile'];
    const minimumUnits = 1;
    const possibleUnits = Math.max(
        0,
        Math.min(roles.length, input.availableCapacity, input.affordableUnits),
    );

    return {
        active: true,
        highThreatPlayerCount,
        minimumUnits,
        waveSize: possibleUnits >= minimumUnits ? possibleUnits : 0,
        roles,
        threatProfile,
    };
}

export const TIER_PRESSURE_VALUES: Record<number, number> = {
    1: 1,
    2: 1.15,
    3: 1.6,
    4: 2.4,
    5: 3.0,
    6: 1.0,
    7: 1.25,
    8: 1.55,
    9: 2.7,
    10: 3.4,
    101: 1.8,
    102: 1.8,
    103: 1.8,
    104: 4.6,
    201: 1.9,
    202: 2.2,
    203: 1.8,
    204: 8.6,
    205: 2.8,
    206: 6.4,
    11: 1.0,
    12: 1.2,
    13: 1.65,
    14: 2.55,
    15: 1.8,
    301: 1.8,
    302: 2.0,
    303: 2.1,
    304: 8.8,
    401: 4.5,
    402: 0, // 控制型隐藏单位本身不攻击。
    403: 3.8,
};

// 普通高阶兵也要多付粮；稀有合成结果需要长期积攒，不能按普通兵批发。
const TIER_FOOD_MULTIPLIERS: Record<number, number> = {
    1: 1, 2: 1.2, 3: 1.55, 4: 2, 5: 2.5,
    6: 1, 7: 1.2, 8: 1.55, 9: 2, 10: 2.5,
    11: 1, 12: 1.2, 13: 1.55, 14: 2, 15: 1.8,
    101: 1.35, 102: 1.8, 103: 2.6, 104: 8,
    201: 1.35, 202: 1.8, 203: 2.6, 204: 12, 205: 2.6, 206: 10,
    301: 1.35, 302: 1.8, 303: 3.5, 304: 16,
};

function tierEra(tier: number): 1 | 2 | 3 {
    return tier >= 300 || (tier >= 11 && tier <= 15) ? 3
        : tier >= 200 || (tier >= 6 && tier <= 10) ? 2 : 1;
}

const ERA_PRESSURE_SCALE = { 1: 1, 2: 2.2, 3: 4 };

export function enemyTierFoodMultiplier(tier: number): number {
    return TIER_FOOD_MULTIPLIERS[tier] ?? 1;
}

export function resolveEnemyUnitFoodCost(baseCost: number, tier: number): number {
    return Math.max(1, Math.ceil(Math.max(0, baseCost) * enemyTierFoodMultiplier(tier)));
}

export function enemyUnitCombatValue(tier: number, healthRatio = 1, referenceEra?: 1 | 2 | 3): number {
    const baseValue = TIER_PRESSURE_VALUES[tier] ?? 1;
    const boundedHealthRatio = Math.max(0.35, Math.min(1, healthRatio));
    const eraScale = referenceEra === undefined ? 1
        : ERA_PRESSURE_SCALE[tierEra(tier)] / ERA_PRESSURE_SCALE[referenceEra];
    return baseValue * eraScale * (0.35 + boundedHealthRatio * 0.65);
}

function pressureValue(unit: EnemyPressureUnit, referenceEra?: 1 | 2 | 3): number {
    return enemyUnitCombatValue(unit.tier, unit.hp / Math.max(1, unit.maxHp), referenceEra);
}

export function sumEnemyCombatValue(
    units: EnemyPressureUnit[],
    team?: EnemyPressureUnit['team'],
    referenceEra?: 1 | 2 | 3,
): number {
    return units
        .filter((unit) => unit.hp > 0 && (team === undefined || unit.team === team))
        .reduce((sum, unit) => sum + pressureValue(unit, referenceEra), 0);
}

export function fitEnemyWaveToBudget(input: EnemyWaveBudgetInput): EnemyWaveBudgetResult {
    const tiers: number[] = [];
    const costs: number[] = [];
    let totalCost = 0;
    let totalCombatValue = 0;
    let downgradedUnits = 0;

    for (let index = 0; index < input.plannedTiers.length; index += 1) {
        const plannedTier = input.plannedTiers[index];
        const baseCost = input.baseCosts[index] ?? input.baseCosts[input.baseCosts.length - 1] ?? 1;
        const candidates = plannedTier === input.fallbackTier
            ? [plannedTier]
            : [plannedTier, input.fallbackTier];
        const remainingSlots = input.plannedTiers.length - index - 1;
        const reservedUnits = Math.max(0, input.minimumUnits - tiers.length - 1);
        const fallbackCosts = Array.from({ length: remainingSlots }, (unused, offset) =>
            resolveEnemyUnitFoodCost(
                input.baseCosts[index + offset + 1] ?? input.baseCosts[input.baseCosts.length - 1] ?? 1,
                input.fallbackTier,
            )).sort((left, right) => left - right);
        const reservedCost = fallbackCosts.slice(0, reservedUnits).reduce((sum, cost) => sum + cost, 0);
        const reservedCombatValue = reservedUnits * enemyUnitCombatValue(input.fallbackTier, 1, input.era);
        const selectedTier = candidates.find((tier) => {
            const cost = resolveEnemyUnitFoodCost(baseCost, tier);
            const combatValue = enemyUnitCombatValue(tier, 1, input.era);
            return totalCost + cost <= input.food
                && totalCombatValue + combatValue <= input.combatValueCapacity + 0.001
                && totalCost + cost + reservedCost <= input.food
                && totalCombatValue + combatValue + reservedCombatValue
                    <= input.combatValueCapacity + 0.001;
        });
        if (selectedTier === undefined) {
            continue;
        }
        const cost = resolveEnemyUnitFoodCost(baseCost, selectedTier);
        tiers.push(selectedTier);
        costs.push(cost);
        totalCost += cost;
        totalCombatValue += enemyUnitCombatValue(selectedTier, 1, input.era);
        if (selectedTier !== plannedTier) {
            downgradedUnits += 1;
        }
    }

    if (tiers.length < Math.max(0, input.minimumUnits)) {
        return {
            tiers: [],
            costs: [],
            totalCost: 0,
            totalCombatValue: 0,
            downgradedUnits: 0,
        };
    }

    return {
        tiers,
        costs,
        totalCost,
        totalCombatValue: Number(totalCombatValue.toFixed(3)),
        downgradedUnits,
    };
}

export function stabilizeEnemyPressureState(
    memory: EnemyPressureMemory,
    observedState: EnemyPressureState,
    dt: number,
): EnemyPressureMemory {
    if (observedState === memory.state) {
        return {
            state: memory.state,
            candidateState: memory.state,
            candidateSeconds: 0,
        };
    }
    const candidateSeconds = observedState === memory.candidateState
        ? memory.candidateSeconds + Math.max(0, dt)
        : Math.max(0, dt);
    const confirmationSeconds = observedState === 'standoff'
        ? 2.8
        : observedState === 'playerPush'
            ? 1.6
            : 2.0;
    if (candidateSeconds < confirmationSeconds) {
        return {
            state: memory.state,
            candidateState: observedState,
            candidateSeconds,
        };
    }
    return {
        state: observedState,
        candidateState: observedState,
        candidateSeconds: 0,
    };
}

export function resolveEnemyPressureState(
    units: EnemyPressureUnit[],
    config: EnemyPressureConfig,
    previousState: EnemyPressureState = 'standoff',
): EnemyPressureState {
    const referenceEra = units.reduce<1 | 2 | 3>((era, unit) => unit.hp > 0 ? Math.max(era, tierEra(unit.tier)) as 1 | 2 | 3 : era, 1);
    let playerCount = 0;
    let enemyCount = 0;
    let playerStrength = 0;
    let enemyStrength = 0;
    let enemyFront = config.enemyBaseX;
    let playerFront = config.playerBaseX;
    for (const unit of units) {
        if (unit.hp <= 0) continue;
        if (unit.team === 'player') {
            playerCount += 1;
            playerStrength += pressureValue(unit, referenceEra);
            playerFront = playerCount === 1 ? unit.x : Math.max(playerFront, unit.x);
        } else {
            enemyCount += 1;
            enemyStrength += pressureValue(unit, referenceEra);
            enemyFront = enemyCount === 1 ? unit.x : Math.min(enemyFront, unit.x);
        }
    }
    const strengthLead = enemyStrength - playerStrength;

    const pursuitLead = previousState === 'pursuit' ? 0.35 : 0.75;
    const pursuitDistance = config.deepPushDistance + (previousState === 'pursuit' ? 100 : 0);
    if (strengthLead >= pursuitLead && enemyFront <= config.playerBaseX + pursuitDistance) {
        return 'pursuit';
    }
    const advantageLead = previousState === 'enemyAdvantage' ? 1.35 : 2.4;
    const advantageCountGap = previousState === 'enemyAdvantage' ? 2 : 3;
    if (strengthLead >= advantageLead || enemyCount >= playerCount + advantageCountGap) {
        return 'enemyAdvantage';
    }
    const pushLead = previousState === 'playerPush' ? 1.15 : 2;
    const pushDistance = previousState === 'playerPush' ? 820 : 720;
    if (playerStrength - enemyStrength >= pushLead && playerFront >= config.enemyBaseX - pushDistance) {
        return 'playerPush';
    }
    return 'standoff';
}
