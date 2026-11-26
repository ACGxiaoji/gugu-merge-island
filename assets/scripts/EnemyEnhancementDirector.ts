export type EnemyHexCategory = 'economy' | 'combat' | 'active' | 'defense';
export type EnemyHexStrength = 'low' | 'medium' | 'high';

export interface EnemyHexEffects {
    hatchDuration?: number;
    highTierRecruitWeight?: number;
    unitAttack?: number;
    unitMoveSpeed?: number;
    unitAttackSpeed?: number;
    unitScale?: number;
    baseDefenseLevel?: number;
    chickenLightUses?: number;
    bombingChickenLevel?: number;
}

export interface EnemyHexChoice {
    id: string;
    category: EnemyHexCategory;
    strength: EnemyHexStrength;
    name: string;
    detail: string;
    weight: number;
    effects: EnemyHexEffects;
}

const STRENGTH_WEIGHTS: Record<EnemyHexStrength, number> = {
    low: 70,
    medium: 25,
    high: 5,
};

const STRENGTH_SUFFIX: Record<EnemyHexStrength, string> = {
    low: 'I',
    medium: 'II',
    high: 'III',
};

const ECONOMY_EFFECTS: Record<EnemyHexStrength, EnemyHexEffects> = {
    low: { hatchDuration: 0.96, highTierRecruitWeight: 1.08 },
    medium: { hatchDuration: 0.93, highTierRecruitWeight: 1.15 },
    high: { hatchDuration: 0.90, highTierRecruitWeight: 1.25 },
};

const GROW_EFFECTS: Record<EnemyHexStrength, EnemyHexEffects> = {
    low: { unitScale: 1.10, unitAttack: 1.08 },
    medium: { unitScale: 1.18, unitAttack: 1.15 },
    high: { unitScale: 1.25, unitAttack: 1.25 },
};

const SHRINK_EFFECTS: Record<EnemyHexStrength, EnemyHexEffects> = {
    low: { unitScale: 0.90, unitMoveSpeed: 1.08, unitAttackSpeed: 1.08 },
    medium: { unitScale: 0.82, unitMoveSpeed: 1.15, unitAttackSpeed: 1.15 },
    high: { unitScale: 0.75, unitMoveSpeed: 1.25, unitAttackSpeed: 1.25 },
};

const ACTIVE_USES: Record<EnemyHexStrength, number> = {
    low: 1,
    medium: 2,
    high: 3,
};

const DEFENSE_LEVELS: Record<EnemyHexStrength, number> = {
    low: 1,
    medium: 2,
    high: 3,
};

const STRENGTHS: EnemyHexStrength[] = ['low', 'medium', 'high'];

export const ENEMY_HEX_POOL: EnemyHexChoice[] = [];

for (const strength of STRENGTHS) {
    const suffix = STRENGTH_SUFFIX[strength];
    const economy = ECONOMY_EFFECTS[strength];
    const grow = GROW_EFFECTS[strength];
    const shrink = SHRINK_EFFECTS[strength];
    const uses = ACTIVE_USES[strength];
    const defenseLevel = DEFENSE_LEVELS[strength];
    const bombingLevel = DEFENSE_LEVELS[strength];
    ENEMY_HEX_POOL.push(
        {
            id: `economy-${strength}`,
            category: 'economy',
            strength,
            name: `开小灶 ${suffix}`,
            detail: `出兵间隔 -${Math.round((1 - economy.hatchDuration!) * 100)}%，高阶兵概率小幅提高`,
            weight: STRENGTH_WEIGHTS[strength],
            effects: economy,
        },
        {
            id: `combat-grow-${strength}`,
            category: 'combat',
            strength,
            name: `鸡立鹤群 ${suffix}`,
            detail: `体型 +${Math.round((grow.unitScale! - 1) * 100)}%，攻击 +${Math.round((grow.unitAttack! - 1) * 100)}%`,
            weight: STRENGTH_WEIGHTS[strength] / 2,
            effects: grow,
        },
        {
            id: `combat-shrink-${strength}`,
            category: 'combat',
            strength,
            name: `小鸡快润 ${suffix}`,
            detail: `体型缩小，移速与攻速 +${Math.round((shrink.unitMoveSpeed! - 1) * 100)}%`,
            weight: STRENGTH_WEIGHTS[strength] / 2,
            effects: shrink,
        },
        {
            id: `active-chicken-light-${strength}`,
            category: 'active',
            strength,
            name: `鸡光 ${suffix}`,
            detail: `鸡窝受击时最多反击 ${uses} 次，间隔至少 2 分钟`,
            weight: STRENGTH_WEIGHTS[strength] / 2,
            effects: { chickenLightUses: uses },
        },
        {
            id: `active-bombing-chicken-${strength}`,
            category: 'active',
            strength,
            name: `轰炸鸡 ${suffix}`,
            detail: `横穿战场地毯式投放${bombingLevel === 1 ? '鸡蛋' : bombingLevel === 2 ? '玉米炮弹' : '爆椒辣椒'}`,
            weight: STRENGTH_WEIGHTS[strength] / 2,
            effects: { bombingChickenLevel: bombingLevel },
        },
        {
            id: `defense-laying-rooster-${strength}`,
            category: 'defense',
            strength,
            name: `下蛋公鸡 ${suffix}`,
            detail: `鸡窝启用 ${defenseLevel} 级落蛋防御`,
            weight: STRENGTH_WEIGHTS[strength],
            effects: { baseDefenseLevel: defenseLevel },
        },
    );
}

export function enemyHexStrengthForQuality(quality: 'stone' | 'gold' | 'diamond'): EnemyHexStrength {
    return quality === 'diamond' ? 'high' : quality === 'gold' ? 'medium' : 'low';
}

export function rollEnemyHexChoice(
    excludedIds: ReadonlySet<string> = new Set<string>(),
    random: () => number = Math.random,
    strength?: EnemyHexStrength,
): EnemyHexChoice {
    const matching = ENEMY_HEX_POOL.filter((choice) => strength === undefined || choice.strength === strength);
    const candidates = matching.filter((choice) => !excludedIds.has(choice.id));
    const pool = candidates.length > 0 ? candidates : matching;
    const totalWeight = pool.reduce((sum, choice) => sum + choice.weight, 0);
    let roll = Math.max(0, Math.min(0.999999, random())) * totalWeight;
    for (const choice of pool) {
        roll -= choice.weight;
        if (roll < 0) {
            return choice;
        }
    }
    return pool[pool.length - 1];
}
