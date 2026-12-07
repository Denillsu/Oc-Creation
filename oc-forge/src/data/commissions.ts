/**
 * OC Forge — Commissions: cliente fictício, textos e gerador de briefing.
 *
 * Tudo aqui é local e determinístico a partir da configuração: nenhum texto
 * vem de IA externa. O briefing sorteia de verdade nas fontes que já
 * existem no app — taxonomia (espécies), DEFAULT_FURRY_TRAITS (traços),
 * o catálogo real da aba Cabelos (public/assets/hairstyles/catalog.json),
 * WARDROBE_DATABASE (peças) e paletas.
 * O cabelo NUNCA usa HAIR_STYLES_DATABASE (nomes genéricos sem foto):
 * sempre um item real do catálogo, com título e foto.
 */

import {
  DEFAULT_FURRY_TRAITS,
  DEFAULT_FURRY_STYLES,
  DEFAULT_FURRY_PALETTES,
  findTraitCategoryById,
  findTraitOption,
  findStyleById,
  findPaletteById,
} from './furry';
import { WARDROBE_DATABASE } from './wardrobe';
import type { WardrobePiece } from '../types';
import {
  getTaxonById,
  getTaxonAncestors,
  getSelectableSpeciesAndVariants,
  pickWeightedNode,
  resolveInheritedTraits,
} from './taxonomy';
import type {
  Commission,
  CommissionBriefing,
  CommissionCharacter,
  CommissionCharacterWardrobePiece,
  CommissionClientType,
  CommissionConfig,
  CommissionDifficulty,
  CommissionDeadlineMode,
  CommissionRandomParts,
  HairstyleItem,
} from '../types';
import type { TaxonNode } from '../types/taxonomy';
import type { SavedOC } from '../db/db';

// ═════════════════════════════════════════════════════════════════════════════
// HELPERS DE SORTEIO
// ═════════════════════════════════════════════════════════════════════════════

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMany<T>(arr: readonly T[], count: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  while (copy.length > 0 && out.length < count) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

function resolveRandom<T>(value: T | 'aleatorio', options: readonly T[]): T {
  return value === 'aleatorio' ? pick(options) : (value as T);
}

// ═════════════════════════════════════════════════════════════════════════════
// PERSONAS DE CLIENTE
// ═════════════════════════════════════════════════════════════════════════════

export interface ClientPersona {
  id: CommissionClientType;
  label: string;
  description: string;
  names: string[];
  avatar: string;
  color: string;
  openingLines: string[];
  notes: string[];
  approvalReactions: string[];
  /** Frase que o cliente usa quando pede um ajuste (fase 2). */
  adjustmentRequests: string[];
}

export const CLIENT_PERSONAS: Record<CommissionClientType, ClientPersona> = {
  detalhista: {
    id: 'detalhista',
    label: 'Detalhista',
    description: 'Sabe exatamente o que quer. Mensagens longas, referências exatas e lista de exigências.',
    names: ['Marina Duarte', 'Rafael Costa', 'Camila Ferreira'],
    avatar: '🔍',
    color: '#4fc3f7',
    openingLines: [
      'Olá! Já tenho tudo planejado, vou te passar cada detalhe do que preciso.',
      'Oi! Preparei um briefing bem completo, com referências e tudo.',
      'Olá, artista! Sei exatamente o personagem que quero, vamos aos detalhes.',
    ],
    notes: [
      'Por favor, siga a paleta à risca — as cores são parte da identidade do personagem.',
      'As peças do guarda-roupa que listei são obrigatórias, ok? São o charme dele.',
      'Repare nos traços que escolhi: eles contam a história do personagem.',
    ],
    approvalReactions: [
      'Perfeito! Exatamente como eu imaginei, cada detalhe no lugar. Obrigada!',
      'Ficou impecável! Você seguiu o briefing à risca. Vou recomendar você!',
      'Amei! Dá pra ver o cuidado com cada exigência. Trabalho excelente!',
    ],
    adjustmentRequests: [
      'Adorei, só ajusta a cor para ficar exatamente como na paleta, por favor.',
      'Quase lá! Troca aquela peça do guarda-roupa pela que pedi no briefing.',
    ],
  },
  vago: {
    id: 'vago',
    label: 'Vago',
    description: 'Só diz "faz algo legal". Poucas informações: o resto fica por conta do artista.',
    names: ['Lucas Mendes', 'Beatriz Ramos', 'Thiago Alves'],
    avatar: '💭',
    color: '#ba68c8',
    openingLines: [
      'Oi! Quero um personagem legal, confio no seu talento. Surpreende-me!',
      'E aí! Faz algo maneiro aí, não sei bem o que quero ainda.',
      'Olá! Quero um OC novo, pode ser qualquer coisa legal.',
    ],
    notes: [
      'Não precisa seguir nada à risca, só faz algo que fique bonito.',
      'Confio no seu gosto, pode improvisar à vontade!',
    ],
    approvalReactions: [
      'Nossa, ficou muito legal! Valeu!',
      'Gostei! Era mais ou menos isso que eu tinha na cabeça.',
      'Show! Ficou ótimo, obrigado!',
    ],
    adjustmentRequests: [
      'Tá legal, mas deixa mais... legal? Sabe? Mais chamativo.',
      'Gostei, só queria algo um pouco diferente. Tenta outra vibe?',
    ],
  },
  indeciso: {
    id: 'indeciso',
    label: 'Indeciso',
    description: 'Muda de ideia no meio do caminho e pede para ver opções antes de decidir.',
    names: ['Sofia Lima', 'Gabriel Rocha', 'Larissa Prado'],
    avatar: '🤔',
    color: '#ffb74d',
    openingLines: [
      'Oi! Acho que quero um lobo... ou talvez uma raposa? Vamos ver no que dá!',
      'Olá! Tenho umas ideias, mas ainda não decidi tudo. Você me ajuda?',
      'Oi! Quero um personagem, mas posso mudar de ideia no meio do caminho, tá?',
    ],
    notes: [
      'Se eu pedir para trocar alguma coisa no meio, não estranha, tá? É o meu jeito.',
      'Gosto de ver opções antes de decidir. Pode me mostrar variações?',
    ],
    approvalReactions: [
      'Acho que é isso! Quer dizer... sim, é isso! Adorei!',
      'Depois de tanto pensar, esse ficou perfeito. Obrigada pela paciência!',
      'É esse! Finalmente decidi, ficou incrível!',
    ],
    adjustmentRequests: [
      'Hmm, e se a gente trocasse o cabelo? Ou... não sei, o que você acha?',
      'Tô em dúvida entre esse e outra cor. Tenta a outra pra eu comparar?',
    ],
  },
  apressado: {
    id: 'apressado',
    label: 'Apressado',
    description: 'Frases curtas, pressa e prazo curto. Aprova rápido ou pede um ajuste só.',
    names: ['Diego Santos', 'Patrícia Melo', 'Bruno Cardoso'],
    avatar: '⏱️',
    color: '#ff8a5c',
    openingLines: [
      'Oi, preciso pra ontem! Consegue?',
      'Olá! Prazo curto, sem enrolação. Bora?',
      'E aí! Preciso disso rápido, pode ser?',
    ],
    notes: [
      'Sem muita conversa, por favor. Direto ao ponto.',
      'O prazo é o prazo. Se entregar antes, melhor ainda.',
    ],
    approvalReactions: [
      'Ótimo, valeu! Era isso mesmo.',
      'Perfeito, obrigado! Rápido e bom.',
      'Aprovado! Valeu pela agilidade!',
    ],
    adjustmentRequests: [
      'Só um ajuste rápido e fecha.',
      'Quase! Corrige isso aí e tá pronto.',
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// TABELAS: PRAZO, ORÇAMENTO, FORMATO
// ═════════════════════════════════════════════════════════════════════════════

export const DEADLINE_DAYS: Record<'curto' | 'medio' | 'longo', Record<CommissionDifficulty, number>> = {
  curto: { retrato: 1, 'meio-corpo': 2, 'ficha-completa': 3 },
  medio: { retrato: 3, 'meio-corpo': 5, 'ficha-completa': 7 },
  longo: { retrato: 7, 'meio-corpo': 10, 'ficha-completa': 14 },
};

export const DIFFICULTY_LABELS: Record<CommissionDifficulty, string> = {
  retrato: 'Retrato',
  'meio-corpo': 'Meio corpo',
  'ficha-completa': 'Ficha completa',
};

export const DIFFICULTY_USAGE: Record<CommissionDifficulty, string> = {
  retrato: 'avatar de perfil',
  'meio-corpo': 'cartão de personagem',
  'ficha-completa': 'referência oficial do personagem',
};

const BUDGET_BASE: Record<CommissionDifficulty, number> = {
  retrato: 80,
  'meio-corpo': 150,
  'ficha-completa': 300,
};

const CONCEPT_TEMPLATES: string[] = [
  'Uma fursona {species} em estilo {style}, com as cores {palette}, para usar como {usage}.',
  'Quero um personagem {species} com a vibe {style} e a paleta {palette}, feito para ser {usage}.',
  'Um OC {species}, estilo {style}, cores {palette} — vai ser meu {usage}.',
  'Cria um personagem {species} com identidade {style} e paleta {palette} para eu usar como {usage}.',
];

const TITLE_TEMPLATES: string[] = [
  'Fursona {species} ({format})',
  'OC {species} — {format}',
  'Personagem {species} para {usage}',
];

// ═════════════════════════════════════════════════════════════════════════════
// GERAÇÃO DO PERSONAGEM
// ═════════════════════════════════════════════════════════════════════════════

export interface NewCommissionInput {
  clientType: CommissionClientType | 'aleatorio';
  difficulty: CommissionDifficulty | 'aleatorio';
  briefingLevel: 'completo' | 'conceito' | 'minimalista' | 'aleatorio';
  deadlineMode: CommissionDeadlineMode | 'aleatorio';
  revisions: 0 | 1 | 2 | 'aleatorio';
  characterMode: 'sortear-tudo' | 'sortear-parte' | 'eu-escolho' | 'do-oc' | 'aleatorio';
  showBudget: boolean | 'aleatorio';
  randomParts?: CommissionRandomParts;
  chosenSpeciesId?: string;
  /** Catálogo real da aba Cabelos (carregado via fetch em Commissions.tsx). Obrigatório para sortear/escolher cabelo. */
  hairCatalog?: HairstyleItem[];
  /** Cabelo escolhido no catálogo real (modo "eu escolho"). */
  chosenHairId?: string;
  /** OC salvo usado como base do personagem (modo "do-oc"). */
  sourceOC?: SavedOC;
}

const DEFAULT_RANDOM_PARTS: CommissionRandomParts = {
  species: true,
  traits: true,
  hair: true,
  wardrobe: true,
  palette: true,
};

// ═════════════════════════════════════════════════════════════════════════════
// CABELO — SEMPRE do catálogo real da aba Cabelos (784 itens com foto).
// HAIR_STYLES_DATABASE NÃO é usado aqui: os nomes dele são genéricos e não
// têm foto nem correspondência no catálogo.
// ═════════════════════════════════════════════════════════════════════════════

/** Cor do cabelo (hex) a partir das tags de cor do item do catálogo. */
const HAIR_COLOR_HEX: Record<string, string> = {
  blonde: '#e6c25a',
  brown: '#6d4c41',
  black: '#212121',
  red: '#a63a2b',
  grey: '#9e9e9e',
  gray: '#9e9e9e',
  dyed: '#ff6eb4',
  auburn: '#7b3f2a',
  platinum: '#e8e8e8',
  silver: '#c0c0c0',
};

function hairLengthFromTags(tags: string[]): 'curto' | 'médio' | 'longo' {
  const set = new Set(tags.map((t) => t.toLowerCase()));
  if (set.has('shaved head') || set.has('buzz cut')) return 'curto';
  if (set.has('short')) return 'curto';
  if (set.has('medium')) return 'médio';
  if (set.has('long')) return 'longo';
  return 'médio';
}

function hairColorFromTags(tags: string[]): string {
  const set = new Set(tags.map((t) => t.toLowerCase()));
  for (const [tag, hex] of Object.entries(HAIR_COLOR_HEX)) {
    if (set.has(tag)) return hex;
  }
  return '#8d6e63';
}

export interface CatalogHair {
  id: string;
  title: string;
  image?: string;
  length: 'curto' | 'médio' | 'longo';
  color: string;
  tags: string[];
}

/** Converte um item do catálogo real no cabelo do personagem da commission. */
export function hairFromCatalogItem(item: HairstyleItem): CatalogHair {
  return {
    id: item.id,
    title: item.title,
    image: item.images?.[0],
    length: hairLengthFromTags(item.tags),
    color: hairColorFromTags(item.tags),
    tags: item.tags,
  };
}

export function findHairById(catalog: readonly HairstyleItem[], id: string): HairstyleItem | undefined {
  return catalog.find((item) => item.id === id);
}

export function findHairByTitle(catalog: readonly HairstyleItem[], title: string): HairstyleItem | undefined {
  const norm = title.trim().toLowerCase();
  return catalog.find((item) => item.title.trim().toLowerCase() === norm);
}

function pickHair(catalog: readonly HairstyleItem[]): CatalogHair {
  if (catalog.length === 0) throw new Error('Catálogo de cabelos vazio — não foi possível sortear o cabelo.');
  return hairFromCatalogItem(pick(catalog));
}

/** Cabelo padrão neutro quando o cabelo NÃO é sorteado (modo "sortear só uma parte"). Sem foto: a interface mostra o cartão de cor. */
function defaultHair(): CatalogHair {
  return { id: '', title: 'Solto e Ondulado', length: 'médio', color: '#ffd700', tags: [] };
}

/** Camadas principais que devem estar representadas em todo personagem sorteado. */
const WARDROBE_PRIORITY_LAYERS: Array<{ id: string; label: string; items: WardrobePiece[] }> = [
  { id: 'headwear', label: 'Cabeça & Chapéus', items: WARDROBE_DATABASE.layers.headwear.items },
  { id: 'baseLayer', label: 'Camada de Base & Torso', items: WARDROBE_DATABASE.layers.baseLayer.items },
  { id: 'midlayer', label: 'Camisas, Moletons & Cardigãs', items: WARDROBE_DATABASE.layers.midlayer.items },
  { id: 'outerwear', label: 'Casacos & Jaquetas', items: WARDROBE_DATABASE.layers.outerwear.items },
  { id: 'bottoms', label: 'Calças, Saias & Shorts', items: WARDROBE_DATABASE.layers.bottoms.items },
  { id: 'footwearAndHosiery', label: 'Calçados & Meias', items: WARDROBE_DATABASE.layers.footwearAndHosiery.items },
  { id: 'accessories', label: 'Joias & Acessórios', items: WARDROBE_DATABASE.layers.accessories.items },
];

function pickWardrobePieces(): CommissionCharacterWardrobePiece[] {
  const pieces: CommissionCharacterWardrobePiece[] = [];

  // ── Garante pelo menos 1 peça de cada camada principal ──
  for (const layer of WARDROBE_PRIORITY_LAYERS) {
    if (!layer.items || layer.items.length === 0) continue;
    const piece = pick(layer.items);
    pieces.push({
      layerId: layer.id,
      layerLabel: layer.label,
      pieceName: piece.name,
      pieceImage: piece.image,
      recommendedMaterials: piece.recommendedMaterials,
      styles: piece.styles ?? [],
    });
  }

  // ── Adiciona 3 peças extras aleatórias de qualquer camada (para variação) ──
  const allLayers = [
    ...WARDROBE_PRIORITY_LAYERS,
    { id: 'eyewear', label: 'Óculos', items: WARDROBE_DATABASE.layers.eyewear.items },
    { id: 'gloves', label: 'Luvas', items: WARDROBE_DATABASE.layers.gloves.items },
    { id: 'bags', label: 'Bolsas', items: WARDROBE_DATABASE.layers.bags.items },
  ];
  const usedIds = new Set(pieces.map((p) => p.layerId + '|' + p.pieceName));
  let extras = 0;
  while (extras < 3) {
    const layer = pick(allLayers);
    if (!layer.items || layer.items.length === 0) continue;
    const piece = pick(layer.items);
    const key = layer.id + '|' + piece.name;
    if (usedIds.has(key)) continue;
    usedIds.add(key);
    pieces.push({
      layerId: layer.id,
      layerLabel: layer.label,
      pieceName: piece.name,
      pieceImage: piece.image,
      recommendedMaterials: piece.recommendedMaterials,
      styles: piece.styles ?? [],
    });
    extras++;
  }

  return pieces;
}

function pickTraits(count: number) {
  const categories = pickMany(DEFAULT_FURRY_TRAITS, count);
  return categories.map((cat) => {
    const option = pick(cat.options);
    return {
      categoryId: cat.id,
      categoryName: cat.name,
      optionId: option.id,
      optionText: option.text,
      optionDescription: option.description,
    };
  });
}

/** Traços herdados da linhagem da espécie (usados quando o traço não é sorteado). */
function inheritedTraits(speciesId: string) {
  const inherited = resolveInheritedTraits(speciesId);
  const out: CommissionCharacter['traits'] = [];
  for (const [categoryId, optionIds] of Object.entries(inherited)) {
    if (categoryId === 'styles' || categoryId === 'colors' || categoryId === 'habitats') continue;
    const ids = optionIds as string[];
    const optionId = ids[0];
    if (!optionId) continue;
    const cat = findTraitCategoryById(categoryId);
    const opt = findTraitOption(categoryId, optionId);
    if (cat && opt) {
      out.push({ categoryId, categoryName: cat.name, optionId, optionText: opt.text, optionDescription: opt.description });
    }
  }
  return out.slice(0, 3);
}

// ═════════════════════════════════════════════════════════════════════════════
// OC SALVO COMO BASE — lê os atributos de um SavedOC (aba Meus OCs)
// ═════════════════════════════════════════════════════════════════════════════

interface OCCharacterSource {
  speciesNode?: TaxonNode;
  traits: CommissionCharacter['traits'];
  hair?: CatalogHair;
  wardrobe?: CommissionCharacterWardrobePiece[];
  palette?: { id: string; name: string; colors: string[] };
  style?: { id: string; name: string };
}

/** Comprimento do cabelo a partir do texto salvo no OC (ex.: "Curto", "Médio", "Longo", "Muito Curto", "Careca (Rendido)"). */
function hairLengthFromSavedText(value: string): 'curto' | 'médio' | 'longo' {
  const v = value.toLowerCase();
  if (v.includes('longo')) return 'longo';
  if (v.includes('médio') || v.includes('medio')) return 'médio';
  return 'curto';
}

/**
 * Converte os atributos salvos de um OC nos dados do personagem da commission.
 * Como os atributos guardam NOMES (não ids), a conversão procura cada nome na
 * fonte original: espécie/variante na taxonomia, traço pelo texto dentro da
 * categoria, estilo/paleta pelo nome, cabelo pelo título no catálogo real.
 * O que não for encontrado (ou não existir no OC) fica de fora — e é sorteado.
 */
function ocCharacterSource(oc: SavedOC, hairCatalog: readonly HairstyleItem[]): OCCharacterSource {
  const attrs = oc.attributes ?? {};
  const source: OCCharacterSource = { traits: [] };

  // ── Espécie (e variante) ──
  const speciesValue = attrs['furry-species']?.value;
  if (speciesValue) {
    // Híbrido é salvo como "Nome A + Nome B": usa a primeira espécie.
    const speciesName = speciesValue.split(' + ')[0].trim();
    const selectable = getSelectableSpeciesAndVariants('all');
    const variantValue = attrs['furry-subspecies']?.value;
    if (variantValue) {
      const variantNode = selectable.find((n) => n.name === variantValue.trim());
      const speciesNode = selectable.find((n) => n.name === speciesName);
      if (variantNode) {
        source.speciesNode = variantNode;
        // A variante pode não ter foto própria: usa a da espécie.
        if (!variantNode.image && speciesNode?.image) {
          source.speciesNode = { ...variantNode, image: speciesNode.image };
        }
      } else if (speciesNode) {
        source.speciesNode = speciesNode;
      }
    } else {
      source.speciesNode = selectable.find((n) => n.name === speciesName);
    }
  }

  // ── Traços ──
  for (const [key, attr] of Object.entries(attrs)) {
    if (!key.startsWith('furry-trait-')) continue;
    const categoryId = key.replace('furry-trait-', '');
    const cat = findTraitCategoryById(categoryId);
    if (!cat) continue;
    const option = cat.options.find((o) => o.text === attr.value);
    if (!option) continue;
    source.traits.push({
      categoryId: cat.id,
      categoryName: cat.name,
      optionId: option.id,
      optionText: option.text,
      optionDescription: option.description,
    });
  }

  // ── Estilo e paleta ──
  const styleValue = attrs['furry-style']?.value;
  if (styleValue) {
    const style = DEFAULT_FURRY_STYLES.find((s) => s.name === styleValue);
    if (style) source.style = { id: style.id, name: style.name };
  }
  const paletteValue = attrs['furry-palette']?.value;
  if (paletteValue) {
    const palette = DEFAULT_FURRY_PALETTES.find((p) => p.name === paletteValue);
    if (palette) source.palette = { id: palette.id, name: palette.name, colors: palette.colors };
  }

  // ── Cabelo: o valor salvo é o TÍTULO do item do catálogo real ──
  const hairStyleValue = attrs['hair-style']?.value;
  const hairColorAttr = attrs['hair-color'];
  if (hairStyleValue) {
    const item = findHairByTitle(hairCatalog, hairStyleValue);
    if (item) {
      const hair = hairFromCatalogItem(item);
      // A cor salva no OC (hex do atributo) tem prioridade sobre a tag do catálogo.
      if (hairColorAttr?.color) hair.color = hairColorAttr.color;
      source.hair = hair;
    } else {
      // Nome legado (ex.: sorteado na roleta antiga, sem correspondência no
      // catálogo): mantém o nome e a cor, sem foto — a interface mostra o
      // cartão de cor como fallback.
      source.hair = {
        id: '',
        title: hairStyleValue,
        length: hairLengthFromSavedText(attrs['hair-length']?.value ?? ''),
        color: hairColorAttr?.color || '#8d6e63',
        tags: [],
      };
    }
  }

  // ── Guarda-roupa: o OC guarda o look como um atributo "clothing-style"
  // com valor "Estilo: descrição do look" e as fotos das peças. ──
  const clothingAttr = attrs['clothing-style'];
  if (clothingAttr?.value) {
    const [styleName, ...descParts] = clothingAttr.value.split(':');
    const outfitDesc = descParts.join(':').trim() || clothingAttr.value;
    const firstImage = clothingAttr.images?.[0]?.image ?? '';
    source.wardrobe = [
      {
        layerId: 'oc-outfit',
        layerLabel: 'Look do OC',
        pieceName: outfitDesc,
        pieceImage: firstImage.replace(/^\//, ''),
        styles: styleName ? [styleName.trim()] : [],
      },
    ];
  }

  return source;
}

function buildCharacter(
  input: NewCommissionInput,
  characterMode: 'sortear-tudo' | 'sortear-parte' | 'eu-escolho' | 'do-oc',
  hairCatalog: readonly HairstyleItem[]
): CommissionCharacter {
  const fromOC = input.sourceOC ? ocCharacterSource(input.sourceOC, hairCatalog) : undefined;

  const parts: CommissionRandomParts =
    characterMode === 'sortear-tudo'
      ? { species: true, traits: true, hair: true, wardrobe: true, palette: true }
      : characterMode === 'sortear-parte'
        ? { ...DEFAULT_RANDOM_PARTS, ...(input.randomParts ?? {}) }
        : characterMode === 'do-oc'
          ? {
              species: !fromOC?.speciesNode,
              traits: fromOC ? fromOC.traits.length === 0 : true,
              hair: !fromOC?.hair,
              wardrobe: !fromOC?.wardrobe,
              palette: !fromOC?.palette,
            }
          : { species: false, traits: true, hair: true, wardrobe: true, palette: true };

  // ── Espécie ──
  let speciesNode = input.chosenSpeciesId && !parts.species ? getTaxonById(input.chosenSpeciesId) : undefined;
  if (!speciesNode && fromOC?.speciesNode) speciesNode = fromOC.speciesNode;
  if (!speciesNode) {
    speciesNode = pickWeightedNode(getSelectableSpeciesAndVariants('all'));
  }
  if (!speciesNode) throw new Error('Nenhuma espécie disponível na taxonomia.');
  const speciesId = speciesNode.id;
  const ancestors = getTaxonAncestors(speciesId);
  const classNode = ancestors.find((n) => n.rank === 'class');

  // ── Traços ──
  let traits = parts.traits ? pickTraits(3) : inheritedTraits(speciesId);
  if (fromOC && fromOC.traits.length > 0) {
    // Traços do OC + completa até 3 com sorteio das categorias que faltam.
    const usedCategories = new Set(fromOC.traits.map((t) => t.categoryId));
    const extra = pickMany(DEFAULT_FURRY_TRAITS.filter((c) => !usedCategories.has(c.id)), 3 - fromOC.traits.length)
      .map((cat) => {
        const option = pick(cat.options);
        return {
          categoryId: cat.id,
          categoryName: cat.name,
          optionId: option.id,
          optionText: option.text,
          optionDescription: option.description,
        };
      });
    traits = [...fromOC.traits, ...extra];
  }

  // ── Cabelo — sempre do catálogo real (ou do OC, que também usa o catálogo) ──
  let hair: CatalogHair;
  if (fromOC?.hair) {
    hair = fromOC.hair;
  } else if (input.chosenHairId) {
    const chosen = findHairById(hairCatalog, input.chosenHairId);
    hair = chosen ? hairFromCatalogItem(chosen) : pickHair(hairCatalog);
  } else if (parts.hair) {
    hair = pickHair(hairCatalog);
  } else {
    hair = defaultHair();
  }

  // ── Guarda-roupa ──
  let wardrobe: CommissionCharacterWardrobePiece[] = [];
  if (fromOC?.wardrobe && fromOC.wardrobe.length > 0) {
    // Mantém as peças do OC salvo e completa com sorteios para camadas faltantes.
    wardrobe = [...fromOC.wardrobe];
    const ocLayerIds = new Set(wardrobe.map((w) => w.layerId));
    for (const layer of WARDROBE_PRIORITY_LAYERS) {
      if (ocLayerIds.has(layer.id)) continue;
      if (!layer.items || layer.items.length === 0) continue;
      const piece = pick(layer.items);
      wardrobe.push({
        layerId: layer.id,
        layerLabel: layer.label,
        pieceName: piece.name,
        pieceImage: piece.image,
        recommendedMaterials: piece.recommendedMaterials,
        styles: piece.styles ?? [],
      });
    }
  } else if (parts.wardrobe) {
    wardrobe = pickWardrobePieces();
  }

  // ── Paleta e estilo ──
  let palette = parts.palette ? pick(DEFAULT_FURRY_PALETTES) : undefined;
  let style = parts.palette ? pick(DEFAULT_FURRY_STYLES) : undefined;
  if (fromOC?.palette) palette = DEFAULT_FURRY_PALETTES.find((p) => p.id === fromOC.palette!.id) ?? palette;
  if (fromOC?.style) style = DEFAULT_FURRY_STYLES.find((s) => s.id === fromOC.style!.id) ?? style;
  // Só completa o que ainda falta (nunca sobrescreve o que veio do OC).
  if (!palette) {
    const inherited = resolveInheritedTraits(speciesId);
    const paletteId = (inherited.colors as string[] | undefined)?.[0];
    palette = (paletteId ? findPaletteById(paletteId) : undefined) ?? DEFAULT_FURRY_PALETTES[0];
  }
  if (!style) {
    const inherited = resolveInheritedTraits(speciesId);
    const styleId = (inherited.styles as string[] | undefined)?.[0];
    style = (styleId ? findStyleById(styleId) : undefined) ?? DEFAULT_FURRY_STYLES[0];
  }

  // Quais partes vieram do OC salvo (para exibir no briefing).
  const partsFromOC: string[] = [];
  if (fromOC?.speciesNode) partsFromOC.push('Espécie');
  if (fromOC && fromOC.traits.length > 0) partsFromOC.push('Traços');
  if (fromOC?.hair) partsFromOC.push('Cabelo');
  if (fromOC?.wardrobe) partsFromOC.push('Guarda-roupa');
  if (fromOC?.palette || fromOC?.style) partsFromOC.push('Paleta e estilo');

  return {
    speciesId,
    speciesName: speciesNode.name,
    speciesImage: speciesNode.image,
    className: classNode?.name ?? '',
    traits,
    hair: hair.title,
    hairColor: hair.color,
    hairLength: hair.length,
    hairImage: hair.image,
    hairId: hair.id || undefined,
    hairTags: hair.tags.length > 0 ? hair.tags : undefined,
    wardrobe,
    paletteId: palette.id,
    paletteName: palette.name,
    paletteColors: palette.colors,
    styleId: style.id,
    styleName: style.name,
    partsFromOC: partsFromOC.length > 0 ? partsFromOC : undefined,
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// BRIEFING DETALHISTA — conceito estendido e exigências detalhadas
// ═════════════════════════════════════════════════════════════════════════════

const FRAMING_BY_DIFFICULTY: Record<CommissionDifficulty, string> = {
  retrato: 'Enquadramento: retrato fechado, do peito para cima, com o rosto e o cabelo bem visíveis e em destaque.',
  'meio-corpo': 'Enquadramento: meio corpo, da cintura para cima, com o guarda-roupa aparecendo inteiro.',
  'ficha-completa': 'Enquadramento: corpo inteiro de frente, em pose neutra, com espaço para anotar os detalhes do personagem.',
};

const EXPRESSIONS: string[] = [
  'confiante e serena, olhando para o observador',
  'curiosa e alerta, como se tivesse acabado de notar algo',
  'calma e imponente, com um leve sorriso',
  'concentrada, no meio de uma tarefa',
];

const BACKGROUNDS: string[] = [
  'fundo neutro em um tom da paleta, sem distrair do personagem',
  'fundo em degradê com as cores da paleta',
  'cenário simples que combine com a espécie (floresta, cidade ou mar)',
  'fundo liso claro, para o personagem se destacar',
];

/** Conceito do Detalhista: 2–3 frases citando espécie, traços e peças. */
function buildDetailedConcept(character: CommissionCharacter, baseConcept: string): string {
  const traitsText = character.traits
    .slice(0, 2)
    .map((t) => `${t.optionText.toLowerCase()} (${t.categoryName.toLowerCase()})`)
    .join(' e ');
  const piecesText = character.wardrobe.map((w) => w.pieceName).join(' e ');
  const extra: string[] = [];
  if (traitsText) extra.push(`Os traços marcantes são ${traitsText}.`);
  if (piecesText) extra.push(`O guarda-roupa obrigatório inclui ${piecesText}, e o cabelo é ${character.hair.toLowerCase()} na cor ${character.hairColor}.`);
  return [baseConcept, ...extra].join(' ');
}

/** 5–6 exigências específicas e executáveis — só o Detalhista (nível completo). */
function buildDetailedRequirements(character: CommissionCharacter, difficulty: CommissionDifficulty): string[] {
  const reqs: string[] = [];

  // 1. Paleta com hex exatos
  reqs.push(
    `Paleta ${character.paletteName} à risca: usar somente ${character.paletteColors.join(', ')} — nenhuma cor fora da paleta.`
  );

  // 2–3. Peças obrigatórias com camada e material recomendado
  for (const w of character.wardrobe) {
    const material = w.recommendedMaterials?.[0];
    reqs.push(
      `Peça obrigatória (${w.layerLabel}): ${w.pieceName}` +
        (material ? ` — material recomendado: ${material}.` : '.')
    );
  }

  // 4. Traço principal com descrição
  const mainTrait = character.traits[0];
  if (mainTrait) {
    reqs.push(
      `${mainTrait.categoryName}: ${mainTrait.optionText}` +
        (mainTrait.optionDescription
          ? ` — ${mainTrait.optionDescription}`
          : ' — representar claramente no desenho, é um traço marcante do personagem.')
    );
  }

  // 5. Cabelo exato
  reqs.push(
    `Cabelo: ${character.hair} (${character.hairLength ?? 'comprimento livre'}), cor ${character.hairColor} — manter o corte e a cor exatos.`
  );

  // 6. Enquadramento conforme a dificuldade + expressão e fundo sugeridos
  reqs.push(
    `${FRAMING_BY_DIFFICULTY[difficulty]} Expressão ${pick(EXPRESSIONS)}, com ${pick(BACKGROUNDS)}.`
  );

  return reqs.slice(0, 6);
}

// ═════════════════════════════════════════════════════════════════════════════
// GERAÇÃO DA COMMISSION COMPLETA
// ═════════════════════════════════════════════════════════════════════════════

export function buildCommission(input: NewCommissionInput): Commission {
  const clientType = resolveRandom(input.clientType, ['detalhista', 'vago', 'indeciso', 'apressado'] as const);
  const difficulty = resolveRandom(input.difficulty, ['retrato', 'meio-corpo', 'ficha-completa'] as const);
  const briefingLevel = resolveRandom(input.briefingLevel, ['completo', 'conceito', 'minimalista'] as const);
  const deadlineMode = resolveRandom(input.deadlineMode, ['curto', 'medio', 'longo', 'data-limite', 'sem-prazo'] as const);
  const revisions = resolveRandom(input.revisions, [0, 1, 2] as const);
  const characterMode = resolveRandom(input.characterMode, ['sortear-tudo', 'sortear-parte', 'eu-escolho', 'do-oc'] as const);
  const showBudget = input.showBudget === 'aleatorio' ? Math.random() < 0.7 : input.showBudget;

  const persona = CLIENT_PERSONAS[clientType];
  const clientName = pick(persona.names);
  const character = buildCharacter(input, characterMode, input.hairCatalog ?? []);

  const formatLabel = DIFFICULTY_LABELS[difficulty];
  const usage = DIFFICULTY_USAGE[difficulty];
  const baseConcept = pick(CONCEPT_TEMPLATES)
    .replace('{species}', character.speciesName)
    .replace('{style}', character.styleName)
    .replace('{palette}', character.paletteName)
    .replace('{usage}', usage);
  // Detalhista (nível completo): conceito mais longo, citando traços e peças.
  const concept =
    clientType === 'detalhista' && briefingLevel === 'completo'
      ? buildDetailedConcept(character, baseConcept)
      : baseConcept;
  const title = pick(TITLE_TEMPLATES)
    .replace('{species}', character.speciesName)
    .replace('{format}', formatLabel)
    .replace('{usage}', usage);

  // ── Checklist de itens obrigatórios ──
  const checklist: CommissionBriefing['checklist'] = [];
  const addCheck = (text: string) => {
    checklist.push({ id: `chk-${checklist.length + 1}`, text, done: false });
  };
  if (briefingLevel === 'completo') {
    addCheck(`Usar a paleta ${character.paletteName}`);
    if (character.wardrobe[0]) addCheck(`Incluir a peça: ${character.wardrobe[0].pieceName}`);
    if (character.traits[0]) addCheck(`Mostrar o traço: ${character.traits[0].optionText}`);
    addCheck(`Formato: ${formatLabel}`);
    // Detalhista: checklist maior (5–6 itens); os outros ficam com 2–4.
    if (clientType === 'detalhista') {
      if (character.wardrobe[1]) addCheck(`Incluir a peça: ${character.wardrobe[1].pieceName}`);
      addCheck(`Cabelo: ${character.hair}`);
    }
  } else if (briefingLevel === 'conceito') {
    addCheck(`Usar a paleta ${character.paletteName}`);
    addCheck(`Formato: ${formatLabel}`);
  } else {
    addCheck(`Formato: ${formatLabel}`);
  }

  // ── Exigências detalhadas — só o Detalhista (nível completo) ──
  const detailedRequirements =
    clientType === 'detalhista' && briefingLevel === 'completo'
      ? buildDetailedRequirements(character, difficulty)
      : undefined;

  const budget = showBudget
    ? BUDGET_BASE[difficulty] + pick([0, 10, 20, 30, 50])
    : null;

  const deadline = computeDeadline(difficulty, deadlineMode);
  const deadlineModeLabel: Commission['deadlineMode'] =
    deadlineMode === 'sem-prazo' ? 'sem-prazo' : deadlineMode === 'data-limite' ? 'data-limite' : 'tempo-real';

  const now = Date.now();
  const config: CommissionConfig = {
    clientType: input.clientType,
    difficulty: input.difficulty,
    briefingLevel: input.briefingLevel,
    deadlineMode: input.deadlineMode,
    revisions: input.revisions,
    characterMode: input.characterMode,
    showBudget: input.showBudget,
    randomParts: input.randomParts,
    chosenSpeciesId: input.chosenSpeciesId,
    chosenHairId: input.chosenHairId,
    sourceOCId: input.sourceOC?.id,
    sourceOCName: input.sourceOC?.name,
    resolvedClientType: clientType,
    resolvedDifficulty: difficulty,
    resolvedBriefingLevel: briefingLevel,
    resolvedDeadlineMode: deadlineMode,
    resolvedRevisions: revisions,
    resolvedShowBudget: showBudget,
  };

  const briefing: CommissionBriefing = {
    title,
    concept,
    openingLine: pick(persona.openingLines),
    clientNote: pick(persona.notes),
    character,
    checklist,
    budget,
    formatLabel,
    detailedRequirements,
  };

  return {
    id: crypto.randomUUID(),
    clientId: persona.id,
    clientName,
    clientAvatar: persona.avatar,
    title,
    difficulty,
    briefing,
    config,
    deadline,
    deadlineMode: deadlineModeLabel,
    revisionsAllowed: revisions,
    revisionsUsed: 0,
    status: 'em-andamento',
    xpEarned: 0,
    createdAt: now,
    updatedAt: now,
    sourceOC: input.sourceOC ? { id: input.sourceOC.id, name: input.sourceOC.name } : undefined,
  };
}

export function computeDeadline(difficulty: CommissionDifficulty, mode: CommissionDeadlineMode): number | null {
  if (mode === 'sem-prazo') return null;
  const days =
    mode === 'data-limite'
      ? DEADLINE_DAYS.medio[difficulty]
      : DEADLINE_DAYS[mode][difficulty];
  return Date.now() + days * 24 * 60 * 60 * 1000;
}

/** Reação de aprovação do cliente ao receber a entrega (Fase 1: sempre aprova). */
export function pickApprovalReaction(clientType: CommissionClientType): string {
  return pick(CLIENT_PERSONAS[clientType].approvalReactions);
}

// ═════════════════════════════════════════════════════════════════════════════
// FORMATAÇÃO DE PRAZO
// ═════════════════════════════════════════════════════════════════════════════

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Contagem regressiva simples: "2d 4h restantes" / "Atrasado há 1d 3h". */
export function formatCountdown(deadline: number, now = Date.now()): string {
  const diff = deadline - now;
  const abs = Math.abs(diff);
  const days = Math.floor(abs / (24 * 60 * 60 * 1000));
  const hours = Math.floor((abs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const mins = Math.floor((abs % (60 * 60 * 1000)) / (60 * 1000));
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0 || days === 0) parts.push(`${hours}h`);
  if (days === 0) parts.push(`${mins}min`);
  const text = parts.join(' ');
  return diff >= 0 ? `${text} restantes` : `Atrasado há ${text}`;
}

export function isOverdue(deadline: number | null, now = Date.now()): boolean {
  return deadline !== null && deadline < now;
}
