import { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Scissors,
  Dices,
  Search,
  Heart,
  Check,
  CheckCircle2,
  Copy,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ZoomIn,
  Filter,
  History,
} from 'lucide-react';
import type { HairstyleItem, OCAttributeImage, OCAttributeValue } from '../types';

export interface HairOCAttribute extends OCAttributeValue {
  categoryId: string;
}

interface HairstylesProps {
  savedAttributes?: Record<string, OCAttributeValue>;
  onApplyAttributes?: (attrs: HairOCAttribute[]) => void;
}

const FAVORITES_KEY = 'ocforge_hairstyles_favorites';
const PAGE_SIZE = 24;

const TAG_GROUPS: { id: string; label: string; tags: string[] }[] = [
  {
    id: 'length',
    label: 'Comprimento',
    tags: ['Short', 'Medium', 'Long', 'Buzz Cut', 'Shaved Head'],
  },
  {
    id: 'texture',
    label: 'Textura',
    tags: ['Straight', 'Wavy', 'Curly', 'Afro', 'Fine', 'Thick', 'Coarse', 'Braids'],
  },
  {
    id: 'style',
    label: 'Estilo & Técnica',
    tags: [
      'Classic',
      'Texture',
      'Quiff',
      'Fade',
      'Skin Fade',
      'taper',
      'Fringe',
      'Scissor Cut',
      'Side Part',
      'Centre Part',
      'Mullet',
      'crop',
      'French Crop',
      'Slicked Back',
      'Pompadour',
      'Undercut',
      '90s Throwback',
    ],
  },
  {
    id: 'face',
    label: 'Formato de Rosto',
    tags: [
      'Oval Face Shape',
      'Round Face Shape',
      'Square Face Shape',
      'Rectangle Face Shape',
      'Diamond Face Shape',
      'Triangle Face Shape',
      'Long Face Shape',
    ],
  },
  {
    id: 'color',
    label: 'Cor',
    tags: ['Black', 'Brown', 'Blonde', 'Grey', 'Red', 'Dyed'],
  },
];

const TAG_LABELS_PT: Record<string, string> = {
  Short: 'Curto',
  Medium: 'Médio',
  Long: 'Longo',
  'Buzz Cut': 'Raspado (Buzz)',
  'Shaved Head': 'Careca / Raspado',
  Straight: 'Liso',
  Wavy: 'Ondulado',
  Curly: 'Cacheado',
  Afro: 'Afro / Crespo',
  Fine: 'Fino',
  Thick: 'Grosso / Volumoso',
  Coarse: 'Áspero / Espesso',
  Braids: 'Tranças',
  Black: 'Preto',
  Brown: 'Castanho',
  Blonde: 'Loiro',
  Grey: 'Grisalho / Cinza',
  Red: 'Ruivo',
  Dyed: 'Tingido',
};

function getImgUrl(path: string): string {
  if (!path) return '';
  return path.startsWith('/') ? path : `/${path}`;
}

function buildHairImages(item: HairstyleItem, preferredImage?: string): OCAttributeImage[] {
  const ordered = preferredImage
    ? [preferredImage, ...item.images.filter((img) => img !== preferredImage)]
    : item.images;

  return ordered.filter(Boolean).map((img, idx) => ({
    label: item.title,
    image: getImgUrl(img),
    badge: idx === 0 ? 'Principal' : `Foto ${idx + 1}`,
    surface: 'dark' as const,
  }));
}

function mapTagsToHairAttributes(item: HairstyleItem, preferredImage?: string): HairOCAttribute[] {
  const hairImages = buildHairImages(item, preferredImage);
  const result: HairOCAttribute[] = [
    {
      categoryId: 'hair-style',
      category: 'Corte / Penteado',
      icon: '💇',
      groupId: 'aparencia',
      value: item.title,
      color: '#ff6eb4',
      images: hairImages.length > 0 ? hairImages : undefined,
    },
  ];

  const tagSet = new Set(item.tags.map((t) => t.toLowerCase()));

  if (tagSet.has('shaved head')) {
    result.push({ categoryId: 'hair-length', category: 'Comprimento do Cabelo', icon: '📏', groupId: 'aparencia', value: 'Careca (Rendido)', color: '#212121' });
  } else if (tagSet.has('buzz cut')) {
    result.push({ categoryId: 'hair-length', category: 'Comprimento do Cabelo', icon: '📏', groupId: 'aparencia', value: 'Muito Curto', color: '#9e9e9e' });
  } else if (tagSet.has('short')) {
    result.push({ categoryId: 'hair-length', category: 'Comprimento do Cabelo', icon: '📏', groupId: 'aparencia', value: 'Curto', color: '#607d8b' });
  } else if (tagSet.has('medium')) {
    result.push({ categoryId: 'hair-length', category: 'Comprimento do Cabelo', icon: '📏', groupId: 'aparencia', value: 'Médio', color: '#3f51b5' });
  } else if (tagSet.has('long')) {
    result.push({ categoryId: 'hair-length', category: 'Comprimento do Cabelo', icon: '📏', groupId: 'aparencia', value: 'Longo', color: '#ab47bc' });
  }

  if (tagSet.has('braids')) {
    result.push({ categoryId: 'hair-type', category: 'Textura do Cabelo', icon: '🌊', groupId: 'aparencia', value: 'Trançado', color: '#9c27b0' });
  } else if (tagSet.has('afro')) {
    result.push({ categoryId: 'hair-type', category: 'Textura do Cabelo', icon: '🌊', groupId: 'aparencia', value: 'Crespo', color: '#795548' });
  } else if (tagSet.has('curly')) {
    result.push({ categoryId: 'hair-type', category: 'Textura do Cabelo', icon: '🌊', groupId: 'aparencia', value: 'Cacheado', color: '#ff5722' });
  } else if (tagSet.has('wavy')) {
    result.push({ categoryId: 'hair-type', category: 'Textura do Cabelo', icon: '🌊', groupId: 'aparencia', value: 'Ondulado', color: '#ff9800' });
  } else if (tagSet.has('straight')) {
    result.push({ categoryId: 'hair-type', category: 'Textura do Cabelo', icon: '🌊', groupId: 'aparencia', value: 'Liso', color: '#f5d67b' });
  }

  if (tagSet.has('black')) {
    result.push({ categoryId: 'hair-color', category: 'Cor do Cabelo', icon: '💇', groupId: 'aparencia', value: 'Preto', color: '#1a1a2e' });
  } else if (tagSet.has('blonde')) {
    result.push({ categoryId: 'hair-color', category: 'Cor do Cabelo', icon: '💇', groupId: 'aparencia', value: 'Loiro', color: '#f5d67b' });
  } else if (tagSet.has('brown')) {
    result.push({ categoryId: 'hair-color', category: 'Cor do Cabelo', icon: '💇', groupId: 'aparencia', value: 'Castanho', color: '#7d4f3a' });
  } else if (tagSet.has('red')) {
    result.push({ categoryId: 'hair-color', category: 'Cor do Cabelo', icon: '💇', groupId: 'aparencia', value: 'Ruivo', color: '#c0392b' });
  } else if (tagSet.has('grey')) {
    result.push({ categoryId: 'hair-color', category: 'Cor do Cabelo', icon: '💇', groupId: 'aparencia', value: 'Cinza', color: '#9e9e9e' });
  }

  return result;
}

export default function Hairstyles({ savedAttributes = {}, onApplyAttributes }: HairstylesProps) {
  const [catalog, setCatalog] = useState<HairstyleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Filtros e busca
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activeTagGroup, setActiveTagGroup] = useState<string>('length');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Seleção, galeria, sorteio e histórico
  const [selectedItem, setSelectedItem] = useState<HairstyleItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [rollHistory, setRollHistory] = useState<HairstyleItem[]>([]);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const rollTimerRef = useRef<number | null>(null);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    let cancelled = false;
    fetch('/assets/hairstyles/catalog.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<HairstyleItem[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setCatalog(data);
        if (data.length > 0) {
          const initial = data[Math.floor(Math.random() * data.length)];
          setSelectedItem(initial);
          setActiveImageIdx(0);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : 'Erro ao carregar catálogo');
        setLoading(false);
      });

    return () => {
      cancelled = true;
      if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignora erro de quota
    }
  }, [favorites]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const allTagsWithCount = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of catalog) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [catalog]);

  const tagCountMap = useMemo(() => new Map(allTagsWithCount), [allTagsWithCount]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalog.filter((item) => {
      if (onlyFavorites && !favoriteSet.has(item.id)) return false;
      if (selectedTags.length > 0) {
        const itemTags = new Set(item.tags);
        for (const t of selectedTags) {
          if (!itemTags.has(t)) return false;
        }
      }
      if (q) {
        const hay = `${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [catalog, search, selectedTags, onlyFavorites, favoriteSet]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedTags, onlyFavorites]);

  const selectItem = (item: HairstyleItem) => {
    setSelectedItem(item);
    setActiveImageIdx(0);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedTags([]);
    setOnlyFavorites(false);
  };

  const handleRollRandom = () => {
    const pool = filteredItems.length > 0 ? filteredItems : catalog;
    if (pool.length === 0 || isRolling) return;

    setIsRolling(true);
    let ticks = 0;
    const maxTicks = pool.length > 1 ? 8 : 1;

    if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);

    rollTimerRef.current = window.setInterval(() => {
      ticks += 1;
      const candidate = pool[Math.floor(Math.random() * pool.length)];
      setSelectedItem(candidate);
      setActiveImageIdx(0);

      if (ticks >= maxTicks) {
        if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
        rollTimerRef.current = null;
        setIsRolling(false);

        const finalPick =
          pool.length > 1 && selectedItem && candidate.id === selectedItem.id
            ? pool[(pool.indexOf(candidate) + 1) % pool.length]
            : candidate;

        setSelectedItem(finalPick);
        setActiveImageIdx(0);
        setRollHistory((prev) => [
          finalPick,
          ...prev.filter((h) => h.id !== finalPick.id),
        ].slice(0, 8));

        confetti({
          particleCount: 35,
          spread: 55,
          origin: { y: 0.65 },
          colors: ['#a078ff', '#ff6eb4', '#ffd700', '#3ff2c8'],
        });
      }
    }, 55);
  };

  const handleApplyStyleOnly = () => {
    if (!selectedItem || !onApplyAttributes) return;
    const hairImages = buildHairImages(selectedItem, mainImage);
    onApplyAttributes([
      {
        categoryId: 'hair-style',
        category: 'Corte / Penteado',
        icon: '💇',
        groupId: 'aparencia',
        value: selectedItem.title,
        color: '#ff6eb4',
        images: hairImages.length > 0 ? hairImages : undefined,
      },
    ]);
    showToast(`💇 Corte aplicado ao OC: ${selectedItem.title}`);
  };

  const handleApplyWithTags = () => {
    if (!selectedItem || !onApplyAttributes) return;
    const attrs = mapTagsToHairAttributes(selectedItem, mainImage);
    onApplyAttributes(attrs);
    showToast(`✦ Corte + ${attrs.length - 1} atributos de cabelo aplicados ao OC!`);
  };

  const handleCopyReference = () => {
    if (!selectedItem) return;
    const text = [
      `Corte/Penteado: ${selectedItem.title}`,
      `Tags: ${selectedItem.tags.join(', ')}`,
      selectedItem.description ? `Descrição: ${selectedItem.description}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    navigator.clipboard.writeText(text);
    showToast('📋 Referência do corte copiada!');
  };

  const currentImages = selectedItem?.images || [];
  const mainImage = currentImages[activeImageIdx] || currentImages[0] || '';
  const currentOCHair = [
    savedAttributes['hair-style']?.value,
    savedAttributes['hair-length']?.value,
    savedAttributes['hair-type']?.value,
    savedAttributes['hair-color']?.value,
  ].filter(Boolean);

  if (loading) {
    return (
      <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-12 text-center">
        <Scissors className="w-8 h-8 text-forge-pink mx-auto mb-3 animate-pulse" />
        <p className="text-sm text-neutral-300 font-semibold">Carregando acervo de penteados...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="bg-studio-900/60 border border-red-500/30 rounded-2xl p-8 text-center">
        <p className="text-sm text-red-400 font-semibold">
          Não foi possível carregar o catálogo de cabelos: {loadError}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 max-w-7xl mx-auto">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-studio-900/95 text-forge-teal border border-forge-teal/40 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur-md text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-forge-teal" />
          {toastMessage}
        </div>
      )}

      {/* ── Barra Superior: Busca, Sorteio & Status do OC ── */}
      <div className="bg-studio-900/70 border border-studio-border rounded-2xl p-4 flex flex-col gap-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-forge-pink/15 border border-forge-pink/30 text-forge-pink">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-neutral-100 tracking-wide">
                Laboratório de Cabelos &amp; Cortes
              </h2>
              <p className="text-xs text-neutral-400">
                {catalog.length} referências catalogadas • {filteredItems.length} no filtro atual
                {currentOCHair.length > 0 && (
                  <span className="text-forge-pink ml-2">
                    • OC atual: {currentOCHair.join(' · ')}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                showFilters || selectedTags.length > 0
                  ? 'bg-studio-800 text-neutral-100 border-forge-violet/40'
                  : 'bg-studio-850 text-neutral-400 border-studio-border hover:text-neutral-200'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              Filtros {selectedTags.length > 0 && `(${selectedTags.length})`}
            </button>

            <button
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                onlyFavorites
                  ? 'bg-forge-pink/20 text-forge-pink border-forge-pink/40'
                  : 'bg-studio-850 text-neutral-300 border-studio-border hover:border-forge-pink/30'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-forge-pink' : ''}`} />
              Favoritos ({favorites.length})
            </button>

            <button
              onClick={handleRollRandom}
              disabled={isRolling || filteredItems.length === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-forge-violet to-forge-pink text-white shadow-[0_0_20px_rgba(255,110,180,0.35)] hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
              {selectedTags.length > 0 || search || onlyFavorites
                ? `Sortear do Filtro (${filteredItems.length})`
                : 'Sortear Corte Aleatório'}
            </button>
          </div>
        </div>

        {/* Busca + Filtro rápido de tags */}
        {showFilters && (
          <div className="pt-3 border-t border-studio-border flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome, estilo, celebridade ou tag (ex: mullet, fade, curly, fringe)..."
                  className="w-full bg-studio-850 border border-studio-border rounded-xl pl-9 pr-8 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) toggleTag(e.target.value);
                }}
                className="bg-studio-850 border border-studio-border rounded-xl px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet cursor-pointer max-w-[220px]"
              >
                <option value="">+ Adicionar qualquer tag...</option>
                {allTagsWithCount.map(([tag, count]) => (
                  <option key={tag} value={tag}>
                    {tag} ({count})
                  </option>
                ))}
              </select>

              {(selectedTags.length > 0 || search || onlyFavorites) && (
                <button
                  onClick={handleClearFilters}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-neutral-100 bg-studio-850 border border-studio-border"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpar
                </button>
              )}
            </div>

            {/* Abas de grupos de tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {TAG_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  onClick={() => setActiveTagGroup(grp.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                    activeTagGroup === grp.id
                      ? 'bg-forge-violet/20 text-forge-violet border border-forge-violet/40'
                      : 'bg-studio-850 text-neutral-400 border border-transparent hover:text-neutral-200'
                  }`}
                >
                  {grp.label}
                </button>
              ))}
            </div>

            {/* Chips do grupo ativo */}
            <div className="flex flex-wrap gap-1.5">
              {TAG_GROUPS.find((g) => g.id === activeTagGroup)?.tags.map((tag) => {
                const active = selectedTags.includes(tag);
                const count = tagCountMap.get(tag) || 0;
                const pt = TAG_LABELS_PT[tag];
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                      active
                        ? 'bg-forge-pink/25 text-forge-pink border-forge-pink/50 shadow-[0_0_10px_rgba(255,110,180,0.2)]'
                        : 'bg-studio-850/80 text-neutral-300 border-studio-border hover:border-forge-violet/40'
                    }`}
                  >
                    {pt ? `${pt} (${tag})` : tag}
                    <span className="ml-1 text-[10px] opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Tags ativas selecionadas */}
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-neutral-400 font-semibold">Ativos:</span>
                {selectedTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-forge-teal/15 text-forge-teal border border-forge-teal/40 hover:bg-forge-teal/25"
                  >
                    {tag}
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Histórico rápido da sessão */}
        {rollHistory.length > 1 && (
          <div className="pt-2 border-t border-studio-border/60 flex items-center gap-2 overflow-x-auto pb-1">
            <span className="flex items-center gap-1 text-[11px] text-neutral-400 font-semibold shrink-0">
              <History className="w-3.5 h-3.5" />
              Recentes:
            </span>
            {rollHistory.map((item) => (
              <button
                key={item.id}
                onClick={() => selectItem(item)}
                className={`px-2.5 py-1 rounded-lg text-[11px] whitespace-nowrap transition-all border ${
                  selectedItem?.id === item.id
                    ? 'bg-forge-violet/20 text-forge-violet border-forge-violet/40 font-semibold'
                    : 'bg-studio-850 text-neutral-400 border-studio-border hover:text-neutral-200'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Corpo Principal: Destaque do Sorteio + Explorador ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-5 items-start">
        {/* COLUNA ESQUERDA: Card do Penteado Selecionado / Sorteado */}
        <div className="bg-studio-900/80 border border-studio-border rounded-2xl p-4 flex flex-col gap-4 backdrop-blur-md lg:sticky lg:top-20">
          {selectedItem ? (
            <>
              {/* Galeria de Imagens */}
              <div className="relative rounded-xl overflow-hidden bg-studio-950 border border-studio-border aspect-square group">
                {mainImage ? (
                  <img
                    src={getImgUrl(mainImage)}
                    alt={selectedItem.title}
                    onClick={() => setLightboxImage(getImgUrl(mainImage))}
                    className={`w-full h-full object-cover cursor-zoom-in transition-transform duration-300 ${
                      isRolling ? 'scale-105 opacity-75 blur-[1px]' : 'group-hover:scale-[1.02]'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
                    Sem imagem
                  </div>
                )}

                {/* Botões de ações na foto */}
                <button
                  onClick={() => toggleFavorite(selectedItem.id)}
                  title={favoriteSet.has(selectedItem.id) ? 'Remover dos favoritos' : 'Favoritar corte'}
                  className="absolute top-3 right-3 p-2 rounded-full bg-studio-950/75 border border-white/10 backdrop-blur-md hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favoriteSet.has(selectedItem.id)
                        ? 'fill-forge-pink text-forge-pink'
                        : 'text-neutral-200'
                    }`}
                  />
                </button>

                {mainImage && (
                  <button
                    onClick={() => setLightboxImage(getImgUrl(mainImage))}
                    title="Ampliar foto"
                    className="absolute bottom-3 right-3 p-2 rounded-full bg-studio-950/75 border border-white/10 backdrop-blur-md text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                )}

                {currentImages.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveImageIdx((i) => (i - 1 + currentImages.length) % currentImages.length)
                      }
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-studio-950/75 border border-white/10 text-white hover:bg-studio-900 transition-colors"
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveImageIdx((i) => (i + 1) % currentImages.length)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-studio-950/75 border border-white/10 text-white hover:bg-studio-900 transition-colors"
                      aria-label="Próxima foto"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-studio-950/80 border border-white/10 text-[11px] font-semibold text-neutral-200">
                      Foto {activeImageIdx + 1} / {currentImages.length}
                    </span>
                  </>
                )}
              </div>

              {/* Miniaturas quando há múltiplas fotos do corte */}
              {currentImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {currentImages.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                        idx === activeImageIdx
                          ? 'border-forge-pink shadow-[0_0_10px_rgba(255,110,180,0.4)]'
                          : 'border-studio-border opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={getImgUrl(img)} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Título & Descrição */}
              <div>
                <h3 className="font-display font-bold text-lg text-neutral-100 leading-snug">
                  {selectedItem.title}
                </h3>
                {selectedItem.description && (
                  <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                    {selectedItem.description}
                  </p>
                )}
              </div>

              {/* Tags clicáveis */}
              <div className="flex flex-wrap gap-1.5">
                {selectedItem.tags.map((tag) => {
                  const isFiltered = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      title="Clique para filtrar por esta tag"
                      className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors ${
                        isFiltered
                          ? 'bg-forge-pink/20 text-forge-pink border-forge-pink/40'
                          : 'bg-studio-850 text-neutral-300 border-studio-border hover:border-forge-violet/40'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              {/* Botões de Aplicação ao OC */}
              <div className="flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleApplyStyleOnly}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-forge-teal/15 text-forge-teal border border-forge-teal/40 hover:bg-forge-teal/25 transition-all"
                  >
                    <Check className="w-4 h-4" />
                    Aplicar Corte ao OC
                  </button>

                  <button
                    onClick={handleApplyWithTags}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-forge-violet/15 text-forge-violet border border-forge-violet/40 hover:bg-forge-violet/25 transition-all"
                    title="Aplica também Comprimento, Textura e Cor extraídos das tags"
                  >
                    <Sparkles className="w-4 h-4" />
                    Aplicar + Tags
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleRollRandom}
                    disabled={isRolling || filteredItems.length === 0}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-studio-800 text-neutral-200 border border-studio-border hover:bg-studio-700 transition-all"
                  >
                    <Dices className="w-3.5 h-3.5 text-forge-gold" />
                    Sortear Outro
                  </button>

                  <button
                    onClick={handleCopyReference}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-studio-800 text-neutral-300 border border-studio-border hover:bg-studio-700 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Ref.
                  </button>
                </div>
              </div>

              {/* Detalhes do artigo (se houver) */}
              {selectedItem.paragraphs.length > 0 && (
                <details className="bg-studio-850/60 border border-studio-border rounded-xl p-3 text-xs text-neutral-300">
                  <summary className="cursor-pointer font-semibold text-neutral-200 select-none">
                    Notas &amp; Detalhes do Corte ({selectedItem.paragraphs.length})
                  </summary>
                  <div className="mt-2.5 flex flex-col gap-2 max-h-48 overflow-y-auto pr-1 text-[11px] leading-relaxed text-neutral-400">
                    {selectedItem.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {selectedItem.sourceUrl && (
                      <a
                        href={selectedItem.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-forge-violet hover:underline mt-1"
                      >
                        Ver página original <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </details>
              )}
            </>
          ) : (
            <div className="py-16 text-center text-sm text-neutral-400">
              Nenhum corte selecionado.
            </div>
          )}
        </div>

        {/* COLUNA DIREITA: Grade Explorável */}
        <div className="flex flex-col gap-4">
          {filteredItems.length === 0 ? (
            <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-12 text-center">
              <p className="text-sm text-neutral-300 font-semibold">
                Nenhum corte encontrado com esses filtros.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-3 px-4 py-2 rounded-xl text-xs font-semibold bg-forge-violet/20 text-forge-violet border border-forge-violet/40 hover:bg-forge-violet/30"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                {filteredItems.slice(0, visibleCount).map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  const isFav = favoriteSet.has(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => selectItem(item)}
                      className={`group cursor-pointer rounded-xl overflow-hidden border transition-all flex flex-col bg-studio-900/70 ${
                        isSelected
                          ? 'border-forge-pink ring-2 ring-forge-pink/30 shadow-[0_0_20px_rgba(255,110,180,0.2)]'
                          : 'border-studio-border hover:border-forge-violet/50 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="relative aspect-square bg-studio-950 overflow-hidden">
                        {item.images[0] && (
                          <img
                            src={getImgUrl(item.images[0])}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        {item.images.length > 1 && (
                          <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-studio-950/80 text-[10px] font-semibold text-neutral-200 border border-white/10">
                            {item.images.length} fotos
                          </span>
                        )}
                        {isFav && (
                          <Heart className="w-3.5 h-3.5 fill-forge-pink text-forge-pink absolute top-1.5 right-1.5 drop-shadow" />
                        )}
                      </div>

                      <div className="p-2.5 flex flex-col gap-1.5 flex-1">
                        <h4 className="text-xs font-semibold text-neutral-100 line-clamp-2 leading-snug">
                          {item.title}
                        </h4>
                        <div className="flex flex-wrap gap-1 mt-auto pt-1">
                          {item.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-1.5 py-0.5 rounded bg-studio-850 text-[10px] text-neutral-400 truncate max-w-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {visibleCount < filteredItems.length && (
                <div className="flex justify-center pt-2">
                  <button
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-studio-850 text-neutral-200 border border-studio-border hover:border-forge-violet/50 hover:bg-studio-800 transition-all"
                  >
                    Carregar mais ({filteredItems.length - visibleCount} restantes)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal Lightbox de Zoom */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-studio-900 border border-white/20 text-white hover:bg-studio-800"
            aria-label="Fechar ampliação"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Visualização ampliada"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
