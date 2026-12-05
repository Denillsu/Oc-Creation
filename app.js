/* ╔══════════════════════════════════════════════════════════╗
   ║  OC Forge — Application Logic v3 (Full Features)        ║
   ╚══════════════════════════════════════════════════════════╝ */

'use strict';

// ─── Category Groups ──────────────────────────────────────
const CATEGORY_GROUPS = [
  { id: 'aparencia',    name: 'Aparência',        icon: '🪞', color: '#ff6eb4' },
  { id: 'personalidade',name: 'Personalidade',     icon: '🧠', color: '#a078ff' },
  { id: 'estilo',       name: 'Estilo',            icon: '👗', color: '#3ff2c8' },
  { id: 'origem',       name: 'Origem & História', icon: '📖', color: '#ffd700' },
  { id: 'poderes',      name: 'Poderes',           icon: '⚡', color: '#5b9dff' },
  { id: 'biologia',     name: 'Morfologia & Biologia', icon: '🧬', color: '#00e5ff' },
  { id: 'extras',       name: 'Extras',            icon: '🎲', color: '#ff9f43' },
  { id: 'intimidade',   name: 'Intimidade & Romance', icon: '💋', color: '#ff5e7e' },
  { id: 'furry',        name: 'Furry / Antro',     icon: '🐾', color: '#ff8a5c', hiddenFromRoulette: true },
];

// ─── Default Categories (Expanded with Body Types, Gender, Sexuality, Nationality, Chinese Zodiac) ───
const DEFAULT_CATEGORIES = [
  // ── APARÊNCIA ──
  {
    id: 'hair-color', groupId: 'aparencia', name: 'Cor do Cabelo', icon: '💇',
    items: [
      { text: 'Preto',     color: '#1a1a2e' }, { text: 'Loiro',     color: '#f5d67b' },
      { text: 'Ruivo',     color: '#c0392b' }, { text: 'Castanho',  color: '#7d4f3a' },
      { text: 'Branco',    color: '#e0e0e0' }, { text: 'Cinza',     color: '#9e9e9e' },
      { text: 'Roxo',      color: '#9c27b0' }, { text: 'Azul',      color: '#1565c0' },
      { text: 'Rosa',      color: '#e91e8c' }, { text: 'Verde',     color: '#2e7d32' },
      { text: 'Laranja',   color: '#e65100' }, { text: 'Platinado', color: '#bdbdbd' },
    ],
  },
  {
    id: 'hair-type', groupId: 'aparencia', name: 'Textura do Cabelo', icon: '🌊',
    items: [
      { text: 'Liso',      color: '#f5d67b' }, { text: 'Ondulado',  color: '#ff9800' },
      { text: 'Cacheado',  color: '#ff5722' }, { text: 'Crespo',    color: '#795548' },
      { text: 'Trançado',  color: '#9c27b0' }, { text: 'Com Dreads', color: '#5d4037' },
      { text: 'Com Ondas (Waves)', color: '#00bcd4' },
    ],
  },
  {
    id: 'hair-length', groupId: 'aparencia', name: 'Comprimento do Cabelo', icon: '📏',
    items: [
      { text: 'Careca (Rendido)', color: '#212121' },
      { text: 'Muito Curto',     color: '#9e9e9e' },
      { text: 'Curto',           color: '#607d8b' },
      { text: 'Médio',           color: '#3f51b5' },
      { text: 'Longo',           color: '#ab47bc' },
      { text: 'Muito Longo',     color: '#ff6eb4' },
    ],
  },
  {
    id: 'hair-style', groupId: 'aparencia', name: 'Corte / Penteado', icon: '💇',
    items: [
      { text: 'Pixie Moderno',        color: '#ff6eb4' },
      { text: 'Fade / Degradê',       color: '#607d8b' },
      { text: 'Bob Chanel',           color: '#ffccbc' },
      { text: 'Mullet Moderno',      color: '#ffa726' },
      { text: 'Solto e Ondulado',     color: '#ffd700' },
      { text: 'Rabo de Cavalo Alto',  color: '#1565c0' },
      { text: 'Space Buns',           color: '#ab47bc' }
    ],
  },
  {
    id: 'face-type', groupId: 'aparencia', name: 'Tipo de Rosto', icon: '👤',
    items: [
      { text: 'Rosto Oval',      color: '#80cbc4' },
      { text: 'Rosto Redondo',   color: '#4db6ac' },
      { text: 'Rosto Quadrado',  color: '#26a69a' },
      { text: 'Rosto Coração',   color: '#00897b' },
      { text: 'Rosto Diamante',  color: '#00695c' },
      { text: 'Rosto Triangular',color: '#004d40' },
    ],
  },
  {
    id: 'facial-hair', groupId: 'aparencia', name: 'Pelos Faciais', icon: '🧔',
    items: [
      { text: 'Limpo (Sem Barba)', color: '#eceff1' },
      { text: 'Por Fazer (Stubble)', color: '#b0bec5' },
      { text: 'Barba Rala', color: '#78909c' },
      { text: 'Barba Cheia', color: '#546e7a' },
      { text: 'Barba Lenhador', color: '#37474f' },
      { text: 'Barba Espartana', color: '#263238' },
      { text: 'Bigode Fino', color: '#ffb74d' },
      { text: 'Bigode Clássico', color: '#ff9800' },
      { text: 'Bigode Morsa', color: '#f57c00' },
      { text: 'Bigode Handlebar', color: '#e65100' },
      { text: 'Cavanhaque Simples', color: '#a1887f' },
      { text: 'Cavanhaque c/ Bigode', color: '#8d6e63' },
      { text: 'Estilo Van Dyke', color: '#6d4c41' },
      { text: 'Costeletas', color: '#5d4037' },
      { text: 'Costeletas Conectadas', color: '#4e342e' },
      { text: 'Barba Âncora', color: '#3e2723' },
      { text: 'Soul Patch (Mosca)', color: '#cfd8dc' },
      { text: 'Barba Balbo', color: '#bcaaa4' },
      { text: 'Barba Garibaldi', color: '#8c9eff' },
      { text: 'Barba Verdi', color: '#536dfe' },
      { text: 'Barba Bandholz', color: '#3d5afe' },
      { text: 'Barba Trançada', color: '#ff8a65' },
      { text: 'Bigode de Vilão', color: '#d84315' },
      { text: 'Penugem', color: '#fff59d' },
    ],
  },
  {
    id: 'eye-color', groupId: 'aparencia', name: 'Cor dos Olhos', icon: '👁️',
    items: [
      { text: 'Castanho',   color: '#6d4c41' }, { text: 'Verde',      color: '#388e3c' },
      { text: 'Azul',       color: '#1976d2' }, { text: 'Preto',      color: '#212121' },
      { text: 'Cinza',      color: '#78909c' }, { text: 'Âmbar',      color: '#ff8f00' },
      { text: 'Violeta',    color: '#7b1fa2' }, { text: 'Vermelho',   color: '#c62828' },
      { text: 'Dourado',    color: '#f9a825' }, { text: 'Heterocromia',color:'#00acc1' },
      { text: 'Sem Íris',   color: '#eceff1' }, { text: 'Rosa',       color: '#f48fb1' },
    ],
  },
  {
    id: 'skin-tone', groupId: 'aparencia', name: 'Tom de Pele', icon: '✋',
    items: [
      { text: 'Muito Claro',color: '#fce4ec' }, { text: 'Claro',      color: '#ffccbc' },
      { text: 'Médio Claro',color: '#ffab91' }, { text: 'Médio',      color: '#e08060' },
      { text: 'Moreno',     color: '#a0522d' }, { text: 'Escuro',     color: '#6d4c41' },
      { text: 'Muito Escuro',color:'#3e2723' }, { text: 'Acinzentado',color: '#90a4ae' },
      { text: 'Azulado',    color: '#5c6bc0' }, { text: 'Esverdeado', color: '#66bb6a' },
      { text: 'Dourado',    color: '#ffd54f' }, { text: 'Perolado',   color: '#ede7f6' },
    ],
  },
  {
    id: 'height', groupId: 'aparencia', name: 'Estatura', icon: '📏',
    items: [
      { text: 'Muito Baixo',color: '#80cbc4' }, { text: 'Baixo',  color: '#4db6ac' },
      { text: 'Médio',      color: '#26a69a' }, { text: 'Alto',   color: '#00897b' },
      { text: 'Muito Alto', color: '#00695c' }, { text: 'Enorme', color: '#004d40' },
    ],
  },
  {
    id: 'body-type', groupId: 'aparencia', name: 'Tipo Físico', icon: '💪',
    items: [
      { text: 'Magro (Skinny)', color: '#b3e5fc' }, { text: 'Tonificado (Toned)', color: '#81d4fa' },
      { text: 'Em Forma (Fit)', color: '#4fc3f7' }, { text: 'Atlético (Athletic)', color: '#0288d1' },
      { text: 'Musculoso (Built)', color: '#01579b' }, { text: 'Forte e Gordo (Strong Fat)', color: '#795548' },
      { text: 'Gordinho (Chubby)', color: '#8d6e63' }, { text: 'Curvilíneo', color: '#e91e63' },
      { text: 'Andrógino', color: '#ab47bc' }, { text: 'Frágil', color: '#ce93d8' },
      { text: 'Ectomorfo', color: '#4dd0e1' }, { text: 'Mesomorfo', color: '#f57c00' },
      { text: 'Endomorfo', color: '#8d6e63' }, { text: 'Monstruoso', color: '#37474f' },
    ],
  },
  {
    id: 'body-fat', groupId: 'aparencia', name: 'Percentual de Gordura', icon: '🥩',
    items: [
      { text: '3 - 4% (Competição)', color: '#d32f2f' },
      { text: '6 - 7% (Muito Definido)', color: '#f57c00' },
      { text: '10 - 12% (Atlético)', color: '#fbc02d' },
      { text: '15% (Em Forma)', color: '#66bb6a' },
      { text: '20% (Normal/Macio)', color: '#4fc3f7' },
      { text: '25% (Sobrepeso)', color: '#0288d1' },
      { text: '30% (Gordo)', color: '#8d6e63' },
      { text: '35% (Obeso)', color: '#5d4037' },
      { text: '40% (Muito Obeso)', color: '#3e2723' },
    ]
  },
  {
    id: 'special-mark', groupId: 'aparencia', name: 'Marca Especial', icon: '⭐',
    items: [
      { text: 'Cicatriz no Rosto', color: '#ef9a9a' }, { text: 'Tatuagem Mágica', color: '#9c27b0' },
      { text: 'Olhos Diferentes',  color: '#00acc1' }, { text: 'Marca de Nascença',color: '#ff7043' },
      { text: 'Símbolo Rúnico',    color: '#5c6bc0' }, { text: 'Escamas',          color: '#26a69a' },
      { text: 'Chifres Pequenos',  color: '#795548' }, { text: 'Orelhas Pontudas', color: '#8bc34a' },
      { text: 'Cauda',             color: '#ff7043' }, { text: 'Asas Pequenas',    color: '#b39ddb' },
      { text: 'Sem Marca',         color: '#9e9e9e' }, { text: 'Brilho Natural',   color: '#fff176' },
    ],
  },

  // ── PERSONALIDADE ──
  {
    id: 'personality-trait', groupId: 'personalidade', name: 'Traço Principal', icon: '🧠',
    items: [
      { text: 'Corajoso',    color: '#e53935' }, { text: 'Misterioso',  color: '#5e35b1' },
      { text: 'Gentil',      color: '#81c784' }, { text: 'Sarcástico',  color: '#ffa726' },
      { text: 'Calmo',       color: '#29b6f6' }, { text: 'Impulsivo',   color: '#ef5350' },
      { text: 'Leal',        color: '#1e88e5' }, { text: 'Introvertido',color: '#7e57c2' },
      { text: 'Carismático', color: '#ff7043' }, { text: 'Melancólico', color: '#546e7a' },
      { text: 'Divertido',   color: '#ffee58' }, { text: 'Protetor',    color: '#43a047' },
      { text: 'Ambicioso',   color: '#e040fb' }, { text: 'Curioso',     color: '#00acc1' },
    ],
  },
  {
    id: 'archetype', groupId: 'personalidade', name: 'Arquétipo', icon: '🃏',
    items: [
      { text: 'O Herói',    color: '#fdd835' }, { text: 'O Vilão',     color: '#b71c1c' },
      { text: 'O Mentor',   color: '#1565c0' }, { text: 'O Trickster', color: '#e65100' },
      { text: 'O Rebelde',  color: '#c62828' }, { text: 'O Guardião',  color: '#2e7d32' },
      { text: 'O Amante',   color: '#e91e63' }, { text: 'O Sábio',     color: '#7e57c2' },
      { text: 'O Inocente', color: '#f8bbd0' }, { text: 'O Explorador',color: '#ff8f00' },
      { text: 'O Criador',  color: '#00897b' }, { text: 'O Cuidador',  color: '#4caf50' },
    ],
  },
  {
    id: 'flaw', groupId: 'personalidade', name: 'Defeito', icon: '💔',
    items: [
      { text: 'Orgulhoso',   color: '#f4511e' }, { text: 'Ingênuo',    color: '#aeea00' },
      { text: 'Desconfiado', color: '#546e7a' }, { text: 'Rancoroso',  color: '#880e4f' },
      { text: 'Preguiçoso',  color: '#b0bec5' }, { text: 'Teimoso',    color: '#bf360c' },
      { text: 'Ciumento',    color: '#558b2f' }, { text: 'Inseguro',   color: '#7986cb' },
      { text: 'Impaciente',  color: '#ff7043' }, { text: 'Egoísta',    color: '#e040fb' },
      { text: 'Covarde',     color: '#78909c' }, { text: 'Mentiroso',  color: '#d32f2f' },
    ],
  },
  {
    id: 'virtue', groupId: 'personalidade', name: 'Virtude', icon: '✨',
    items: [
      { text: 'Honestidade', color: '#42a5f5' }, { text: 'Compaixão',   color: '#ec407a' },
      { text: 'Determinação',color: '#ff7043' }, { text: 'Criatividade',color: '#ab47bc' },
      { text: 'Coragem',     color: '#ef5350' }, { text: 'Justiça',     color: '#fdd835' },
      { text: 'Empatia',     color: '#66bb6a' }, { text: 'Lealdade',    color: '#1e88e5' },
      { text: 'Humildade',   color: '#a5d6a7' }, { text: 'Sabedoria',   color: '#7e57c2' },
      { text: 'Resiliência', color: '#ff8f00' }, { text: 'Paciência',   color: '#4dd0e1' },
    ],
  },
  {
    id: 'fear', groupId: 'personalidade', name: 'Maior Medo', icon: '😨',
    items: [
      { text: 'Abandono',       color: '#5c6bc0' }, { text: 'Fracasso',       color: '#e53935' },
      { text: 'Escuridão',      color: '#212121' }, { text: 'Solidão',        color: '#455a64' },
      { text: 'Traição',        color: '#880e4f' }, { text: 'Morte',          color: '#37474f' },
      { text: 'Perder Controle',color: '#b71c1c' }, { text: 'Ser Esquecido',  color: '#7986cb' },
      { text: 'Magia',          color: '#7b1fa2' }, { text: 'Monstros',       color: '#33691e' },
      { text: 'Perder Amigos',  color: '#e91e63' }, { text: 'Nenhum Medo',    color: '#ffd700' },
    ],
  },
  {
    id: 'motivation', groupId: 'personalidade', name: 'Motivação', icon: '🎯',
    items: [
      { text: 'Vingança',    color: '#b71c1c' }, { text: 'Redenção',   color: '#9c27b0' },
      { text: 'Poder',       color: '#e53935' }, { text: 'Amor',       color: '#e91e63' },
      { text: 'Conhecimento',color: '#1565c0' }, { text: 'Sobrevivência',color:'#33691e'},
      { text: 'Proteção',    color: '#2e7d32' }, { text: 'Liberdade',  color: '#ff8f00' },
      { text: 'Fama',        color: '#fdd835' }, { text: 'Descoberta', color: '#00838f' },
      { text: 'Riqueza',     color: '#f9a825' }, { text: 'Paz',        color: '#80cbc4' },
    ],
  },

  // ── ESTILO ──
  {
    id: 'clothing-style', groupId: 'estilo', name: 'Estilo de Roupa', icon: '👗',
    items: [
      { text: 'Casual',         color: '#90a4ae' }, { text: 'Elegante',      color: '#7e57c2' },
      { text: 'Dark/Gótico',    color: '#212121' }, { text: 'Boho',          color: '#bcaaa4' },
      { text: 'Streetwear',     color: '#607d8b' }, { text: 'Medieval',      color: '#795548' },
      { text: 'Fantasia',       color: '#9c27b0' }, { text: 'Minimalista',   color: '#bdbdbd' },
      { text: 'Colorido',       color: '#ff4081' }, { text: 'Futurista',     color: '#00bcd4' },
      { text: 'Academia Mágica',color: '#3f51b5' }, { text: 'Militar',       color: '#558b2f' },
    ],
  },
  {
    id: 'aesthetic', groupId: 'estilo', name: 'Estética / Subcultura', icon: '✨',
    items: [
      { text: 'Punk', color: '#e53935' },
      { text: 'Cyberpunk', color: '#00e5ff' },
      { text: 'Goth', color: '#212121' },
      { text: 'Emo', color: '#4a148c' },
      { text: 'Scene', color: '#ff007f' },
      { text: 'Grunge', color: '#4e342e' },
      { text: 'Metalhead', color: '#37474f' },
      { text: 'Raver', color: '#76ff03' },
      { text: 'Hip Hop', color: '#ff9100' },
      { text: 'Skater', color: '#0288d1' },
      { text: 'Surfista', color: '#26c6da' },
      { text: 'Otaku', color: '#f48fb1' },
      { text: 'Geek', color: '#1565c0' },
      { text: 'Lolita Fashion', color: '#ec407a' },
      { text: 'Visual Kei', color: '#8e24aa' },
      { text: 'Gyaru', color: '#ff80ab' },
      { text: 'Boho', color: '#a1887f' },
      { text: 'Hippie', color: '#d4e157' },
      { text: 'Minimalista', color: '#cfd8dc' },
      { text: 'Dark Academia', color: '#3e2723' },
      { text: 'Light Academia', color: '#d7ccc8' },
      { text: 'Techwear', color: '#1a1a24' },
      { text: 'Steampunk', color: '#b5a642' },
      { text: 'Dieselpunk', color: '#5d4037' },
      { text: 'Atompunk', color: '#00838f' },
      { text: 'Vaporwave', color: '#f48fb1' },
      { text: 'Y2K', color: '#80deea' },
      { text: 'Clean Girl', color: '#f5f5f5' },
      { text: 'Old Money', color: '#0d47a1' },
      { text: 'Coquette', color: '#f8bbd0' },
      { text: 'Balletcore', color: '#ede7f6' },
      { text: 'Cottagecore', color: '#81c784' },
      { text: 'Fairycore', color: '#a5d6a7' },
      { text: 'Goblincore', color: '#556b2f' },
      { text: 'Dreamcore', color: '#e0f2f1' },
      { text: 'Weirdcore', color: '#7e57c2' },
      { text: 'Clowncore', color: '#ffeb3b' },
      { text: 'Kidcore', color: '#ff1744' },
      { text: 'Kawaii', color: '#ff80ab' },
      { text: 'Kemono', color: '#ffb74d' },
      { text: 'Furry', color: '#ff8a65' },
      { text: 'Monster Lover', color: '#455a64' },
      { text: 'Biker', color: '#212121' },
      { text: 'Cowboy Urbano', color: '#8d6e63' },
      { text: 'Militarcore', color: '#33691e' },
      { text: 'Clubber', color: '#ff007f' },
      { text: 'E-Girl', color: '#d500f9' },
      { text: 'E-Boy', color: '#212121' },
      { text: 'Streamer Culture', color: '#6441a5' },
      { text: 'Cosplayer', color: '#00e676' },
      { text: 'Tradicionalista', color: '#efebe9' },
      { text: 'Ocultista', color: '#311b92' },
      { text: 'Cultista Cósmico', color: '#006064' }
    ]
  },
  {
    id: 'color-palette', groupId: 'estilo', name: 'Estilo da Paleta', icon: '🎨',
    items: [
      { text: 'Tons Escuros',  color: '#37474f' }, { text: 'Tons Claros',  color: '#e0f7fa' },
      { text: 'Monocromático', color: '#9e9e9e' }, { text: 'Tons Quentes', color: '#ff7043' },
      { text: 'Tons Frios',    color: '#42a5f5' }, { text: 'Colorido',     color: '#e040fb' },
      { text: 'Preto e Branco',color: '#455a64' }, { text: 'Dourado',      color: '#ffd700' },
      { text: 'Terrosos',      color: '#8d6e63' }, { text: 'Pastel',       color: '#f8bbd0' },
      { text: 'Neon',          color: '#76ff03' }, { text: 'Tons Florais', color: '#f06292' },
    ],
  },
  {
    id: 'accessory', groupId: 'estilo', name: 'Acessório Marcante', icon: '💍',
    items: [
      { text: 'Colar Mágico',  color: '#9c27b0' }, { text: 'Anel Antigo',  color: '#ffd700' },
      { text: 'Chapéu',        color: '#795548' }, { text: 'Capa/Manto',   color: '#37474f' },
      { text: 'Luvas',         color: '#546e7a' }, { text: 'Óculos',       color: '#42a5f5' },
      { text: 'Brincos',       color: '#e91e63' }, { text: 'Livro Sempre', color: '#5d4037' },
      { text: 'Relógio Antigo',color: '#ff8f00' }, { text: 'Pulseiras',    color: '#ff7043' },
      { text: 'Tiara',         color: '#f9a825' }, { text: 'Nenhum',       color: '#9e9e9e' },
    ],
  },
  {
    id: 'weapon', groupId: 'estilo', name: 'Arma / Item de Batalha', icon: '⚔️',
    items: [
      { text: 'Espada',         color: '#90a4ae' }, { text: 'Arco e Flecha',color: '#8d6e63' },
      { text: 'Cajado Mágico',  color: '#9c27b0' }, { text: 'Adagas',       color: '#546e7a' },
      { text: 'Escudo',         color: '#1565c0' }, { text: 'Lança',        color: '#ff7043' },
      { text: 'Foice',          color: '#37474f' }, { text: 'Correntes',    color: '#455a64' },
      { text: 'Pistolas Mágicas',color:'#00acc1' }, { text: 'Magia Pura',   color: '#ab47bc' },
      { text: 'Sem Arma',       color: '#9e9e9e' }, { text: 'Martelo',      color: '#d84315' },
    ],
  },

  // ── ORIGEM & HISTÓRIA (Expanded with Gender, Sexuality, Nationality) ──
  {
    id: 'gender', groupId: 'origem', name: 'Gênero', icon: '⚧️',
    items: [
      { text: 'Masculino',  color: '#5b9dff' }, { text: 'Feminino',  color: '#ff6eb4' },
      { text: 'Não-Binário',color: '#a078ff' }, { text: 'Gênero Fluido',color: '#ff9f43' },
      { text: 'Agênero',    color: '#9e9e9e' }, { text: 'Andrógino',  color: '#3ff2c8' },
      { text: 'Transgênero',color: '#80deea' }, { text: 'Demigênero', color: '#ffb74d' },
    ]
  },
  {
    id: 'sexuality', groupId: 'origem', name: 'Sexualidade', icon: '❤️',
    items: [
      { text: 'Heterossexual', color: '#b3e5fc' }, { text: 'Homossexual',  color: '#ff8fb1' },
      { text: 'Bissexual',     color: '#ab47bc' }, { text: 'Pansexual',     color: '#ffb74d' },
      { text: 'Assexual',      color: '#78909c' }, { text: 'Demissexual',   color: '#a5d6a7' },
      { text: 'Arromântico',   color: '#81c784' }, { text: 'Polissexual',   color: '#ec407a' },
    ]
  },
  {
    id: 'nationality', groupId: 'origem', name: 'Nacionalidade', icon: '🌍',
    items: [
      { text: 'Brasileira',    color: '#2e7d32' }, { text: 'Japonesa',     color: '#c62828' },
      { text: 'Francesa',      color: '#1565c0' }, { text: 'Britânica',    color: '#0288d1' },
      { text: 'Italiana',      color: '#e65100' }, { text: 'Élfica (Fantasy)', color: '#3ff2c8' },
      { text: 'Anã (Fantasy)',  color: '#8d6e63' }, { text: 'Celestial (Fantasy)',color:'#ffd700'},
      { text: 'Subaquática (Fantasy)',color:'#00796b'}, { text: 'Dracônica (Fantasy)',color:'#b71c1c'},
      { text: 'Estadunidense', color: '#29b6f6' }, { text: 'Coreana',      color: '#e91e63' },
    ]
  },
  {
    id: 'origin', groupId: 'origem', name: 'Origem', icon: '🗺️',
    items: [
      { text: 'Cidade Grande',  color: '#607d8b' }, { text: 'Vilarejo Mágico',color:'#7b1fa2'},
      { text: 'Floresta Antiga',color: '#2e7d32' }, { text: 'Reino Submerso', color: '#0277bd' },
      { text: 'Ruínas Malditas',color: '#4e342e' }, { text: 'Céu / Nuvens',  color: '#b3e5fc' },
      { text: 'Submundo',       color: '#212121' }, { text: 'Ilha Isolada',   color: '#00796b' },
      { text: 'Deserto',        color: '#f57f17' }, { text: 'Montanhas',      color: '#546e7a' },
      { text: 'Outro Mundo',    color: '#4a148c' }, { text: 'Navio Pirata',   color: '#37474f' },
    ],
  },
  {
    id: 'social-class', groupId: 'origem', name: 'Classe Social', icon: '👑',
    items: [
      { text: 'Realeza',        color: '#fdd835' }, { text: 'Nobre',         color: '#ffa000' },
      { text: 'Classe Média',   color: '#66bb6a' }, { text: 'Plebeu',        color: '#a5d6a7' },
      { text: 'Pobre',          color: '#8d6e63' }, { text: 'Escravo Liberto',color:'#d7ccc8' },
      { text: 'Clérigo',        color: '#e0e0e0' }, { text: 'Mercenário',    color: '#546e7a' },
      { text: 'Nômade',         color: '#ff8f00' }, { text: 'Foragido',      color: '#b71c1c' },
    ],
  },
  {
    id: 'family', groupId: 'origem', name: 'Família', icon: '👨‍👩‍👧',
    items: [
      { text: 'Família Unida',    color: '#66bb6a' }, { text: 'Disfuncional',  color: '#ef5350' },
      { text: 'Órfão',            color: '#78909c' }, { text: 'Filho Único',   color: '#42a5f5' },
      { text: 'Família Numerosa', color: '#ff8f00' }, { text: 'Adotado',       color: '#ab47bc' },
      { text: 'Família Secreta',  color: '#5e35b1' }, { text: 'Família Lendária',color:'#fdd835'},
      { text: 'Filho de Vilão',   color: '#b71c1c' }, { text: 'Família Falida',color: '#8d6e63' },
    ],
  },
  {
    id: 'secret', groupId: 'origem', name: 'Segredo', icon: '🤫',
    items: [
      { text: 'Assassino no Passado',color:'#b71c1c'}, { text: 'Poderes Ocultos', color: '#7b1fa2' },
      { text: 'Identidade Falsa',    color:'#546e7a'}, { text: 'Amor Proibido',   color: '#e91e63' },
      { text: 'Traidor Arrependido', color:'#ff7043'}, { text: 'Filho de Vilão',  color: '#880e4f' },
      { text: 'Maldito',             color:'#4e342e'}, { text: 'Imortal Secreto', color: '#00838f' },
      { text: 'Espião',              color:'#37474f'}, { text: 'Sem Segredo',      color: '#9e9e9e' },
    ],
  },
  {
    id: 'occupation-area', groupId: 'origem', name: 'Área de Atuação', icon: '💼',
    items: [
      { text: 'Artística',       color: '#ff6eb4' },
      { text: 'Empresarial',     color: '#ffd700' },
      { text: 'Segurança',       color: '#5b9dff' },
      { text: 'Natureza',        color: '#2e7d32' },
      { text: 'Esportes',        color: '#ff9f43' },
      { text: 'Saúde',           color: '#3ff2c8' },
      { text: 'Magia',           color: '#a078ff' },
    ]
  },
  {
    id: 'occupation-career', groupId: 'origem', name: 'Ocupação / Carreira', icon: '🛠️',
    items: [
      { text: 'Bardo / Músico Errante',      color: '#ff6eb4' },
      { text: 'Mercador de Especiarias Raras',color: '#ffd700' },
      { text: 'Caçador de Monstros Licenciado', color: '#5b9dff' },
      { text: 'Herborista Florestal',    color: '#2e7d32' },
      { text: 'Gladiador de Arena',  color: '#ff9f43' },
      { text: 'Médico de Peste / Alquimista',     color: '#3ff2c8' },
      { text: 'Arquimago de Alta Torre', color: '#a078ff' }
    ]
  },

  // ── PODERES & HABILIDADES ──
  {
    id: 'power', groupId: 'poderes', name: 'Poder Principal', icon: '✨',
    items: [
      { text: 'Piromancia',    color: '#e53935' }, { text: 'Hidrocinese',  color: '#1565c0' },
      { text: 'Aerocinese',    color: '#b3e5fc' }, { text: 'Geomancia',    color: '#5d4037' },
      { text: 'Telepatia',     color: '#7b1fa2' }, { text: 'Telecinese',   color: '#9c27b0' },
      { text: 'Cura',          color: '#43a047' }, { text: 'Invisibilidade',color:'#9e9e9e' },
      { text: 'Eletromancia',  color: '#f9a825' }, { text: 'Necromancia',  color: '#37474f' },
      { text: 'Ilusionismo',   color: '#ab47bc' }, { text: 'Super-Força',  color: '#d84315' },
    ],
  },
  {
    id: 'element', groupId: 'poderes', name: 'Elemento', icon: '🌊',
    items: [
      { text: 'Fogo',    color: '#e53935' }, { text: 'Água',    color: '#1976d2' },
      { text: 'Terra',   color: '#5d4037' }, { text: 'Ar',      color: '#b3e5fc' },
      { text: 'Raio',    color: '#f9a825' }, { text: 'Trevas',  color: '#212121' },
      { text: 'Luz',     color: '#fffde7' }, { text: 'Gelo',    color: '#80deea' },
      { text: 'Natureza',color: '#2e7d32' }, { text: 'Tempo',   color: '#7b1fa2' },
      { text: 'Espaço',  color: '#1a237e' }, { text: 'Vazio',   color: '#37474f' },
    ],
  },
  {
    id: 'weakness', groupId: 'poderes', name: 'Fraqueza', icon: '⚠️',
    items: [
      { text: 'Água Benta',       color: '#42a5f5' }, { text: 'Prata',            color: '#bdbdbd' },
      { text: 'Luz Solar',        color: '#ffd54f' }, { text: 'Controle Emocional',color:'#ef5350'},
      { text: 'Confiança Excess.',color: '#ff8f00' }, { text: 'Amor',             color: '#e91e63' },
      { text: 'Magia Antiga',     color: '#9c27b0' }, { text: 'Sal',              color: '#e0e0e0' },
      { text: 'Sons Agudos',      color: '#80cbc4' }, { text: 'Impulsividade',    color: '#b71c1c' },
      { text: 'Amigos em Perigo', color: '#43a047' }, { text: 'Sem Fraqueza',     color: '#9e9e9e' },
    ],
  },
  {
    id: 'magic-type', groupId: 'poderes', name: 'Tipo de Magia', icon: '🔮',
    items: [
      { text: 'Magia de Batalha',color: '#e53935' }, { text: 'Magia de Cura',   color: '#43a047' },
      { text: 'Magia Elemental', color: '#1976d2' }, { text: 'Necromancia',      color: '#37474f' },
      { text: 'Encantamentos',   color: '#7b1fa2' }, { text: 'Alquimia',         color: '#f9a825' },
      { text: 'Magia de Ilusão', color: '#ab47bc' }, { text: 'Magia Proibida',   color: '#880e4f' },
      { text: 'Sem Magia',       color: '#9e9e9e' }, { text: 'Magia Instintiva', color: '#ff7043' },
      { text: 'Invocação',       color: '#5e35b1' }, { text: 'Magia Temporal',   color: '#00838f' },
    ],
  },

  // ── EXTRAS (Expanded with Chinese Zodiac) ──
  {
    id: 'zodiac', groupId: 'extras', name: 'Signo', icon: '⭐',
    items: [
      { text: '♈ Áries',    color: '#e53935' }, { text: '♉ Touro',      color: '#388e3c' },
      { text: '♊ Gêmeos',   color: '#fdd835' }, { text: '♋ Câncer',     color: '#29b6f6' },
      { text: '♌ Leão',     color: '#fb8c00' }, { text: '♍ Virgem',     color: '#7cb342' },
      { text: '♎ Libra',    color: '#f48fb1' }, { text: '♏ Escorpião',  color: '#8d1f1f' },
      { text: '♐ Sagitário',color: '#6a1fa6' }, { text: '♑ Capricórnio',color: '#546e7a' },
      { text: '♒ Aquário',  color: '#0288d1' }, { text: '♓ Peixes',     color: '#7e57c2' },
    ],
  },
  {
    id: 'chinese-zodiac', groupId: 'extras', name: 'Horóscopo Chinês', icon: '🐉',
    items: [
      { text: '🐀 Rato',     color: '#90a4ae' }, { text: '🐂 Boi',      color: '#8d6e63' },
      { text: '🐅 Tigre',    color: '#e65100' }, { text: '🐇 Coelho',   color: '#f8bbd0' },
      { text: '🐉 Dragão',   color: '#ffd700' }, { text: '🐍 Serpente', color: '#2e7d32' },
      { text: '🐎 Cavalo',   color: '#ff8f00' }, { text: '🐐 Cabra',     color: '#ede7f6' },
      { text: '🐒 Macaco',   color: '#ffab91' }, { text: '🐓 Galo',     color: '#fdd835' },
      { text: '🐕 Cão',      color: '#ff7043' }, { text: '🐖 Porco',    color: '#f48fb1' },
    ]
  },
  {
    id: 'spirit-animal', groupId: 'extras', name: 'Animal Espiritual', icon: '🦊',
    items: [
      { text: 'Lobo',     color: '#546e7a' }, { text: 'Corvo',    color: '#212121' },
      { text: 'Raposa',   color: '#e65100' }, { text: 'Dragão',   color: '#b71c1c' },
      { text: 'Gato',     color: '#8d6e63' }, { text: 'Águia',    color: '#f57f17' },
      { text: 'Serpente', color: '#2e7d32' }, { text: 'Urso',     color: '#5d4037' },
      { text: 'Cervo',    color: '#9e9e9e' }, { text: 'Fênix',    color: '#e53935' },
      { text: 'Leão',     color: '#ff8f00' }, { text: 'Borboleta',color: '#ab47bc' },
    ],
  },
  {
    id: 'special-item', groupId: 'extras', name: 'Objeto Especial', icon: '📦',
    items: [
      { text: 'Livro Antigo',   color: '#5d4037' }, { text: 'Mapa Desbotado',  color: '#8d6e63' },
      { text: 'Retrato Perdido',color: '#ff7043' }, { text: 'Arma Herdada',    color: '#546e7a' },
      { text: 'Amuleto Mágico', color: '#9c27b0' }, { text: 'Diário Secreto',  color: '#5e35b1' },
      { text: 'Instrumento',    color: '#ff8f00' }, { text: 'Joia Encantada',  color: '#fdd835' },
      { text: 'Espelho Quebrado',color:'#78909c' }, { text: 'Ervas Medicinais',color: '#43a047' },
      { text: 'Cristal Mágico', color: '#00acc1' }, { text: 'Carta Misteriosa',color: '#9e9e9e' },
    ],
  },
  {
    id: 'alignment', groupId: 'extras', name: 'Alinhamento', icon: '⚖️',
    items: [
      { text: 'Leal e Bom',    color: '#1565c0' }, { text: 'Neutro e Bom',  color: '#43a047' },
      { text: 'Caótico e Bom', color: '#66bb6a' }, { text: 'Leal e Neutro', color: '#42a5f5' },
      { text: 'Neutro Puro',   color: '#9e9e9e' }, { text: 'Caótico Neutro',color: '#ff8f00' },
      { text: 'Leal e Mau',    color: '#880e4f' }, { text: 'Neutro e Mau',  color: '#b71c1c' },
      { text: 'Caótico e Mau', color: '#d32f2f' },
    ],
  },
  {
    id: 'sports', groupId: 'extras', name: 'Esportes Olímpicos', icon: '🏅',
    items: [
      { text: 'Ski', color: '#b3e5fc' },
      { text: 'Patinação Artística', color: '#81d4fa' },
      { text: 'Hóquei', color: '#0288d1' },
      { text: 'Polo Aquático', color: '#01579b' },
      { text: 'Futebol', color: '#66bb6a' },
      { text: 'Luta Livre', color: '#e53935' },
      { text: 'Basquete', color: '#ff9800' },
      { text: 'Fisiculturismo', color: '#795548' },
      { text: 'Levantamento de Peso', color: '#5d4037' },
      { text: 'Ginástica', color: '#ec407a' },
      { text: 'Ciclismo', color: '#fbc02d' },
      { text: 'Corrida de Longa Distância', color: '#4caf50' },
      { text: 'Salto em Distância', color: '#8d6e63' },
      { text: 'Heptatlo', color: '#ab47bc' },
      { text: 'Trampolim', color: '#00bcd4' },
      { text: 'Salto em Altura', color: '#00acc1' },
      { text: 'Salto Triplo', color: '#00838f' },
      { text: 'Maratona', color: '#e65100' },
      { text: 'Decatlo', color: '#9c27b0' },
      { text: 'Corrida (100m)', color: '#ff5252' },
      { text: 'Lançamento de Disco', color: '#78909c' },
      { text: 'Lançamento de Martelo', color: '#546e7a' },
      { text: 'Lançamento de Dardo', color: '#90a4ae' },
      { text: 'Arremesso de Peso', color: '#607d8b' },
      { text: 'Boxe', color: '#d32f2f' },
      { text: 'Golfe', color: '#388e3c' },
      { text: 'Beisebol', color: '#1976d2' },
      { text: 'Handebol', color: '#0277bd' },
      { text: 'Natação', color: '#0288d1' },
      { text: 'Vôlei', color: '#f57c00' },
      { text: 'Tênis', color: '#afb42b' },
      { text: 'Judô', color: '#5e35b1' },
      { text: 'Esgrima', color: '#9e9e9e' },
      { text: 'Tiro com Arco', color: '#8d6e63' },
      { text: 'Canoagem', color: '#0097a7' },
      { text: 'Skate', color: '#ff4081' },
      { text: 'Surf', color: '#4dd0e1' }
    ]
  },
  // ── INTIMIDADE & ROMANCE ──
  {
    id: 'sexual-energy', groupId: 'intimidade', name: 'Energia Sexual', icon: '🔥',
    items: [
      { text: 'Sedução Intensa',   color: '#e53935' },
      { text: 'Romantismo Puro',   color: '#ff6eb4' },
      { text: 'Dominante Suave',   color: '#7b1fa2' },
      { text: 'Devoto e Submisso', color: '#5c6bc0' },
      { text: 'Provocador Ousado', color: '#ff7043' },
      { text: 'Magnético/Misterioso', color: '#37474f' },
      { text: 'Espontâneo/Divertido', color: '#ffd700' },
      { text: 'Discreto e Tímido', color: '#90a4ae' },
    ]
  },
  {
    id: 'bed-role', groupId: 'intimidade', name: 'Dinâmica na Cama', icon: '🎭',
    items: [
      { text: 'Ativo (Lidera)',         color: '#b71c1c' },
      { text: 'Passivo (Receptivo)',    color: '#3f51b5' },
      { text: 'Versátil / Flexível',    color: '#9c27b0' },
      { text: 'Protetor / Cuidador',    color: '#4caf50' },
      { text: 'Sedutor / Provocador',   color: '#ff5722' },
      { text: 'Experimental/Curioso',   color: '#ffd600' },
    ]
  },
  {
    id: 'intimate-style', groupId: 'intimidade', name: 'Estilo & Fetiches', icon: '🥀',
    items: [
      { text: 'Toques e Carícias lentas', color: '#f8bbd0' },
      { text: 'Conexão Emocional Profunda',color: '#e91e63' },
      { text: 'Vendas e Jogos de Mistério',color: '#212121' },
      { text: 'Mordidas Leves e Sussurros',color: '#d84315' },
      { text: 'Massagens e Óleos Aromáticos',color: '#26a69a' },
      { text: 'Roleplay e Fantasias',      color: '#ab47bc' },
      { text: 'Dominação Consensual Leve', color: '#4a148c' },
      { text: 'Amarras e Restrições leves', color: '#37474f' },
    ]
  },
  // ── ANATOMIA: PÊNIS ──
  {
    id: 'penis-length', groupId: 'intimidade', name: 'Comprimento do Pênis', icon: '📏',
    items: [
      { text: '11cm (Compacto)',      color: '#80deea' },
      { text: '13cm (Discreto)',      color: '#4dd0e1' },
      { text: '15cm (Proporcional)',   color: '#26c6da' },
      { text: '17cm (Marcante)',      color: '#00acc1' },
      { text: '19cm (Avantajado)',    color: '#00838f' },
      { text: '21cm (Imponente)',     color: '#ab47bc' },
      { text: '23cm (Impressionante)',color: '#8e24aa' },
      { text: '25cm (Colossal)',      color: '#d81b60' },
    ]
  },
  {
    id: 'penis-thickness', groupId: 'intimidade', name: 'Grossura do Pênis', icon: '🪵',
    items: [
      { text: '3.0cm diâmetro (Delgado)', color: '#a5d6a7' },
      { text: '3.5cm diâmetro (Esbelto)', color: '#81c784' },
      { text: '4.0cm diâmetro (Padrão)',  color: '#4caf50' },
      { text: '4.5cm diâmetro (Robusto)', color: '#2e7d32' },
      { text: '5.0cm diâmetro (Espesso)', color: '#ab47bc' },
      { text: '5.5cm diâmetro (Massivo)', color: '#880e4f' },
    ]
  },
  {
    id: 'penis-shape', groupId: 'intimidade', name: 'Formato do Pênis', icon: '🍌',
    items: [
      { text: 'Reto e uniforme',                 color: '#ffe082' },
      { text: 'Curvado para cima',               color: '#ffd54f' },
      { text: 'Curvado para baixo',              color: '#ffca28' },
      { text: 'Levemente torto para a esquerda', color: '#ffb300' },
      { text: 'Levemente torto para a direita',  color: '#ffa000' },
      { text: 'Base mais grossa e cabeça fina',  color: '#ff8f00' },
      { text: 'Estilo cogumelo (Cabeça larga)',  color: '#ff6f00' },
    ]
  },
  {
    id: 'penis-pubic', groupId: 'intimidade', name: 'Pelos Íntimos (Pênis)', icon: '🪒',
    items: [
      { text: 'Completamente depilado', color: '#eceff1' },
      { text: 'Natural e volumoso',     color: '#37474f' },
      { text: 'Aparado curto',          color: '#78909c' },
      { text: 'Faixa higiênica',        color: '#b0bec5' },
      { text: 'Clássico/Selvagem',      color: '#263238' },
    ]
  },
  {
    id: 'penis-features', groupId: 'intimidade', name: 'Detalhes & Piercings', icon: '💎',
    items: [
      { text: 'Sem modificações/Natural', color: '#90a4ae' },
      { text: 'Piercing Ampallang',       color: '#ffd700' },
      { text: 'Piercing Prince Albert',   color: '#e0e0e0' },
      { text: 'Tatuagem Oculta na base',  color: '#a078ff' },
      { text: 'Veias muito marcadas',     color: '#ef5350' },
      { text: 'Pele extremamente sensível',color: '#ff6eb4' },
    ]
  },
  // ── ANATOMIA: VULVA ──
  {
    id: 'vulva-appearance', groupId: 'intimidade', name: 'Estética da Vulva', icon: '🌸',
    items: [
      { text: 'Clássica e simétrica',      color: '#f8bbd0' },
      { text: 'Delicada e discreta',       color: '#f48fb1' },
      { text: 'Lábios internos proeminentes',color:'#f06292' },
      { text: 'Capuz do clitóris marcante', color: '#e91e63' },
      { text: 'Natural e voluptuosa',      color: '#c2185b' },
    ]
  },
  {
    id: 'vulva-pubic', groupId: 'intimidade', name: 'Depilação da Vulva', icon: '✂️',
    items: [
      { text: 'Totalmente depilada (Careca)',color:'#eceff1' },
      { text: 'Trilha de pouso (Faixa)',     color:'#78909c' },
      { text: 'Natural e intocada',          color:'#263238' },
      { text: 'Aparada em formato coração', color:'#ff4081' },
      { text: 'Aparada curta e alinhada',    color:'#cfd8dc' },
    ]
  },
  {
    id: 'vulva-features', groupId: 'intimidade', name: 'Detalhes da Vulva', icon: '✨',
    items: [
      { text: 'Piercing Christina',      color: '#ffd700' },
      { text: 'Piercing nos lábios',      color: '#bdbdbd' },
      { text: 'Tatuagem delicada virilha',color: '#ab47bc' },
      { text: 'Altamente sensível',        color: '#ff5e7e' },
      { text: 'Lubrificação muito fácil',  color: '#4db6ac' },
      { text: 'Natural e sem marcas',      color: '#90a4ae' },
    ]
  },
  // ── ANATOMIA: SEIOS ──
  {
    id: 'breasts-size', groupId: 'intimidade', name: 'Tamanho dos Seios', icon: '🍈',
    items: [
      { text: 'Pequenos e discretos', color: '#ffccbc' },
      { text: 'Proporcionais e firmes',color: '#ffab91' },
      { text: 'Médios e cheios',       color: '#ff8a65' },
      { text: 'Fartos e volumosos',    color: '#ff7043' },
      { text: 'Extremamente fartos',   color: '#d84315' },
    ]
  },
  {
    id: 'breasts-features', groupId: 'intimidade', name: 'Detalhes & Piercings (Seios)', icon: '💍',
    items: [
      { text: 'Naturais e macios',         color: '#ffccbc' },
      { text: 'Firmes (Silicone)',         color: '#b2dfdb' },
      { text: 'Piercing no mamilo esquerdo',color: '#ffd700' },
      { text: 'Piercing em ambos mamilos', color: '#b0bec5' },
      { text: 'Mamilos muito sensíveis',   color: '#ff5e7e' },
      { text: 'Aréolas rosadas',           color: '#ff8fb1' },
      { text: 'Aréolas escuras/marcantes', color: '#8d6e63' },
    ]
  },
  // ── OUTROS (Pelos Corporais) ──
  {
    id: 'body-hair', groupId: 'aparencia', name: 'Pelos Corporais', icon: '🐻',
    items: [
      { text: 'Completamente liso (Depilado)', color: '#eceff1' },
      { text: 'Pelos discretos no peito',      color: '#b0bec5' },
      { text: 'Peito peludo clássico',         color: '#37474f' },
      { text: 'Moderado (peito e braços)',     color: '#78909c' },
      { text: 'Selvagem/Urso (peludo)',        color: '#212121' },
      { text: 'Linha do abdômen destacada',    color: '#ff7043' },
    ]
  },
  // ── MORFOLOGIA & BIOLOGIA ──
  {
    id: 'body-morphology', groupId: 'biologia', name: 'Morfologia Corporal', icon: '🧍',
    items: [
      { text: 'Esguio e alongado',          color: '#4fc3f7' },
      { text: 'Compacto e baixo',           color: '#aed581' },
      { text: 'Atlético e definido',        color: '#ffb74d' },
      { text: 'Robusto e pesado',           color: '#e57373' },
      { text: 'Volumoso e arredondado',     color: '#ba68c8' },
      { text: 'Esbelto e elegante',         color: '#ffd54f' },
      { text: 'Desproporcional e monstruoso', color: '#ff5252' },
      { text: 'Segmentado e modular',       color: '#26a69a' },
    ]
  },
  {
    id: 'head-muzzle', groupId: 'biologia', name: 'Cabeça e Focinho', icon: '🐺',
    items: [
      { text: 'Cabeça arredondada',         color: '#81c784' },
      { text: 'Cabeça triangular',          color: '#ffb74d' },
      { text: 'Cabeça alongada',            color: '#4fc3f7' },
      { text: 'Cabeça achatada',            color: '#90a4ae' },
      { text: 'Focinho curto e largo',      color: '#ba68c8' },
      { text: 'Focinho longo e fino',       color: '#ffd54f' },
      { text: 'Mandíbula profunda',         color: '#e57373' },
      { text: 'Bico, rostro ou quelíceras', color: '#26a69a' },
    ]
  },
  {
    id: 'locomotion', groupId: 'biologia', name: 'Locomoção e Postura', icon: '🐾',
    items: [
      { text: 'Plantígrado',                color: '#81c784' },
      { text: 'Digitígrado',                color: '#ffb74d' },
      { text: 'Ungulígrado',                color: '#ffd54f' },
      { text: 'Bípede',                     color: '#4fc3f7' },
      { text: 'Quadrúpede',                 color: '#26a69a' },
      { text: 'Hexápode',                   color: '#ba68c8' },
      { text: 'Nadador',                    color: '#00bcd4' },
      { text: 'Voador',                     color: '#b388ff' },
      { text: 'Rastejante',                 color: '#a1887f' },
    ]
  },
  {
    id: 'extremities', groupId: 'biologia', name: 'Mãos, Pés & Extremidades', icon: '🖐️',
    items: [
      { text: 'Patas com almofadas',        color: '#ff8a80' },
      { text: 'Cascos',                     color: '#d7ccc8' },
      { text: 'Garras',                     color: '#ff5252' },
      { text: 'Mãos manipuladoras',         color: '#80d8ff' },
      { text: 'Pinças',                     color: '#ff9e80' },
      { text: 'Tentáculos',                 color: '#ea80fc' },
      { text: 'Nadadeiras',                 color: '#84ffff' },
    ]
  },
  {
    id: 'body-coverage', groupId: 'biologia', name: 'Cobertura & Materiais', icon: '🛡️',
    items: [
      { text: 'Pelagem curta ou longa',     color: '#bcaaa4' },
      { text: 'Penas curtas ou plumagem exuberante', color: '#80cbc4' },
      { text: 'Escamas lisas ou rugosas',   color: '#a5d6a7' },
      { text: 'Quitina',                    color: '#ce93d8' },
      { text: 'Couro',                      color: '#8d6e63' },
      { text: 'Carapaça segmentada',        color: '#78909c' },
      { text: 'Pele translúcida',           color: '#b3e5fc' },
      { text: 'Cristais ou placas minerais',color: '#80deea' },
      { text: 'Superfície metálica ou mágica', color: '#ffd54f' },
    ]
  },
  {
    id: 'ornamental-structures', groupId: 'biologia', name: 'Estruturas & Apêndices', icon: '👑',
    items: [
      { text: 'Chifres',                    color: '#ffb74d' },
      { text: 'Galhadas',                   color: '#a1887f' },
      { text: 'Cristas',                    color: '#ff4081' },
      { text: 'Espinhos dorsais',           color: '#e040fb' },
      { text: 'Barbatanas',                 color: '#00e5ff' },
      { text: 'Papadas',                    color: '#ffab40' },
      { text: 'Barbilhões',                 color: '#69f0ae' },
      { text: 'Nadadeiras caudais',         color: '#40c4ff' },
      { text: 'Tentáculos',                 color: '#b388ff' },
      { text: 'Ausência de apêndices',      color: '#9e9e9e' },
    ]
  },
  {
    id: 'ornament-shape', groupId: 'biologia', name: 'Formato dos Apêndices', icon: '📐',
    items: [
      { text: 'Curvo',                      color: '#ffb74d' },
      { text: 'Reto',                       color: '#4fc3f7' },
      { text: 'Ramificado',                 color: '#81c784' },
      { text: 'Em leque',                   color: '#ba68c8' },
      { text: 'Serrilhado',                 color: '#ff5252' },
      { text: 'Espiralado',                 color: '#ffd54f' },
      { text: 'Achatado',                   color: '#90a4ae' },
      { text: 'Não aplicável (Sem apêndices)', color: '#757575' },
    ]
  },
  {
    id: 'facial-eyes', groupId: 'biologia', name: 'Olhos & Expressão Facial', icon: '👁️',
    items: [
      { text: 'Olhos redondos, amendoados ou estreitos', color: '#ffb74d' },
      { text: 'Pupilas redondas, verticais ou horizontais', color: '#ffd54f' },
      { text: 'Olhos compostos',            color: '#81c784' },
      { text: 'Olhos múltiplos',            color: '#e040fb' },
      { text: 'Olhos sem pupilas',          color: '#e0e0e0' },
      { text: 'Antenas sensoriais',         color: '#69f0ae' },
      { text: 'Presas expostas',            color: '#ff5252' },
      { text: 'Barbas, bigodes ou cerdas sensoriais', color: '#bcaaa4' },
    ]
  },
  {
    id: 'visual-effects', groupId: 'biologia', name: 'Fenômenos & Efeitos Visuais', icon: '✨',
    items: [
      { text: 'Bioluminescência',           color: '#69f0ae' },
      { text: 'Emissão de calor',           color: '#ff5722' },
      { text: 'Geada ou cristais de gelo',  color: '#80d8ff' },
      { text: 'Eletricidade',               color: '#ffd600' },
      { text: 'Fumaça ou névoa',            color: '#90a4ae' },
      { text: 'Energia arcana',             color: '#b388ff' },
      { text: 'Transparência parcial',      color: '#b2ebf2' },
      { text: 'Mimetismo ou camuflagem',    color: '#aed581' },
      { text: 'Ausência de efeitos sobrenaturais', color: '#9e9e9e' },
    ]
  },
  {
    id: 'color-patterns', groupId: 'biologia', name: 'Distribuição de Cores & Padrões', icon: '🎨',
    items: [
      { text: 'Cor uniforme',               color: '#90caf9' },
      { text: 'Dorso e ventre contrastantes', color: '#ce93d8' },
      { text: 'Listras',                    color: '#ffcc80' },
      { text: 'Manchas',                    color: '#a5d6a7' },
      { text: 'Gradientes',                 color: '#f48fb1' },
      { text: 'Pontas de outra cor',        color: '#80cbc4' },
      { text: 'Máscara facial',             color: '#ffe082' },
      { text: 'Marcas simétricas',          color: '#b39ddb' },
      { text: 'Padrões irregulares',        color: '#ef9a9a' },
      { text: 'Áreas luminescentes',        color: '#69f0ae' },
    ]
  },
  {
    id: 'body-proportions', groupId: 'biologia', name: 'Proporções Corporais', icon: '📏',
    items: [
      { text: 'Proporções equilibradas',    color: '#a5d6a7' },
      { text: 'Cabeça grande',              color: '#ffb74d' },
      { text: 'Pernas longas',              color: '#4fc3f7' },
      { text: 'Pescoço curto',              color: '#90a4ae' },
      { text: 'Cauda desproporcional',      color: '#ba68c8' },
      { text: 'Braços alongados',           color: '#81c784' },
      { text: 'Pescoço longo',              color: '#ffd54f' },
      { text: 'Tronco curto e pernas longas', color: '#ff8a80' },
    ]
  },
  {
    id: 'dimorphism', groupId: 'biologia', name: 'Sexo & Dimorfismo Visual', icon: '⚧️',
    items: [
      { text: 'Sem dimorfismo aparente / Opcional', color: '#9e9e9e' },
      { text: 'Cristas diferentes',         color: '#ff4081' },
      { text: 'Estruturas ornamentais',     color: '#ffd54f' },
      { text: 'Diferenças de tamanho',      color: '#4fc3f7' },
      { text: 'Plumagem / pelagem dimórfica', color: '#ba68c8' },
      { text: 'Presas / caninos aumentados', color: '#ff5252' },
    ]
  },
  {
    id: 'life-stage', groupId: 'biologia', name: 'Idade & Estágio de Vida', icon: '⏳',
    items: [
      { text: 'Não especificado / Opcional', color: '#9e9e9e' },
      { text: 'Filhote',                    color: '#ff80ab' },
      { text: 'Juvenil',                    color: '#ffb74d' },
      { text: 'Adulto',                     color: '#81c784' },
      { text: 'Ancião',                     color: '#b0bec5' },
      { text: 'Larva',                      color: '#cddc39' },
      { text: 'Ninfa',                      color: '#26a69a' },
      { text: 'Metamórfico em transição',   color: '#ab47bc' },
    ]
  },
  {
    id: 'clothing-gear', groupId: 'biologia', name: 'Vestimentas & Equipamento', icon: '🥋',
    items: [
      { text: 'Sem roupas (Forma natural)', color: '#81c784' },
      { text: 'Armadura',                   color: '#78909c' },
      { text: 'Roupas casuais',             color: '#4fc3f7' },
      { text: 'Ornamentos',                 color: '#ffd54f' },
      { text: 'Equipamentos tecnológicos',  color: '#00e5ff' },
      { text: 'Mantos ou capas',            color: '#ba68c8' },
      { text: 'Faixas e ataduras',          color: '#ff8a80' },
    ]
  }
];

const HAIR_STYLES_DATABASE = {
  short: [
    { text: 'Corte Militar (Buzz)', color: '#558b2f' },
    { text: 'Pixie Moderno',        color: '#ff6eb4' },
    { text: 'Topete Clássico',       color: '#7d4f3a' },
    { text: 'Fade / Degradê Raspado',color: '#607d8b' },
    { text: 'Moicano Curto Stylist', color: '#e91e63' },
    { text: 'Corte Tigela Repaginado',color:'#795548' },
    { text: 'Franja Curta Rebelde', color: '#00bcd4' },
    { text: 'Bagunçado com Cera',   color: '#8bc34a' }
  ],
  medium: [
    { text: 'Bob Desfiado (Shag)', color: '#b3e5fc' },
    { text: 'Chanel Simétrico',    color: '#ffccbc' },
    { text: 'Mullet Moderno',      color: '#ffa726' },
    { text: 'Undercut Médio',      color: '#ab47bc' },
    { text: 'Bob Longo Reto',      color: '#4db6ac' },
    { text: 'Corte Repicado Médio', color: '#ff7043' },
    { text: 'Coque Médio Samurai',  color: '#3f51b5' }
  ],
  long: [
    { text: 'Solto e Ondulado',     color: '#ffd700' },
    { text: 'Rabo de Cavalo Alto',  color: '#1565c0' },
    { text: 'Coque Alto Despojado', color: '#546e7a' },
    { text: 'Trança Embutida Lateral',color:'#e91e8c' },
    { text: 'Dreadlocks Longos',    color: '#5d4037' },
    { text: 'Semi-preso Elegante',  color: '#bdbdbd' },
    { text: 'Space Buns (Coque Duplo)',color:'#ab47bc' },
    { text: 'Tranças Boxeadoras',   color: '#00acc1' }
  ],
  default: [
    { text: 'Pixie Moderno',        color: '#ff6eb4' },
    { text: 'Fade / Degradê',       color: '#607d8b' },
    { text: 'Bob Chanel',           color: '#ffccbc' },
    { text: 'Mullet Moderno',      color: '#ffa726' },
    { text: 'Solto e Ondulado',     color: '#ffd700' },
    { text: 'Rabo de Cavalo Alto',  color: '#1565c0' },
    { text: 'Space Buns',           color: '#ab47bc' }
  ]
};

const OCCUPATIONS_DATABASE = {
  artistic: [
    { text: 'Bardo / Músico Errante', color: '#ff6eb4' },
    { text: 'Pintor de Retratos Rúnicos', color: '#ff8da1' },
    { text: 'Escultor de Gárgulas', color: '#a1887f' },
    { text: 'Ator de Teatro de Sombras', color: '#37474f' },
    { text: 'Designer de Moda Élfica', color: '#f8bbd0' },
    { text: 'Ilustrador de Bestiários', color: '#ffb74d' },
    { text: 'Dançarino Cósmico', color: '#ab47bc' },
    { text: 'Pintor de Telas', color: '#ff7675' },
    { text: 'Escultor de Argila', color: '#e17055' },
    { text: 'Escritor de Romances', color: '#fdcb6e' },
    { text: 'Músico de Orquestra', color: '#00b894' },
    { text: 'Ilustrador Digital', color: '#0984e3' },
    { text: 'Designer Gráfico', color: '#6c5ce7' },
    { text: 'Ator de Teatro', color: '#d63031' },
    { text: 'Fotógrafo Profissional', color: '#2d3436' },
    { text: 'Dançarino de Balé', color: '#fd79a8' },
    { text: 'Diretor de Cinema', color: '#ffeaa7' },
    { text: 'Roteirista de Séries', color: '#fab1a0' },
    { text: 'Maquiador Artístico', color: '#ff7675' },
    { text: 'Ceramista de Ateliê', color: '#81ecec' },
    { text: 'Compositor Musical', color: '#74b9ff' },
    { text: 'Professor de Artes', color: '#a29bfe' }
  ],
  business: [
    { text: 'Mercador de Especiarias Raras', color: '#ffd700' },
    { text: 'Banqueiro de Guilda', color: '#ffb300' },
    { text: 'Ourives de Gemas Elementais', color: '#00e5ff' },
    { text: 'Leiloeiro de Relíquias Mágicas', color: '#ab47bc' },
    { text: 'Gerente de Taverna', color: '#8d6e63' },
    { text: 'Contrabandista de Carga Oculta', color: '#212121' },
    { text: 'Administrador de Empresas', color: '#74b9ff' },
    { text: 'Contador Consultor', color: '#81ecec' },
    { text: 'Analista de Marketing', color: '#ff7675' },
    { text: 'Corretor de Imóveis', color: '#fdcb6e' },
    { text: 'Gerente de Vendas', color: '#e17055' },
    { text: 'Consultor Financeiro', color: '#00b894' },
    { text: 'Especialista em RH', color: '#6c5ce7' },
    { text: 'Analista de Sistemas', color: '#0984e3' },
    { text: 'Gerente de Projetos', color: '#fab1a0' },
    { text: 'Relações Públicas', color: '#fd79a8' },
    { text: 'Auditor Fiscal', color: '#2d3436' },
    { text: 'Assistente Administrativo', color: '#b2bec3' },
    { text: 'Profissional de Logística', color: '#ffeaa7' },
    { text: 'Analista de Investimentos', color: '#00cec9' },
    { text: 'Diretor Executivo (CEO)', color: '#d63031' }
  ],
  security: [
    { text: 'Cavaleiro da Guarda Real', color: '#5b9dff' },
    { text: 'Caçador de Monstros Licenciado', color: '#ef5350' },
    { text: 'Sentinela de Fronteira', color: '#78909c' },
    { text: 'Inquisidor de Feitiçaria', color: '#880e4f' },
    { text: 'Vigilante Noturno', color: '#37474f' },
    { text: 'Domador de Feras de Guarda', color: '#ff7043' },
    { text: 'Estrategista Militar', color: '#3f51b5' },
    { text: 'Policial Civil', color: '#0984e3' },
    { text: 'Guarda Municipal', color: '#74b9ff' },
    { text: 'Vigilante Patrimonial', color: '#2d3436' },
    { text: 'Bombeiro Militar', color: '#d63031' },
    { text: 'Investigador Particular', color: '#6c5ce7' },
    { text: 'Agente de Trânsito', color: '#fdcb6e' },
    { text: 'Segurança de Eventos', color: '#ffeaa7' },
    { text: 'Guarda-Costas Privado', color: '#2d3436' },
    { text: 'Inspetor de Segurança', color: '#b2bec3' },
    { text: 'Agente Penitenciário', color: '#e17055' },
    { text: 'Defensor Público', color: '#00b894' },
    { text: 'Técnico em Cibersegurança', color: '#a29bfe' },
    { text: 'Perito Criminalista', color: '#00cec9' },
    { text: 'Oficial de Justiça', color: '#fab1a0' },
    { text: 'Agente de Controle Aduaneiro', color: '#55efc4' }
  ],
  nature: [
    { text: 'Herborista Florestal', color: '#2e7d32' },
    { text: 'Guardião de Arvoredos (Druida)', color: '#81c784' },
    { text: 'Agricultor de Frutos Mágicos', color: '#cddc39' },
    { text: 'Rastreador de Criaturas', color: '#a1887f' },
    { text: 'Apicultor de Abelhas de Fogo', color: '#ff8f00' },
    { text: 'Pescador de Criaturas Abissais', color: '#006064' },
    { text: 'Agricultor Familiar', color: '#00b894' },
    { text: 'Jardineiro de Paisagismo', color: '#55efc4' },
    { text: 'Biólogo de Campo', color: '#00cec9' },
    { text: 'Engenheiro Florestal', color: '#81ecec' },
    { text: 'Florista Comercial', color: '#fd79a8' },
    { text: 'Silvicultor Técnico', color: '#ffeaa7' },
    { text: 'Pescador Profissional', color: '#74b9ff' },
    { text: 'Guarda Florestal (Ranger)', color: '#00b894' },
    { text: 'Agrônomo Consultor', color: '#fab1a0' },
    { text: 'Tratador de Animais', color: '#e17055' },
    { text: 'Apicultor Comercial', color: '#fdcb6e' },
    { text: 'Guia de Ecocultura', color: '#a29bfe' },
    { text: 'Coletor de Sementes', color: '#e17055' },
    { text: 'Projetista de Paisagismo', color: '#81ecec' },
    { text: 'Ambientalista de ONG', color: '#55efc4' }
  ],
  sports: [
    { text: 'Gladiador de Arena', color: '#ff9f43' },
    { text: 'Corredor de Bestas Aladas', color: '#29b6f6' },
    { text: 'Esgrimista Campeão', color: '#80deea' },
    { text: 'Cavaleiro de Justas de Dragão', color: '#d84315' },
    { text: 'Acrobata de Circo Mágico', color: '#e91e63' },
    { text: 'Alpinista de Picos Nevulosos', color: '#90a4ae' },
    { text: 'Jogador de Futebol', color: '#00b894' },
    { text: 'Treinador Esportivo', color: '#e17055' },
    { text: 'Personal Trainer', color: '#fdcb6e' },
    { text: 'Atleta de Corrida', color: '#ffeaa7' },
    { text: 'Árbitro de Competições', color: '#2d3436' },
    { text: 'Nadador Profissional', color: '#74b9ff' },
    { text: 'Ciclista de Estrada', color: '#55efc4' },
    { text: 'Lutador de Judô', color: '#6c5ce7' },
    { text: 'Professor de Ed. Física', color: '#a29bfe' },
    { text: 'Tenista Profissional', color: '#00cec9' },
    { text: 'Fisioterapeuta Esportivo', color: '#81ecec' },
    { text: 'Nutricionista Esportivo', color: '#fd79a8' },
    { text: 'Comentarista Esportivo', color: '#0984e3' },
    { text: 'Ginasta Olímpico', color: '#fab1a0' },
    { text: 'Maratonista Profissional', color: '#ff7675' }
  ],
  health: [
    { text: 'Médico de Peste / Alquimista', color: '#3ff2c8' },
    { text: 'Curandeiro Espiritual (Xamã)', color: '#26a69a' },
    { text: 'Cirurgião de Anatomia Mágica', color: '#80cbc4' },
    { text: 'Astrônomo / Cartógrafo Celeste', color: '#3f51b5' },
    { text: 'Boticário de Poções', color: '#ab47bc' },
    { text: 'Veterinário de Feras Mágicas', color: '#81c784' },
    { text: 'Médico Clínico Geral', color: '#00cec9' },
    { text: 'Enfermeiro de UTI', color: '#74b9ff' },
    { text: 'Pediatra de Consultório', color: '#fd79a8' },
    { text: 'Psicólogo Clínico', color: '#a29bfe' },
    { text: 'Dentista Ortodontista', color: '#81ecec' },
    { text: 'Farmacêutico Técnico', color: '#55efc4' },
    { text: 'Fisioterapeuta de Clínica', color: '#00b894' },
    { text: 'Veterinário de Animais', color: '#e17055' },
    { text: 'Nutricionista Clínico', color: '#fab1a0' },
    { text: 'Biomédico Analista', color: '#6c5ce7' },
    { text: 'Fonoaudiólogo Clínico', color: '#ffeaa7' },
    { text: 'Terapeuta Ocupacional', color: '#fdcb6e' },
    { text: 'Cirurgião Geral', color: '#d63031' },
    { text: 'Paramédico de Resgate', color: '#e17055' },
    { text: 'Assistente Social de Saúde', color: '#b2bec3' }
  ],
  magic: [
    { text: 'Arquimago de Alta Torre', color: '#a078ff' },
    { text: 'Necromante de Almas Perdidas', color: '#212121' },
    { text: 'Invocador de Elementais', color: '#00e5ff' },
    { text: 'Cartomante de Tarô', color: '#e91e63' },
    { text: 'Exorcista de Espíritos', color: '#7e57c2' },
    { text: 'Bibliotecário de Grimórios Proibidos', color: '#5d4037' },
    { text: 'Astrólogo Profissional', color: '#fdcb6e' },
    { text: 'Tarólogo de Consultório', color: '#6c5ce7' },
    { text: 'Numerólogo Holístico', color: '#fab1a0' },
    { text: 'Cartomante de Feiras', color: '#ff7675' },
    { text: 'Quiromante Autônomo', color: '#e17055' },
    { text: 'Terapeuta Holístico', color: '#55efc4' },
    { text: 'Historiador de Religiões', color: '#b2bec3' },
    { text: 'Escultor de Amuletos', color: '#ffeaa7' },
    { text: 'Guru de Meditação', color: '#81ecec' },
    { text: 'Paleógrafo de Textos Antigos', color: '#a29bfe' },
    { text: 'Ilusionista de Palco', color: '#0984e3' },
    { text: 'Filósofo Hermético', color: '#00b894' },
    { text: 'Arqueólogo de Relíquias', color: '#d63031' },
    { text: 'Ervanário de Chás Ocultos', color: '#00cec9' },
    { text: 'Especialista em Simbologia', color: '#74b9ff' }
  ],
  default: [
    { text: 'Bardo / Músico Errante', color: '#ff6eb4' },
    { text: 'Mercador de Especiarias Raras', color: '#ffd700' },
    { text: 'Caçador de Monstros Licenciado', color: '#ef5350' },
    { text: 'Herborista Florestal', color: '#2e7d32' },
    { text: 'Gladiador de Arena', color: '#ff9f43' },
    { text: 'Médico de Peste / Alquimista', color: '#3ff2c8' },
    { text: 'Arquimago de Alta Torre', color: '#a078ff' },
    { text: 'Pintor de Telas', color: '#ff7675' },
    { text: 'Administrador de Empresas', color: '#74b9ff' },
    { text: 'Policial Civil', color: '#0984e3' },
    { text: 'Agricultor Familiar', color: '#00b894' },
    { text: 'Jogador de Futebol', color: '#00b894' },
    { text: 'Médico Clínico Geral', color: '#00cec9' },
    { text: 'Astrólogo Profissional', color: '#fdcb6e' }
  ]
};

function getActiveHairLength() {
  const lengthAttr = STATE.currentOC.attributes['hair-length'];
  if (!lengthAttr || !lengthAttr.value) return 'default';
  
  const val = lengthAttr.value.toLowerCase();
  if (val.includes('careca')) return 'bald';
  if (val.includes('muito curto') || val.includes('curto')) return 'short';
  if (val.includes('médio')) return 'medium';
  if (val.includes('longo') || val.includes('muito longo')) return 'long';
  return 'default';
}

function getActiveOccupationArea() {
  const areaAttr = STATE.currentOC.attributes['occupation-area'];
  if (!areaAttr || !areaAttr.value) return 'default';
  
  const val = areaAttr.value.toLowerCase();
  if (val.includes('artística') || val.includes('artistica')) return 'artistic';
  if (val.includes('empresarial') || val.includes('comercial')) return 'business';
  if (val.includes('segurança') || val.includes('seguranca') || val.includes('defesa')) return 'security';
  if (val.includes('natureza') || val.includes('campo')) return 'nature';
  if (val.includes('esportes') || val.includes('atletismo')) return 'sports';
  if (val.includes('saúde') || val.includes('saude') || val.includes('ciências') || val.includes('ciencias')) return 'health';
  if (val.includes('magia') || val.includes('ocultismo')) return 'magic';
  return 'default';
}

function getDynamicCategory(cat) {
  if (cat.id === 'hair-style') {
    const lengthType = getActiveHairLength();
    const items = HAIR_STYLES_DATABASE[lengthType] || HAIR_STYLES_DATABASE['default'];
    return { ...cat, items };
  }
  if (cat.id === 'occupation-career') {
    const areaType = getActiveOccupationArea();
    const items = OCCUPATIONS_DATABASE[areaType] || OCCUPATIONS_DATABASE['default'];
    return { ...cat, items };
  }
  return cat;
}

const SEGMENT_PALETTE = [
  '#a078ff','#ff6eb4','#3ff2c8','#ffd700','#5b9dff',
  '#ff9f43','#ee5a24','#0652dd','#c4e538','#9980fa',
  '#fd7272','#55efc4','#fdcb6e','#6c5ce7','#e17055',
  '#74b9ff','#00b894','#e84393','#636e72','#81ecec',
];

const AVATARS = [
  '🧙','🧝','🧛','🧟','🧜','🧚','🦸','🦹','🧑‍🎤','🧑‍🎨',
  '🐉','🦊','🐺','🦋','🌙','⭐','🌟','💫','🔮','🗡️',
  '🌸','🌺','🌹','🌷','🍄','🦇','🦅','🐦‍⬛','🌊','🔥',
];
let avatarIndex = 0;

// ─── Furry / Antro Taxonomy (Classe → Família → Espécie → Subespécie) ─────
const DEFAULT_FURRY_TAXONOMY = [
  { id: 'animal-real', name: 'Animal Real', icon: '🐾', families: [

    { id: 'canideo', name: 'Canídeo', groups: [
      { id: 'lobos', name: 'Lobos', icon: '🐺', species: [
        'Lobo-cinzento (Canis lupus)',
        'Lobo-ibérico (Canis lupus signatus)',
        'Lobo-etíope (Canis simensis)',
        'Lobo-vermelho (Canis rufus)',
        'Lobo-de-Mackenzie (C. l. occidentalis)',
        'Timber Wolf / Lobo-da-floresta (C. l. lycaon)',
        'Tundra Wolf (C. l. albus)',
        'Arctic Wolf / Lobo-do-ártico (C. l. arctos)',
        'Great Plains Wolf (C. l. nubilus)',
        'Black Wolf (melanismo)',
        'Lobo-de-ouro (Canis lupaster)',
        'Mabeco / Lycaon (Lycaon pictus)',
      ]},
      { id: 'guara', name: 'Guará & Parentes', icon: '🦊', species: [
        'Guará / Lobo-de-Maned (Chrysocyon brachyurus)',
        'Dhol / Cão-selvagem-asiático (Cuon alpinus)',
        'Cão-selvagem-africano (Lycaon pictus)',
        'Coiote (Canis latrans)',
        'Dingo (Canis lupus dingo)',
      ]},
      { id: 'raposas', name: 'Raposas', icon: '🦊', species: [
        'Raposa-vermelha (Vulpes vulpes)',
        'Raposa-do-ártico (Vulpes lagopus)',
        'Raposa-fennec (Vulpes zerda)',
        'Raposa-cinza (Urocyon cinereoargenteus)',
        'Raposa-do-tibete (Vulpes ferrilata)',
        'Raposa-corsac (Vulpes corsac)',
        'Raposa-do-cabo (Vulpes chama)',
        'Raposa-de-bengala (Vulpes bengalensis)',
        'Raposa-pálida (Vulpes pallida)',
        'Raposa-de-Rüppell (Vulpes rueppellii)',
        'Raposa-swift (Vulpes velox)',
        'Raposa-kit (Vulpes macrotis)',
        'Raposa-de-Darwin (Lycalopex fulvipes)',
        'Raposa-de-pampas (Lycalopex gymnocercus)',
        'Raposa-culpeo (Lycalopex culpaeus)',
      ]},
      { id: 'chacais', name: 'Chacais', icon: '🐕', species: [
        'Chacal-dourado (Canis aureus)',
        'Chacal-de-listras (Canis adustus)',
        'Chacal-de-costas-pretas (Canis mesomelas)',
      ]},
      { id: 'caes_domesticos', name: 'Cão Doméstico', icon: '🐶', species: [
        'Cão Doméstico (Canis lupus familiaris)',
      ]},
    ]},

    { id: 'felino', name: 'Felino', groups: [
      { id: 'grandes_felinos', name: 'Grandes Felinos', icon: '🦁', species: [
        'Leão-africano (Panthera leo)',
        'Leão-branco (variante de pelagem)',
        'Leão-do-atlas (Panthera leo leo, extinto)',
        'Tigre-de-bengala (Panthera tigris tigris)',
        'Tigre-siberiano (Panthera tigris altaica)',
        'Tigre-branco (variante de pelagem)',
        'Tigre-de-sumatra (Panthera tigris sumatrae)',
        'Tigre-de-malacca (Panthera tigris jacksoni)',
        'Onça-pintada (Panthera onca)',
        'Leopardo-africano (Panthera pardus pardus)',
        'Leopardo-das-neves (Panthera uncia)',
        'Leopardo-nublado (Neofelis nebulosa)',
        'Leopardo-de-sunda (Neofelis diardi)',
      ]},
      { id: 'felinos_medios', name: 'Felinos Médios', icon: '🐆', species: [
        'Guepardo (Acinonyx jubatus)',
        'Puma / Cougar (Puma concolor)',
        'Jaguarundi (Herpailurus yagouaroundi)',
        'Ocelote (Leopardus pardalis)',
        'Margay (Leopardus wiedii)',
        'Tirica (Leopardus guttulus)',
        'Gato-maracajá (Leopardus tigrinus)',
        'Serval (Leptailurus serval)',
        'Caracal (Caracal caracal)',
      ]},
      { id: 'lince', name: 'Lince', icon: '🐱', species: [
        'Lince-ibérico (Lynx pardinus)',
        'Lince-euroasiático (Lynx lynx)',
        'Lince-canadense (Lynx canadensis)',
        'Bobcat / Lince-vermelho (Lynx rufus)',
      ]},
      { id: 'pequenos_felinos', name: 'Pequenos Felinos', icon: '🐈', species: [
        'Gato-de-Pallas / Manul (Otocolobus manul)',
        'Fishing Cat / Gato-pescador (Prionailurus viverrinus)',
        'Gato-de-cabeça-chata (Prionailurus planiceps)',
        'Gato-enferrujado (Prionailurus rubiginosus)',
        'Gato-marmorado (Pardofelis marmorata)',
        'Gato-dourado-africano (Caracal aurata)',
        'Gato-de-areia (Felis margarita)',
        'Gato-selvagem-europeu (Felis silvestris)',
        'Gato Doméstico (Felis catus)',
      ]},
    ]},

    { id: 'urso', name: 'Urso', groups: [
      { id: 'urso_pardo_grupo', name: 'Ursos-pardos & Grizzly', icon: '🐻', species: [
        'Urso-pardo (Ursus arctos arctos)',
        'Urso-grizzly (Ursus arctos horribilis)',
        'Urso-kodiak (Ursus arctos middendorffi)',
        'Urso-de-Kamchatka (Ursus arctos beringianus)',
        'Urso-sírio (Ursus arctos syriacus)',
        'Urso-de-Gobi (Ursus arctos gobiensis)',
        'Urso-de-Sibéria (Ursus arctos collaris)',
        'Urso-manchuriano (Ursus arctos manchuricus)',
        'Urso-Atlas (Ursus arctos crowtheri, extinto)',
        'Urso-das-cavernas (Ursus spelaeus, extinto)',
        'Urso-gigante-de-face-curta (Arctodus simus, extinto)',
      ]},
      { id: 'urso_negro_grupo', name: 'Ursos-negros', icon: '🐻', species: [
        'Urso-negro-americano (Ursus americanus)',
        'Kermode Bear / Urso-espírito (U. americanus kermodei)',
        'Glacier Bear / Urso-glacial (U. americanus emmonsii)',
        'Urso-negro-asiático / Moon Bear (Ursus thibetanus)',
        'Urso-negro-de-Taiwan (U. thibetanus formosanus)',
        'Urso-negro-do-Japão (U. thibetanus japonicus)',
      ]},
      { id: 'urso_especiais', name: 'Ursos Especiais', icon: '🐼', species: [
        'Urso-polar (Ursus maritimus)',
        'Panda-gigante (Ailuropoda melanoleuca)',
        'Panda-vermelho / Firefox (Ailurus fulgens)',
        'Urso-de-óculos / Tremarctos (Tremarctos ornatus)',
        'Urso-preguiça (Melursus ursinus)',
        'Urso-sol / Sun Bear (Helarctos malayanus)',
        'Urso-labiado-de-bornéu (Helarctos malayanus euryspilus)',
        'Urso-preguiça-do-sri-lanka (Melursus ursinus inornatus)',
      ]},
    ]},

    { id: 'mustelideo', name: 'Mustelídeo', groups: [
      { id: 'lontras', name: 'Lontras', icon: '🦦', species: [
        'Lontra-gigante (Pteronura brasiliensis)',
        'Lontra-europeia (Lutra lutra)',
        'Lontra-do-mar (Enhydra lutris)',
        'Lontra-de-rio (Lontra canadensis)',
        'Lontra-de-pescoço-manchado (Hydrictis maculicollis)',
        'Lontra-do-congo (Aonyx congicus)',
        'Lontra-de-garras-pequenas-asiática (Aonyx cinereus)',
        'Lontra-de-nariz-peludo (Lutra sumatrana)',
      ]},
      { id: 'furoes_doninhas', name: 'Furões & Doninhas', icon: '🐾', species: [
        'Furão-europeu (Mustela putorius furo)',
        'Furão-de-pés-negros (Mustela nigripes)',
        'Doninha-comum (Mustela nivalis)',
        'Doninha-de-cauda-longa (Mustela frenata)',
        'Armiño / Estorinho (Mustela erminea)',
        'Vison-americano (Neovison vison)',
        'Vison-europeu (Mustela lutreola)',
      ]},
      { id: 'martas', name: 'Martas & Sable', icon: '🐾', species: [
        'Marta-europeia (Martes martes)',
        'Marta-americana (Martes americana)',
        'Marta-pescadora / Fisher (Pekania pennanti)',
        'Sable (Martes zibellina)',
      ]},
      { id: 'texugos', name: 'Texugos', icon: '🦡', species: [
        'Texugo-europeu (Meles meles)',
        'Texugo-americano (Taxidea taxus)',
        'Texugo-mel / Ratel (Mellivora capensis)',
      ]},
      { id: 'outros_mustelid', name: 'Outros Mustelídeos', icon: '🐾', species: [
        'Carcaju / Wolverine (Gulo gulo)',
        'Irara (Eira barbara)',
        'Grisão-maior (Galictis vittata)',
        'Zorilla / Striped Polecat (Ictonyx striatus)',
        'Líbia / Marbled Polecat (Vormela peregusna)',
      ]},
    ]},

    { id: 'roedor_coelho', name: 'Roedores & Lagomorfos', groups: [
      { id: 'coelhos_lebres', name: 'Coelhos & Lebres', icon: '🐇', species: [
        'Coelho-europeu (Oryctolagus cuniculus)',
        'Coelho-do-mato (Sylvilagus floridanus)',
        'Coelho-de-neve (Lepus americanus)',
        'Lebre-europeia (Lepus europaeus)',
        'Lebre-ártica (Lepus arcticus)',
        'Lebre-de-montanha (Lepus timidus)',
        'Pika-americana (Ochotona princeps)',
        'Pika-de-Daurian (Ochotona dauurica)',
      ]},
      { id: 'esquilos', name: 'Esquilos', icon: '🐿️', species: [
        'Esquilo-vermelho (Sciurus vulgaris)',
        'Esquilo-cinza (Sciurus carolinensis)',
        'Esquilo-gigante-indiano (Ratufa indica)',
        'Esquilo-voador-do-norte (Glaucomys sabrinus)',
        'Esquilo-listrado (Tamias striatus)',
      ]},
      { id: 'semiacuaticos', name: 'Semiacuáticos', icon: '🦫', species: [
        'Capivara (Hydrochoerus hydrochaeris)',
        'Castor-americano (Castor canadensis)',
        'Castor-europeu (Castor fiber)',
        'Nutria / Coypu (Myocastor coypus)',
      ]},
      { id: 'roedores_pequenos', name: 'Roedores Pequenos', icon: '🐭', species: [
        'Hamster-sírio (Mesocricetus auratus)',
        'Hamster-anão-russo (Phodopus sungorus)',
        'Gerbil-da-mongólia (Meriones unguiculatus)',
        'Ratazana-castanha (Rattus norvegicus)',
        'Camundongo-de-campo (Apodemus sylvaticus)',
      ]},
      { id: 'outros_roedores', name: 'Outros Roedores', icon: '🐾', species: [
        'Porco-espinho-africano (Hystrix cristata)',
        'Ouriço-europeu (Erinaceus europaeus)',
        'Ouriço-africano-de-orelha-longa (Hemiechinus aethiopicus)',
        'Chinchila (Chinchilla lanigera)',
        'Viscacha-das-planícies (Lagostomus maximus)',
        'Marmota-alpina (Marmota marmota)',
        'Paca (Cuniculus paca)',
        'Aguti (Dasyprocta leporina)',
        'Mara / Patagonian Cavy (Dolichotis patagonum)',
      ]},
    ]},

    { id: 'ungulado', name: 'Ungulado (Cascos)', groups: [
      { id: 'equideos', name: 'Equídeos', icon: '🐴', species: [
        'Cavalo-árabe (Equus ferus caballus — árabe)',
        'Cavalo-frisão (Equus ferus caballus — frísio)',
        'Cavalo-mustang (Equus ferus caballus — mustang)',
        'Zebra-das-planícies (Equus quagga)',
        'Zebra-de-montanha (Equus zebra)',
        'Zebra-de-Grévy (Equus grevyi)',
        'Jumento-africano-selvagem (Equus africanus)',
        'Onagro / Asno-asiático (Equus hemionus)',
      ]},
      { id: 'tapires_rinoceronte', name: 'Tapires & Rinocerontes', icon: '🦏', species: [
        'Tapir-malaio (Tapirus indicus)',
        'Tapir-americano (Tapirus terrestris)',
        'Tapir-andino (Tapirus pinchaque)',
        'Rinoceronte-branco (Ceratotherium simum)',
        'Rinoceronte-negro (Diceros bicornis)',
        'Rinoceronte-de-sumatra (Dicerorhinus sumatrensis)',
      ]},
      { id: 'cervos', name: 'Cervídeos', icon: '🦌', species: [
        'Veado-campeiro (Ozotoceros bezoarticus)',
        'Veado-do-pantanal (Blastocerus dichotomus)',
        'Alce-europeu (Alces alces alces)',
        'Alce-americano (Alces alces americanus)',
        'Caribu / Rena (Rangifer tarandus)',
        'Gamo-europeu (Dama dama)',
        'Girafa-reticulada (Giraffa reticulata)',
        'Okapi (Okapia johnstoni)',
      ]},
      { id: 'bovideo_antilope', name: 'Bovídeos & Antílopes', icon: '🐃', species: [
        'Búfalo-africano (Syncerus caffer)',
        'Bisão-americano (Bison bison)',
        'GNU-azul (Connochaetes taurinus)',
        'Impala (Aepyceros melampus)',
        'Gazela-de-Thompson (Eudorcas thomsonii)',
        'Antílope-sabre (Hippotragus niger)',
        'Orix-branco (Oryx leucoryx)',
        'Gerenuk (Litocranius walleri)',
        'Springbok (Antidorcas marsupialis)',
        'Cabra-montesa-alpina (Capra ibex)',
        'Argali (Ovis ammon)',
        'Lhama (Lama glama)',
        'Alpaca (Vicugna pacos)',
        'Guanaco (Lama guanicoe)',
      ]},
    ]},

    { id: 'ave', name: 'Ave', groups: [
      { id: 'rapinas', name: 'Rapinas Diurnas', icon: '🦅', species: [
        'Águia-calva (Haliaeetus leucocephalus)',
        'Águia-real (Aquila chrysaetos)',
        'Harpia (Harpia harpyja)',
        'Falcão-peregrino (Falco peregrinus)',
        'Falcão-sacre (Falco cherrug)',
        'Milhafre-preto (Milvus migrans)',
        'Águia-pescadora (Pandion haliaetus)',
        'Condor-dos-andes (Vultur gryphus)',
      ]},
      { id: 'corujas', name: 'Corujas', icon: '🦉', species: [
        'Coruja-das-neves (Bubo scandiacus)',
        'Coruja-real (Bubo bubo)',
        'Coruja-barriga-listrada (Strix varia)',
        'Coruja-de-celeiro (Tyto alba)',
        'Mocó / Coruja-buraqueira (Athene cunicularia)',
        'Mocho-galego (Athene noctua)',
      ]},
      { id: 'corvos_graias', name: 'Corvídeos', icon: '🐦‍⬛', species: [
        'Corvo-comum (Corvus corax)',
        'Corvo-americano (Corvus brachyrhynchos)',
        'Gralha-azul-brasileira (Cyanocorax caeruleus)',
        'Pega-comum (Pica pica)',
        'Gaio-azul (Cyanocitta cristata)',
      ]},
      { id: 'papagaios', name: 'Papagaios & Araras', icon: '🦜', species: [
        'Arara-azul (Anodorhynchus hyacinthinus)',
        'Arara-vermelha (Ara macao)',
        'Cacatua-rosa (Eolophus roseicapilla)',
        'Papagaio-charão (Amazona pretrei)',
      ]},
      { id: 'tropicais_coloridas', name: 'Aves Tropicais', icon: '🦚', species: [
        'Quetzal-resplandecente (Pharomachrus mocinno)',
        'Tucano-de-bico-listrado (Ramphastos vitellinus)',
        'Martim-pescador-gigante (Megaceryle maxima)',
        'Pavão-azul (Pavo cristatus)',
        'Pavão-branco (variante)',
        'Faisão-dourado (Chrysolophus pictus)',
        'Flamingo-rosa (Phoenicopterus roseus)',
      ]},
      { id: 'ratitas_aquaticas', name: 'Ratitas & Aquáticas', icon: '🐧', species: [
        'Avestruz (Struthio camelus)',
        'Emú (Dromaius novaehollandiae)',
        'Casuar (Casuarius casuarius)',
        'Kiwi (Apteryx australis)',
        'Pinguim-imperador (Aptenodytes forsteri)',
        'Pinguim-de-Magalhães (Spheniscus magellanicus)',
      ]},
    ]},

    { id: 'anfibio', name: 'Anfíbio', groups: [
      { id: 'sapos_bufonidae', name: 'Sapos (Bufonidae)', icon: '🐸', species: [
        'Sapo-comum (Bufo bufo)',
        'Sapo-cururu (Rhinella marina)',
        'Sapo-verde (Bufotes viridis)',
        'Sapo-de-Bufo-Alvarius (Incilius alvarius)',
        'Sapo-das-terras-áridas (Scaphiopus couchii)',
        'Goliath Frog / Sapo-golias (Conraua goliath)',
        'Surinam Toad / Sapo-pipinha (Pipa pipa)',
        'Sapo-borracha (Myobatrachus gouldii)',
      ]},
      { id: 'ras_arboreas', name: 'Rãs Arbóreas (Hylidae)', icon: '🐸', species: [
        'Rã-de-árvore-verde (Hyla arborea)',
        "Rã-de-árvore-branca / White's Treefrog (Litoria caerulea)",
        'Rã-de-árvore-vermelha / Red-eye Treefrog (Agalychnis callidryas)',
        'Rã-de-leite (Trachycephalus resinifictrix)',
        'Rã-de-folha (Cruziohyla calcarifer)',
      ]},
      { id: 'ras_venenosas', name: 'Rãs Venenosas (Dendrobatidae)', icon: '🐸', species: [
        'Rã-moranguinho (Oophaga pumilio)',
        'Rã-azul-venenosa (Dendrobates tinctorius)',
        'Rã-dourada-venenosa (Phyllobates terribilis)',
        'Rã-amarela-listrada (Dendrobates leucomelas)',
        'Rã-fantasma (Epipedobates tricolor)',
      ]},
      { id: 'ras_singulares', name: 'Rãs Singulares', icon: '🐸', species: [
        'Rã-de-vidro / Glass Frog (Centrolenidae)',
        'Rã-tomate (Dyscophus antongilii)',
        'Pacman Frog / Rã-de-chifres (Ceratophrys ornata)',
        'Rã-de-madeira (Rana sylvatica)',
        'Rã-mugidora / Bullfrog (Rana catesbeiana)',
        'Micrixalus (rã de dedos-de-flauta, Índia)',
      ]},
      { id: 'salamandras', name: 'Salamandras & Tritões', icon: '🦎', species: [
        'Salamandra-de-fogo (Salamandra salamandra)',
        'Salamandra-gigante-do-japão (Andrias japonicus)',
        'Salamandra-de-manchas-azuis (Ambystoma laterale)',
        'Tritão-marmorado (Triturus marmoratus)',
        'Tritão-vermelho (Notophthalmus viridescens)',
        'Ajolote / Axolote (Ambystoma mexicanum)',
        'Cecília-anel-de-ouro (Siphonops annulatus)',
      ]},
    ]},

    { id: 'reptil', name: 'Réptil', groups: [
      { id: 'lagartos_monitores', name: 'Lagartos & Monitores', icon: '🦎', species: [
        'Dragão-de-komodo (Varanus komodoensis)',
        'Monitor-do-nilo (Varanus niloticus)',
        'Monitor-de-Bengala (Varanus bengalensis)',
        'Bearded Dragon (Pogona vitticeps)',
        'Frilled Lizard (Chlamydosaurus kingii)',
        'Iguana-verde (Iguana iguana)',
        'Iguana-marinha (Amblyrhynchus cristatus)',
        'Basilisco-verde (Basiliscus plumifrons)',
        'Anolis-verde (Anolis carolinensis)',
        'Teiú-argentino (Salvator merianae)',
      ]},
      { id: 'camaleoes', name: 'Camaleões', icon: '🦎', species: [
        'Camaleão-veladeiro (Chamaeleo calyptratus)',
        'Camaleão-pantera (Furcifer pardalis)',
        'Camaleão-jackson (Trioceros jacksonii)',
        'Camaleão-de-parson (Calumma parsonii)',
      ]},
      { id: 'geckos', name: 'Geckos', icon: '🦎', species: [
        'Gecko-tokay (Gekko gecko)',
        'Gecko-leopardo (Eublepharis macularius)',
        'Gecko-satânico (Uroplatus phantasticus)',
        'Gecko-mourisco (Tarentola mauritanica)',
      ]},
      { id: 'cobras', name: 'Cobras (Serpentes)', icon: '🐍', species: [
        'Anaconda-verde (Eunectes murinus)',
        'Píton-reticulada (Malayopython reticulatus)',
        'Boa-constritor (Boa constrictor)',
        'Mamba-negra (Dendroaspis polylepis)',
        'Cascavel-diamante (Crotalus atrox)',
        'Coral-verdadeira (Micrurus corallinus)',
        'Cobra-rei (Ophiophagus hannah)',
        'Cobra-voadora (Chrysopelea paradisi)',
      ]},
      { id: 'crocodilianos', name: 'Crocodilianos', icon: '🐊', species: [
        'Crocodilo-do-nilo (Crocodylus niloticus)',
        'Crocodilo-marinho (Crocodylus porosus)',
        'Aligátor-americano (Alligator mississippiensis)',
        'Caimão-de-óculos (Caiman crocodilus)',
        'Gavial-do-ganges (Gavialis gangeticus)',
      ]},
      { id: 'tartarugas', name: 'Tartarugas & Tuatara', icon: '🐢', species: [
        'Tartaruga-verde (Chelonia mydas)',
        'Jabuti-da-amazônia (Chelonoidis denticulata)',
        'Tartaruga-de-couro (Dermochelys coriacea)',
        'Tuatara (Sphenodon punctatus)',
      ]},
    ]},

    { id: 'inseto_aracnideo', name: 'Insetos & Aracnídeos', groups: [
      { id: 'borboletas_mariposas', name: 'Borboletas & Mariposas', icon: '🦋', species: [
        'Borboleta-monarca (Danaus plexippus)',
        'Borboleta-morpho-azul (Morpho menelaus)',
        'Borboleta-asa-de-pássaro (Ornithoptera alexandrae)',
        'Borboleta-pavão (Aglais io)',
        'Mariposa-atlas (Attacus atlas)',
        'Mariposa-lunar (Actias luna)',
        'Mariposa-de-seda (Bombyx mori)',
        'Mariposa-cabeça-de-morte (Acherontia atropos)',
      ]},
      { id: 'abelhas_vespas', name: 'Abelhas & Vespas', icon: '🐝', species: [
        'Abelha-melífera (Apis mellifera)',
        'Abelha-mamangava (Bombus terrestris)',
        'Abelha-carpinteira (Xylocopa violacea)',
        'Vespa-alemã (Vespula germanica)',
        'Vespão-japonês (Vespa mandarinia)',
      ]},
      { id: 'formigas', name: 'Formigas', icon: '🐜', species: [
        'Formiga-correição (Eciton burchellii)',
        'Formiga-de-fogo (Solenopsis invicta)',
        'Formiga-cortadeira (Atta sp.)',
        'Formiga-rainha-leafcutter (Atta sexdens)',
      ]},
      { id: 'besouros', name: 'Besouros (Coleoptera)', icon: '🪲', species: [
        'Besouro-hércules (Dynastes hercules)',
        'Besouro-golias (Goliathus goliatus)',
        'Escaravelho-rinoceronte (Oryctes nasicornis)',
        'Besouro-atlas (Chalcosoma atlas)',
        'Escaravelho-sagrado (Scarabaeus sacer)',
        'Besouro-bombardeiro (Brachinus crepitans)',
      ]},
      { id: 'mantideos_falasmidos', name: 'Louva-a-deus & Bicho-paus', icon: '🦗', species: [
        'Louva-a-deus-flor (Hymenopus coronatus)',
        'Louva-a-deus-fantasma (Phyllocrania paradoxa)',
        'Louva-a-deus-de-Budwing (Parasphendale affinis)',
        'Bicho-pau-gigante (Phobaeticus chani)',
        'Bicho-folha (Phyllium giganteum)',
        'Grilo-do-campo (Gryllus campestris)',
        'Gafanhoto-do-deserto (Schistocerca gregaria)',
        'Libélula-imperador (Anax imperator)',
        'Vaga-lume (Photinus pyralis)',
        'Joaninha-de-sete-pontos (Coccinella septempunctata)',
      ]},
      { id: 'aracnideos', name: 'Aracnídeos', icon: '🕷️', species: [
        'Tarântula-rosada (Grammostola rosea)',
        'Tarântula-azul-de-singapura (Orphnaecus sp.)',
        'Aranha-viúva-negra (Latrodectus mactans)',
        'Aranha-caranguejo-amarela (Misumena vatia)',
        'Aranha-lobo (Hogna carolinensis)',
        'Aranha-pavão (Maratus volans)',
        'Escorpião-imperador (Pandinus imperator)',
        'Escorpião-do-deserto (Androctonus australis)',
        'Pseudoescorpião (Chelifer cancroides)',
        'Centopeia-gigante-peruana (Scolopendra gigantea)',
        'Piolho-de-cobra-gigante (Archispirostreptus gigas)',
      ]},
    ]},

    { id: 'aquatico', name: 'Aquático', groups: [
      { id: 'tubaroes', name: 'Tubarões', icon: '🦈', species: [
        'Tubarão-branco (Carcharodon carcharias)',
        'Tubarão-baleia (Rhincodon typus)',
        'Tubarão-martelo (Sphyrna lewini)',
        'Tubarão-tigre (Galeocerdo cuvier)',
        'Tubarão-touro (Carcharhinus leucas)',
        'Tubarão-azul (Prionace glauca)',
        'Tubarão-fox (Alopias vulpinus)',
      ]},
      { id: 'cetaceos', name: 'Cetáceos (Baleias & Golfinhos)', icon: '🐬', species: [
        'Orca (Orcinus orca)',
        'Golfinho-nariz-de-garrafa (Tursiops truncatus)',
        'Golfinho-listrado (Stenella coeruleoalba)',
        'Baleia-azul (Balaenoptera musculus)',
        'Cachalote (Physeter macrocephalus)',
        'Narval (Monodon monoceros)',
        'Beluga (Delphinapterus leucas)',
        'Boto-rosa (Inia geoffrensis)',
        'Boto-tucuxi (Sotalia fluviatilis)',
        'Baleia-jubarte (Megaptera novaeangliae)',
      ]},
      { id: 'pinipedes', name: 'Pinípedes (Focas & Leões-marinhos)', icon: '🦭', species: [
        'Leão-marinho-da-califórnia (Zalophus californianus)',
        'Foca-harp (Pagophilus groenlandicus)',
        'Foca-elefante (Mirounga leonina)',
        'Morsa (Odobenus rosmarus)',
        'Dugongo (Dugong dugon)',
        'Peixe-boi-amazônico (Trichechus inunguis)',
      ]},
      { id: 'outros_aquaticos', name: 'Outros Aquáticos', icon: '🐙', species: [
        'Arraia-manta (Manta birostris)',
        'Arraia-elétrica (Torpedo marmorata)',
        'Polvo-gigante-do-pacífico (Enteroctopus dofleini)',
        'Lula-gigante (Architeuthis dux)',
        'Caranguejo-rei-do-alaska (Paralithodes camtschaticus)',
        'Cavalo-marinho-barrigudo (Hippocampus abdominalis)',
        'Peixe-palhaço (Amphiprion ocellaris)',
        'Peixe-balão (Diodon hystrix)',
      ]},
    ]},

    { id: 'outros_mamiferos', name: 'Outros Mamíferos', groups: [
      { id: 'marsupiais', name: 'Marsupiais & Monotremados', icon: '🦘', species: [
        'Canguru-vermelho (Macropus rufus)',
        'Canguru-cinza (Macropus giganteus)',
        'Ualabí-de-pescoço-vermelho (Macropus rufogriseus)',
        'Coala (Phascolarctos cinereus)',
        'Ornitorrinco (Ornithorhynchus anatinus)',
        'Equidna-de-bico-curto (Tachyglossus aculeatus)',
        'Gambá-da-virgínia (Didelphis virginiana)',
      ]},
      { id: 'morcegos', name: 'Morcegos (Quirópteros)', icon: '🦇', species: [
        'Morcego-vampiro (Desmodus rotundus)',
        'Raposa-voadora-gigante (Pteropus vampyrus)',
        'Raposa-voadora-de-cauda-peluda (Pteropus dasymallus)',
        'Morcego-orelhão (Plecotus auritus)',
      ]},
      { id: 'carnivoros_misc', name: 'Carnívoros Diversos', icon: '🐾', species: [
        'Guaxinim (Procyon lotor)',
        'Quati (Nasua nasua)',
        'Hiena-manchada (Crocuta crocuta)',
        'Hiena-listrada (Hyaena hyaena)',
        'Suricato (Suricata suricatta)',
        'Civeta-africana (Civettictis civetta)',
        'Genet-manchada (Genetta genetta)',
        'Mangosta-anã (Helogale parvula)',
        'Fossa (Cryptoprocta ferox)',
        'Pangolim-da-china (Manis pentadactyla)',
        'Aardvark / Oricteropo (Orycteropus afer)',
      ]},
      { id: 'primatas', name: 'Primatas', icon: '🦍', species: [
        'Macaco-aranha (Ateles fusciceps)',
        'Macaco-prego (Sapajus apella)',
        'Mandril (Mandrillus sphinx)',
        'Gorila-das-montanhas (Gorilla beringei beringei)',
        'Chimpanzé (Pan troglodytes)',
        'Bonobo (Pan paniscus)',
        'Orangotango-de-bornéu (Pongo pygmaeus)',
        'Gibão-de-mãos-brancas (Hylobates lar)',
        'Lêmure-índri (Indri indri)',
        'Lêmure-preto-e-branco (Varecia variegata)',
      ]},
      { id: 'proboscideos', name: 'Elefantes', icon: '🐘', species: [
        'Elefante-africano (Loxodonta africana)',
        'Elefante-asiático (Elephas maximus)',
      ]},
    ]},

  ]},

  // ═══════════════════════════════════════════════════════════
  { id: 'mitologica', name: 'Mitológica', icon: '🐉', families: [

    { id: 'dragao', name: 'Dragão', groups: [
      { id: 'dragoes_ocidentais', name: 'Dragões Ocidentais', icon: '🐉', species: [
        'Dragão-europeu clássico',
        'Dragão-de-chamas (Fire Drake)',
        'Dragão-de-gelo (Frost Drake)',
        'Wyvern',
        'Lindworm',
        'Drake terrestre',
        'Drake alado',
      ]},
      { id: 'dragoes_orientais', name: 'Dragões Orientais', icon: '🐲', species: [
        'Ryū (Dragão japonês)',
        'Lóng / Lung (Dragão chinês)',
        'Imugi (Dragão coreano)',
        'Nāga (Dragão-serpente hinduísta)',
        'Nāgarāja (Rei-Naga)',
        'Bakunawa (Dragão-serpente filipino)',
      ]},
      { id: 'dragoes_elementais', name: 'Dragões Elementais', icon: '⚡', species: [
        'Dragão-do-trovão',
        'Dragão-da-tempestade',
        'Dragão-do-veneno',
        'Dragão-das-trevas (Shadow Dragon)',
        'Dragão-da-luz (Light Dragon)',
        'Sea Serpent / Serpente-marinha',
        'Zmey (dragão eslavo de três cabeças)',
        'Vritra (serpente védica)',
      ]},
    ]},

    { id: 'demonio', name: 'Demoníaca', groups: [
      { id: 'demonios_todos', name: 'Criaturas Demoníacas', icon: '😈', species: [
        'Hellhound',
        'Demon Wolf (Lobo demoníaco)',
        'Demon Fox / Youko maligno',
        'Oni (demônio japonês)',
        'Gárgula clássica',
        'Demônio-de-chamas',
        'Succubus Furry',
        'Incubus Furry',
        'Cambion (meio-demônio)',
        'Nuckelavee (demônio escocês)',
        'Wendigo (espírito devorador)',
        'Rakshasa (demônio hindu)',
      ]},
    ]},

    { id: 'anjo', name: 'Angelical', groups: [
      { id: 'anjos_todos', name: 'Criaturas Angelicais', icon: '👼', species: [
        'Angel Wolf',
        'Angel Fox',
        'Angel Dragon',
        'Anjo Caído (Fallen Angel)',
        'Serafim Animal',
        'Querubim Animal',
        'Anjo-fênix',
      ]},
    ]},

    { id: 'espirito', name: 'Espírito / Yokai', groups: [
      { id: 'yokai_japones', name: 'Yokai Japoneses', icon: '🦊', species: [
        'Kitsune (raposa de 9 caudas)',
        'Okami (lobo-espírito)',
        'Bakeneko (gato espectral)',
        'Tanuki (guaxinim mágico)',
        'Nekomata (gato de 2 caudas)',
        'Tengu (corvo guerreiro)',
        'Nue (quimera japonesa)',
        'Raijuu (besta do trovão)',
        'Inugami (espírito-cão)',
        'Shisa (leão-guardião okinawano)',
      ]},
      { id: 'espirito_mundial', name: 'Espíritos Mundiais', icon: '✨', species: [
        'Kirin / Qilin',
        'Baku (devorador de sonhos)',
        'Fenrir (lobo nórdico)',
        'Sleipnir (cavalo de 8 patas)',
        'Hakutaku (besta sábia chinesa)',
      ]},
    ]},

    { id: 'quimera_fantasia', name: 'Fantasia Clássica', groups: [
      { id: 'quimeras_classicas', name: 'Quimeras & Criaturas Clássicas', icon: '🦄', species: [
        'Grifo',
        'Hipogrifo',
        'Pegasus',
        'Unicórnio',
        'Alicórnio (Unicórnio Alado)',
        'Quimera (leão+cabra+serpente)',
        'Fênix',
        'Mantícora',
        'Basilisco',
        'Cocatriz',
        'Kraken',
        'Hidra',
        'Licantropo (Werewolf)',
        'Esfinge',
        'Lamassu (boi-alado assírio)',
        'Thunderbird',
        'Roc (gigantesca ave)',
        'Peryton (cervo alado)',
      ]},
    ]},

    { id: 'vazio', name: 'Void / Cósmico', groups: [
      { id: 'criaturas_void', name: 'Criaturas do Vazio', icon: '🌑', species: [
        'Void Cat',
        'Void Wolf',
        'Shadow Beast',
        'Cosmic Beast',
        'Eldritch Horror Animal',
        'Star Creature',
        'Abyssal Shark',
        'Nebula Fox',
      ]},
    ]},

  ]},

  // ═══════════════════════════════════════════════════════════
  { id: 'tecnologica', name: 'Tecnológica', icon: '🤖', families: [

    { id: 'original_tech', name: 'Original Species Tech', groups: [
      { id: 'os_tech_todas', name: 'Espécies Tech Originais', icon: '🤖', species: [
        'Protogen',
        'Primagen',
        'Synth',
        'Ampwave',
        'Wickerbeast-Tech',
        'Protodrake',
      ]},
    ]},

    { id: 'ciborgue', name: 'Ciborgue (Animal Modificado)', groups: [
      { id: 'ciborgues_todos', name: 'Ciborgues', icon: '⚙️', species: [
        'Cyber Canine',
        'Cyber Feline',
        'Cyber Dragon',
        'Cyber Shark',
        'Cyber Avian',
        'Cyber Ursine',
        'Cyber Sergal',
        'Biomech Insect',
      ]},
    ]},

    { id: 'androide', name: 'Androide / Robô', groups: [
      { id: 'androides_todos', name: 'Andróides & Holo', icon: '💡', species: [
        'Android Animal',
        'Mecha Beast',
        'Drone Furry',
        'Holo-Fox',
        'Holo-Dragon',
        'Holo-Wolf',
        'Nanoswarm Beast',
      ]},
    ]},

  ]},

  // ═══════════════════════════════════════════════════════════
  { id: 'original_species', name: 'Original Species (OS)', icon: '✨', families: [

    { id: 'os_dragao', name: 'Inspiradas em Dragões', groups: [
      { id: 'os_dragao_todas', name: 'Original Species — Dragões', icon: '🐉', species: [
        'Dutch Angel Dragon (DAD)',
        'Nardoragon',
        'Drekkubus',
        'Wickerbeast',
        'Crystalwing Dragon',
        'Dracat',
      ]},
    ]},

    { id: 'os_mamifero', name: 'Inspiradas em Mamíferos', groups: [
      { id: 'os_mamifero_todas', name: 'Original Species — Mamíferos', icon: '⭐', species: [
        'Sergal',
        'Novabeast',
        'Rexouium',
        'Vantablack (OS wolf-like)',
        'Noxis',
        'Cerberumon',
        'Drakehound',
        'Florox',
      ]},
    ]},

    { id: 'os_aquatico_ave', name: 'Outras OS', groups: [
      { id: 'os_outras_todas', name: 'Original Species — Outras', icon: '🌊', species: [
        'Manokit',
        'Avali',
        'Chimereon',
        'Daemon',
        'Griffia',
        'Okamari',
      ]},
    ]},

  ]},

  // ═══════════════════════════════════════════════════════════
  { id: 'hibrida', name: 'Híbrida', icon: '🧬', families: [

    { id: 'hibrido_famoso', name: 'Híbridos Clássicos', groups: [
      { id: 'hibrido_classico_todos', name: 'Híbridos Clássicos da Comunidade', icon: '🧬', species: [
        'Folf (Raposa + Lobo)',
        'Cabbit (Gato + Coelho)',
        'Wolxiger (Lobo + Tigre)',
        'Jackalope (Coelho + Chifres de Cervo)',
        'Dragolf (Dragão + Lobo)',
        'Sharktiger (Tubarão + Tigre)',
        'Foxdragon (Raposa + Dragão)',
        'Gryphon Wolf (Grifo + Lobo)',
      ]},
    ]},

    { id: 'hibrido_custom', name: 'Híbridos Customizados', groups: [
      { id: 'hibrido_custom_todos', name: 'Híbridos Customizados', icon: '🔀', species: [
        'Canino-Felino',
        'Dragão-Canino',
        'Ave-Felino',
        'Tubadrão (Tubarão + Dragão)',
        'Quimera Customizada',
        'Inseto-Humanoide',
        'Reptil-Mamífero',
        'Aquático-Terrestre',
      ]},
    ]},

  ]},
];


const DEFAULT_FURRY_SUBSPECIES = {
  // Domésticos
  'Gato Doméstico (Felis catus)': [
    'Vira-lata (SRD)','Persa','Siamês','Maine Coon','Sphynx','Bengal','Ragdoll',
    'British Shorthair','Angorá Turco','Munchkin','Scottish Fold','Russian Blue',
    'Norwegian Forest Cat','Savannah','Chausie','Bombay','Burmês','Abissínio',
    'Devon Rex','Cornish Rex','Tonkinês','Birmanês','Pixiebob',
  ],
  'Cão Doméstico (Canis lupus familiaris)': [
    'Vira-lata Caramelo','Labrador','Husky Siberiano','Pastor Alemão','Shiba Inu',
    'Poodle','Border Collie','Bulldog Inglês','Chihuahua','Corgi Galês',
    'Golden Retriever','Akita Inu','Samoieda','Malamute do Alasca','Chow Chow',
    'Dobermann','Rottweiler','Dálmata','Boxer','Bernese Mountain Dog',
    'Cavalier King Charles Spaniel','Basenji','Borzói','Greyhound','Shar-Pei',
  ],
  'Cavalo-árabe (Equus ferus caballus — árabe)': [
    'Puro-Sangue Árabe','Puro-Sangue Inglês','Frísio','Mustang','Quarto de Milha',
    'Andaluz','Appaloosa','Lusitano','Mangalarga','Pônei Shetland','Paint Horse',
  ],
  'Coelho-europeu (Oryctolagus cuniculus)': [
    'Angorá','Lop (Orelha Caída)','Rex','Holandês','Mini Lion','Vira-lata',
    'Lionhead','Dutch','Holland Lop','Mini Rex','English Spot','Flemish Giant',
  ],
  // Lobos — subespécies geográficas
  'Lobo-cinzento (Canis lupus)': [
    'Lobo-da-europa (C. l. lupus)',
    'Lobo-de-Mackenzie (C. l. occidentalis)',
    'Timber Wolf (C. l. lycaon)',
    'Arctic Wolf (C. l. arctos)',
    'Tundra Wolf (C. l. albus)',
    'Great Plains Wolf (C. l. nubilus)',
    'Lobo-de-Yukon (C. l. pambasileus)',
    'Lobo-da-índia (C. l. pallipes)',
    'Lobo-iraniano (C. l. cubanensis)',
    'Lobo-árabe (C. l. arabs)',
    'Lobo-tibetano (C. l. filchneri)',
    'Lobo-da-mongólia (C. l. chanco)',
    'Melanístico (pelagem preta)',
    'Leucístico (pelagem branca)',
    'Albino (olhos vermelhos)',
  ],
  'Lobo-de-Maned / Guará (Chrysocyon brachyurus)': [
    'Padrão tawny-dourado','Variante de pelagem escura','Juvenil',
  ],
  // Ursos
  'Urso-pardo (Ursus arctos arctos)': [
    'Urso-grizzly (U. a. horribilis)',
    'Urso-kodiak (U. a. middendorffi)',
    'Urso-de-Kamchatka (U. a. beringianus)',
    'Urso-sírio (U. a. syriacus)',
    'Urso-himalaia (U. a. isabellinus)',
    'Urso-de-Gobi (U. a. gobiensis)',
    'Kermode / Urso-espírito (U. a. kermodei)',
    'Urso-manchuriano (U. a. manchuricus)',
  ],
  'Urso-negro-americano (Ursus americanus)': [
    'Black Bear padrão (preto)','Urso-espírito-branco (Kermode)','Blue Bear (Glacier Bear)',
    'Cinnamon Bear (marrom-canela)','Blonde Bear (dourado)','Urso-da-flórida',
  ],
  // Tigres — subespécies
  'Tigre-de-bengala (Panthera tigris tigris)': [
    'Tigre-de-bengala padrão','Tigre-branco (recessivo)','Tigre-dourado (variante)',
  ],
  'Tigre-siberiano (Panthera tigris altaica)': [
    'Tigre-siberiano padrão','Tigre-do-amur (linhagem menor)',
  ],
  // Rãs Venenosas — morfos
  'Rã-moranguinho (Oophaga pumilio)': [
    'Morfo-vermelho (Almirante)','Morfo-azul-jean','Morfo-La Gruta (amarelo-preto)',
    'Morfo-bastimentos (raro)','Morfo-popa (laranja sólido)','Morfo-Almirante (Bocas del Toro)',
  ],
  'Rã-azul-venenosa (Dendrobates tinctorius)': [
    'Azul-patricia','Citronela','Banded','Oyapok','Powder Blue','Yellow-back','Cobalt',
  ],
  // Gecko leopardo — morfos
  'Gecko-leopardo (Eublepharis macularius)': [
    'High Yellow','Tangerine','Albino (Tremper)','Albino (Bell)','Albino (Rainwater)',
    'Blizzard','Enigma','Jungle','Eclipse','Carrot Tail','Super Hypo',
  ],
  // Bearded Dragon — morfos
  'Bearded Dragon (Pogona vitticeps)': [
    'Normal/Standart','Hypo','Trans (Translucent)','Leatherback','Silkback',
    'Dunner','Zero (albino-like)','Witblits (sem padrão)','German Giant',
  ],
};

// Gera uma cor consistente a partir de um texto (para os chips/cards do wizard)
function furryColorFor(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return SEGMENT_PALETTE[hash % SEGMENT_PALETTE.length];
}

// Etapa 6 — Características físicas e partes visuais completas (Corpo, Rosto, Apêndices, Cores, Roupas)
const DEFAULT_FURRY_TRAITS = {
  // ── Estrutura & Porte ──
  morphology: { section: 'structure', label: 'Morfologia Corporal', icon: '🧍', options: [
    'Esguio e alongado', 'Compacto e baixo', 'Atlético e definido', 'Robusto e pesado',
    'Volumoso e arredondado', 'Esbelto e elegante', 'Desproporcional e monstruoso', 'Segmentado e modular',
  ]},
  height: { section: 'structure', label: 'Estatura & Altura', icon: '📏', options: [
    'Pequeno / Baixo e Ágil', 'Estatura Média Proporcional', 'Alto e Esguio', 'Alto e Musculoso',
    'Grande e Imponente', 'Colossal / Titânico',
  ]},
  locomotion: { section: 'structure', label: 'Locomoção e Postura', icon: '🐾', options: [
    'Plantígrado', 'Digitígrado', 'Ungulígrado', 'Bípede',
    'Quadrúpede', 'Hexápode', 'Nadador', 'Voador', 'Rastejante',
  ]},
  extremities: { section: 'structure', label: 'Mãos, Pés & Extremidades', icon: '🖐️', options: [
    'Patas com almofadas', 'Cascos', 'Garras afiadas', 'Mãos manipuladoras',
    'Pinças', 'Tentáculos', 'Nadadeiras',
  ]},
  proportions: { section: 'structure', label: 'Proporções Anatômicas', icon: '📐', options: [
    'Proporções equilibradas', 'Cabeça grande', 'Pernas longas', 'Pescoço curto',
    'Cauda desproporcional', 'Braços alongados', 'Pescoço longo', 'Tronco curto e pernas longas',
  ]},

  // ── Cabeça, Rosto & Olhos ──
  headMuzzle: { section: 'head', label: 'Cabeça e Focinho', icon: '🐺', options: [
    'Cabeça arredondada', 'Cabeça triangular', 'Cabeça alongada', 'Cabeça achatada',
    'Focinho curto e largo', 'Focinho longo e fino', 'Mandíbula profunda', 'Bico, rostro ou quelíceras',
  ]},
  ears: { section: 'head', label: 'Orelhas', icon: '👂', options: [
    'Arredondadas', 'Pontudas Eretas', 'Caídas (Lop)', 'Longas', 'Pequenas',
    'Tufadas (com pelos)', 'Emplumadas', 'Discretas/Quase Humanas', 'Ausência de orelhas externas',
  ]},
  maneHair: { section: 'head', label: 'Juba, Crina ou Cabelo', icon: '💇', options: [
    'Pelagem uniforme (Sem juba)', 'Juba leonina cheia e majestosa', 'Crina longa esvoaçante',
    'Topete curto estilizado', 'Moicano felpudo / punk', 'Tranças adornadas',
    'Cabelo longo anime/kemono', 'Franja estilizada sobre o olho', 'Tufo volumoso entre orelhas',
  ]},
  facialEyes: { section: 'head', label: 'Formato dos Olhos & Pupilas', icon: '👁️', options: [
    'Olhos redondos e grandes', 'Olhos amendoados', 'Olhos estreitos / fenda',
    'Pupilas redondas', 'Pupilas verticais (fenda felina/réptil)', 'Pupilas horizontais (caprinas)',
    'Olhos compostos', 'Olhos múltiplos', 'Olhos sem pupilas (brancos/místicos)',
    'Antenas sensoriais', 'Presas expostas de sabre', 'Bigodes ou cerdas faciais',
  ]},
  eyeColor: { section: 'head', label: 'Cor dos Olhos & Heterocromia', icon: '✨', options: [
    'Dourados / Âmbar reluzente', 'Azul Celeste / Ciano', 'Verde Esmeralda vívido',
    'Vermelho Carmesim / Rubi', 'Violeta / Ametista', 'Negros Profundos / Ônix',
    'Heterocromia (Azul e Dourado)', 'Heterocromia (Verde e Vermelho)',
    'Brancos Místicos / Prateados', 'Bicolores (Degradê na íris)',
  ]},

  // ── Apêndices, Chifres, Asas & Cauda ──
  horns: { section: 'appendages', label: 'Chifres & Galhadas', icon: '🦌', options: [
    'Sem Chifres', 'Par de Chifres Pequenos', 'Chifres Grandes Curvos (Carneiro)',
    'Chifres Longos Espiralados (Antílope)', 'Chifre Único Frontal (Unicórnio)',
    'Galhada Ramificada (Cervo/Alce)', 'Chifres Dracônicos com Espinhos', 'Chifre de Besouro / Pinça',
  ]},
  wings: { section: 'appendages', label: 'Asas', icon: '🪽', options: [
    'Sem Asas', 'Asas Emplumadas de Águia / Anjo', 'Asas Membranosas de Dragão / Morcego',
    'Asas de Fada / Inseto Translúcidas', 'Asas Emplumadas Gigantescas',
    'Asas Vestigiais Curtas', 'Asas Biomecânicas / Cibernéticas', 'Asas Espirituais de Energia',
  ]},
  tail: { section: 'appendages', label: 'Cauda', icon: '🦊', options: [
    'Longa e Fina', 'Grossa e Peluda', 'Curta (Coto)', 'Em Leque (Pluma)',
    'Preênsil', 'Escamosa', 'Sem Cauda', 'Múltiplas Caudas (Kitsune)',
  ]},
  ornamentalStructures: { section: 'appendages', label: 'Estruturas & Apêndices Extras', icon: '👑', options: [
    'Ausência de apêndices extras', 'Espinhos dorsais', 'Barbatanas dorsais/laterais',
    'Papadas coloridas', 'Barbilhões aquáticos', 'Nadadeiras caudais extras',
    'Tentáculos secundários', 'Cristas cefálicas',
  ]},
  ornamentShape: { section: 'appendages', label: 'Formato dos Apêndices', icon: '📐', options: [
    'Não aplicável (Sem apêndices)', 'Curvo', 'Reto', 'Ramificado', 'Em leque',
    'Serrilhado', 'Espiralado', 'Achatado',
  ]},

  // ── Cobertura, Pele, Cores & Marcas ──
  bodyCoverage: { section: 'skin', label: 'Cobertura Corporal & Textura', icon: '🛡️', options: [
    'Pelagem curta e lisa', 'Pelagem longa e fofa', 'Dupla camada densa',
    'Penas curtas e cerdas', 'Plumagem exuberante', 'Escamas lisas', 'Escamas rugosas e queratinizadas',
    'Quitina rígida', 'Couro espesso', 'Carapaça segmentada', 'Pele translúcida',
    'Cristais ou placas minerais', 'Superfície metálica ou biomecânica',
  ]},
  colorPatterns: { section: 'skin', label: 'Distribuição de Cores & Padrões', icon: '🎨', options: [
    'Cor uniforme sólida', 'Dorso e ventre contrastantes', 'Listras marcadas',
    'Manchas / Rosetas', 'Gradientes suaves', 'Pontas de outra cor (patas/orelhas/cauda)',
    'Máscara facial marcante', 'Marcas simétricas geométricas', 'Padrões irregulares caóticos',
    'Áreas luminescentes delimitadas',
  ]},
  bodyMarks: { section: 'skin', label: 'Cicatrizes, Marcas & Tatuagens', icon: '⭐', options: [
    'Sem marcas especiais', 'Cicatriz de garra no focinho/olho', 'Cicatrizes múltiplas de batalha',
    'Tatuagens tribais rúnicas', 'Marcas de tinta bioluminescente', 'Pintura facial de guerra',
    'Manchas naturais bicolores (Vitiligo animal)', 'Marcas de fogo / Queimaduras mágicas',
  ]},
  visualEffects: { section: 'skin', label: 'Fenômenos Especiais & Magia Visual', icon: '✨', options: [
    'Ausência de efeitos sobrenaturais', 'Bioluminescência suave', 'Emissão de calor e brasas',
    'Geada ou cristais de gelo', 'Eletricidade e estática', 'Fumaça ou névoa etérea',
    'Energia arcana pulsante', 'Transparência parcial fantasmagórica', 'Mimetismo ou camuflagem ativa',
  ]},
  pigmentation: { section: 'skin', label: 'Pigmentação & Condição Genética', icon: '🧬', options: [
    'Pigmentação comum da espécie', 'Albino (Branco total + olhos vermelhos/rosa)',
    'Melânico (Preto total ou quase)', 'Leucístico (Branco sem afectar olhos)',
    'Malhado (Calico — manchas tricolor)', 'Raiado (Tigrado — listras escuras)',
    'Manchado / Pintado (bicolor irregular)', 'Arco-íris / Cromático (fantasia)',
    'Metálico (reflexo dourado, prateado ou cobre)', 'Pastel desbotado',
    'Bioluminescente (pele ou pelo que brilha)', 'Vitiligo ou despigmentação parcial',
  ]},

  // ── Roupas, Acessórios & Estágio ──

  clothingCategory: { section: 'gear', label: 'Categoria de Vestuário & Moda', icon: '👘', options: [
    'Moda Urbana & Streetwear',
    'Elegante & Sofisticada',
    'Romântica, Delicada & Fofa',
    'Gótica, Punk & Alternativa',
    'Natural, Campestre & Boêmia',
    'Futurista & Tecnológica',
    'Retrô, Vintage & Histórica',
    'Esportiva & Atividades',
    'Maximalista & Cores Vivas',
    'Moda Japonesa & Asiática',
    'Natural / Pelagem',
  ]},
  clothingStyle: { section: 'gear', label: 'Estilo de Roupa', icon: '👗', options: [
    'Natural / Pelagem (Sem Roupas)',
  ]},
  accessories: { section: 'gear', label: 'Acessórios Marcantes', icon: '💍', options: [
    'Nenhum acessório', 'Óculos redondos / óculos escuros', 'Piercings múltiplos nas orelhas',
    'Coleira / Gargantilha com pingente rúnico', 'Bandana colorida no pescoço',
    'Luvas sem dedos / Munhequeiras de couro', 'Cinto de utilidades com bolsas e frascos',
    'Anéis e talismãs presos aos chifres/garras',
  ]},
  dimorphism: { section: 'gear', label: 'Sexo & Dimorfismo Visual (Opcional)', icon: '⚧️', options: [
    'Sem dimorfismo aparente / Opcional', 'Cristas diferenciadas ou pronunciadas',
    'Estruturas ornamentais marcantes', 'Dimorfismo de porte (notavelmente maior)',
    'Dimorfismo de porte (notavelmente menor e grácil)', 'Plumagem ou pelagem dimórfica de corte',
    'Caninos ou presas aumentados',
  ]},
  lifeStage: { section: 'gear', label: 'Idade & Estágio de Vida (Opcional)', icon: '⏳', options: [
    'Não especificado / Opcional', 'Filhote / Recém-nascido', 'Juvenil',
    'Jovem Adulto', 'Adulto pleno', 'Ancião / Venerável', 'Larva', 'Ninfa', 'Metamórfico em transição',
  ]},
};

// ── Banco de Dados de Categorias e Estilos de Vestuário & Moda ──
const FURRY_CLOTHING_DATABASE = {
  'Moda Urbana & Streetwear': [
    'Streetwear (Cultura urbana clássica, hoodies & baggy denim)',
    'Y2K (Futurismo pop anos 2000)',
    'Gorpcore (Outdoor técnico no cotidiano)',
    'Techwear (Funcionalidade urbana futurista)',
    'Indie Sleaze (Cena indie anos 2000 & vintage)',
    'Blokecore (Camisas retrô & casual britânico)',
    'Skater (Largo, confortável & streetwear)',
    'McBling (Veludo, strass & logos 2000s)',
    'Hypebeast (Marcas urbanas de luxo & sneakers)',
    'Street Goth (Sobreposição escura & botas pesadas)',
    'Normcore (Básico, neutro & despretensioso)',
    'Blokette (Camisa esportiva com toques delicados)',
    'Scumbro (Mix irreverente de estampas e streetwear)',
    'Skate Punk (Jeans rasgado, flanela & lona)',
    'Streetwear Japonês (Harajuku urbano & oversized)',
  ],
  'Elegante & Sofisticada': [
    'Office Siren (Corporativo sensual & estruturado)',
    'Old Money (Clássico aristocrático & tecidos nobres)',
    'Dark Academia (Acadêmico vintage & sombrio)',
    'Quiet Luxury (Luxo minimalista sem logotipos)',
    'Preppy (Universitário clássico & esportivo)',
    'Corporate Chic (Alfaiataria moderna & ternos)',
    'Light Academia (Camisas claras, linho & tons suaves)',
    'Mob Wife (Casacos volumosos, couro & joias marcantes)',
    'Clean Girl (Cortes retos, minimalista & neutro)',
    'Librarian Chic (Cardigãs, saias midi & sapatos vintage)',
    'Business Casual (Chinos, blazers & formal despojado)',
    'Heritage Style (Tweed britânico, xadrez & botas de couro)',
    'Sloane Ranger (Aristocracia clássica inglesa)',
  ],
  'Romântica, Delicada & Fofa': [
    'Coquette (Laços, rendas & romantismo delicado)',
    'Balletcore (Tule, collants, cardigãs & sapatilhas)',
    'Fairy Kei (Pastel nostálgico 80s/90s & fofura)',
    'Decora Kei (Maximalismo de presilhas, laços & cor)',
    'Princesscore (Mangas bufantes, corpetes & realeza)',
    'Gothic Lolita (Vestidos vitorianos escuros estruturados)',
    'Soft Girl (Tons pastel, cardigãs & visual meigo)',
    'Dollette (Estilo boneca com acabamento polido)',
    'Hime Gyaru (Princesa exagerada com babados e laços)',
    'Yume Kawaii (Fofura onírica com toques etéreos)',
    'Angelcore (Branco, asas, pérolas & estética celestial)',
    'Lovecore (Corações, tons de rosa/vermelho & romance)',
    'Shoujo Kei (Inspirado em heroínas clássicas de anime)',
    'Larme Kei (Doçura moderna e melancólica)',
    'Mori Kei Romântico (Camadas rústicas com rendas)',
    'Cottage Lolita (Silhueta Lolita em estampas campestres)',
  ],
  'Gótica, Punk & Alternativa': [
    'Romantic Goth (Veludo, rendas, corpetes & vampírico)',
    'Punk (Jaqueta de couro, tachas, patches & xadrez)',
    'Grunge (Flanela desgastada, jeans rasgado & botas)',
    'Cyber Goth (PVC, plataformas industriais & neon)',
    'Whimsigoth (Místico, veludo, luas & inspiração 90s)',
    'Pastel Goth (Preto contrastando com mechas e tons pastel)',
    'Mall Goth (Visual alternativo anos 2000, correntes & spikes)',
    'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)',
    'Scene (Cores elétricas, estampas ousadas & maximalismo)',
    'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)',
    'Rivethead (Industrial pesado, calças utilitárias & coturnos)',
    'Visual Kei (Alfaiataria dramática teatral & rock japonês)',
    'Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)',
    'Fairy Grunge (Sobreposições escuras com elementos da floresta)',
  ],
  'Natural, Campestre & Boêmia': [
    'Cottagecore (Vestidos florais, aventais & vida bucólica)',
    'Boho Chic (Franjas, batas, crochê & tecidos fluidos)',
    'Mori Kei (Estilo menina da floresta, camadas & gaze)',
    'Coastal Grandmother (Linho fresco, tricô & elegância praiana)',
    'Goblincore (Tons terrosos, remendos & clima de bosque rústico)',
    'Fairycore (Mangas transparentes, elementos botânicos & fluidez)',
    'Forestcore (Tons de musgo, casacos quentes & exploração)',
    'Granola (Fleece, sandálias outdoor & tecidos ecológicos)',
    'Farmcore (Macacões, jeans rústico & utilitário rural)',
    'Bloomcore (Estampas botânicas vibrantes & flores)',
    'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)',
    'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)',
    'Coconut Girl (Visual tropical 2000s, miçangas & praia)',
    'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)',
    'Beachcore (Camisas soltas de algodão, shorts & clima solar)',
    'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)',
  ],
  'Futurista & Tecnológica': [
    'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)',
    'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)',
    'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)',
    'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)',
    'Chromecore (Superfícies metálicas espelhadas & prata líquida)',
    'Y3K (Hiper-futurismo espacial & tecidos inteligentes)',
    'Cybercore (Aparência androide com detalhes translúcidos)',
    'Atompunk (Retrofuturismo nuclear dos anos 1950)',
    'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)',
    'Biopunk (Elementos orgânicos modificados & exoesqueletos)',
    'Space Age (Geométrico retrô anos 60 & capacetes estilosos)',
    'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)',
    'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)',
  ],
  'Retrô, Vintage & Histórica': [
    'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)',
    '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)',
    '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)',
    '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)',
    'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)',
    'Regencycore (Corte império, luvas compridas & vestidos fluidos)',
    'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)',
    'Edwardian (Rendas delicadas, camisas brancas e saias longas)',
    'Mod 60s (Vestidos trapézio gráficos e botas brancas)',
    'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)',
    'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)',
    'Americana (Denim clássico, jaquetas bomber & camisas western)',
    'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)',
    'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)',
  ],
  'Esportiva & Atividades': [
    'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)',
    'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)',
    'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)',
    'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)',
    'Equestrian (Blazers de montaria, calças justas & botas de cano alto)',
    'Athleisure (Leggings premium, tops esportivos & corta-ventos)',
    'Gymcore (Moletons oversized, faixas e roupas de treino)',
    'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)',
    'Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)',
    'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)',
    'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)',
    'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)',
    'Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)',
  ],
  'Maximalista & Cores Vivas': [
    'Barbiecore (Rosa vibrante integral, vinil & glamour pop)',
    'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)',
    'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)',
    'Monochrome (Look inteiro em um único tom com variação de texturas)',
    'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)',
    'Rainbowcore (Multicolorido, arco-íris & meias listradas)',
    'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)',
    'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)',
    'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)',
    'Color Blocking (Blocos geométricos de cores contrastantes puras)',
    'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)',
  ],
  'Moda Japonesa & Asiática': [
    'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)',
    'Hime Gyaru (Vestidos aristocráticos cheios de babados e tiara)',
    'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)',
    'Jirai Kei (Laços pretos/rosa, babados e plataformas)',
    'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)',
    'Kogal (Uniforme colegial estilizado com meias soltas soltas)',
    'Harajuku Street (Mix criativo individual sem limites visuais)',
    'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)',
    'Mizuiro (Tons de azul celeste suave com estética doce)',
    'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)',
    'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)',
  ],
  'Natural / Pelagem': [
    'Natural / Pelagem (Sem Roupas)',
  ],
};


// Etapa 7 — Estilo visual e paleta de cores
const DEFAULT_FURRY_STYLES = [
  'Realista (Fotorreal)','Toon / Cartoon','Kemono (estilo anime)','Neon / Synth','Pastel / Fofo',
  'Sombrio / Gótico','Fantasia Mágica','Feral Estilizado',
];
const DEFAULT_FURRY_PALETTES = [
  'Preto','Branco','Cinza','Marrom','Dourado','Ruivo / Laranja','Malhado (Calico)','Raiado (Tigrado)',
  'Manchado (Pintado)','Albino','Melânico (Preto Total)','Arco-íris (Fantasia)','Metálico','Bioluminescente','Pastel',
];

// Variáveis de dados ativos Furry (carregadas do storage / mutáveis)
let FURRY_TAXONOMY = [];
let FURRY_SUBSPECIES = {};
let FURRY_TRAITS = {};
let FURRY_STYLES = [];
let FURRY_PALETTES = [];

// ─── Safety helper: "crianca" e "adolescente" são menores de idade.
// Conteúdo de intimidade/anatomia sexual é bloqueado para ambos.
function isMinorAgeGroup(group) {
  return group === 'crianca' || group === 'adolescente';
}

// ─── State ────────────────────────────────────────────────
const STATE = {
  categories:       [],
  activeGroupId:    'aparencia',
  activeCategoryId: null,
  lockedCategories: new Set(),
  currentOC: { id: null, name: '', description: '', avatar: '🧙', attributes: {}, anatomy: { breasts: false, penis: false, vulva: false }, ageGroup: 'jovem-adulto' },
  spinning:         false,
  lastResult:       null,
  editingCategoryId:null,
  manageSelectedId: null,
  selectedHue:      270,
  categoryAngles:   {},
  categoryResults:  {},
  lockedConfig:     { ageGroup: false, anatomy: false, gender: false },
};

// ─── Saved OCs array ──────────────────────────────────────
let SAVED_OCS = [];

// ─── Temporary variables for Tool generators ─────────────
let TEMP_GENERATED_PALETTE = [];
let TEMP_GENERATED_AGE = null;

// ─── Undo Stack ───────────────────────────────────────────
const UNDO_STACK = [];
const UNDO_MAX   = 10;

function pushUndo(label) {
  UNDO_STACK.push({
    label,
    attributes:     JSON.parse(JSON.stringify(STATE.currentOC.attributes)),
    anatomy:        JSON.parse(JSON.stringify(STATE.currentOC.anatomy || {})),
    ageGroup:       STATE.currentOC.ageGroup,
    categoryAngles: JSON.parse(JSON.stringify(STATE.categoryAngles || {})),
    categoryResults:JSON.parse(JSON.stringify(STATE.categoryResults || {})),
  });
  if (UNDO_STACK.length > UNDO_MAX) UNDO_STACK.shift();
  updateUndoButton();
}

function popUndo() {
  if (!UNDO_STACK.length) return;
  const snap = UNDO_STACK.pop();
  STATE.currentOC.attributes  = snap.attributes;
  STATE.currentOC.anatomy      = snap.anatomy;
  STATE.currentOC.ageGroup     = snap.ageGroup;
  STATE.categoryAngles         = snap.categoryAngles;
  STATE.categoryResults        = snap.categoryResults;
  saveToStorage();
  syncUIFromState();
  renderOCPreviewChips();
  renderProfileGroups();
  renderCategoryTabs();
  renderGroupSelector();
  drawWheel();
  clearSpinUI();
  updateUndoButton();
  showToast(`↩️ Desfeito: ${snap.label}`, 'info');
}

function updateUndoButton() {
  const btn = document.getElementById('btn-undo');
  if (!btn) return;
  btn.disabled = UNDO_STACK.length === 0;
  btn.title    = UNDO_STACK.length
    ? `Desfazer: ${UNDO_STACK[UNDO_STACK.length - 1].label}`
    : 'Nada para desfazer';
}


const AUTO = {
  active:    false,
  queue:     [],    // array of category objects
  total:     0,
  done:      0,
  animId:    null,  // requestAnimationFrame id — can be cancelled immediately
};

// ─── Init ─────────────────────────────────────────────────
function init() {
  generateStars();
  loadFromStorage();
  loadFurryFromStorage();
  loadSavedOCs();
  // Ensure we always have all default categories (with migration)
  ensureDefaultCategories();
  
  // Validate activeGroupId (if loaded from localStorage as undefined or invalid string)
  if (!CATEGORY_GROUPS.find(g => g.id === STATE.activeGroupId)) {
    STATE.activeGroupId = CATEGORY_GROUPS[0].id; // Fallback para 'aparencia'
  }

  // Set first category in active group
  if (!STATE.activeCategoryId || !STATE.categories.find(c => c.id === STATE.activeCategoryId)) {
    const first = STATE.categories.find(c => c.groupId === STATE.activeGroupId);
    STATE.activeCategoryId = first ? first.id : null;
  }
  renderGroupSelector();
  renderCategoryTabs();
  renderManageSidebar();
  drawWheel();
  const activeCat = getActiveCategory();
  if (activeCat) restoreSpinUI(activeCat);
  updateSpinButtonState();
  renderOCPreviewChips();
  renderProfileGroups();
  renderSavedOCs();
  updateActionBarLabels();
  setupStorageSync();
  populateGroupSelect();
  
  // Pre-seeda a chave do Gemini fornecida para garantir funcionamento instantâneo!
  if (!localStorage.getItem('ocforge_gemini_key')) {
    localStorage.setItem('ocforge_api_provider', 'gemini');
    localStorage.setItem('ocforge_gemini_key', 'AIzaSyCR3lCZUfJWTV9qniurau5IOY1F14e3VuM');
  }
  
  updateAPIKeyUI();

  // Initialize tool default views
  updatePalette(270);
  const hueSlider = document.getElementById('hue-slider');
  if (hueSlider) hueSlider.value = 270;

  updateUndoButton();
}

// ─── Storage & Migration ──────────────────────────────────
function loadFromStorage() {
  try {
    const raw     = localStorage.getItem('ocforge_categories');
    const oc      = localStorage.getItem('ocforge_oc');
    const locks   = localStorage.getItem('ocforge_locks');
    const groupId = localStorage.getItem('ocforge_group');
    const angles  = localStorage.getItem('ocforge_angles');
    const results = localStorage.getItem('ocforge_results');
    const lockedConf = localStorage.getItem('ocforge_locked_config');
    if (raw)     STATE.categories = JSON.parse(raw);
    if (oc)      Object.assign(STATE.currentOC, JSON.parse(oc));
    if (locks)   STATE.lockedCategories = new Set(JSON.parse(locks));
    if (groupId) STATE.activeGroupId = groupId;
    if (angles)  STATE.categoryAngles = JSON.parse(angles);
    if (results) STATE.categoryResults = JSON.parse(results);
    if (lockedConf) STATE.lockedConfig = JSON.parse(lockedConf);
    if (STATE.currentOC.avatar) {
      const idx = AVATARS.indexOf(STATE.currentOC.avatar);
      if (idx !== -1) avatarIndex = idx;
    }
  } catch(e) { console.warn('Storage load error', e); }
}

function loadSavedOCs() {
  try {
    const raw = localStorage.getItem('ocforge_saved_ocs');
    if (raw) SAVED_OCS = JSON.parse(raw);
  } catch(e) { console.warn('Saved OCs load error', e); }
}

function saveSavedOCs() {
  try {
    localStorage.setItem('ocforge_saved_ocs', JSON.stringify(SAVED_OCS));
  } catch(e) {}
}

/**
 * Migrates old categories (no groupId) by matching their id to the defaults.
 * Also adds any brand-new default categories that don't exist yet in saved data.
 */
function ensureDefaultCategories() {
  // Overwrite hair-type to new clean texture items if it contains length items (migration)
  STATE.categories = STATE.categories.map(cat => {
    if (!cat.items) cat.items = []; // Evita erro se items for undefined em dados antigos
    if (cat.id === 'hair-type') {
      const hasLength = cat.items.some(i => i.text.toLowerCase().includes('curto') || i.text.toLowerCase().includes('longo'));
      if (hasLength) {
        const match = DEFAULT_CATEGORIES.find(d => d.id === 'hair-type');
        if (match) return JSON.parse(JSON.stringify(match));
      }
    }
    return cat;
  });

  // Assign groupId to any saved category that's missing it
  STATE.categories = STATE.categories.map(cat => {
    if (cat.groupId) return cat;
    const match = DEFAULT_CATEGORIES.find(d => d.id === cat.id);
    return { ...cat, groupId: match ? match.groupId : 'extras' };
  });
  // Add default categories that don't exist at all in saved data
  DEFAULT_CATEGORIES.forEach(dc => {
    if (!STATE.categories.find(c => c.id === dc.id)) {
      STATE.categories.push(JSON.parse(JSON.stringify(dc)));
    }
  });
}

function saveToStorage() {
  try {
    localStorage.setItem('ocforge_categories', JSON.stringify(STATE.categories));
    localStorage.setItem('ocforge_oc',         JSON.stringify(STATE.currentOC));
    localStorage.setItem('ocforge_locks',      JSON.stringify([...STATE.lockedCategories]));
    localStorage.setItem('ocforge_group',      STATE.activeGroupId);
    localStorage.setItem('ocforge_angles',     JSON.stringify(STATE.categoryAngles || {}));
    localStorage.setItem('ocforge_results',    JSON.stringify(STATE.categoryResults || {}));
    localStorage.setItem('ocforge_locked_config', JSON.stringify(STATE.lockedConfig || { ageGroup: false, anatomy: false, gender: false }));
  } catch(e) {
    if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
      showToast('⚠️ Armazenamento cheio! OCs com imagens consomem muito espaço. Exporte seus OCs em JSON ou remova imagens para liberar espaço.', 'error');
    } else {
      showToast('⚠️ Erro ao salvar dados localmente. Verifique o console para detalhes.', 'error');
      console.error('[OC Forge] saveToStorage error:', e);
    }
  }
}

function toggleConfigLock(key) {
  if (!STATE.lockedConfig) {
    STATE.lockedConfig = { ageGroup: false, anatomy: false, gender: false };
  }
  STATE.lockedConfig[key] = !STATE.lockedConfig[key];
  
  if (key === 'gender') {
    if (STATE.lockedConfig.gender) {
      STATE.lockedCategories.add('gender');
    } else {
      STATE.lockedCategories.delete('gender');
    }
    renderCategoryTabs();
  }
  
  saveToStorage();
  updateConfigLockUI();
  showToast(STATE.lockedConfig[key] ? '🔒 Configuração bloqueada!' : '🔓 Configuração desbloqueada.', 'info');
}

function updateConfigLockUI() {
  if (!STATE.lockedConfig) {
    STATE.lockedConfig = { ageGroup: false, anatomy: false, gender: false };
  }
  
  const locks = {
    ageGroup: { btn: 'lock-age-group', rand: 'rand-age-group' },
    anatomy: { btn: 'lock-anatomy', rand: 'btn-rand-anatomy' },
    gender: { btn: 'lock-gender', rand: 'rand-gender' }
  };
  
  Object.keys(locks).forEach(k => {
    const isLocked = STATE.lockedConfig[k];
    const lockBtn = document.getElementById(locks[k].btn);
    const randBtn = document.getElementById(locks[k].rand);
    
    if (lockBtn) {
      lockBtn.textContent = isLocked ? '🔒' : '🔓';
      lockBtn.title = isLocked ? 'Desbloquear' : 'Bloquear';
      if (isLocked) {
        lockBtn.style.background = 'rgba(160, 120, 255, 0.2)';
        lockBtn.style.borderColor = 'var(--color-primary)';
      } else {
        lockBtn.style.background = 'var(--bg-elevated)';
        lockBtn.style.borderColor = 'var(--border)';
      }
    }
    
    if (randBtn) {
      randBtn.disabled = isLocked;
      randBtn.style.opacity = isLocked ? '0.4' : '1';
      randBtn.style.cursor = isLocked ? 'not-allowed' : 'pointer';
    }
  });

  // Habilita ou desabilita os inputs correspondentes
  const ageRadios = document.getElementsByName('age-group');
  ageRadios.forEach(r => {
    r.disabled = STATE.lockedConfig.ageGroup;
  });

  const cbBreasts = document.getElementById('cb-has-breasts');
  const cbPenis = document.getElementById('cb-has-penis');
  const cbVulva = document.getElementById('cb-has-vulva');
  const btnRand = document.getElementById('btn-rand-anatomy');
  const isChild = isMinorAgeGroup(STATE.currentOC.ageGroup);

  if (cbBreasts) cbBreasts.disabled = STATE.lockedConfig.anatomy || isChild;
  if (cbPenis) cbPenis.disabled = STATE.lockedConfig.anatomy || isChild;
  if (cbVulva) cbVulva.disabled = STATE.lockedConfig.anatomy || isChild;
  if (btnRand) {
    btnRand.disabled = STATE.lockedConfig.anatomy || isChild;
    btnRand.style.opacity = (STATE.lockedConfig.anatomy || isChild) ? '0.4' : '1';
    btnRand.style.cursor = (STATE.lockedConfig.anatomy || isChild) ? 'not-allowed' : 'pointer';
  }

  const genderSelect = document.getElementById('quick-gender-select');
  if (genderSelect) {
    genderSelect.disabled = STATE.lockedConfig.gender;
  }
}

function updateAnatomyUI() {
  const isChild = isMinorAgeGroup(STATE.currentOC.ageGroup);
  
  const cbBreasts = document.getElementById('cb-has-breasts');
  const cbPenis = document.getElementById('cb-has-penis');
  const cbVulva = document.getElementById('cb-has-vulva');
  const btnRand = document.getElementById('btn-rand-anatomy');
  
  const lblBreasts = document.getElementById('lbl-has-breasts');
  const lblPenis = document.getElementById('lbl-has-penis');
  const lblVulva = document.getElementById('lbl-has-vulva');
  
  if (cbBreasts && cbPenis && cbVulva && btnRand) {
    cbBreasts.checked = STATE.currentOC.anatomy?.breasts || false;
    cbPenis.checked = STATE.currentOC.anatomy?.penis || false;
    cbVulva.checked = STATE.currentOC.anatomy?.vulva || false;
    
    cbBreasts.disabled = isChild;
    cbPenis.disabled = isChild;
    cbVulva.disabled = isChild;
    btnRand.disabled = isChild;
    
    if (lblBreasts) lblBreasts.style.opacity = isChild ? '0.4' : '1';
    if (lblPenis) lblPenis.style.opacity = isChild ? '0.4' : '1';
    if (lblVulva) lblVulva.style.opacity = isChild ? '0.4' : '1';
  }
}

function syncUIFromState() {
  const nameInput = document.getElementById('oc-name-input');
  const descInput = document.getElementById('oc-desc-input');
  if (nameInput) nameInput.value = STATE.currentOC.name || '';
  if (descInput) descInput.value = STATE.currentOC.description || '';
  
  const avatarContainer = document.getElementById('profile-avatar');
  const emojiSpan = document.getElementById('profile-avatar-emoji');
  
  if (avatarContainer) {
    const existingImg = avatarContainer.querySelector('.profile-avatar-image');
    if (existingImg) existingImg.remove();
    
    if (STATE.currentOC.avatarImage) {
      if (emojiSpan) emojiSpan.style.display = 'none';
      const img = document.createElement('img');
      img.src = STATE.currentOC.avatarImage;
      img.className = 'profile-avatar-image';
      img.style.cssText = 'width:100%; height:100%; object-fit:cover; border-radius:50%; position:absolute; top:0; left:0; z-index:2;';
      avatarContainer.appendChild(img);
    } else {
      if (emojiSpan) {
        emojiSpan.style.display = 'block';
        emojiSpan.textContent = STATE.currentOC.avatar || '🧙';
      }
    }
  }

  if (!STATE.currentOC.anatomy) {
    STATE.currentOC.anatomy = { breasts: false, penis: false, vulva: false };
  }
  
  updateAnatomyUI();

  // Sync quick gender select dropdown
  const genderAttr = STATE.currentOC.attributes['gender'];
  const genderSelect = document.getElementById('quick-gender-select');
  if (genderSelect) genderSelect.value = (genderAttr && genderAttr.value) ? genderAttr.value : '';

  // Sync age group radios
  const ageGrp = STATE.currentOC.ageGroup || 'jovem-adulto';
  const radioChild  = document.getElementById('radio-child');
  const radioTeen   = document.getElementById('radio-teen');
  const radioYoung  = document.getElementById('radio-young');
  const radioAdult  = document.getElementById('radio-adult');
  const radioElder  = document.getElementById('radio-elder');
  if (radioChild)  radioChild.checked  = (ageGrp === 'crianca');
  if (radioTeen)   radioTeen.checked   = (ageGrp === 'adolescente');
  if (radioYoung)  radioYoung.checked  = (ageGrp === 'jovem-adulto');
  if (radioAdult)  radioAdult.checked  = (ageGrp === 'adulto');
  if (radioElder)  radioElder.checked  = (ageGrp === 'idoso');
  
  updateConfigLockUI();
  
  const btnSaveNew = document.getElementById('btn-save-new');
  if (btnSaveNew) {
    btnSaveNew.style.display = STATE.currentOC.id ? 'inline-block' : 'none';
  }
}

function setupStorageSync() {
  syncUIFromState();
  const nameInput = document.getElementById('oc-name-input');
  const descInput = document.getElementById('oc-desc-input');
  if (nameInput) nameInput.addEventListener('input', e => { STATE.currentOC.name = e.target.value; saveToStorage(); });
  if (descInput) descInput.addEventListener('input', e => { STATE.currentOC.description = e.target.value; saveToStorage(); });
}

function toggleAnatomy(type, checked) {
  if (STATE.lockedConfig && STATE.lockedConfig.anatomy) return;
  if (!STATE.currentOC.anatomy) {
    STATE.currentOC.anatomy = { breasts: false, penis: false, vulva: false };
  }

  // Enforce mutual exclusivity between Penis and Vulva!
  if (type === 'penis' && checked) {
    STATE.currentOC.anatomy.vulva = false;
    delete STATE.currentOC.attributes['vulva-appearance'];
    delete STATE.currentOC.attributes['vulva-pubic'];
    delete STATE.currentOC.attributes['vulva-features'];
  }
  if (type === 'vulva' && checked) {
    STATE.currentOC.anatomy.penis = false;
    delete STATE.currentOC.attributes['penis-length'];
    delete STATE.currentOC.attributes['penis-thickness'];
    delete STATE.currentOC.attributes['penis-shape'];
    delete STATE.currentOC.attributes['penis-pubic'];
    delete STATE.currentOC.attributes['penis-features'];
  }

  STATE.currentOC.anatomy[type] = checked;

  // If we uncheck an anatomy type, remove any rolled attributes related to that anatomy!
  if (!checked) {
    if (type === 'penis') {
      delete STATE.currentOC.attributes['penis-length'];
      delete STATE.currentOC.attributes['penis-thickness'];
      delete STATE.currentOC.attributes['penis-shape'];
      delete STATE.currentOC.attributes['penis-pubic'];
      delete STATE.currentOC.attributes['penis-features'];
    } else if (type === 'vulva') {
      delete STATE.currentOC.attributes['vulva-appearance'];
      delete STATE.currentOC.attributes['vulva-pubic'];
      delete STATE.currentOC.attributes['vulva-features'];
    } else if (type === 'breasts') {
      delete STATE.currentOC.attributes['breasts-size'];
      delete STATE.currentOC.attributes['breasts-features'];
    }
  }

  saveToStorage();
  updateAnatomyUI();

  renderOCPreviewChips();
  renderProfileGroups();

  // Update category tabs and dynamic locks
  renderCategoryTabs();
  
  // Re-verify active category in case it was hidden
  if (STATE.activeCategoryId) {
    const activeCat = STATE.categories.find(c => c.id === STATE.activeCategoryId);
    if (activeCat && !checkCategoryVisibility(activeCat)) {
      const visibleCats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
      STATE.activeCategoryId = visibleCats.length ? visibleCats[0].id : null;
      clearSpinUI();
    }
  }

  drawWheel();
  updateActionBarLabels();
}

function checkCategoryVisibility(cat) {
  // Child safety check: minors (children AND teens) cannot see/use intimate roulette categories
  if (isMinorAgeGroup(STATE.currentOC.ageGroup) && cat.groupId === 'intimidade') {
    return false;
  }

  // Hair length check: if character is bald, hide the hair-style category!
  if (cat.id === 'hair-style' && getActiveHairLength() === 'bald') {
    return false;
  }

  const anatomy = STATE.currentOC.anatomy || { breasts: false, penis: false, vulva: false };
  
  if (['breasts-size', 'breasts-features'].includes(cat.id)) {
    return !!anatomy.breasts;
  }
  if (['penis-length', 'penis-thickness', 'penis-shape', 'penis-pubic', 'penis-features'].includes(cat.id)) {
    return !!anatomy.penis;
  }
  if (['vulva-appearance', 'vulva-pubic', 'vulva-features'].includes(cat.id)) {
    return !!anatomy.vulva;
  }
  if (cat.id === 'body-hair') {
    return isMaleCharacter();
  }
  return true;
}

function isMaleCharacter() {
  const genderAttr = STATE.currentOC.attributes['gender'];
  if (genderAttr && genderAttr.value) {
    const val = genderAttr.value.toLowerCase();
    return val.includes('masculino') || val.includes('homem') || val.includes('trans');
  }
  return false;
}

function setQuickGender(value) {
  if (STATE.lockedConfig && STATE.lockedConfig.gender) return;
  if (value) {
    STATE.currentOC.attributes['gender'] = {
      category: 'Gênero', icon: '⚧️', groupId: 'origem',
      value: value, color: '#5b9dff'
    };
    
    // Sync roulette wheel visual result and angle
    const genderCat = STATE.categories.find(c => c.id === 'gender');
    if (genderCat) {
      const idx = genderCat.items.findIndex(i => i.text === value);
      if (idx !== -1) {
        if (!STATE.categoryResults) STATE.categoryResults = {};
        STATE.categoryResults['gender'] = genderCat.items[idx];
        
        if (!STATE.categoryAngles) STATE.categoryAngles = {};
        const arc = (Math.PI * 2) / genderCat.items.length;
        STATE.categoryAngles['gender'] = -(idx * arc + arc / 2);
      }
    }
    
    showToast(`⚧️ Gênero configurado para: ${value}`, 'info');
  } else {
    delete STATE.currentOC.attributes['gender'];
    delete STATE.currentOC.attributes['body-hair'];
    showToast(`⚧️ Gênero removido do perfil.`, 'info');
  }
  saveToStorage();
  renderOCPreviewChips();
  renderProfileGroups();
  renderCategoryTabs();
  
  // Re-verify active category in case body-hair was hidden
  if (STATE.activeCategoryId === 'body-hair' && !isMaleCharacter()) {
    const visibleCats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
    STATE.activeCategoryId = visibleCats.length ? visibleCats[0].id : null;
    clearSpinUI();
  }

  drawWheel();
  updateActionBarLabels();
}

function syncGenderDropdown() {
  const select = document.getElementById('quick-gender-select');
  if (select) {
    const genderAttr = STATE.currentOC.attributes['gender'];
    select.value = (genderAttr && genderAttr.value) ? genderAttr.value : '';
  }
}

function setAgeGroup(group) {
  if (STATE.lockedConfig && STATE.lockedConfig.ageGroup) return;
  if (!STATE.currentOC.anatomy) {
    STATE.currentOC.anatomy = { breasts: false, penis: false, vulva: false };
  }
  
  STATE.currentOC.ageGroup = group;

  // Clear all intimacy attributes if the group is a minor (crianca OR adolescente)
  if (isMinorAgeGroup(group)) {
    const keys = Object.keys(STATE.currentOC.attributes);
    keys.forEach(k => {
      const attr = STATE.currentOC.attributes[k];
      if (attr && attr.groupId === 'intimidade') {
        delete STATE.currentOC.attributes[k];
      }
    });

    // Reset anatomy in STATE
    STATE.currentOC.anatomy.penis = false;
    STATE.currentOC.anatomy.vulva = false;
    STATE.currentOC.anatomy.breasts = false;
    
    // If currently viewing intimacy group, switch to appearance!
    if (STATE.activeGroupId === 'intimidade') {
      STATE.activeGroupId = 'aparencia';
    }
  }

  // Update checkbox checks and enabled state in DOM
  updateAnatomyUI();

  saveToStorage();
  renderOCPreviewChips();
  renderProfileGroups();
  renderCategoryTabs();
  renderGroupSelector();
  
  // Re-verify active category in case it was hidden
  if (STATE.activeCategoryId) {
    const activeCat = STATE.categories.find(c => c.id === STATE.activeCategoryId);
    if (activeCat && !checkCategoryVisibility(activeCat)) {
      const visibleCats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
      STATE.activeCategoryId = visibleCats.length ? visibleCats[0].id : null;
      clearSpinUI();
    }
  }

  drawWheel();
  updateActionBarLabels();

  // Automatically generate and save matching age
  generateAge();
  saveAgeToOC();
}

function randomizeAnatomy() {
  if (STATE.lockedConfig && STATE.lockedConfig.anatomy) return;
  if (isMinorAgeGroup(STATE.currentOC.ageGroup)) return;
  
  // 50% chance of breasts
  const breasts = Math.random() > 0.5;
  
  // Choose between Penis (40%), Vulva (40%), or None (20%)
  const roll = Math.random();
  let penis = false;
  let vulva = false;
  if (roll < 0.4) {
    penis = true;
  } else if (roll < 0.8) {
    vulva = true;
  }

  STATE.currentOC.anatomy = { breasts, penis, vulva };

  // Delete rolled attributes for unchecked anatomy
  if (!breasts) {
    delete STATE.currentOC.attributes['breasts-size'];
    delete STATE.currentOC.attributes['breasts-features'];
  }
  if (!penis) {
    delete STATE.currentOC.attributes['penis-length'];
    delete STATE.currentOC.attributes['penis-thickness'];
    delete STATE.currentOC.attributes['penis-shape'];
    delete STATE.currentOC.attributes['penis-pubic'];
    delete STATE.currentOC.attributes['penis-features'];
  }
  if (!vulva) {
    delete STATE.currentOC.attributes['vulva-appearance'];
    delete STATE.currentOC.attributes['vulva-pubic'];
    delete STATE.currentOC.attributes['vulva-features'];
  }

  saveToStorage();
  syncUIFromState();
  renderOCPreviewChips();
  renderProfileGroups();
  renderCategoryTabs();
  
  if (STATE.activeCategoryId) {
    const activeCat = STATE.categories.find(c => c.id === STATE.activeCategoryId);
    if (activeCat && !checkCategoryVisibility(activeCat)) {
      const visibleCats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
      STATE.activeCategoryId = visibleCats.length ? visibleCats[0].id : null;
      clearSpinUI();
    }
  }

  drawWheel();
  updateActionBarLabels();
  showToast('🎲 Anatomia sorteada aleatoriamente!', 'info');
}

function randomizeQuickGender() {
  if (STATE.lockedConfig && STATE.lockedConfig.gender) return;
  const genders = ['Masculino', 'Feminino', 'Não-Binário', 'Gênero Fluido', 'Agênero', 'Andrógino', 'Transgênero', 'Demigênero'];
  const randomGender = genders[Math.floor(Math.random() * genders.length)];
  document.getElementById('quick-gender-select').value = randomGender;
  setQuickGender(randomGender);
}

function randomizeAgeGroup() {
  if (STATE.lockedConfig && STATE.lockedConfig.ageGroup) return;
  const groups = ['crianca', 'adolescente', 'jovem-adulto', 'adulto', 'idoso'];
  const randomGroup = groups[Math.floor(Math.random() * groups.length)];
  
  // Set checked state of the radio input
  document.getElementById('radio-child').checked = (randomGroup === 'crianca');
  document.getElementById('radio-teen').checked  = (randomGroup === 'adolescente');
  document.getElementById('radio-young').checked = (randomGroup === 'jovem-adulto');
  document.getElementById('radio-adult').checked = (randomGroup === 'adulto');
  document.getElementById('radio-elder').checked = (randomGroup === 'idoso');
  
  setAgeGroup(randomGroup);
}

// ─── Navigation ───────────────────────────────────────────
function toggleMobileNav() {
  const nav = document.getElementById('header-nav');
  const btn = document.getElementById('nav-hamburger');
  if (!nav || !btn) return;
  const open = nav.classList.toggle('mobile-open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

function showSection(id) {
  document.querySelectorAll('.app-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const section = document.getElementById(`section-${id}`);
  const navBtn  = document.getElementById(`nav-${id}`);
  if (section) section.classList.add('active');
  if (navBtn)  navBtn.classList.add('active');
  // Close mobile nav after selecting a section
  const nav = document.getElementById('header-nav');
  const hamburger = document.getElementById('nav-hamburger');
  if (nav) nav.classList.remove('mobile-open');
  if (hamburger) { hamburger.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); }
  if (id === 'profile') renderProfileGroups();
  if (id === 'myocs') renderSavedOCs();
  if (id === 'furry') renderFurryWizard();
  if (id === 'wardrobe') renderWardrobe();
}

// ─── Stars ────────────────────────────────────────────────
function generateStars() {
  const c = document.getElementById('stars-container');
  c.innerHTML = '';
  for (let i = 0; i < 180; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;--dur:${Math.random()*4+2}s;--delay:${Math.random()*6}s;--min-op:${(Math.random()*0.15+0.05).toFixed(2)};--max-op:${(Math.random()*0.6+0.3).toFixed(2)};`;
    c.appendChild(s);
  }
}

// ─── Group Selector ───────────────────────────────────────
function renderGroupSelector() {
  const container = document.getElementById('group-selector');
  container.innerHTML = '';
  
  const filteredGroups = CATEGORY_GROUPS.filter(group => {
    if (group.hiddenFromRoulette) return false;
    return group.id !== 'intimidade' || !isMinorAgeGroup(STATE.currentOC.ageGroup);
  });

  filteredGroups.forEach(group => {
    const isActive = group.id === STATE.activeGroupId;
    const btn = document.createElement('button');
    btn.className = 'group-pill' + (isActive ? ' active' : '');
    btn.style.borderColor = isActive ? group.color : 'transparent';
    if (isActive) {
      btn.style.background = `linear-gradient(135deg,${group.color}33,${group.color}18)`;
      btn.style.color = group.color;
    }
    btn.innerHTML = `<span class="group-pill-icon">${group.icon}</span>${group.name}`;
    btn.onclick = () => selectGroup(group.id);
    container.appendChild(btn);
  });
}

function selectGroup(groupId) {
  STATE.activeGroupId = groupId;
  const first = STATE.categories.find(c => c.groupId === groupId);
  STATE.activeCategoryId = first ? first.id : null;
  STATE.lastResult = null;
  renderGroupSelector();
  renderCategoryTabs();
  drawWheel();
  const activeCat = getActiveCategory();
  if (activeCat) {
    restoreSpinUI(activeCat);
  } else {
    clearSpinUI();
  }
  updateActionBarLabels();
  updateSpinButtonState();
  saveToStorage();
}

function getActiveGroup() {
  return CATEGORY_GROUPS.find(g => g.id === STATE.activeGroupId);
}

// ─── Category Tabs ────────────────────────────────────────
function renderCategoryTabs() {
  const container = document.getElementById('category-tabs');
  container.innerHTML = '';
  const group = getActiveGroup();
  STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c)).forEach(cat => {
    const isActive = cat.id === STATE.activeCategoryId;
    const isLocked = STATE.lockedCategories.has(cat.id);
    const wrapper  = document.createElement('div');
    wrapper.className = 'cat-tab-wrapper' + (isActive ? ' active' : '') + (isLocked ? ' locked' : '');
    if (isActive && group) wrapper.style.background = `linear-gradient(135deg,${group.color}ee,${group.color}bb)`;

    const btn = document.createElement('button');
    btn.className = 'cat-tab';
    btn.innerHTML = `<span class="cat-tab-icon">${cat.icon}</span>${cat.name}`;
    btn.onclick = () => selectCategory(cat.id);

    const lockBtn = document.createElement('button');
    lockBtn.className = 'cat-lock-btn';
    lockBtn.title = isLocked ? 'Desbloquear' : 'Bloquear (pular no giro automático)';
    lockBtn.textContent = isLocked ? '🔒' : '🔓';
    lockBtn.onclick = e => { e.stopPropagation(); toggleLock(cat.id); };

    wrapper.appendChild(btn);
    wrapper.appendChild(lockBtn);
    container.appendChild(wrapper);
  });
  updateSpinButtonState();
}

function selectCategory(id) {
  STATE.activeCategoryId = id;
  STATE.lastResult = null;
  const activeCat = getActiveCategory();
  if (activeCat) {
    restoreSpinUI(activeCat);
  } else {
    clearSpinUI();
  }
  renderCategoryTabs();
  drawWheel();
  updateSpinButtonState();
}

function restoreSpinUI(cat) {
  const tempItem  = STATE.categoryResults && STATE.categoryResults[cat.id];
  const savedAttr = STATE.currentOC.attributes[cat.id];

  const resultValue   = document.getElementById('result-value');
  const resultDisplay = document.getElementById('result-display');
  const resultCat     = document.getElementById('result-category');
  const addBtn        = document.getElementById('add-to-oc-btn');
  const spinHint      = document.getElementById('spin-hint');

  if (tempItem) {
    if (resultValue)   resultValue.textContent = tempItem.text;
    if (resultDisplay) resultDisplay.classList.add('has-result');
    if (resultCat)     resultCat.textContent = `${cat.icon} ${cat.name}`;
    
    const alreadySaved = savedAttr && (savedAttr.value === tempItem.text);
    if (addBtn) addBtn.disabled = alreadySaved;
    if (spinHint) {
      if (alreadySaved) {
        spinHint.textContent = '✓ Atributo já salvo na ficha';
      } else if (savedAttr) {
        spinHint.textContent = '⚠️ Já existe um valor — adicione para substituir';
      } else {
        spinHint.textContent = '';
      }
    }
    STATE.lastResult = { category: cat, item: tempItem };
  } else if (savedAttr && savedAttr.value) {
    if (resultValue)   resultValue.textContent = savedAttr.value;
    if (resultDisplay) resultDisplay.classList.add('has-result');
    if (resultCat)     resultCat.textContent = `${savedAttr.icon || cat.icon} ${savedAttr.category || cat.name}`;
    if (addBtn)        addBtn.disabled = true;
    if (spinHint)      spinHint.textContent = '✓ Atributo já salvo na ficha';
    
    const dynamicCat = getDynamicCategory(cat);
    const item = dynamicCat.items.find(i => i.text === savedAttr.value);
    STATE.lastResult = item ? { category: cat, item } : null;
  } else {
    clearSpinUI();
  }
}

function clearSpinUI() {
  const resultValue   = document.getElementById('result-value');
  const resultDisplay = document.getElementById('result-display');
  const resultCat     = document.getElementById('result-category');
  const addBtn        = document.getElementById('add-to-oc-btn');
  const spinHint      = document.getElementById('spin-hint');
  if (resultValue)   { resultValue.textContent = '—'; resultValue.classList.remove('pop'); }
  if (resultDisplay) resultDisplay.classList.remove('has-result');
  if (resultCat)     resultCat.textContent = '';
  if (addBtn)        addBtn.disabled = true;
  if (spinHint)      spinHint.textContent = '';
}

function getActiveCategory() {
  return STATE.categories.find(c => c.id === STATE.activeCategoryId);
}

// ─── Lock ─────────────────────────────────────────────────
function toggleLock(catId) {
  if (STATE.lockedCategories.has(catId)) {
    STATE.lockedCategories.delete(catId);
    showToast('🔓 Roleta desbloqueada', 'info');
  } else {
    STATE.lockedCategories.add(catId);
    showToast('🔒 Bloqueada — será pulada no giro automático', 'info');
  }
  saveToStorage();
  renderCategoryTabs();
  updateActionBarLabels();
  updateSpinButtonState();
}

function updateActionBarLabels() {
  const group = getActiveGroup();
  const inGroup     = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
  const unInGroup   = inGroup.filter(c => !STATE.lockedCategories.has(c.id));
  const unTotal     = STATE.categories.filter(c => !STATE.lockedCategories.has(c.id) && checkCategoryVisibility(c));
  const spinGroupLabel = document.getElementById('spin-group-label');
  const spinGroupSub   = document.getElementById('spin-group-sub');
  const spinAllSub     = document.getElementById('spin-all-sub');
  if (spinGroupLabel) spinGroupLabel.textContent = `Girar ${group?.name || 'Grupo'}`;
  if (spinGroupSub)   spinGroupSub.textContent   = `${unInGroup.length} roleta(s) desbloqueada(s)`;
  if (spinAllSub)     spinAllSub.textContent     = `${unTotal.length} de ${STATE.categories.filter(checkCategoryVisibility).length} desbloqueadas`;
}

function updateSpinButtonState() {
  const spinBtn = document.getElementById('spin-btn');
  if (!spinBtn) return;
  
  const activeCat = getActiveCategory();
  if (activeCat && STATE.lockedCategories.has(activeCat.id)) {
    spinBtn.disabled = true;
    spinBtn.innerHTML = '🔒 Roleta Bloqueada';
    spinBtn.style.opacity = '0.6';
    spinBtn.style.cursor = 'not-allowed';
  } else {
    if (!STATE.spinning && !AUTO.active) {
      spinBtn.disabled = false;
      spinBtn.innerHTML = '🌀 Girar Roleta';
      spinBtn.style.opacity = '1';
      spinBtn.style.cursor = 'pointer';
    }
  }
}

// ─── Wheel Drawing ────────────────────────────────────────
let currentAngle = 0;

function getAngleForSavedItem(cat) {
  if (STATE.categoryAngles && STATE.categoryAngles[cat.id] !== undefined) {
    return STATE.categoryAngles[cat.id];
  }
  const attr = STATE.currentOC.attributes[cat.id];
  if (attr && attr.value) {
    const dynamicCat = getDynamicCategory(cat);
    const idx = dynamicCat.items.findIndex(item => item.text === attr.value);
    if (idx !== -1) {
      const n = dynamicCat.items.length;
      const arc = (Math.PI * 2) / n;
      return - (idx * arc + arc / 2);
    }
  }
  return 0;
}

function drawWheel(rotation, catOverride) {
  const baseCat = catOverride || getActiveCategory();
  const cat = baseCat ? getDynamicCategory(baseCat) : null;
  
  if (rotation === undefined) {
    if (cat) {
      currentAngle = getAngleForSavedItem(cat);
    } else {
      currentAngle = 0;
    }
    rotation = currentAngle;
  }
  
  const canvas = document.getElementById('wheel-canvas');
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2, cy = canvas.height / 2;
  const radius = Math.min(cx, cy) - 8;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!cat || !cat.items || cat.items.length === 0) {
    ctx.fillStyle = '#1b1828';
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#6b6185'; ctx.font = '16px Inter'; ctx.textAlign = 'center';
    ctx.fillText('Sem itens', cx, cy);
    return;
  }

  const n = cat.items.length;
  const arc = (Math.PI * 2) / n;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  cat.items.forEach((item, i) => {
    const startAngle = i * arc - Math.PI / 2;
    const color = item.color || SEGMENT_PALETTE[i % SEGMENT_PALETTE.length];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, startAngle, startAngle + arc);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();

    ctx.save();
    const mid = startAngle + arc / 2;
    ctx.translate(Math.cos(mid) * radius * 0.64, Math.sin(mid) * radius * 0.64);
    ctx.rotate(mid + Math.PI / 2);
    const fs = n > 14 ? 10 : n > 10 ? 11 : 13;
    ctx.font = `600 ${fs}px Inter`; ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 4;
    ctx.fillStyle = getLuminance(color) > 0.35 ? '#111' : '#fff';
    const words = item.text.split(' ');
    if (words.length > 1 && item.text.length > 10) {
      ctx.fillText(words[0], 0, -7);
      ctx.fillText(words.slice(1).join(' '), 0, 7);
    } else {
      ctx.fillText(item.text, 0, 0);
    }
    ctx.restore();
  });

  ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(160,120,255,0.4)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

function getLuminance(hex) {
  if (!hex || hex[0] !== '#') return 0.5;
  const r = parseInt(hex.slice(1,3),16)/255, g = parseInt(hex.slice(3,5),16)/255, b = parseInt(hex.slice(5,7),16)/255;
  const f = c => c <= 0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4);
  return 0.2126*f(r) + 0.7152*f(g) + 0.0722*f(b);
}

/**
 * Core spin animation helper.
 * Returns the result item via callback when done.
 * Cancellable via AUTO.animId when in autoMode.
 */
function runSpinAnimation(cat, options, onComplete) {
  const { autoMode = false } = options;
  const n   = cat.items.length;
  const arc = (Math.PI * 2) / n;
  const spins    = (Math.floor(Math.random() * 4) + (autoMode ? 3 : 5)) * Math.PI * 2;
  const extra    = Math.random() * Math.PI * 2;
  const total    = spins + extra;
  const from     = autoMode ? 0 : currentAngle;
  const duration = autoMode ? 900 + Math.random() * 400 : 4000 + Math.random() * 1500;
  const t0       = performance.now();
  const easeOut  = t => 1 - Math.pow(1 - t, 4);

  function frame(now) {
    const p     = Math.min((now - t0) / duration, 1);
    const angle = from + total * easeOut(p);
    currentAngle = angle;
    drawWheel(angle, cat);

    if (p < 1) {
      const id = requestAnimationFrame(frame);
      if (autoMode) AUTO.animId = id;
    } else {
      if (autoMode) AUTO.animId = null;
      const TAU  = Math.PI * 2;
      const norm = ((-angle % TAU) + TAU) % TAU;
      const idx  = Math.floor(norm / arc) % n;
      onComplete(cat.items[idx]);
    }
  }

  const id = requestAnimationFrame(frame);
  if (autoMode) AUTO.animId = id;
}

// ─── Manual Spin ──────────────────────────────────────────
function spinWheel() {
  if (STATE.spinning || AUTO.active) return;
  const baseCat = getActiveCategory();
  if (!baseCat) return;
  
  if (STATE.lockedCategories.has(baseCat.id)) {
    showToast('⚠️ Esta roleta está bloqueada! Desbloqueie-a para girar.', 'error');
    return;
  }
  
  const cat = getDynamicCategory(baseCat);
  if (cat.items.length === 0) { showToast('Adicione itens à categoria primeiro!', 'error'); return; }

  STATE.spinning = true;
  const spinBtn = document.getElementById('spin-btn');
  spinBtn.disabled = true;
  document.getElementById('wheel-canvas').classList.add('spinning');
  document.getElementById('add-to-oc-btn').disabled = true;
  document.getElementById('result-value').textContent = '—';
  document.getElementById('result-display').classList.remove('has-result');
  document.getElementById('spin-hint').textContent = '';

  runSpinAnimation(cat, { autoMode: false }, item => {
    document.getElementById('wheel-canvas').classList.remove('spinning');
    STATE.spinning = false;
    STATE.lastResult = { category: cat, item };

    const rv = document.getElementById('result-value');
    rv.textContent = item.text;
    rv.classList.remove('pop'); void rv.offsetWidth; rv.classList.add('pop');
    document.getElementById('result-display').classList.add('has-result');
    document.getElementById('result-category').textContent = `${cat.icon} ${cat.name}`;
    document.getElementById('add-to-oc-btn').disabled = false;
    updateSpinButtonState();

    if (!STATE.categoryAngles) STATE.categoryAngles = {};
    STATE.categoryAngles[cat.id] = currentAngle;

    if (!STATE.categoryResults) STATE.categoryResults = {};
    STATE.categoryResults[cat.id] = item;

    if (STATE.currentOC.attributes[cat.id]) {
      document.getElementById('spin-hint').textContent = '⚠️ Já existe um valor — adicione para substituir';
    }
    triggerSparkle();
    saveToStorage();
  });
}

// ─── Auto-spin: batch spin all/group ──────────────────────
function spinGroup() {
  if (STATE.spinning || AUTO.active) return;
  const cats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && !STATE.lockedCategories.has(c.id) && checkCategoryVisibility(c));
  if (!cats.length) { showToast('Todas as roletas deste grupo estão bloqueadas!', 'error'); return; }
  const group = getActiveGroup();
  pushUndo(`Girar ${group?.name || 'grupo'}`);
  startAutoSpin(cats, group ? `Girando ${group.name}` : 'Girando grupo');
}

function spinAllCategories() {
  if (STATE.spinning || AUTO.active) return;
  const cats = STATE.categories.filter(c => !STATE.lockedCategories.has(c.id) && checkCategoryVisibility(c));
  if (!cats.length) { showToast('Todas as roletas estão bloqueadas!', 'error'); return; }
  pushUndo('Girar tudo');
  startAutoSpin(cats, 'Girando todas as roletas');
}

function startAutoSpin(cats, label) {
  AUTO.active = true;
  AUTO.queue  = [...cats];
  AUTO.total  = cats.length;
  AUTO.done   = 0;
  AUTO.animId = null;
  AUTO.label  = label;

  document.getElementById('autospin-progress').hidden = false;
  document.getElementById('spin-btn').disabled        = true;
  document.getElementById('spin-group-btn').disabled  = true;
  document.getElementById('spin-all-btn').disabled    = true;
  document.getElementById('add-to-oc-btn').disabled   = true;

  doNextAutoSpin();
}

function doNextAutoSpin() {
  if (!AUTO.active) { endAutoSpin(true); return; }
  if (AUTO.queue.length === 0) { endAutoSpin(false); return; }

  const baseCat = AUTO.queue.shift();
  if (!baseCat) { endAutoSpin(false); return; }
  const cat = getDynamicCategory(baseCat);
  AUTO.done++;

  if (cat.groupId !== STATE.activeGroupId) {
    STATE.activeGroupId = cat.groupId;
    renderGroupSelector();
  }
  STATE.activeCategoryId = cat.id;
  currentAngle = 0;
  renderCategoryTabs();
  drawWheel(0, cat);
  updateAutoSpinProgress(cat);

  setTimeout(() => {
    if (!AUTO.active) { endAutoSpin(true); return; }
    runSpinAnimation(cat, { autoMode: true }, item => {
      if (!AUTO.active) { endAutoSpin(true); return; }

      // Record result in OC
      STATE.currentOC.attributes[cat.id] = {
        category: cat.name, icon: cat.icon, groupId: cat.groupId,
        value: item.text, color: item.color || SEGMENT_PALETTE[0],
      };
      
      if (!STATE.categoryAngles) STATE.categoryAngles = {};
      STATE.categoryAngles[cat.id] = currentAngle;
      
      if (!STATE.categoryResults) STATE.categoryResults = {};
      STATE.categoryResults[cat.id] = item;
      
      saveToStorage();
      renderOCPreviewChips();

      if (cat.id === 'gender') {
        syncGenderDropdown();
        renderCategoryTabs();
      }

      if (cat.id === 'hair-length') {
        const val = item.text.toLowerCase();
        if (val.includes('careca')) {
          delete STATE.currentOC.attributes['hair-style'];
        }
        renderCategoryTabs();
      }

      if (cat.id === 'occupation-area') {
        const careerAttr = STATE.currentOC.attributes['occupation-career'];
        if (careerAttr) {
          const newAreaType = getActiveOccupationArea();
          const validCareers = OCCUPATIONS_DATABASE[newAreaType] || [];
          const isValid = validCareers.some(vc => vc.text === careerAttr.value);
          if (!isValid) {
            delete STATE.currentOC.attributes['occupation-career'];
          }
        }
        renderCategoryTabs();
      }

      // Show result briefly
      const rv = document.getElementById('result-value');
      rv.textContent = item.text;
      rv.classList.remove('pop'); void rv.offsetWidth; rv.classList.add('pop');
      document.getElementById('result-category').textContent = `${cat.icon} ${cat.name}`;
      document.getElementById('result-display').classList.add('has-result');

      setTimeout(doNextAutoSpin, 350);
    });
  }, 200);
}

function updateAutoSpinProgress(cat) {
  document.getElementById('autospin-label').textContent    = AUTO.label;
  document.getElementById('autospin-sub').textContent      = cat ? `${cat.icon} ${cat.name}` : '';
  document.getElementById('autospin-fraction').textContent = `${AUTO.done} / ${AUTO.total}`;
  const pct = AUTO.total > 0 ? ((AUTO.done - 1) / AUTO.total) * 100 : 0;
  document.getElementById('autospin-fill').style.width = pct + '%';
}

function endAutoSpin(cancelled) {
  AUTO.active = false;
  document.getElementById('autospin-fill').style.width = cancelled ? '0%' : '100%';
  setTimeout(() => {
    document.getElementById('autospin-progress').hidden = true;
    document.getElementById('autospin-fill').style.width = '0%';
  }, cancelled ? 0 : 700);
  updateSpinButtonState();
  document.getElementById('spin-group-btn').disabled = false;
  document.getElementById('spin-all-btn').disabled   = false;
  const activeCat = getActiveCategory();
  if (activeCat) {
    restoreSpinUI(activeCat);
  } else {
    clearSpinUI();
  }
  if (!cancelled) {
    renderProfileGroups();
    showSection('profile');
    showToast(`✦ Todas as ${AUTO.total} roletas foram sorteadas! Personagem organizado nas divisões.`, 'success');
  }
}

function cancelAutoSpin() {
  if (AUTO.animId !== null) {
    cancelAnimationFrame(AUTO.animId);
    AUTO.animId = null;
  }
  AUTO.active = false;
  AUTO.queue  = [];
  endAutoSpin(true);
  showToast('Giro automático cancelado.', 'info');
}

// ─── Sparkle ──────────────────────────────────────────────
function triggerSparkle() {
  const c = document.getElementById('wheel-container');
  for (let i = 0; i < 8; i++) {
    const s = document.createElement('div');
    s.style.cssText = `position:absolute;top:50%;left:50%;width:6px;height:6px;border-radius:50%;background:${SEGMENT_PALETTE[Math.floor(Math.random()*SEGMENT_PALETTE.length)]};pointer-events:none;z-index:20;animation:sparkle-fly 0.8s ease forwards;--dx:${(Math.random()-0.5)*260}px;--dy:${(Math.random()-0.5)*260}px;`;
    c.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}
const _ss = document.createElement('style');
_ss.textContent = `@keyframes sparkle-fly{0%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(0);opacity:0}}`;
document.head.appendChild(_ss);

// ─── OC Management & Attributes ───────────────────────────
function addResultToOC() {
  if (!STATE.lastResult) return;
  const { category, item } = STATE.lastResult;
  STATE.currentOC.attributes[category.id] = {
    category: category.name, icon: category.icon, groupId: category.groupId,
    value: item.text, color: item.color || SEGMENT_PALETTE[0],
  };
  saveToStorage();
  renderOCPreviewChips();
  
  if (category.id === 'gender') {
    syncGenderDropdown();
    renderCategoryTabs();
    drawWheel();
    updateActionBarLabels();
  }

  if (category.id === 'hair-length') {
    const val = item.text.toLowerCase();
    if (val.includes('careca')) {
      delete STATE.currentOC.attributes['hair-style'];
      if (STATE.activeCategoryId === 'hair-style') {
        const visibleCats = STATE.categories.filter(c => c.groupId === STATE.activeGroupId && checkCategoryVisibility(c));
        STATE.activeCategoryId = visibleCats.length ? visibleCats[0].id : null;
        clearSpinUI();
      }
    }
    renderCategoryTabs();
    drawWheel();
    updateActionBarLabels();
    renderProfileGroups();
  }

  if (category.id === 'occupation-area') {
    const careerAttr = STATE.currentOC.attributes['occupation-career'];
    if (careerAttr) {
      const newAreaType = getActiveOccupationArea();
      const validCareers = OCCUPATIONS_DATABASE[newAreaType] || [];
      const isValid = validCareers.some(vc => vc.text === careerAttr.value);
      if (!isValid) {
        delete STATE.currentOC.attributes['occupation-career'];
        showToast('⚠️ Ocupação anterior removida por incompatibilidade com a nova área.', 'info');
      }
    }
    if (STATE.activeCategoryId === 'occupation-career') {
      clearSpinUI();
    }
    renderCategoryTabs();
    drawWheel();
    renderProfileGroups();
    updateActionBarLabels();
  }

  document.getElementById('add-to-oc-btn').disabled = true;
  document.getElementById('spin-hint').textContent = '';
  showToast(`✦ "${item.text}" adicionado ao OC!`, 'success');
}

function renderOCPreviewChips() {
  const c    = document.getElementById('oc-preview-chips');
  const keys = Object.keys(STATE.currentOC.attributes);
  if (!keys.length) { c.innerHTML = `<span class="oc-preview-empty">Nenhum atributo ainda — comece a girar!</span>`; return; }
  c.innerHTML = '';
  keys.forEach(k => {
    const a = STATE.currentOC.attributes[k];
    const chip = document.createElement('span');
    chip.className = 'oc-chip';
    chip.style.cssText = `color:${a.color};border-color:${a.color}55;background:${a.color}18; display: flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 600; width: 100%;`;
    chip.innerHTML = `<span style="font-size:14px;">${a.icon}</span><span style="flex:1; text-align:left;"><small style="opacity:0.6; display:block; font-size:10px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom: 2px;">${a.category}</small>${a.value}</span>`;
    c.appendChild(chip);
  });
}

// ─── Divisões Mestras do Perfil (Organização Estrutural do OC) ───
const MASTER_DIVISIONS = [
  {
    id: 'appearance_style_bio',
    title: 'Aparência, Físico, Biologia & Estilo',
    icon: '🎨',
    color: '#ff6eb4',
    badge: 'Design & Visual',
    match: (key, attr) => {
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
    badge: 'Mente & Psicologia',
    match: (key, attr) => {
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
    badge: 'História & Universo',
    match: (key, attr) => {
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
    badge: 'Conteúdo Íntimo',
    match: (key, attr) => {
      return attr.groupId === 'intimidade';
    }
  }
];

function renderProfileGroups() {
  const container = document.getElementById('profile-groups');
  const attrs = STATE.currentOC.attributes;
  const keys  = Object.keys(attrs);

  // Atualiza o prompt de IA em tempo real
  updateAIPrompt();

  if (!keys.length) {
    container.innerHTML = `<p class="no-attributes">Nenhum atributo ainda.<br>Vá para <strong>Roletas</strong> ou <strong>Furry</strong> e crie seu personagem!</p>`;
    return;
  }
  container.innerHTML = '';

  MASTER_DIVISIONS.forEach(division => {
    // Esconde seção de intimidade se o personagem for menor de idade
    if (division.id === 'intimacy_romance' && isMinorAgeGroup(STATE.currentOC.ageGroup)) return;

    const divKeys = keys.filter(k => division.match(k, attrs[k]));
    if (!divKeys.length) return;

    const section = document.createElement('div');
    section.className = 'profile-group-section';
    section.style.marginBottom = '22px';
    section.style.border = `1px solid ${division.color}35`;
    section.style.borderRadius = 'var(--radius-md)';
    section.style.padding = '14px 16px';
    section.style.background = `rgba(18, 18, 28, 0.45)`;

    const header = document.createElement('div');
    header.className = 'profile-group-header';
    header.style.marginBottom = '12px';
    header.style.display = 'flex';
    header.style.alignItems = 'center';
    header.style.justifyContent = 'space-between';
    header.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="profile-group-dot" style="background:${division.color}"></div>
        <span style="font-weight:700;font-size:14.5px;color:var(--text-primary);letter-spacing:.3px;">${division.icon} ${division.title}</span>
      </div>
      <span style="font-size:11px;padding:3px 9px;border-radius:12px;background:${division.color}20;color:${division.color};font-weight:600;border:1px solid ${division.color}40;">${divKeys.length} características</span>
    `;
    section.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'profile-group-attrs';

    divKeys.forEach(k => {
      const a = attrs[k];
      const card = document.createElement('div');
      card.className = 'attr-card';
      card.style.borderLeftColor = a.color || division.color;

      if (k === 'custom-palette') {
        const hexes = a.value.split(', ');
        card.innerHTML = `
          <div class="attr-category">${a.icon} ${a.category}</div>
          <div class="attr-value">Personalizada</div>
          <div class="palette-attr-swatches">
            ${hexes.map(h => `<div class="palette-mini-swatch" style="background:${h}" title="${h}"></div>`).join('')}
          </div>
          <button class="attr-remove" onclick="removeAttribute('${k}')">✕</button>
        `;
      } else {
        const cat = STATE.categories.find(c => c.id === k);
        if (cat && cat.items && cat.items.length > 0) {
          const optionsHTML = cat.items.map(i => `<option value="${i.text.replace(/"/g, '&quot;')}" ${i.text === a.value ? 'selected' : ''}>${i.text}</option>`).join('');
          card.innerHTML = `
            <div class="attr-category">${a.icon} ${a.category}</div>
            <select class="attr-value-select" onchange="updateProfileAttribute('${k}', this.value)" style="width:calc(100% - 24px); background:var(--bg-elevated); border:1px dashed var(--border); color:var(--text-primary); font-size:13px; font-weight:600; padding:4px; margin-top:4px; border-radius:4px; cursor:pointer; outline:none;">
              ${optionsHTML}
            </select>
            <button class="attr-remove" onclick="removeAttribute('${k}')">✕</button>
          `;
        } else {
          card.innerHTML = `<div class="attr-category">${a.icon} ${a.category}</div><div class="attr-value">${a.value}</div><button class="attr-remove" onclick="removeAttribute('${k}')">✕</button>`;
        }
      }
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

window.updateProfileAttribute = function(categoryId, newValueText) {
  const cat = STATE.categories.find(c => c.id === categoryId);
  if (!cat) return;
  const item = cat.items.find(i => i.text === newValueText);
  if (!item) return;
  
  STATE.currentOC.attributes[categoryId] = {
    category: cat.name,
    icon: cat.icon,
    value: item.text,
    color: item.color,
    groupId: cat.groupId
  };
  saveToStorage();
  renderOCPreviewChips();
  renderProfileGroups();
  showToast('Atributo atualizado.', 'success');
};

function removeAttribute(key) {
  delete STATE.currentOC.attributes[key];
  if (STATE.categoryResults) delete STATE.categoryResults[key];
  saveToStorage(); renderOCPreviewChips(); renderProfileGroups();
  showToast('Atributo removido.', 'info');
  if (STATE.activeCategoryId === key) {
    const activeCat = getActiveCategory();
    if (activeCat) restoreSpinUI(activeCat);
  }
}

function clearOC() {
  showConfirmModal(
    '🗑️ Limpar OC Atual',
    'Todos os atributos do personagem atual serão apagados. Esta ação pode ser desfeita com o botão ↩️ Desfazer.',
    'Limpar Tudo',
    () => {
      pushUndo('Limpar OC');
      STATE.currentOC = { id: null, name: '', description: '', avatar: '🧙', attributes: {}, anatomy: { breasts: false, penis: false, vulva: false }, ageGroup: 'jovem-adulto' };
      avatarIndex = 0;
      STATE.categoryAngles = {};
      STATE.categoryResults = {};
      saveToStorage();
      syncUIFromState();
      renderOCPreviewChips();
      renderProfileGroups();
      renderCategoryTabs();
      renderGroupSelector();
      drawWheel();
      clearSpinUI();
      showToast('OC limpo! Pronto para um novo personagem.', 'info');
    }
  );
}

function createNewOCFromTab() {
  if (!confirm('Criar um novo OC? O espaço de trabalho atual será limpo (certifique-se de ter salvo o OC atual).')) return;
  STATE.currentOC = { id: null, name: '', description: '', avatar: '🧙', attributes: {}, anatomy: { breasts: false, penis: false, vulva: false }, ageGroup: 'jovem-adulto' };
  avatarIndex = 0;
  STATE.categoryAngles = {};
  STATE.categoryResults = {};

  saveToStorage();
  syncUIFromState();
  renderOCPreviewChips(); 
  renderProfileGroups(); 
  renderCategoryTabs();
  renderGroupSelector();
  drawWheel();
  clearSpinUI();
  showToast('Pronto para criar um novo personagem!', 'info');
  showSection('roulette');
}

function cycleAvatar() {
  if (STATE.currentOC.avatarImage) {
    delete STATE.currentOC.avatarImage;
    saveToStorage();
    syncUIFromState();
    showToast('🖼️ Retrato de IA removido. Emojis reativados.', 'info');
    return;
  }
  avatarIndex = (avatarIndex + 1) % AVATARS.length;
  STATE.currentOC.avatar = AVATARS[avatarIndex];
  const emojiSpan = document.getElementById('profile-avatar-emoji');
  if (emojiSpan) emojiSpan.textContent = STATE.currentOC.avatar;
  saveToStorage();
}

// ─── Profile DB / List saving ─────────────────────────────
function saveCurrentOC() {
  const name = (document.getElementById('oc-name-input').value || STATE.currentOC.name || '').trim();
  if (!name) {
    showToast('Dê um nome ao seu OC antes de salvar!', 'error');
    showSection('profile');
    document.getElementById('oc-name-input').focus();
    return;
  }
  STATE.currentOC.name = name;
  STATE.currentOC.description = document.getElementById('oc-desc-input').value.trim();

  if (!STATE.currentOC.id) {
    STATE.currentOC.id = `oc-${Date.now()}`;
    SAVED_OCS.push(JSON.parse(JSON.stringify(STATE.currentOC)));
    showToast(`🧬 "${name}" salvo como novo OC!`, 'success');
  } else {
    const idx = SAVED_OCS.findIndex(o => o.id === STATE.currentOC.id);
    if (idx !== -1) {
      SAVED_OCS[idx] = JSON.parse(JSON.stringify(STATE.currentOC));
      showToast(`🧬 "${name}" atualizado com sucesso!`, 'success');
    } else {
      SAVED_OCS.push(JSON.parse(JSON.stringify(STATE.currentOC)));
      showToast(`🧬 "${name}" salvo!`, 'success');
    }
  }

  saveSavedOCs();
  saveToStorage();
  renderSavedOCs();
  syncUIFromState();
}

function saveAsNewOC() {
  STATE.currentOC.id = null;
  saveCurrentOC();
}

function renderSavedOCs() {
  const grid = document.getElementById('saved-ocs-grid');
  const noOcs = document.getElementById('no-ocs-msg');
  const countLabel = document.getElementById('oc-count-label');

  countLabel.textContent = `${SAVED_OCS.length} OC(s) salvo(s)`;

  if (SAVED_OCS.length === 0) {
    grid.innerHTML = '';
    noOcs.hidden = false;
    return;
  }
  noOcs.hidden = true;
  grid.innerHTML = '';

  SAVED_OCS.forEach(oc => {
    const card = document.createElement('div');
    card.className = 'saved-oc-card';

    // Preview chips from their attributes
    const keys = Object.keys(oc.attributes).slice(0, 3);
    const chipsHtml = keys.map(k => {
      const a = oc.attributes[k];
      return `<span class="saved-oc-chip" style="color:${a.color};border-color:${a.color}50;background:${a.color}10">${a.icon} ${a.value}</span>`;
    }).join('');

    card.innerHTML = `
      <div class="saved-oc-avatar">${oc.avatar || '🧙'}</div>
      <div class="saved-oc-name">${oc.name || 'Sem Nome'}</div>
      <div class="saved-oc-chips">${chipsHtml || '<span style="font-size:11px;color:var(--text-muted);font-style:italic">Sem atributos ainda</span>'}</div>
      <div class="saved-oc-actions">
        <button class="saved-oc-load" onclick="loadSavedOC('${oc.id}')">🧬 Carregar</button>
        <button class="saved-oc-delete" onclick="deleteSavedOC('${oc.id}')" title="Deletar permanentemente">🗑️</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function loadSavedOC(id) {
  const oc = SAVED_OCS.find(o => o.id === id);
  if (!oc) return;
  STATE.currentOC = JSON.parse(JSON.stringify(oc));
  avatarIndex = AVATARS.indexOf(STATE.currentOC.avatar || '🧙');
  if (avatarIndex === -1) avatarIndex = 0;

  saveToStorage();
  syncUIFromState();
  renderOCPreviewChips();
  renderProfileGroups();
  renderCategoryTabs();
  renderGroupSelector();
  drawWheel();
  clearSpinUI();
  showSection('profile');
  showToast(`🧬 "${oc.name}" carregado com sucesso!`, 'success');
}

function deleteSavedOC(id) {
  const oc = SAVED_OCS.find(o => o.id === id);
  if (!oc || !confirm(`Tem certeza que deseja deletar "${oc.name}"?`)) return;

  SAVED_OCS = SAVED_OCS.filter(o => o.id !== id);
  saveSavedOCs();
  renderSavedOCs();

  if (STATE.currentOC.id === id) {
    STATE.currentOC.id = null;
  }
  showToast(`Atributo deletado`, 'info');
}

// ─── Name Generator ───────────────────────────────────────
function generateOCName() {
  const firsts = [
    'Alistair', 'Kaelen', 'Zephyr', 'Arthur', 'Dante', 'Cassian', 'Valerius', 'Lysander', 'Orion', 'Gideon', 'Magnus', 'Silas',
    'Seraphina', 'Lyra', 'Evangeline', 'Morgana', 'Freya', 'Aurora', 'Vespera', 'Celeste', 'Diana', 'Iris', 'Hesperia', 'Lilith',
    'Ash', 'Phoenix', 'Robin', 'Nova', 'Sage', 'Raven', 'Winter', 'River', 'Storm', 'Echo', 'Onyx', 'Ember', 'Luna', 'Sol'
  ];
  const lasts = [
    'Shadowweaver', 'Stormborn', 'Ironheart', 'Silvervale', 'Ravencrest', 'Nightshade', 'Starseeker', 'Whisperwind', 'Blackwood',
    'Bloodthorn', 'Goldweaver', 'Sunrider', 'Frostmourne', 'Oakshield', 'Elderspire', 'Dawnbreaker', 'Wyrmscale', 'Valeriar'
  ];
  const first = firsts[Math.floor(Math.random() * firsts.length)];
  const last = lasts[Math.floor(Math.random() * lasts.length)];
  const fullname = `${first} ${last}`;
  document.getElementById('oc-name-input').value = fullname;
  STATE.currentOC.name = fullname;
  saveToStorage();
  showToast(`🎲 Nome gerado: ${fullname}`, 'info');
}

// ─── Age & Birthday Generator (Zodiac aligned + Chinese Zodiac) ──
const ZODIAC_RANGES = {
  '♈ Áries': { start: { m: 3, d: 21 }, end: { m: 4, d: 19 } },
  '♉ Touro': { start: { m: 4, d: 20 }, end: { m: 5, d: 20 } },
  '♊ Gêmeos': { start: { m: 5, d: 21 }, end: { m: 6, d: 20 } },
  '♋ Câncer': { start: { m: 6, d: 21 }, end: { m: 7, d: 22 } },
  '♌ Leão': { start: { m: 7, d: 23 }, end: { m: 8, d: 22 } },
  '♍ Virgem': { start: { m: 8, d: 23 }, end: { m: 9, d: 22 } },
  '♎ Libra': { start: { m: 9, d: 23 }, end: { m: 10, d: 22 } },
  '♏ Escorpião': { start: { m: 10, d: 23 }, end: { m: 11, d: 21 } },
  '♐ Sagitário': { start: { m: 11, d: 22 }, end: { m: 12, d: 21 } },
  '♑ Capricórnio': { start: { m: 12, d: 22 }, end: { m: 1, d: 19 } },
  '♒ Aquário': { start: { m: 1, d: 20 }, end: { m: 2, d: 18 } },
  '♓ Peixes': { start: { m: 2, d: 19 }, end: { m: 3, d: 20 } }
};

const CHINESE_ZODIAC_ANIMALS = [
  { name: 'Macaco', icon: '🐒' }, // 0
  { name: 'Galo', icon: '🐓' },   // 1
  { name: 'Cão', icon: '🐕' },    // 2
  { name: 'Porco', icon: '🐖' },   // 3
  { name: 'Rato', icon: '🐀' },    // 4
  { name: 'Boi', icon: '🐂' },     // 5
  { name: 'Tigre', icon: '🐅' },   // 6
  { name: 'Coelho', icon: '🐇' },  // 7
  { name: 'Dragão', icon: '🐉' },  // 8
  { name: 'Serpente', icon: '🐍' },// 9
  { name: 'Cavalo', icon: '🐎' },  // 10
  { name: 'Cabra', icon: '🐐' }    // 11
];

const MONTH_NAMES = ["", "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

function daysInMonth(m) {
  return [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
}

function generateAge() {
  // 1. Deducing the zodiac sign
  let signName = '';
  let alignedFromOC = false;
  const ocZodiacAttr = STATE.currentOC.attributes['zodiac'];

  if (ocZodiacAttr && ocZodiacAttr.value) {
    const val = ocZodiacAttr.value;
    const matchKey = Object.keys(ZODIAC_RANGES).find(k => val.includes(k.substring(2)));
    if (matchKey) {
      signName = matchKey;
      alignedFromOC = true;
    }
  }

  // If no zodiac attribute, pick a random zodiac sign
  if (!signName) {
    const keys = Object.keys(ZODIAC_RANGES);
    signName = keys[Math.floor(Math.random() * keys.length)];
  }

  // 2. Generating a birthday within that zodiac's exact range
  const range = ZODIAC_RANGES[signName];
  const useEndMonth = Math.random() > 0.5;
  let birthMonth, birthDay;

  if (!useEndMonth) {
    birthMonth = range.start.m;
    const maxDay = daysInMonth(birthMonth);
    birthDay = Math.floor(Math.random() * (maxDay - range.start.d + 1)) + range.start.d;
  } else {
    birthMonth = range.end.m;
    birthDay = Math.floor(Math.random() * range.end.d) + 1;
  }

  const birthdayStr = `${birthDay} de ${MONTH_NAMES[birthMonth]}`;

  // 3. Generate Age (restricted by the selected ageGroup)
  const ageGroup = STATE.currentOC.ageGroup || 'jovem-adulto';
  let age = 0;

  if (ageGroup === 'crianca') {
    age = Math.floor(Math.random() * (12 - 5 + 1)) + 5; // 5-12
  } else if (ageGroup === 'adolescente') {
    age = Math.floor(Math.random() * (17 - 13 + 1)) + 13; // 13-17
  } else if (ageGroup === 'jovem-adulto') {
    age = Math.floor(Math.random() * (30 - 18 + 1)) + 18; // 18-30
  } else if (ageGroup === 'adulto') {
    age = Math.floor(Math.random() * (59 - 31 + 1)) + 31; // 31-59
  } else if (ageGroup === 'idoso') {
    age = Math.floor(Math.random() * (95 - 60 + 1)) + 60; // 60-95
  }

  // 4. Deducing Chinese Zodiac based on birth year
  // Let's assume current system year is 2026
  const birthYear = 2026 - age;
  
  // Adjust birthYear for Chinese Zodiac logic (Lunar new year falls Jan/Feb)
  let czYear = birthYear;
  if (birthMonth === 1 || (birthMonth === 2 && birthDay < 20)) {
    czYear -= 1;
  }
  
  const czIndex = ((czYear % 12) + 12) % 12;
  const chineseZodiac = CHINESE_ZODIAC_ANIMALS[czIndex];

  // Calculate Birth Era
  let era = '';
  if (birthYear >= 2010) {
    era = 'Era da Hiperconexão (Moderna)';
  } else if (birthYear >= 1990) {
    era = 'Era Digital e Internet';
  } else if (birthYear >= 1970) {
    era = 'Era Synthwave e Retrô';
  } else if (birthYear >= 1950) {
    era = 'Era Espacial e Vintage';
  } else if (birthYear >= 1930) {
    era = 'Era do Rádio (Pós-Guerra)';
  } else {
    era = 'Era Industrial Clássica';
  }

  // 5. Save generated details into a temporary global
  TEMP_GENERATED_AGE = {
    age: `${age} anos`,
    birthday: birthdayStr,
    sign: signName,
    chineseZodiac: `${chineseZodiac.icon} ${chineseZodiac.name}`,
    year: birthYear,
    era: era,
    alignedFromOC
  };

  // 6. Render to UI
  const display = document.getElementById('age-display');
  display.innerHTML = `
    <div class="age-row">
      <span class="age-row-icon">🎂</span>
      <span class="age-row-label">Idade</span>
      <span class="age-row-value">${TEMP_GENERATED_AGE.age} <small style="opacity:0.6;font-size:11px">(nasc. ${birthYear})</small></span>
    </div>
    <div class="age-row">
      <span class="age-row-icon">📅</span>
      <span class="age-row-label">Aniversário</span>
      <span class="age-row-value">${TEMP_GENERATED_AGE.birthday}</span>
    </div>
    <div class="age-row">
      <span class="age-row-icon">⏳</span>
      <span class="age-row-label">Época / Era</span>
      <span class="age-row-value" style="font-weight:700; color:var(--accent-orange);">${TEMP_GENERATED_AGE.era}</span>
    </div>
    <div class="age-row">
      <span class="age-row-icon">⭐</span>
      <span class="age-row-label">Signo</span>
      <span class="age-row-value">${TEMP_GENERATED_AGE.sign}</span>
      <span class="age-row-tag ${alignedFromOC ? 'match' : 'calc'}">${alignedFromOC ? 'Alinhado' : 'Gerado'}</span>
    </div>
    <div class="age-row">
      <span class="age-row-icon">🐉</span>
      <span class="age-row-label">H. Chinês</span>
      <span class="age-row-value">${TEMP_GENERATED_AGE.chineseZodiac}</span>
    </div>
  `;

  document.getElementById('save-age-btn').disabled = false;
  showToast('🎲 Idade e aniversário gerados!', 'info');
}

function saveAgeToOC() {
  if (!TEMP_GENERATED_AGE) return;

  STATE.currentOC.attributes['age'] = {
    category: 'Idade', icon: '🎂', groupId: 'origem',
    value: TEMP_GENERATED_AGE.age, color: '#ff6eb4',
  };

  STATE.currentOC.attributes['birthday'] = {
    category: 'Aniversário', icon: '📅', groupId: 'origem',
    value: `${TEMP_GENERATED_AGE.birthday} (${TEMP_GENERATED_AGE.sign})`, color: '#ffd700',
  };

  STATE.currentOC.attributes['birth-era'] = {
    category: 'Era de Nascimento', icon: '⏳', groupId: 'origem',
    value: TEMP_GENERATED_AGE.era, color: '#ff9f43',
  };

  STATE.currentOC.attributes['chinese-zodiac'] = {
    category: 'Horóscopo Chinês', icon: '🐉', groupId: 'extras',
    value: TEMP_GENERATED_AGE.chineseZodiac, color: '#3ff2c8',
  };

  // If the user generated a new sign that they didn't roll, write it back to complete alignment!
  if (!TEMP_GENERATED_AGE.alignedFromOC) {
    STATE.currentOC.attributes['zodiac'] = {
      category: 'Signo', icon: '⭐', groupId: 'extras',
      value: TEMP_GENERATED_AGE.sign, color: '#ff9f43',
    };
  }

  saveToStorage();
  renderOCPreviewChips();
  renderProfileGroups();

  document.getElementById('save-age-btn').disabled = true;
  showToast('🎂 Idade, Aniversário & Horóscopo salvos no OC!', 'success');
}

// ─── Color Palette Generator (Complementary + Analogous) ──
function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  let c = (1 - Math.abs(2 * l - 1)) * s;
  let x = c * (1 - Math.abs((h / 60) % 2 - 1));
  let m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (0 <= h && h < 60) {
    r = c; g = x; b = 0;
  } else if (60 <= h && h < 120) {
    r = x; g = c; b = 0;
  } else if (120 <= h && h < 180) {
    r = 0; g = c; b = x;
  } else if (180 <= h && h < 240) {
    r = 0; g = x; b = c;
  } else if (240 <= h && h < 300) {
    r = x; g = 0; b = c;
  } else if (300 <= h && h < 360) {
    r = c; g = 0; b = x;
  }
  let r_hex = Math.round((r + m) * 255).toString(16).padStart(2, '0');
  let g_hex = Math.round((g + m) * 255).toString(16).padStart(2, '0');
  let b_hex = Math.round((b + m) * 255).toString(16).padStart(2, '0');
  return `#${r_hex}${g_hex}${b_hex}`.toUpperCase();
}

function updatePalette(hue) {
  const bubble = document.getElementById('hue-bubble');
  bubble.style.backgroundColor = `hsl(${hue}, 75%, 58%)`;

  const primary = hslToHex(hue, 75, 58);
  const comp    = hslToHex((hue + 180) % 360, 75, 58);
  const ana1    = hslToHex((hue - 30 + 360) % 360, 75, 58);
  const ana2    = hslToHex((hue + 30) % 360, 75, 58);

  TEMP_GENERATED_PALETTE = [primary, comp, ana1, ana2];

  const swatches = document.getElementById('palette-swatches');
  const labels = ['Principal', 'Complementar', 'Análoga 1', 'Análoga 2'];

  swatches.innerHTML = TEMP_GENERATED_PALETTE.map((hex, i) => `
    <div class="palette-swatch">
      <div class="swatch-color" style="background:${hex}"></div>
      <div class="swatch-info">
        <span class="swatch-name">${labels[i]}</span>
        <span class="swatch-hex">${hex}</span>
      </div>
    </div>
  `).join('');
}

function drawColorWheel() {
  const canvas = document.getElementById('color-wheel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = cx - 6;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw HSL color wheel
  for (let angle = 0; angle < 360; angle += 1) {
    const startAngle = (angle - 0.5) * Math.PI / 180;
    const endAngle = (angle + 1.5) * Math.PI / 180;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = `hsl(${angle}, 88%, 52%)`;
    ctx.fill();
  }

  // Draw inner donut cap matching page theme
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.64, 0, Math.PI * 2);
  ctx.fillStyle = '#13111e'; // var(--bg-card)
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,120,255,0.12)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Draw handle
  const rad = STATE.selectedHue * Math.PI / 180;
  const hx = cx + Math.cos(rad) * radius * 0.82;
  const hy = cy + Math.sin(rad) * radius * 0.82;

  ctx.beginPath();
  ctx.arc(hx, hy, 7, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${STATE.selectedHue}, 88%, 52%)`;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

let isDraggingColorWheel = false;

function handleColorWheelClick(e) {
  const canvas = document.getElementById('color-wheel-canvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left - canvas.width / 2;
  const y = e.clientY - rect.top - canvas.height / 2;

  let angle = Math.round(Math.atan2(y, x) * 180 / Math.PI);
  if (angle < 0) angle += 360;

  STATE.selectedHue = angle;
  drawColorWheel();
  updatePalette(angle);
}

function setupColorWheelEvents() {
  const canvas = document.getElementById('color-wheel-canvas');
  if (!canvas) return;

  canvas.addEventListener('mousedown', e => {
    isDraggingColorWheel = true;
    handleColorWheelClick(e);
  });

  window.addEventListener('mousemove', e => {
    if (isDraggingColorWheel) {
      handleColorWheelClick(e);
    }
  });

  window.addEventListener('mouseup', () => {
    isDraggingColorWheel = false;
  });

  canvas.addEventListener('touchstart', e => {
    isDraggingColorWheel = true;
    if (e.touches[0]) handleColorWheelClick(e.touches[0]);
  });

  canvas.addEventListener('touchmove', e => {
    if (isDraggingColorWheel && e.touches[0]) {
      e.preventDefault();
      handleColorWheelClick(e.touches[0]);
    }
  });

  canvas.addEventListener('touchend', () => {
    isDraggingColorWheel = false;
  });
}

function randomizePalette() {
  const randHue = Math.floor(Math.random() * 360);
  STATE.selectedHue = randHue;
  drawColorWheel();
  updatePalette(randHue);
  showToast('🎲 Nova paleta de cores gerada!', 'info');
}

function savePaletteToOC() {
  if (TEMP_GENERATED_PALETTE.length === 0) return;

  STATE.currentOC.attributes['custom-palette'] = {
    category: 'Paleta de Cores', icon: '🎨', groupId: 'estilo',
    value: TEMP_GENERATED_PALETTE.join(', '), color: TEMP_GENERATED_PALETTE[0],
  };

  saveToStorage();
  renderOCPreviewChips();
  renderProfileGroups();

  showToast('🎨 Paleta de cores salva no perfil do OC!', 'success');
}

// ─── Export ───────────────────────────────────────────────
function buildOCText() {
  const oc = STATE.currentOC, name = oc.name || 'Sem Nome';
  let text = `╔══════════════════════════════════╗\n║  ${name.padEnd(32)}║\n╚══════════════════════════════════╝\n\n${oc.description || '(sem descrição)'}\n\n`;
  MASTER_DIVISIONS.forEach(division => {
    if (division.id === 'intimacy_romance' && isMinorAgeGroup(oc.ageGroup)) return;
    const entries = Object.entries(oc.attributes).filter(([k, a]) => division.match(k, a));
    if (!entries.length) return;
    text += `── ${division.icon} ${division.title.toUpperCase()} ${'─'.repeat(Math.max(1, 32 - division.title.length))}\n`;
    entries.forEach(([k, a]) => { text += `  ${a.icon} ${a.category}: ${a.value}\n`; });
    text += '\n';
  });
  return text + `────────────────────────────────────\nCriado com OC Forge ✦`;
}
function exportOC() {
  navigator.clipboard.writeText(buildOCText()).then(() => showToast('Perfil copiado!','success')).catch(() => showToast('Não foi possível copiar.','error'));
}
function downloadOC() {
  const n = (STATE.currentOC.name||'meu-oc').replace(/[^a-z0-9]/gi,'-').toLowerCase();
  const b = new Blob([buildOCText()],{type:'text/plain;charset=utf-8'});
  const u = URL.createObjectURL(b);
  const a = document.createElement('a'); a.href=u; a.download=`${n}.txt`; a.click(); URL.revokeObjectURL(u);
  showToast('Arquivo baixado!','success');
}

// ─── Manage Section ───────────────────────────────────────
function renderManageSidebar() {
  const list = document.getElementById('manage-category-list');
  list.innerHTML = '';
  CATEGORY_GROUPS.forEach(group => {
    const cats = STATE.categories.filter(c => c.groupId === group.id);
    if (!cats.length) return;
    const h = document.createElement('div');
    h.className = 'manage-group-header';
    h.innerHTML = `<div class="manage-group-dot" style="background:${group.color}"></div>${group.icon} ${group.name}`;
    list.appendChild(h);
    cats.forEach(cat => {
      const item = document.createElement('div');
      item.className = 'cat-manage-item' + (cat.id === STATE.manageSelectedId ? ' active' : '');
      item.innerHTML = `<span class="cat-manage-icon">${cat.icon}</span><span class="cat-manage-name">${cat.name}</span><span class="cat-manage-count">${cat.items.length}</span>`;
      item.onclick = () => openManageEditor(cat.id);
      list.appendChild(item);
    });
  });
}

function openManageEditor(id) {
  STATE.manageSelectedId = id;
  renderManageSidebar();
  const cat = STATE.categories.find(c => c.id === id);
  if (!cat) return;
  const group = CATEGORY_GROUPS.find(g => g.id === cat.groupId);
  document.getElementById('manage-editor').innerHTML = `
    <div class="editor-header">
      <div class="editor-cat-name">${cat.icon} ${cat.name} <small style="font-size:11px;opacity:0.6;font-family:var(--font-ui)">${group?.name||''}</small></div>
      <div class="editor-actions">
        <button class="editor-btn edit" onclick="openEditCategoryModal('${cat.id}')">✏️ Editar</button>
        <button class="editor-btn delete" onclick="deleteCategory('${cat.id}')">🗑️ Deletar</button>
      </div>
    </div>
    <div class="editor-items-grid">
      ${cat.items.map(i=>`<div class="editor-item-chip" style="border-left:3px solid ${i.color||'#a078ff'}">${i.text}</div>`).join('')}
    </div>`;
}

function deleteCategory(id) {
  const cat = STATE.categories.find(c => c.id === id);
  if (!cat || !confirm(`Deletar "${cat.name}"?`)) return;
  STATE.categories = STATE.categories.filter(c => c.id !== id);
  if (STATE.activeCategoryId === id) STATE.activeCategoryId = STATE.categories.find(c => c.groupId === STATE.activeGroupId)?.id || null;
  STATE.manageSelectedId = null;
  document.getElementById('manage-editor').innerHTML = `<div class="editor-placeholder"><span class="placeholder-icon">👈</span><p>Selecione uma categoria</p></div>`;
  saveToStorage(); renderManageSidebar(); renderCategoryTabs(); drawWheel(); updateActionBarLabels();
  showToast(`"${cat.name}" deletada.`, 'info');
}

// ─── Modal: New / Edit Category ───────────────────────────
let modalItemCount = 0;

function populateGroupSelect() {
  const sel = document.getElementById('cat-group-input');
  sel.innerHTML = '';
  CATEGORY_GROUPS.filter(g => !g.hiddenFromRoulette).forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id; opt.textContent = `${g.icon} ${g.name}`;
    sel.appendChild(opt);
  });
}

function openNewCategoryModal() {
  STATE.editingCategoryId = null;
  document.getElementById('modal-title').textContent = 'Nova Categoria';
  document.getElementById('cat-name-input').value  = '';
  document.getElementById('cat-icon-input').value  = '🎲';
  document.getElementById('cat-group-input').value = STATE.activeGroupId;
  renderItemsEditor([]); openModal('modal-category');
}

function openEditCategoryModal(id) {
  const cat = STATE.categories.find(c => c.id === id);
  if (!cat) return;
  STATE.editingCategoryId = id;
  document.getElementById('modal-title').textContent = `Editar: ${cat.name}`;
  document.getElementById('cat-name-input').value  = cat.name;
  document.getElementById('cat-icon-input').value  = cat.icon;
  document.getElementById('cat-group-input').value = cat.groupId || STATE.activeGroupId;
  renderItemsEditor(cat.items); openModal('modal-category');
}

function renderItemsEditor(items) {
  document.getElementById('items-editor').innerHTML = '';
  modalItemCount = 0;
  items.forEach(i => addItemRow(i.text, i.color));
  if (!items.length) addItemRow();
}

function addItemRow(text='', color=SEGMENT_PALETTE[Math.floor(Math.random()*SEGMENT_PALETTE.length)]) {
  const editor = document.getElementById('items-editor');
  const id = ++modalItemCount;
  const row = document.createElement('div');
  row.className = 'item-row'; row.id = `item-row-${id}`;
  row.innerHTML = `<input type="color" class="item-color-swatch" value="${color}"><input type="text" class="item-input" placeholder="Digite um item..." value="${escapeHtml(text)}" maxlength="30"><button class="item-remove-btn" onclick="removeItemRow(${id})">✕</button>`;
  editor.appendChild(row);
}

function removeItemRow(id) { const r=document.getElementById(`item-row-${id}`); if(r) r.remove(); }

function saveCategory() {
  const name    = document.getElementById('cat-name-input').value.trim();
  const icon    = document.getElementById('cat-icon-input').value.trim() || '🎲';
  const groupId = document.getElementById('cat-group-input').value;
  if (!name) { showToast('Insira um nome.', 'error'); return; }
  const items = [...document.querySelectorAll('.item-row')].map(r => ({
    text: r.querySelector('.item-input')?.value.trim() || '',
    color: r.querySelector('.item-color-swatch')?.value || SEGMENT_PALETTE[0],
  })).filter(i => i.text);
  if (items.length < 2) { showToast('Adicione pelo menos 2 itens.', 'error'); return; }

  if (STATE.editingCategoryId) {
    const idx = STATE.categories.findIndex(c => c.id === STATE.editingCategoryId);
    if (idx !== -1) STATE.categories[idx] = { ...STATE.categories[idx], name, icon, groupId, items };
    showToast(`"${name}" atualizada!`, 'success');
  } else {
    const nc = { id: `cat-${Date.now()}`, name, icon, groupId, items };
    STATE.categories.push(nc);
    STATE.activeGroupId = groupId; STATE.activeCategoryId = nc.id;
    showToast(`"${name}" criada!`, 'success');
  }
  saveToStorage(); renderGroupSelector(); renderCategoryTabs(); renderManageSidebar();
  if (STATE.manageSelectedId) openManageEditor(STATE.manageSelectedId);
  drawWheel(); updateActionBarLabels(); closeModal('modal-category');
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function showConfirmModal(title, message, confirmLabel, onConfirm) {
  let modal = document.getElementById('modal-confirm');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-confirm';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-box" style="max-width:400px;">
        <div class="modal-header">
          <h3 class="modal-title" id="modal-confirm-title"></h3>
          <button class="modal-close" onclick="closeModal('modal-confirm')">✕</button>
        </div>
        <div class="modal-body">
          <p id="modal-confirm-message" style="color:var(--text-secondary);font-size:14px;line-height:1.6;margin:0;"></p>
        </div>
        <div class="modal-footer">
          <button class="modal-btn secondary" onclick="closeModal('modal-confirm')">Cancelar</button>
          <button class="modal-btn danger" id="modal-confirm-ok"></button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal('modal-confirm'); });
  }
  document.getElementById('modal-confirm-title').textContent   = title;
  document.getElementById('modal-confirm-message').textContent = message;
  const okBtn = document.getElementById('modal-confirm-ok');
  okBtn.textContent = confirmLabel;
  okBtn.onclick = () => { closeModal('modal-confirm'); onConfirm(); };
  openModal('modal-confirm');
}

['modal-category', 'modal-furry-manager', 'modal-furry-prompt', 'modal-furry-trait-editor'].forEach(id => {
  const m = document.getElementById(id);
  if (m) m.addEventListener('click', function(e) { if (e.target === this) closeModal(id); });
});

// ─── Toast ────────────────────────────────────────────────
function showToast(msg, type='info') {
  const c = document.getElementById('toast-container');
  if (!c) { console.warn('[OC Forge] Toast:', msg); return; }
  const t = document.createElement('div');
  t.className = `toast ${type}`; t.textContent = msg; c.appendChild(t);
  setTimeout(() => { t.style.animation='toast-out 0.3s ease forwards'; setTimeout(()=>t.remove(),300); }, 3000);
}

// ─── Utils ────────────────────────────────────────────────
function escapeHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

// ─── Keyboard ─────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;
  if (e.code === 'Space'  && !STATE.spinning && !AUTO.active) { e.preventDefault(); spinWheel(); }
  if (e.code === 'Enter'  && STATE.lastResult && !document.getElementById('add-to-oc-btn').disabled) addResultToOC();
  if (e.key  === 'Escape' && AUTO.active) cancelAutoSpin();
});

// ─── AI Image Prompt Generator ────────────────────────────
const PROMPT_MAPS = {
  // Cor do Cabelo
  'hair-color': {
    'Preto': 'black hair', 'Loiro': 'blonde hair', 'Ruivo': 'red hair', 'Castanho': 'brown hair',
    'Branco': 'white hair', 'Cinza': 'grey hair', 'Roxo': 'purple hair', 'Azul': 'blue hair',
    'Rosa': 'pink hair', 'Verde': 'green hair', 'Laranja': 'orange hair', 'Platinado': 'platinum blonde hair'
  },
  // Textura do Cabelo
  'hair-type': {
    'Liso': 'straight', 'Ondulado': 'wavy', 'Cacheado': 'curly', 'Crespo': 'coily/kinky',
    'Trançado': 'braided', 'Com Dreads': 'dreadlocked', 'Com Ondas (Waves)': 'waves styled'
  },
  // Comprimento do Cabelo
  'hair-length': {
    'Careca (Rendido)': 'bald head', 'Muito Curto': 'very short', 'Curto': 'short',
    'Médio': 'medium-length', 'Longo': 'long', 'Muito Longo': 'very long'
  },
  // Corte / Penteado
  'hair-style': {
    'Pixie Moderno': 'modern pixie cut', 'Fade / Degradê': 'undercut fade hairstyle',
    'Bob Chanel': 'classic bob cut', 'Mullet Moderno': 'modern mullet hairstyle',
    'Solto e Ondulado': 'loose flowy style', 'Rabo de Cavalo Alto': 'high ponytail',
    'Space Buns': 'double space buns'
  },
  // Tipo de Rosto
  'face-type': {
    'Rosto Oval': 'oval face shape', 'Rosto Redondo': 'round face shape',
    'Rosto Quadrado': 'square face shape', 'Rosto Coração': 'heart-shaped face',
    'Rosto Diamante': 'diamond face shape', 'Rosto Triangular': 'triangular face shape'
  },
  // Cor dos Olhos
  'eye-color': {
    'Castanho': 'brown eyes', 'Verde': 'green eyes', 'Azul': 'blue eyes', 'Preto': 'dark black eyes',
    'Cinza': 'grey eyes', 'Âmbar': 'amber eyes', 'Violeta': 'violet eyes', 'Vermelho': 'red eyes',
    'Dourado': 'golden eyes', 'Heterocromia': 'heterochromia eyes (two different colors)',
    'Sem Íris': 'solid white eyes without irises', 'Rosa': 'pink eyes'
  },
  // Tom de Pele
  'skin-tone': {
    'Muito Claro': 'very pale skin', 'Claro': 'fair skin', 'Médio Claro': 'light tan skin',
    'Médio': 'medium olive skin', 'Moreno': 'tan skin', 'Escuro': 'dark brown skin',
    'Muito Escuro': 'deep dark skin', 'Acinzentado': 'ashy grey skin',
    'Azulado': 'blue skin tone', 'Esverdeado': 'green skin tone',
    'Dourado': 'warm golden skin tone', 'Perolado': 'luminescent pearlescent skin'
  },
  // Estatura
  'height': {
    'Muito Baixo': 'very short stature', 'Baixo': 'petite/short', 'Médio': 'average height',
    'Alto': 'tall', 'Muito Alto': 'very tall', 'Enorme': 'giant stature'
  },
  // Tipo Físico
  'body-type': {
    'Magro': 'slender body', 'Esguio': 'lanky/lean body', 'Atlético': 'athletic built',
    'Musculoso': 'muscular physique', 'Robusto': 'stocky/robust build', 'Curvilíneo': 'curvy body shape',
    'Andrógino': 'androgynous build', 'Frágil': 'frail/delicate frame', 'Monstruoso': 'monstrous towering build'
  },
  // Marca Especial
  'special-mark': {
    'Cicatriz no Rosto': 'a prominent facial scar', 'Tatuagem Mágica': 'glowing magical tattoos',
    'Olhos Diferentes': 'mystical unique eyes', 'Marca de Nascença': 'a distinct birthmark',
    'Símbolo Rúnico': 'etched glowing runes on skin', 'Escamas': 'subtle reptilian scales',
    'Chifres Pequenos': 'small horns on forehead', 'Orelhas Pontudas': 'pointed elf ears',
    'Cauda': 'a prehensile tail', 'Asas Pequenas': 'small wings on back',
    'Sem Marca': '', 'Brilho Natural': 'a soft natural bioluminescent glow'
  },
  // Estilo de Roupa
  'clothing-style': {
    'Casual': 'casual modern clothing', 'Elegante': 'elegant tailored suit', 'Nobre / Realeza': 'royal ornate noble robes',
    'Trapos / Pobre': 'tattered ragged clothes', 'Armadura Leve': 'light leather armor',
    'Armadura Pesada': 'heavy metallic plate armor', 'Manto de Mago': 'flowing mystical mage robes',
    'Viajante / Aventureiro': 'rugged adventurer clothing with cloak', 'Gótico / Dark': 'dark gothic attire with lace',
    'Rebelde / Punk': 'punk rock leather jacket and metal studs', 'Exótico / Dançarino': 'ornate colorful dancer costume',
    'Uniforme / Militar': 'structured military officer uniform', 'Futurista / Sci-Fi': 'sleek high-tech futuristic suit',
    'Sensual / Ousado': 'revealing provocative clothing', 'Ninja / Furtivo': 'dark sleek shinobi stealth gear',
    'Sacerdote / Clerical': 'pure ceremonial clerical vestments', 'Bardo / Festivo': 'extravagant colorful bard performer outfit'
  },
  // Estética
  'aesthetic': {
    'Punk': 'punk rock aesthetic', 'Cyberpunk': 'cyberpunk neon style', 'Goth': 'gothic dark aesthetic', 'Emo': 'emo scene fashion',
    'Scene': 'colorful scene core fashion', 'Grunge': '90s grunge flannel look', 'Metalhead': 'heavy metal band shirt and leather studs',
    'Raver': 'vibrant neon raver outfit with glow sticks', 'Hip Hop': 'oversized street wear hip-hop style',
    'Skater': '90s skater wear with sneakers', 'Surfista': 'beachy laid-back surfer aesthetic',
    'Otaku': 'anime-inspired streetwear otaku aesthetic', 'Geek': 'classic casual geek aesthetic',
    'Lolita Fashion': 'elaborate frilly Lolita fashion dress', 'Visual Kei': 'flamboyant visual kei rock style',
    'Gyaru': 'trendy japanese gyaru glam fashion', 'Boho': 'bohemian chic flowy dress',
    'Hippie': 'tie-dye colorful hippie fashion', 'Minimalista': 'clean minimalist sleek fashion',
    'Dark Academia': 'dark academia vintage prep outfit, tweed jacket', 'Light Academia': 'light academia soft beige preppy clothes',
    'Techwear': 'futuristic black techwear with straps and pockets', 'Steampunk': 'steampunk brass goggles and corset vest',
    'Dieselpunk': 'gritty dieselpunk leather and aviator gear', 'Atompunk': 'retro-futuristic mid-century atompunk attire',
    'Vaporwave': '90s vaporwave pastel neon style', 'Y2K': 'futuristic retro Y2K glitter fashion',
    'Clean Girl': 'sleek clean girl aesthetic, gold hoop earrings and hair bun', 'Old Money': 'luxurious quiet luxury old money preppy look',
    'Coquette': 'soft dainty coquette ribbons and bows aesthetic', 'Balletcore': 'graceful balletcore wrap top and tulle skirt',
    'Cottagecore': 'rustic cottagecore floral dress with apron', 'Fairycore': 'ethereal fairycore gossamer fabric and butterfly details',
    'Goblincore': 'earthy messy goblincore patches and mossy tones', 'Dreamcore': 'surreal dreamcore dreamlike pastel atmosphere',
    'Weirdcore': 'bizarre glitched weirdcore aesthetic', 'Clowncore': 'colorful whimsical clowncore ruff collar',
    'Kidcore': 'bright primary color kidcore plastic toys aesthetic', 'Kawaii': 'cute oversized pastel pastel-kawaii apparel',
    'Kemono': 'fluffy anthro kemono beast-like features', 'Furry': 'furry anthropomorphic creature look',
    'Monster Lover': 'fantasy dark creature companion', 'Biker': 'badass black leather motorcycle jacket and boots',
    'Cowboy Urbano': 'western urban cowboy boots, denim and hat', 'Militarcore': 'tactical army military apparel',
    'Clubber': 'shining futuristic clubber rave clothes', 'E-Girl': 'striped sleeves e-girl fashion and heavy eyeliner',
    'E-Boy': 'grunge chain necklaces e-boy fashion', 'Streamer Culture': 'gamer gaming headset and neon room lighting',
    'Cosplayer': 'elaborate fantasy cosplay costume', 'Tradicionalista': 'timeless traditional historical cultural robes',
    'Ocultista': 'dark occultist ritual hood and robes', 'Cultista Cósmico': 'cosmic cultist stardust nebula patterned cloak'
  },
  // Acessório Marcante
  'accessory': {
    'Óculos de Grau': 'prescription glasses', 'Monóculo': 'a classic gold monocle', 'Máscara Facial': 'a sleek protective face mask',
    'Máscara de Gás': 'an industrial gas mask', 'Tapa-olho': 'a dark leather eyepatch', 'Brincos Longos': 'dangling ornate earrings',
    'Piercing no Nariz': 'a small nose piercing', 'Choker de Couro': 'a black leather choker collar', 'Colar de Contas': 'a colorful beaded necklace',
    'Amuleto Rúnico': 'a glowing runic amulet around the neck', 'Cachecol Longo': 'a long cozy knit scarf', 'Luvas de Couro': 'dark leather gloves',
    'Relógio de Bolso': 'a vintage brass pocket watch', 'Anéis Múltiplos': 'multiple silver rings on fingers', 'Presilha de Cabelo': 'a decorative hair clip',
    'Bandana': 'a patterned fabric bandana', 'Coroa de Flores': 'a beautiful fresh flower crown', 'Tiara / Diadema': 'a delicate silver circlet tiara'
  },
  // Arma / Item de Batalha
  'weapon': {
    'Espada Longa': 'holding a polished steel longsword', 'Adaga Furtiva': 'wielding a sleek concealed dagger',
    'Arco e Flecha': 'carrying an elegant recurve wooden bow', 'Cajado Mágico': 'holding a tall glowing magical staff',
    'Escudo de Batalha': 'bearing a sturdy iron heater shield', 'Machado de Guerra': 'wielding a heavy double-bitted battleaxe',
    'Lança Rúnica': 'holding an ornate runic spear', 'Martelo de Guerra': 'wielding a heavy metallic warhammer',
    'Livro de Feitiços': 'holding an open glowing spellbook', 'Garras de Combate': 'equipped with razor-sharp metal gauntlet claws',
    'Estilingue / Funda': 'carrying a leather sling pocket', 'Sem Arma': 'standing in a peaceful pose without weapons',
    'Foice Gigante': 'wielding a towering dark war scythe', 'Chicote de Fogo': 'wielding a whip crackling with magical fire',
    'Besta Rápida': 'carrying a compact tactical crossbow', 'Espada de Duas Mãos': 'resting a massive two-handed greatsword on shoulders',
    'Catalisador Flutuante': 'with a glowing magical orb floating near hands'
  }
};

function translateValue(catId, value) {
  if (value === undefined || value === null) return '';
  const valStr = String(value);
  if (PROMPT_MAPS[catId] && PROMPT_MAPS[catId][valStr] !== undefined) {
    return PROMPT_MAPS[catId][valStr];
  }
  // Fallback: remove emojis and return clean lowercased text
  const clean = valStr.replace(/[\u{1F300}-\u{1FAFF}]/gu, '').replace(/[^a-zA-Z0-9\sà-úÀ-ÚçÇ-]/g, '').trim();
  return clean.toLowerCase();
}

function generateAIPrompt() {
  const oc = STATE.currentOC;
  const attrs = oc.attributes;
  
  // 1. Resolve Gender and Age Group
  let genderVal = attrs['gender']?.value || '';
  let ageGrp = oc.ageGroup || 'jovem-adulto';
  
  let genderWord = 'person';
  if (genderVal.includes('Masculino')) genderWord = 'man';
  else if (genderVal.includes('Feminino')) genderWord = 'woman';
  else if (genderVal.includes('Não-Binário')) genderWord = 'non-binary person';
  else if (genderVal.includes('Andrógino')) genderWord = 'androgynous person';
  else if (genderVal.includes('Transgênero')) genderWord = 'transgender person';
  else if (genderVal.includes('Demigênero')) genderWord = 'demigender person';
  else if (genderVal.includes('Gênero Fluido')) genderWord = 'genderfluid person';
  else if (genderVal.includes('Agênero')) genderWord = 'agender person';
  
  let ageWord = 'young adult';
  if (ageGrp === 'crianca') {
    ageWord = 'child';
    if (genderWord === 'man') { genderWord = 'boy'; ageWord = 'young'; }
    else if (genderWord === 'woman') { genderWord = 'girl'; ageWord = 'young'; }
  } else if (ageGrp === 'adolescente') {
    ageWord = 'teenage';
    if (genderWord === 'man') { genderWord = 'boy'; ageWord = ''; }
    else if (genderWord === 'woman') { genderWord = 'girl'; ageWord = ''; }
  } else if (ageGrp === 'jovem-adulto') {
    ageWord = 'young adult';
  } else if (ageGrp === 'adulto') {
    ageWord = 'adult';
  } else if (ageGrp === 'idoso') {
    ageWord = 'elderly';
  }

  // 2. Physical Details
  let height = attrs['height'] ? translateValue('height', attrs['height'].value) : '';
  let bodyType = attrs['body-type'] ? translateValue('body-type', attrs['body-type'].value) : '';
  let skinTone = attrs['skin-tone'] ? translateValue('skin-tone', attrs['skin-tone'].value) : '';
  let faceType = attrs['face-type'] ? translateValue('face-type', attrs['face-type'].value) : '';
  let eyeColor = attrs['eye-color'] ? translateValue('eye-color', attrs['eye-color'].value) : '';
  
  // 3. Hair compilation
  let hairStr = '';
  const hairLen = attrs['hair-length']?.value || '';
  if (hairLen.includes('Careca')) {
    hairStr = 'bald head';
  } else {
    let parts = [];
    const lenTrans = attrs['hair-length'] ? translateValue('hair-length', attrs['hair-length'].value) : '';
    const typeTrans = attrs['hair-type'] ? translateValue('hair-type', attrs['hair-type'].value) : '';
    const colorTrans = attrs['hair-color'] ? translateValue('hair-color', attrs['hair-color'].value) : '';
    const styleTrans = attrs['hair-style'] ? translateValue('hair-style', attrs['hair-style'].value) : '';

    if (lenTrans) parts.push(lenTrans);
    if (typeTrans) parts.push(typeTrans);
    if (colorTrans) parts.push(colorTrans);
    
    let baseHair = parts.join(' ');
    if (baseHair) {
      if (styleTrans) {
        hairStr = `${baseHair} hair styled in a ${styleTrans}`;
      } else {
        hairStr = `${baseHair} hair`;
      }
    } else if (styleTrans) {
      hairStr = `${styleTrans} hairstyle`;
    }
  }

  // Build the Core Subject noun phrase (enforcing full body standing front view concept sheet)
  let descriptors = [];
  if (height) descriptors.push(height);
  if (bodyType) descriptors.push(bodyType);
  
  const conceptBase = "full body standing front view portrait, character concept art, facing viewer, neutral pose";
  let subjectStr = `A ${conceptBase} of a ${descriptors.join(', ')}${descriptors.length ? ' ' : ''}${ageWord ? ageWord + ' ' : ''}${genderWord}`.trim();
  subjectStr = subjectStr.replace(/\s+/g, ' '); // Clean double spaces
  
  let features = [];
  if (skinTone) features.push(skinTone);
  if (faceType) features.push(faceType);
  if (eyeColor) features.push(eyeColor);
  if (hairStr) features.push(hairStr);
  
  let featuresStr = '';
  if (features.length) {
    featuresStr = `with ${features.slice(0, -1).join(', ')}${features.length > 1 ? ' and ' : ''}${features[features.length - 1]}`;
  }

  // 4. Style & Gear
  const clothing = attrs['clothing-style'] ? translateValue('clothing-style', attrs['clothing-style'].value) : '';
  const aesthetic = attrs['aesthetic'] ? translateValue('aesthetic', attrs['aesthetic'].value) : '';
  const accessory = attrs['accessory'] ? translateValue('accessory', attrs['accessory'].value) : '';
  const weapon = attrs['weapon'] ? translateValue('weapon', attrs['weapon'].value) : '';
  const specMark = attrs['special-mark'] ? translateValue('special-mark', attrs['special-mark'].value) : '';

  let gear = [];
  if (clothing && aesthetic) {
    gear.push(`wearing ${clothing} in a ${aesthetic}`);
  } else if (clothing) {
    gear.push(`wearing ${clothing}`);
  } else if (aesthetic) {
    gear.push(`wearing clothing in a ${aesthetic}`);
  }

  if (accessory) {
    gear.push(`adorned with ${accessory}`);
  }
  
  if (specMark && specMark !== 'sem marca') {
    gear.push(`having ${specMark}`);
  }

  if (weapon && weapon !== 'sem arma') {
    gear.push(weapon);
  }

  let gearStr = '';
  if (gear.length) {
    gearStr = `, ${gear.join(', ')}`;
  }

  // Combine into a base prompt
  let prompt = `${subjectStr}${featuresStr ? ' ' + featuresStr : ''}${gearStr}`;
  
  // Clean punctuation
  prompt = prompt.trim().replace(/\s*,\s*,/g, ',').replace(/\s+/g, ' ');
  
  // 5. Append Art Style tags
  const styleSelect = document.getElementById('prompt-style-select');
  const artStyle = styleSelect ? styleSelect.value : 'semi-realista';
  
  let styleSuffix = '';
  switch (artStyle) {
    case 'anime':
      styleSuffix = ', anime illustration, beautiful manga style, rich colors, sharp details, key visual, anime character art';
      break;
    case 'fotorrealista':
      styleSuffix = ', cinematic photo portrait, professional studio lighting, hyperrealistic, sharp focus, depth of field, 8k resolution, photorealistic';
      break;
    case 'pixel-art':
      styleSuffix = ', 16-bit pixel art style, detailed retro game sprite, clean lines, vibrant palette, pixelated';
      break;
    case 'aquarela':
      styleSuffix = ', beautiful watercolor painting, splash art, soft fantasy colors, elegant paper texture, dreamlike';
      break;
    case 'cyberpunk':
      styleSuffix = ', high-tech cyberpunk concept art, glowing neon accents, synthwave aesthetic, futuristic, dramatic purple and teal lighting';
      break;
    case 'concept-art':
      styleSuffix = ', digital concept art sketch, character design sheet, highly detailed drawing, fantasy style, artstation trending';
      break;
    case 'semi-realista':
    default:
      styleSuffix = ', fantasy character art, highly detailed digital illustration, d&d character design, octane render, stylized realism, artstation trending';
      break;
  }

  return prompt + styleSuffix;
}

function updateAIPrompt(showToastFlag = false) {
  const output = document.getElementById('ai-prompt-output');
  if (!output) return;
  
  const prompt = generateAIPrompt();
  output.value = prompt;

  if (showToastFlag) {
    showToast("🔮 Prompt de IA compilado com sucesso!", "success");
  }
}

function copyAIPrompt() {
  const output = document.getElementById('ai-prompt-output');
  if (!output || !output.value || output.value.startsWith("Adicione alguns")) {
    showToast("⚠️ Não há prompt para copiar!", "warning");
    return;
  }
  
  navigator.clipboard.writeText(output.value)
    .then(() => {
      showToast("🔮 Prompt copiado com sucesso!", "success");
    })
    .catch(err => {
      console.error('Error copying text: ', err);
      // Fallback copy
      output.select();
      document.execCommand('copy');
      showToast("🔮 Prompt copiado com sucesso!", "success");
    });
}

// ─── OpenAI DALL-E 3 Image Generation ─────────────────────
// ─── Multi-Provider AI Image Generation (Google Gemini & OpenAI) ──
function switchProvider(provider) {
  localStorage.setItem('ocforge_api_provider', provider);
  
  const desc = document.getElementById('api-key-description');
  const input = document.getElementById('api-key-input');
  
  if (provider === 'gemini') {
    if (desc) desc.textContent = "Sua chave é salva estritamente no seu navegador (localStorage) e usada para realizar chamadas diretas para a API oficial do Google Gemini (Imagen 3) para gerar imagens do seu OC.";
    if (input) {
      input.placeholder = "Insira sua Chave API do Gemini...";
      input.value = localStorage.getItem('ocforge_gemini_key') || '';
    }
  } else {
    if (desc) desc.textContent = "Sua chave é salva estritamente no seu navegador (localStorage) e usada para realizar chamadas diretas para a API oficial da OpenAI (DALL-E 3) para gerar imagens do seu OC.";
    if (input) {
      input.placeholder = "Insira sua sk-proj-... da OpenAI";
      input.value = localStorage.getItem('ocforge_openai_key') || '';
    }
  }
  
  updateAPIKeyUI();
}

function saveAPIKey() {
  const provider = localStorage.getItem('ocforge_api_provider') || 'gemini';
  const input = document.getElementById('api-key-input');
  if (!input) return;
  const key = input.value.trim();
  
  const storageKey = provider === 'gemini' ? 'ocforge_gemini_key' : 'ocforge_openai_key';
  
  if (!key) {
    localStorage.removeItem(storageKey);
    showToast('🔑 Chave API removida.', 'info');
  } else {
    localStorage.setItem(storageKey, key);
    showToast('🔑 Chave API salva localmente com sucesso!', 'success');
  }
  
  toggleAPIKeyConfig(false);
  updateAPIKeyUI();
}

function toggleAPIKeyConfig(show) {
  const panel = document.getElementById('api-key-config');
  if (!panel) return;
  panel.style.display = show ? 'flex' : 'none';
}

function updateAPIKeyUI() {
  const provider = localStorage.getItem('ocforge_api_provider') || 'gemini';
  
  // Update select value
  const select = document.getElementById('api-provider-select');
  if (select) select.value = provider;
  
  const key = provider === 'gemini' 
    ? localStorage.getItem('ocforge_gemini_key') 
    : localStorage.getItem('ocforge_openai_key');
    
  const input = document.getElementById('api-key-input');
  const indicator = document.getElementById('api-key-indicator');
  
  if (input && document.activeElement !== input) {
    input.value = key || '';
  }
  
  if (indicator) {
    indicator.textContent = key ? '🔑 Chave Salva' : '🔓 Sem Chave';
    indicator.style.color = key ? '#3ff2c8' : '#e0e0e0';
  }
  
  // Update generate image button text/icon
  const btn = document.getElementById('btn-generate-ai-image');
  if (btn) {
    if (key) {
      btn.innerHTML = provider === 'gemini' 
        ? '<span>🎨</span> Gerar com Gemini (Imagen 3)' 
        : '<span>🎨</span> Gerar com OpenAI (DALL-E 3)';
    } else {
      btn.innerHTML = '<span>🔑</span> Configurar API Key';
    }
  }
}

function handleGenerateAIImageClick() {
  const provider = localStorage.getItem('ocforge_api_provider') || 'gemini';
  const key = provider === 'gemini' 
    ? localStorage.getItem('ocforge_gemini_key') 
    : localStorage.getItem('ocforge_openai_key');
    
  if (!key) {
    toggleAPIKeyConfig(true);
    switchProvider(provider);
    showToast(`🔑 Configure sua chave API do ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} primeiro!`, 'warning');
    const input = document.getElementById('api-key-input');
    if (input) input.focus();
    return;
  }
  
  // Compile fresh prompt
  updateAIPrompt();
  
  const promptVal = document.getElementById('ai-prompt-output')?.value;
  if (!promptVal || promptVal.startsWith("Adicione alguns")) {
    showToast('⚠️ Gere um prompt válido antes de enviar para a IA!', 'warning');
    return;
  }
  
  if (provider === 'gemini') {
    generateGeminiImage(key, promptVal);
  } else {
    generateOpenAIImage(key, promptVal);
  }
}

function setAvatarLoading(loading) {
  const avatar = document.getElementById('profile-avatar');
  if (!avatar) return;
  
  let loader = avatar.querySelector('.avatar-loader');
  if (loading) {
    if (!loader) {
      loader = document.createElement('div');
      loader.className = 'avatar-loader';
      loader.style.cssText = 'position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:10; border-radius:50%;';
      loader.innerHTML = `
        <span style="font-size:26px; animation: spin-clockwise 2s linear infinite; display:inline-block;">🎡</span>
        <span style="font-size:9px; font-weight:700; color:#ab47bc; text-transform:uppercase; letter-spacing:0.5px; margin-top:6px; text-align:center; padding:0 4px; line-height:1.2;">Gerando...</span>
      `;
      
      // Inject spin animation if not present
      if (!document.getElementById('spin-clockwise-animation')) {
        const style = document.createElement('style');
        style.id = 'spin-clockwise-animation';
        style.textContent = `
          @keyframes spin-clockwise {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `;
        document.head.appendChild(style);
      }
      
      avatar.appendChild(loader);
    }
  } else {
    if (loader) loader.remove();
  }
}

function generateGeminiImage(apiKey, prompt) {
  const btn = document.getElementById('btn-generate-ai-image');
  if (btn) btn.disabled = true;
  setAvatarLoading(true);
  showToast('🎨 Solicitando ao Google Imagen 3... Aguarde!', 'info');
  
  // Google AI Studio Imagen 3 endpoint
  const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;
  
  fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      instances: [
        {
          prompt: prompt
        }
      ],
      parameters: {
        sampleCount: 1,
        aspectRatio: "1:1",
        personGeneration: "ALLOW_ALL"
      }
    })
  })
  .then(response => {
    if (!response.ok) {
      return response.json().then(errData => {
        throw new Error(errData.error?.message || `HTTP ${response.status}`);
      });
    }
    return response.json();
  })
  .then(data => {
    const base64Data = data.predictions?.[0]?.bytesBase64Encoded;
    if (!base64Data) throw new Error('Nenhuma imagem retornada pelo Google Imagen 3.');
    
    // Save image to Current OC directly as a Base64 URL! (Ultra-stable offline storage)
    const base64Url = `data:image/png;base64,${base64Data}`;
    STATE.currentOC.avatarImage = base64Url;
    saveToStorage();
    syncUIFromState();
    showToast('🎨 Retrato gerado e salvo offline via Imagen 3!', 'success');
  })
  .catch(err => {
    console.error('Error generating Gemini image:', err);
    showToast(`⚠️ Falha na geração (Gemini): ${err.message}`, 'error');
  })
  .finally(() => {
    if (btn) btn.disabled = false;
    setAvatarLoading(false);
  });
}

function generateOpenAIImage(apiKey, prompt) {
  const btn = document.getElementById('btn-generate-ai-image');
  if (btn) btn.disabled = true;
  setAvatarLoading(true);
  showToast('🎨 Solicitando ao OpenAI DALL-E 3... Aguarde!', 'info');
  
  fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
      response_format: 'url'
    })
  })
  .then(response => {
    if (!response.ok) {
      return response.json().then(errData => {
        throw new Error(errData.error?.message || `HTTP ${response.status}`);
      });
    }
    return response.json();
  })
  .then(data => {
    const imageUrl = data.data[0]?.url;
    if (!imageUrl) throw new Error('Nenhuma imagem retornada pelo DALL-E 3.');
    
    // Fallback URL saving first
    STATE.currentOC.avatarImage = imageUrl;
    saveToStorage();
    syncUIFromState();
    showToast('🎨 Retrato carregado! Iniciando conversão de cache...', 'success');
    
    // Attempt base64 offline caching conversion
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = function() {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const base64 = canvas.toDataURL('image/png');
        STATE.currentOC.avatarImage = base64;
        saveToStorage();
        console.log("Cached OpenAI image successfully.");
      } catch (e) {
        console.warn("CORS/canvas error caching base64 OpenAI image, keeping original URL:", e);
      }
    };
    img.src = imageUrl;
  })
  .catch(err => {
    console.error('Error generating OpenAI image:', err);
    showToast(`⚠️ Falha na geração (OpenAI): ${err.message}`, 'error');
  })
  .finally(() => {
    if (btn) btn.disabled = false;
    setAvatarLoading(false);
  });
}

// ─── Furry / Antro Storage & Data Management ─────────────────────
function loadFurryFromStorage() {
  try {
    const rawTax = localStorage.getItem('ocforge_furry_taxonomy');
    FURRY_TAXONOMY = rawTax ? JSON.parse(rawTax) : JSON.parse(JSON.stringify(DEFAULT_FURRY_TAXONOMY));
  } catch (e) {
    FURRY_TAXONOMY = JSON.parse(JSON.stringify(DEFAULT_FURRY_TAXONOMY));
  }

  try {
    const rawSub = localStorage.getItem('ocforge_furry_subspecies');
    FURRY_SUBSPECIES = rawSub ? JSON.parse(rawSub) : JSON.parse(JSON.stringify(DEFAULT_FURRY_SUBSPECIES));
  } catch (e) {
    FURRY_SUBSPECIES = JSON.parse(JSON.stringify(DEFAULT_FURRY_SUBSPECIES));
  }

  try {
    const rawTraits = localStorage.getItem('ocforge_furry_traits');
    const version = localStorage.getItem('ocforge_furry_traits_version');
    if (!rawTraits || version !== 'v7') {
      FURRY_TRAITS = JSON.parse(JSON.stringify(DEFAULT_FURRY_TRAITS));
      localStorage.setItem('ocforge_furry_traits', JSON.stringify(FURRY_TRAITS));
      localStorage.setItem('ocforge_furry_traits_version', 'v7');
    } else {
      FURRY_TRAITS = JSON.parse(rawTraits);
      Object.keys(DEFAULT_FURRY_TRAITS).forEach(k => {
        if (!FURRY_TRAITS[k]) {
          FURRY_TRAITS[k] = JSON.parse(JSON.stringify(DEFAULT_FURRY_TRAITS[k]));
        }
      });
    }
  } catch (e) {
    FURRY_TRAITS = JSON.parse(JSON.stringify(DEFAULT_FURRY_TRAITS));
  }

  try {
    const rawStyles = localStorage.getItem('ocforge_furry_styles');
    FURRY_STYLES = rawStyles ? JSON.parse(rawStyles) : JSON.parse(JSON.stringify(DEFAULT_FURRY_STYLES));
  } catch (e) {
    FURRY_STYLES = JSON.parse(JSON.stringify(DEFAULT_FURRY_STYLES));
  }

  try {
    const rawPalettes = localStorage.getItem('ocforge_furry_palettes');
    FURRY_PALETTES = rawPalettes ? JSON.parse(rawPalettes) : JSON.parse(JSON.stringify(DEFAULT_FURRY_PALETTES));
  } catch (e) {
    FURRY_PALETTES = JSON.parse(JSON.stringify(DEFAULT_FURRY_PALETTES));
  }
}

function saveFurryToStorage() {
  try {
    localStorage.setItem('ocforge_furry_taxonomy', JSON.stringify(FURRY_TAXONOMY));
    localStorage.setItem('ocforge_furry_subspecies', JSON.stringify(FURRY_SUBSPECIES));
    localStorage.setItem('ocforge_furry_traits', JSON.stringify(FURRY_TRAITS));
    localStorage.setItem('ocforge_furry_styles', JSON.stringify(FURRY_STYLES));
    localStorage.setItem('ocforge_furry_palettes', JSON.stringify(FURRY_PALETTES));
  } catch (e) {
    console.warn('Erro ao salvar dados Furry:', e);
  }
}

function resetFurryToDefaults() {
  showConfirmModal(
    'Restaurar Padrões Furry',
    'Tem certeza de que deseja restaurar todas as classes, espécies, características físicas e estilos para os padrões originais de fábrica? Todas as suas customizações furry serão redefinidas.',
    'Sim, Restaurar',
    () => {
      localStorage.removeItem('ocforge_furry_taxonomy');
      localStorage.removeItem('ocforge_furry_subspecies');
      localStorage.removeItem('ocforge_furry_traits');
      localStorage.removeItem('ocforge_furry_styles');
      localStorage.removeItem('ocforge_furry_palettes');
      loadFurryFromStorage();
      resetFurryWizard();
      renderFurryWizard();
      if (document.getElementById('modal-furry-manager')?.classList.contains('open')) {
        renderFurryManagerContent();
      }
      showToast('🐾 Dados Furry restaurados para os padrões!', 'success');
    }
  );
}

// ─── Furry Wizard State & Navigation ───────────────────────────────
let FURRY_WIZARD = null;
function resetFurryWizard() {
  FURRY_WIZARD = {
    step: 1,
    classId: null, familyId: null, groupId: null, species: null, subspecies: null,
    traits: {},
    style: null,
    // Color system
    palette: null,         // legacy simple palette (kept for backward compat)
    colorMode: 'simple',   // 'simple' | 'theory'
    baseColor: '#ff6a3d',  // base hue for theory mode
    colorHarmony: 'complementary', // harmony type
    derivedPalette: null,  // generated by color theory (array of hex strings)
    // Lock system
    lockedTraits: new Set(),  // Set of trait keys locked in step 6
    lockedSteps:  new Set(),  // Set of step numbers (1–7) locked
  };
  if (FURRY_TRAITS && typeof FURRY_TRAITS === 'object') {
    Object.keys(FURRY_TRAITS).forEach(k => {
      FURRY_WIZARD.traits[k] = null;
    });
  }
}
resetFurryWizard();


// Steps: 1=Classe 2=Família 3=Grupo 4=Espécie 5=Subespécie 6=Características 7=Estilo & Cor
const FURRY_STEP_LABELS = ['Classe', 'Família', 'Grupo', 'Espécie', 'Subespécie', 'Características', 'Estilo & Cor'];

function furryGetClass()  { return FURRY_TAXONOMY.find(c => c.id === FURRY_WIZARD.classId) || null; }
function furryGetFamily() {
  const cls = furryGetClass();
  if (!cls || !cls.families) return null;
  return cls.families.find(f => f.id === FURRY_WIZARD.familyId) || null;
}
function furryGetGroup() {
  const fam = furryGetFamily();
  if (!fam || !fam.groups) return null;
  return fam.groups.find(g => g.id === FURRY_WIZARD.groupId) || null;
}
function furryGetSubspeciesOptions() {
  if (!FURRY_WIZARD.species) return [];
  return FURRY_SUBSPECIES[FURRY_WIZARD.species] || [];
}
function furryHasStepContent(step) {
  if (step === 5) return furryGetSubspeciesOptions().length > 0;
  return true;
}

function furrySelectClass(id) {
  FURRY_WIZARD.classId = id;
  FURRY_WIZARD.familyId = null;
  FURRY_WIZARD.groupId = null;
  FURRY_WIZARD.species = null;
  FURRY_WIZARD.subspecies = null;
  renderFurryWizard();
}
function furrySelectFamily(id) {
  FURRY_WIZARD.familyId = id;
  FURRY_WIZARD.groupId = null;
  FURRY_WIZARD.species = null;
  FURRY_WIZARD.subspecies = null;
  renderFurryWizard();
}
function furrySelectGroup(id) {
  FURRY_WIZARD.groupId = id;
  FURRY_WIZARD.species = null;
  FURRY_WIZARD.subspecies = null;
  renderFurryWizard();
}
function furrySelectSpecies(name) {
  FURRY_WIZARD.species = name;
  FURRY_WIZARD.subspecies = null;
  renderFurryWizard();
}
function furrySelectSubspecies(name) {
  FURRY_WIZARD.subspecies = name || null;
  renderFurryWizard();
}
function furrySelectTrait(field, value) {
  if (!FURRY_WIZARD.traits) FURRY_WIZARD.traits = {};
  if (FURRY_WIZARD.traits[field] === value) {
    FURRY_WIZARD.traits[field] = null;
    if (field === 'clothingCategory') {
      FURRY_WIZARD.traits['clothingStyle'] = null;
    }
  } else {
    FURRY_WIZARD.traits[field] = value;
    if (field === 'clothingCategory') {
      if (value === 'Natural / Pelagem') {
        FURRY_WIZARD.traits['clothingStyle'] = 'Natural / Pelagem (Sem Roupas)';
      } else {
        FURRY_WIZARD.traits['clothingStyle'] = null;
      }
    }
  }
  renderFurryWizard();
}

function furrySelectStyle(value) {
  FURRY_WIZARD.style = value;
  renderFurryWizard();
}
function furrySelectPalette(value) {
  FURRY_WIZARD.palette = value;
  renderFurryWizard();
}

function furryStepIsComplete(step) {
  switch (step) {
    case 1: return !!FURRY_WIZARD.classId;
    case 2: return !!FURRY_WIZARD.familyId;
    case 3: return !!FURRY_WIZARD.groupId;
    case 4: return !!FURRY_WIZARD.species;
    default: return true;
  }
}

function furryNextStep() {
  if (!furryStepIsComplete(FURRY_WIZARD.step)) return;
  let next = FURRY_WIZARD.step + 1;
  if (next === 5 && !furryHasStepContent(5)) next = 6;
  if (next > 7) next = 7;
  FURRY_WIZARD.step = next;
  renderFurryWizard();
}
function furryPrevStep() {
  let prev = FURRY_WIZARD.step - 1;
  if (prev === 5 && !furryHasStepContent(5)) prev = 4;
  if (prev < 1) prev = 1;
  FURRY_WIZARD.step = prev;
  renderFurryWizard();
}
function furryGoToStep(n) {
  if (n < 1 || n > 7) return;
  if (n >= 2 && !FURRY_WIZARD.classId)  return;
  if (n >= 3 && !FURRY_WIZARD.familyId) return;
  if (n >= 4 && !FURRY_WIZARD.groupId)  return;
  if (n >= 5 && !FURRY_WIZARD.species)  return;
  if (n === 5 && !furryHasStepContent(5)) return;
  FURRY_WIZARD.step = n;
  renderFurryWizard();
}

function furryRandomizeStep() {
  const step = FURRY_WIZARD.step;
  // If this step is locked, do nothing
  if (furryIsStepLocked(step)) {
    showToast('🔒 Esta etapa está travada — desbloqueie para sortear.', 'info');
    return;
  }
  if (step === 1) {
    if (!FURRY_TAXONOMY.length) return;
    const cls = FURRY_TAXONOMY[Math.floor(Math.random() * FURRY_TAXONOMY.length)];
    furrySelectClass(cls.id);
  } else if (step === 2) {
    const cls = furryGetClass();
    if (!cls || !cls.families || !cls.families.length) return;
    const fam = cls.families[Math.floor(Math.random() * cls.families.length)];
    furrySelectFamily(fam.id);
  } else if (step === 3) {
    const fam = furryGetFamily();
    if (!fam || !fam.groups || !fam.groups.length) return;
    const grp = fam.groups[Math.floor(Math.random() * fam.groups.length)];
    furrySelectGroup(grp.id);
  } else if (step === 4) {
    const grp = furryGetGroup();
    if (!grp || !grp.species || !grp.species.length) return;
    const sp = grp.species[Math.floor(Math.random() * grp.species.length)];
    furrySelectSpecies(sp);
  } else if (step === 5) {
    const opts = furryGetSubspeciesOptions();
    if (!opts.length) return;
    furrySelectSubspecies(opts[Math.floor(Math.random() * opts.length)]);
  } else if (step === 6) {
    if (!FURRY_WIZARD.traits) FURRY_WIZARD.traits = {};
    Object.keys(FURRY_TRAITS).forEach(key => {
      // Skip locked traits
      if (furryIsTraitLocked(key)) return;
      if (key === 'clothingStyle') return; // Handled after clothingCategory

      if (key === 'clothingCategory') {
        const catOpts = Object.keys(FURRY_CLOTHING_DATABASE);
        const chosenCat = catOpts[Math.floor(Math.random() * catOpts.length)];
        FURRY_WIZARD.traits['clothingCategory'] = chosenCat;
        if (!furryIsTraitLocked('clothingStyle')) {
          const styleOpts = FURRY_CLOTHING_DATABASE[chosenCat] || [];
          FURRY_WIZARD.traits['clothingStyle'] = styleOpts.length ? styleOpts[Math.floor(Math.random() * styleOpts.length)] : null;
        }
        return;
      }

      const opts = FURRY_TRAITS[key].options || [];
      if (opts.length) {
        const isOptional = ['dimorphism', 'lifeStage', 'clothingGear'].includes(key) || (FURRY_TRAITS[key].label || '').toLowerCase().includes('opcional');
        if (isOptional && Math.random() < 0.3) {
          FURRY_WIZARD.traits[key] = null;
        } else {
          FURRY_WIZARD.traits[key] = opts[Math.floor(Math.random() * opts.length)];
        }
      }
    });

    // If clothingCategory is locked but clothingStyle is not, randomize style within existing category
    if (!furryIsTraitLocked('clothingStyle') && furryIsTraitLocked('clothingCategory')) {
      const curCat = FURRY_WIZARD.traits['clothingCategory'] || 'Natural / Pelagem';
      const styleOpts = FURRY_CLOTHING_DATABASE[curCat] || ['Natural / Pelagem (Sem Roupas)'];
      FURRY_WIZARD.traits['clothingStyle'] = styleOpts[Math.floor(Math.random() * styleOpts.length)];
    }

    renderFurryWizard();
  } else if (step === 7) {
    if (FURRY_STYLES.length) FURRY_WIZARD.style = FURRY_STYLES[Math.floor(Math.random() * FURRY_STYLES.length)];
    // Randomize color theory: random hue + random harmony
    const randomHue = Math.floor(Math.random() * 360);
    const randomSat = 55 + Math.floor(Math.random() * 35); // 55–90%
    const randomLit = 35 + Math.floor(Math.random() * 25); // 35–60%
    FURRY_WIZARD.baseColor = hslToHex(randomHue, randomSat, randomLit);
    FURRY_WIZARD.colorHarmony = COLOR_HARMONIES[Math.floor(Math.random() * COLOR_HARMONIES.length)].id;
    FURRY_WIZARD.derivedPalette = generateColorPalette(FURRY_WIZARD.baseColor, FURRY_WIZARD.colorHarmony);
    FURRY_WIZARD.palette = FURRY_WIZARD.derivedPalette.join(' · ');
    renderFurryWizard();
  }
}

function furryRandomizeAll() {
  if (!FURRY_TAXONOMY.length) return;

  // Steps 1-4: taxonomy
  if (!furryIsStepLocked(1)) {
    const cls = FURRY_TAXONOMY[Math.floor(Math.random() * FURRY_TAXONOMY.length)];
    FURRY_WIZARD.classId = cls.id;
  }
  const currentCls = FURRY_TAXONOMY.find(c => c.id === FURRY_WIZARD.classId);
  if (!furryIsStepLocked(2) && currentCls) {
    const famList = currentCls.families || [];
    const fam = famList.length ? famList[Math.floor(Math.random() * famList.length)] : null;
    FURRY_WIZARD.familyId = fam ? fam.id : null;
  }
  const currentFam = currentCls && (currentCls.families || []).find(f => f.id === FURRY_WIZARD.familyId);
  if (!furryIsStepLocked(3) && currentFam) {
    const grpList = currentFam.groups || [];
    const grp = grpList.length ? grpList[Math.floor(Math.random() * grpList.length)] : null;
    FURRY_WIZARD.groupId = grp ? grp.id : null;
  }
  const currentGrp = currentFam && (currentFam.groups || []).find(g => g.id === FURRY_WIZARD.groupId);
  if (!furryIsStepLocked(4) && currentGrp) {
    const speciesList = currentGrp.species || [];
    FURRY_WIZARD.species = speciesList.length ? speciesList[Math.floor(Math.random() * speciesList.length)] : null;
  }
  if (!furryIsStepLocked(5)) {
    const subOpts = FURRY_WIZARD.species ? (FURRY_SUBSPECIES[FURRY_WIZARD.species] || []) : [];
    FURRY_WIZARD.subspecies = subOpts.length ? subOpts[Math.floor(Math.random() * subOpts.length)] : null;
  }

  // Step 6: traits (skip locked traits individually)
  if (!furryIsStepLocked(6)) {
    if (!FURRY_WIZARD.traits) FURRY_WIZARD.traits = {};
    Object.keys(FURRY_TRAITS).forEach(key => {
      if (furryIsTraitLocked(key)) return; // respect trait locks
      if (key === 'clothingStyle') return;

      if (key === 'clothingCategory') {
        const catOpts = Object.keys(FURRY_CLOTHING_DATABASE);
        const chosenCat = catOpts[Math.floor(Math.random() * catOpts.length)];
        FURRY_WIZARD.traits['clothingCategory'] = chosenCat;
        if (!furryIsTraitLocked('clothingStyle')) {
          const styleOpts = FURRY_CLOTHING_DATABASE[chosenCat] || [];
          FURRY_WIZARD.traits['clothingStyle'] = styleOpts.length ? styleOpts[Math.floor(Math.random() * styleOpts.length)] : null;
        }
        return;
      }

      const opts = FURRY_TRAITS[key].options || [];
      if (opts.length) {
        const isOptional = ['dimorphism', 'lifeStage', 'clothingGear'].includes(key) || (FURRY_TRAITS[key].label || '').toLowerCase().includes('opcional');
        if (isOptional && Math.random() < 0.3) {
          FURRY_WIZARD.traits[key] = null;
        } else {
          FURRY_WIZARD.traits[key] = opts[Math.floor(Math.random() * opts.length)];
        }
      }
    });

    if (!furryIsTraitLocked('clothingStyle') && furryIsTraitLocked('clothingCategory')) {
      const curCat = FURRY_WIZARD.traits['clothingCategory'] || 'Natural / Pelagem';
      const styleOpts = FURRY_CLOTHING_DATABASE[curCat] || ['Natural / Pelagem (Sem Roupas)'];
      FURRY_WIZARD.traits['clothingStyle'] = styleOpts[Math.floor(Math.random() * styleOpts.length)];
    }
  }

  // Step 7: style & color
  if (!furryIsStepLocked(7)) {
    if (FURRY_STYLES.length) FURRY_WIZARD.style = FURRY_STYLES[Math.floor(Math.random() * FURRY_STYLES.length)];
    const randomHue = Math.floor(Math.random() * 360);
    const randomSat = 55 + Math.floor(Math.random() * 35);
    const randomLit = 35 + Math.floor(Math.random() * 25);
    FURRY_WIZARD.colorMode = 'theory';
    FURRY_WIZARD.baseColor = hslToHex(randomHue, randomSat, randomLit);
    FURRY_WIZARD.colorHarmony = COLOR_HARMONIES[Math.floor(Math.random() * COLOR_HARMONIES.length)].id;
    FURRY_WIZARD.derivedPalette = generateColorPalette(FURRY_WIZARD.baseColor, FURRY_WIZARD.colorHarmony);
    FURRY_WIZARD.palette = FURRY_WIZARD.derivedPalette.join(' · ');
  }

  FURRY_WIZARD.step = 7;
  showToast('🎲 Fursona completa sorteada!', 'success');
  renderFurryWizard();
}


function furryFinalize() {
  if (!FURRY_WIZARD.classId || !FURRY_WIZARD.familyId || !FURRY_WIZARD.species) {
    showToast('⚠️ Escolha ao menos Classe, Família, Grupo e Espécie antes de adicionar.', 'error');
    return;
  }
  const cls = furryGetClass();
  const fam = furryGetFamily();
  const grp = furryGetGroup();

  const setAttr = (key, category, icon, value) => {
    if (!value) { delete STATE.currentOC.attributes[key]; return; }
    STATE.currentOC.attributes[key] = { category, icon, groupId: 'furry', value, color: furryColorFor(value) };
  };

  setAttr('furry-classe',      'Classe',              cls?.icon || '🐾', cls?.name || '');
  setAttr('furry-familia',     'Família',             '🧬',     fam?.name || '');
  if (grp) {
    setAttr('furry-grupo',     'Grupo',               grp.icon || '📂', grp.name);
  } else {
    delete STATE.currentOC.attributes['furry-grupo'];
  }
  setAttr('furry-especie',     'Espécie',             '🐾',     FURRY_WIZARD.species);
  setAttr('furry-subespecie',  'Subespécie / Raça',   '🏷️',    FURRY_WIZARD.subspecies);

  // Limpa traços anteriores e salva todos os traços atuais dinamicamente
  Object.keys(STATE.currentOC.attributes).forEach(k => {
    if (k.startsWith('furry-trait-') || ['furry-orelhas','furry-cauda','furry-chifres-asas','furry-porte','furry-pelagem'].includes(k)) {
      delete STATE.currentOC.attributes[k];
    }
  });

  Object.keys(FURRY_TRAITS).forEach(key => {
    const t = FURRY_TRAITS[key];
    const val = FURRY_WIZARD.traits ? FURRY_WIZARD.traits[key] : null;
    if (val) {
      setAttr(`furry-trait-${key}`, t.label, t.icon || '✨', val);
    }
  });

  setAttr('furry-estilo',      'Estilo Visual',       '🎨',     FURRY_WIZARD.style);
  setAttr('furry-paleta',      'Paleta de Cor',       '🌈',     FURRY_WIZARD.palette);

  saveToStorage();
  renderOCPreviewChips();
  showToast(`✦ Fursona "${FURRY_WIZARD.species}" adicionada ao perfil!`, 'success');
}

function furryClearWizard() {
  resetFurryWizard();
  renderFurryWizard();
  showToast('Assistente furry reiniciado.', 'info');
}

function furryCard(active, onclickAttr, icon, label) {
  return `<button type="button" class="furry-card${active ? ' active' : ''}" onclick="${onclickAttr}">
    <span class="furry-card-icon">${icon || ''}</span><span class="furry-card-label">${label}</span>
  </button>`;
}
function furryChip(active, onclickAttr, label, color) {
  const style = active ? `background:${color}33;border-color:${color};color:${color}` : '';
  return `<button type="button" class="furry-chip${active ? ' active' : ''}" style="${style}" onclick="${onclickAttr}">${label}</button>`;
}
function furryEsc(s) { return String(s).replace(/'/g, "\\'").replace(/"/g, '&quot;'); }

const FURRY_TRAIT_GROUPS = [
  { id: 'all',        label: 'Tudo',                   icon: '✨' },
  { id: 'structure',  label: 'Corpo & Porte',          icon: '🐾' },
  { id: 'head',       label: 'Rosto, Olhos & Juba',    icon: '🐺' },
  { id: 'appendages', label: 'Chifres, Asas & Cauda',  icon: '🪽' },
  { id: 'skin',       label: 'Pele, Cores & Marcas',   icon: '🛡️' },
  { id: 'gear',       label: 'Roupas & Acessórios',    icon: '🥋' },
];

let FURRY_TRAIT_FILTER = 'all';

function furrySetTraitFilter(sec) {
  FURRY_TRAIT_FILTER = sec;
  renderFurryWizard();
}

// ─── Color Theory Engine ─────────────────────────────────────────────
const COLOR_HARMONIES = [
  { id: 'complementary',    label: 'Complementar',         icon: '🔴🔵', desc: '2 cores opostas no círculo' },
  { id: 'split-complementary', label: 'Complementar Dividida', icon: '🔴🟡🔵', desc: '1 cor + 2 vizinhas do oposto' },
  { id: 'triadic',          label: 'Tríade',                icon: '🔴🟡🔵', desc: '3 cores equidistantes (120°)' },
  { id: 'tetradic',         label: 'Tétrade (Quadrado)',    icon: '🎨', desc: '4 cores equidistantes (90°)' },
  { id: 'analogous',        label: 'Análoga',               icon: '🌈', desc: '3-4 cores vizinhas (30°)' },
  { id: 'monochromatic',    label: 'Monocromática',         icon: '⬛', desc: 'Mesma cor, diferentes luminosidades' },
];

function hexToHsl(hex) {
  let r = parseInt(hex.slice(1,3),16)/255,
      g = parseInt(hex.slice(3,5),16)/255,
      b = parseInt(hex.slice(5,7),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s, l = (max+min)/2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d/(2-max-min) : d/(max+min);
    switch(max) {
      case r: h = ((g-b)/d + (g<b?6:0))/6; break;
      case g: h = ((b-r)/d + 2)/6; break;
      case b: h = ((r-g)/d + 4)/6; break;
    }
  }
  return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s));
  l = Math.max(0, Math.min(100, l));
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1-l);
  const f = n => {
    const k = (n + h/30) % 12;
    const color = l - a * Math.max(-1, Math.min(k-3, Math.min(9-k, 1)));
    return Math.round(255*color).toString(16).padStart(2,'0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function generateColorPalette(baseHex, harmony) {
  const [h, s, l] = hexToHsl(baseHex);
  let hues = [h];
  switch (harmony) {
    case 'complementary':       hues = [h, h+180]; break;
    case 'split-complementary': hues = [h, h+150, h+210]; break;
    case 'triadic':             hues = [h, h+120, h+240]; break;
    case 'tetradic':            hues = [h, h+90, h+180, h+270]; break;
    case 'analogous':           hues = [h-30, h, h+30, h+60]; break;
    case 'monochromatic':
      return [
        hslToHex(h, s, Math.max(15, l-30)),
        hslToHex(h, s, Math.max(25, l-15)),
        hslToHex(h, s, l),
        hslToHex(h, Math.max(10, s-20), Math.min(85, l+20)),
        hslToHex(h, Math.max(5,  s-35), Math.min(92, l+35)),
      ];
  }
  // For each hue generate base + light shade
  return hues.flatMap(hue => [
    hslToHex(hue, s, l),
    hslToHex(hue, Math.max(10, s-20), Math.min(88, l+25)),
  ]);
}

function furrySetColorMode(mode) {
  if (!FURRY_WIZARD) return;
  FURRY_WIZARD.colorMode = mode;
  renderFurryWizard();
}
function furrySetBaseColor(hex) {
  if (!FURRY_WIZARD) return;
  FURRY_WIZARD.baseColor = hex;
  FURRY_WIZARD.derivedPalette = generateColorPalette(hex, FURRY_WIZARD.colorHarmony || 'complementary');
  renderFurryWizard();
}
function furrySetColorHarmony(harmony) {
  if (!FURRY_WIZARD) return;
  FURRY_WIZARD.colorHarmony = harmony;
  FURRY_WIZARD.derivedPalette = generateColorPalette(FURRY_WIZARD.baseColor || '#ff6a3d', harmony);
  renderFurryWizard();
}

// ─── Lock Helpers ────────────────────────────────────────────────────
function furryToggleTraitLock(key) {
  if (!FURRY_WIZARD) return;
  if (!FURRY_WIZARD.lockedTraits) FURRY_WIZARD.lockedTraits = new Set();
  if (FURRY_WIZARD.lockedTraits.has(key)) FURRY_WIZARD.lockedTraits.delete(key);
  else FURRY_WIZARD.lockedTraits.add(key);
  renderFurryWizard();
}
function furryToggleStepLock(n) {
  if (!FURRY_WIZARD) return;
  if (!FURRY_WIZARD.lockedSteps) FURRY_WIZARD.lockedSteps = new Set();
  if (FURRY_WIZARD.lockedSteps.has(n)) FURRY_WIZARD.lockedSteps.delete(n);
  else FURRY_WIZARD.lockedSteps.add(n);
  renderFurryWizard();
}
function furryIsTraitLocked(key) {
  return !!(FURRY_WIZARD && FURRY_WIZARD.lockedTraits && FURRY_WIZARD.lockedTraits.has(key));
}
function furryIsStepLocked(n) {
  return !!(FURRY_WIZARD && FURRY_WIZARD.lockedSteps && FURRY_WIZARD.lockedSteps.has(n));
}


function renderFurryWizard() {
  if (!FURRY_TAXONOMY || !FURRY_TAXONOMY.length) {
    loadFurryFromStorage();
  }

  if (!FURRY_WIZARD) {
    resetFurryWizard();
  }
  const dotsEl = document.getElementById('furry-step-dots');
  const bodyEl = document.getElementById('furry-step-body');
  const navEl  = document.getElementById('furry-step-nav');
  if (!dotsEl || !bodyEl || !navEl) return;

  dotsEl.innerHTML = FURRY_STEP_LABELS.map((label, i) => {
    const n = i + 1;
    if (n === 5 && !furryHasStepContent(5)) return '';
    const isActive = n === FURRY_WIZARD.step;
    const isDone   = n < FURRY_WIZARD.step;
    const isLocked = furryIsStepLocked(n);
    const state = isActive ? 'active' : (isDone ? 'done' : '');
    const lockStyle = isLocked
      ? 'position:absolute;top:2px;right:2px;font-size:9px;background:rgba(255,200,0,0.9);color:#000;border-radius:50%;width:14px;height:14px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;z-index:2;'
      : 'position:absolute;top:2px;right:2px;font-size:9px;background:rgba(120,120,120,0.5);color:#ccc;border-radius:50%;width:14px;height:14px;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer;z-index:2;opacity:0;transition:opacity 0.15s;';
    return `<div style="position:relative;display:inline-flex;" class="furry-dot-wrap">
      <button type="button" class="furry-dot ${state}${isLocked ? ' locked' : ''}" onclick="furryGoToStep(${n})" style="${isLocked ? 'border-color:rgba(255,200,0,0.6);' : ''}">
        <span class="furry-dot-num">${isLocked ? '🔒' : n}</span><span class="furry-dot-label">${label}</span>
      </button>
      <button type="button" class="furry-step-lock-btn" onclick="furryToggleStepLock(${n})" title="${isLocked ? 'Desbloquear etapa' : 'Travar etapa (não sortear)'}" style="${lockStyle}" onmouseenter="this.style.opacity='1'" onmouseleave="this.style.opacity='${isLocked ? '1' : '0'}'">
        ${isLocked ? '🔒' : '🔓'}
      </button>
    </div>`;
  }).join('');


  let html = '';
  const step = FURRY_WIZARD.step;

  if (step === 1) {
    html = `<p class="furry-step-hint">Escolha a classe biológica do seu personagem.</p>
      <div class="furry-grid">
        ${FURRY_TAXONOMY.map(c => furryCard(c.id === FURRY_WIZARD.classId, `furrySelectClass('${c.id}')`, c.icon, c.name)).join('')}
      </div>
      <div class="furry-step-quick-bar">
        <button type="button" class="furry-quick-btn" onclick="openFurryManager('taxonomy')">⚙️ Gerenciar Classes &amp; Taxonomia</button>
      </div>`;
  } else if (step === 2) {
    const cls = furryGetClass();
    html = cls ? `<p class="furry-step-hint">Família dentro de <strong>${cls.name}</strong>.</p>
      <div class="furry-grid">
        ${(cls.families || []).map(f => furryCard(f.id === FURRY_WIZARD.familyId, `furrySelectFamily('${f.id}')`, cls.icon, f.name)).join('')}
      </div>
      <div class="furry-step-quick-bar">
        <button type="button" class="furry-quick-btn" onclick="furryAddFamilyPrompt('${cls.id}')">➕ Nova Família em ${cls.name}</button>
        <button type="button" class="furry-quick-btn" onclick="openFurryManager('taxonomy')">⚙️ Gerenciar</button>
      </div>` : `<p class="furry-step-hint">Volte e escolha uma classe primeiro.</p>`;
  } else if (step === 3) {
    const fam = furryGetFamily();
    if (!fam || !fam.groups) {
      html = `<p class="furry-step-hint">Volte e escolha uma família primeiro.</p>`;
    } else {
      html = `<p class="furry-step-hint">Grupo dentro de <strong>${fam.name}</strong>.</p>
        <div class="furry-grid">
          ${fam.groups.map(g => furryCard(g.id === FURRY_WIZARD.groupId, `furrySelectGroup('${g.id}')`, g.icon, g.name)).join('')}
        </div>
        <div class="furry-step-quick-bar">
          <button type="button" class="furry-quick-btn" onclick="furryAddGroupPrompt('${FURRY_WIZARD.classId}','${fam.id}')">➕ Novo Grupo em ${fam.name}</button>
          <button type="button" class="furry-quick-btn" onclick="openFurryManager('taxonomy')">⚙️ Gerenciar</button>
        </div>`;
    }
  } else if (step === 4) {
    const grp = furryGetGroup();
    html = grp ? `<p class="furry-step-hint">Espécie dentro de <strong>${grp.name}</strong> (${(grp.species || []).length} disponíveis).</p>
      <div class="furry-grid furry-grid-species">
        ${(grp.species || []).map(sp => furryChip(sp === FURRY_WIZARD.species, `furrySelectSpecies('${furryEsc(sp)}')`, sp, furryColorFor(sp))).join('')}
      </div>
      <div class="furry-step-quick-bar">
        <button type="button" class="furry-quick-btn" onclick="furryAddSpeciesPrompt('${FURRY_WIZARD.classId}','${FURRY_WIZARD.familyId}','${grp.id}')">➕ Adicionar Nova Espécie</button>
        <button type="button" class="furry-quick-btn" onclick="openFurryManager('taxonomy')">⚙️ Gerenciar Espécies</button>
      </div>` : `<p class="furry-step-hint">Volte e escolha um grupo primeiro.</p>`;
  } else if (step === 5) {
    const opts = furryGetSubspeciesOptions();
    html = `<p class="furry-step-hint">Subespécie / raça de <strong>${FURRY_WIZARD.species}</strong> (opcional).</p>
      <div class="furry-grid furry-grid-species">
        ${furryChip(!FURRY_WIZARD.subspecies, `furrySelectSubspecies('')`, 'Padrão da Espécie', '#9e9e9e')}
        ${opts.map(s => furryChip(s === FURRY_WIZARD.subspecies, `furrySelectSubspecies('${furryEsc(s)}')`, s, furryColorFor(s))).join('')}
      </div>
      <div class="furry-step-quick-bar">
        <button type="button" class="furry-quick-btn" onclick="furryAddSubspeciesPrompt('${furryEsc(FURRY_WIZARD.species)}')">➕ Nova Subespécie / Raça</button>
        <button type="button" class="furry-quick-btn" onclick="openFurryManager('taxonomy')">⚙️ Gerenciar</button>
      </div>`;
  } else if (step === 6) {
    const filterTabs = `
      <div class="furry-trait-filter-bar" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:16px;border-bottom:1px solid var(--border);">
        ${FURRY_TRAIT_GROUPS.map(g => {
          const active = (FURRY_TRAIT_FILTER || 'all') === g.id;
          return `<button type="button" class="group-pill ${active ? 'active' : ''}" onclick="furrySetTraitFilter('${g.id}')" style="padding:6px 12px;font-size:12px;white-space:nowrap;cursor:pointer;border-radius:20px;border:1px solid ${active ? 'var(--accent-pink)' : 'var(--border)'};background:${active ? 'rgba(255,110,180,0.15)' : 'var(--bg-elevated)'};color:${active ? 'var(--accent-pink)' : 'var(--text-secondary)'};">
            ${g.icon} ${g.label}
          </button>`;
        }).join('')}
      </div>
    `;

    const visibleKeys = Object.keys(FURRY_TRAITS).filter(key => {
      if (!FURRY_TRAIT_FILTER || FURRY_TRAIT_FILTER === 'all') return true;
      const t = FURRY_TRAITS[key];
      return (t.section || 'gear') === FURRY_TRAIT_FILTER;
    });

    const activeCount = Object.keys(FURRY_TRAITS).filter(k => FURRY_WIZARD.traits && FURRY_WIZARD.traits[k]).length;

    html = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
        <p class="furry-step-hint" style="margin:0;">Características físicas &amp; aparência — escolha cada faceta do visual (clique no chip ou em Limpar para desmarcar).</p>
        <span style="font-size:11px;padding:3px 9px;border-radius:12px;background:var(--accent-pink)22;color:var(--accent-pink);font-weight:600;border:1px solid var(--accent-pink)44;">${activeCount} de ${Object.keys(FURRY_TRAITS).length} traços definidos</span>
      </div>` +
      filterTabs +
      visibleKeys.map(key => {
        const t = FURRY_TRAITS[key];
        const curVal = FURRY_WIZARD.traits ? FURRY_WIZARD.traits[key] : null;
        const isLocked = furryIsTraitLocked(key);
        const rowBorder = isLocked ? 'border:1px solid rgba(255,200,0,0.4);background:rgba(255,200,0,0.04);' : '';

        // Se for o estilo de roupa específico, deriva as opções da categoria selecionada
        let displayOptions = t.options || [];
        let subHint = '';
        if (key === 'clothingStyle') {
          const selectedCat = FURRY_WIZARD.traits ? FURRY_WIZARD.traits['clothingCategory'] : null;
          if (!selectedCat) {
            displayOptions = [];
            subHint = '<p style="font-size:11.5px;color:var(--text-muted);margin:4px 0 8px 0;font-style:italic;">⚠️ Selecione primeiro uma "Categoria de Vestuário &amp; Moda" acima para ver os estilos disponíveis.</p>';
          } else {
            displayOptions = FURRY_CLOTHING_DATABASE[selectedCat] || ['Natural / Pelagem (Sem Roupas)'];
            subHint = `<p style="font-size:11.5px;color:var(--accent-pink);margin:4px 0 8px 0;font-weight:600;">Estilos disponíveis para: ${selectedCat}</p>`;
          }
        }

        return `<div class="furry-trait-row" style="${rowBorder}border-radius:var(--radius-sm);padding:10px;margin-bottom:4px;">
          <div class="furry-trait-label" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span>${t.icon || '✨'} ${t.label}${isLocked ? ' <span style="font-size:10px;color:rgba(255,200,0,0.9);margin-left:4px;">🔒 travado</span>' : ''}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" onclick="furryToggleTraitLock('${key}')" title="${isLocked ? 'Desbloquear traço' : 'Travar traço (não sortear)'}"
                style="background:${isLocked ? 'rgba(255,200,0,0.2)' : 'none'};border:1px solid ${isLocked ? 'rgba(255,200,0,0.5)' : 'transparent'};color:${isLocked ? 'rgba(255,200,0,0.9)' : 'var(--text-muted)'};font-size:11px;cursor:pointer;padding:2px 8px;border-radius:4px;transition:var(--transition);">
                ${isLocked ? '🔒 Travar' : '🔓 Travar'}
              </button>
              ${(!isLocked && curVal) ? `<button type="button" class="furry-trait-clear-btn" onclick="furrySelectTrait('${key}', '${furryEsc(curVal)}')" title="Desmarcar / Opcional" style="background:none;border:none;color:var(--text-muted);font-size:11.5px;cursor:pointer;padding:2px 8px;border-radius:4px;transition:var(--transition);">✕ Limpar</button>` : ''}
            </div>
          </div>
          ${subHint}
          <div class="furry-grid furry-grid-species" style="${isLocked ? 'opacity:0.65;pointer-events:none;' : ''}">
            ${displayOptions.length ? displayOptions.map(o => furryChip(o === curVal, `furrySelectTrait('${key}','${furryEsc(o)}')`, o, furryColorFor(o))).join('') : '<span style="font-size:11.5px;color:var(--text-muted);">Nenhum estilo aplicável</span>'}
          </div>
        </div>`;
      }).join('') +
      `<div class="furry-step-quick-bar">
        <button type="button" class="furry-quick-btn" onclick="furryOpenNewTraitCategoryModal()">➕ Nova Categoria de Características</button>
        <button type="button" class="furry-quick-btn" onclick="openFurryManager('traits')">⚙️ Gerenciar Todas as Características</button>
      </div>`;
  } else if (step === 7) {
    // ── Always theory mode ──
    FURRY_WIZARD.colorMode = 'theory';
    const baseHex = FURRY_WIZARD.baseColor || '#ff6a3d';
    const harmony = FURRY_WIZARD.colorHarmony || 'complementary';
    const palette = generateColorPalette(baseHex, harmony);
    FURRY_WIZARD.derivedPalette = palette;
    FURRY_WIZARD.palette = palette.join(' · ');

    const harmonyButtons = COLOR_HARMONIES.map(h => {
      const active = harmony === h.id;
      return `<button type="button" onclick="furrySetColorHarmony('${h.id}')" title="${h.desc}"
        style="padding:6px 12px;font-size:11.5px;border-radius:16px;cursor:pointer;white-space:nowrap;
               border:1px solid ${active ? 'var(--accent-pink)' : 'var(--border)'};
               background:${active ? 'rgba(255,110,180,0.15)' : 'var(--bg-elevated)'};
               color:${active ? 'var(--accent-pink)' : 'var(--text-secondary)'};">
        ${h.icon} ${h.label}
      </button>`;
    }).join('');

    const swatches = palette.map(hex => {
      const [,, l] = hexToHsl(hex);
      const textColor = l > 55 ? '#1a1006' : '#fff';
      return `<div title="${hex}" style="width:44px;height:44px;border-radius:8px;background:${hex};border:2px solid rgba(255,255,255,0.12);cursor:default;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:${textColor};">${hex}</div>`;
    }).join('');

    html = `<p class="furry-step-hint">Estilo visual</p>
      <div class="furry-grid furry-grid-species">
        ${FURRY_STYLES.map(s => furryChip(s === FURRY_WIZARD.style, `furrySelectStyle('${furryEsc(s)}')`, s, furryColorFor(s))).join('')}
      </div>
      <div class="furry-step-quick-bar" style="margin-bottom:16px;">
        <button type="button" class="furry-quick-btn" onclick="furryAddStylePrompt()">➕ Novo Estilo Visual</button>
      </div>

      <p class="furry-step-hint" style="margin-top:16px;">🔬 Paleta de Cores — Teoria das Cores</p>
      <div style="background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;margin-top:4px;">
        <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin:0 0 10px 0;">🎯 Cor Base</p>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <input type="color" value="${baseHex}" oninput="furrySetBaseColor(this.value)"
            style="width:50px;height:42px;border:2px solid var(--border);border-radius:8px;cursor:pointer;background:none;padding:2px;">
          <div>
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">${baseHex.toUpperCase()}</div>
            <div style="font-size:11px;color:var(--text-muted);">Clique para escolher a cor raiz da paleta</div>
          </div>
        </div>
        <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin:0 0 10px 0;">🔄 Harmonia</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px;">
          ${harmonyButtons}
        </div>
        <p style="font-size:12px;font-weight:600;color:var(--text-secondary);margin:0 0 10px 0;">✨ Paleta Gerada — ${COLOR_HARMONIES.find(h => h.id === harmony)?.desc || ''}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          ${swatches}
        </div>
        <p style="font-size:10.5px;color:var(--text-muted);margin:8px 0 0 0;">O sortear desta etapa escolhe cor base e harmonia aleatoriamente (salvo se a etapa estiver travada).</p>
      </div>
      ${furrySummaryHTML()}`;

  }

  bodyEl.innerHTML = html;

  const isFirst    = step === 1;
  const isLast     = step === 7;
  const stepLocked = furryIsStepLocked(step);
  navEl.innerHTML = `
    <button type="button" class="furry-nav-btn secondary" onclick="furryPrevStep()" ${isFirst ? 'disabled' : ''}>← Voltar</button>
    <button type="button" class="furry-nav-btn secondary" onclick="furryRandomizeStep()" ${stepLocked ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>
      ${stepLocked ? '🔒 Etapa Travada' : '🎲 Sortear Esta Etapa'}
    </button>
    ${isLast
      ? `<button type="button" class="furry-nav-btn primary" onclick="furryFinalize()">✚ Adicionar Fursona ao Perfil</button>`
      : `<button type="button" class="furry-nav-btn primary" onclick="furryNextStep()" ${furryStepIsComplete(step) ? '' : 'disabled'}>Avançar →</button>`}
  `;
}


function getFurrySummaryText() {
  const cls = furryGetClass(), fam = furryGetFamily(), grp = furryGetGroup();
  if (!cls || !fam || !FURRY_WIZARD.species) return '';
  const chain = [cls.name, fam.name, grp ? grp.name : null, FURRY_WIZARD.species, FURRY_WIZARD.subspecies].filter(Boolean).join(' → ');

  let lines = [];
  lines.push(`🐾 FICHA DA FURSONA`);
  lines.push(`════════════════════════════════════`);
  lines.push(`• Linhagem / Taxonomia: ${chain}`);
  lines.push(`• Espécie: ${FURRY_WIZARD.species}`);
  if (FURRY_WIZARD.subspecies) lines.push(`• Subespécie / Raça: ${FURRY_WIZARD.subspecies}`);

  const t = FURRY_WIZARD.traits || {};
  Object.keys(FURRY_TRAITS).forEach(k => {
    const val = t[k];
    if (val) {
      const traitInfo = FURRY_TRAITS[k];
      lines.push(`• ${traitInfo.label}: ${val}`);
    }
  });

  if (FURRY_WIZARD.style) lines.push(`• Estilo Visual: ${FURRY_WIZARD.style}`);
  if (FURRY_WIZARD.colorMode === 'theory' && FURRY_WIZARD.baseColor) {
    const harmonyInfo = COLOR_HARMONIES.find(h => h.id === (FURRY_WIZARD.colorHarmony || 'complementary'));
    lines.push(`• Sistema de Cores: Teoria das Cores — ${harmonyInfo ? harmonyInfo.label : FURRY_WIZARD.colorHarmony}`);
    lines.push(`• Cor Base: ${(FURRY_WIZARD.baseColor || '').toUpperCase()}`);
    if (FURRY_WIZARD.derivedPalette && FURRY_WIZARD.derivedPalette.length) {
      lines.push(`• Paleta Gerada: ${FURRY_WIZARD.derivedPalette.join(' · ')}`);
    }
  } else if (FURRY_WIZARD.palette) {
    lines.push(`• Paleta de Cor: ${FURRY_WIZARD.palette}`);
  }
  lines.push(`════════════════════════════════════`);
  lines.push(`Criado com OC Forge ✦`);
  return lines.join('\n');
}


function copyFurrySummary() {
  const text = getFurrySummaryText();
  if (!text) {
    showToast('⚠️ Escolha uma espécie antes de copiar os dados.', 'warning');
    return;
  }
  navigator.clipboard.writeText(text)
    .then(() => showToast('📋 Dados da Fursona copiados com sucesso!', 'success'))
    .catch(() => showToast('Não foi possível copiar para a área de transferência.', 'error'));
}

function furrySummaryHTML() {
  const cls = furryGetClass(), fam = furryGetFamily(), grp = furryGetGroup();
  if (!cls || !fam || !FURRY_WIZARD.species) return '';
  const chain = [cls.name, fam.name, grp ? grp.name : null, FURRY_WIZARD.species, FURRY_WIZARD.subspecies].filter(Boolean).join(' → ');
  const t = FURRY_WIZARD.traits || {};

  const traitEntries = Object.keys(FURRY_TRAITS)
    .filter(k => t[k])
    .map(k => {
      const traitInfo = FURRY_TRAITS[k];
      return `<div class="furry-summary-line" style="display:flex;align-items:flex-start;gap:6px;font-size:12px;background:rgba(255,255,255,0.02);padding:6px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.05);">
        <span style="color:var(--text-muted);font-weight:600;min-width:fit-content;">${traitInfo.icon || '✨'} ${traitInfo.label}:</span>
        <strong style="color:var(--text-primary);font-weight:600;word-break:break-word;">${t[k]}</strong>
      </div>`;
    });

  return `<div class="furry-summary-card" style="margin-top:20px;padding:16px 18px;border-radius:var(--radius-md);background:rgba(255,138,92,0.07);border:1px solid rgba(255,138,92,0.35);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
      <div style="font-weight:700;font-size:14px;color:#ff8a5c;display:flex;align-items:center;gap:6px;">
        <span>🐾 Resumo da Fursona</span>
      </div>
      <button type="button" class="furry-quick-btn" onclick="copyFurrySummary()" style="background:linear-gradient(135deg, #ff8a5c 0%, #ff5e7e 100%);color:#1a1006;font-weight:700;border:none;padding:6px 14px;font-size:12px;border-radius:var(--radius-sm);cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:var(--transition);" onmouseover="this.style.transform='translateY(-1px)'" onmouseout="this.style.transform='none'">
        📋 Copiar Dados da Fursona
      </button>
    </div>

    <div style="font-size:13px;font-weight:600;color:var(--text-primary);margin-bottom:12px;padding:8px 12px;background:rgba(255,138,92,0.12);border-radius:6px;border-left:3px solid #ff8a5c;">
      🐾 <strong>Linhagem:</strong> ${chain}
    </div>

    ${traitEntries.length ? `
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(230px, 1fr));gap:6px;margin-bottom:12px;">
        ${traitEntries.join('')}
      </div>
    ` : ''}

    ${(FURRY_WIZARD.style || FURRY_WIZARD.palette || FURRY_WIZARD.baseColor) ? `
      <div style="display:flex;flex-wrap:wrap;gap:14px;padding-top:10px;border-top:1px dashed rgba(255,138,92,0.3);font-size:12.5px;align-items:flex-start;">
        ${FURRY_WIZARD.style ? `<div><span style="color:var(--text-muted);font-weight:600;">🎨 Estilo Visual:</span> <strong style="color:var(--text-primary);">${FURRY_WIZARD.style}</strong></div>` : ''}
        ${FURRY_WIZARD.colorMode === 'theory' && FURRY_WIZARD.baseColor ? (() => {
          const harm = COLOR_HARMONIES.find(h => h.id === (FURRY_WIZARD.colorHarmony || 'complementary'));
          const palette = FURRY_WIZARD.derivedPalette || generateColorPalette(FURRY_WIZARD.baseColor, FURRY_WIZARD.colorHarmony || 'complementary');
          const swatchRow = palette.map(hex => `<div title="${hex}" style="width:20px;height:20px;border-radius:4px;background:${hex};border:1px solid rgba(255,255,255,0.2);display:inline-block;"></div>`).join('');
          return `<div style="display:flex;flex-direction:column;gap:4px;">
            <div><span style="color:var(--text-muted);font-weight:600;">🔬 Teoria das Cores:</span> <strong style="color:var(--text-primary);">${harm ? harm.label : FURRY_WIZARD.colorHarmony}</strong> (base: <code style="font-size:11px;color:var(--accent-pink);">${FURRY_WIZARD.baseColor.toUpperCase()}</code>)</div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">${swatchRow}</div>
          </div>`;
        })() : FURRY_WIZARD.palette ? `<div><span style="color:var(--text-muted);font-weight:600;">🌈 Paleta de Cor:</span> <strong style="color:var(--text-primary);">${FURRY_WIZARD.palette}</strong></div>` : ''}
      </div>
    ` : ''}
  </div>`;
}

// ─── Furry Prompt Modal Helper ────────────────────────────────────
function furryPrompt({ title, label, defaultValue = '', showIcon = false, iconValue = '🐾', onConfirm }) {
  const titleEl = document.getElementById('furry-prompt-title');
  const labelEl = document.getElementById('furry-prompt-label');
  const input = document.getElementById('furry-prompt-input');
  const extra = document.getElementById('furry-prompt-extra');
  const iconInput = document.getElementById('furry-prompt-icon');
  const submitBtn = document.getElementById('furry-prompt-submit');
  
  if (!titleEl || !labelEl || !input || !submitBtn) {
    const res = prompt(`${title}\n${label}:`, defaultValue);
    if (res && res.trim()) {
      onConfirm(res.trim(), showIcon ? '🐾' : null);
    }
    return;
  }

  titleEl.textContent = title;
  labelEl.textContent = label;
  input.value = defaultValue;
  if (showIcon) {
    if (extra) extra.style.display = 'block';
    if (iconInput) iconInput.value = iconValue;
  } else {
    if (extra) extra.style.display = 'none';
  }
  submitBtn.onclick = () => {
    const val = input.value.trim();
    if (!val) {
      showToast('Por favor, preencha o campo.', 'error');
      return;
    }
    const icon = showIcon ? ((iconInput ? iconInput.value.trim() : '') || '🐾') : null;
    closeModal('modal-furry-prompt');
    onConfirm(val, icon);
  };
  openModal('modal-furry-prompt');
  setTimeout(() => input.focus(), 50);
}

// ─── Furry Manager (Gerenciador Completo) ──────────────────────────
let FURRY_MGR_STATE = {
  tab: 'taxonomy',
  classId: null,
  familyId: null,
  groupId: null,
  editingTraitKey: null,
};

function openFurryManager(tab = 'taxonomy') {
  if (!FURRY_TAXONOMY.length) loadFurryFromStorage();
  if (!FURRY_MGR_STATE.classId && FURRY_TAXONOMY.length) {
    FURRY_MGR_STATE.classId = FURRY_TAXONOMY[0].id;
  }
  const cls = FURRY_TAXONOMY.find(c => c.id === FURRY_MGR_STATE.classId) || FURRY_TAXONOMY[0];
  if (cls) {
    FURRY_MGR_STATE.classId = cls.id;
    if (!FURRY_MGR_STATE.familyId && cls.families && cls.families.length) {
      FURRY_MGR_STATE.familyId = cls.families[0].id;
    }
    const fam = (cls.families || []).find(f => f.id === FURRY_MGR_STATE.familyId) || cls.families?.[0];
    if (fam) {
      FURRY_MGR_STATE.familyId = fam.id;
      if (!FURRY_MGR_STATE.groupId && fam.groups && fam.groups.length) {
        FURRY_MGR_STATE.groupId = fam.groups[0].id;
      }
      const grp = (fam.groups || []).find(g => g.id === FURRY_MGR_STATE.groupId) || fam.groups?.[0];
      if (grp) FURRY_MGR_STATE.groupId = grp.id;
    }
  }
  switchFurryMgrTab(tab);
  openModal('modal-furry-manager');
}

function switchFurryMgrTab(tab) {
  FURRY_MGR_STATE.tab = tab;
  document.querySelectorAll('.furry-mgr-tab-btn').forEach(b => b.classList.remove('active'));
  const btnId = tab === 'taxonomy' ? 'furry-tab-tax' : (tab === 'traits' ? 'furry-tab-traits' : (tab === 'styles' ? 'furry-tab-styles' : 'furry-tab-reset'));
  document.getElementById(btnId)?.classList.add('active');
  renderFurryManagerContent();
}

function renderFurryManagerContent() {
  const container = document.getElementById('furry-mgr-content');
  if (!container) return;
  if (FURRY_MGR_STATE.tab === 'taxonomy') {
    renderFurryMgrTaxonomy(container);
  } else if (FURRY_MGR_STATE.tab === 'traits') {
    renderFurryMgrTraits(container);
  } else if (FURRY_MGR_STATE.tab === 'styles') {
    renderFurryMgrStyles(container);
  } else if (FURRY_MGR_STATE.tab === 'reset') {
    renderFurryMgrReset(container);
  }
}

// Tab 1: Taxonomia
function renderFurryMgrTaxonomy(container) {
  const cls = FURRY_TAXONOMY.find(c => c.id === FURRY_MGR_STATE.classId) || FURRY_TAXONOMY[0];
  if (cls && FURRY_MGR_STATE.classId !== cls.id) FURRY_MGR_STATE.classId = cls.id;
  const fam = cls ? ((cls.families || []).find(f => f.id === FURRY_MGR_STATE.familyId) || cls.families?.[0]) : null;
  if (fam && FURRY_MGR_STATE.familyId !== fam.id) FURRY_MGR_STATE.familyId = fam.id;
  const grp = fam ? ((fam.groups || []).find(g => g.id === FURRY_MGR_STATE.groupId) || fam.groups?.[0]) : null;
  if (grp && FURRY_MGR_STATE.groupId !== grp.id) FURRY_MGR_STATE.groupId = grp.id;

  container.innerHTML = `
    <div class="furry-mgr-columns">
      <!-- Col 1: Classes -->
      <div class="furry-mgr-col">
        <div class="furry-mgr-col-header">
          <span class="furry-mgr-col-title">1. Classes (${FURRY_TAXONOMY.length})</span>
        </div>
        <div class="furry-mgr-col-list">
          ${FURRY_TAXONOMY.map(c => `
            <div class="furry-mgr-item ${c.id === FURRY_MGR_STATE.classId ? 'active' : ''}" onclick="furryMgrSelectClass('${c.id}')">
              <span>${c.icon || '🐾'} ${c.name}</span>
              <div class="furry-mgr-item-actions" onclick="event.stopPropagation()">
                <button class="furry-mini-btn" title="Editar Classe" onclick="furryEditClassPrompt('${c.id}')">✏️</button>
                <button class="furry-mini-btn del" title="Excluir Classe" onclick="furryDeleteClass('${c.id}')">🗑️</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="furry-mgr-col-footer">
          <button class="furry-add-btn" onclick="furryAddClassPrompt()">+ Nova Classe</button>
        </div>
      </div>

      <!-- Col 2: Famílias -->
      <div class="furry-mgr-col">
        <div class="furry-mgr-col-header">
          <span class="furry-mgr-col-title">2. Famílias (${cls?.families?.length || 0})</span>
        </div>
        <div class="furry-mgr-col-list">
          ${cls ? (cls.families || []).map(f => `
            <div class="furry-mgr-item ${f.id === FURRY_MGR_STATE.familyId ? 'active' : ''}" onclick="furryMgrSelectFamily('${f.id}')">
              <span>🧬 ${f.name}</span>
              <div class="furry-mgr-item-actions" onclick="event.stopPropagation()">
                <button class="furry-mini-btn" title="Editar Família" onclick="furryEditFamilyPrompt('${cls.id}','${f.id}')">✏️</button>
                <button class="furry-mini-btn del" title="Excluir Família" onclick="furryDeleteFamily('${cls.id}','${f.id}')">🗑️</button>
              </div>
            </div>
          `).join('') : '<p style="color:var(--text-muted);font-size:12px;padding:12px;">Selecione uma classe</p>'}
        </div>
        <div class="furry-mgr-col-footer">
          <button class="furry-add-btn" onclick="furryAddFamilyPrompt('${cls?.id}')" ${cls ? '' : 'disabled'}>+ Nova Família</button>
        </div>
      </div>

      <!-- Col 3: Grupos -->
      <div class="furry-mgr-col">
        <div class="furry-mgr-col-header">
          <span class="furry-mgr-col-title">3. Grupos (${fam?.groups?.length || 0})</span>
        </div>
        <div class="furry-mgr-col-list">
          ${fam ? (fam.groups || []).map(g => `
            <div class="furry-mgr-item ${g.id === FURRY_MGR_STATE.groupId ? 'active' : ''}" onclick="furryMgrSelectGroup('${g.id}')">
              <span>${g.icon || '📂'} ${g.name}</span>
              <div class="furry-mgr-item-actions" onclick="event.stopPropagation()">
                <button class="furry-mini-btn" title="Editar Grupo" onclick="furryEditGroupPrompt('${cls.id}','${fam.id}','${g.id}')">✏️</button>
                <button class="furry-mini-btn del" title="Excluir Grupo" onclick="furryDeleteGroup('${cls.id}','${fam.id}','${g.id}')">🗑️</button>
              </div>
            </div>
          `).join('') : '<p style="color:var(--text-muted);font-size:12px;padding:12px;">Selecione uma família</p>'}
        </div>
        <div class="furry-mgr-col-footer">
          <button class="furry-add-btn" onclick="furryAddGroupPrompt('${cls?.id}','${fam?.id}')" ${fam ? '' : 'disabled'}>+ Novo Grupo</button>
        </div>
      </div>

      <!-- Col 4: Espécies e Subespécies -->
      <div class="furry-mgr-col" style="background: var(--bg-elevated);">
        <div class="furry-mgr-col-header">
          <span class="furry-mgr-col-title">4. Espécies &amp; Subespécies (${grp?.species?.length || 0})</span>
          ${grp ? `<button class="furry-quick-btn" style="padding:4px 10px;font-size:11px;" onclick="furryAddSpeciesPrompt('${cls.id}','${fam.id}','${grp.id}')">+ Nova Espécie</button>` : ''}
        </div>
        <div class="furry-mgr-col-list" style="max-height: 380px;">
          ${grp ? (grp.species || []).map(sp => {
            const subs = FURRY_SUBSPECIES[sp] || [];
            return `
              <div class="furry-species-detail-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span style="font-weight:700;font-size:12.5px;color:var(--text-primary);">🐾 ${sp}</span>
                  <div class="furry-mgr-item-actions">
                    <button class="furry-mini-btn" title="Renomear Espécie" onclick="furryEditSpeciesPrompt('${cls.id}','${fam.id}','${grp.id}','${furryEsc(sp)}')">✏️</button>
                    <button class="furry-mini-btn del" title="Excluir Espécie" onclick="furryDeleteSpecies('${cls.id}','${fam.id}','${grp.id}','${furryEsc(sp)}')">🗑️</button>
                  </div>
                </div>
                <div class="furry-subspecies-chips">
                  ${subs.map(sub => `
                    <span class="furry-removable-chip">
                      <span class="furry-chip-label" onclick="furryEditSubspeciesPrompt('${furryEsc(sp)}','${furryEsc(sub)}')" title="Clique para renomear">${sub}</span>
                      <button type="button" class="furry-chip-btn edit" title="Renomear subespécie" onclick="furryEditSubspeciesPrompt('${furryEsc(sp)}','${furryEsc(sub)}')">✏️</button>
                      <button type="button" class="furry-chip-btn del" title="Excluir subespécie" onclick="furryDeleteSubspecies('${furryEsc(sp)}','${furryEsc(sub)}')">✕</button>
                    </span>
                  `).join('')}
                  <button type="button" class="furry-mini-btn" style="border:1px dashed var(--border);border-radius:var(--radius-xl);padding:3px 8px;" onclick="furryAddSubspeciesPrompt('${furryEsc(sp)}')">+ Subespécie/Raça</button>
                </div>
              </div>
            `;
          }).join('') : '<p style="color:var(--text-muted);font-size:12px;padding:20px;text-align:center;">Selecione um grupo para visualizar e editar suas espécies e raças.</p>'}
        </div>
      </div>
    </div>
  `;
}

function furryMgrSelectClass(id) {
  FURRY_MGR_STATE.classId = id;
  const cls = FURRY_TAXONOMY.find(c => c.id === id);
  FURRY_MGR_STATE.familyId = cls?.families?.[0]?.id || null;
  const fam = cls?.families?.[0];
  FURRY_MGR_STATE.groupId = fam?.groups?.[0]?.id || null;
  renderFurryManagerContent();
}
function furryMgrSelectFamily(id) {
  FURRY_MGR_STATE.familyId = id;
  const cls = FURRY_TAXONOMY.find(c => c.id === FURRY_MGR_STATE.classId);
  const fam = cls?.families?.find(f => f.id === id);
  FURRY_MGR_STATE.groupId = fam?.groups?.[0]?.id || null;
  renderFurryManagerContent();
}
function furryMgrSelectGroup(id) {
  FURRY_MGR_STATE.groupId = id;
  renderFurryManagerContent();
}

// Tab 2: Características Físicas (Traços)
function renderFurryMgrTraits(container) {
  const traitKeys = Object.keys(FURRY_TRAITS);
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
      <div>
        <h4 style="margin:0;font-size:14px;color:var(--text-primary);font-weight:700;">Categorias de Características Físicas (${traitKeys.length})</h4>
        <p style="margin:2px 0 0 0;font-size:11.5px;color:var(--text-secondary);">Cada categoria representa uma faceta editável na etapa 6 do criador de fursona.</p>
      </div>
      <button class="furry-quick-btn" style="background:linear-gradient(135deg, #ff8a5c 0%, #ff5e7e 100%);color:#1a1006;font-weight:700;border:none;" onclick="furryOpenNewTraitCategoryModal()">+ Nova Categoria</button>
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;max-height:480px;overflow-y:auto;padding-right:4px;">
      ${traitKeys.map(key => {
        const t = FURRY_TRAITS[key];
        const opts = t.options || [];
        return `
          <div class="furry-trait-manage-card">
            <div class="furry-trait-manage-header">
              <span class="furry-trait-manage-title">${t.icon || '✨'} ${t.label} <small style="font-size:11px;color:var(--text-muted);font-weight:400;">(${opts.length} opções)</small></span>
              <div style="display:flex;gap:6px;">
                <button class="editor-btn edit" onclick="furryOpenEditTraitCategoryModal('${key}')">✏️ Editar Categoria</button>
                <button class="editor-btn delete" onclick="furryDeleteTraitCategory('${key}')">🗑️ Excluir</button>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              ${opts.map(o => `
                <span class="furry-removable-chip" style="background:var(--bg-elevated);">
                  <span class="furry-chip-label" onclick="furryEditTraitOptionPrompt('${key}','${furryEsc(o)}')" title="Clique para editar">${o}</span>
                  <button type="button" class="furry-chip-btn edit" title="Editar opção" onclick="furryEditTraitOptionPrompt('${key}','${furryEsc(o)}')">✏️</button>
                  <button type="button" class="furry-chip-btn del" title="Excluir opção" onclick="furryDeleteTraitOption('${key}','${furryEsc(o)}')">✕</button>
                </span>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <input type="text" id="quick-add-opt-${key}" placeholder="Adicionar nova opção..." class="form-input" style="flex:1;padding:6px 10px;font-size:12px;" onkeydown="if(event.key==='Enter')furryAddTraitOptionQuick('${key}')" />
              <button class="furry-quick-btn" style="padding:6px 12px;font-size:11px;margin:0;" onclick="furryAddTraitOptionQuick('${key}')">+ Adicionar</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Tab 3: Estilos & Paletas
function renderFurryMgrStyles(container) {
  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
      <!-- Estilos Visuais -->
      <div class="furry-trait-manage-card">
        <div class="furry-trait-manage-header">
          <span class="furry-trait-manage-title">🎨 Estilos Visuais (${FURRY_STYLES.length})</span>
          <button class="furry-quick-btn" onclick="furryAddStylePrompt()">+ Novo Estilo</button>
        </div>
        <p style="font-size:11.5px;color:var(--text-secondary);margin:-6px 0 12px 0;">Clique em ✏️ para renomear ou ✕ para excluir qualquer estilo.</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;max-height:240px;overflow-y:auto;padding-right:4px;">
          ${FURRY_STYLES.map(s => `
            <span class="furry-removable-chip">
              <span class="furry-chip-label" onclick="furryEditStylePrompt('${furryEsc(s)}')" title="Clique para editar">${s}</span>
              <button type="button" class="furry-chip-btn edit" title="Editar estilo" onclick="furryEditStylePrompt('${furryEsc(s)}')">✏️</button>
              <button type="button" class="furry-chip-btn del" title="Excluir estilo" onclick="furryDeleteStyle('${furryEsc(s)}')">✕</button>
            </span>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <input type="text" id="furry-add-style-input" placeholder="Novo estilo..." class="form-input" style="flex:1;padding:7px 10px;font-size:12px;" onkeydown="if(event.key==='Enter')furryAddStyleFromInput()" />
          <button class="furry-quick-btn" style="padding:7px 12px;font-size:11px;margin:0;" onclick="furryAddStyleFromInput()">+ Adicionar</button>
        </div>
      </div>

      <!-- Paletas de Cores -->
      <div class="furry-trait-manage-card">
        <div class="furry-trait-manage-header">
          <span class="furry-trait-manage-title">🌈 Paletas de Cores (${FURRY_PALETTES.length})</span>
          <button class="furry-quick-btn" onclick="furryAddPalettePrompt()">+ Nova Paleta</button>
        </div>
        <p style="font-size:11.5px;color:var(--text-secondary);margin:-6px 0 12px 0;">Clique em ✏️ para renomear ou ✕ para excluir qualquer paleta.</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;max-height:240px;overflow-y:auto;padding-right:4px;">
          ${FURRY_PALETTES.map(p => `
            <span class="furry-removable-chip">
              <span class="furry-chip-label" onclick="furryEditPalettePrompt('${furryEsc(p)}')" title="Clique para editar">${p}</span>
              <button type="button" class="furry-chip-btn edit" title="Editar paleta" onclick="furryEditPalettePrompt('${furryEsc(p)}')">✏️</button>
              <button type="button" class="furry-chip-btn del" title="Excluir paleta" onclick="furryDeletePalette('${furryEsc(p)}')">✕</button>
            </span>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <input type="text" id="furry-add-palette-input" placeholder="Nova paleta de cor..." class="form-input" style="flex:1;padding:7px 10px;font-size:12px;" onkeydown="if(event.key==='Enter')furryAddPaletteFromInput()" />
          <button class="furry-quick-btn" style="padding:7px 12px;font-size:11px;margin:0;" onclick="furryAddPaletteFromInput()">+ Adicionar</button>
        </div>
      </div>
    </div>
  `;
}

// Tab 4: Restaurar Padrões
function renderFurryMgrReset(container) {
  container.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center;gap:16px;">
      <span style="font-size:48px;">🔄</span>
      <h3 style="font-family:var(--font-display);font-size:20px;color:var(--text-primary);margin:0;">Restaurar Dados Originais de Fábrica</h3>
      <p style="max-width:540px;font-size:13.5px;color:var(--text-secondary);line-height:1.6;margin:0;">
        Se você adicionou, renomeou ou removeu classes, espécies, características ou estilos e deseja voltar para a taxonomia padrão e traços completos originais do OC Forge, você pode restaurar tudo a qualquer momento.
      </p>
      <button class="profile-action-btn danger" style="padding:12px 24px;font-size:14px;font-weight:700;margin-top:10px;" onclick="resetFurryToDefaults()">
        ⚠️ Restaurar Todos os Padrões Furry
      </button>
    </div>
  `;
}

// ─── CRUD Actions: Taxonomia ──────────────────────────────────────
function furryAddClassPrompt() {
  furryPrompt({
    title: 'Nova Classe',
    label: 'Nome da Classe',
    showIcon: true,
    iconValue: '🐾',
    onConfirm: (name, icon) => {
      const id = 'class-' + Date.now();
      FURRY_TAXONOMY.push({ id, name, icon: icon || '🐾', families: [] });
      FURRY_MGR_STATE.classId = id;
      FURRY_MGR_STATE.familyId = null;
      FURRY_MGR_STATE.groupId = null;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Classe "${name}" adicionada!`, 'success');
    },
  });
}

function furryEditClassPrompt(classId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  if (!cls) return;
  furryPrompt({
    title: 'Editar Classe',
    label: 'Nome da Classe',
    defaultValue: cls.name,
    showIcon: true,
    iconValue: cls.icon || '🐾',
    onConfirm: (name, icon) => {
      cls.name = name;
      cls.icon = icon || '🐾';
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Classe "${name}" atualizada!`, 'success');
    },
  });
}

function furryDeleteClass(classId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  if (!cls) return;
  showConfirmModal('Excluir Classe', `Tem certeza de que deseja excluir a classe "${cls.name}" e todas as suas famílias e espécies?`, 'Excluir', () => {
    FURRY_TAXONOMY = FURRY_TAXONOMY.filter(c => c.id !== classId);
    if (FURRY_MGR_STATE.classId === classId) {
      FURRY_MGR_STATE.classId = FURRY_TAXONOMY[0]?.id || null;
      FURRY_MGR_STATE.familyId = null;
      FURRY_MGR_STATE.groupId = null;
    }
    if (FURRY_WIZARD.classId === classId) resetFurryWizard();
    saveFurryToStorage();
    renderFurryManagerContent();
    renderFurryWizard();
    showToast(`Classe "${cls.name}" excluída.`, 'info');
  });
}

function furryAddFamilyPrompt(classId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  if (!cls) { showToast('Selecione uma classe primeiro.', 'error'); return; }
  furryPrompt({
    title: `Nova Família em ${cls.name}`,
    label: 'Nome da Família',
    onConfirm: (name) => {
      const id = 'fam-' + Date.now();
      if (!cls.families) cls.families = [];
      cls.families.push({ id, name, groups: [] });
      FURRY_MGR_STATE.familyId = id;
      FURRY_MGR_STATE.groupId = null;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Família "${name}" adicionada!`, 'success');
    },
  });
}

function furryEditFamilyPrompt(classId, familyId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  if (!fam) return;
  furryPrompt({
    title: 'Editar Família',
    label: 'Nome da Família',
    defaultValue: fam.name,
    onConfirm: (name) => {
      fam.name = name;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Família "${name}" atualizada!`, 'success');
    },
  });
}

function furryDeleteFamily(classId, familyId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  if (!cls || !fam) return;
  showConfirmModal('Excluir Família', `Excluir a família "${fam.name}" e seus grupos e espécies?`, 'Excluir', () => {
    cls.families = cls.families.filter(f => f.id !== familyId);
    if (FURRY_MGR_STATE.familyId === familyId) {
      FURRY_MGR_STATE.familyId = cls.families[0]?.id || null;
      FURRY_MGR_STATE.groupId = null;
    }
    if (FURRY_WIZARD.familyId === familyId) resetFurryWizard();
    saveFurryToStorage();
    renderFurryManagerContent();
    renderFurryWizard();
    showToast(`Família "${fam.name}" excluída.`, 'info');
  });
}

function furryAddGroupPrompt(classId, familyId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  if (!fam) { showToast('Selecione uma família primeiro.', 'error'); return; }
  furryPrompt({
    title: `Novo Grupo em ${fam.name}`,
    label: 'Nome do Grupo',
    showIcon: true,
    iconValue: '📂',
    onConfirm: (name, icon) => {
      const id = 'grp-' + Date.now();
      if (!fam.groups) fam.groups = [];
      fam.groups.push({ id, name, icon: icon || '📂', species: [] });
      FURRY_MGR_STATE.groupId = id;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Grupo "${name}" adicionado!`, 'success');
    },
  });
}

function furryEditGroupPrompt(classId, familyId, groupId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  const grp = fam?.groups?.find(g => g.id === groupId);
  if (!grp) return;
  furryPrompt({
    title: 'Editar Grupo',
    label: 'Nome do Grupo',
    defaultValue: grp.name,
    showIcon: true,
    iconValue: grp.icon || '📂',
    onConfirm: (name, icon) => {
      grp.name = name;
      grp.icon = icon || '📂';
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Grupo "${name}" atualizado!`, 'success');
    },
  });
}

function furryDeleteGroup(classId, familyId, groupId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  const grp = fam?.groups?.find(g => g.id === groupId);
  if (!fam || !grp) return;
  showConfirmModal('Excluir Grupo', `Excluir o grupo "${grp.name}" e todas as suas espécies?`, 'Excluir', () => {
    fam.groups = fam.groups.filter(g => g.id !== groupId);
    if (FURRY_MGR_STATE.groupId === groupId) {
      FURRY_MGR_STATE.groupId = fam.groups[0]?.id || null;
    }
    if (FURRY_WIZARD.groupId === groupId) resetFurryWizard();
    saveFurryToStorage();
    renderFurryManagerContent();
    renderFurryWizard();
    showToast(`Grupo "${grp.name}" excluído.`, 'info');
  });
}

function furryAddSpeciesPrompt(classId, familyId, groupId) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  const grp = fam?.groups?.find(g => g.id === groupId);
  if (!grp) { showToast('Selecione um grupo primeiro.', 'error'); return; }
  furryPrompt({
    title: `Nova Espécie em ${grp.name}`,
    label: 'Nome da Espécie',
    onConfirm: (name) => {
      if (!grp.species) grp.species = [];
      if (grp.species.includes(name)) { showToast('Esta espécie já existe neste grupo.', 'error'); return; }
      grp.species.push(name);
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Espécie "${name}" adicionada!`, 'success');
    },
  });
}

function furryEditSpeciesPrompt(classId, familyId, groupId, oldName) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  const grp = fam?.groups?.find(g => g.id === groupId);
  if (!grp) return;
  furryPrompt({
    title: 'Renomear Espécie',
    label: 'Nome da Espécie',
    defaultValue: oldName,
    onConfirm: (newName) => {
      const idx = grp.species.indexOf(oldName);
      if (idx !== -1) grp.species[idx] = newName;
      if (FURRY_SUBSPECIES[oldName]) {
        FURRY_SUBSPECIES[newName] = FURRY_SUBSPECIES[oldName];
        delete FURRY_SUBSPECIES[oldName];
      }
      if (FURRY_WIZARD.species === oldName) FURRY_WIZARD.species = newName;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Espécie renomeada para "${newName}"!`, 'success');
    },
  });
}

function furryDeleteSpecies(classId, familyId, groupId, name) {
  const cls = FURRY_TAXONOMY.find(c => c.id === classId);
  const fam = cls?.families?.find(f => f.id === familyId);
  const grp = fam?.groups?.find(g => g.id === groupId);
  if (!grp) return;
  showConfirmModal('Excluir Espécie', `Excluir a espécie "${name}"?`, 'Excluir', () => {
    grp.species = grp.species.filter(s => s !== name);
    delete FURRY_SUBSPECIES[name];
    if (FURRY_WIZARD.species === name) {
      FURRY_WIZARD.species = null;
      FURRY_WIZARD.subspecies = null;
    }
    saveFurryToStorage();
    renderFurryManagerContent();
    renderFurryWizard();
    showToast(`Espécie "${name}" excluída.`, 'info');
  });
}

function furryAddSubspeciesPrompt(speciesName) {
  furryPrompt({
    title: `Nova Subespécie / Raça`,
    label: `Nome da Subespécie / Raça para ${speciesName}`,
    onConfirm: (subName) => {
      if (!FURRY_SUBSPECIES[speciesName]) FURRY_SUBSPECIES[speciesName] = [];
      if (FURRY_SUBSPECIES[speciesName].includes(subName)) { showToast('Esta subespécie já existe.', 'error'); return; }
      FURRY_SUBSPECIES[speciesName].push(subName);
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Subespécie "${subName}" adicionada a ${speciesName}!`, 'success');
    },
  });
}

function furryDeleteSubspecies(speciesName, subName) {
  if (!FURRY_SUBSPECIES[speciesName]) return;
  FURRY_SUBSPECIES[speciesName] = FURRY_SUBSPECIES[speciesName].filter(s => s !== subName);
  if (FURRY_WIZARD.subspecies === subName) FURRY_WIZARD.subspecies = null;
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Subespécie "${subName}" removida.`, 'info');
}

// ─── CRUD Actions: Características Físicas (Traços) ───────────────
let furryTraitOptionCounter = 0;

function furryOpenNewTraitCategoryModal() {
  FURRY_MGR_STATE.editingTraitKey = null;
  document.getElementById('furry-trait-editor-title').textContent = 'Nova Categoria de Características';
  document.getElementById('furry-trait-name-input').value = '';
  document.getElementById('furry-trait-icon-input').value = '✨';
  const editor = document.getElementById('furry-trait-options-editor');
  editor.innerHTML = '';
  furryTraitOptionCounter = 0;
  addFurryTraitOptionRow('Opção 1');
  addFurryTraitOptionRow('Opção 2');
  openModal('modal-furry-trait-editor');
}

function furryOpenEditTraitCategoryModal(key) {
  const t = FURRY_TRAITS[key];
  if (!t) return;
  FURRY_MGR_STATE.editingTraitKey = key;
  document.getElementById('furry-trait-editor-title').textContent = `Editar: ${t.label}`;
  document.getElementById('furry-trait-name-input').value = t.label;
  document.getElementById('furry-trait-icon-input').value = t.icon || '✨';
  const editor = document.getElementById('furry-trait-options-editor');
  editor.innerHTML = '';
  furryTraitOptionCounter = 0;
  (t.options || []).forEach(opt => addFurryTraitOptionRow(opt));
  if (!t.options?.length) addFurryTraitOptionRow();
  openModal('modal-furry-trait-editor');
}

function addFurryTraitOptionRow(text = '') {
  const editor = document.getElementById('furry-trait-options-editor');
  const id = ++furryTraitOptionCounter;
  const row = document.createElement('div');
  row.className = 'item-row';
  row.id = `furry-trait-row-${id}`;
  row.innerHTML = `
    <input type="text" class="item-input furry-trait-opt-val" placeholder="Digite uma opção..." value="${escapeHtml(text)}" maxlength="50" />
    <button type="button" class="item-remove-btn" onclick="removeFurryTraitOptionRow(${id})">✕</button>
  `;
  editor.appendChild(row);
}

function removeFurryTraitOptionRow(id) {
  document.getElementById(`furry-trait-row-${id}`)?.remove();
}

function saveFurryTraitCategory() {
  const label = document.getElementById('furry-trait-name-input').value.trim();
  const icon  = document.getElementById('furry-trait-icon-input').value.trim() || '✨';
  if (!label) { showToast('Insira um nome para a categoria.', 'error'); return; }
  const options = [...document.querySelectorAll('.furry-trait-opt-val')]
    .map(el => el.value.trim())
    .filter(Boolean);
  if (options.length < 2) { showToast('Adicione ao menos 2 opções para a característica.', 'error'); return; }

  if (FURRY_MGR_STATE.editingTraitKey) {
    const key = FURRY_MGR_STATE.editingTraitKey;
    FURRY_TRAITS[key] = { label, icon, options };
    showToast(`Categoria "${label}" atualizada!`, 'success');
  } else {
    const key = 'trait_' + Date.now();
    FURRY_TRAITS[key] = { label, icon, options };
    if (!FURRY_WIZARD.traits) FURRY_WIZARD.traits = {};
    FURRY_WIZARD.traits[key] = null;
    showToast(`Categoria "${label}" criada com sucesso!`, 'success');
  }
  saveFurryToStorage();
  closeModal('modal-furry-trait-editor');
  renderFurryManagerContent();
  renderFurryWizard();
}

function furryDeleteTraitCategory(key) {
  const t = FURRY_TRAITS[key];
  if (!t) return;
  showConfirmModal('Excluir Categoria de Características', `Tem certeza de que deseja excluir a categoria "${t.label}"?`, 'Excluir', () => {
    delete FURRY_TRAITS[key];
    if (FURRY_WIZARD.traits) delete FURRY_WIZARD.traits[key];
    delete STATE.currentOC.attributes[`furry-trait-${key}`];
    saveFurryToStorage();
    saveToStorage();
    renderFurryManagerContent();
    renderFurryWizard();
    renderOCPreviewChips();
    showToast(`Categoria "${t.label}" excluída.`, 'info');
  });
}

function furryAddTraitOptionQuick(key) {
  const input = document.getElementById(`quick-add-opt-${key}`);
  const val = input?.value.trim();
  if (!val) return;
  if (!FURRY_TRAITS[key].options) FURRY_TRAITS[key].options = [];
  if (FURRY_TRAITS[key].options.includes(val)) { showToast('Esta opção já existe.', 'error'); return; }
  FURRY_TRAITS[key].options.push(val);
  input.value = '';
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Opção "${val}" adicionada!`, 'success');
}

function furryDeleteTraitOption(key, opt) {
  if (!FURRY_TRAITS[key] || !FURRY_TRAITS[key].options) return;
  if (FURRY_TRAITS[key].options.length <= 1) {
    showToast('A categoria deve ter pelo menos 1 opção.', 'error');
    return;
  }
  FURRY_TRAITS[key].options = FURRY_TRAITS[key].options.filter(o => o !== opt);
  if (FURRY_WIZARD.traits && FURRY_WIZARD.traits[key] === opt) {
    FURRY_WIZARD.traits[key] = null;
  }
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Opção "${opt}" removida.`, 'info');
}

// ─── CRUD Actions: Estilos & Paletas ──────────────────────────────
function furryAddStylePrompt() {
  furryPrompt({
    title: 'Novo Estilo Visual',
    label: 'Nome do Estilo',
    onConfirm: (name) => {
      if (FURRY_STYLES.includes(name)) { showToast('Este estilo já existe.', 'error'); return; }
      FURRY_STYLES.push(name);
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Estilo "${name}" adicionado!`, 'success');
    },
  });
}

function furryAddStyleFromInput() {
  const input = document.getElementById('furry-add-style-input');
  const val = input?.value.trim();
  if (!val) return;
  if (FURRY_STYLES.includes(val)) { showToast('Este estilo já existe.', 'error'); return; }
  FURRY_STYLES.push(val);
  input.value = '';
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Estilo "${val}" adicionado!`, 'success');
}

function furryDeleteStyle(name) {
  if (FURRY_STYLES.length <= 1) { showToast('Mantenha pelo menos um estilo cadastrado.', 'error'); return; }
  FURRY_STYLES = FURRY_STYLES.filter(s => s !== name);
  if (FURRY_WIZARD.style === name) FURRY_WIZARD.style = null;
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Estilo "${name}" removido.`, 'info');
}

function furryAddPalettePrompt() {
  furryPrompt({
    title: 'Nova Paleta de Cor',
    label: 'Nome da Paleta / Padrão de Cor',
    onConfirm: (name) => {
      if (FURRY_PALETTES.includes(name)) { showToast('Esta paleta já existe.', 'error'); return; }
      FURRY_PALETTES.push(name);
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Paleta "${name}" adicionada!`, 'success');
    },
  });
}

function furryAddPaletteFromInput() {
  const input = document.getElementById('furry-add-palette-input');
  const val = input?.value.trim();
  if (!val) return;
  if (FURRY_PALETTES.includes(val)) { showToast('Esta paleta já existe.', 'error'); return; }
  FURRY_PALETTES.push(val);
  input.value = '';
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Paleta "${val}" adicionada!`, 'success');
}

function furryDeletePalette(name) {
  if (FURRY_PALETTES.length <= 1) { showToast('Mantenha pelo menos uma paleta cadastrada.', 'error'); return; }
  FURRY_PALETTES = FURRY_PALETTES.filter(p => p !== name);
  if (FURRY_WIZARD.palette === name) FURRY_WIZARD.palette = null;
  saveFurryToStorage();
  renderFurryManagerContent();
  renderFurryWizard();
  showToast(`Paleta "${name}" removida.`, 'info');
}

// ─── Edit/Rename Actions: Estilos, Paletas, Traços, Subespécies ────

function furryEditStylePrompt(oldName) {
  furryPrompt({
    title: 'Editar Estilo Visual',
    label: 'Nome do Estilo',
    defaultValue: oldName,
    onConfirm: (newName) => {
      if (newName === oldName) return;
      if (FURRY_STYLES.includes(newName)) { showToast('Este estilo já existe.', 'error'); return; }
      const idx = FURRY_STYLES.indexOf(oldName);
      if (idx !== -1) FURRY_STYLES[idx] = newName;
      if (FURRY_WIZARD.style === oldName) FURRY_WIZARD.style = newName;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Estilo renomeado para "${newName}"!`, 'success');
    },
  });
}

function furryEditPalettePrompt(oldName) {
  furryPrompt({
    title: 'Editar Paleta de Cor',
    label: 'Nome da Paleta',
    defaultValue: oldName,
    onConfirm: (newName) => {
      if (newName === oldName) return;
      if (FURRY_PALETTES.includes(newName)) { showToast('Esta paleta já existe.', 'error'); return; }
      const idx = FURRY_PALETTES.indexOf(oldName);
      if (idx !== -1) FURRY_PALETTES[idx] = newName;
      if (FURRY_WIZARD.palette === oldName) FURRY_WIZARD.palette = newName;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Paleta renomeada para "${newName}"!`, 'success');
    },
  });
}

function furryEditTraitOptionPrompt(key, oldVal) {
  const t = FURRY_TRAITS[key];
  if (!t) return;
  furryPrompt({
    title: `Editar opção: ${t.label}`,
    label: 'Nome da Opção',
    defaultValue: oldVal,
    onConfirm: (newVal) => {
      if (newVal === oldVal) return;
      if (t.options.includes(newVal)) { showToast('Esta opção já existe nesta categoria.', 'error'); return; }
      const idx = t.options.indexOf(oldVal);
      if (idx !== -1) t.options[idx] = newVal;
      if (FURRY_WIZARD.traits && FURRY_WIZARD.traits[key] === oldVal) {
        FURRY_WIZARD.traits[key] = newVal;
      }
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Opção renomeada para "${newVal}"!`, 'success');
    },
  });
}

function furryEditSubspeciesPrompt(speciesName, oldSub) {
  furryPrompt({
    title: `Editar Subespécie de ${speciesName}`,
    label: 'Nome da Subespécie / Raça',
    defaultValue: oldSub,
    onConfirm: (newSub) => {
      if (newSub === oldSub) return;
      if (!FURRY_SUBSPECIES[speciesName]) return;
      if (FURRY_SUBSPECIES[speciesName].includes(newSub)) { showToast('Esta subespécie já existe.', 'error'); return; }
      const idx = FURRY_SUBSPECIES[speciesName].indexOf(oldSub);
      if (idx !== -1) FURRY_SUBSPECIES[speciesName][idx] = newSub;
      if (FURRY_WIZARD.subspecies === oldSub) FURRY_WIZARD.subspecies = newSub;
      saveFurryToStorage();
      renderFurryManagerContent();
      renderFurryWizard();
      showToast(`Subespécie renomeada para "${newSub}"!`, 'success');
    },
  });
}

// ─── WARDROBE BUILDER (GUARDA-ROUPA MODULAR) LOGIC ───────────────────
let CURRENT_WARDROBE = {
  styleName: 'Personalizado',
  layers: {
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
  },
  material: null,
  hardware: null,
  condition: 'broken_in'
};

function renderWardrobe() {
  populateWardrobeCategories();
  const container = document.getElementById('wardrobe-layers-container');
  if (!container || typeof WARDROBE_DATABASE === 'undefined') return;

  let html = '';

  // Render Core Layers
  Object.keys(WARDROBE_DATABASE.layers).forEach(layerKey => {
    const layer = WARDROBE_DATABASE.layers[layerKey];
    const selectedItemName = CURRENT_WARDROBE.layers[layerKey];
    const selectedItem = layer.items.find(i => i.name === selectedItemName);

    html += `
      <div class="wardrobe-layer-card" style="background:var(--bg-card);border:1px solid ${selectedItem ? 'var(--accent-teal)' : 'var(--border)'};border-radius:var(--radius-md);padding:16px 20px;transition:var(--transition);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:20px;">${layer.icon}</span>
            <span style="font-weight:700;font-size:14px;color:var(--text-primary);">${layer.label}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="tool-rand-btn" onclick="wardrobeRandomizeLayer('${layerKey}')" title="Sortear esta camada" style="width:26px;height:26px;font-size:12px;">🎲</button>
            ${selectedItem ? `<button onclick="wardrobeClearLayer('${layerKey}')" title="Remover camada" style="background:none;border:none;color:var(--text-muted);font-size:12px;cursor:pointer;padding:2px 6px;">✕</button>` : ''}
          </div>
        </div>
        <p style="font-size:11px;color:var(--text-muted);margin:0 0 10px 0;">${layer.desc}</p>
        
        <select class="form-input form-select" style="width:100%;padding:8px 12px;font-size:13px;background:var(--bg-elevated);border-color:var(--border);" onchange="wardrobeSelectLayerItem('${layerKey}', this.value)">
          <option value="">(Nenhuma peça selecionada)</option>
          ${layer.items.map(item => `
            <option value="${item.name}" ${item.name === selectedItemName ? 'selected' : ''}>${item.name}</option>
          `).join('')}
        </select>

        ${selectedItem ? `
          <div style="margin-top:10px;padding:10px 12px;background:rgba(63,242,200,0.05);border-left:3px solid var(--accent-teal);border-radius:4px;font-size:11.5px;color:var(--text-secondary);line-height:1.4;">
            <div><strong>Corte & Silhueta:</strong> ${selectedItem.cut}</div>
            <div style="margin-top:3px;"><strong>Detalhes:</strong> ${selectedItem.details}</div>
            <div style="margin-top:3px;color:var(--text-muted);"><strong>Materiais sugeridos:</strong> ${selectedItem.recommendedMaterials.join(', ')}</div>
          </div>
        ` : ''}
      </div>
    `;
  });

  // Render Material Selector Card
  const curMat = WARDROBE_DATABASE.materials.find(m => m.name === CURRENT_WARDROBE.material);
  html += `
    <div class="wardrobe-layer-card" style="background:var(--bg-card);border:1px solid ${curMat ? 'var(--accent-violet)' : 'var(--border)'};border-radius:var(--radius-md);padding:16px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:20px;">🧶</span>
          <span style="font-weight:700;font-size:14px;color:var(--text-primary);">Tecido & Textura Principal</span>
        </div>
        <button class="tool-rand-btn" onclick="wardrobeRandomizeMaterial()" title="Sortear material" style="width:26px;height:26px;font-size:12px;">🎲</button>
      </div>
      <p style="font-size:11px;color:var(--text-muted);margin:0 0 10px 0;">Matéria-prima, resposta à luz e comportamento do caimento.</p>
      <select class="form-input form-select" style="width:100%;padding:8px 12px;font-size:13px;background:var(--bg-elevated);border-color:var(--border);" onchange="wardrobeSelectMaterial(this.value)">
        <option value="">(Selecione ou sorteie o tecido...)</option>
        ${WARDROBE_DATABASE.materials.map(m => `
          <option value="${m.name}" ${m.name === CURRENT_WARDROBE.material ? 'selected' : ''}>${m.name} (${m.category})</option>
        `).join('')}
      </select>
      ${curMat ? `
        <div style="margin-top:10px;padding:10px 12px;background:rgba(160,120,255,0.06);border-left:3px solid var(--accent-violet);border-radius:4px;font-size:11.5px;color:var(--text-secondary);line-height:1.4;">
          <div><strong>Comportamento:</strong> ${curMat.behavior}</div>
          <div style="margin-top:3px;"><strong>Luz:</strong> ${curMat.lightResponse}</div>
        </div>
      ` : ''}
    </div>
  `;

  // Render Hardware Profile Card
  const curHw = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === CURRENT_WARDROBE.hardware);
  html += `
    <div class="wardrobe-layer-card" style="background:var(--bg-card);border:1px solid ${curHw ? 'var(--accent-gold)' : 'var(--border)'};border-radius:var(--radius-md);padding:16px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:20px;">🔩</span>
          <span style="font-weight:700;font-size:14px;color:var(--text-primary);">Perfil de Ferragens & Hardware</span>
        </div>
        <button class="tool-rand-btn" onclick="wardrobeRandomizeHardware()" title="Sortear hardware" style="width:26px;height:26px;font-size:12px;">🎲</button>
      </div>
      <p style="font-size:11px;color:var(--text-muted);margin:0 0 10px 0;">Zíperes, fivelas, argolas, mosquetões e reforços mecânicos.</p>
      <select class="form-input form-select" style="width:100%;padding:8px 12px;font-size:13px;background:var(--bg-elevated);border-color:var(--border);" onchange="wardrobeSelectHardware(this.value)">
        <option value="">(Selecione o perfil de hardware...)</option>
        ${WARDROBE_DATABASE.hardwareProfiles.map(h => `
          <option value="${h.name}" ${h.name === CURRENT_WARDROBE.hardware ? 'selected' : ''}>${h.name}</option>
        `).join('')}
      </select>
      ${curHw ? `
        <div style="margin-top:10px;padding:10px 12px;background:rgba(255,215,0,0.06);border-left:3px solid var(--accent-gold);border-radius:4px;font-size:11.5px;color:var(--text-secondary);line-height:1.4;">
          <div><strong>Fechamentos:</strong> ${curHw.closures}</div>
          <div style="margin-top:3px;"><strong>Conexões & Ajustes:</strong> ${curHw.connectors}</div>
          <div style="margin-top:3px;"><strong>Acabamento:</strong> ${curHw.finish}</div>
        </div>
      ` : ''}
    </div>
  `;

  // Render Condition / Patina Card
  const curCond = WARDROBE_DATABASE.conditions.find(c => c.id === CURRENT_WARDROBE.condition) || WARDROBE_DATABASE.conditions[1];
  html += `
    <div class="wardrobe-layer-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:20px;">⏳</span>
          <span style="font-weight:700;font-size:14px;color:var(--text-primary);">Pátina, Conservação & Desgaste</span>
        </div>
      </div>
      <p style="font-size:11px;color:var(--text-muted);margin:0 0 10px 0;">História de uso e estado mecânico do figurino.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(140px, 1fr));gap:8px;">
        ${WARDROBE_DATABASE.conditions.map(c => `
          <button type="button" onclick="wardrobeSelectCondition('${c.id}')" style="background:${c.id === CURRENT_WARDROBE.condition ? 'rgba(255,110,180,0.18)' : 'var(--bg-elevated)'};border:1px solid ${c.id === CURRENT_WARDROBE.condition ? 'var(--accent-pink)' : 'var(--border)'};color:${c.id === CURRENT_WARDROBE.condition ? 'var(--accent-pink)' : 'var(--text-secondary)'};padding:8px 10px;border-radius:var(--radius-sm);cursor:pointer;font-size:11px;font-weight:600;text-align:center;transition:var(--transition);">
            ${c.label}
          </button>
        `).join('')}
      </div>
      <div style="margin-top:10px;padding:8px 10px;background:rgba(255,255,255,0.03);border-radius:4px;font-size:11px;color:var(--text-muted);">
        ${curCond.desc}
      </div>
    </div>
  `;

  container.innerHTML = html;
  renderWardrobeSpec();
  renderMannequinDisplay();
  renderSwatchesDisplay();
}

function renderWardrobeSpec() {
  const specEl = document.getElementById('wardrobe-spec-content');
  const styleLabelEl = document.getElementById('wardrobe-summary-style');
  if (!specEl) return;

  if (styleLabelEl) {
    styleLabelEl.textContent = CURRENT_WARDROBE.styleName || 'Personalizado';
  }

  let rows = [];

  Object.keys(CURRENT_WARDROBE.layers).forEach(layerKey => {
    const val = CURRENT_WARDROBE.layers[layerKey];
    if (val && WARDROBE_DATABASE.layers[layerKey]) {
      const l = WARDROBE_DATABASE.layers[layerKey];
      rows.push(`
        <div style="padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.06);">
          <div style="font-weight:700;color:var(--text-primary);display:flex;align-items:center;gap:4px;">
            <span>${l.icon}</span> ${l.label.split('(')[0].trim()}:
          </div>
          <div style="color:var(--accent-teal);font-weight:500;margin-left:22px;">${val}</div>
        </div>
      `);
    }
  });

  if (CURRENT_WARDROBE.material) {
    rows.push(`
      <div style="padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="font-weight:700;color:var(--text-primary);">🧶 Tecido Principal:</div>
        <div style="color:var(--accent-violet);font-weight:500;">${CURRENT_WARDROBE.material}</div>
      </div>
    `);
  }

  if (CURRENT_WARDROBE.hardware) {
    rows.push(`
      <div style="padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="font-weight:700;color:var(--text-primary);">🔩 Hardware & Fechamentos:</div>
        <div style="color:var(--accent-gold);font-weight:500;">${CURRENT_WARDROBE.hardware}</div>
      </div>
    `);
  }

  if (CURRENT_WARDROBE.condition) {
    const condObj = WARDROBE_DATABASE.conditions.find(c => c.id === CURRENT_WARDROBE.condition);
    if (condObj) {
      rows.push(`
        <div style="padding-bottom:6px;">
          <div style="font-weight:700;color:var(--text-primary);">⏳ Conservação & Pátina:</div>
          <div style="color:var(--text-secondary);font-size:11.5px;">${condObj.label}</div>
        </div>
      `);
    }
  }

  if (!rows.length) {
    specEl.innerHTML = '<p style="color:var(--text-muted);font-style:italic;">Nenhuma peça selecionada ainda. Escolha peças nas camadas ao lado ou clique em "Sortear Look Completo".</p>';
  } else {
    specEl.innerHTML = rows.join('');
  }
}

// ── Renderização Visual do Provador (Outfit Moodboard / Fashion Collage) ──
function renderMannequinDisplay() {
  const displayEl = document.getElementById('wardrobe-mannequin-display');
  const pieceCountEl = document.getElementById('mannequin-piece-count');
  const titleEl = document.getElementById('collage-outfit-title');
  const badgeEl = document.getElementById('collage-style-badge');
  const captionEl = document.getElementById('collage-caption-box');
  const headerSwatchesEl = document.getElementById('collage-header-swatches');
  if (!displayEl || typeof WARDROBE_DATABASE === 'undefined') return;

  const currentStyleName = CURRENT_WARDROBE.styleName || 'Custom Outfit';
  if (titleEl) titleEl.textContent = currentStyleName.split('(')[0].trim();
  if (badgeEl) badgeEl.textContent = `LOOKBOOK · ${CURRENT_WARDROBE.condition ? CURRENT_WARDROBE.condition.toUpperCase().replace('_', ' ') : 'CURATED'}`;

  // Renderizar os Quadrados Elegantes de Tecido e Hardware no Header da Colagem
  if (headerSwatchesEl) {
    const curMat = WARDROBE_DATABASE.materials.find(m => m.name === CURRENT_WARDROBE.material);
    const curHw = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === CURRENT_WARDROBE.hardware);

    let swatchesHtml = '';

    // Quadrado de Tecido
    if (curMat) {
      swatchesHtml += `
        <div style="display:flex;align-items:center;gap:8px;background:#f8f9fa;border:1px solid #e2e8f0;border-radius:10px;padding:4px 10px 4px 4px;box-shadow:0 1px 3px rgba(0,0,0,0.05);">
          <div style="width:38px;height:38px;border-radius:8px;overflow:hidden;background:#181824;flex-shrink:0;border:1px solid #cbd5e1;position:relative;">
            ${curMat.image ? `
              <img src="${curMat.image}?v=12" alt="${curMat.name}" style="width:100%;height:100%;object-fit:cover;" />
            ` : `
              <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:16px;">🧶</div>
            `}
          </div>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <span style="font-size:9.5px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">Tecido</span>
            <span style="font-size:11.5px;font-weight:700;color:#0f172a;max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${curMat.name}">${curMat.name.split('(')[0].trim()}</span>
          </div>
        </div>
      `;
    }

    // Quadrado de Ferragens / Hardware
    if (curHw) {
      swatchesHtml += `
        <div style="display:flex;align-items:center;gap:8px;background:#f8f9fa;border:1px solid #e2e8f0;border-radius:10px;padding:4px 10px 4px 4px;box-shadow:0 1px 3px rgba(0,0,0,0.05);">
          <div style="width:38px;height:38px;border-radius:8px;overflow:hidden;background:#181824;flex-shrink:0;border:1px solid #cbd5e1;position:relative;">
            ${curHw.image ? `
              <img src="${curHw.image}?v=12" alt="${curHw.name}" style="width:100%;height:100%;object-fit:cover;" />
            ` : `
              <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:16px;">🔩</div>
            `}
          </div>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <span style="font-size:9.5px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">Hardware</span>
            <span style="font-size:11.5px;font-weight:700;color:#0f172a;max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${curHw.name}">${curHw.name.split('(')[0].trim()}</span>
          </div>
        </div>
      `;
    }

    headerSwatchesEl.innerHTML = swatchesHtml;
  }

  // Coleta das peças ativas (10 camadas anatômicas)
  const headItem = getItemFromLayer('headwear');
  const eyeItem = getItemFromLayer('eyewear');
  const outerItem = getItemFromLayer('outerwear');
  const midItem = getItemFromLayer('midlayer');
  const baseItem = getItemFromLayer('baseLayer');
  const gloveItem = getItemFromLayer('gloves');
  const bottomItem = getItemFromLayer('bottoms');
  const bagItem = getItemFromLayer('bags');
  const footItem = getItemFromLayer('footwearAndHosiery');
  const accItem = getItemFromLayer('accessories');

  // Conta quantas peças estão equipadas
  const activeItems = [headItem, eyeItem, outerItem, midItem, baseItem, gloveItem, bottomItem, bagItem, footItem, accItem].filter(Boolean);
  if (pieceCountEl) pieceCountEl.textContent = `${activeItems.length} peças equipadas`;

  // Se nenhuma peça estiver selecionada ainda
  if (!activeItems.length) {
    displayEl.innerHTML = `
      <div style="padding:60px 20px;text-align:center;color:#999;border:2px dashed #eaeaea;border-radius:12px;margin:20px 0;">
        <span style="font-size:36px;display:block;margin-bottom:8px;opacity:0.6;">✨</span>
        <strong style="color:#444;font-size:14px;display:block;">Sua colagem de figurino aparecerá aqui</strong>
        <p style="font-size:12px;color:#888;margin:6px 0 0 0;">Escolha uma categoria de moda acima ou clique em "🎲 Sortear Look Completo".</p>
      </div>
    `;
    if (captionEl) captionEl.innerHTML = '';
    return;
  }

  // Montagem da Colagem Orgânica em Fundo Branco (Estilo Editorial / TikTok Outfit)
  // Estrutura orgânica em 2 colunas com distribuição anatômica da cabeça aos pés:
  // Esquerda: Cabeça -> Óculos -> Casaco/Outerwear -> Calçado
  // Direita: Camada Média -> Torso/Base -> Luvas -> Calça/Pernas -> Bolsa/Mochila
  // Lateral: Amostras de materiais e hardware (100x100px)
  const curMat = WARDROBE_DATABASE.materials.find(m => m.name === CURRENT_WARDROBE.material);
  const curHw = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === CURRENT_WARDROBE.hardware);

  let collageHtml = `
    <div class="outfit-collage-canvas" style="display:grid;grid-template-columns:1fr 1.15fr 125px;gap:20px 24px;align-items:start;padding:12px 6px;min-height:560px;position:relative;">
      
      <!-- COLUNA 1 (ESQUERDA): Cabeça -> Óculos -> Casaco/Outerwear -> Calçado -->
      <div style="display:flex;flex-direction:column;gap:22px;align-items:center;">
        
        <!-- 1. Cabeça & Chapéu (topo esquerdo) -->
        ${renderCollagePiece(headItem, 'Cabeça & Chapéu', '130px', '140px', '-2deg')}

        <!-- 2. Óculos & Visores -->
        ${renderCollagePiece(eyeItem, 'Óculos & Visor', '95px', '130px', '1deg')}

        <!-- 3. Casaco / Outerwear (meio esquerdo) -->
        ${renderCollagePiece(outerItem, 'Sobreposição / Casaco', '210px', '210px', '1.5deg')}

        <!-- 4. Calçado / Pés (base esquerda) -->
        ${renderCollagePiece(footItem, 'Calçado / Pés', '150px', '170px', '-3deg')}
      </div>

      <!-- COLUNA 2 (DIREITA): Camada Média -> Torso/Base -> Luvas -> Pernas -> Bolsa -->
      <div style="display:flex;flex-direction:column;gap:20px;align-items:center;">
        
        <!-- 1. Camada Intermediária / Malha / Moletom -->
        ${renderCollagePiece(midItem, 'Camada Intermediária', '170px', '190px', '-1deg')}

        <!-- 2. Torso / Camiseta / Base Layer -->
        ${renderCollagePiece(baseItem, 'Torso / Base', '170px', '190px', '1deg')}

        <!-- 3. Luvas & Braços -->
        ${renderCollagePiece(gloveItem, 'Luvas & Braços', '110px', '130px', '-1.5deg')}

        <!-- 4. Calça / Saia (Pernas com proporção vertical destacada) -->
        <div style="width:100%;display:flex;justify-content:center;margin-top:2px;">
          ${renderCollagePiece(bottomItem, 'Pernas / Silhueta', '310px', '240px', '0deg')}
        </div>

        <!-- 5. Joias & Acessórios -->
        ${renderCollagePiece(accItem, 'Joias & Acessórios', '120px', '140px', '-1.5deg')}

        <!-- 6. Bolsas & Mochilas -->
        ${renderCollagePiece(bagItem, 'Bolsa / Mochila', '160px', '170px', '2deg')}
      </div>

      <!-- COLUNA 3 (LATERAL): Quadrados Grandes Elegantes de Tecido e Ferragens -->
      <div style="display:flex;flex-direction:column;gap:18px;align-items:center;padding-left:14px;border-left:1px dashed #e2e8f0;min-height:480px;justify-content:flex-start;">
        
        <div style="text-align:center;width:100%;border-bottom:1px solid #f1f5f9;padding-bottom:6px;">
          <span style="font-size:9.5px;font-weight:800;color:#94a3b8;letter-spacing:1px;text-transform:uppercase;display:block;">Material Palette</span>
        </div>

        <!-- Quadrado Grande de Tecido -->
        <div style="display:flex;flex-direction:column;align-items:center;width:100%;gap:6px;">
          <div style="width:100px;height:100px;border-radius:12px;overflow:hidden;background:#181824;border:2px solid #cbd5e1;box-shadow:0 4px 12px rgba(0,0,0,0.08);position:relative;transition:transform 0.2s;cursor:zoom-in;"
               onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"
               onclick="${curMat ? `openMaterialInspector('${curMat.name.replace(/'/g, "\\'")}')` : ''}" title="Clique para ampliar detalhes do tecido">
            ${curMat && curMat.image ? `
              <img src="${curMat.image}?v=16" alt="${curMat.name}" style="width:100%;height:100%;object-fit:cover;" />
            ` : `
              <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;">🧶</div>
            `}
          </div>
          <div style="text-align:center;width:100%;">
            <span style="font-size:9px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;display:block;">Tecido</span>
            <span style="font-size:11px;font-weight:700;color:#0f172a;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;" onclick="${curMat ? `openMaterialInspector('${curMat.name.replace(/'/g, "\\'")}')` : ''}" title="${curMat ? curMat.name : 'Nenhum'}">${curMat ? curMat.name.split('(')[0].trim() : 'Padrão'}</span>
          </div>
          <button onclick="wardrobeRandomizeMaterial()" title="Sortear outro tecido" style="background:rgba(0,0,0,0.04);border:none;border-radius:12px;padding:2px 8px;font-size:10px;cursor:pointer;color:#475569;" onmouseover="this.style.background='rgba(0,0,0,0.1)'" onmouseout="this.style.background='rgba(0,0,0,0.04)'">🎲 Trocar</button>
        </div>

        <!-- Quadrado Grande de Hardware -->
        <div style="display:flex;flex-direction:column;align-items:center;width:100%;gap:6px;margin-top:10px;">
          <div style="width:100px;height:100px;border-radius:12px;overflow:hidden;background:#181824;border:2px solid #cbd5e1;box-shadow:0 4px 12px rgba(0,0,0,0.08);position:relative;transition:transform 0.2s;cursor:zoom-in;"
               onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"
               onclick="${curHw ? `openHardwareInspector('${curHw.name.replace(/'/g, "\\'")}')` : ''}" title="Clique para ampliar detalhes das ferragens">
            ${curHw && curHw.image ? `
              <img src="${curHw.image}?v=16" alt="${curHw.name}" style="width:100%;height:100%;object-fit:cover;" />
            ` : `
              <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;">🔩</div>
            `}
          </div>
          <div style="text-align:center;width:100%;">
            <span style="font-size:9px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;display:block;">Hardware</span>
            <span style="font-size:11px;font-weight:700;color:#0f172a;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;" onclick="${curHw ? `openHardwareInspector('${curHw.name.replace(/'/g, "\\'")}')` : ''}" title="${curHw ? curHw.name : 'Nenhum'}">${curHw ? curHw.name.split('(')[0].trim() : 'Padrão'}</span>
          </div>
          <button onclick="wardrobeRandomizeHardware()" title="Sortear outro hardware" style="background:rgba(0,0,0,0.04);border:none;border-radius:12px;padding:2px 8px;font-size:10px;cursor:pointer;color:#475569;" onmouseover="this.style.background='rgba(0,0,0,0.1)'" onmouseout="this.style.background='rgba(0,0,0,0.04)'">🎲 Trocar</button>
        </div>

      </div>

    </div>
  `;

  displayEl.innerHTML = collageHtml;

  // Gerar a legenda descritiva editorial (exatamente como nas referências do TikTok/Pinterest)
  if (captionEl) {
    const descPieces = [];
    if (headItem) descPieces.push(headItem.name.toLowerCase());
    if (eyeItem) descPieces.push(eyeItem.name.toLowerCase());
    if (outerItem) descPieces.push(outerItem.name.toLowerCase());
    if (midItem) descPieces.push(midItem.name.toLowerCase());
    if (baseItem) descPieces.push(baseItem.name.toLowerCase());
    if (gloveItem) descPieces.push(gloveItem.name.toLowerCase());
    if (bottomItem) descPieces.push(bottomItem.name.toLowerCase());
    if (accItem) descPieces.push(accItem.name.toLowerCase());
    if (bagItem) descPieces.push(bagItem.name.toLowerCase());
    if (footItem) descPieces.push(footItem.name.toLowerCase());

    const materialDesc = CURRENT_WARDROBE.material ? ` em ${CURRENT_WARDROBE.material.toLowerCase()}` : '';
    captionEl.innerHTML = `
      <div style="font-family:'Courier New', Courier, monospace;font-size:12px;color:#222;background:#fafafa;padding:12px 16px;border-radius:6px;border-left:3px solid #111;line-height:1.5;">
        <span style="font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#000;display:block;margin-bottom:4px;">Outfit Specification</span>
        I wear ${descPieces.length ? descPieces.join(', ') : 'minimal core pieces'}${materialDesc}.
      </div>
    `;
  }
}

// Helper para obter objeto de peça selecionada
function getItemFromLayer(layerKey) {
  if (!CURRENT_WARDROBE.layers[layerKey]) return null;
  const layer = WARDROBE_DATABASE.layers[layerKey];
  if (!layer) return null;
  return layer.items.find(i => i.name === CURRENT_WARDROBE.layers[layerKey]) || null;
}

// Helper para renderizar cada recorte flutuante da colagem (sem caixas pesadas, puro recorte)
function renderCollagePiece(itemObj, categoryLabel, maxH, maxW, rotation = '0deg') {
  if (!itemObj) return '';

  const hasImg = !!itemObj.image;
  const layerKey = getLayerKeyByItem(itemObj.name);
  const safeItemName = itemObj.name.replace(/'/g, "\\'");

  return `
    <div class="collage-floating-piece" style="position:relative;display:flex;flex-direction:column;align-items:center;transform:rotate(${rotation});transition:transform 0.25s ease, filter 0.25s ease;"
         onmouseover="this.style.transform='scale(1.05) rotate(0deg)';this.style.zIndex='10';"
         onmouseout="this.style.transform='rotate(${rotation})';this.style.zIndex='1';">
      
      ${hasImg ? `
        <div style="max-height:${maxH};max-width:${maxW};display:flex;align-items:center;justify-content:center;position:relative;cursor:zoom-in;"
             onclick="openWardrobeInspector('${safeItemName}')" title="Clique para ampliar e ver detalhes técnicos">
          <img src="${itemObj.image}?v=16" alt="${itemObj.name}" 
               style="max-height:${maxH};max-width:${maxW};width:auto;height:auto;object-fit:contain;mix-blend-mode:multiply;filter:contrast(1.05) brightness(1.02);display:block;user-select:none;transition:filter 0.2s;" 
               onmouseover="this.style.filter='contrast(1.1) brightness(1.04) drop-shadow(0 4px 12px rgba(0,0,0,0.15))'"
               onmouseout="this.style.filter='contrast(1.05) brightness(1.02)'" />
        </div>
      ` : `
        <div style="height:${maxH};width:${maxW};display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f5f5f7;border-radius:12px;border:1px dashed #ccc;padding:12px;text-align:center;cursor:pointer;"
             onclick="openWardrobeInspector('${safeItemName}')" title="Ver detalhes">
          <span style="font-size:10px;font-weight:800;color:#888;text-transform:uppercase;letter-spacing:1px;">${categoryLabel}</span>
          <span style="font-size:12px;font-weight:700;color:#222;margin-top:4px;">${itemObj.name}</span>
        </div>
      `}

      <!-- Botão sutil e etiqueta flutuante no hover -->
      <div style="margin-top:6px;display:flex;align-items:center;gap:6px;opacity:0.8;transition:opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.8'">
        <span style="font-size:11px;font-weight:600;color:#333;letter-spacing:0.2px;cursor:pointer;" onclick="openWardrobeInspector('${safeItemName}')" title="Inspecionar">${itemObj.name}</span>
        <button onclick="wardrobeRandomizeLayer('${layerKey}')" title="Trocar esta peça" style="background:rgba(0,0,0,0.05);border:none;border-radius:50%;width:18px;height:18px;cursor:pointer;font-size:10px;display:flex;align-items:center;justify-content:center;color:#444;" onmouseover="this.style.background='rgba(0,0,0,0.15)'" onmouseout="this.style.background='rgba(0,0,0,0.05)'">🎲</button>
      </div>
    </div>
  `;
}

// Modal / Visualizador Ampliado com Detalhes Técnicos da Peça
function openWardrobeInspector(itemName) {
  let foundItem = null;
  let foundLayer = null;

  for (const layerKey of Object.keys(WARDROBE_DATABASE.layers)) {
    const layer = WARDROBE_DATABASE.layers[layerKey];
    const match = layer.items.find(i => i.name === itemName);
    if (match) {
      foundItem = match;
      foundLayer = layer;
      break;
    }
  }

  if (!foundItem) return;

  const titleEl = document.getElementById('wardrobe-inspector-title');
  const iconEl = document.getElementById('wardrobe-inspector-icon');
  const bodyEl = document.getElementById('wardrobe-inspector-body');

  if (titleEl) titleEl.textContent = foundItem.name;
  if (iconEl && foundLayer) iconEl.textContent = foundLayer.icon;

  if (bodyEl) {
    bodyEl.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start;">
        
        <!-- Coluna da Imagem em Alta Resolução -->
        <div style="background:#ffffff;border-radius:12px;padding:20px;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;min-height:360px;box-shadow:inset 0 0 20px rgba(0,0,0,0.02);">
          ${foundItem.image ? `
            <img src="${foundItem.image}?v=16" alt="${foundItem.name}" 
                 style="max-width:100%;max-height:340px;object-fit:contain;mix-blend-mode:multiply;filter:contrast(1.05);" />
          ` : `
            <div style="text-align:center;color:#888;">
              <span style="font-size:48px;display:block;opacity:0.5;">👗</span>
              <p style="margin-top:8px;font-size:13px;font-weight:600;">Sem foto de estúdio cadastrada</p>
            </div>
          `}
        </div>

        <!-- Coluna de Especificações de Alfaiataria e Design -->
        <div style="display:flex;flex-direction:column;gap:14px;">
          
          <div>
            <span style="font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--accent-teal);">Camada Anatômica</span>
            <h4 style="margin:2px 0 0 0;font-size:16px;color:var(--text-primary);font-weight:700;">${foundLayer.label}</h4>
          </div>

          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-teal);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">📐 Corte & Silhueta:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${foundItem.cut}</p>
          </div>

          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-pink);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">✨ Detalhes de Construção & Acabamentos:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${foundItem.details}</p>
          </div>

          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-violet);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🧶 Materiais Sugeridos:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
              ${(foundItem.recommendedMaterials || []).map(mat => `
                <span style="font-size:11px;background:rgba(160,120,255,0.12);color:var(--accent-violet);padding:2px 8px;border-radius:12px;font-weight:600;">${mat}</span>
              `).join('')}
            </div>
          </div>

          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-gold);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🔩 Ferragens & Hardware Compatíveis:</strong>
            <p style="margin:0;font-size:12px;color:var(--text-secondary);line-height:1.4;">${(foundItem.hardware || []).join(', ') || 'Nenhuma ferragem especial'}</p>
          </div>

          <div style="padding-top:4px;">
            <strong style="color:var(--text-muted);font-size:11px;display:block;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;">Estilos que utilizam esta peça:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${(foundItem.styles || []).map(st => `
                <span style="font-size:10.5px;background:rgba(255,255,255,0.06);color:var(--text-secondary);padding:2px 8px;border-radius:4px;border:1px solid rgba(255,255,255,0.06);">${st}</span>
              `).join('')}
            </div>
          </div>

        </div>

      </div>
    `;
  }

  openModal('modal-wardrobe-inspector');
}

// Modal / Visualizador Ampliado de Tecidos
function openMaterialInspector(matName) {
  const mat = WARDROBE_DATABASE.materials.find(m => m.name === matName);
  if (!mat) return;

  const titleEl = document.getElementById('wardrobe-inspector-title');
  const iconEl = document.getElementById('wardrobe-inspector-icon');
  const bodyEl = document.getElementById('wardrobe-inspector-body');

  if (titleEl) titleEl.textContent = `Amostra de Tecido: ${mat.name}`;
  if (iconEl) iconEl.textContent = '🧶';

  if (bodyEl) {
    bodyEl.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start;">
        <div style="background:#14141c;border-radius:12px;overflow:hidden;border:1px solid #333;display:flex;align-items:center;justify-content:center;min-height:320px;">
          ${mat.image ? `
            <img src="${mat.image}?v=16" alt="${mat.name}" style="width:100%;height:100%;max-height:340px;object-fit:cover;" />
          ` : `
            <div style="text-align:center;color:#888;">
              <span style="font-size:48px;display:block;">🧶</span>
              <p style="margin-top:8px;font-size:13px;">Sem macro-fotografia cadastrada</p>
            </div>
          `}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <span style="font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--accent-violet);">Categoria do Material</span>
            <h4 style="margin:2px 0 0 0;font-size:16px;color:var(--text-primary);font-weight:700;">${mat.category}</h4>
          </div>
          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-violet);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🌊 Comportamento Mecânico & Caimento:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${mat.behavior}</p>
          </div>
          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-teal);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">💡 Resposta à Luz & Reflexo:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${mat.lightResponse}</p>
          </div>
          <div style="padding-top:4px;">
            <strong style="color:var(--text-muted);font-size:11px;display:block;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;">Estilos Afins:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${(mat.compatibleStyles || []).map(st => `
                <span style="font-size:10.5px;background:rgba(255,255,255,0.06);color:var(--text-secondary);padding:2px 8px;border-radius:4px;">${st}</span>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  openModal('modal-wardrobe-inspector');
}

// Modal / Visualizador Ampliado de Hardware
function openHardwareInspector(hwName) {
  const hw = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === hwName);
  if (!hw) return;

  const titleEl = document.getElementById('wardrobe-inspector-title');
  const iconEl = document.getElementById('wardrobe-inspector-icon');
  const bodyEl = document.getElementById('wardrobe-inspector-body');

  if (titleEl) titleEl.textContent = `Perfil de Hardware: ${hw.name}`;
  if (iconEl) iconEl.textContent = '🔩';

  if (bodyEl) {
    bodyEl.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start;">
        <div style="background:#14141c;border-radius:12px;overflow:hidden;border:1px solid #333;display:flex;align-items:center;justify-content:center;min-height:320px;">
          ${hw.image ? `
            <img src="${hw.image}?v=16" alt="${hw.name}" style="width:100%;height:100%;max-height:340px;object-fit:cover;" />
          ` : `
            <div style="text-align:center;color:#888;">
              <span style="font-size:48px;display:block;">🔩</span>
              <p style="margin-top:8px;font-size:13px;">Sem macro-fotografia cadastrada</p>
            </div>
          `}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <span style="font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--accent-gold);">Perfil Mecânico</span>
            <h4 style="margin:2px 0 0 0;font-size:16px;color:var(--text-primary);font-weight:700;">${hw.name}</h4>
          </div>
          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-gold);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🔒 Fechamentos & Zíperes:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${hw.closures}</p>
          </div>
          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-teal);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🔗 Conexões & Ajustes:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${hw.connectors}</p>
          </div>
          <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-pink);padding:10px 14px;border-radius:6px;">
            <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">✨ Acabamento de Superfície:</strong>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${hw.finish}</p>
          </div>
          ${hw.reinforcements ? `
            <div style="background:var(--bg-elevated);border-left:3px solid var(--accent-orange, #ff9f43);padding:10px 14px;border-radius:6px;">
              <strong style="color:var(--text-primary);font-size:12px;display:block;margin-bottom:2px;">🛡️ Reforços & Aplicações:</strong>
              <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${hw.reinforcements}</p>
            </div>
          ` : ''}
          <div style="padding-top:4px;">
            <strong style="color:var(--text-muted);font-size:11px;display:block;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;">Estilos Afins:</strong>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${(hw.compatibleStyles || []).map(st => `
                <span style="font-size:10.5px;background:rgba(255,255,255,0.06);color:var(--text-secondary);padding:2px 8px;border-radius:4px;border:1px solid rgba(255,255,255,0.06);">${st}</span>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  openModal('modal-wardrobe-inspector');
}

function getLayerKeyByItem(itemName) {
  for (const lKey of Object.keys(WARDROBE_DATABASE.layers)) {
    if (WARDROBE_DATABASE.layers[lKey].items.some(i => i.name === itemName)) {
      return lKey;
    }
  }
  return '';
}

// ── Renderização das Amostras Laterais de Tecido & Hardware ──
function renderSwatchesDisplay() {
  const swatchesEl = document.getElementById('wardrobe-swatches-display');
  if (!swatchesEl || typeof WARDROBE_DATABASE === 'undefined') return;

  const curMat = WARDROBE_DATABASE.materials.find(m => m.name === CURRENT_WARDROBE.material);
  const curHw = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === CURRENT_WARDROBE.hardware);

  let html = '';

  // 1. Amostra de Tecido Principal
  html += `
    <div style="background:var(--bg-elevated);border:1px solid ${curMat ? 'var(--accent-violet)' : 'rgba(255,255,255,0.06)'};border-radius:var(--radius-sm);overflow:hidden;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:rgba(0,0,0,0.25);">
        <span style="font-size:11px;font-weight:700;color:var(--accent-violet);">🧶 Tecido: ${curMat ? curMat.name.split('(')[0].trim() : 'Não selecionado'}</span>
        <button class="tool-rand-btn" onclick="wardrobeRandomizeMaterial()" title="Sortear tecido" style="width:20px;height:20px;font-size:9px;">🎲</button>
      </div>
      ${curMat && curMat.image ? `
        <div style="width:100%;height:130px;background:#14141c;overflow:hidden;position:relative;">
          <img src="${curMat.image}?v=9" alt="${curMat.name}" style="width:100%;height:100%;object-fit:cover;object-position:center;transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'" />
          <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(15,15,25,0.85);padding:4px 8px;font-size:10px;color:var(--text-secondary);">
            ${curMat.lightResponse}
          </div>
        </div>
      ` : curMat ? `
        <div style="padding:10px;font-size:11px;color:var(--text-secondary);">${curMat.behavior}</div>
      ` : `
        <div style="padding:10px;font-size:10.5px;color:var(--text-muted);font-style:italic;text-align:center;">Selecione um tecido para ver a amostra</div>
      `}
    </div>
  `;

  // 2. Amostra de Ferragens & Hardware
  html += `
    <div style="background:var(--bg-elevated);border:1px solid ${curHw ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)'};border-radius:var(--radius-sm);overflow:hidden;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:rgba(0,0,0,0.25);">
        <span style="font-size:11px;font-weight:700;color:var(--accent-gold);">🔩 Hardware: ${curHw ? curHw.name.split('(')[0].trim() : 'Não selecionado'}</span>
        <button class="tool-rand-btn" onclick="wardrobeRandomizeHardware()" title="Sortear ferragem" style="width:20px;height:20px;font-size:9px;">🎲</button>
      </div>
      ${curHw && curHw.image ? `
        <div style="width:100%;height:130px;background:#14141c;overflow:hidden;position:relative;">
          <img src="${curHw.image}?v=9" alt="${curHw.name}" style="width:100%;height:100%;object-fit:cover;object-position:center;transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'" />
          <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(15,15,25,0.85);padding:4px 8px;font-size:10px;color:var(--text-secondary);">
            Acabamento: ${curHw.finish}
          </div>
        </div>
      ` : curHw ? `
        <div style="padding:10px;font-size:11px;color:var(--text-secondary);">${curHw.closures}</div>
      ` : `
        <div style="padding:10px;font-size:10.5px;color:var(--text-muted);font-style:italic;text-align:center;">Selecione o perfil mecânico de hardware</div>
      `}
    </div>
  `;

  swatchesEl.innerHTML = html;
}

function wardrobeSelectLayerItem(layerKey, itemName) {
  CURRENT_WARDROBE.layers[layerKey] = itemName || null;
  renderWardrobe();
}

function wardrobeClearLayer(layerKey) {
  CURRENT_WARDROBE.layers[layerKey] = null;
  renderWardrobe();
}

function wardrobeSelectMaterial(matName) {
  CURRENT_WARDROBE.material = matName || null;
  renderWardrobe();
}

function wardrobeSelectHardware(hwName) {
  CURRENT_WARDROBE.hardware = hwName || null;
  renderWardrobe();
}

function wardrobeSelectCondition(condId) {
  CURRENT_WARDROBE.condition = condId;
  renderWardrobe();
}

function wardrobeRandomizeLayer(layerKey) {
  if (!WARDROBE_DATABASE.layers[layerKey]) return;
  const items = WARDROBE_DATABASE.layers[layerKey].items;
  CURRENT_WARDROBE.layers[layerKey] = items[Math.floor(Math.random() * items.length)].name;
  renderWardrobe();
  showToast(`Camada sorteada!`, 'success');
}

function wardrobeRandomizeMaterial() {
  const mats = WARDROBE_DATABASE.materials;
  CURRENT_WARDROBE.material = mats[Math.floor(Math.random() * mats.length)].name;
  renderWardrobe();
}

function wardrobeRandomizeHardware() {
  const hws = WARDROBE_DATABASE.hardwareProfiles;
  CURRENT_WARDROBE.hardware = hws[Math.floor(Math.random() * hws.length)].name;
  renderWardrobe();
}

// ─── 4 MODOS DE SORTEIO / GERAÇÃO DE LOOK ─────────────────────────

// 1. Sorteia apenas a Macro-Categoria de Moda
function wardrobeRandomizeCategory() {
  if (typeof FURRY_CLOTHING_DATABASE === 'undefined') return;
  const categories = Object.keys(FURRY_CLOTHING_DATABASE).filter(c => c !== 'Natural / Pelagem');
  const randomCat = categories[Math.floor(Math.random() * categories.length)];
  
  const catSelect = document.getElementById('wardrobe-cat-select');
  if (catSelect) {
    catSelect.value = randomCat;
    wardrobeOnCategoryChange(randomCat);
  }
  showToast(`Categoria sorteada: "${randomCat}"`, 'info');
}

// 2. Sorteia um Sub-Estilo dentro da categoria atual (ou escolhe uma categoria aleatória se vazia)
function wardrobeRandomizeSubstyle() {
  if (typeof FURRY_CLOTHING_DATABASE === 'undefined') return;
  const catSelect = document.getElementById('wardrobe-cat-select');
  const subSelect = document.getElementById('wardrobe-substyle-select');

  let currentCat = catSelect ? catSelect.value : '';
  if (!currentCat || !FURRY_CLOTHING_DATABASE[currentCat]) {
    const categories = Object.keys(FURRY_CLOTHING_DATABASE).filter(c => c !== 'Natural / Pelagem');
    currentCat = categories[Math.floor(Math.random() * categories.length)];
    if (catSelect) catSelect.value = currentCat;
    wardrobeOnCategoryChange(currentCat);
  }

  const substyles = FURRY_CLOTHING_DATABASE[currentCat] || [];
  if (!substyles.length) return;

  const randomSub = substyles[Math.floor(Math.random() * substyles.length)];
  if (subSelect) subSelect.value = randomSub;
  
  wardrobeApplySubstyle(randomSub);
}

// 3. Gera um Look Temático estritamente alinhado aos padrões da Categoria e Sub-Estilo selecionados
function wardrobeGenerateThemedLook() {
  const catSelect = document.getElementById('wardrobe-cat-select');
  const subSelect = document.getElementById('wardrobe-substyle-select');

  let selectedSub = subSelect ? subSelect.value : '';
  let selectedCat = catSelect ? catSelect.value : '';

  // Se nada estiver selecionado, sorteia um sub-estilo válido
  if (!selectedSub) {
    wardrobeRandomizeSubstyle();
    return;
  }

  wardrobeApplySubstyle(selectedSub);
  showToast(`✨ Look gerado dentro do estilo: ${selectedSub.split('(')[0].trim()}`, 'success');
}

// 4. Gera um Look Totalmente Livre / Caótico usando qualquer peça do acervo sem filtro
function wardrobeGenerateWildLook() {
  Object.keys(WARDROBE_DATABASE.layers).forEach(k => {
    const items = WARDROBE_DATABASE.layers[k].items;
    CURRENT_WARDROBE.layers[k] = items[Math.floor(Math.random() * items.length)].name;
  });

  wardrobeRandomizeMaterial();
  wardrobeRandomizeHardware();

  const conds = WARDROBE_DATABASE.conditions;
  CURRENT_WARDROBE.condition = conds[Math.floor(Math.random() * conds.length)].id;
  CURRENT_WARDROBE.styleName = 'Look Totalmente Livre / Experimental';

  const catSelect = document.getElementById('wardrobe-cat-select');
  const subSelect = document.getElementById('wardrobe-substyle-select');
  if (catSelect) catSelect.value = '';
  if (subSelect) subSelect.innerHTML = `<option value="">(Look Experimental Livre)</option>`;

  renderWardrobe();
  showToast('🌀 Look totalmente livre gerado!', 'info');
}

// Mantido para compatibilidade
function wardrobeRandomizeAll() {
  wardrobeGenerateThemedLook();
}

function populateWardrobeCategories() {
  const catSelect = document.getElementById('wardrobe-cat-select');
  const subSelect = document.getElementById('wardrobe-substyle-select');
  if (!catSelect || typeof FURRY_CLOTHING_DATABASE === 'undefined') return;

  const currentCatVal = catSelect.value;
  const categories = Object.keys(FURRY_CLOTHING_DATABASE).filter(c => c !== 'Natural / Pelagem');

  catSelect.innerHTML = `<option value="">Escolha uma Categoria...</option>` +
    categories.map(c => `<option value="${c}" ${c === currentCatVal ? 'selected' : ''}>${c}</option>`).join('');

  if (currentCatVal && FURRY_CLOTHING_DATABASE[currentCatVal]) {
    const substyles = FURRY_CLOTHING_DATABASE[currentCatVal];
    const currentSubVal = subSelect ? subSelect.value : '';
    subSelect.innerHTML = `<option value="">Escolha um Sub-Estilo...</option>` +
      substyles.map(s => `<option value="${s}" ${s === currentSubVal ? 'selected' : ''}>${s}</option>`).join('');
  } else if (subSelect) {
    subSelect.innerHTML = `<option value="">(Selecione a categoria primeiro)</option>`;
  }
}

function wardrobeOnCategoryChange(catName) {
  const subSelect = document.getElementById('wardrobe-substyle-select');
  if (!subSelect) return;

  if (!catName || !FURRY_CLOTHING_DATABASE[catName]) {
    subSelect.innerHTML = `<option value="">(Selecione a categoria primeiro)</option>`;
    return;
  }

  const substyles = FURRY_CLOTHING_DATABASE[catName];
  subSelect.innerHTML = `<option value="">Escolha o Sub-Estilo (${substyles.length} disponíveis)...</option>` +
    substyles.map(s => `<option value="${s}">${s}</option>`).join('');
}

// Aplica estritamente um Sub-Estilo selecionado às camadas de roupas, tecidos e ferragens
function wardrobeApplySubstyle(fullSubstyleName) {
  if (!fullSubstyleName) return;

  const baseKeyword = fullSubstyleName.split('(')[0].trim().toLowerCase();
  CURRENT_WARDROBE.styleName = fullSubstyleName;

  const catSelect = document.getElementById('wardrobe-cat-select');
  const selectedCat = catSelect ? catSelect.value : '';

  // 1. Seleciona estritamente peças que pertencem ao Sub-Estilo ou Macro-Categoria
  Object.keys(WARDROBE_DATABASE.layers).forEach(layerKey => {
    const layer = WARDROBE_DATABASE.layers[layerKey];
    
    // Nível 1: Match direto pelo nome do Sub-estilo (ex: "Techwear", "Punk", "Y2K", "Dark Academia")
    let directMatches = layer.items.filter(item => 
      item.styles && item.styles.some(s => {
        const sLow = s.toLowerCase();
        return sLow.includes(baseKeyword) || baseKeyword.includes(sLow);
      })
    );

    // Nível 2: Se não houver match direto para esta camada específica, buscar por afinidade da Macro-Categoria
    let categoryMatches = [];
    if (!directMatches.length && selectedCat) {
      categoryMatches = layer.items.filter(item => {
        if (!item.styles) return false;
        return item.styles.some(s => {
          const sLow = s.toLowerCase();
          if (selectedCat.includes('Urbana') || selectedCat.includes('Streetwear')) {
            return ['streetwear', 'skater', 'y2k', 'techwear', 'gorpcore', 'normcore', 'street goth', 'indie sleaze', 'hypebeast'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Elegante') || selectedCat.includes('Sofisticada')) {
            return ['old money', 'dark academia', 'corporate chic', 'office siren', 'quiet luxury', 'preppy', 'light academia'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Romântica') || selectedCat.includes('Fofa')) {
            return ['coquette', 'gothic lolita', 'princesscore', 'balletcore', 'soft girl', 'feminino delicado'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Gótica') || selectedCat.includes('Punk')) {
            return ['punk', 'gothic', 'romantic goth', 'grunge', 'bikercore', 'cyber goth', 'mall goth', 'deathrock', 'street goth'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Natural') || selectedCat.includes('Campestre')) {
            return ['cottagecore', 'boho chic', 'cabincore', 'granola', 'mori kei', 'natural'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Futurista') || selectedCat.includes('Tecnológica')) {
            return ['cyberpunk', 'techwear', 'steampunk', 'y3k', 'sci-fi', 'ravewear', 'futurista'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Retrô') || selectedCat.includes('Vintage')) {
            return ['vintage', 'rockabilly', '70s hippie', 'mod 60s', 'victorian-inspired', 'americana', 'retro'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Esportiva') || selectedCat.includes('Atividades')) {
            return ['gorpcore', 'tenniscore', 'workwear', 'military', 'militarycore', 'bikercore', 'gymcore', 'climbercore', 'athleisure', 'sportswear', 'pilates princess'].some(k => sLow.includes(k));
          } else if (selectedCat.includes('Japonesa') || selectedCat.includes('Asiática')) {
            return ['kogal', 'jirai kei', 'acubi style', 'harajuku', 'ouji', 'gothic lolita', 'j-fashion'].some(k => sLow.includes(k));
          }
          return false;
        });
      });
    }

    // Regra Rígida de Alinhamento: apenas itens qualificados. NUNCA pegar itens de outros estilos aleatoriamente!
    const eligibleItems = directMatches.length ? directMatches : categoryMatches;
    if (eligibleItems.length) {
      CURRENT_WARDROBE.layers[layerKey] = eligibleItems[Math.floor(Math.random() * eligibleItems.length)].name;
    } else {
      // Se não houver peça desta camada no estilo selecionado, a camada fica desmarcada/vazia
      CURRENT_WARDROBE.layers[layerKey] = null;
    }
  });

  // 2. Seleciona estritamente o Tecido compatível com o Sub-estilo
  let directMats = WARDROBE_DATABASE.materials.filter(m => 
    m.compatibleStyles && m.compatibleStyles.some(s => {
      const sLow = s.toLowerCase();
      return sLow.includes(baseKeyword) || baseKeyword.includes(sLow) || (selectedCat && sLow.includes(selectedCat.toLowerCase()));
    })
  );
  if (directMats.length) {
    CURRENT_WARDROBE.material = directMats[Math.floor(Math.random() * directMats.length)].name;
  } else {
    wardrobeRandomizeMaterial();
  }

  // 3. Seleciona estritamente o Perfil de Ferragens compatível
  let directHw = WARDROBE_DATABASE.hardwareProfiles.filter(h => 
    h.compatibleStyles && h.compatibleStyles.some(s => {
      const sLow = s.toLowerCase();
      return sLow.includes(baseKeyword) || baseKeyword.includes(sLow) || (selectedCat && sLow.includes(selectedCat.toLowerCase()));
    })
  );
  if (directHw.length) {
    CURRENT_WARDROBE.hardware = directHw[Math.floor(Math.random() * directHw.length)].name;
  } else {
    wardrobeRandomizeHardware();
  }

  // 4. Define condição mecânica/pátina de uso condizente com a subcultura
  const lowSub = fullSubstyleName.toLowerCase();
  if (lowSub.includes('punk') || lowSub.includes('grunge') || lowSub.includes('post-apocalyptic') || lowSub.includes('workwear') || lowSub.includes('scumbro')) {
    CURRENT_WARDROBE.condition = 'battle_distressed';
  } else if (lowSub.includes('old money') || lowSub.includes('clean girl') || lowSub.includes('quiet luxury') || lowSub.includes('corporate') || lowSub.includes('office siren') || lowSub.includes('princesscore')) {
    CURRENT_WARDROBE.condition = 'factory_new';
  } else if (lowSub.includes('vintage') || lowSub.includes('retro') || lowSub.includes('dark academia') || lowSub.includes('goblincore') || lowSub.includes('steampunk')) {
    CURRENT_WARDROBE.condition = 'vintage_patina';
  } else {
    CURRENT_WARDROBE.condition = 'broken_in';
  }

  renderWardrobe();
}


function wardrobeClearOutfit() {
  Object.keys(CURRENT_WARDROBE.layers).forEach(k => CURRENT_WARDROBE.layers[k] = null);
  CURRENT_WARDROBE.material = null;
  CURRENT_WARDROBE.hardware = null;
  CURRENT_WARDROBE.styleName = 'Personalizado';
  renderWardrobe();
  showToast('Figurino limpo.', 'info');
}

function wardrobeCopyTechSpec() {
  const parts = [];
  parts.push(`✦ FICHA TÉCNICA DE FIGURINO (OC FORGE) ✦`);
  parts.push(`Estilo / Arquétipo: ${CURRENT_WARDROBE.styleName || 'Personalizado'}\n`);
  
  parts.push(`[ CAMADAS & MODELAGENS ]`);
  Object.keys(CURRENT_WARDROBE.layers).forEach(k => {
    const val = CURRENT_WARDROBE.layers[k];
    if (val && WARDROBE_DATABASE.layers[k]) {
      const l = WARDROBE_DATABASE.layers[k];
      const itemObj = l.items.find(i => i.name === val);
      parts.push(`• ${l.label}: ${val}`);
      if (itemObj) {
        parts.push(`  - Corte: ${itemObj.cut}`);
        parts.push(`  - Detalhes: ${itemObj.details}`);
      }
    }
  });

  if (CURRENT_WARDROBE.material) {
    parts.push(`\n[ MATERIAIS & TECIDOS ]`);
    parts.push(`• Tecido Base: ${CURRENT_WARDROBE.material}`);
    const matObj = WARDROBE_DATABASE.materials.find(m => m.name === CURRENT_WARDROBE.material);
    if (matObj) parts.push(`  - Resposta à Luz: ${matObj.lightResponse}`);
  }

  if (CURRENT_WARDROBE.hardware) {
    parts.push(`\n[ FERRAGENS & HARDWARE ]`);
    parts.push(`• Perfil: ${CURRENT_WARDROBE.hardware}`);
    const hwObj = WARDROBE_DATABASE.hardwareProfiles.find(h => h.name === CURRENT_WARDROBE.hardware);
    if (hwObj) parts.push(`  - Acabamento: ${hwObj.finish}`);
  }

  const condObj = WARDROBE_DATABASE.conditions.find(c => c.id === CURRENT_WARDROBE.condition);
  if (condObj) {
    parts.push(`\n[ CONSERVAÇÃO & PÁTINA ]`);
    parts.push(`• Estado: ${condObj.label} — ${condObj.desc}`);
  }

  const text = parts.join('\n');
  navigator.clipboard.writeText(text).then(() => {
    showToast('📋 Ficha técnica copiada para a área de transferência!', 'success');
  }).catch(() => {
    showToast('Não foi possível copiar o texto.', 'error');
  });
}

function wardrobeApplyToOC() {
  if (!CURRENT_OC) return;
  const outfitParts = [];
  Object.keys(CURRENT_WARDROBE.layers).forEach(k => {
    if (CURRENT_WARDROBE.layers[k]) outfitParts.push(CURRENT_WARDROBE.layers[k]);
  });

  if (!outfitParts.length) {
    showToast('Selecione ao menos uma peça antes de aplicar.', 'error');
    return;
  }

  const desc = outfitParts.join(' + ') + (CURRENT_WARDROBE.material ? ` (${CURRENT_WARDROBE.material})` : '');
  CURRENT_OC['clothing-style'] = CURRENT_WARDROBE.styleName !== 'Personalizado' ? CURRENT_WARDROBE.styleName : outfitParts[0];
  CURRENT_OC['clothing-details'] = desc;
  
  saveCurrentOCToStorage();
  updateOCPreview();
  showToast('✦ Figurino aplicado ao perfil do OC!', 'success');
}

// ─── Boot ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  try {
    init();
  } catch (e) {
    document.body.innerHTML += '<div style="position:fixed;top:0;left:0;width:100%;background:#b71c1c;color:white;z-index:99999;padding:20px;font-family:monospace;box-sizing:border-box;"><h3>Erro na Roleta:</h3><p>' + e.message + '</p><pre style="white-space:pre-wrap">' + e.stack + '</pre></div>';
    console.error(e);
  }
});
