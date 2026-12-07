import Roulette from './components/Roulette';
import Profile from './components/Profile';
import type { SavedOC } from './db/db';
import type { AgeGroup, OCAttributeValue, TabType } from './types';
import { useState, useEffect } from 'react';
import {
  Dices,
  User,
  Shirt,
  Scissors,
  PawPrint,
  FolderHeart,
  Settings2,
  Menu,
  X,
  RotateCcw,
  Briefcase,
} from 'lucide-react';
import Wardrobe from './components/Wardrobe';
import Hairstyles from './components/Hairstyles';
import { LS_KEYS } from './utils/helpers';
import MyOCs from './components/MyOCs';
import Manage from './components/Manage';
import PaletteGenerator from './components/PaletteGenerator';
import AgeGenerator from './components/AgeGenerator';
import FurryWizard from './components/FurryWizard';
import Commissions from './components/Commissions';

export default function App() {
  const handleRemoveAttribute = (key: string) => {
    setCharacterAttributes((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleClearAllAttributes = () => {
    pushToUndoStack(characterAttributes);
    setCharacterAttributes({});
  };

  const handleLoadSavedOC = (oc: SavedOC) => {
    setCharacterAttributes(oc.attributes || {});
    setCharacterAgeGroup(oc.ageGroup || 'jovem-adulto');
    setCharacterAnatomy(oc.anatomy || { breasts: false, penis: false, vulva: false });
    setActiveTab('profile');
  };

  const [characterAgeGroup, setCharacterAgeGroup] = useState<AgeGroup>('jovem-adulto');
  const [characterAnatomy, setCharacterAnatomy] = useState({
    breasts: false,
    penis: false,
    vulva: false,
  });
  const [characterAttributes, setCharacterAttributes] = useState<Record<string, OCAttributeValue>>({});

  // ── Histórico de Desfazer (Undo) ──
  const [undoStack, setUndoStack] = useState<Record<string, OCAttributeValue>[]>([]);

  const MAX_UNDO_STACK = 50;

  const pushToUndoStack = (attrs: Record<string, OCAttributeValue>) => {
    setUndoStack((prev) => {
      const next = [...prev, attrs];
      if (next.length > MAX_UNDO_STACK) next.shift();
      return next;
    });
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    const nextStack = undoStack.slice(0, -1);
    setUndoStack(nextStack);
    setCharacterAttributes(previous);
  };

  // ── Persistência via localStorage ──
  useEffect(() => {
    try {
      const savedAttrs = localStorage.getItem(LS_KEYS.attributes);
      if (savedAttrs) {
        setCharacterAttributes(JSON.parse(savedAttrs));
      }
      const savedAge = localStorage.getItem(LS_KEYS.ageGroup);
      if (savedAge) {
        setCharacterAgeGroup(savedAge as AgeGroup);
      }
      const savedAnatomy = localStorage.getItem(LS_KEYS.anatomy);
      if (savedAnatomy) {
        setCharacterAnatomy(JSON.parse(savedAnatomy));
      }
    } catch (e) {
      console.warn('OC Forge: falha ao carregar estado do localStorage', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEYS.attributes, JSON.stringify(characterAttributes));
      localStorage.setItem(LS_KEYS.ageGroup, characterAgeGroup);
      localStorage.setItem(LS_KEYS.anatomy, JSON.stringify(characterAnatomy));
    } catch (e) {
      console.warn('OC Forge: falha ao salvar estado no localStorage', e);
    }
  }, [characterAttributes, characterAgeGroup, characterAnatomy]);

  const handleAddAttribute = (attr: OCAttributeValue & { categoryId: string }) => {
    pushToUndoStack(characterAttributes);
    setCharacterAttributes((prev) => ({
      ...prev,
      [attr.categoryId]: {
        category: attr.category,
        icon: attr.icon,
        groupId: attr.groupId,
        value: attr.value,
        color: attr.color,
        images: attr.images,
      },
    }));
  };

  const [activeTab, setActiveTab] = useState<TabType>('roulette');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commissionSourceOC, setCommissionSourceOC] = useState<SavedOC | null>(null);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'roulette', label: 'Roletas', icon: <Dices className="w-4 h-4" />, color: 'var(--forge-violet)' },
    { id: 'profile', label: 'Perfil', icon: <User className="w-4 h-4" />, color: 'var(--forge-pink)' },
    { id: 'wardrobe', label: 'Guarda-Roupa', icon: <Shirt className="w-4 h-4" />, color: 'var(--forge-teal)' },
    { id: 'hairstyles', label: 'Cabelos', icon: <Scissors className="w-4 h-4" />, color: 'var(--forge-violet)' },
    { id: 'furry', label: 'Furry', icon: <PawPrint className="w-4 h-4" />, color: 'var(--forge-gold)' },
    { id: 'commissions', label: 'Commissions', icon: <Briefcase className="w-4 h-4" />, color: 'var(--forge-blue)' },
    { id: 'myocs', label: 'Meus OCs', icon: <FolderHeart className="w-4 h-4" />, color: 'var(--forge-pink)' },
    { id: 'manage', label: 'Gerenciar', icon: <Settings2 className="w-4 h-4" />, color: 'var(--forge-blue)' },
  ];

  return (
    <div className="min-h-screen bg-nebula flex flex-col font-ui text-neutral-100 selection:bg-forge-violet/30 selection:text-forge-pink">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-studio-950/90 backdrop-blur-xl border-b border-studio-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo & Nome */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('roulette')}>
            <div className="w-8 h-8 rounded-xl bg-gradient-forge flex items-center justify-center shadow-[0_0_20px_rgba(160,120,255,0.4)]">
              <span className="text-xl">✦</span>
            </div>
            <div className="flex flex-col">
              <h1 className="font-display font-bold text-base tracking-tight text-gradient-forge">
                OC Forge Studio
              </h1>
              <span className="text-[10px] tracking-widest text-neutral-500 uppercase font-medium block">
                Character Design & Lookbook
              </span>
            </div>
          </div>

          {/* Navegação Principal */}
          <nav className="hidden md:flex items-center gap-1 bg-studio-900/60 p-1 rounded-xl border border-studio-border/50 backdrop-blur-md">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? `bg-[color:var(--${tab.color.replace('var(--', '').replace(')', '')})]/15 text-[color:var(--${tab.color.replace('var(--', '').replace(')', '')})}] border border-[color:var(--${tab.color.replace('var(--', '').replace(')', '')})]/30 shadow-[0_0_15px_rgba(0,0,0,0.3)]`
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-studio-800/50 border border-transparent'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-studio-900 border border-studio-border/50 text-neutral-300 hover:text-white transition-colors"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-studio-950 border-b border-studio-border px-4 py-3 flex flex-col gap-1 backdrop-blur-2xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left w-full transition-colors ${
                    isActive
                      ? `bg-[color:var(--${tab.color.replace('var(--', '').replace(')', '')})]/15 text-[color:var(--${tab.color.replace('var(--', '').replace(')', '')})}] font-semibold`
                      : 'text-neutral-300 hover:bg-studio-800 hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span className="flex-1">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header contextual da aba ativa */}
        {activeTab !== 'roulette' && (
          <div className="mb-6 flex items-center justify-between gap-4 animate-fade-in">
            <div>
              <h2 className="font-display font-bold text-xl text-neutral-100 tracking-tight">
                {tabs.find((t) => t.id === activeTab)?.label}
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                {getTabDescription(activeTab)}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'roulette' && (
          <>
            <Roulette
              onAddAttribute={handleAddAttribute}
              savedAttributes={characterAttributes}
              currentAgeGroup={characterAgeGroup}
              onAgeGroupChange={setCharacterAgeGroup}
              anatomy={characterAnatomy}
              onAnatomyChange={setCharacterAnatomy}
              onNavigateToProfile={() => setActiveTab('profile')}
            />

            {/* Ferramentas Adicionais */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AgeGenerator
                currentAgeGroup={characterAgeGroup}
                onAgeGroupChange={setCharacterAgeGroup}
                onSaveAge={(age) => {
                  pushToUndoStack(characterAttributes);
                  setCharacterAttributes((prev) => ({
                    ...prev,
                    ['age-generated']: {
                      category: 'Idade',
                      icon: '🎂',
                      groupId: 'extras',
                      value: `${age} anos`,
                      color: '#a078ff',
                    },
                  }));
                }}
              />
              <PaletteGenerator
                onSavePalette={(palette) => {
                  pushToUndoStack(characterAttributes);
                  setCharacterAttributes((prev) => ({
                    ...prev,
                    'color-palette': {
                      category: 'Estilo da Paleta',
                      icon: '🎨',
                      groupId: 'estilo',
                      value: palette.join(' / '),
                      color: palette[0] || '#a078ff',
                    },
                  }));
                }}
              />
            </div>

            {/* Botão de Desfazer */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-forge-violet/50 ${
                  undoStack.length === 0
                    ? 'bg-studio-800 text-neutral-500 cursor-not-allowed border border-studio-border'
                    : 'bg-studio-850 text-neutral-200 border border-studio-border hover:bg-studio-800 hover:text-white'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                {undoStack.length === 0 ? 'Nada para desfazer' : `Desfazer (${undoStack.length})`}
              </button>
            </div>
          </>
        )}

        {activeTab === 'wardrobe' && (
          <Wardrobe
            onApplyToOC={(outfitDesc, styleName, images) => {
              handleAddAttribute({
                categoryId: 'clothing-style',
                category: 'Estilo de Roupa',
                icon: '👗',
                groupId: 'estilo',
                value: `${styleName}: ${outfitDesc}`,
                color: '#3ff2c8',
                images,
              });
            }}
          />
        )}

        {activeTab === 'hairstyles' && (
          <Hairstyles
            savedAttributes={characterAttributes}
            onApplyAttributes={(attrs) => {
              pushToUndoStack(characterAttributes);
              setCharacterAttributes((prev) => {
                const next = { ...prev };
                for (const attr of attrs) {
                  next[attr.categoryId] = {
                    category: attr.category,
                    icon: attr.icon,
                    groupId: attr.groupId,
                    value: attr.value,
                    color: attr.color,
                    images: attr.images,
                  };
                }
                return next;
              });
            }}
          />
        )}

        {activeTab === 'profile' && (
          <Profile
            attributes={characterAttributes}
            onRemoveAttribute={handleRemoveAttribute}
            ageGroup={characterAgeGroup}
            anatomy={characterAnatomy}
            onClearAll={handleClearAllAttributes}
            onCreateCommissionFromOC={(oc) => {
              setCommissionSourceOC(oc);
              setActiveTab('commissions');
            }}
          />
        )}

        {activeTab === 'furry' && (
          <FurryWizard
            onFinalize={(attributes) => {
              pushToUndoStack(characterAttributes);
              setCharacterAttributes((prev) => ({
                ...prev,
                ...attributes,
              }));
              setActiveTab('profile');
            }}
          />
        )}

        {activeTab === 'commissions' && (
          <Commissions
            key={commissionSourceOC?.id || 'default'}
            initialSourceOC={commissionSourceOC ?? undefined}
          />
        )}

        {activeTab === 'myocs' && (
          <MyOCs onLoadOC={handleLoadSavedOC} />
        )}

        {activeTab === 'manage' && (
          <Manage onCategoryChange={() => {}} />
        )}
      </main>
    </div>
  );
}

function getTabDescription(tabId: TabType): string {
  const descriptions: Record<TabType, string> = {
    roulette: 'Gire as roletas para sortear atributos do seu personagem.',
    profile: 'Edite a ficha completa do seu OC e gere retratos com IA.',
    wardrobe: 'Monte figurinos com peças do acervo e especificações técnicas.',
    hairstyles: 'Explore 784 cortes de cabelo do catálogo real.',
    furry: 'Crie personagens antropomórficos passo a passo.',
    commissions: 'Treine o fluxo de commission com clientes fictícios.',
    myocs: 'Gerencie seus personagens salvos.',
    manage: 'Configurações e gerenciamento do estúdio.',
  };
  return descriptions[tabId] || '';
}
