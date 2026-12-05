import { useState, useEffect, useMemo } from 'react';
import {
  Settings2,
  Plus,
  Trash2,
  Edit3,
  Save,
  Search,
  List,
  ChevronLeft,
  X,
} from 'lucide-react';
import {
  CATEGORY_GROUPS,
  DEFAULT_CATEGORIES,
} from '../data/categories';
import type { RouletteCategory } from '../types';

interface ManageProps {
  onCategoryChange: () => void;
}

const CUSTOM_CATEGORIES_KEY = 'ocforge_react_custom_categories';

export default function Manage({ onCategoryChange }: ManageProps) {
  const [customCategories, setCustomCategories] = useState<RouletteCategory[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  // Estado do formulário de edição/criação
  const [editMode, setEditMode] = useState<'none' | 'category'>('none');
  const [formName, setFormName] = useState('');
  const [formIcon, setFormIcon] = useState('');
  const [formGroup, setFormGroup] = useState('');
  const [items, setItems] = useState<{ text: string; color: string }[]>([]);
  const [newItemText, setNewItemText] = useState('');
  const [newItemColor, setNewItemColor] = useState('#a078ff');

  // Carrega categorias customizadas do localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
      if (raw) {
        setCustomCategories(JSON.parse(raw));
      }
    } catch (e) {
      console.warn('Falha ao carregar categorias customizadas', e);
    }
  }, []);

  // Salva categorias customizadas no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
    } catch (e) {
      console.warn('Falha ao salvar categorias customizadas', e);
    }
  }, [customCategories]);

  // Todas as categorias (padrão + customizadas)
  const allCategories = useMemo(() => [...DEFAULT_CATEGORIES, ...customCategories], [customCategories]);

  const filteredCategories = useMemo(() => {
    return allCategories.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [allCategories, search]);

  const currentCategory = useMemo(() => {
    return allCategories.find((c) => c.id === selectedId) || null;
  }, [allCategories, selectedId]);

  const groupOptions = CATEGORY_GROUPS.filter((g) => !g.hiddenFromRoulette);

  // ── Ações de categoria ──
  const handleNewCategory = () => {
    setEditMode('category');
    setSelectedId(null);
    setFormName('');
    setFormIcon('');
    setFormGroup(groupOptions[0]?.id || '');
    setItems([]);
  };

  const handleEditCategory = (cat: RouletteCategory) => {
    setEditMode('category');
    setSelectedId(cat.id);
    setFormName(cat.name);
    setFormIcon(cat.icon);
    setFormGroup(cat.groupId);
    setItems([...cat.items]);
  };

  const handleSelectCategory = (id: string) => {
    setEditMode('none');
    setSelectedId(id);
  };

  const handleSaveCategory = () => {
    if (!formName.trim()) return;

    const cat: RouletteCategory = {
      id: selectedId || `cat_${Date.now()}`,
      groupId: formGroup,
      name: formName.trim(),
      icon: formIcon || '🎲',
      items,
    };

    const isDefault = DEFAULT_CATEGORIES.some((c) => c.id === cat.id);
    if (isDefault && selectedId) {
      alert('Categorias padrão não podem ser editadas diretamente. Crie uma nova categoria customizada.');
      return;
    }

    setCustomCategories((prev) => {
      const exists = prev.find((c) => c.id === cat.id);
      if (exists) {
        return prev.map((c) => (c.id === cat.id ? cat : c));
      }
      return [...prev, cat];
    });

    setEditMode('none');
    onCategoryChange();
  };

  const handleDeleteCategory = (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir esta categoria?')) return;
    setCustomCategories((prev) => prev.filter((c) => c.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
      setEditMode('none');
    }
  };

  // ── Ações de item ──
  const handleAddItem = () => {
    if (!newItemText.trim()) return;
    setItems([...items, { text: newItemText.trim(), color: newItemColor }]);
    setNewItemText('');
  };

  const handleUpdateItemText = (index: number, text: string) => {
    const next = [...items];
    next[index] = { ...next[index], text };
    setItems(next);
  };

  const handleUpdateItemColor = (index: number, color: string) => {
    const next = [...items];
    next[index] = { ...next[index], color };
    setItems(next);
  };

  const handleDeleteItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const randomColor = () => {
    const colors = [
      '#a078ff', '#ff6eb4', '#3ff2c8', '#ffd700', '#5b9dff',
      '#ff9f43', '#ff5e7e', '#81c784', '#e53935', '#9c27b0',
    ];
    setNewItemColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  const isDefaultCat = (id: string) => DEFAULT_CATEGORIES.some((c) => c.id === id);

  return (
    <div className="flex flex-col h-full gap-4 max-w-5xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Settings2 className="w-6 h-6 text-forge-violet" />
          <h2 className="font-display font-bold text-base text-neutral-100">Gerenciar Roletas</h2>
        </div>
        <button
          onClick={handleNewCategory}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-forge-violet/10 border border-forge-violet/30 text-forge-violet text-[11px] font-bold hover:bg-forge-violet/20 transition-colors"
        >
          <Plus className="w-3 h-3" /> Nova Categoria
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 h-[600px]">
        {/* ── Sidebar: lista de categorias ── */}
        <div className="w-full lg:w-1/3 bg-studio-900/50 border border-studio-border rounded-2xl p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <List className="w-4 h-4 text-neutral-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Categorias</span>
          </div>

          <div className="relative mb-3">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar categoria..."
              className="w-full bg-studio-850 border border-studio-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5">
            {filteredCategories.length === 0 ? (
              <p className="text-[11px] text-neutral-500 text-center py-4">Nenhuma categoria encontrada.</p>
            ) : (
              <>
                {filteredCategories.map((cat) => {
                  const isDefault = isDefaultCat(cat.id);
                  return (
                    <div
                      key={cat.id}
                      className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all"
                      onClick={() => handleSelectCategory(cat.id)}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-xs font-medium text-neutral-200 truncate">
                          {cat.name}
                        </span>
                        {isDefault && (
                          <span className="text-[9px] text-neutral-600 bg-studio-850 px-1.5 py-0.5 rounded">
                            padrão
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditCategory(cat);
                          }}
                          className="p-1 text-neutral-500 hover:text-forge-violet transition-colors"
                          title="Editar"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        {!isDefault && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCategory(cat.id);
                            }}
                            className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                            title="Excluir"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>

        {/* ── Área de conteúdo ── */}
        <div className="flex-1 lg:w-2/3 bg-studio-900/50 border border-studio-border rounded-2xl p-4 flex flex-col">
          {selectedId && currentCategory && editMode === 'none' ? (
            <CategoryView
              category={currentCategory}
              onEdit={handleEditCategory}
              onDelete={handleDeleteCategory}
              onBack={() => setSelectedId(null)}
              isDefault={isDefaultCat(currentCategory.id)}
            />
          ) : editMode === 'category' ? (
            <CategoryForm
              mode={selectedId ? 'edit' : 'new'}
              initialName={formName}
              initialIcon={formIcon}
              initialGroup={formGroup}
              initialItems={items}
              onNameChange={(v) => setFormName(v)}
              onIconChange={(v) => setFormIcon(v)}
              onGroupChange={(v) => setFormGroup(v)}
              onNewItemTextChange={(v) => setNewItemText(v)}
              onNewItemColorChange={(v) => setNewItemColor(v)}
              onAddItem={handleAddItem}
              onUpdateItemText={handleUpdateItemText}
              onUpdateItemColor={handleUpdateItemColor}
              onDeleteItem={handleDeleteItem}
              onRandomColor={randomColor}
              onCancel={() => setEditMode('none')}
              onSave={handleSaveCategory}
              groupOptions={groupOptions}
            />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
}

/** Visualização de uma categoria (somente leitura + ações) */
function CategoryView({
  category,
  onEdit,
  onDelete,
  onBack,
  isDefault,
}: {
  category: RouletteCategory;
  onEdit: (cat: RouletteCategory) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
  isDefault: boolean;
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{category.icon}</span>
            <h3 className="font-bold text-lg text-neutral-100">{category.name}</h3>
          </div>
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider">
            Grupo: {category.groupId}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(category)}
            className="px-3 py-1.5 rounded-lg bg-studio-850 border border-studio-border text-neutral-300 text-xs font-bold hover:bg-studio-800 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5 mr-1.5" /> Editar
          </button>
          {!isDefault && (
            <button
              onClick={() => onDelete(category.id)}
              className="px-3 py-1.5 rounded-lg bg-studio-850 border border-studio-border text-red-400 text-xs font-bold hover:bg-red-500/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Excluir
            </button>
          )}
          <button
            onClick={onBack}
            className="px-3 py-1.5 rounded-lg bg-studio-800 border border-studio-border text-neutral-400 text-xs font-bold hover:bg-studio-700 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5 mr-1.5" /> Voltar
          </button>
        </div>
      </div>

      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-3">
        Itens da Roleta ({category.items.length})
      </p>
      <div className="space-y-1.5">
        {category.items.map((item, i) => (
          <div
            key={String(i)}
            className="flex items-center justify-between p-2 bg-studio-850/50 border border-studio-border/50 rounded-lg"
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-neutral-200 truncate">{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Formulário de criar/editar categoria */
function CategoryForm({
  mode,
  initialName,
  initialIcon,
  initialGroup,
  initialItems,
  onNameChange,
  onIconChange,
  onGroupChange,
  onNewItemTextChange,
  onNewItemColorChange,
  onAddItem,
  onUpdateItemText,
  onUpdateItemColor,
  onDeleteItem,
  onRandomColor,
  onCancel,
  onSave,
  groupOptions,
}: {
  mode: 'new' | 'edit';
  initialName: string;
  initialIcon: string;
  initialGroup: string;
  initialItems: { text: string; color: string }[];
  onNameChange: (value: string) => void;
  onIconChange: (value: string) => void;
  onGroupChange: (value: string) => void;
  onNewItemTextChange: (value: string) => void;
  onNewItemColorChange: (value: string) => void;
  onAddItem: () => void;
  onUpdateItemText: (index: number, text: string) => void;
  onUpdateItemColor: (index: number, color: string) => void;
  onDeleteItem: (index: number) => void;
  onRandomColor: () => void;
  onCancel: () => void;
  onSave: () => void;
  groupOptions: { id: string; name: string; icon: string }[];
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      <h3 className="font-bold text-lg text-neutral-100 mb-4 flex items-center gap-2">
        {mode === 'edit' ? 'Editar Categoria' : 'Nova Categoria'}
      </h3>

      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Nome</label>
          <input
            type="text"
            value={initialName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Ex: Cor dos Olhos"
            className="w-full bg-studio-850 border border-studio-border rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-forge-violet"
          />
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Ícone</label>
            <input
              type="text"
              value={initialIcon}
              onChange={(e) => onIconChange(e.target.value)}
              placeholder="🎲"
              maxLength={4}
              className="w-full bg-studio-850 border border-studio-border rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-forge-violet"
            />
          </div>
          <div className="flex-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">Grupo</label>
            <select
              value={initialGroup}
              onChange={(e) => onGroupChange(e.target.value)}
              className="w-full bg-studio-850 border border-studio-border rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-forge-violet"
            >
              {groupOptions.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.icon} {g.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-1">
            Itens da Roleta
          </label>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
            {initialItems.map((item, i) => (
              <div
                key={String(i)}
                className="flex items-center gap-2 bg-studio-850/30 border border-studio-border/30 rounded-lg p-2"
              >
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) => onUpdateItemText(i, e.target.value)}
                  placeholder="Item..."
                  className="flex-1 bg-transparent border-none text-sm text-neutral-200 focus:ring-0"
                />
                <input
                  type="color"
                  value={item.color}
                  onChange={(e) => onUpdateItemColor(i, e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer border-none bg-transparent"
                />
                <button
                  onClick={() => onDeleteItem(i)}
                  className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                  title="Excluir item"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {initialItems.length === 0 && (
              <p className="text-[11px] text-neutral-500 italic text-center py-2">
                Nenhum item ainda.
              </p>
            )}
          </div>
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              className="flex-1 bg-studio-850 border border-studio-border rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-forge-violet"
              placeholder="Novo item..."
              value=""
              onChange={(e) => onNewItemTextChange(e.target.value)}
            />
            <input
              type="color"
              className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
              value=""
              onChange={(e) => onNewItemColorChange(e.target.value)}
            />
            <button
              onClick={onRandomColor}
              className="p-2 rounded-lg bg-studio-800 border border-studio-border text-neutral-400 hover:text-neutral-200 transition-colors"
              title="Cor aleatória"
            >
              <X className="w-3 h-3" />
            </button>
            <button
              onClick={onAddItem}
              className="px-3 py-2 rounded-lg bg-forge-teal/10 text-forge-teal border border-forge-teal/30 text-[10px] font-bold hover:bg-forge-teal/20 transition-colors"
            >
              <Plus className="w-3 h-3 mr-1" /> Adicionar
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-studio-border/30">
          <button
            onClick={onCancel}
            className="px-4 py-1.5 rounded-lg bg-studio-800 text-neutral-400 text-xs font-bold hover:bg-studio-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className="px-4 py-1.5 rounded-lg bg-forge-violet text-white text-xs font-bold shadow-[0_0_15px_rgba(160,120,255,0.3)] hover:bg-forge-violet/90 transition-colors"
          >
            <Save className="w-3.5 h-3.5 mr-1.5" /> Salvar Categoria
          </button>
        </div>
      </div>
    </div>
  );
}

/** Estado vazio quando nenhuma categoria está selecionada */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <List className="w-10 h-10 text-neutral-600 mb-3" />
      <p className="text-neutral-400 text-sm">Selecione uma categoria à esquerda para editar.</p>
    </div>
  );
}
