import { useState, useMemo } from 'react';
import { 
  Dices, 
  Sparkles, 
  Shuffle, 
  Copy, 
  Check, 
  Trash2, 
  X, 
  CheckCircle2 
} from 'lucide-react';
import { WARDROBE_DATABASE } from '../data/wardrobe';
import { WARDROBE_STYLE_DATABASE } from '../data/categories';
import { resolveMaterialTag, resolveHardwareTag } from '../data/materialHardwareCatalog';
import type { WardrobePiece, MaterialSample, HardwareProfile, OCAttributeImage } from '../types';

interface WardrobeProps {
  onApplyToOC?: (outfitDesc: string, styleName: string, images?: OCAttributeImage[]) => void;
}

// ── Gerador Inteligente de Especificações de Alfaiataria & Design ──
function getEnrichedPieceSpecs(piece: WardrobePiece, layerKey?: string) {
  const name = piece.name;
  const low = name.toLowerCase();

  let cut = piece.cut;
  let details = piece.details;
  const hasExplicitMats = Boolean(piece.recommendedMaterials?.length);
  const explicitMaterials = piece.recommendedMaterials || [];
  const explicitHardware = piece.hardware || [];
  let materials = hasExplicitMats ? explicitMaterials : [];
  let hardware = hasExplicitMats ? explicitHardware : (piece.hardware?.length ? piece.hardware : []);

  // Se já possui especificações no banco, preserva os dados originais
  if (cut && details && hasExplicitMats) {
    return { cut, details, materials, hardware };
  }

  // 1. CABEÇA & CHAPÉUS
  if (layerKey === 'headwear' || low.includes('hat') || low.includes('cap') || low.includes('beanie') || low.includes('bow') || low.includes('veil')) {
    if (low.includes('bow') || low.includes('laço')) {
      cut = 'Laço amplo escultural com pontas drapeadas longas com corte chanfrado em V';
      details = 'Presilha metálica inferior oculta de alta pressão que garante fixação estável no penteado';
      materials = ['Cetim duchese encorpado', 'Seda pura'];
      hardware = ['Presilha bico de pato de aço niquelado'];
    } else if (low.includes('straw') || low.includes('sun hat') || low.includes('boater')) {
      cut = 'Copa arredondada ou cilíndrica com aba circular rígida e maleável para proteção solar';
      details = 'Trançado artesanal em palha natural com fita de gorgorão envolvendo a base da copa';
      materials = ['Palha natural de trigo trançada', 'Ráfia vegetal'];
      hardware = ['Sem ferragens expostas'];
    } else if (low.includes('beanie') || low.includes('gorro')) {
      cut = 'Gorro anatômico ajustado com dobra larga na barra e caimento flexível no crânio';
      details = 'Trama canelada em malha elástica de alta retenção térmica com toque macio anti-coceira';
      materials = ['Lã merino penteada', 'Fio acrílico encorpado'];
      hardware = ['Sem ferragens'];
    } else if (low.includes('cowboy') || low.includes('western')) {
      cut = 'Copa alta com vinco central clássico (cattleman crease) e abas laterais curvadas para cima';
      details = 'Feltro rígido impermeável com fita de couro fino gravada ao redor da copa';
      materials = ['Feltro de lã batida rígido', 'Couro natural'];
      hardware = ['Fivela metálica western cinzelada'];
    } else if (low.includes('biker') || low.includes('aviator') || low.includes('quepe')) {
      cut = 'Quepe militar ou de piloto com aba frontal curta rígida e copa estruturada';
      details = 'Costuras pespontadas duplas anatômicas, forro interno acolchoado e botões laterais de fixação';
      materials = ['Couro bovino natural', 'Lã pesada'];
      hardware = ['Botões metálicos gravados', 'Fivelas de rolete em latão'];
    } else {
      cut = 'Modelagem de chapelaria estruturada desenhada para enquadramento facial dramático';
      details = 'Acabamento debruado nas bordas, forro interno antitranspirante e costuras reforçadas';
      materials = ['Feltro de lã moldado', 'Sarja de algodão peletizada'];
      hardware = ['Sem ferragens aparentes'];
    }
  }

  // 2. ÓCULOS & VISORES
  else if (layerKey === 'eyewear' || low.includes('glasses') || low.includes('sunglasses') || low.includes('goggles') || low.includes('visor') || low.includes('mask')) {
    if (low.includes('goggles') || low.includes('respirator') || low.includes('mask')) {
      cut = 'Armação envolvente com vedação facial acolchoada e tiras tensoras ajustáveis de fixação';
      details = 'Lentes anti-impacto com filtros de proteção, aberturas laterais de ventilação anti-embaçamento';
      materials = ['Policarbonato reforçado', 'Silicone medicinal hipoalergênico'];
      hardware = ['Fivelas tensoras metálicas ou de polímero'];
    } else if (low.includes('round') || low.includes('hippie') || low.includes('retro')) {
      cut = 'Aros circulares finos clássicos com ponte nasal curva ergonômica';
      details = 'Plaquetas nasais macias de silicone ajustáveis, hastes finas com ponteiras de acetato anatômicas';
      materials = ['Aço inoxidável com banho metálico', 'Lentes de cristal polarizadas'];
      hardware = ['Parafusos de precisão em aço temperado'];
    } else {
      cut = 'Armação geométrica estruturada com lentes que proporcionam proteção e identidade visual marcante';
      details = 'Hastes ergonômicas com alma de reforço metálico interno e polimento de alto brilho';
      materials = ['Acetato italiano polido', 'Titânio ultraleve'];
      hardware = ['Dobradiças de precisão de 5 pinos'];
    }
  }

  // 3. LUVAS & BRAÇOS
  else if (layerKey === 'gloves' || low.includes('glove') || low.includes('mitten') || low.includes('sleeve') || low.includes('wrist')) {
    if (low.includes('lace') || low.includes('satin') || low.includes('renda')) {
      cut = 'Modelagem justa ao formato da mão e dedos com caimento gracioso e toque sedoso';
      details = 'Bordados florais vazados ou acabamento acetinado com elastano para perfeita aderência';
      materials = ['Renda francesa chantilly', 'Cetim duchese com elastano'];
      hardware = ['Sem ferragens ou pequenos botões de madrepérola'];
    } else if (low.includes('fingerless') || low.includes('sem dedos') || low.includes('punk') || low.includes('biker')) {
      cut = 'Corte sem dedos com extremidades reforçadas para precisão e destreza manual';
      details = 'Palma acolchoada com proteção antiderrapante, fecho no pulso com tira de ajuste e costuras duplas';
      materials = ['Couro bovino resistente', 'Spandex respirável'];
      hardware = ['Tachas metálicas e tiras de velcro'];
    } else {
      cut = 'Corte anatômico com costuras externas que contornam os dedos e protegem o antebraço';
      details = 'Forro interno térmico e acabamento reforçado nas articulações para durabilidade';
      materials = ['Couro de cabra flexível', 'Malha de lã térmica'];
      hardware = ['Botão de pressão snap ou elástico no pulso'];
    }
  }

  // 4. BOLSAS & MOCHILAS
  else if (layerKey === 'bags' || low.includes('bag') || low.includes('tote') || low.includes('backpack') || low.includes('satchel') || low.includes('clutch')) {
    cut = 'Volume espacial bem distribuído com alças reforçadas e fundo plano estruturado';
    details = 'Compartimentos internos com divisórias funcionais, costuras com linha encerada grossa e zíperes de alta resistência';
    materials = ['Canvas de algodão 14oz', 'Couro bovino de flor integral'];
    hardware = ['Mosquetões, fivelas de rolete e argolas em D de latão maciço'];
  }

  // 5. CASACOS & JAQUETAS (OUTERWEAR)
  else if (layerKey === 'outerwear' || low.includes('jacket') || low.includes('coat') || low.includes('parka') || low.includes('blazer') || low.includes('duster')) {
    cut = 'Silhueta externa estruturada com ombros bem definidos e caimento que valoriza a postura do corpo';
    details = 'Lapelas amplas, bolsos embutidos funcionais, forro interno acetinado e pespontos alfaiatados reforçados';
    materials = ['Lã batida densa', 'Gabardine impermeável', 'Couro natural'];
    hardware = ['Botões de chifre nobre ou zíperes tratorados metálicos'];
  }

  // 6. CAMADAS MÉDIAS (MIDLAYER)
  else if (layerKey === 'midlayer' || low.includes('shirt') || low.includes('blouse') || low.includes('cardigan') || low.includes('sweater') || low.includes('polo')) {
    cut = 'Corte intermediário confortável ideal para sobreposição sob casacos ou uso independente';
    details = 'Colarinho bem estruturado, carcela limpa com botões alinhados e punhos com abotoamento duplo';
    materials = ['Popeline de algodão egípcio', 'Tricô de lã merino', 'Linho lavado'];
    hardware = ['Botões de madrepérola legítima de 4 furos'];
  }

  // 7. TORSO & BASE (BASE LAYER)
  else if (layerKey === 'baseLayer' || low.includes('tee') || low.includes('tank') || low.includes('top') || low.includes('camisole') || low.includes('body')) {
    cut = 'Modelagem próxima ao corpo (segunda pele ou cropped) delineando as proporções naturais do tronco';
    details = 'Decote com debrum fino resistente, costuras planas overloque que evitam atrito e barra com acabamento limpo';
    materials = ['Malha ribana de algodão com elastano', 'Modal sedoso'];
    hardware = ['Sem ferragens expostas'];
  }

  // 8. PARTE INFERIOR (BOTTOMS)
  else if (layerKey === 'bottoms' || low.includes('pants') || low.includes('skirt') || low.includes('jeans') || low.includes('shorts') || low.includes('dress') || low.includes('trousers')) {
    cut = 'Cintura bem marcada abrindo em caimento fluido, amplo ou estruturado descendo até a barra';
    details = 'Cós anatômico com passantes, bolsos funcionais profundos, braguilha reforçada e vincos ou pregas permanentes';
    materials = ['Denim pesado 100% algodão', 'Sarja de alfaiataria', 'Crepe fluido nobre'];
    hardware = ['Botão de metal rígido no cós', 'Zíper de metal YKK reforçado'];
  }

  // 9. CALÇADOS & MEIAS (FOOTWEAR)
  else if (layerKey === 'footwearAndHosiery' || low.includes('boots') || low.includes('shoes') || low.includes('sneakers') || low.includes('socks') || low.includes('tights') || low.includes('sandals')) {
    cut = 'Construção anatômica firme que estabiliza o calcanhar e confere peso e postura visual ao caminhar';
    details = 'Vira pespontada aparente, biqueira reforçada, solado aderente antiderrapante e palmilha com absorção de impacto';
    materials = ['Couro bovino polido de alta rigidez', 'Borracha natural vulcanizada'];
    hardware = ['Ilhoses metálicos esmaltados', 'Fivelas ajustáveis de aço'];
  }

  // 10. JOIAS & ACESSÓRIOS
  else {
    cut = 'Design de joalheria ou alfaiataria fina com proporções calibradas para harmonizar o visual';
    details = 'Polimento de alta precisão, elos soldados e acabamentos resistentes a desgaste e oxidação';
    materials = ['Prata de lei 925', 'Aço inoxidável cirúrgico', 'Couro natural'];
    hardware = ['Fechos mosquetão de alta segurança', 'Argolas soldadas'];
  }

  return {
    cut,
    details,
    materials: hasExplicitMats ? explicitMaterials : materials,
    hardware: hasExplicitMats ? explicitHardware : hardware
  };
}

export default function Wardrobe({ onApplyToOC }: WardrobeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSubstyle, setSelectedSubstyle] = useState<string>('');
  const [styleName, setStyleName] = useState<string>('Personalizado');

  const [layers, setLayers] = useState<Record<string, string | null>>({
    headwear: null,
    eyewear: null,
    outerwear: null,
    midlayer: null,
    baseLayer: null,
    gloves: null,
    bottoms: null,
    bags: null,
    footwearAndHosiery: null,
    accessories: null
  });

  const [material, setMaterial] = useState<string | null>(null);
  const [hardware, setHardware] = useState<string | null>(null);
  const [condition, setCondition] = useState<string>('broken_in');

  const [inspectorItem, setInspectorItem] = useState<{
    item: WardrobePiece | MaterialSample | HardwareProfile;
    type: 'piece' | 'material' | 'hardware';
    layerKey?: string;
    layerLabel?: string;
  } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const macroCategories = useMemo(() => {
    return Object.keys(WARDROBE_STYLE_DATABASE);
  }, []);

  const currentSubstyles = useMemo(() => {
    if (!selectedCategory || !WARDROBE_STYLE_DATABASE[selectedCategory]) return [];
    return WARDROBE_STYLE_DATABASE[selectedCategory];
  }, [selectedCategory]);

  const equippedCount = useMemo(() => {
    return Object.values(layers).filter(Boolean).length;
  }, [layers]);

  const getPiece = (layerKey: string): WardrobePiece | undefined => {
    const name = layers[layerKey];
    if (!name || !WARDROBE_DATABASE.layers[layerKey]) return undefined;
    return WARDROBE_DATABASE.layers[layerKey].items.find(i => i.name === name);
  };

  const curMaterialObj = useMemo(() => {
    return WARDROBE_DATABASE.materials.find(m => m.name === material);
  }, [material]);

  const curHardwareObj = useMemo(() => {
    return WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === hardware);
  }, [hardware]);

  const curConditionObj = useMemo(() => {
    return WARDROBE_DATABASE.conditions.find(c => c.id === condition) || WARDROBE_DATABASE.conditions[1];
  }, [condition]);

  const getImgUrl = (path: string) => {
    if (!path) return '';
    return path.startsWith('/') ? path : `/${path}`;
  };

  const handleRandomizeCategory = () => {
    const randomCat = macroCategories[Math.floor(Math.random() * macroCategories.length)];
    setSelectedCategory(randomCat);
    setSelectedSubstyle('');
    showToast(`Categoria sorteada: "${randomCat}"`);
  };

  const handleRandomizeSubstyle = () => {
    let cat = selectedCategory;
    if (!cat || !WARDROBE_STYLE_DATABASE[cat]) {
      cat = macroCategories[Math.floor(Math.random() * macroCategories.length)];
      setSelectedCategory(cat);
    }
    const subs = WARDROBE_STYLE_DATABASE[cat] || [];
    if (!subs.length) return;
    const randomSub = subs[Math.floor(Math.random() * subs.length)];
    setSelectedSubstyle(randomSub);
    applySubstyle(randomSub, cat);
  };

  const applySubstyle = (fullSubstyleName: string, catContext?: string) => {
    if (!fullSubstyleName) return;
    const cat = catContext || selectedCategory;
    const normalizeStyleKey = (style: string) => style.split('(')[0].trim().toLowerCase();
    const baseKeyword = normalizeStyleKey(fullSubstyleName);
    const categoryStyleKeys = new Set(
      (cat ? WARDROBE_STYLE_DATABASE[cat] || [] : []).map(normalizeStyleKey)
    );
    setStyleName(fullSubstyleName);

    const newLayers: Record<string, string | null> = {};

    Object.keys(WARDROBE_DATABASE.layers).forEach(layerKey => {
      const layer = WARDROBE_DATABASE.layers[layerKey];

      const directMatches = layer.items.filter(item =>
        item.styles && item.styles.some(s => normalizeStyleKey(s) === baseKeyword)
      );

      let categoryMatches: WardrobePiece[] = [];
      if (!directMatches.length && categoryStyleKeys.size > 0) {
        categoryMatches = layer.items.filter(item =>
          item.styles && item.styles.some(s => categoryStyleKeys.has(normalizeStyleKey(s)))
        );
      }

      const eligible = directMatches.length ? directMatches : categoryMatches;
      if (eligible.length) {
        newLayers[layerKey] = eligible[Math.floor(Math.random() * eligible.length)].name;
      } else {
        newLayers[layerKey] = null;
      }
    });

    setLayers(newLayers);

    const catLower = cat ? cat.toLowerCase() : '';
    const matchesMaterialOrHardware = (compatibleStyles?: string[]) =>
      Boolean(
        compatibleStyles &&
          compatibleStyles.some(s => {
            const sNorm = normalizeStyleKey(s);
            return sNorm === baseKeyword || (catLower !== '' && sNorm === catLower);
          })
      );

    const directMats = WARDROBE_DATABASE.materials.filter(m =>
      matchesMaterialOrHardware(m.compatibleStyles)
    );
    if (directMats.length) {
      setMaterial(directMats[Math.floor(Math.random() * directMats.length)].name);
    } else {
      setMaterial(WARDROBE_DATABASE.materials[Math.floor(Math.random() * WARDROBE_DATABASE.materials.length)].name);
    }

    const directHw = WARDROBE_DATABASE.hardwareProfiles.filter(h =>
      matchesMaterialOrHardware(h.compatibleStyles)
    );
    if (directHw.length) {
      setHardware(directHw[Math.floor(Math.random() * directHw.length)].name);
    } else {
      setHardware(WARDROBE_DATABASE.hardwareProfiles[Math.floor(Math.random() * WARDROBE_DATABASE.hardwareProfiles.length)].name);
    }

    const distressedStyles = new Set(['punk', 'skate punk', 'grunge', 'fairy grunge', 'post-apocalyptic', 'workwear']);
    const factoryNewStyles = new Set(['old money', 'clean girl', 'quiet luxury', 'office siren', 'corporate chic', '90s minimalism', 'korean minimalist']);
    const vintageStyles = new Set(['dark academia', 'steampunk', 'vintage workwear', 'victorian-inspired', 'regencycore', 'rococore', 'edwardian', 'rockabilly', '70s hippie', 'mod 60s', 'pin-up', 'old hollywood glamour']);
    if (vintageStyles.has(baseKeyword) || fullSubstyleName.toLowerCase().includes('vintage') || fullSubstyleName.toLowerCase().includes('retro')) {
      setCondition('vintage_patina');
    } else if (distressedStyles.has(baseKeyword)) {
      setCondition('battle_distressed');
    } else if (factoryNewStyles.has(baseKeyword)) {
      setCondition('factory_new');
    } else {
      setCondition('broken_in');
    }

    showToast(`✨ Look gerado: ${fullSubstyleName.split('(')[0].trim()}`);
  };

  const handleGenerateWildLook = () => {
    const newLayers: Record<string, string | null> = {};
    Object.keys(WARDROBE_DATABASE.layers).forEach(k => {
      const items = WARDROBE_DATABASE.layers[k].items;
      newLayers[k] = items[Math.floor(Math.random() * items.length)].name;
    });

    setLayers(newLayers);
    setMaterial(WARDROBE_DATABASE.materials[Math.floor(Math.random() * WARDROBE_DATABASE.materials.length)].name);
    setHardware(WARDROBE_DATABASE.hardwareProfiles[Math.floor(Math.random() * WARDROBE_DATABASE.hardwareProfiles.length)].name);
    setCondition(WARDROBE_DATABASE.conditions[Math.floor(Math.random() * WARDROBE_DATABASE.conditions.length)].id);
    setStyleName('Look Experimental Livre');
    setSelectedCategory('');
    setSelectedSubstyle('');
    showToast('🌀 Look totalmente livre gerado!');
  };

  const handleRandomizeLayer = (layerKey: string) => {
    const items = WARDROBE_DATABASE.layers[layerKey]?.items || [];
    if (!items.length) return;
    const randomItem = items[Math.floor(Math.random() * items.length)].name;
    setLayers(prev => ({ ...prev, [layerKey]: randomItem }));
  };

  const handleClearLayer = (layerKey: string) => {
    setLayers(prev => ({ ...prev, [layerKey]: null }));
  };

  const handleClearOutfit = () => {
    const empty: Record<string, string | null> = {};
    Object.keys(layers).forEach(k => { empty[k] = null; });
    setLayers(empty);
    setMaterial(null);
    setHardware(null);
    setStyleName('Personalizado');
    setSelectedCategory('');
    setSelectedSubstyle('');
    showToast('Figurino limpo.');
  };

  const handleCopyTechSpec = () => {
    const parts = [
      `✦ FICHA TÉCNICA DE FIGURINO (OC FORGE STUDIO) ✦`,
      `Estilo / Arquétipo: ${styleName}\n`,
      `[ CAMADAS & MODELAGENS ]`
    ];

    Object.keys(layers).forEach(k => {
      const val = layers[k];
      if (val && WARDROBE_DATABASE.layers[k]) {
        const l = WARDROBE_DATABASE.layers[k];
        const piece = l.items.find(i => i.name === val);
        parts.push(`• ${l.label}: ${val}`);
        if (piece) {
          const spec = getEnrichedPieceSpecs(piece, k);
          parts.push(`  - Corte: ${spec.cut}`);
          parts.push(`  - Detalhes: ${spec.details}`);
        }
      }
    });

    if (material) {
      parts.push(`\n[ MATERIAIS & TECIDOS ]\n• Tecido Base: ${material}`);
      if (curMaterialObj) parts.push(`  - Resposta à Luz: ${curMaterialObj.lightResponse}`);
    }

    if (hardware) {
      parts.push(`\n[ FERRAGENS & HARDWARE ]\n• Perfil: ${hardware}`);
      if (curHardwareObj) parts.push(`  - Acabamento: ${curHardwareObj.finish}`);
    }

    if (condition) {
      parts.push(`\n[ CONSERVAÇÃO & PÁTINA ]\n• Estado: ${curConditionObj.label} — ${curConditionObj.desc}`);
    }

    navigator.clipboard.writeText(parts.join('\n'));
    showToast('📋 Ficha técnica copiada para a área de transferência!');
  };

  const handleApplyToOC = () => {
    const equipped = Object.values(layers).filter(Boolean);
    if (!equipped.length) {
      showToast('Selecione ao menos uma peça antes de aplicar.');
      return;
    }
    const outfitDesc = equipped.join(' + ') + (material ? ` (${material})` : '');
    const pieceImages: OCAttributeImage[] = Object.keys(WARDROBE_DATABASE.layers)
      .sort((a, b) => (WARDROBE_DATABASE.layers[a].order ?? 99) - (WARDROBE_DATABASE.layers[b].order ?? 99))
      .flatMap((layerKey) => {
        const piece = getPiece(layerKey);
        if (!piece || !piece.image) return [];
        const layerLabel = WARDROBE_DATABASE.layers[layerKey].label;
        return [{
          label: piece.name,
          image: getImgUrl(piece.image),
          badge: layerLabel,
          surface: 'light' as const,
        }];
      });

    if (onApplyToOC) {
      onApplyToOC(outfitDesc, styleName, pieceImages.length > 0 ? pieceImages : undefined);
    }
    showToast('✦ Figurino aplicado ao perfil do personagem!');
  };

  const renderCollagePiece = (
    piece: WardrobePiece | undefined, 
    label: string, 
    maxH: string, 
    maxW: string, 
    rotation: string,
    layerKey: string
  ) => {
    if (!piece) return null;

    return (
      <div 
        className="group relative flex flex-col items-center transition-all duration-300 hover:scale-105 hover:z-20 cursor-pointer"
        style={{ transform: `rotate(${rotation})` }}
      >
        {piece.image ? (
          <div 
            className="flex items-center justify-center relative cursor-zoom-in"
            style={{ maxHeight: maxH, maxWidth: maxW }}
            onClick={() => setInspectorItem({ item: piece, type: 'piece', layerKey, layerLabel: label })}
            title="Clique para inspecionar corte e acabamentos"
          >
            <img 
              src={getImgUrl(piece.image)} 
              alt={piece.name}
              className="object-contain w-auto h-auto transition-all duration-200 group-hover:drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
              style={{
                maxHeight: maxH,
                maxWidth: maxW,
                mixBlendMode: 'multiply',
                filter: 'contrast(1.05) brightness(1.02)'
              }}
            />
          </div>
        ) : (
          <div 
            className="flex flex-col items-center justify-center p-4 text-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 shadow-sm"
            style={{ height: maxH, width: maxW }}
            onClick={() => setInspectorItem({ item: piece, type: 'piece', layerKey, layerLabel: label })}
          >
            <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">{label}</span>
            <span className="text-xs font-semibold text-neutral-800 mt-1">{piece.name}</span>
          </div>
        )}

        <div className="mt-1 flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm border border-neutral-200">
          <span 
            className="text-[11px] font-semibold text-neutral-800 max-w-[140px] truncate"
            onClick={() => setInspectorItem({ item: piece, type: 'piece', layerKey, layerLabel: label })}
            title={piece.name}
          >
            {piece.name}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRandomizeLayer(layerKey);
            }}
            title="Trocar apenas esta peça"
            className="text-neutral-500 hover:text-neutral-900 text-[10px] p-0.5"
          >
            🎲
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-studio-900/90 text-forge-teal border border-forge-teal/40 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur-md text-sm font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-forge-teal" />
          {toastMessage}
        </div>
      )}

      {/* Barra de Ações Rápidas */}
      <div className="bg-studio-900/70 border border-studio-border rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Moda:</span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedSubstyle('');
              }}
              className="bg-studio-850 border border-studio-border rounded-xl px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet cursor-pointer"
            >
              <option value="">Todas as Categorias...</option>
              {macroCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Sub-Estilo:</span>
            <select
              value={selectedSubstyle}
              onChange={(e) => {
                setSelectedSubstyle(e.target.value);
                applySubstyle(e.target.value);
              }}
              className="bg-studio-850 border border-studio-border rounded-xl px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet cursor-pointer max-w-[220px]"
            >
              <option value="">{selectedCategory ? 'Escolha um Sub-Estilo...' : '(Selecione a categoria)'}</option>
              {currentSubstyles.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRandomizeCategory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-forge-teal/10 text-forge-teal border border-forge-teal/30 hover:bg-forge-teal/20 transition-all"
            title="Sorteia uma Macro-Categoria de Moda"
          >
            <Dices className="w-3.5 h-3.5" />
            Categoria
          </button>

          <button
            onClick={handleRandomizeSubstyle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-forge-violet/10 text-forge-violet border border-forge-violet/30 hover:bg-forge-violet/20 transition-all"
            title="Sorteia um Sub-Estilo dentro da categoria"
          >
            <Dices className="w-3.5 h-3.5" />
            Sub-Estilo
          </button>

          <button
            onClick={() => {
              if (selectedSubstyle) {
                applySubstyle(selectedSubstyle);
              } else {
                handleRandomizeSubstyle();
              }
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-forge-violet to-forge-pink text-white shadow-[0_0_20px_rgba(160,120,255,0.35)] hover:scale-105 transition-all"
            title="Gera um figurino completo coerente com o estilo"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Look Temático
          </button>

          <button
            onClick={handleGenerateWildLook}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-forge-gold/10 text-forge-gold border border-forge-gold/30 hover:bg-forge-gold/20 transition-all"
            title="Gera um look totalmente aleatório com qualquer peça do acervo"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Livre / Caótico
          </button>

          <div className="h-5 w-px bg-studio-border mx-1" />

          <button
            onClick={handleApplyToOC}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-studio-800 text-neutral-100 hover:bg-studio-700 transition-all border border-studio-border"
          >
            <Check className="w-3.5 h-3.5 text-forge-teal" />
            Aplicar ao OC
          </button>

          <button
            onClick={handleCopyTechSpec}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-studio-800 text-neutral-300 hover:bg-studio-700 transition-all border border-studio-border"
            title="Copiar Ficha Técnica do Traje"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleClearOutfit}
            className="p-1.5 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            title="Limpar Look"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid Principal em 3 Colunas */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_280px] gap-4 items-start">

        {/* ── COLUNA 1: Seletores de Camadas ── */}
        <div className="flex flex-col gap-2 max-h-[560px] overflow-y-auto pr-1">
          {Object.keys(WARDROBE_DATABASE.layers).map(layerKey => {
            const layer = WARDROBE_DATABASE.layers[layerKey];
            const currentItemName = layers[layerKey];
            const currentItem = layer.items.find(i => i.name === currentItemName);

            return (
              <div 
                key={layerKey}
                className={`bg-studio-900/60 border rounded-xl p-2.5 transition-all ${
                  currentItem 
                    ? 'border-forge-teal/40 bg-studio-900/90 shadow-[0_4px_20px_rgba(63,242,200,0.06)]' 
                    : 'border-studio-border'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg">{layer.icon}</span>
                    <span className="text-xs font-bold text-neutral-200">{layer.label.split('(')[0].trim()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleRandomizeLayer(layerKey)}
                      className="p-1 text-neutral-400 hover:text-forge-gold transition-colors text-[10px]"
                      title="Sortear esta camada"
                    >
                      🎲
                    </button>
                    {currentItem && (
                      <button
                        onClick={() => handleClearLayer(layerKey)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors text-[10px]"
                        title="Remover peça"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                <select
                  value={currentItemName || ''}
                  onChange={(e) => setLayers(prev => ({ ...prev, [layerKey]: e.target.value || null }))}
                  className="w-full bg-studio-850 border border-studio-border rounded-lg px-2 py-1 text-xs text-neutral-200 focus:outline-none focus:border-forge-teal cursor-pointer truncate"
                >
                  <option value="">(Nenhuma peça selecionada)</option>
                  {layer.items.map(item => (
                    <option key={item.name} value={item.name}>{item.name}</option>
                  ))}
                </select>

                {currentItem && (
                  <div 
                    onClick={() => setInspectorItem({ item: currentItem, type: 'piece', layerKey, layerLabel: layer.label })}
                    className="mt-1.5 p-1.5 rounded-lg bg-forge-teal/5 border-l-2 border-forge-teal text-[10px] text-neutral-300 leading-snug cursor-zoom-in hover:bg-forge-teal/10 transition-colors"
                    title="Clique para ver detalhes completos"
                  >
                    <p className="line-clamp-1 mb-0.5">
                      <strong className="text-[9px] text-forge-teal block mb-0.5">Corte:</strong> {getEnrichedPieceSpecs(currentItem, layerKey).cut}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── COLUNA 2: Provador Virtual ── */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-neutral-200 text-neutral-900 flex flex-col relative overflow-hidden min-h-[720px]">
          
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-6">
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-neutral-400 block">
                LOOKBOOK · {curConditionObj.label.toUpperCase()}
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-display text-neutral-900 mt-0.5">
                {styleName.split('(')[0].trim()}
              </h3>
            </div>

            <span className="text-xs font-bold px-3 py-1 bg-neutral-100 rounded-full border border-neutral-200 text-neutral-600">
              {equippedCount} peças equipadas
            </span>
          </div>

          {equippedCount === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-neutral-200 rounded-2xl my-6">
              <Sparkles className="w-10 h-10 text-neutral-300 mb-3" />
              <p className="text-neutral-500 font-semibold text-sm">Seu lookbook editorial aparecerá aqui</p>
              <p className="text-neutral-400 text-xs mt-1 max-w-sm">
                Escolha uma categoria de moda acima ou clique em <strong>✨ Look Temático</strong> para vestir seu personagem.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-x-4 gap-y-6 items-start py-4">
              <div className="flex flex-col gap-4 items-center">
                {renderCollagePiece(getPiece('headwear'), 'Cabeça', '90px', '110px', '-2deg', 'headwear')}
                {renderCollagePiece(getPiece('midlayer'), 'Camada Média', '110px', '130px', '-1deg', 'midlayer')}
                {renderCollagePiece(getPiece('gloves'), 'Luvas', '80px', '100px', '-1.5deg', 'gloves')}
              </div>

              <div className="flex flex-col gap-4 items-center">
                {renderCollagePiece(getPiece('eyewear'), 'Óculos', '70px', '100px', '1deg', 'eyewear')}
                {renderCollagePiece(getPiece('baseLayer'), 'Base', '110px', '130px', '1deg', 'baseLayer')}
                {renderCollagePiece(getPiece('bottoms'), 'Pernas', '160px', '140px', '0deg', 'bottoms')}
              </div>

              <div className="flex flex-col gap-4 items-center">
                {renderCollagePiece(getPiece('outerwear'), 'Outerwear', '130px', '150px', '1.5deg', 'outerwear')}
                {renderCollagePiece(getPiece('footwearAndHosiery'), 'Pés', '100px', '120px', '-3deg', 'footwearAndHosiery')}
                {renderCollagePiece(getPiece('bags'), 'Bolsa', '110px', '130px', '2deg', 'bags')}
                {renderCollagePiece(getPiece('accessories'), 'Acessórios', '90px', '110px', '-1.5deg', 'accessories')}
              </div>
            </div>
          )}

          {equippedCount > 0 && (
            <div className="mt-auto pt-6 border-t border-neutral-100 font-mono text-xs text-neutral-700 bg-neutral-50/80 p-3.5 rounded-xl border border-neutral-200/80">
              <span className="font-extrabold uppercase tracking-widest text-[10px] text-neutral-400 block mb-1">
                Outfit Specification
              </span>
              I wear {Object.values(layers).filter(Boolean).map(n => n?.toLowerCase()).join(', ')}
              {material ? ` in ${material.toLowerCase()}` : ''}.
            </div>
          )}
        </div>

        {/* ── COLUNA 3: Amostras & Ficha ── */}
        <div className="flex flex-col gap-3 sticky top-20">
          <div className="bg-studio-900/80 border border-studio-border rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <span className="text-lg">🧶</span>
                <span className="text-xs font-bold text-neutral-200">Tecido Principal</span>
              </div>
              <button 
                onClick={() => {
                  const m = WARDROBE_DATABASE.materials[Math.floor(Math.random() * WARDROBE_DATABASE.materials.length)].name;
                  setMaterial(m);
                }}
                className="text-neutral-400 hover:text-forge-gold text-[10px]"
                title="Sortear tecido"
              >
                🎲
              </button>
            </div>

            <select
              value={material || ''}
              onChange={(e) => setMaterial(e.target.value || null)}
              className="w-full bg-studio-850 border border-studio-border rounded-lg px-2 py-1 text-xs text-neutral-200 focus:outline-none focus:border-forge-violet cursor-pointer truncate mb-2"
            >
              <option value="">(Selecione um tecido...)</option>
              {WARDROBE_DATABASE.materials.map(m => (
                <option key={m.name} value={m.name}>{m.name}</option>
              ))}
            </select>

            {curMaterialObj && (
              <div 
                onClick={() => setInspectorItem({ item: curMaterialObj, type: 'material' })}
                className="rounded-xl overflow-hidden border border-studio-border bg-studio-950 cursor-zoom-in group relative"
              >
                {curMaterialObj.image ? (
                  <div className="h-28 w-full overflow-hidden">
                    <img 
                      src={getImgUrl(curMaterialObj.image)} 
                      alt={curMaterialObj.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="h-20 flex items-center justify-center text-3xl opacity-40">🧶</div>
                )}
                <div className="p-2.5 bg-studio-900/95 border-t border-studio-border">
                  <p className="text-xs font-bold text-forge-violet truncate">{curMaterialObj.name}</p>
                  <p className="text-[10px] text-neutral-400 line-clamp-2 mt-0.5">{curMaterialObj.behavior}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-studio-900/80 border border-studio-border rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <span className="text-lg">🔩</span>
                <span className="text-xs font-bold text-neutral-200">Hardware &amp; Metais</span>
              </div>
              <button 
                onClick={() => {
                  const h = WARDROBE_DATABASE.hardwareProfiles[Math.floor(Math.random() * WARDROBE_DATABASE.hardwareProfiles.length)].name;
                  setHardware(h);
                }}
                className="text-neutral-400 hover:text-forge-gold text-[10px]"
                title="Sortear hardware"
              >
                🎲
              </button>
            </div>

            <select
              value={hardware || ''}
              onChange={(e) => setHardware(e.target.value || null)}
              className="w-full bg-studio-850 border border-studio-border rounded-lg px-2 py-1 text-xs text-neutral-200 focus:outline-none focus:border-forge-gold cursor-pointer truncate mb-2"
            >
              <option value="">(Selecione o perfil de hardware...)</option>
              {WARDROBE_DATABASE.hardwareProfiles.map(h => (
                <option key={h.name} value={h.name}>{h.name}</option>
              ))}
            </select>

            {curHardwareObj && (
              <div 
                onClick={() => setInspectorItem({ item: curHardwareObj, type: 'hardware' })}
                className="rounded-xl overflow-hidden border border-studio-border bg-studio-950 cursor-zoom-in group relative"
              >
                {curHardwareObj.image ? (
                  <div className="h-28 w-full overflow-hidden">
                    <img 
                      src={getImgUrl(curHardwareObj.image)} 
                      alt={curHardwareObj.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="h-20 flex items-center justify-center text-3xl opacity-40">🔩</div>
                )}
                <div className="p-2.5 bg-studio-900/95 border-t border-studio-border">
                  <p className="text-xs font-bold text-forge-gold truncate">{curHardwareObj.name}</p>
                  <p className="text-[10px] text-neutral-400 truncate mt-0.5">Acabamento: {curHardwareObj.finish}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-studio-900/80 border border-studio-border rounded-xl p-3">
            <span className="text-[10px] font-bold text-neutral-200 block mb-1">⏳ Pátina &amp; Desgaste</span>
            <div className="grid grid-cols-3 gap-1">
              {WARDROBE_DATABASE.conditions.map(c => {
                const isActive = condition === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCondition(c.id)}
                    className={`px-1.5 py-1 rounded-lg text-[10px] font-semibold transition-all truncate text-left ${
                      isActive 
                        ? 'bg-forge-pink/20 text-forge-pink border border-forge-pink/40' 
                        : 'bg-studio-850 text-neutral-400 hover:text-neutral-200 border border-studio-border'
                    }`}
                  >
                    {c.label.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* ── MODAL INSPECTOR COMPLETO ── */}
      {inspectorItem && (() => {
        const isPiece = inspectorItem.type === 'piece';
        const pieceSpecs = isPiece 
          ? getEnrichedPieceSpecs(inspectorItem.item as WardrobePiece, inspectorItem.layerKey)
          : null;

        return (
          <div 
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setInspectorItem(null)}
          >
            <div 
              className="bg-studio-900 border border-studio-border rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setInspectorItem(null)}
                className="absolute top-5 right-5 p-1.5 rounded-full bg-studio-800 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-full md:w-1/2 flex flex-col gap-3">
                  <div className="w-full bg-white rounded-2xl p-4 flex items-center justify-center min-h-[260px]">
                    {inspectorItem.item.image ? (
                      <img 
                        src={getImgUrl(inspectorItem.item.image)} 
                        alt={inspectorItem.item.name} 
                        className="max-h-[280px] object-contain"
                        style={{ mixBlendMode: 'multiply' }}
                      />
                    ) : (
                      <span className="text-5xl opacity-40">✨</span>
                    )}
                  </div>

                  {isPiece && pieceSpecs && (
                    <>
                      {pieceSpecs.materials.length > 0 && (
                        <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                          <strong className="text-xs text-forge-violet block mb-2">🧶 Materiais da Peça</strong>
                          <div className="grid grid-cols-2 gap-2">
                            {pieceSpecs.materials.map(mat => {
                              const resolved = resolveMaterialTag(mat);
                              return (
                                <div
                                  key={mat}
                                  className="flex items-center gap-2 p-1.5 rounded-lg bg-studio-900/90 border border-forge-violet/25"
                                  title={resolved.name}
                                >
                                  {resolved.image ? (
                                    <img
                                      src={getImgUrl(resolved.image)}
                                      alt={resolved.name}
                                      className="w-10 h-10 rounded-md object-cover shrink-0 border border-studio-border"
                                    />
                                  ) : (
                                    <div className="w-10 h-10 rounded-md bg-studio-800 border border-dashed border-forge-violet/40 flex items-center justify-center shrink-0 text-sm" title="Imagem pendente">
                                      🧵
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-semibold text-neutral-200 leading-tight line-clamp-2">
                                      {resolved.name}
                                    </p>
                                    {resolved.status === 'pending' && (
                                      <span className="text-[9px] text-amber-400/90 block mt-0.5">Imagem pendente</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {pieceSpecs.hardware.length > 0 && (
                        <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                          <strong className="text-xs text-forge-gold block mb-2">🔩 Ferragens &amp; Hardware</strong>
                          <div className="grid grid-cols-2 gap-2">
                            {pieceSpecs.hardware.map(hw => {
                              const resolved = resolveHardwareTag(hw);
                              return (
                                <div
                                  key={hw}
                                  className="flex items-center gap-2 p-1.5 rounded-lg bg-studio-900/90 border border-forge-gold/25"
                                  title={resolved.name}
                                >
                                  {resolved.image ? (
                                    <img
                                      src={getImgUrl(resolved.image)}
                                      alt={resolved.name}
                                      className="w-10 h-10 rounded-md object-cover shrink-0 border border-studio-border"
                                    />
                                  ) : (
                                    <div className="w-10 h-10 rounded-md bg-studio-800 border border-dashed border-forge-gold/40 flex items-center justify-center shrink-0 text-sm" title="Imagem pendente">
                                      🔩
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-semibold text-neutral-200 leading-tight line-clamp-2">
                                      {resolved.name}
                                    </p>
                                    {resolved.status === 'pending' && (
                                      <span className="text-[9px] text-amber-400/90 block mt-0.5">Imagem pendente</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-forge-teal">
                    {inspectorItem.layerLabel || inspectorItem.type.toUpperCase()}
                  </span>
                  <h3 className="text-xl font-bold font-display text-neutral-100">{inspectorItem.item.name}</h3>

                  {isPiece && pieceSpecs && (
                    <>
                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-teal block mb-1">📐 Corte &amp; Silhueta</strong>
                        <p className="text-xs text-neutral-300 leading-relaxed">{pieceSpecs.cut}</p>
                      </div>

                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-pink block mb-1">✨ Detalhes Construtivos</strong>
                        <p className="text-xs text-neutral-300 leading-relaxed">{pieceSpecs.details}</p>
                      </div>

                      {(inspectorItem.item as WardrobePiece).styles?.length > 0 && (
                        <div>
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1.5">
                            Estilos Afins:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {(inspectorItem.item as WardrobePiece).styles.map(s => (
                              <span key={s} className="text-[10px] px-2 py-0.5 rounded-md bg-studio-800 text-neutral-300 border border-studio-border">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {inspectorItem.type === 'material' && (
                    <>
                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-violet block mb-1">🌊 Comportamento Mecânico</strong>
                        <p className="text-xs text-neutral-300">{(inspectorItem.item as MaterialSample).behavior}</p>
                      </div>
                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-teal block mb-1">💡 Resposta de Luz</strong>
                        <p className="text-xs text-neutral-300">{(inspectorItem.item as MaterialSample).lightResponse}</p>
                      </div>
                    </>
                  )}

                  {inspectorItem.type === 'hardware' && (
                    <>
                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-gold block mb-1">🔒 Fechamentos</strong>
                        <p className="text-xs text-neutral-300">{(inspectorItem.item as HardwareProfile).closures}</p>
                      </div>
                      <div className="bg-studio-850 p-3 rounded-xl border border-studio-border">
                        <strong className="text-xs text-forge-pink block mb-1">✨ Acabamento</strong>
                        <p className="text-xs text-neutral-300">{(inspectorItem.item as HardwareProfile).finish}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}