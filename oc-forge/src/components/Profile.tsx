import { useState, useMemo, useEffect } from 'react';
import { 
  Sparkles, 
  Copy, 
  Download, 
  Save, 
  Trash2, 
  Key, 
  Wand2, 
  Check, 
  Camera,
  ZoomIn,
  X
} from 'lucide-react';
import { db, type SavedOC } from '../db/db';
import type { AgeGroup, OCAttributeImage, OCAttributeValue } from '../types';

function getAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('/') || path.startsWith('http') || path.startsWith('data:')) return path;
  return `/${path}`;
}

interface ProfileProps {
  attributes: Record<string, OCAttributeValue>;
  onRemoveAttribute: (key: string) => void;
  ageGroup: AgeGroup;
  anatomy: { breasts: boolean; penis: boolean; vulva: boolean };
  onClearAll: () => void;
  onLoadOC?: (oc: SavedOC) => void;
}

// ── 4 Grandes Eixos Mestres do Perfil ──
const MASTER_DIVISIONS = [
  {
    id: 'appearance_style_bio',
    title: 'Aparência, Físico, Biologia & Estilo',
    icon: '🎨',
    color: '#ff6eb4',
    match: (key: string, attr: OCAttributeValue) => {
      if (['aparencia', 'estilo', 'biologia', 'furry'].includes(attr.groupId)) return true;
      if (['power', 'element'].includes(key)) return true;
      return false;
    }
  },
  {
    id: 'personality_behavior',
    title: 'Personalidade & Comportamento',
    icon: '🧠',
    color: '#a078ff',
    match: (key: string, attr: OCAttributeValue) => {
      if (attr.groupId === 'personalidade') return true;
      if (['alignment'].includes(key)) return true;
      return false;
    }
  },
  {
    id: 'origin_history_narrative',
    title: 'Origem, História & Contexto Narrativo',
    icon: '📖',
    color: '#ffd700',
    match: (key: string, attr: OCAttributeValue) => {
      if (attr.groupId === 'origem') return true;
      if (['weakness', 'magic-type'].includes(key)) return true;
      if (attr.groupId === 'extras' && key !== 'alignment') return true;
      return false;
    }
  },
  {
    id: 'intimacy_romance',
    title: 'Intimidade & Romance',
    icon: '💋',
    color: '#ff5e7e',
    match: (_key: string, attr: OCAttributeValue) => {
      return attr.groupId === 'intimidade';
    }
  }
];

export default function Profile({
  attributes,
  onRemoveAttribute,
  ageGroup,
  anatomy,
  onClearAll,
}: ProfileProps) {
  const [characterName, setCharacterName] = useState<string>('');
  const [characterBio, setCharacterBio] = useState<string>('');
  const [characterAvatar, setCharacterAvatar] = useState<string>('🧙');
  const [avatarImage, setAvatarImage] = useState<string | undefined>(undefined);
  const [currentOCId, setCurrentOCId] = useState<string | null>(null);

  // Estado da geração de prompt e IA
  const [artStyle, setArtStyle] = useState<string>('semi-realista');
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [apiProvider, setApiProvider] = useState<'gemini' | 'openai'>('gemini');
  const [apiKey, setApiKey] = useState<string>('');
  const [showApiModal, setShowApiModal] = useState<boolean>(false);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [lightboxMedia, setLightboxMedia] = useState<OCAttributeImage | null>(null);

  const isMinor = ageGroup === 'crianca' || ageGroup === 'adolescente';

  // Carrega chaves salvas localmente
  useEffect(() => {
    const savedProv = (localStorage.getItem('ocforge_api_provider') as 'gemini' | 'openai') || 'gemini';
    setApiProvider(savedProv);
    const key = savedProv === 'gemini' 
      ? localStorage.getItem('ocforge_gemini_key') || ''
      : localStorage.getItem('ocforge_openai_key') || '';
    setApiKey(key);
  }, []);

  const showToast = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 3500);
  };

  // Salvar chave de API
  const handleSaveApiKey = (keyToSave: string, provider: 'gemini' | 'openai') => {
    if (provider === 'gemini') {
      localStorage.setItem('ocforge_gemini_key', keyToSave);
    } else {
      localStorage.setItem('ocforge_openai_key', keyToSave);
    }
    localStorage.setItem('ocforge_api_provider', provider);
    setApiKey(keyToSave);
    setApiProvider(provider);
    setShowApiModal(false);
    showToast(`🔑 Chave API ${provider === 'gemini' ? 'Google Gemini' : 'OpenAI'} salva!`);
  };

  // ── Gerador de Nome Aleatório ──
  const handleGenerateName = () => {
    const firsts = [
      'Alistair', 'Kaelen', 'Zephyr', 'Arthur', 'Dante', 'Cassian', 'Valerius', 'Lysander', 'Orion', 'Gideon',
      'Seraphina', 'Lyra', 'Evangeline', 'Morgana', 'Freya', 'Aurora', 'Vespera', 'Celeste', 'Diana', 'Lilith',
      'Ash', 'Phoenix', 'Robin', 'Nova', 'Sage', 'Raven', 'Winter', 'River', 'Storm', 'Echo', 'Onyx', 'Luna'
    ];
    const lasts = [
      'Shadowweaver', 'Stormborn', 'Ironheart', 'Silvervale', 'Ravencrest', 'Nightshade', 'Starseeker',
      'Blackwood', 'Bloodthorn', 'Goldweaver', 'Sunrider', 'Frostmourne', 'Oakshield', 'Dawnbreaker'
    ];
    const first = firsts[Math.floor(Math.random() * firsts.length)];
    const last = lasts[Math.floor(Math.random() * lasts.length)];
    const fullname = `${first} ${last}`;
    setCharacterName(fullname);
    showToast(`🎲 Nome gerado: ${fullname}`);
  };

  // ── Compilador de Prompt de IA ──
  const generatePrompt = useMemo(() => {
    let genderWord = 'person';
    const genVal = attributes['gender']?.value || '';
    if (genVal.includes('Masculino')) genderWord = 'man';
    else if (genVal.includes('Feminino')) genderWord = 'woman';
    else if (genVal.includes('Não-Binário')) genderWord = 'non-binary person';
    else if (genVal.includes('Andrógino')) genderWord = 'androgynous person';

    let ageWord = 'young adult';
    if (ageGroup === 'crianca') ageWord = genderWord === 'man' ? 'young boy' : genderWord === 'woman' ? 'young girl' : 'child';
    else if (ageGroup === 'adolescente') ageWord = genderWord === 'man' ? 'teenage boy' : genderWord === 'woman' ? 'teenage girl' : 'teen';
    else if (ageGroup === 'adulto') ageWord = 'mature adult';
    else if (ageGroup === 'idoso') ageWord = 'elderly';

    const visualDescs: string[] = [];
    if (attributes['height']) visualDescs.push(attributes['height'].value.toLowerCase());
    if (attributes['body-type']) visualDescs.push(`${attributes['body-type'].value.toLowerCase()} build`);
    if (attributes['skin-tone']) visualDescs.push(`${attributes['skin-tone'].value.toLowerCase()} skin tone`);
    if (attributes['eye-color']) visualDescs.push(`${attributes['eye-color'].value.toLowerCase()} eyes`);

    // Cabelo
    let hair = '';
    const hairColor = attributes['hair-color']?.value || '';
    const hairStyle = attributes['hair-style']?.value || '';
    const hairLen = attributes['hair-length']?.value || '';
    if (hairLen.toLowerCase().includes('careca')) {
      hair = 'bald head';
    } else if (hairColor || hairStyle) {
      hair = `${hairColor} hair styled in ${hairStyle || 'natural look'}`;
    }
    if (hair) visualDescs.push(hair);

    // Roupas & Estilo
    const outfit = attributes['clothing-style']?.value || '';
    const aesthetic = attributes['aesthetic']?.value || '';
    let clothingDesc = '';
    if (outfit && aesthetic) clothingDesc = `wearing ${outfit} in ${aesthetic} aesthetic`;
    else if (outfit) clothingDesc = `wearing ${outfit}`;
    else if (aesthetic) clothingDesc = `wearing clothing in ${aesthetic} aesthetic`;

    // Acessórios & Armas
    const acc = attributes['accessory']?.value;
    const weapon = attributes['weapon']?.value;
    const extraGear: string[] = [];
    if (acc && !acc.toLowerCase().includes('nenhum')) extraGear.push(`adorned with ${acc}`);
    if (weapon && !weapon.toLowerCase().includes('sem arma')) extraGear.push(`wielding a ${weapon}`);

    const baseSubject = `A full body standing front view character design sheet of a ${visualDescs.join(', ')} ${ageWord} ${genderWord}`;
    const fullSpec = [baseSubject, clothingDesc, ...extraGear].filter(Boolean).join(', ');

    let styleSuffix = ', fantasy digital character art, highly detailed digital illustration, concept art, clean background, 8k resolution';
    if (artStyle === 'anime') styleSuffix = ', anime key visual, beautiful manga illustration, vibrant colors, sharp clean lines, character art';
    else if (artStyle === 'fotorrealista') styleSuffix = ', cinematic photo portrait, professional studio lighting, hyperrealistic, sharp focus, 8k';
    else if (artStyle === 'pixel-art') styleSuffix = ', 16-bit detailed retro pixel art sprite, clean pixel lines, vibrant palette';
    else if (artStyle === 'aquarela') styleSuffix = ', delicate watercolor painting, splash art, soft colors, paper texture, fantasy';

    return fullSpec + styleSuffix;
  }, [attributes, ageGroup, artStyle]);

  // Atualiza o campo de prompt
  useEffect(() => {
    setAiPrompt(generatePrompt);
  }, [generatePrompt]);

  // ── Geração de Imagem com Google Imagen 3 ou OpenAI DALL-E 3 ──
  const handleGenerateAIImage = async () => {
    if (!apiKey) {
      setShowApiModal(true);
      showToast('🔑 Insira sua Chave API primeiro!');
      return;
    }

    setIsGeneratingImage(true);
    showToast(`🎨 Solicitando imagem via ${apiProvider === 'gemini' ? 'Google Imagen 3' : 'DALL-E 3'}...`);

    try {
      if (apiProvider === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: aiPrompt }],
            parameters: { sampleCount: 1, aspectRatio: '1:1', personGeneration: 'ALLOW_ALL' }
          })
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error?.message || `Erro HTTP ${res.status}`);
        }

        const data = await res.json();
        const base64 = data.predictions?.[0]?.bytesBase64Encoded;
        if (!base64) throw new Error('Nenhuma imagem retornada pelo Imagen 3.');

        const imageUrl = `data:image/png;base64,${base64}`;
        setAvatarImage(imageUrl);
        showToast('✨ Imagem gerada e salva com sucesso!');
      } else {
        const res = await fetch('https://api.openai.com/v1/images/generations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: 'dall-e-3',
            prompt: aiPrompt,
            n: 1,
            size: '1024x1024',
            quality: 'standard'
          })
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error?.message || `Erro HTTP ${res.status}`);
        }

        const data = await res.json();
        const imgUrl = data.data?.[0]?.url;
        if (!imgUrl) throw new Error('Nenhuma imagem retornada pelo DALL-E 3.');

        setAvatarImage(imgUrl);
        showToast('✨ Retrato gerado com sucesso pelo DALL-E 3!');
      }
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'Erro desconhecido';
      showToast(`⚠️ Falha na geração: ${message}`);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // ── Salvar no Dexie (IndexedDB) ──
  const handleSaveToDatabase = async () => {
    const name = characterName.trim() || 'Personagem Sem Nome';
    const id = currentOCId || `oc_${Date.now()}`;

    const ocToSave: SavedOC = {
      id,
      name,
      description: characterBio,
      avatar: characterAvatar,
      avatarImage,
      ageGroup,
      anatomy,
      attributes,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    try {
      await db.ocs.put(ocToSave);
      setCurrentOCId(id);
      showToast(`💾 "${name}" salvo com sucesso no banco de dados!`);
    } catch (e: unknown) {
      console.error(e);
      showToast('⚠️ Erro ao salvar personagem no banco local.');
    }
  };

  // ── Exportação em Texto ──
  const handleCopyProfileText = () => {
    let text = `╔════════════════════════════════════════════╗\n`;
    text += `║  ${(characterName || 'PERSONAGEM SEM NOME').toUpperCase().padEnd(42)}║\n`;
    text += `╚════════════════════════════════════════════╝\n\n`;
    if (characterBio) text += `"${characterBio}"\n\n`;

    MASTER_DIVISIONS.forEach(div => {
      if (div.id === 'intimacy_romance' && isMinor) return;
      const matching = Object.entries(attributes).filter(([k, a]) => div.match(k, a));
      if (!matching.length) return;

      text += `── ${div.icon} ${div.title.toUpperCase()} ─────────────────────────\n`;
      matching.forEach(([, attr]) => {
        text += `  • ${attr.icon} ${attr.category}: ${attr.value}\n`;
      });
      text += '\n';
    });

    text += `────────────────────────────────────────────\nCriado no OC Forge Studio ✦`;
    navigator.clipboard.writeText(text);
    showToast('📋 Perfil formatado copiado para a área de transferência!');
  };

  const handleDownloadTxt = () => {
    const filename = `${(characterName || 'meu-oc').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    const element = document.createElement('a');
    const file = new Blob([aiPrompt], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('⬇️ Arquivo de texto baixado!');
  };

  const totalAttributesCount = Object.keys(attributes).length;

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      
      {/* Toast Feedback */}
      {statusToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-studio-900/90 text-forge-teal border border-forge-teal/40 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur-md text-sm font-semibold flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-forge-teal" />
          {statusToast}
        </div>
      )}

      {/* ── CABEÇALHO DO PERSONAGEM (AVATAR & BIO) ── */}
      <div className="bg-studio-900/70 border border-studio-border rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl flex flex-col md:flex-row gap-6 items-start">
        
        {/* Avatar / Imagem Gerada */}
        <div className="relative group mx-auto md:mx-0 flex-shrink-0">
          <div className="w-32 h-32 rounded-3xl bg-studio-850 border-2 border-studio-border overflow-hidden flex items-center justify-center shadow-xl relative">
            {avatarImage ? (
              <img src={avatarImage} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl select-none">{characterAvatar}</span>
            )}

            {isGeneratingImage && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-2 text-center p-2 backdrop-blur-sm">
                <Wand2 className="w-6 h-6 text-forge-violet animate-spin" />
                <span className="text-[10px] font-bold text-forge-pink uppercase">Desenhando...</span>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              const avatars = ['🧙','🧝','🧛','🧟','🧜','🧚','🦸','🦹','🧑‍🎤','🧑‍🎨','🐉','🦊','🐺','🦋','⭐'];
              const next = avatars[(avatars.indexOf(characterAvatar) + 1) % avatars.length];
              setCharacterAvatar(next);
              setAvatarImage(undefined);
            }}
            className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-studio-800 text-neutral-300 hover:text-white border border-studio-border shadow-lg transition-transform hover:scale-110"
            title="Trocar avatar / emoji"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        {/* Nome & Bio */}
        <div className="flex-1 w-full flex flex-col gap-3">
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              placeholder="Nome do Personagem..."
              className="flex-1 bg-studio-850 border border-studio-border rounded-2xl px-4 py-2.5 font-display text-xl sm:text-2xl font-bold text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors"
            />
            <button
              onClick={handleGenerateName}
              className="p-3 rounded-2xl bg-studio-850 border border-studio-border text-forge-gold hover:bg-studio-800 transition-all"
              title="Gerar nome aleatório"
            >
              🎲
            </button>
          </div>

          <textarea
            value={characterBio}
            onChange={(e) => setCharacterBio(e.target.value)}
            placeholder="Escreva a biografia, personalidade ou anotações sobre o personagem..."
            rows={3}
            className="w-full bg-studio-850 border border-studio-border rounded-2xl p-3 text-xs sm:text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-violet transition-colors resize-none leading-relaxed"
          />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs px-3 py-1 rounded-full bg-forge-violet/10 text-forge-violet border border-forge-violet/30 font-semibold">
              👶 {ageGroup}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-forge-teal/10 text-forge-teal border border-forge-teal/30 font-semibold">
              ✨ {totalAttributesCount} características salvas
            </span>
            {currentOCId && (
              <span className="text-xs px-3 py-1 rounded-full bg-studio-800 text-neutral-400 border border-studio-border">
                ID: {currentOCId.slice(-6)}
              </span>
            )}
          </div>
        </div>

      </div>

      {/* ── OS 4 GRANDES EIXOS MESTRES ── */}
      <div className="flex flex-col gap-6">
        {MASTER_DIVISIONS.map(division => {
          if (division.id === 'intimacy_romance' && isMinor) return null;

          const matchingEntries = Object.entries(attributes).filter(([k, a]) => division.match(k, a));

          return (
            <div 
              key={division.id}
              className="bg-studio-900/60 border rounded-3xl p-6 backdrop-blur-md transition-all shadow-xl"
              style={{ borderColor: `${division.color}35` }}
            >
              {/* Header da Divisão */}
              <div className="flex items-center justify-between border-b border-studio-border pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: division.color }} />
                  <span className="text-base font-bold text-neutral-100 flex items-center gap-2">
                    <span>{division.icon}</span> {division.title}
                  </span>
                </div>
                <span 
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: `${division.color}15`, color: division.color }}
                >
                  {matchingEntries.length} itens
                </span>
              </div>

              {/* Cards de Atributos */}
              {matchingEntries.length === 0 ? (
                <p className="text-xs text-neutral-500 italic py-3 text-center">
                  Nenhum atributo cadastrado neste eixo ainda. Gire na aba Roletas ou Guarda-Roupa!
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {matchingEntries.map(([key, attr]) => {
                    const mediaList = attr.images?.filter((m) => Boolean(m.image)) || [];
                    const hasMultipleMedia = mediaList.length > 1;
                    return (
                      <div
                        key={key}
                        className={`bg-studio-850/90 border border-studio-border rounded-2xl p-3.5 relative group hover:border-neutral-500 transition-all flex flex-col justify-between ${
                          hasMultipleMedia ? 'sm:col-span-2 md:col-span-3' : ''
                        }`}
                        style={{ borderLeftWidth: '3px', borderLeftColor: attr.color || division.color }}
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                            {attr.icon} {attr.category}
                          </span>
                          <span className="text-sm font-semibold text-neutral-100 block pr-5">
                            {attr.value}
                          </span>
                        </div>

                        {mediaList.length > 0 && (
                          <div
                            className={`mt-3 grid gap-2.5 ${
                              mediaList.length === 1
                                ? 'grid-cols-1'
                                : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
                            }`}
                          >
                            {mediaList.map((media, idx) => {
                              const isLightSurface = media.surface === 'light' || key === 'clothing-style';
                              const imgSrc = getAssetUrl(media.image);
                              return (
                                <button
                                  key={`${media.image}-${idx}`}
                                  type="button"
                                  onClick={() => setLightboxMedia(media)}
                                  title={`${media.badge ? `${media.badge}: ` : ''}${media.label} (clique para ampliar)`}
                                  className="group/thumb relative flex flex-col overflow-hidden rounded-xl border border-studio-border bg-studio-900/90 text-left hover:border-forge-teal/60 transition-all"
                                >
                                  <div
                                    className={`w-full flex items-center justify-center overflow-hidden relative ${
                                      mediaList.length === 1 ? 'h-44' : 'h-28'
                                    } ${isLightSurface ? 'bg-neutral-50 p-2' : 'bg-studio-950'}`}
                                  >
                                    <img
                                      src={imgSrc}
                                      alt={media.label}
                                      loading="lazy"
                                      className={
                                        isLightSurface
                                          ? 'max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-200 group-hover/thumb:scale-105'
                                          : 'w-full h-full object-cover transition-transform duration-200 group-hover/thumb:scale-105'
                                      }
                                    />
                                    <span className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/60 text-white opacity-0 group-hover/thumb:opacity-100 transition-opacity">
                                      <ZoomIn className="w-3 h-3" />
                                    </span>
                                  </div>
                                  <div className="px-2 py-1.5 bg-studio-900 border-t border-studio-border/70">
                                    {media.badge && (
                                      <span className="block text-[9px] font-bold uppercase tracking-wider text-forge-teal truncate">
                                        {media.badge}
                                      </span>
                                    )}
                                    <span className="block text-[11px] font-medium text-neutral-200 truncate">
                                      {media.label}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        <button
                          onClick={() => onRemoveAttribute(key)}
                          className="absolute top-2 right-2 p-1 text-neutral-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remover característica"
                        >
                          ✕
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── GERADOR DE PROMPT & RETRATO COM IA ── */}
      <div className="bg-studio-900/60 border border-studio-border rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-studio-border pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-forge-pink" />
            <h3 className="font-display font-bold text-base text-neutral-100">
              Gerador de Prompt &amp; Retrato IA
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={artStyle}
              onChange={(e) => setArtStyle(e.target.value)}
              className="bg-studio-850 border border-studio-border rounded-xl px-3 py-1.5 text-xs text-neutral-200 cursor-pointer"
            >
              <option value="semi-realista">Semi-Realista / RPG Art</option>
              <option value="anime">Anime / Mangá</option>
              <option value="fotorrealista">Fotorrealista / Estúdio</option>
              <option value="pixel-art">Pixel Art Retrô</option>
              <option value="aquarela">Aquarela de Fantasia</option>
            </select>

            <button
              onClick={() => setShowApiModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-studio-850 border border-studio-border text-neutral-300 hover:text-white transition-all"
              title="Configurar Chave API"
            >
              <Key className="w-3.5 h-3.5 text-forge-gold" />
              {apiKey ? 'Chave Configurada' : 'Inserir Chave'}
            </button>
          </div>
        </div>

        <textarea
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          rows={4}
          className="w-full bg-studio-850 border border-studio-border rounded-2xl p-4 font-mono text-xs text-neutral-200 focus:outline-none focus:border-forge-violet transition-colors resize-none leading-relaxed"
          placeholder="O prompt em inglês para Stable Diffusion, Midjourney, DALL-E e Imagen 3 será gerado automaticamente aqui..."
        />

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            onClick={() => {
              navigator.clipboard.writeText(aiPrompt);
              showToast('📋 Prompt em inglês copiado!');
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-studio-850 border border-studio-border text-neutral-300 hover:text-white transition-all"
          >
            <Copy className="w-4 h-4" /> Copiar Prompt
          </button>

          <button
            onClick={handleGenerateAIImage}
            disabled={isGeneratingImage}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-forge-violet via-forge-pink to-forge-gold text-white shadow-[0_0_20px_rgba(160,120,255,0.4)] hover:scale-105 transition-all disabled:opacity-50"
          >
            <Wand2 className="w-4 h-4" />
            {isGeneratingImage ? 'Gerando Imagem...' : `Desenhar com ${apiProvider === 'gemini' ? 'Google Imagen 3' : 'DALL-E 3'}`}
          </button>
        </div>
      </div>

      {/* ── BARRA DE AÇÕES DO PERFIL (SALVAR, COPIAR, BAIXAR) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-studio-900/40 border border-studio-border rounded-2xl backdrop-blur-md">
        <button
          onClick={onClearAll}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 border border-red-500/30 transition-all"
        >
          <Trash2 className="w-4 h-4" /> Limpar Atributos
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyProfileText}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-studio-850 border border-studio-border text-neutral-200 hover:text-white transition-all"
          >
            <Copy className="w-4 h-4 text-forge-violet" /> Copiar Ficha em Texto
          </button>

          <button
            onClick={handleDownloadTxt}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-studio-850 border border-studio-border text-neutral-200 hover:text-white transition-all"
          >
            <Download className="w-4 h-4 text-forge-teal" /> Baixar TXT
          </button>

          <button
            onClick={handleSaveToDatabase}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-forge-teal/20 border border-forge-teal text-forge-teal shadow-[0_0_15px_rgba(63,242,200,0.3)] hover:scale-105 transition-all"
          >
            <Save className="w-4 h-4" /> Salvar Personagem no Banco
          </button>
        </div>
      </div>

      {/* ── MODAL DE CONFIGURAÇÃO DE CHAVE DE IA ── */}
      {showApiModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-studio-900 border border-studio-border rounded-3xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-neutral-100 flex items-center gap-2">
              <Key className="w-5 h-5 text-forge-gold" /> Configurar Chave API
            </h3>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Sua chave é armazenada estritamente no seu navegador (localStorage) e usada diretamente pelo seu client para gerar retratos com IA.
            </p>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Provedor:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setApiProvider('gemini')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    apiProvider === 'gemini' 
                      ? 'bg-forge-violet/20 border-forge-violet text-forge-violet' 
                      : 'bg-studio-850 border-studio-border text-neutral-400'
                  }`}
                >
                  Google Imagen 3
                </button>

                <button
                  type="button"
                  onClick={() => setApiProvider('openai')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    apiProvider === 'openai' 
                      ? 'bg-forge-teal/20 border-forge-teal text-forge-teal' 
                      : 'bg-studio-850 border-studio-border text-neutral-400'
                  }`}
                >
                  OpenAI DALL-E 3
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {apiProvider === 'gemini' ? 'Chave do Google AI Studio (Gemini):' : 'Chave Secreta da OpenAI:'}
              </label>
              <input
                type="password"
                defaultValue={apiKey}
                id="input-api-key"
                placeholder={apiProvider === 'gemini' ? 'AIzaSy...' : 'sk-proj-...'}
                className="w-full bg-studio-850 border border-studio-border rounded-xl p-3 text-xs text-neutral-100 focus:outline-none focus:border-forge-violet font-mono"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowApiModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById('input-api-key') as HTMLInputElement;
                  if (input) handleSaveApiKey(input.value.trim(), apiProvider);
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-forge-violet text-white shadow-lg hover:scale-105 transition-all"
              >
                Salvar Chave
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL LIGHTBOX DE REFERÊNCIA VISUAL (CABELO / PEÇAS) ── */}
      {lightboxMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxMedia(null)}
        >
          <div
            className="bg-studio-900 border border-studio-border rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-studio-border">
              <div>
                {lightboxMedia.badge && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-forge-teal block">
                    {lightboxMedia.badge}
                  </span>
                )}
                <h4 className="font-display font-bold text-sm text-neutral-100">
                  {lightboxMedia.label}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxMedia(null)}
                className="p-2 rounded-xl bg-studio-850 text-neutral-400 hover:text-white transition-colors"
                aria-label="Fechar imagem"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className={`p-4 flex items-center justify-center max-h-[75vh] ${
                lightboxMedia.surface === 'light' ? 'bg-neutral-50' : 'bg-studio-950'
              }`}
            >
              <img
                src={getAssetUrl(lightboxMedia.image)}
                alt={lightboxMedia.label}
                className={`max-h-[68vh] w-auto object-contain rounded-xl ${
                  lightboxMedia.surface === 'light' ? 'mix-blend-multiply' : ''
                }`}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}