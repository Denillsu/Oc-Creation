export type TaxonRank =
  | 'class'
  | 'order'
  | 'suborder'
  | 'family'
  | 'group'
  | 'species'
  | 'variant';

export type VariantType = 'subspecies' | 'breed' | 'color-morph' | 'regional';

export type RarityTier = 'comum' | 'incomum' | 'raro' | 'mitico';

export type BiomeTag =
  | 'floresta'
  | 'artico'
  | 'savana'
  | 'mar'
  | 'agua-doce'
  | 'deserto'
  | 'montanha'
  | 'noturno'
  | 'urbano'
  | 'fantasia'
  | 'pre-historico';

export interface InheritableTraits {
  morphology?: string[];
  height?: string[];
  locomotion?: string[];
  proportions?: string[];
  'head-muzzle'?: string[];
  ears?: string[];
  'mane-hair'?: string[];
  eyes?: string[];
  'eye-color'?: string[];
  horns?: string[];
  wings?: string[];
  tail?: string[];
  'ornamental-structures'?: string[];
  'body-coverage'?: string[];
  'color-patterns'?: string[];
  'visual-effects'?: string[];
  colors?: string[];
  styles?: string[];
  habitats?: BiomeTag[];
}

export interface TaxonNode {
  id: string;
  name: string;
  scientificName?: string;
  icon: string;
  /** Caminho da foto/ilustração 1:1 em public/, ex.: 'assets/species/mammalia/lobo-cinzento.jpg' */
  image?: string;
  color: string;
  rank: TaxonRank;
  parent: string | null;
  variantType?: VariantType;
  rarity?: RarityTier;
  weight?: number;
  traits?: InheritableTraits;
}

export const RARITY_WEIGHTS: Record<RarityTier, number> = {
  comum: 10,
  incomum: 6,
  raro: 3,
  mitico: 1.5,
};

export const RARITY_LABELS: Record<RarityTier, { label: string; color: string }> = {
  comum: { label: 'Comum', color: '#81c784' },
  incomum: { label: 'Incomum', color: '#4fc3f7' },
  raro: { label: 'Raro', color: '#a078ff' },
  mitico: { label: 'Mítico', color: '#ffd700' },
};

export const VARIANT_TYPE_LABELS: Record<VariantType, string> = {
  subspecies: 'Subespécie',
  breed: 'Raça',
  'color-morph': 'Morfo de Cor',
  regional: 'Regional',
};

export const RANK_LABELS: Record<TaxonRank, string> = {
  class: 'Classe',
  order: 'Ordem',
  suborder: 'Subordem',
  family: 'Família',
  group: 'Grupo',
  species: 'Espécie',
  variant: 'Variante',
};

export const BIOME_OPTIONS: { id: BiomeTag; label: string; icon: string }[] = [
  { id: 'floresta', label: 'Floresta', icon: '🌲' },
  { id: 'artico', label: 'Ártico / Frio', icon: '❄️' },
  { id: 'savana', label: 'Savana', icon: '🌾' },
  { id: 'mar', label: 'Mar / Oceano', icon: '🌊' },
  { id: 'agua-doce', label: 'Rios & Lagos', icon: '🏞️' },
  { id: 'deserto', label: 'Deserto', icon: '🏜️' },
  { id: 'montanha', label: 'Montanha', icon: '🏔️' },
  { id: 'noturno', label: 'Noturno', icon: '🌙' },
  { id: 'urbano', label: 'Urbano / Doméstico', icon: '🏙️' },
  { id: 'fantasia', label: 'Fantasia', icon: '✨' },
  { id: 'pre-historico', label: 'Pré-histórico', icon: '🌋' },
];
