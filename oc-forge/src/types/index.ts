export type TabType = 'roulette' | 'profile' | 'wardrobe' | 'hairstyles' | 'furry' | 'myocs' | 'manage' | 'commissions';

export interface OCAttributeImage {
  label: string;
  image: string;
  badge?: string;
  surface?: 'light' | 'dark';
}

export interface OCAttributeValue {
  category: string;
  icon: string;
  groupId: string;
  value: string;
  color: string;
  images?: OCAttributeImage[];
}

export interface HairstyleItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  sections: string[];
  paragraphs: string[];
  images: string[];
  sourceUrl: string;
}

export type AgeGroup = 'crianca' | 'adolescente' | 'jovem-adulto' | 'adulto' | 'idoso';

export interface CategoryGroup {
  id: string;
  name: string;
  icon: string;
  color: string;
  hiddenFromRoulette?: boolean;
}

export interface RouletteItem {
  text: string;
  color: string;
}

export interface RouletteCategory {
  id: string;
  groupId: string;
  name: string;
  icon: string;
  items: RouletteItem[];
}

export interface WardrobePiece {
  name: string;
  image: string;
  cut: string;
  details: string;
  recommendedMaterials: string[];
  hardware: string[];
  styles: string[];
}

export interface WardrobeLayer {
  id: string;
  label: string;
  icon: string;
  order: number;
  desc: string;
  items: WardrobePiece[];
}

export interface MaterialSample {
  name: string;
  image: string;
  category: string;
  behavior: string;
  lightResponse: string;
  compatibleStyles: string[];
}

export interface HardwareProfile {
  name: string;
  image: string;
  closures: string;
  connectors: string;
  adjusters?: string;
  reinforcements?: string;
  finish: string;
  compatibleStyles: string[];
}

// ═════════════════════════════════════════════════════════════════════════════
// COMMISSIONS — simulação de pedidos de commission com cliente fictício
// ═════════════════════════════════════════════════════════════════════════════

export type CommissionStatus = 'em-andamento' | 'aguardando-revisao' | 'concluida' | 'cancelada';

export type CommissionDifficulty = 'retrato' | 'meio-corpo' | 'ficha-completa';

export type CommissionClientType = 'detalhista' | 'vago' | 'indeciso' | 'apressado';

export type CommissionBriefingLevel = 'completo' | 'conceito' | 'minimalista';

export type CommissionDeadlineMode = 'curto' | 'medio' | 'longo' | 'data-limite' | 'sem-prazo';

export type CommissionCharacterMode = 'sortear-tudo' | 'sortear-parte' | 'eu-escolho' | 'do-oc';

/** Quais partes do personagem foram sorteadas (modo "sortear só uma parte"). */
export interface CommissionRandomParts {
  species: boolean;
  traits: boolean;
  hair: boolean;
  wardrobe: boolean;
  palette: boolean;
}

export interface CommissionConfig {
  clientType: CommissionClientType | 'aleatorio';
  difficulty: CommissionDifficulty | 'aleatorio';
  briefingLevel: CommissionBriefingLevel | 'aleatorio';
  deadlineMode: CommissionDeadlineMode | 'aleatorio';
  revisions: 0 | 1 | 2 | 'aleatorio';
  characterMode: CommissionCharacterMode | 'aleatorio';
  showBudget: boolean | 'aleatorio';
  randomParts?: CommissionRandomParts;
  chosenSpeciesId?: string;
  /** Cabelo escolhido no catálogo real (modo "eu escolho"). */
  chosenHairId?: string;
  /** OC salvo usado como base do personagem (modo "do-oc"). */
  sourceOCId?: string;
  sourceOCName?: string;
  /** Valores resolvidos depois do sorteio (o que de fato foi usado). */
  resolvedClientType: CommissionClientType;
  resolvedDifficulty: CommissionDifficulty;
  resolvedBriefingLevel: CommissionBriefingLevel;
  resolvedDeadlineMode: CommissionDeadlineMode;
  resolvedRevisions: 0 | 1 | 2;
  resolvedShowBudget: boolean;
}

export interface CommissionCharacterTrait {
  categoryId: string;
  categoryName: string;
  optionId: string;
  optionText: string;
  /** Descrição do traço (de DEFAULT_FURRY_TRAITS), quando existir. */
  optionDescription?: string;
}

export interface CommissionCharacterWardrobePiece {
  layerId: string;
  layerLabel: string;
  pieceName: string;
  pieceImage: string;
  /** Materiais recomendados da peça (de WARDROBE_DATABASE), quando houver. */
  recommendedMaterials?: string[];
  /** Subestilos do look da peça (de WARDROBE_DATABASE.styles), quando houver. */
  styles?: string[];
}

export interface CommissionCharacter {
  speciesId: string;
  speciesName: string;
  speciesImage?: string;
  className: string;
  traits: CommissionCharacterTrait[];
  /** Título real do corte no catálogo da aba Cabelos (ou nome legado, ver hairImage). */
  hair: string;
  hairColor: string;
  /** Comprimento do grupo do corte sorteado (short/medium/long). */
  hairLength?: 'curto' | 'médio' | 'longo';
  /** Foto do corte no catálogo real — caminho em assets/hairstyles/... Sem foto quando o cabelo veio de nome legado (ex.: OC antigo) — nesse caso a interface mostra o cartão de cor. */
  hairImage?: string;
  /** Id do item no catálogo real da aba Cabelos, quando houver. */
  hairId?: string;
  /** Tags úteis do item do catálogo (comprimento, cor, textura...), quando houver. */
  hairTags?: string[];
  wardrobe: CommissionCharacterWardrobePiece[];
  paletteId: string;
  paletteName: string;
  paletteColors: string[];
  styleId: string;
  styleName: string;
  /** Partes do personagem que vieram de um OC salvo (modo "do-oc"): 'species' | 'traits' | 'hair' | 'wardrobe' | 'palette'. */
  partsFromOC?: string[];
}

export interface CommissionChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface CommissionBriefing {
  title: string;
  concept: string;
  openingLine: string;
  clientNote: string;
  character: CommissionCharacter;
  checklist: CommissionChecklistItem[];
  budget: number | null;
  formatLabel: string;
  /** Exigências detalhadas — só o cliente Detalhista (nível completo) gera esta seção. */
  detailedRequirements?: string[];
}

export interface CommissionSelfReview {
  followedBriefing: boolean;
  onTime: boolean;
  rating: number; // 1–5
  notes: string;
}

export interface Commission {
  id: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  title: string;
  difficulty: CommissionDifficulty;
  briefing: CommissionBriefing;
  config: CommissionConfig;
  /** Timestamp do prazo, ou null quando "sem prazo". */
  deadline: number | null;
  deadlineMode: 'tempo-real' | 'data-limite' | 'sem-prazo';
  revisionsAllowed: number;
  revisionsUsed: number;
  status: CommissionStatus;
  deliveredImage?: string;
  deliveryNote?: string;
  clientReaction?: string;
  selfReview?: CommissionSelfReview;
  xpEarned: number;
  createdAt: number;
  updatedAt: number;
  deliveredAt?: number;
  /** OC salvo usado como base do personagem (modo "do-oc"). */
  sourceOC?: { id: string; name: string };
}
