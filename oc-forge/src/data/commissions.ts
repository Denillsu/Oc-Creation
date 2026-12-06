/**
 * OC Forge — Commissions: cliente fictício, textos e gerador de briefing.
 *
 * Tudo aqui é local e determinístico a partir da configuração: nenhum texto
 * vem de IA externa. O briefing sorteia de verdade nas fontes que já
 * existem no app — taxonomia (espécies), DEFAULT_FURRY_TRAITS (traços),
 * HAIR_STYLES_DATABASE (cabelo), WARDROBE_DATABASE (peças) e paletas.
 */

import { HAIR_STYLES_DATABASE } from './categories';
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
  CommissionClientType,
  CommissionConfig,
  CommissionDifficulty,
  CommissionDeadlineMode,
  CommissionRandomParts,
} from '../types';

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
  characterMode: 'sortear-tudo' | 'sortear-parte' | 'eu-escolho' | 'aleatorio';
  showBudget: boolean | 'aleatorio';
  randomParts?: CommissionRandomParts;
  chosenSpeciesId?: string;
}

const DEFAULT_RANDOM_PARTS: CommissionRandomParts = {
  species: true,
  traits: true,
  hair: true,
  wardrobe: true,
  palette: true,
};

function pickHair(): { text: string; color: string } {
  const groups = ['short', 'medium', 'long'] as const;
  const group = pick(groups);
  return pick(HAIR_STYLES_DATABASE[group]);
}

function pickWardrobePieces(count: number) {
  const layers = Object.values(WARDROBE_DATABASE.layers);
  const chosenLayers = pickMany(layers, count);
  return chosenLayers.map((layer) => {
    const piece = pick(layer.items);
    return {
      layerId: layer.id,
      layerLabel: layer.label,
      pieceName: piece.name,
      pieceImage: piece.image,
    };
  });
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
      out.push({ categoryId, categoryName: cat.name, optionId, optionText: opt.text });
    }
  }
  return out.slice(0, 3);
}

function buildCharacter(input: NewCommissionInput, characterMode: 'sortear-tudo' | 'sortear-parte' | 'eu-escolho'): CommissionCharacter {
  const parts: CommissionRandomParts =
    characterMode === 'sortear-tudo'
      ? { species: true, traits: true, hair: true, wardrobe: true, palette: true }
      : characterMode === 'sortear-parte'
        ? { ...DEFAULT_RANDOM_PARTS, ...(input.randomParts ?? {}) }
        : { species: false, traits: true, hair: true, wardrobe: true, palette: true };

  // ── Espécie ──
  let speciesNode = input.chosenSpeciesId && !parts.species ? getTaxonById(input.chosenSpeciesId) : undefined;
  if (!speciesNode) {
    speciesNode = pickWeightedNode(getSelectableSpeciesAndVariants('all'));
  }
  if (!speciesNode) throw new Error('Nenhuma espécie disponível na taxonomia.');
  const speciesId = speciesNode.id;
  const ancestors = getTaxonAncestors(speciesId);
  const classNode = ancestors.find((n) => n.rank === 'class');

  // ── Traços ──
  const traits = parts.traits ? pickTraits(3) : inheritedTraits(speciesId);

  // ── Cabelo ──
  const hair = parts.hair ? pickHair() : { text: 'Solto e Ondulado', color: '#ffd700' };

  // ── Guarda-roupa ──
  const wardrobe = parts.wardrobe ? pickWardrobePieces(2) : [];

  // ── Paleta e estilo ──
  let palette = parts.palette ? pick(DEFAULT_FURRY_PALETTES) : undefined;
  let style = parts.palette ? pick(DEFAULT_FURRY_STYLES) : undefined;
  if (!palette || !style) {
    const inherited = resolveInheritedTraits(speciesId);
    const paletteId = (inherited.colors as string[] | undefined)?.[0];
    const styleId = (inherited.styles as string[] | undefined)?.[0];
    palette = (paletteId ? findPaletteById(paletteId) : undefined) ?? DEFAULT_FURRY_PALETTES[0];
    style = (styleId ? findStyleById(styleId) : undefined) ?? DEFAULT_FURRY_STYLES[0];
  }

  return {
    speciesId,
    speciesName: speciesNode.name,
    speciesImage: speciesNode.image,
    className: classNode?.name ?? '',
    traits,
    hair: hair.text,
    hairColor: hair.color,
    wardrobe,
    paletteId: palette.id,
    paletteName: palette.name,
    paletteColors: palette.colors,
    styleId: style.id,
    styleName: style.name,
  };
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
  const characterMode = resolveRandom(input.characterMode, ['sortear-tudo', 'sortear-parte', 'eu-escolho'] as const);
  const showBudget = input.showBudget === 'aleatorio' ? Math.random() < 0.7 : input.showBudget;

  const persona = CLIENT_PERSONAS[clientType];
  const clientName = pick(persona.names);
  const character = buildCharacter(input, characterMode);

  const formatLabel = DIFFICULTY_LABELS[difficulty];
  const usage = DIFFICULTY_USAGE[difficulty];
  const concept = pick(CONCEPT_TEMPLATES)
    .replace('{species}', character.speciesName)
    .replace('{style}', character.styleName)
    .replace('{palette}', character.paletteName)
    .replace('{usage}', usage);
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
  } else if (briefingLevel === 'conceito') {
    addCheck(`Usar a paleta ${character.paletteName}`);
    addCheck(`Formato: ${formatLabel}`);
  } else {
    addCheck(`Formato: ${formatLabel}`);
  }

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
