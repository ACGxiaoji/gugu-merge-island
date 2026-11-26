import { Node } from 'cc';

interface EffectLease {
    key: string;
    generation: number;
    active: boolean;
    cleanups: Set<() => void>;
    childUses: Map<Node, Map<string, number>>;
    childNodes: Map<Node, Map<string, Node[]>>;
}

export class BattleEffectPool {
    private idle = new Map<string, Node[]>();
    private leases = new WeakMap<Node, EffectLease>();
    private active = new Set<Node>();
    private idleCount = 0;

    constructor(
        private create: (name: string, parent: Node) => Node,
        private reset: (node: Node) => void,
        private maxIdle = 128,
        private maxIdlePerType = 12,
        private decorativeLimit = 96,
    ) {}

    acquire(key: string, parent: Node): Node {
        const available = this.idle.get(key);
        let node = available?.pop();
        while (node && !node.isValid) {
            this.idleCount -= 1;
            node = available?.pop();
        }
        if (node) {
            this.idleCount -= 1;
        } else {
            node = this.create(key, parent);
            this.leases.set(node, {
                key, generation: 0, active: false, cleanups: new Set(),
                childUses: new Map(), childNodes: new Map(),
            });
        }
        const lease = this.leases.get(node)!;
        lease.generation += 1;
        lease.active = true;
        lease.childUses.clear();
        lease.childNodes.clear();
        parent.addChild(node);
        node.setSiblingIndex(parent.children.length - 1);
        node.active = true;
        this.active.add(node);
        return node;
    }

    child(parent: Node, name: string): Node | null {
        const lease = this.leases.get(parent);
        if (!lease) return null;
        const uses = lease.childUses.get(parent) ?? new Map<string, number>();
        let index = uses.get(name) ?? 0;
        lease.childUses.set(parent, uses);
        let groups = lease.childNodes.get(parent);
        if (!groups) {
            groups = new Map<string, Node[]>();
            for (const child of parent.children) {
                if (!child.isValid) continue;
                const childName = child.name;
                const group = groups.get(childName) ?? [];
                group.push(child);
                groups.set(childName, group);
            }
            lease.childNodes.set(parent, groups);
        }
        const candidates = groups.get(name) ?? [];
        let node: Node | undefined;
        while (index < candidates.length) {
            const child = candidates[index++];
            if (!child.isValid || child.parent !== parent || child.name !== name) continue;
            node = child;
            break;
        }
        if (!node) {
            node = this.create(name, parent);
            candidates.push(node);
            groups.set(name, candidates);
            index = candidates.length;
        }
        uses.set(name, index);
        this.leases.set(node, lease);
        node.active = true;
        return node;
    }

    generation(node: Node): number {
        return this.leases.get(node)?.generation ?? 0;
    }

    isCurrent(node: Node, generation: number): boolean {
        const lease = this.leases.get(node);
        return node.isValid && (!lease || (lease.active && lease.generation === generation));
    }

    track(node: Node, cleanup: () => void): () => void {
        const lease = this.leases.get(node);
        if (!lease) return () => {};
        lease.cleanups.add(cleanup);
        return () => lease.cleanups.delete(cleanup);
    }

    canAddDecoration(): boolean {
        return this.active.size < this.decorativeLimit;
    }

    release(node: Node): void {
        const lease = this.leases.get(node);
        if (!lease) {
            if (node.isValid) node.destroy();
            return;
        }
        if (!this.active.delete(node)) return;
        lease.active = false;
        lease.generation += 1;
        for (const cleanup of lease.cleanups) cleanup();
        lease.cleanups.clear();
        lease.childUses.clear();
        lease.childNodes.clear();
        if (!node.isValid) return;
        this.reset(node);
        node.active = false;
        node.removeFromParent();
        const available = this.idle.get(lease.key) ?? [];
        if (this.idleCount >= this.maxIdle || available.length >= this.maxIdlePerType) {
            node.destroy();
            return;
        }
        available.push(node);
        this.idle.set(lease.key, available);
        this.idleCount += 1;
    }

    clearActive(): void {
        for (const node of this.active) this.release(node);
    }

    dispose(): void {
        this.clearActive();
        for (const nodes of this.idle.values()) {
            for (const node of nodes) if (node.isValid) node.destroy();
        }
        this.idle.clear();
        this.idleCount = 0;
    }

    stats(): { active: number; idle: number } {
        return { active: this.active.size, idle: this.idleCount };
    }
}
