import { useState, useMemo, useCallback } from 'react';
import { Dices, Palette, Save, Copy } from 'lucide-react';

interface PaletteGeneratorProps {
  onSavePalette?: (colors: string[]) => void;
}

export default function PaletteGenerator({ onSavePalette }: PaletteGeneratorProps) {
  const [hue, setHue] = useState(0);
  const [colors, setColors] = useState<string[]>([]);

  // Gera uma paleta harmoniosa baseada no hue selecionado
  const generatePalette = useCallback((h: number) => {
    const harmonies = [
      0,   // monocromático (mesmo hue)
      30,  // análogo
      60,  // análogo
      180, // complementar
    ];
    const generated: string[] = [];
    harmonies.forEach((offset, i) => {
      const h2 = (h + offset) % 360;
      // Variações de saturação e brilho para cada harmonia
      const s = 60 + (i % 3) * 15;
      const l = 45 + (i % 3) * 10;
      generated.push(`hsl(${h2}, ${s}%, ${l}%)`);
    });
    return generated;
  }, []);

  // Regenera quando o hue muda
  useMemo(() => {
    setColors(generatePalette(hue));
  }, [hue, generatePalette]);

  const handleRandomHue = () => {
    setHue(Math.floor(Math.random() * 360));
  };

  const handleSave = () => {
    if (onSavePalette) onSavePalette([...colors]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(colors.join(', '));
  };

  return (
    <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-forge-pink" />
          <h3 className="font-bold text-base text-neutral-100">Paleta de Cores</h3>
        </div>
        <button
          onClick={handleRandomHue}
          className="p-2 rounded-lg bg-studio-850 border border-studio-border text-neutral-400 hover:text-forge-pink transition-colors"
          title="Sortear matiz"
        >
          <Dices className="w-4 h-4" />
        </button>
      </div>

      {/* Seletor de matiz */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-neutral-500 uppercase tracking-wider">Matiz:</span>
          <input
            type="range"
            min="0"
            max="359"
            step="1"
            value={hue}
            onChange={(e) => setHue(parseInt(e.target.value, 10))}
            className="flex-1 accent-forge-violet h-1 bg-studio-800 rounded-lg cursor-pointer"
          />
          <span className="text-neutral-400 font-mono text-[10px]">{hue}°</span>
        </div>
        <div
          className="h-3 rounded-lg bg-gradient-to-r from-red-400 via-yellow-400 to-red-400 cursor-pointer border border-studio-border"
          style={{ backgroundImage: `linear-gradient(to right, ${Array.from({ length: 12 }, (_, i) => `hsl(${i * 30}, 100%, 50%)`).join(', ')})` }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            setHue(Math.floor(percent * 360));
          }}
        />
      </div>

      {/* Swatches da paleta */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {colors.map((color, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-studio-850 border border-studio-border hover:border-neutral-500 transition-colors group"
          >
            <div
              className="w-full h-16 rounded-lg shadow-inner border border-studio-border/50"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs font-mono text-neutral-400 bg-studio-800 px-2 py-1 rounded border border-studio-border">
              {color}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[11px] text-neutral-500">
          {colors.length} cores • harmonia baseada no matiz {hue}°
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-studio-850 border border-studio-border text-neutral-300 text-xs font-bold hover:bg-studio-800 transition-colors"
          >
            <Copy className="w-3 h-3 mr-1" /> Copiar
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1.5 rounded-lg bg-forge-teal/10 text-forge-teal border border-forge-teal/30 text-xs font-bold hover:bg-forge-teal/20 transition-colors"
          >
            <Save className="w-3 h-3 mr-1" /> Salvar no OC
          </button>
        </div>
      </div>
    </div>
  );
}
