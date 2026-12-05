import { useState, useEffect, useRef, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Dices, 
  Lock, 
  Unlock, 
  Check, 
  RotateCcw, 
  Play, 
  StopCircle, 
  Layers, 
  Zap,
  Info
} from 'lucide-react';
import { CATEGORY_GROUPS, DEFAULT_CATEGORIES, HAIR_STYLES_DATABASE, OCCUPATIONS_DATABASE } from '../data/categories';
import type { CategoryGroup, RouletteCategory, RouletteItem, AgeGroup } from '../types';

interface RouletteProps {
  onAddAttribute: (attr: {
    categoryId: string;
    category: string;
    icon: string;
    groupId: string;
    value: string;
    color: string;
  }) => void;
  savedAttributes?: Record<string, { value: string; color: string }>;
  currentAgeGroup?: AgeGroup;
  onAgeGroupChange?: (group: AgeGroup) => void;
  anatomy?: { breasts: boolean; penis: boolean; vulva: boolean };
  onAnatomyChange?: (anatomy: { breasts: boolean; penis: boolean; vulva: boolean }) => void;
  onNavigateToProfile?: () => void;
}

export default function Roulette({
  onAddAttribute,
  savedAttributes = {},
  currentAgeGroup = 'jovem-adulto',
  onAgeGroupChange,
  anatomy = { breasts: false, penis: false, vulva: false },
  onAnatomyChange,
  onNavigateToProfile,
}: RouletteProps) {
  // Estado de grupos e categorias
  const [activeGroupId, setActiveGroupId] = useState<string>('aparencia');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('hair-color');
  const [lockedCategories, setLockedCategories] = useState<Set<string>>(new Set());

  // Estado da roleta física
  const [currentAngle, setCurrentAngle] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [selectedResult, setSelectedResult] = useState<{ category: RouletteCategory; item: RouletteItem } | null>(null);

  // Estado do Giro Automático (Girar Grupo / Girar Tudo)
  const [autoSpinState, setAutoSpinState] = useState<{
    active: boolean;
    queue: RouletteCategory[];
    total: number;
    current: number;
    label: string;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Regra de segurança para menores
  const isMinor = currentAgeGroup === 'crianca' || currentAgeGroup === 'adolescente';

  // Grupos visíveis (oculta intimidade se for menor de idade)
  const availableGroups = useMemo(() => {
    return CATEGORY_GROUPS.filter(g => {
      if (g.hiddenFromRoulette) return false;
      if (g.id === 'intimidade' && isMinor) return false;
      return true;
    });
  }, [isMinor]);

  // Filtra categorias visíveis com base nas regras de idade, anatomia e cabelo
  const isCategoryVisible = (cat: RouletteCategory): boolean => {
    if (isMinor && cat.groupId === 'intimidade') return false;

    // Seios
    if (['breasts-size', 'breasts-features'].includes(cat.id)) {
      return !!anatomy.breasts;
    }
    // Pênis
    if (['penis-length', 'penis-thickness', 'penis-shape', 'penis-pubic', 'penis-features'].includes(cat.id)) {
      return !!anatomy.penis;
    }
    // Vulva
    if (['vulva-appearance', 'vulva-pubic', 'vulva-features'].includes(cat.id)) {
      return !!anatomy.vulva;
    }

    return true;
  };

  // Categorias ativas no grupo selecionado
  const groupCategories = useMemo(() => {
    return DEFAULT_CATEGORIES.filter(c => c.groupId === activeGroupId && isCategoryVisible(c));
  }, [activeGroupId, isMinor, anatomy]);

  // Categoria atual com itens dinâmicos (ex: penteados adaptados por comprimento)
  const currentCategory = useMemo(() => {
    const base = DEFAULT_CATEGORIES.find(c => c.id === activeCategoryId);
    if (!base) return groupCategories[0] || DEFAULT_CATEGORIES[0];

    // Se for estilo de cabelo, adapta conforme comprimento salvo
    if (base.id === 'hair-style') {
      const hairLen = savedAttributes['hair-length']?.value.toLowerCase() || '';
      let styleList = HAIR_STYLES_DATABASE['default'];
      if (hairLen.includes('curto')) styleList = HAIR_STYLES_DATABASE['short'];
      else if (hairLen.includes('médio') || hairLen.includes('medio')) styleList = HAIR_STYLES_DATABASE['medium'];
      else if (hairLen.includes('longo')) styleList = HAIR_STYLES_DATABASE['long'];
      return { ...base, items: styleList };
    }

    // Se for carreira, adapta conforme área de atuação
    if (base.id === 'occupation-career') {
      const area = savedAttributes['occupation-area']?.value.toLowerCase() || '';
      let occList = OCCUPATIONS_DATABASE['default'];
      if (area.includes('artística') || area.includes('artistica')) occList = OCCUPATIONS_DATABASE['artistic'];
      else if (area.includes('empresarial')) occList = OCCUPATIONS_DATABASE['business'];
      else if (area.includes('segurança') || area.includes('seguranca')) occList = OCCUPATIONS_DATABASE['security'];
      else if (area.includes('natureza')) occList = OCCUPATIONS_DATABASE['nature'];
      else if (area.includes('esporte')) occList = OCCUPATIONS_DATABASE['sports'];
      else if (area.includes('saúde') || area.includes('saude')) occList = OCCUPATIONS_DATABASE['health'];
      else if (area.includes('magia')) occList = OCCUPATIONS_DATABASE['magic'];
      return { ...base, items: occList };
    }

    return base;
  }, [activeCategoryId, groupCategories, savedAttributes]);

  // Alterna travas de segurança individuais
  const toggleLockCategory = (catId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLockedCategories(prev => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  };

  // Alterna anatomia íntima
  const handleToggleAnatomy = (type: 'breasts' | 'penis' | 'vulva', checked: boolean) => {
    if (!onAnatomyChange) return;
    const next = { ...anatomy };
    if (type === 'penis' && checked) {
      next.penis = true;
      next.vulva = false; // Exclusividade mútua
    } else if (type === 'vulva' && checked) {
      next.vulva = true;
      next.penis = false; // Exclusividade mútua
    } else {
      next[type] = checked;
    }
    onAnatomyChange(next);
  };

  // Desenha a roleta no Canvas
  const drawWheel = (rotation: number, cat: RouletteCategory) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 10;
    const items = cat.items || [];
    const n = items.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (n === 0) {
      ctx.fillStyle = '#1b1828';
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const arc = (Math.PI * 2) / n;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    items.forEach((item, i) => {
      const startAngle = i * arc - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, startAngle + arc);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(9, 8, 15, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Rótulo do segmento
      ctx.save();
      const mid = startAngle + arc / 2;
      ctx.translate(Math.cos(mid) * radius * 0.65, Math.sin(mid) * radius * 0.65);
      ctx.rotate(mid + Math.PI / 2);
      ctx.font = `600 ${n > 14 ? 10 : n > 10 ? 11 : 12}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      
      const words = item.text.split(' ');
      if (words.length > 1 && item.text.length > 10) {
        ctx.fillText(words[0], 0, -6);
        ctx.fillText(words.slice(1).join(' '), 0, 8);
      } else {
        ctx.fillText(item.text, 0, 2);
      }
      ctx.restore();
    });

    // Borda externa
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(160, 120, 255, 0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.restore();
  };

  // Re-desenha a roleta ao trocar de categoria
  useEffect(() => {
    drawWheel(currentAngle, currentCategory);
  }, [currentCategory, currentAngle]);

  // Garante categoria ativa válida dentro do grupo
  useEffect(() => {
    if (!groupCategories.some(c => c.id === activeCategoryId)) {
      if (groupCategories.length > 0) {
        setActiveCategoryId(groupCategories[0].id);
      }
    }
  }, [activeGroupId, groupCategories, activeCategoryId]);

  // Executa animação física de giro
  const runSpinAnimation = (cat: RouletteCategory, fast: boolean, onFinish: (item: RouletteItem) => void) => {
    const items = cat.items;
    const n = items.length;
    const arc = (Math.PI * 2) / n;
    const spins = (Math.floor(Math.random() * 4) + (fast ? 3 : 5)) * Math.PI * 2;
    const extra = Math.random() * Math.PI * 2;
    const totalRotation = spins + extra;
    const fromAngle = currentAngle;
    const duration = fast ? 900 : 3600;
    const startTime = performance.now();

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

    const frame = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const angle = fromAngle + totalRotation * easeOut(progress);
      setCurrentAngle(angle);
      drawWheel(angle, cat);

      if (progress < 1) {
        animFrameIdRef.current = requestAnimationFrame(frame);
      } else {
        animFrameIdRef.current = null;
        const TAU = Math.PI * 2;
        const normalized = ((-angle % TAU) + TAU) % TAU;
        const winningIndex = Math.floor(normalized / arc) % n;
        onFinish(items[winningIndex]);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(frame);
  };

  // Giro manual de uma única roleta
  const handleSpinSingle = () => {
    if (isSpinning || autoSpinState?.active) return;
    if (lockedCategories.has(currentCategory.id)) return;

    setIsSpinning(true);
    setSelectedResult(null);

    runSpinAnimation(currentCategory, false, (winningItem) => {
      setIsSpinning(false);
      setSelectedResult({ category: currentCategory, item: winningItem });

      // Dispara confetes sutis
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.65 },
        colors: ['#a078ff', '#ff6eb4', '#3ff2c8', '#ffd700']
      });
    });
  };

  // Sorteio Automático em Lote (Grupo ou Tudo)
  const startBatchSpin = (catsToSpin: RouletteCategory[], label: string) => {
    if (isSpinning || autoSpinState?.active) return;
    if (!catsToSpin.length) return;

    setAutoSpinState({
      active: true,
      queue: [...catsToSpin],
      total: catsToSpin.length,
      current: 0,
      label,
    });
  };

  // Loop do giro automático
  useEffect(() => {
    if (!autoSpinState?.active) return;

    if (autoSpinState.queue.length === 0) {
      // Finalizou o lote completo
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a078ff', '#ff6eb4', '#ffd700', '#3ff2c8']
      });
      setAutoSpinState(null);
      setIsSpinning(false);
      return;
    }

    const nextCat = autoSpinState.queue[0];
    setActiveGroupId(nextCat.groupId);
    setActiveCategoryId(nextCat.id);

    setIsSpinning(true);

    const timer = setTimeout(() => {
      runSpinAnimation(nextCat, true, (winningItem) => {
        // Grava automaticamente o atributo sorteado
        onAddAttribute({
          categoryId: nextCat.id,
          category: nextCat.name,
          icon: nextCat.icon,
          groupId: nextCat.groupId,
          value: winningItem.text,
          color: winningItem.color,
        });

        setSelectedResult({ category: nextCat, item: winningItem });

        // Avança na fila
        setAutoSpinState(prev => {
          if (!prev) return null;
          return {
            ...prev,
            queue: prev.queue.slice(1),
            current: prev.current + 1,
          };
        });
      });
    }, 250);

    return () => clearTimeout(timer);
  }, [autoSpinState?.queue.length, autoSpinState?.active]);

  // Cancela o giro automático
  const handleCancelAutoSpin = () => {
    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }
    setAutoSpinState(null);
    setIsSpinning(false);
  };

  // Girar todas as roletas do grupo atual
  const handleSpinGroup = () => {
    const unlocked = groupCategories.filter(c => !lockedCategories.has(c.id));
    startBatchSpin(unlocked, `Girando Grupo: ${CATEGORY_GROUPS.find(g => g.id === activeGroupId)?.name}`);
  };

  // Girar todas as roletas desbloqueadas de todo o sistema
  const handleSpinAll = () => {
    const allUnlocked = DEFAULT_CATEGORIES.filter(c => isCategoryVisible(c) && !lockedCategories.has(c.id));
    startBatchSpin(allUnlocked, 'Girando Todas as Roletas');
  };

  // Salva o resultado atual no personagem
  const handleCommitCurrentResult = () => {
    if (!selectedResult) return;
    onAddAttribute({
      categoryId: selectedResult.category.id,
      category: selectedResult.category.name,
      icon: selectedResult.category.icon,
      groupId: selectedResult.category.groupId,
      value: selectedResult.item.text,
      color: selectedResult.item.color,
    });
  };

  const isCurrentSaved = selectedResult && savedAttributes[selectedResult.category.id]?.value === selectedResult.item.text;

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      
      {/* ── PAINEL DE CONFIGURAÇÃO DE IDENTIDADE & ANATOMIA ── */}
      <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-5 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-studio-border pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🧬</span>
            <div>
              <h3 className="font-display font-bold text-sm text-neutral-100">Configuração de Identidade &amp; Anatomia</h3>
              <p className="text-[11px] text-neutral-400">Define faixas de segurança e desbloqueia roletas exclusivas de anatomia.</p>
            </div>
          </div>
          {isMinor && (
            <span className="text-[11px] font-bold px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" /> Menor de Idade (Conteúdo Íntimo Bloqueado)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          
          {/* Faixa Etária */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
              👶 Faixa Etária
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[
                { id: 'crianca', label: 'Criança' },
                { id: 'adolescente', label: 'Adolescente' },
                { id: 'jovem-adulto', label: 'Jovem Adulto' },
                { id: 'adulto', label: 'Adulto' },
                { id: 'idoso', label: 'Idoso' },
              ].map(ag => {
                const isSelected = currentAgeGroup === ag.id;
                return (
                  <button
                    key={ag.id}
                    onClick={() => onAgeGroupChange && onAgeGroupChange(ag.id as AgeGroup)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold text-center transition-all border ${
                      isSelected
                        ? 'bg-forge-violet/20 border-forge-violet text-forge-violet shadow-[0_0_12px_rgba(160,120,255,0.2)]'
                        : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200 hover:bg-studio-800'
                    }`}
                  >
                    {ag.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Anatomia Corporal Íntima (desabilitada para menores) */}
          <div className={isMinor ? 'opacity-40 pointer-events-none' : ''}>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
              🍒 Anatomia Íntima (Desbloqueia Roletas Específicas)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleToggleAnatomy('breasts', !anatomy.breasts)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                  anatomy.breasts
                    ? 'bg-forge-pink/20 border-forge-pink text-forge-pink'
                    : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <span>{anatomy.breasts ? '✓' : '○'}</span> Seios
              </button>

              <button
                onClick={() => handleToggleAnatomy('penis', !anatomy.penis)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                  anatomy.penis
                    ? 'bg-forge-teal/20 border-forge-teal text-forge-teal'
                    : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <span>{anatomy.penis ? '✓' : '○'}</span> Pênis
              </button>

              <button
                onClick={() => handleToggleAnatomy('vulva', !anatomy.vulva)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                  anatomy.vulva
                    ? 'bg-forge-gold/20 border-forge-gold text-forge-gold'
                    : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <span>{anatomy.vulva ? '✓' : '○'}</span> Vulva
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ── SELETOR DE GRUPOS DE ROLETAS ── */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {availableGroups.map(group => {
          const isActive = group.id === activeGroupId;
          return (
            <button
              key={group.id}
              onClick={() => {
                setActiveGroupId(group.id);
                setSelectedResult(null);
              }}
              style={{
                borderColor: isActive ? group.color : 'transparent',
                backgroundColor: isActive ? `${group.color}25` : undefined,
                color: isActive ? group.color : undefined,
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                isActive
                  ? 'shadow-[0_4px_16px_rgba(0,0,0,0.4)] scale-105'
                  : 'bg-studio-900 border-studio-border text-neutral-400 hover:text-neutral-100 hover:bg-studio-850'
              }`}
            >
              <span>{group.icon}</span>
              {group.name}
            </button>
          );
        })}
      </div>

      {/* ── BARRA DE PROGRESSO DO GIRO EM LOTE ── */}
      {autoSpinState?.active && (
        <div className="bg-studio-900/90 border border-forge-violet/50 rounded-2xl p-4 flex flex-col gap-2 shadow-2xl backdrop-blur-xl animate-pulse">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-forge-violet flex items-center gap-2">
              <Zap className="w-4 h-4 animate-bounce" /> {autoSpinState.label}
            </span>
            <span className="text-neutral-400">
              {autoSpinState.current} / {autoSpinState.total}
            </span>
          </div>
          <div className="w-full bg-studio-950 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-forge-violet via-forge-pink to-forge-gold h-full transition-all duration-300"
              style={{ width: `${(autoSpinState.current / autoSpinState.total) * 100}%` }}
            />
          </div>
          <button
            onClick={handleCancelAutoSpin}
            className="self-end text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 mt-1"
          >
            <StopCircle className="w-3.5 h-3.5" /> Cancelar Giro
          </button>
        </div>
      )}

      {/* ── TABS DAS ROLETAS DO GRUPO (COM BOTÃO DE LOCK 🔒) ── */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {groupCategories.map(cat => {
          const isActive = cat.id === currentCategory.id;
          const isLocked = lockedCategories.has(cat.id);
          const hasSaved = !!savedAttributes[cat.id];

          return (
            <div
              key={cat.id}
              className={`flex items-center rounded-xl overflow-hidden border transition-all ${
                isActive 
                  ? 'border-forge-violet bg-forge-violet/15 shadow-[0_0_15px_rgba(160,120,255,0.25)]' 
                  : 'border-studio-border bg-studio-900 hover:border-neutral-500'
              }`}
            >
              <button
                onClick={() => {
                  setActiveCategoryId(cat.id);
                  setSelectedResult(null);
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-neutral-200"
              >
                <span>{cat.icon}</span>
                {cat.name}
                {hasSaved && <span className="w-1.5 h-1.5 rounded-full bg-forge-teal" title="Já possui valor salvo" />}
              </button>

              <button
                onClick={(e) => toggleLockCategory(cat.id, e)}
                className={`p-1.5 border-l border-studio-border transition-colors ${
                  isLocked ? 'text-forge-gold bg-forge-gold/10' : 'text-neutral-500 hover:text-neutral-300'
                }`}
                title={isLocked ? 'Desbloquear roleta' : 'Bloquear (não re-sortear)'}
              >
                {isLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── ÁREA CENTRAL: ROLETA CANVAS + DISPLAY DE RESULTADO ── */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-6">
        
        {/* Roleta com Ponteiro Dourado */}
        <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] flex items-center justify-center flex-shrink-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20 text-forge-gold text-2xl drop-shadow-[0_0_10px_rgba(255,215,0,0.8)] pointer-events-none animate-pulse">
            ▼
          </div>
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className={`w-full h-full rounded-full shadow-[0_0_50px_rgba(0,0,0,0.6)] border-4 border-studio-border ${
              isSpinning ? 'shadow-[0_0_40px_rgba(160,120,255,0.4)]' : ''
            }`}
          />
          <div className="absolute w-12 h-12 rounded-full bg-studio-950 border-2 border-forge-violet/60 shadow-[0_0_15px_rgba(160,120,255,0.4)] flex items-center justify-center pointer-events-none z-10 text-forge-gold font-bold">
            ✦
          </div>
        </div>

        {/* Controles e Display do Resultado */}
        <div className="flex flex-col items-center md:items-start gap-4 max-w-xs w-full">
          
          <div className="w-full bg-studio-900 border border-studio-border rounded-2xl p-5 text-center flex flex-col items-center justify-center min-h-[120px] shadow-xl relative overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
              {currentCategory.icon} {currentCategory.name}
            </span>
            <span className="text-xl sm:text-2xl font-bold font-display text-neutral-100 my-1">
              {selectedResult ? selectedResult.item.text : (savedAttributes[currentCategory.id]?.value || '—')}
            </span>
            {isCurrentSaved && (
              <span className="text-[11px] text-forge-teal font-semibold flex items-center gap-1 mt-1">
                <Check className="w-3.5 h-3.5" /> Salvo no Perfil
              </span>
            )}
          </div>

          <button
            onClick={handleSpinSingle}
            disabled={isSpinning || autoSpinState?.active || lockedCategories.has(currentCategory.id)}
            className={`w-full py-3.5 rounded-2xl font-display font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl transition-all ${
              lockedCategories.has(currentCategory.id)
                ? 'bg-studio-800 text-neutral-500 cursor-not-allowed border border-studio-border'
                : 'bg-gradient-to-r from-forge-violet via-forge-pink to-forge-gold text-white shadow-[0_0_25px_rgba(160,120,255,0.4)] hover:scale-105 active:scale-95'
            }`}
          >
            {lockedCategories.has(currentCategory.id) ? (
              <>
                <Lock className="w-4 h-4" /> Roleta Bloqueada
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" /> Girar Roleta
              </>
            )}
          </button>

          <button
            onClick={handleCommitCurrentResult}
            disabled={!selectedResult || isCurrentSaved}
            className="w-full py-2.5 rounded-xl font-semibold text-xs border border-forge-teal/40 bg-forge-teal/10 text-forge-teal hover:bg-forge-teal/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Check className="w-3.5 h-3.5" /> Adicionar ao Perfil
          </button>

        </div>

      </div>

      {/* ── BARRA DE AÇÕES EM LOTE (GIRAR GRUPO / GIRAR TUDO) ── */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-studio-border">
        <button
          onClick={handleSpinGroup}
          disabled={isSpinning || autoSpinState?.active}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs bg-studio-900 border border-forge-violet/40 text-forge-violet hover:bg-forge-violet/10 transition-all shadow-lg hover:scale-105"
        >
          <Layers className="w-4 h-4" />
          Girar Todo o Grupo ({groupCategories.length} roletas)
        </button>

        <button
          onClick={handleSpinAll}
          disabled={isSpinning || autoSpinState?.active}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs bg-gradient-to-r from-forge-gold/20 to-forge-pink/20 border border-forge-gold/40 text-forge-gold hover:bg-forge-gold/30 transition-all shadow-lg hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-forge-gold" />
          Girar Todas as Roletas Desbloqueadas
        </button>

        {onNavigateToProfile && (
          <button
            onClick={onNavigateToProfile}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-xs bg-studio-850 text-neutral-300 hover:text-white border border-studio-border transition-all"
          >
            Ver Perfil Completo →
          </button>
        )}
      </div>

    </div>
  );
}