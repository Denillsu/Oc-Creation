import { useState } from 'react';
import { Dices, Save, Calendar } from 'lucide-react';

type AgeGroup = 'crianca' | 'adolescente' | 'jovem-adulto' | 'adulto' | 'idoso';

interface AgeGroupRange {
  min: number;
  max: number;
}

const AGE_RANGES: Record<AgeGroup, AgeGroupRange> = {
  crianca: { min: 5, max: 12 },
  adolescente: { min: 13, max: 17 },
  'jovem-adulto': { min: 18, max: 30 },
  adulto: { min: 31, max: 59 },
  idoso: { min: 60, max: 95 },
};

const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  crianca: 'Criança',
  adolescente: 'Adolescente',
  'jovem-adulto': 'Jovem Adulto',
  adulto: 'Adulto',
  idoso: 'Idoso',
};

const AGE_GROUPS_LIST: AgeGroup[] = [
  'crianca',
  'adolescente',
  'jovem-adulto',
  'adulto',
  'idoso',
];

interface AgeGeneratorProps {
  currentAgeGroup: AgeGroup;
  onAgeGroupChange: (group: AgeGroup) => void;
  onSaveAge?: (age: number, ageGroup: AgeGroup) => void;
}

export default function AgeGenerator({
  currentAgeGroup,
  onAgeGroupChange,
  onSaveAge,
}: AgeGeneratorProps) {
  const [generatedAge, setGeneratedAge] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const range = AGE_RANGES[currentAgeGroup];

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simula um pequeno delay para feedback visual
    setTimeout(() => {
      const age = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
      setGeneratedAge(age);
      setIsGenerating(false);
    }, 400);
  };

  const handleSave = () => {
    if (generatedAge === null || !onSaveAge) return;
    onSaveAge(generatedAge, currentAgeGroup);
  };

  const handleRandomAgeGroup = () => {
    const groups: AgeGroup[] = [
      'crianca',
      'adolescente',
      'jovem-adulto',
      'adulto',
      'idoso',
    ];
    const random = groups[Math.floor(Math.random() * groups.length)];
    onAgeGroupChange(random);
    setGeneratedAge(null);
  };

  return (
    <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-forge-blue" />
          <h3 className="font-bold text-base text-neutral-100">Gerador de Idade</h3>
        </div>
        <button
          onClick={handleRandomAgeGroup}
          className="p-2 rounded-lg bg-studio-850 border border-studio-border text-neutral-400 hover:text-forge-blue transition-colors"
          title="Sortear faixa etária"
        >
          <Dices className="w-4 h-4" />
        </button>
      </div>

      {/* Seletor de faixa etária */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-5">
        {AGE_GROUPS_LIST.map((ag) => {
          const isSelected = currentAgeGroup === ag;
          return (
            <button
              key={ag}
              onClick={() => {
                onAgeGroupChange(ag);
                setGeneratedAge(null);
              }}
              className={`py-2 px-2 rounded-xl text-xs font-semibold text-center transition-all border ${
                isSelected
                  ? 'bg-forge-blue/20 border-forge-blue text-forge-blue shadow-[0_0_10px_rgba(91,157,255,0.2)]'
                  : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200 hover:bg-studio-800'
              }`}
            >
              {AGE_GROUP_LABELS[ag]}
              <span className="block text-[10px] text-neutral-500 mt-0.5">
                {AGE_RANGES[ag].min}–{AGE_RANGES[ag].max} anos
              </span>
            </button>
          );
        })}
      </div>

      {/* Resultado */}
      <div className="flex flex-col items-center justify-center gap-3 py-4 border border-studio-border/50 rounded-xl bg-studio-850/30">
        {isGenerating ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-forge-blue border-t-transparent rounded-full animate-spin" />
            <span className="text-[11px] text-forge-blue font-bold">Sorteando idade...</span>
          </div>
        ) : generatedAge !== null ? (
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Idade sorteada
            </span>
            <span className="text-3xl font-display font-bold text-neutral-100">
              {generatedAge} anos
            </span>
            <span className="text-[11px] text-neutral-400">
              Faixa: {AGE_GROUP_LABELS[currentAgeGroup]} ({range.min}–{range.max})
            </span>
          </div>
        ) : (
          <div className="text-center">
            <span className="text-[11px] text-neutral-500">
              Clique em <strong>🎲</strong> para sortear a idade compatível com a faixa etária selecionada.
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={handleGenerate}
          disabled={isGenerating || generatedAge !== null}
          className="px-4 py-2 rounded-lg bg-forge-blue/10 text-forge-blue border border-forge-blue/30 text-xs font-bold hover:bg-forge-blue/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Dices className="w-3 h-3 mr-1" />
          {generatedAge !== null ? 'Gerar Novamente' : 'Gerar Idade'}
        </button>
        {generatedAge !== null && onSaveAge && (
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-forge-teal/10 text-forge-teal border border-forge-teal/30 text-xs font-bold hover:bg-forge-teal/20 transition-colors"
          >
            <Save className="w-3 h-3 mr-1" /> Salvar no OC
          </button>
        )}
      </div>
    </div>
  );
}
