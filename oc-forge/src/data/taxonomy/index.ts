import mammalia from './mammalia.json';
import aves from './aves.json';
import reptilia from './reptilia.json';
import amphibia from './amphibia.json';
import osteichthyes from './osteichthyes.json';
import chondrichthyes from './chondrichthyes.json';
import cephalopoda from './cephalopoda.json';
import arachnida from './arachnida.json';
import insecta from './insecta.json';
import mythical from './mythical.json';
import prehistoric from './prehistoric.json';
import {
  RARITY_WEIGHTS,
  type BiomeTag,
  type InheritableTraits,
  type RarityTier,
  type TaxonNode,
  type TaxonRank,
} from '../../types/taxonomy';

export const TAXONOMY_NODES: TaxonNode[] = [
  ...(mammalia as TaxonNode[]),
  ...(aves as TaxonNode[]),
  ...(reptilia as TaxonNode[]),
  ...(amphibia as TaxonNode[]),
  ...(osteichthyes as TaxonNode[]),
  ...(chondrichthyes as TaxonNode[]),
  ...(cephalopoda as TaxonNode[]),
  ...(arachnida as TaxonNode[]),
  ...(insecta as TaxonNode[]),
  ...(mythical as TaxonNode[]),
  ...(prehistoric as TaxonNode[]),
];

const NODES_BY_ID = new Map<string, TaxonNode>();
const CHILDREN_BY_PARENT = new Map<string, TaxonNode[]>();

for (const node of TAXONOMY_NODES) {
  NODES_BY_ID.set(node.id, node);
  const key = node.parent ?? '__root__';
  const list = CHILDREN_BY_PARENT.get(key);
  if (list) list.push(node);
  else CHILDREN_BY_PARENT.set(key, [node]);
}

export function getTaxonById(id: string | null | undefined): TaxonNode | undefined {
  if (!id) return undefined;
  return NODES_BY_ID.get(id);
}

export function getRootClasses(): TaxonNode[] {
  return CHILDREN_BY_PARENT.get('__root__') || [];
}

export function getTaxonChildren(parentId: string): TaxonNode[] {
  return CHILDREN_BY_PARENT.get(parentId) || [];
}

export function getTaxonAncestors(nodeId: string): TaxonNode[] {
  const chain: TaxonNode[] = [];
  let cur = NODES_BY_ID.get(nodeId);
  const seen = new Set<string>();
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    chain.unshift(cur);
    cur = cur.parent ? NODES_BY_ID.get(cur.parent) : undefined;
  }
  return chain;
}

export function resolveEffectiveRarity(nodeId: string): RarityTier {
  const chain = getTaxonAncestors(nodeId);
  let rarity: RarityTier = 'comum';
  for (const n of chain) {
    if (n.rarity) rarity = n.rarity;
  }
  return rarity;
}

export function resolveInheritedTraits(nodeId: string): InheritableTraits {
  const chain = getTaxonAncestors(nodeId);
  const merged: InheritableTraits = {};
  for (const node of chain) {
    if (!node.traits) continue;
    for (const [k, v] of Object.entries(node.traits)) {
      if (Array.isArray(v) && v.length > 0) {
        (merged as Record<string, string[]>)[k] = [...v];
      }
    }
  }
  return merged;
}

function mergeTraitArrays(a?: string[], b?: string[], ignoreNegative?: string): string[] | undefined {
  const combined = Array.from(new Set([...(a || []), ...(b || [])]));
  if (combined.length === 0) return undefined;
  if (ignoreNegative && combined.some((x) => x !== ignoreNegative)) {
    return combined.filter((x) => x !== ignoreNegative);
  }
  return combined;
}

export function mergeHybridTraits(nodeIdA: string, nodeIdB: string): InheritableTraits {
  const ta = resolveInheritedTraits(nodeIdA);
  const tb = resolveInheritedTraits(nodeIdB);
  const keys = new Set([...Object.keys(ta), ...Object.keys(tb)]) as Set<keyof InheritableTraits>;
  const out: InheritableTraits = {};
  const negativeDefaults: Partial<Record<keyof InheritableTraits, string>> = {
    wings: 'sem-asas',
    horns: 'sem-chifres',
    'ornamental-structures': 'sem-estruturas',
    tail: 'sem-cauda',
    'visual-effects': 'sem-efeitos',
  };

  for (const key of keys) {
    const merged = mergeTraitArrays(
      ta[key] as string[] | undefined,
      tb[key] as string[] | undefined,
      negativeDefaults[key]
    );
    if (merged) {
      (out as Record<string, string[]>)[key] = merged;
    }
  }
  return out;
}

export function nodeMatchesBiome(nodeId: string, biome: BiomeTag | 'all'): boolean {
  if (biome === 'all') return true;
  const desc = getDescendantLeaves(nodeId);
  return desc.some((leaf) => {
    const traits = resolveInheritedTraits(leaf.id);
    return traits.habitats?.includes(biome);
  });
}

export function getDescendantLeaves(nodeId: string): TaxonNode[] {
  const children = getTaxonChildren(nodeId);
  if (children.length === 0) {
    const self = getTaxonById(nodeId);
    return self ? [self] : [];
  }
  const leaves: TaxonNode[] = [];
  for (const child of children) {
    leaves.push(...getDescendantLeaves(child.id));
  }
  return leaves;
}

export function getSelectableSpeciesAndVariants(biome: BiomeTag | 'all' = 'all'): TaxonNode[] {
  return TAXONOMY_NODES.filter((node) => {
    if (node.rank !== 'species' && node.rank !== 'variant') return false;
    if (biome === 'all') return true;
    const traits = resolveInheritedTraits(node.id);
    return traits.habitats?.includes(biome) ?? false;
  });
}

export function getNodeWeight(node: TaxonNode): number {
  if (typeof node.weight === 'number' && node.weight > 0) return node.weight;
  const rarity = resolveEffectiveRarity(node.id);
  return RARITY_WEIGHTS[rarity];
}

export function pickWeightedNode(nodes: TaxonNode[]): TaxonNode | undefined {
  if (nodes.length === 0) return undefined;
  const weights = nodes.map(getNodeWeight);
  const total = weights.reduce((acc, w) => acc + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < nodes.length; i++) {
    r -= weights[i];
    if (r <= 0) return nodes[i];
  }
  return nodes[nodes.length - 1];
}

export function getNodesByRankInSubtree(rootId: string, rank: TaxonRank): TaxonNode[] {
  const out: TaxonNode[] = [];
  const stack = [...getTaxonChildren(rootId)];
  while (stack.length > 0) {
    const cur = stack.shift()!;
    if (cur.rank === rank) out.push(cur);
    stack.push(...getTaxonChildren(cur.id));
  }
  return out;
}

export function getFamiliesForClass(classId: string): {
  sectionLabel: string | null;
  sectionNode: TaxonNode | null;
  families: TaxonNode[];
}[] {
  const direct = getTaxonChildren(classId);
  const groups: {
    sectionLabel: string | null;
    sectionNode: TaxonNode | null;
    families: TaxonNode[];
  }[] = [];

  const directFamilies: TaxonNode[] = [];
  for (const child of direct) {
    if (child.rank === 'family') {
      directFamilies.push(child);
    } else if (child.rank === 'order' || child.rank === 'suborder') {
      const subFamilies = getNodesByRankInSubtree(child.id, 'family');
      if (subFamilies.length > 0) {
        groups.push({
          sectionLabel: child.name,
          sectionNode: child,
          families: subFamilies,
        });
      }
    }
  }
  if (directFamilies.length > 0) {
    groups.unshift({
      sectionLabel: null,
      sectionNode: null,
      families: directFamilies,
    });
  }
  return groups;
}
