/**
 * OC Forge — Aba Commissions (Fase 1 / MVP)
 *
 * Simula pedidos de commission com um cliente fictício: lista, configuração
 * (tudo escolhível ou aleatório), briefing gerado das abas existentes,
 * entrega da arte, reação do cliente, autoavaliação e histórico simples.
 * Persistência em Dexie (tabela `commissions`). Nada de IA externa.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Briefcase,
  Plus,
  Dices,
  Search,
  Clock,
  Check,
  Star,
  Upload,
  Send,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  XCircle,
  Calendar,
  Sparkles,
  ImageIcon,
  MessageSquare,
} from 'lucide-react';
import { db } from '../db/db';
import type {
  Commission,
  CommissionStatus,
  CommissionDifficulty,
  CommissionClientType,
  CommissionDeadlineMode,
  CommissionCharacterMode,
  CommissionRandomParts,
} from '../types';
import {
  CLIENT_PERSONAS,
  DIFFICULTY_LABELS,
  buildCommission,
  pickApprovalReaction,
  formatDate,
  formatCountdown,
  isOverdue,
} from '../data/commissions';
import type { NewCommissionInput } from '../data/commissions';
import { getSelectableSpeciesAndVariants, getTaxonAncestors } from '../data/taxonomy';

// ═════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═════════════════════════════════════════════════════════════════════════════

const STATUS_META: Record<CommissionStatus, { label: string; classes: string }> = {
  'em-andamento': { label: 'Em andamento', classes: 'bg-forge-blue/10 text-forge-blue border-forge-blue/30' },
  'aguardando-revisao': { label: 'Aguardando revisão', classes: 'bg-forge-gold/10 text-forge-gold border-forge-gold/30' },
  concluida: { label: 'Concluída', classes: 'bg-forge-teal/10 text-forge-teal border-forge-teal/30' },
  cancelada: { label: 'Cancelada', classes: 'bg-neutral-500/10 text-neutral-400 border-neutral-500/30' },
};

function formatDuration(ms: number): string {
  const mins = Math.floor(ms / (60 * 1000));
  if (mins < 60) return `${mins}min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ${mins % 60}min`;
  const days = Math.floor(hours / 24);
  return `${days}d ${hours % 24}h`;
}

function normalizeText(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

// ═════════════════════════════════════════════════════════════════════════════
// CONFIGURAÇÃO — NOVA COMMISSION
// ═════════════════════════════════════════════════════════════════════════════

const CLIENT_OPTIONS: { value: CommissionClientType | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 'detalhista', label: 'Detalhista' },
  { value: 'vago', label: 'Vago' },
  { value: 'indeciso', label: 'Indeciso' },
  { value: 'apressado', label: 'Apressado' },
];

const DIFFICULTY_OPTIONS: { value: CommissionDifficulty | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 'retrato', label: 'Retrato' },
  { value: 'meio-corpo', label: 'Meio corpo' },
  { value: 'ficha-completa', label: 'Ficha completa' },
];

const BRIEFING_OPTIONS: { value: 'completo' | 'conceito' | 'minimalista' | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 'completo', label: 'Completo' },
  { value: 'conceito', label: 'Só o conceito' },
  { value: 'minimalista', label: 'Minimalista' },
];

const DEADLINE_OPTIONS: { value: CommissionDeadlineMode | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 'curto', label: 'Curto' },
  { value: 'medio', label: 'Médio' },
  { value: 'longo', label: 'Longo' },
  { value: 'data-limite', label: 'Só data limite' },
  { value: 'sem-prazo', label: 'Sem prazo' },
];

const REVISION_OPTIONS: { value: 0 | 1 | 2 | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 0, label: 'Nenhuma' },
  { value: 1, label: '1 rodada' },
  { value: 2, label: '2 rodadas' },
];

const CHARACTER_OPTIONS: { value: CommissionCharacterMode | 'aleatorio'; label: string }[] = [
  { value: 'aleatorio', label: '🎲 Aleatório' },
  { value: 'sortear-tudo', label: 'Sortear tudo' },
  { value: 'sortear-parte', label: 'Sortear só uma parte' },
  { value: 'eu-escolho', label: 'Eu escolho a espécie' },
];

const PART_LABELS: { key: keyof CommissionRandomParts; label: string }[] = [
  { key: 'species', label: 'Espécie' },
  { key: 'traits', label: 'Traços' },
  { key: 'hair', label: 'Cabelo' },
  { key: 'wardrobe', label: 'Guarda-roupa' },
  { key: 'palette', label: 'Paleta e estilo' },
];

interface ConfigViewProps {
  onCreate: (input: NewCommissionInput) => void;
  onCancel: () => void;
}

function ConfigView({ onCreate, onCancel }: ConfigViewProps) {
  const [clientType, setClientType] = useState<CommissionClientType | 'aleatorio'>('aleatorio');
  const [difficulty, setDifficulty] = useState<CommissionDifficulty | 'aleatorio'>('aleatorio');
  const [briefingLevel, setBriefingLevel] = useState<'completo' | 'conceito' | 'minimalista' | 'aleatorio'>('aleatorio');
  const [deadlineMode, setDeadlineMode] = useState<CommissionDeadlineMode | 'aleatorio'>('aleatorio');
  const [revisions, setRevisions] = useState<0 | 1 | 2 | 'aleatorio'>('aleatorio');
  const [characterMode, setCharacterMode] = useState<CommissionCharacterMode | 'aleatorio'>('aleatorio');
  const [showBudget, setShowBudget] = useState<boolean | 'aleatorio'>('aleatorio');
  const [randomParts, setRandomParts] = useState<CommissionRandomParts>({
    species: true,
    traits: false,
    hair: false,
    wardrobe: false,
    palette: true,
  });
  const [speciesSearch, setSpeciesSearch] = useState('');
  const [chosenSpeciesId, setChosenSpeciesId] = useState<string>('');

  const allSpecies = useMemo(() => {
    return getSelectableSpeciesAndVariants('all').map((node) => {
      const ancestors = getTaxonAncestors(node.id);
      const classNode = ancestors.find((n) => n.rank === 'class');
      return { id: node.id, name: node.name, image: node.image, className: classNode?.name ?? '' };
    });
  }, []);

  const speciesResults = useMemo(() => {
    const q = normalizeText(speciesSearch.trim());
    const pool = q === '' ? allSpecies : allSpecies.filter((s) => normalizeText(s.name).includes(q));
    return pool.slice(0, 30);
  }, [speciesSearch, allSpecies]);

  const chosenSpecies = allSpecies.find((s) => s.id === chosenSpeciesId);

  const handleRandomizeAll = () => {
    setClientType('aleatorio');
    setDifficulty('aleatorio');
    setBriefingLevel('aleatorio');
    setDeadlineMode('aleatorio');
    setRevisions('aleatorio');
    setCharacterMode('aleatorio');
    setShowBudget('aleatorio');
  };

  const handleSubmit = () => {
    onCreate({
      clientType,
      difficulty,
      briefingLevel,
      deadlineMode,
      revisions,
      characterMode,
      showBudget,
      randomParts,
      chosenSpeciesId: chosenSpeciesId || undefined,
    });
  };

  const selectClass =
    'w-full bg-studio-850 border border-studio-border rounded-xl px-4 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-forge-violet transition-colors';

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3">
        <button
          onClick={onCancel}
          className="p-2 rounded-lg border border-studio-border text-neutral-300 hover:bg-studio-900 transition-colors"
          title="Voltar"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="font-display font-bold text-xl text-neutral-100">Nova commission</h2>
          <p className="text-[11px] text-neutral-400">
            Configure a simulação — cada opção pode ser escolhida ou deixada no aleatório.
          </p>
        </div>
      </div>

      <button
        onClick={handleRandomizeAll}
        className="w-full py-3 rounded-xl font-semibold text-sm border border-forge-gold/40 bg-forge-gold/10 text-forge-gold hover:bg-forge-gold/20 transition-all flex items-center justify-center gap-2"
      >
        <Dices className="w-4 h-4" /> Sortear tudo
      </button>

      <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-5 flex flex-col gap-5">
        {/* Cliente */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Tipo de cliente</label>
          <select value={clientType} onChange={(e) => setClientType(e.target.value as CommissionClientType | 'aleatorio')} className={selectClass}>
            {CLIENT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {clientType !== 'aleatorio' && (
            <p className="text-[11px] text-neutral-400 mt-1.5">{CLIENT_PERSONAS[clientType].description}</p>
          )}
        </div>

        {/* Dificuldade */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Dificuldade</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as CommissionDifficulty | 'aleatorio')} className={selectClass}>
            {DIFFICULTY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Briefing */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Briefing</label>
          <select value={briefingLevel} onChange={(e) => setBriefingLevel(e.target.value as 'completo' | 'conceito' | 'minimalista' | 'aleatorio')} className={selectClass}>
            {BRIEFING_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Prazo */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Prazo</label>
          <select value={deadlineMode} onChange={(e) => setDeadlineMode(e.target.value as CommissionDeadlineMode | 'aleatorio')} className={selectClass}>
            {DEADLINE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Revisões */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Rodadas de revisão</label>
          <select
            value={String(revisions)}
            onChange={(e) => setRevisions(e.target.value === 'aleatorio' ? 'aleatorio' : (Number(e.target.value) as 0 | 1 | 2))}
            className={selectClass}
          >
            {REVISION_OPTIONS.map((o) => (
              <option key={String(o.value)} value={String(o.value)}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Personagem */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Personagem</label>
          <select value={characterMode} onChange={(e) => setCharacterMode(e.target.value as CommissionCharacterMode | 'aleatorio')} className={selectClass}>
            {CHARACTER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {characterMode === 'sortear-parte' && (
            <div className="flex flex-wrap gap-2 mt-3">
              {PART_LABELS.map((part) => (
                <button
                  key={part.key}
                  onClick={() => setRandomParts((prev) => ({ ...prev, [part.key]: !prev[part.key] }))}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    randomParts[part.key]
                      ? 'bg-forge-violet/20 text-forge-violet border-forge-violet/40'
                      : 'bg-studio-850 text-neutral-400 border-studio-border'
                  }`}
                >
                  {randomParts[part.key] ? '🎲 ' : ''}{part.label}
                </button>
              ))}
              <p className="w-full text-[11px] text-neutral-400">
                As partes marcadas com 🎲 são sorteadas; as outras seguem a linhagem da espécie ou um padrão neutro.
              </p>
            </div>
          )}

          {characterMode === 'eu-escolho' && (
            <div className="mt-3">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  value={speciesSearch}
                  onChange={(e) => setSpeciesSearch(e.target.value)}
                  placeholder="Buscar espécie (ex.: lobo, coruja, axolote)..."
                  className="w-full bg-studio-850 border border-studio-border rounded-xl px-4 py-2.5 pl-10 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors"
                />
              </div>
              {chosenSpecies && (
                <div className="flex items-center gap-3 mt-3 p-2 rounded-xl bg-forge-teal/10 border border-forge-teal/30">
                  {chosenSpecies.image && (
                    <img src={`/${chosenSpecies.image}`} alt={chosenSpecies.name} className="w-10 h-10 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-neutral-100">{chosenSpecies.name}</p>
                    <p className="text-[11px] text-neutral-400">{chosenSpecies.className}</p>
                  </div>
                  <button onClick={() => setChosenSpeciesId('')} className="ml-auto text-xs text-neutral-400 hover:text-neutral-200">
                    Trocar
                  </button>
                </div>
              )}
              {!chosenSpecies && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 max-h-64 overflow-y-auto pr-1">
                  {speciesResults.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setChosenSpeciesId(s.id)}
                      className="flex items-center gap-2 p-2 rounded-xl bg-studio-850 border border-studio-border hover:border-forge-violet transition-colors text-left"
                    >
                      {s.image ? (
                        <img src={`/${s.image}`} alt={s.name} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                      ) : (
                        <span className="w-9 h-9 rounded-lg bg-studio-900 flex items-center justify-center text-sm shrink-0">🐾</span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-neutral-100 truncate">{s.name}</span>
                        <span className="block text-[10px] text-neutral-500 truncate">{s.className}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {!chosenSpecies && speciesSearch.trim() !== '' && speciesResults.length === 0 && (
                <p className="text-xs text-neutral-400 mt-3">Nenhuma espécie encontrada com esse nome.</p>
              )}
            </div>
          )}
        </div>

        {/* Orçamento */}
        <div>
          <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Orçamento fictício</label>
          <select
            value={showBudget === 'aleatorio' ? 'aleatorio' : showBudget ? 'sim' : 'nao'}
            onChange={(e) => setShowBudget(e.target.value === 'aleatorio' ? 'aleatorio' : e.target.value === 'sim')}
            className={selectClass}
          >
            <option value="aleatorio">🎲 Aleatório</option>
            <option value="sim">Mostrar</option>
            <option value="nao">Esconder</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full py-3 rounded-xl font-semibold text-sm bg-forge-violet text-white hover:bg-forge-violet/80 transition-all flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4" /> Gerar briefing
      </button>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DETALHE DA COMMISSION
// ═════════════════════════════════════════════════════════════════════════════

interface DetailViewProps {
  commission: Commission;
  onBack: () => void;
  onUpdate: (id: string, patch: Partial<Commission>) => Promise<void>;
  onToast: (msg: string) => void;
}

function DetailView({ commission, onBack, onUpdate, onToast }: DetailViewProps) {
  const [deliveryImage, setDeliveryImage] = useState<string>('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [followedBriefing, setFollowedBriefing] = useState(true);
  const [rating, setRating] = useState(5);
  const [reviewNotes, setReviewNotes] = useState('');

  const persona = CLIENT_PERSONAS[commission.clientId as CommissionClientType];
  const char = commission.briefing.character;
  const overdue = isOverdue(commission.deadline);
  const deliveredInTime =
    commission.deliveredAt != null && (commission.deadline === null || commission.deliveredAt <= commission.deadline);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast('⚠️ O arquivo precisa ser uma imagem.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setDeliveryImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleDeliver = async () => {
    if (!deliveryImage) {
      onToast('⚠️ Anexe a arte final antes de entregar.');
      return;
    }
    await onUpdate(commission.id, {
      deliveredImage: deliveryImage,
      deliveryNote,
      deliveredAt: Date.now(),
      status: 'aguardando-revisao',
      clientReaction: pickApprovalReaction(commission.clientId as CommissionClientType),
    });
    onToast('📨 Entrega enviada! O cliente respondeu.');
  };

  const handleConclude = async () => {
    await onUpdate(commission.id, {
      status: 'concluida',
      selfReview: {
        followedBriefing,
        onTime: deliveredInTime,
        rating,
        notes: reviewNotes,
      },
    });
    onToast('🎉 Commission concluída e registrada no histórico!');
  };

  const handleCancel = async () => {
    if (!window.confirm('Cancelar esta commission? Ela vai para o histórico como cancelada.')) return;
    await onUpdate(commission.id, { status: 'cancelada' });
    onToast('Commission cancelada.');
  };

  const toggleChecklist = async (itemId: string) => {
    const checklist = commission.briefing.checklist.map((item) =>
      item.id === itemId ? { ...item, done: !item.done } : item
    );
    await onUpdate(commission.id, { briefing: { ...commission.briefing, checklist } });
  };

  const cardClass = 'bg-studio-900/60 border border-studio-border rounded-2xl p-5';

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex items-start gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-lg border border-studio-border text-neutral-300 hover:bg-studio-900 transition-colors shrink-0"
          title="Voltar"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display font-bold text-xl text-neutral-100">{commission.title}</h2>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${STATUS_META[commission.status].classes}`}>
              {STATUS_META[commission.status].label}
            </span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-1">
            {DIFFICULTY_LABELS[commission.difficulty]} • Cliente: {commission.clientName} • Criada em {formatDate(commission.createdAt)}
          </p>
        </div>
      </div>

      {/* Cliente */}
      <div className={`${cardClass} flex items-start gap-4`}>
        <span className="text-4xl leading-none">{commission.clientAvatar}</span>
        <div className="min-w-0">
          <p className="font-semibold text-neutral-100">{commission.clientName}</p>
          <p className="text-[11px] font-semibold" style={{ color: persona.color }}>
            Cliente {persona.label}
          </p>
          <p className="text-xs text-neutral-400 mt-1">{persona.description}</p>
          <p className="text-sm text-neutral-200 mt-2 italic">“{commission.briefing.openingLine}”</p>
        </div>
      </div>

      {/* Briefing */}
      <div className={cardClass}>
        <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
          <MessageSquare className="w-4 h-4 text-forge-violet" /> Briefing
        </h3>
        <p className="text-sm text-neutral-200">{commission.briefing.concept}</p>
        <p className="text-xs text-neutral-400 mt-2 italic">“{commission.briefing.clientNote}”</p>
        {commission.briefing.budget !== null && (
          <p className="text-sm font-semibold text-forge-gold mt-3">
            Orçamento fictício: R$ {commission.briefing.budget},00
          </p>
        )}
      </div>

      {/* Personagem sorteado */}
      <div className={cardClass}>
        <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-forge-pink" /> Personagem sorteado
        </h3>
        <div className="flex gap-4">
          {char.speciesImage ? (
            <img src={`/${char.speciesImage}`} alt={char.speciesName} className="w-28 h-28 rounded-xl object-cover shrink-0" />
          ) : (
            <span className="w-28 h-28 rounded-xl bg-studio-850 flex items-center justify-center text-3xl shrink-0">🐾</span>
          )}
          <div className="min-w-0 text-sm">
            <p className="font-semibold text-neutral-100">{char.speciesName}</p>
            <p className="text-[11px] text-neutral-400">{char.className} • Estilo {char.styleName}</p>
            <p className="text-xs text-neutral-300 mt-2">
              <span className="font-semibold">Cabelo:</span> {char.hair}
              <span className="inline-block w-3 h-3 rounded-full ml-1.5 align-middle" style={{ backgroundColor: char.hairColor }} />
            </p>
            {char.wardrobe.length > 0 && (
              <p className="text-xs text-neutral-300 mt-1">
                <span className="font-semibold">Guarda-roupa:</span>{' '}
                {char.wardrobe.map((w) => w.pieceName).join(' • ')}
              </p>
            )}
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-xs text-neutral-400">{char.paletteName}:</span>
              {char.paletteColors.map((c) => (
                <span key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} title={c} />
              ))}
            </div>
          </div>
        </div>
        {char.traits.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {char.traits.map((t) => (
              <span key={t.categoryId} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-studio-850 border border-studio-border text-neutral-300">
                {t.categoryName}: {t.optionText}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Checklist */}
      <div className={cardClass}>
        <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
          <CheckCircle2 className="w-4 h-4 text-forge-teal" /> Checklist do pedido
        </h3>
        <div className="flex flex-col gap-2">
          {commission.briefing.checklist.map((item) => (
            <button
              key={item.id}
              onClick={() => void toggleChecklist(item.id)}
              disabled={commission.status === 'concluida' || commission.status === 'cancelada'}
              className="flex items-center gap-2.5 text-left p-2 rounded-xl hover:bg-studio-850 transition-colors disabled:cursor-default"
            >
              <span
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                  item.done ? 'bg-forge-teal border-forge-teal text-studio-950' : 'border-neutral-500 text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </span>
              <span className={`text-sm ${item.done ? 'text-neutral-500 line-through' : 'text-neutral-200'}`}>{item.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Prazo */}
      <div className={cardClass}>
        <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4 text-forge-blue" /> Prazo
        </h3>
        {commission.deadline === null ? (
          <p className="text-sm text-neutral-300">Sem prazo — desenhe no seu ritmo.</p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-neutral-200">Entregar até {formatDate(commission.deadline)}</p>
            <span
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                overdue
                  ? 'bg-red-500/10 text-red-400 border-red-500/30'
                  : 'bg-forge-blue/10 text-forge-blue border-forge-blue/30'
              }`}
            >
              <Clock className="w-3 h-3" />
              {commission.deadlineMode === 'tempo-real'
                ? formatCountdown(commission.deadline)
                : 'Data limite'}
            </span>
            {overdue && commission.status === 'em-andamento' && (
              <p className="w-full text-xs text-red-400">
                Prazo estourado — você ainda pode entregar, e isso fica registrado como entrega com atraso.
              </p>
            )}
          </div>
        )}
        <p className="text-[11px] text-neutral-500 mt-2">
          Revisões: {commission.revisionsUsed}/{commission.revisionsAllowed} usadas
        </p>
      </div>

      {/* Entrega */}
      {commission.status === 'em-andamento' && (
        <div className={cardClass}>
          <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
            <Send className="w-4 h-4 text-forge-gold" /> Entrega
          </h3>
          <label className="w-full py-8 rounded-xl border border-dashed border-studio-border bg-studio-850/50 hover:border-forge-violet transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer text-center">
            <Upload className="w-6 h-6 text-neutral-400" />
            {deliveryImage ? (
              <img src={deliveryImage} alt="Arte final" className="max-h-48 rounded-lg object-contain" />
            ) : (
              <span className="text-xs text-neutral-400">Clique para anexar a arte final (imagem)</span>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
          </label>
          <textarea
            value={deliveryNote}
            onChange={(e) => setDeliveryNote(e.target.value)}
            placeholder="Mensagem de entrega para o cliente (opcional)..."
            rows={3}
            className="w-full mt-3 bg-studio-850 border border-studio-border rounded-xl px-4 py-2.5 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors resize-none"
          />
          <button
            onClick={() => void handleDeliver()}
            className="w-full mt-3 py-2.5 rounded-xl font-semibold text-sm bg-forge-gold text-studio-950 hover:bg-forge-gold/80 transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Entregar arte
          </button>
        </div>
      )}

      {/* Reação do cliente + avaliação */}
      {commission.status === 'aguardando-revisao' && (
        <div className={cardClass}>
          <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-forge-teal" /> Resposta do cliente
          </h3>
          {commission.deliveredImage && (
            <img src={commission.deliveredImage} alt="Arte entregue" className="max-h-56 rounded-xl object-contain mb-3" />
          )}
          <p className="text-sm text-neutral-200 italic">“{commission.clientReaction}”</p>
          <p className="text-xs text-neutral-400 mt-2">
            O cliente aprovou! Agora faça sua autoavaliação para concluir a commission.
          </p>

          <div className="mt-4 flex flex-col gap-3">
            <label className="flex items-center gap-2.5 text-sm text-neutral-200 cursor-pointer">
              <input
                type="checkbox"
                checked={followedBriefing}
                onChange={(e) => setFollowedBriefing(e.target.checked)}
                className="w-4 h-4 accent-forge-teal"
              />
              Cumpri o briefing (checklist e itens obrigatórios)
            </label>
            <div>
              <p className="text-xs font-semibold text-neutral-300 mb-1.5">Nota para o meu próprio trabalho</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setRating(n)} title={`${n} de 5`} className="p-0.5">
                    <Star
                      className={`w-6 h-6 ${n <= rating ? 'text-forge-gold fill-forge-gold' : 'text-neutral-600'}`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="O que eu faria diferente na próxima? (opcional)"
              rows={2}
              className="w-full bg-studio-850 border border-studio-border rounded-xl px-4 py-2.5 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors resize-none"
            />
            <button
              onClick={() => void handleConclude()}
              className="w-full py-2.5 rounded-xl font-semibold text-sm bg-forge-teal text-studio-950 hover:bg-forge-teal/80 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> Concluir commission
            </button>
          </div>
        </div>
      )}

      {/* Concluída */}
      {commission.status === 'concluida' && (
        <div className={cardClass}>
          <h3 className="font-semibold text-neutral-100 flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-forge-teal" /> Commission concluída
          </h3>
          {commission.deliveredImage && (
            <img src={commission.deliveredImage} alt="Arte entregue" className="max-h-56 rounded-xl object-contain mb-3" />
          )}
          {commission.deliveredAt && (
            <p className="text-sm text-neutral-300">
              Tempo total: {formatDuration(commission.deliveredAt - commission.createdAt)}
              {' • '}
              {commission.selfReview?.onTime ? 'Entregue no prazo' : 'Entregue com atraso'}
            </p>
          )}
          {commission.selfReview && (
            <div className="mt-2 text-sm text-neutral-300">
              <p>
                Sua nota: {'★'.repeat(commission.selfReview.rating)}
                {'☆'.repeat(5 - commission.selfReview.rating)}
              </p>
              {commission.selfReview.notes && (
                <p className="text-xs text-neutral-400 mt-1 italic">“{commission.selfReview.notes}”</p>
              )}
            </div>
          )}
          {commission.clientReaction && (
            <p className="text-sm text-neutral-200 italic mt-3">“{commission.clientReaction}”</p>
          )}
        </div>
      )}

      {/* Cancelada */}
      {commission.status === 'cancelada' && (
        <div className={`${cardClass} flex items-center gap-3 text-neutral-400`}>
          <XCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">Esta commission foi cancelada e ficou registrada no histórico.</p>
        </div>
      )}

      {(commission.status === 'em-andamento' || commission.status === 'aguardando-revisao') && (
        <button
          onClick={() => void handleCancel()}
          className="w-full py-2.5 rounded-xl font-semibold text-xs border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
        >
          Cancelar commission
        </button>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL — LISTA
// ═════════════════════════════════════════════════════════════════════════════

export default function Commissions() {
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'list' | 'config' | 'detail'>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'todas' | CommissionStatus>('todas');
  const [filterDifficulty, setFilterDifficulty] = useState<'todas' | CommissionDifficulty>('todas');
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [, setTick] = useState(0);

  // Atualiza a contagem regressiva a cada minuto
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 60000);
    return () => clearInterval(t);
  }, []);

  const showToast = useCallback((msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 4000);
  }, []);

  const loadCommissions = useCallback(async () => {
    try {
      const all = await db.commissions.toArray();
      all.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      setCommissions(all);
    } catch (e) {
      console.error('Falha ao carregar commissions', e);
      showToast('⚠️ Erro ao carregar commissions.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void loadCommissions();
  }, [loadCommissions]);

  const updateCommission = useCallback(
    async (id: string, patch: Partial<Commission>) => {
      try {
        await db.commissions.update(id, { ...patch, updatedAt: Date.now() });
        await loadCommissions();
      } catch (e) {
        console.error(e);
        showToast('⚠️ Erro ao salvar alterações.');
      }
    },
    [loadCommissions, showToast]
  );

  const handleCreate = useCallback(
    async (input: NewCommissionInput) => {
      try {
        const commission = buildCommission(input);
        await db.commissions.add(commission);
        await loadCommissions();
        setSelectedId(commission.id);
        setView('detail');
        showToast('✨ Briefing gerado! Boa sorte com a commission.');
      } catch (e) {
        console.error(e);
        showToast('⚠️ Erro ao gerar o briefing.');
      }
    },
    [loadCommissions, showToast]
  );

  const selected = commissions.find((c) => c.id === selectedId) ?? null;

  const filtered = commissions.filter((c) => {
    if (filterStatus !== 'todas' && c.status !== filterStatus) return false;
    if (filterDifficulty !== 'todas' && c.difficulty !== filterDifficulty) return false;
    return true;
  });

  const active = filtered.filter((c) => c.status === 'em-andamento' || c.status === 'aguardando-revisao');
  const done = filtered.filter((c) => c.status === 'concluida');
  const cancelled = filtered.filter((c) => c.status === 'cancelada');

  const openDetail = (id: string) => {
    setSelectedId(id);
    setView('detail');
  };

  const renderCard = (c: Commission) => {
    const overdue = isOverdue(c.deadline) && c.status === 'em-andamento';
    return (
      <button
        key={c.id}
        onClick={() => openDetail(c.id)}
        className="text-left bg-studio-900/60 border border-studio-border rounded-2xl p-4 hover:border-forge-violet transition-colors"
      >
        <div className="flex items-start gap-3">
          {c.briefing.character.speciesImage ? (
            <img
              src={`/${c.briefing.character.speciesImage}`}
              alt={c.briefing.character.speciesName}
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
          ) : (
            <span className="w-16 h-16 rounded-xl bg-studio-850 flex items-center justify-center text-2xl shrink-0">🐾</span>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-neutral-100 truncate">{c.title}</p>
            <p className="text-[11px] text-neutral-400 truncate">
              {c.clientAvatar} {c.clientName} • {DIFFICULTY_LABELS[c.difficulty]}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${STATUS_META[c.status].classes}`}>
                {STATUS_META[c.status].label}
              </span>
              {c.deadline !== null && c.status !== 'concluida' && c.status !== 'cancelada' && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                    overdue
                      ? 'bg-red-500/10 text-red-400 border-red-500/30'
                      : 'bg-forge-blue/10 text-forge-blue border-forge-blue/30'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  {c.deadlineMode === 'tempo-real' ? formatCountdown(c.deadline) : formatDate(c.deadline)}
                </span>
              )}
              {c.status === 'concluida' && c.selfReview && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-forge-gold/10 text-forge-gold border-forge-gold/30">
                  {'★'.repeat(c.selfReview.rating)}
                  {'☆'.repeat(5 - c.selfReview.rating)}
                </span>
              )}
            </div>
          </div>
        </div>
      </button>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Loader2 className="w-8 h-8 text-forge-violet animate-spin mb-3" />
        <p className="text-neutral-400 text-sm">Carregando commissions...</p>
      </div>
    );
  }

  if (view === 'config') {
    return (
      <ConfigView
        onCreate={(input) => void handleCreate(input)}
        onCancel={() => setView('list')}
      />
    );
  }

  if (view === 'detail' && selected) {
    return (
      <DetailView
        commission={selected}
        onBack={() => setView('list')}
        onUpdate={updateCommission}
        onToast={showToast}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-forge-gold" />
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-100">Commissions</h2>
            <p className="text-[11px] text-neutral-400">
              Treine com pedidos de clientes fictícios — briefing, prazo, entrega e revisão.
            </p>
          </div>
        </div>
        <button
          onClick={() => setView('config')}
          className="px-4 py-2.5 rounded-xl font-semibold text-sm bg-forge-violet text-white hover:bg-forge-violet/80 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Nova commission
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2">
        {(['todas', 'em-andamento', 'aguardando-revisao', 'concluida', 'cancelada'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              filterStatus === s
                ? 'bg-forge-violet/20 text-forge-violet border-forge-violet/40'
                : 'bg-studio-900/60 text-neutral-400 border-studio-border'
            }`}
          >
            {s === 'todas' ? 'Todas' : STATUS_META[s].label}
          </button>
        ))}
        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value as 'todas' | CommissionDifficulty)}
          className="ml-auto bg-studio-850 border border-studio-border rounded-full px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet"
        >
          <option value="todas">Todas as dificuldades</option>
          <option value="retrato">Retrato</option>
          <option value="meio-corpo">Meio corpo</option>
          <option value="ficha-completa">Ficha completa</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-studio-900/40 border border-dashed border-studio-border rounded-2xl">
          <ImageIcon className="w-10 h-10 text-neutral-500 mb-3" />
          <p className="text-neutral-300 font-semibold">Nenhuma commission por aqui ainda</p>
          <p className="text-xs text-neutral-500 mt-1 max-w-sm">
            Crie sua primeira commission de treino: o cliente fictício gera o briefing, o prazo e a revisão — é só desenhar.
          </p>
          <button
            onClick={() => setView('config')}
            className="mt-4 px-4 py-2 rounded-xl font-semibold text-sm bg-forge-violet text-white hover:bg-forge-violet/80 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Nova commission
          </button>
        </div>
      ) : (
        <>
          {active.length > 0 && (
            <section>
              <h3 className="font-semibold text-neutral-200 mb-3">Em andamento</h3>
              <div className="grid sm:grid-cols-2 gap-3">{active.map(renderCard)}</div>
            </section>
          )}

          {done.length > 0 && (
            <section>
              <h3 className="font-semibold text-neutral-200 mb-3">
                Histórico — concluídas ({done.length})
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">{done.map(renderCard)}</div>
            </section>
          )}

          {cancelled.length > 0 && (
            <section>
              <h3 className="font-semibold text-neutral-400 mb-3">Canceladas ({cancelled.length})</h3>
              <div className="grid sm:grid-cols-2 gap-3">{cancelled.map(renderCard)}</div>
            </section>
          )}
        </>
      )}

      {statusToast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-studio-900 border border-studio-border text-neutral-100 text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xl">
          {statusToast}
        </div>
      )}
    </div>
  );
}
