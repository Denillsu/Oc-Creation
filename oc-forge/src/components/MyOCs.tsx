import { useState, useEffect, useCallback } from 'react';
import { FolderHeart, Trash2, Play, Edit3, Search, Loader2, Check } from 'lucide-react';
import { db, type SavedOC } from '../db/db';

interface MyOCsProps {
  onLoadOC: (oc: SavedOC) => void;
}

export default function MyOCs({ onLoadOC }: MyOCsProps) {
  const [ocs, setOcs] = useState<SavedOC[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');

  const showToast = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 3000);
  };

  // Carrega OCs do Dexie
  const loadOcs = useCallback(async () => {
    try {
      const all = await db.ocs.toArray();
      // Ordena pelo mais recente primeiro
      all.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      setOcs(all);
    } catch (e) {
      console.error('Falha ao carregar OCs', e);
      showToast('⚠️ Erro ao carregar OCs salvos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOcs();
  }, [loadOcs]);

  const filteredOcs = ocs.filter(
    (oc) =>
      oc.name.toLowerCase().includes(search.toLowerCase()) ||
      oc.description.toLowerCase().includes(search.toLowerCase())
  );

  // Exclui um OC
  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este OC?')) return;
    try {
      await db.ocs.delete(id);
      await loadOcs();
      showToast('🗑️ OC excluído com sucesso.');
    } catch (e) {
      console.error(e);
      showToast('⚠️ Erro ao excluir OC.');
    }
  };

  // Salva edição de nome/bio
  const handleSaveEdit = async (id: string) => {
    try {
      const oc = await db.ocs.get(id);
      if (!oc) return;
      await db.ocs.update(id, {
        name: editName || oc.name,
        description: editBio,
        updatedAt: Date.now(),
      });
      setEditingId(null);
      await loadOcs();
      showToast('💾 Alterações salvas.');
    } catch (e) {
      console.error(e);
      showToast('⚠️ Erro ao salvar alterações.');
    }
  };

  const handleLoad = (oc: SavedOC) => {
    onLoadOC(oc);
    showToast(`📂 Carregando "${oc.name}"...`);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FolderHeart className="w-8 h-8 text-forge-blue" />
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-100">Meus OCs</h2>
            <p className="text-[11px] text-neutral-400">
              Seus personagens salvos no banco local (IndexedDB / Dexie).
            </p>
          </div>
        </div>

        <span className="text-xs font-bold px-3 py-1 rounded-full bg-forge-violet/10 text-forge-violet border border-forge-violet/30">
          {filteredOcs.length} OC{filteredOcs.length !== 1 ? 's' : ''} salvo{filteredOcs.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Busca */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome ou biografia..."
          className="w-full bg-studio-850 border border-studio-border rounded-xl px-4 py-2.5 pl-10 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors"
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Loader2 className="w-8 h-8 text-forge-violet animate-spin mb-3" />
          <p className="text-neutral-400 text-sm">Carregando OCs...</p>
        </div>
      ) : filteredOcs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center border border-studio-border/50 rounded-2xl bg-studio-900/30">
          <div className="text-4xl mb-3">📭</div>
          <h3 className="font-bold text-neutral-200 mb-1">Nenhum OC encontrado</h3>
          <p className="text-neutral-500 text-sm">
            Crie um personagem na aba <strong>Roletas</strong> ou <strong>Guarda-Roupa</strong>,<br />
            depois salve-o na aba <strong>Perfil</strong>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOcs.map((oc) => {
            const isEditing = editingId === oc.id;
            const avatarImg = oc.avatarImage ? (
              <img src={oc.avatarImage} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
            ) : (
              <span className="text-3xl">{oc.avatar || '🧙'}</span>
            );

            const attrCount = oc.attributes ? Object.keys(oc.attributes).length : 0;

            return (
              <div
                key={oc.id}
                className="bg-studio-900/60 border border-studio-border rounded-2xl p-4 flex flex-col hover:border-forge-violet/50 transition-all group"
              >
                {/* Cabeçalho do card */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-studio-850 border border-studio-border flex items-center justify-center flex-shrink-0">
                      {avatarImg}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-neutral-100 truncate max-w-[140px]">
                        {oc.name}
                      </h3>
                      <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
                        {oc.ageGroup}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-forge-teal/10 text-forge-teal border border-forge-teal/20">
                    {attrCount} traços
                  </span>
                </div>

                {/* Bio */}
                {oc.description && (
                  <p className="text-[11px] text-neutral-400 italic mb-4 line-clamp-2">
                    {oc.description}
                  </p>
                )}

                {/* Ações */}
                <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-studio-border/30">
                  {isEditing ? (
                    <>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="flex-1 bg-studio-850 border border-studio-border rounded-lg px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet"
                      />
                      <textarea
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        rows={2}
                        className="w-full bg-studio-850 border border-studio-border rounded-lg px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet mt-1.5"
                      />
                      <button
                        onClick={() => handleSaveEdit(oc.id)}
                        className="px-2 py-1.5 rounded-lg bg-forge-violet text-white text-[10px] font-bold hover:bg-forge-violet/90 transition-colors"
                      >
                        <Check className="w-3 h-3 mr-1" /> Salvar
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1.5 rounded-lg bg-studio-800 text-neutral-400 text-[10px] font-bold hover:text-neutral-200 transition-colors"
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleLoad(oc)}
                        className="flex-1 px-3 py-2 rounded-lg bg-forge-teal/10 text-forge-teal border border-forge-teal/30 text-[10px] font-bold hover:bg-forge-teal/20 transition-colors"
                      >
                        <Play className="w-3 h-3 mr-1.5" /> Carregar
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(oc.id);
                          setEditName(oc.name);
                          setEditBio(oc.description || '');
                        }}
                        className="px-2 py-2 rounded-lg bg-studio-850 border border-studio-border text-neutral-400 hover:text-neutral-200 transition-colors"
                        title="Editar nome e biografia"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(oc.id)}
                        className="px-2 py-2 rounded-lg bg-studio-850 border border-studio-border text-red-400 hover:bg-red-500/10 transition-colors"
                        title="Excluir OC"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Toast */}
      {statusToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-studio-900/90 text-forge-teal border border-forge-teal/40 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur-md text-sm font-semibold flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-forge-teal" />
          {statusToast}
        </div>
      )}
    </div>
  );
}
