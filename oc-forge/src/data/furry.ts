/**
 * OC Forge — Dados e Motor de Herança do Criador de Fursona / Antro
 *
 * Taxonomia carregada de JSONs modulares por classe em `src/data/taxonomy/`,
 * com suporte a árvore de profundidade variável, herança de traços,
 * raridade ponderada, filtro por bioma e modo híbrido.
 */

import type { BiomeTag, InheritableTraits } from '../types/taxonomy';

// ════════════════════════════════════════════════════════════════════════════════════
// TIPOS
// ════════════════════════════════════════════════════════════════════════════════════

export interface FurryTraitCategory {
  id: string;
  name: string;
  icon: string;
  group: string; // corpo, rosto, chifres, pele, roupas, etc.
  optional: boolean;
  options: FurryTraitOption[];
}

export interface FurryAthleteRef {
  name: string;
  sex: 'F' | 'M';
  sport: string;
  stats: string;
  image: string;
}

export interface FurryTraitOption {
  id: string;
  text: string;
  color: string;
  isNew?: boolean;
  description?: string;
  athletes?: FurryAthleteRef[];
}

export interface FurryStyle {
  id: string;
  name: string;
  color: string;
}

export interface FurryPalette {
  id: string;
  name: string;
  colors: string[];
}

// ═════════════════════════════════════════════════════════════════════════════════════
// TRAÇOS FÍSICOS (DEFAULT_FURRY_TRAITS)
// ═════════════════════════════════════════════════════════════════════════════════════

export const DEFAULT_FURRY_TRAITS: FurryTraitCategory[] = [
  // ── Corpo & Porte ──
  {
    id: 'morphology',
    name: 'Morfologia',
    icon: '🧍',
    group: 'corpo',
    optional: false,
    options: [
      {
        id: 'skinny',
        text: 'Skinny',
        color: '#4fc3f7',
        description: 'Magros, leves e com pouca massa muscular visível.',
        athletes: [
          { name: 'Tegla Loroupe', sex: 'F', sport: 'Corrida de longa distância', stats: '4\'11" / 82 lbs', image: 'assets/morphology/f15_tegla_loroupe.png' },
          { name: 'Olga Karmansky', sex: 'F', sport: 'Ginástica rítmica', stats: '5\'1" / 85 lbs', image: 'assets/morphology/f04_olga_karmansky.png' },
          { name: 'Svetlana Khorkina', sex: 'F', sport: 'Ginástica', stats: '5\'5" / 105 lbs', image: 'assets/morphology/f19_svetlana_khorkina.png' },
          { name: 'Jessica Howard', sex: 'F', sport: 'Ginástica rítmica', stats: '5\'7" / 100 lbs', image: 'assets/morphology/f28_jessica_howard.png' },
          { name: 'Ron Warren Jr.', sex: 'M', sport: 'Corrida de cavalos', stats: '5\'4" / 115 lbs', image: 'assets/morphology/m05_ron_warren_jr.png' },
          { name: 'Joseph Chebet', sex: 'M', sport: 'Maratona', stats: '5\'4.5" / 114 lbs', image: 'assets/morphology/m12_joseph_chebet.png' },
          { name: 'Bob Kennedy', sex: 'M', sport: 'Corrida de longa distância', stats: '6\'0" / 146 lbs', image: 'assets/morphology/m10_bob_kennedy.png' },
        ],
      },
      {
        id: 'compacto',
        text: 'Compacto',
        color: '#aed581',
        isNew: true,
        description: 'Baixa estatura e corpo muito denso, com músculo definido apesar do tamanho.',
        athletes: [
          { name: 'Tabitha Yim', sex: 'F', sport: 'Ginástica', stats: '4\'8" / 85 lbs', image: 'assets/morphology/f25_tabitha_yim.png' },
          { name: 'Shannon Miller', sex: 'F', sport: 'Ginástica', stats: '5\'0" / 97 lbs', image: 'assets/morphology/f06_shannon_miller.png' },
          { name: 'Tara Nott', sex: 'F', sport: 'Levantamento de peso', stats: '5\'1" / 105 lbs', image: 'assets/morphology/f14_tara_nott.png' },
          { name: 'Jennifer Parilla', sex: 'F', sport: 'Trampolim', stats: '5\'1" / 120 lbs', image: 'assets/morphology/f21_jennifer_parilla.png' },
          { name: 'Tobey Gifford', sex: 'F', sport: 'Ginástica aeróbica', stats: '5\'3" / 118 lbs', image: 'assets/morphology/f24_tobey_gifford.png' },
          { name: 'Brian Viloria', sex: 'M', sport: 'Boxe', stats: '5\'2" / 106 lbs', image: 'assets/morphology/m22_brian_viloria.png' },
          { name: 'Blaine Wilson', sex: 'M', sport: 'Ginástica', stats: '5\'4" / 135 lbs', image: 'assets/morphology/m27_blaine_wilson.png' },
        ],
      },
      {
        id: 'toned',
        text: 'Toned',
        color: '#ffd54f',
        description: 'Magros e definidos, mas sem volume muscular grande.',
        athletes: [
          { name: 'Tara Lipinski', sex: 'F', sport: 'Patinação artística', stats: '5\'1" / 95 lbs', image: 'assets/morphology/f16_tara_lipinski.png' },
          { name: 'Deena Drossin', sex: 'F', sport: 'Corrida de longa distância', stats: '5\'4" / 106 lbs', image: 'assets/morphology/f22_deena_drossin.png' },
          { name: 'Annika Sorenstam', sex: 'F', sport: 'Golfe', stats: '5\'5" / 120 lbs', image: 'assets/morphology/f13_annika_sorenstam.png' },
          { name: 'Staciana Stitts', sex: 'F', sport: 'Natação (peito)', stats: '5\'10" / 140 lbs', image: 'assets/morphology/f08_staciana_stitts.png' },
          { name: 'Amy Acuff', sex: 'F', sport: 'Salto em altura', stats: '6\'2" / 145 lbs', image: 'assets/morphology/f26_amy_acuff.png' },
          { name: 'Vadim Vinokur', sex: 'M', sport: 'Escalada', stats: '5\'8" / 140 lbs', image: 'assets/morphology/m23_vadim_vinokur.png' },
          { name: 'Michael Smedley', sex: 'M', sport: 'Triatlo', stats: '5\'11" / 155 lbs', image: 'assets/morphology/m18_michael_smedley.png' },
          { name: 'Nathan Leeper', sex: 'M', sport: 'Salto em altura', stats: '6\'2" / 180 lbs', image: 'assets/morphology/m15_nathan_leeper.png' },
          { name: 'Johnny Gray', sex: 'M', sport: 'Corrida (800 m)', stats: '6\'4" / 175 lbs', image: 'assets/morphology/m25_johnny_gray.png' },
          { name: 'Gary Hall', sex: 'M', sport: 'Natação (livre)', stats: '6\'6" / 185 lbs', image: 'assets/morphology/m02_gary_hall.png' },
        ],
      },
      {
        id: 'fit',
        text: 'Fit',
        color: '#3ff2c8',
        description: 'Músculo visível e abdômen definido, com proporção equilibrada.',
        athletes: [
          { name: 'Kathy Collins', sex: 'F', sport: 'Boxe', stats: '5\'5" / 137 lbs', image: 'assets/morphology/f03_kathy_collins.png' },
          { name: 'Cathy Sassin', sex: 'F', sport: 'Corrida de aventura', stats: '5\'6" / 138 lbs', image: 'assets/morphology/f09_cathy_sassin.png' },
          { name: 'Stacey Bowers', sex: 'F', sport: 'Salto triplo', stats: '5\'6" / 130 lbs', image: 'assets/morphology/f20_stacey_bowers.png' },
          { name: 'Stacy Dragila', sex: 'F', sport: 'Salto com vara', stats: '5\'7.5" / 140 lbs', image: 'assets/morphology/f07_stacy_dragila.png' },
          { name: 'Stacy Sykora', sex: 'F', sport: 'Vôlei', stats: '5\'10" / 135 lbs', image: 'assets/morphology/f27_stacy_sykora.png' },
          { name: 'Dara Torres', sex: 'F', sport: 'Natação', stats: '6\'0" / 150 lbs', image: 'assets/morphology/f02_dara_torres.png' },
          { name: 'DeLisha Milton', sex: 'F', sport: 'Basquete', stats: '6\'1" / 172 lbs', image: 'assets/morphology/f11_delisha_milton.png' },
          { name: 'Lisa Leslie', sex: 'F', sport: 'Basquete', stats: '6\'5" / 170 lbs', image: 'assets/morphology/f17_lisa_leslie.png' },
          { name: 'Wolf Wigo', sex: 'M', sport: 'Polo aquático', stats: '6\'2" / 185 lbs', image: 'assets/morphology/m01_wolf_wigo.png' },
          { name: 'Dan O\'Brien', sex: 'M', sport: 'Decatlo', stats: '6\'2" / 185 lbs', image: 'assets/morphology/m03_dan_obrien.png' },
          { name: 'Alexi Lalas', sex: 'M', sport: 'Futebol', stats: '6\'3" / 195 lbs', image: 'assets/morphology/m20_alexi_lalas.png' },
          { name: 'Allan Houston', sex: 'M', sport: 'Basquete', stats: '6\'6" / 200 lbs', image: 'assets/morphology/m28_allan_houston.png' },
          { name: 'Lloy Ball', sex: 'M', sport: 'Vôlei', stats: '6\'8" / 258 lbs', image: 'assets/morphology/m21_lloy_ball.png' },
        ],
      },
      {
        id: 'athletic',
        text: 'Athletic',
        color: '#ffb74d',
        description: 'Musculatura bem marcada e tronco largo, mais volume que o Fit.',
        athletes: [
          { name: 'LeShundra Nathan', sex: 'F', sport: 'Heptatlo', stats: '5\'11" / 175 lbs', image: 'assets/morphology/f23_leshundra_nathan.png' },
          { name: 'Danielle Scott', sex: 'F', sport: 'Basquete', stats: '6\'2" / 185 lbs', image: 'assets/morphology/f01_danielle_scott.png' },
          { name: 'Terrence Trammell', sex: 'M', sport: 'Corrida com barreiras', stats: '6\'2" / 175 lbs', image: 'assets/morphology/m04_terrence_trammell.png' },
          { name: 'Carlos Delgado', sex: 'M', sport: 'Beisebol', stats: '6\'3" / 225 lbs', image: 'assets/morphology/m09_carlos_delgado.png' },
          { name: 'Tony Gonzalez', sex: 'M', sport: 'Futebol americano', stats: '6\'4" / 248 lbs', image: 'assets/morphology/m07_tony_gonzalez.png' },
          { name: 'Alonzo Mourning', sex: 'M', sport: 'Basquete', stats: '6\'10" / 261 lbs', image: 'assets/morphology/m13_alonzo_mourning.png' },
          { name: 'Jon Drummond', sex: 'M', sport: 'Velocidade', stats: '5\'8" / 160 lbs', image: 'assets/morphology/m26_jon_drummond.png' },
          { name: 'Brandon Slay', sex: 'M', sport: 'Luta olímpica', stats: '5\'8" / 167 lbs', image: 'assets/morphology/m11_brandon_slay.png' },
        ],
      },
      {
        id: 'built',
        text: 'Built',
        color: '#ff8a5c',
        description: 'Muito musculosos: ombros e peitoral grandes, com pouca gordura.',
        athletes: [
          { name: 'Connie Price-Smith', sex: 'F', sport: 'Arremesso de peso', stats: '6\'3" / 210 lbs', image: 'assets/morphology/f05_connie_price_smith.png' },
          { name: 'Adam Setliff', sex: 'M', sport: 'Lançamento de disco', stats: '6\'4" / 270 lbs', image: 'assets/morphology/m14_adam_setliff.png' },
          { name: 'Terrell Owens', sex: 'M', sport: 'Futebol americano', stats: '6\'3" / 226 lbs', image: 'assets/morphology/m24_terrell_owens.png' },
        ],
      },
      {
        id: 'hipertrofia-extrema',
        text: 'Hipertrofia extrema',
        color: '#ff6eb4',
        isNew: true,
        description: 'Músculo em nível de fisiculturista de competição, acima do Built.',
        athletes: [
          { name: 'Kim Chizevsky', sex: 'F', sport: 'Fisiculturismo', stats: '5\'8.5" / 135 lbs', image: 'assets/morphology/f12_kim_chizevsky.png' },
          { name: 'King Kamali', sex: 'M', sport: 'Fisiculturismo', stats: '5\'10" / 248 lbs', image: 'assets/morphology/m16_king_kamali.png' },
        ],
      },
      {
        id: 'strong-fat',
        text: 'Strong Fat',
        color: '#e57373',
        description: 'Muita força e massa, com gordura corporal alta.',
        athletes: [
          { name: 'Cheryl Haworth', sex: 'F', sport: 'Levantamento de peso', stats: '5\'9" / 297 lbs', image: 'assets/morphology/f18_cheryl_haworth.png' },
          { name: 'Dawn Ellerbe', sex: 'F', sport: 'Lançamento de martelo', stats: '6\'2" / 240 lbs', image: 'assets/morphology/f10_dawn_ellerbe.png' },
          { name: 'Shane Hamman', sex: 'M', sport: 'Levantamento de peso', stats: '5\'9" / 370 lbs', image: 'assets/morphology/m17_shane_hamman.png' },
          { name: 'Adam Nelson', sex: 'M', sport: 'Arremesso de peso', stats: '6\'0" / 255 lbs', image: 'assets/morphology/m08_adam_nelson.png' },
          { name: 'Rulon Gardner', sex: 'M', sport: 'Luta olímpica', stats: '6\'2" / 288 lbs', image: 'assets/morphology/m19_rulon_gardner.png' },
        ],
      },
      {
        id: 'colossal',
        text: 'Colossal',
        color: '#ba68c8',
        isNew: true,
        description: 'Peso extremo, muito acima de qualquer outro atleta da imagem.',
        athletes: [
          { name: 'Emanuel Yarbrough', sex: 'M', sport: 'Sumô', stats: '6\'8" / 700 lbs', image: 'assets/morphology/m06_emanuel_yarbrough.png' },
        ],
      },
    ],
  },
  {
    id: 'height',
    name: 'Estatura',
    icon: '📏',
    group: 'corpo',
    optional: false,
    options: [
      { id: 'muito-baixo', text: 'Muito Baixo', color: '#80cbc4' },
      { id: 'baixo', text: 'Baixo', color: '#4db6ac' },
      { id: 'medio', text: 'Médio', color: '#26a69a' },
      { id: 'alto', text: 'Alto', color: '#00897b' },
      { id: 'muito-alto', text: 'Muito Alto', color: '#00695c' },
    ],
  },
  {
    id: 'locomotion',
    name: 'Locomoção',
    icon: '🐾',
    group: 'corpo',
    optional: false,
    options: [
      { id: 'plantigrado', text: 'Plantígrado', color: '#81c784' },
      { id: 'digitigrado', text: 'Digitígrado', color: '#ffb74d' },
      { id: 'unguligrado', text: 'Ungulígrado', color: '#ffd54f' },
      { id: 'bipede', text: 'Bípede', color: '#4fc3f7' },
      { id: 'quadrupede', text: 'Quadrúpede', color: '#26a69a' },
      { id: 'aquatico', text: 'Aquático / Natatório', color: '#00acc1' },
    ],
  },
  {
    id: 'proportions',
    name: 'Proporções',
    icon: '📐',
    group: 'corpo',
    optional: true,
    options: [
      { id: 'equilibradas', text: 'Proporções equilibradas', color: '#a5d6a7' },
      { id: 'cabeca-grande', text: 'Cabeça grande', color: '#ffb74d' },
      { id: 'pernas-longas', text: 'Pernas longas', color: '#4fc3f7' },
      { id: 'cauda-desproporcional', text: 'Cauda desproporcional', color: '#ba68c8' },
    ],
  },
  // ── Rosto, Olhos & Juba ──
  {
    id: 'head-muzzle',
    name: 'Cabeça e Focinho',
    icon: '🐺',
    group: 'rosto',
    optional: false,
    options: [
      { id: 'arredondada', text: 'Cabeça arredondada', color: '#81c784' },
      { id: 'triangular', text: 'Cabeça triangular', color: '#ffb74d' },
      { id: 'alongada', text: 'Cabeça alongada', color: '#4fc3f7' },
      { id: 'focinho-curto', text: 'Focinho curto e largo', color: '#ba68c8' },
      { id: 'focinho-longo', text: 'Focinho longo e fino', color: '#ffd54f' },
      { id: 'bico', text: 'Bico', color: '#ff9800' },
      { id: 'sem-focinho', text: 'Rosto plano / Invertebrado', color: '#90a4ae' },
    ],
  },
  {
    id: 'ears',
    name: 'Orelhas',
    icon: '👂',
    group: 'rosto',
    optional: false,
    options: [
      { id: 'pontudas', text: 'Orelhas pontudas', color: '#8bc34a' },
      { id: 'arredondadas', text: 'Orelhas arredondadas', color: '#ffb74d' },
      { id: 'caidas', text: 'Orelhas caídas', color: '#795548' },
      { id: 'tufted', text: 'Orelhas tufadas', color: '#e91e63' },
      { id: 'sem-orelhas', text: 'Sem orelhas externas', color: '#90a4ae' },
    ],
  },
  {
    id: 'mane-hair',
    name: 'Juba / Crina / Cabelo',
    icon: '🦁',
    group: 'rosto',
    optional: true,
    options: [
      { id: 'curto', text: 'Penteado curto', color: '#ff6eb4' },
      { id: 'longo', text: 'Juba longa', color: '#ffd700' },
      { id: 'trancado', text: 'Trançado', color: '#9c27b0' },
      { id: 'espigado', text: 'Espigado', color: '#ff5722' },
      { id: 'sem-juba', text: 'Sem juba / Careca', color: '#9e9e9e' },
    ],
  },
  {
    id: 'eyes',
    name: 'Olhos / Pupilas',
    icon: '👁️',
    group: 'rosto',
    optional: false,
    options: [
      { id: 'redondos', text: 'Olhos redondos', color: '#ffb74d' },
      { id: 'verticais', text: 'Pupilas verticais', color: '#ffd54f' },
      { id: 'horizontais', text: 'Pupilas horizontais', color: '#42a5f5' },
      { id: 'compostos', text: 'Olhos compostos', color: '#81c784' },
      { id: 'multiplos', text: 'Olhos múltiplos', color: '#e040fb' },
    ],
  },
  {
    id: 'eye-color',
    name: 'Cor dos Olhos',
    icon: '👁️',
    group: 'rosto',
    optional: false,
    options: [
      { id: 'castanho', text: 'Castanho', color: '#6d4c41' },
      { id: 'azul', text: 'Azul', color: '#1565c0' },
      { id: 'verde', text: 'Verde', color: '#388e3c' },
      { id: 'amarelo', text: 'Amarelo / Âmbar', color: '#ff8f00' },
      { id: 'vermelho', text: 'Vermelho', color: '#c62828' },
      { id: 'heterocromia', text: 'Heterocromia', color: '#00acc1' },
    ],
  },
  // ── Chifres, Asas & Cauda ──
  {
    id: 'horns',
    name: 'Chifres / Galhadas',
    icon: '👑',
    group: 'apendices',
    optional: true,
    options: [
      { id: 'curvos', text: 'Chifres curvos', color: '#ffb74d' },
      { id: 'retos', text: 'Chifres retos', color: '#4fc3f7' },
      { id: 'ramificados', text: 'Chifres ramificados', color: '#81c784' },
      { id: 'galhadas', text: 'Galhadas', color: '#a1887f' },
      { id: 'sem-chifres', text: 'Sem chifres', color: '#9e9e9e' },
    ],
  },
  {
    id: 'wings',
    name: 'Asas',
    icon: '🪽',
    group: 'apendices',
    optional: true,
    options: [
      { id: 'plumadas', text: 'Asas plumadas', color: '#b3e5fc' },
      { id: 'membranosas', text: 'Asas membranosas', color: '#546e7a' },
      { id: 'penosas', text: 'Asas penosas', color: '#8d6e63' },
      { id: 'sem-asas', text: 'Sem asas', color: '#9e9e9e' },
    ],
  },
  {
    id: 'tail',
    name: 'Cauda',
    icon: '🐾',
    group: 'apendices',
    optional: true,
    options: [
      { id: 'longa-e-peluda', text: 'Cauda longa e peluda', color: '#795548' },
      { id: 'curta-e-arredondada', text: 'Cauda curta e arredondada', color: '#8d6e63' },
      { id: 'fina-e-flexivel', text: 'Cauda fina e flexível', color: '#4fc3f7' },
      { id: 'sem-cauda', text: 'Sem cauda', color: '#9e9e9e' },
    ],
  },
  {
    id: 'ornamental-structures',
    name: 'Estruturas Ornamentais',
    icon: '🐉',
    group: 'apendices',
    optional: true,
    options: [
      { id: 'cristas', text: 'Cristas dorsais', color: '#ff4081' },
      { id: 'espinhos', text: 'Espinhos dorsais', color: '#e040fb' },
      { id: 'barbatanas', text: 'Barbatanas', color: '#00e5ff' },
      { id: 'papadas', text: 'Papadas', color: '#ffab40' },
      { id: 'antenas', text: 'Antenas', color: '#fdd835' },
      { id: 'tentaculos', text: 'Tentáculos / Quelíceras', color: '#ab47bc' },
      { id: 'sem-estruturas', text: 'Sem estruturas', color: '#9e9e9e' },
    ],
  },
  // ── Pele, Cores & Marcas ──
  {
    id: 'body-coverage',
    name: 'Cobertura / Textura',
    icon: '🛡️',
    group: 'pele',
    optional: false,
    options: [
      { id: 'pelagem-curta', text: 'Pelagem curta', color: '#bcaaa4' },
      { id: 'pelagem-longa', text: 'Pelagem longa', color: '#bcaaa4' },
      { id: 'penas', text: 'Penas', color: '#80cbc4' },
      { id: 'escamas', text: 'Escamas', color: '#a5d6a7' },
      { id: 'pele', text: 'Pele lisa', color: '#b3e5fc' },
      { id: 'quitina', text: 'Quitina', color: '#ce93d8' },
    ],
  },
  {
    id: 'color-patterns',
    name: 'Padrão de Cores',
    icon: '🎨',
    group: 'pele',
    optional: false,
    options: [
      { id: 'uniforme', text: 'Cor uniforme', color: '#90caf9' },
      { id: 'contrastante', text: 'Dorso e ventre contrastantes', color: '#ce93d8' },
      { id: 'listrado', text: 'Listrado', color: '#ffcc80' },
      { id: 'manchado', text: 'Manchado', color: '#a5d6a7' },
      { id: 'gradiente', text: 'Gradiente', color: '#f48fb1' },
      { id: 'mascara', text: 'Máscara facial', color: '#ffe082' },
    ],
  },
  {
    id: 'body-marks',
    name: 'Cicatrizes / Marcas / Tatuagens',
    icon: '🩸',
    group: 'pele',
    optional: true,
    options: [
      { id: 'cicatriz', text: 'Cicatrização visível', color: '#ef9a9a' },
      { id: 'tatuagem', text: 'Tatuagem mágica', color: '#9c27b0' },
      { id: 'marca-nascimento', text: 'Marca de nascença', color: '#ff7043' },
      { id: 'sem-marcas', text: 'Sem marcas', color: '#9e9e9e' },
    ],
  },
  {
    id: 'visual-effects',
    name: 'Efeitos Visuais',
    icon: '✨',
    group: 'pele',
    optional: true,
    options: [
      { id: 'bioluminescencia', text: 'Bioluminescência', color: '#69f0ae' },
      { id: 'eletricidade', text: 'Eletricidade', color: '#ffd600' },
      { id: 'fumaca', text: 'Fumaça / Névoa', color: '#90a4ae' },
      { id: 'camuflagem', text: 'Camuflagem', color: '#aed581' },
      { id: 'sem-efeitos', text: 'Sem efeitos sobrenaturais', color: '#9e9e9e' },
    ],
  },
  // ── Roupas & Acessórios ──
  {
    id: 'clothing',
    name: 'Estilo de Roupa',
    icon: '🥋',
    group: 'roupas',
    optional: true,
    options: [
      { id: 'natural', text: 'Sem roupas (Forma natural)', color: '#81c784' },
      { id: 'casual', text: 'Roupas casuais', color: '#4fc3f7' },
      { id: 'armadura', text: 'Armadura', color: '#78909c' },
      { id: 'mantos', text: 'Mantos ou capas', color: '#ba68c8' },
      { id: 'ornamentos', text: 'Ornamentos', color: '#ffd54f' },
      { id: 'techwear', text: 'Equipamentos tecnológicos', color: '#00e5ff' },
    ],
  },
  {
    id: 'accessories',
    name: 'Acessórios Marcantes',
    icon: '💍',
    group: 'roupas',
    optional: true,
    options: [
      { id: 'colar', text: 'Colar mágico', color: '#9c27b0' },
      { id: 'brincos', text: 'Brincos', color: '#e91e63' },
      { id: 'pulseiras', text: 'Pulseiras', color: '#ff7043' },
      { id: 'tiara', text: 'Tiara', color: '#f9a825' },
      { id: 'nenhum', text: 'Nenhum acessório', color: '#9e9e9e' },
    ],
  },
  {
    id: 'dimorphism',
    name: 'Dimorfismo Visual',
    icon: '⚧️',
    group: 'roupas',
    optional: true,
    options: [
      { id: 'sem-dimorfismo', text: 'Sem dimorfismo aparente', color: '#9e9e9e' },
      { id: 'tamanho', text: 'Diferenças de tamanho', color: '#4fc3f7' },
      { id: 'plumagem', text: 'Plumagem / pelagem dimórfica', color: '#ba68c8' },
      { id: 'cristas-diferentes', text: 'Cristas diferentes', color: '#ff4081' },
    ],
  },
  {
    id: 'life-stage',
    name: 'Estágio de Vida',
    icon: '⏳',
    group: 'roupas',
    optional: true,
    options: [
      { id: 'filhote', text: 'Filhote', color: '#ff80ab' },
      { id: 'juvenil', text: 'Juvenil', color: '#ffb74d' },
      { id: 'adulto', text: 'Adulto', color: '#81c784' },
      { id: 'anciao', text: 'Ancião', color: '#b0bec5' },
      { id: 'larva', text: 'Larva', color: '#cddc39' },
      { id: 'ninfa', text: 'Ninfa', color: '#26a69a' },
    ],
  },
];

// ═════════════════════════════════════════════════════════════════════════════════════
// ESTILOS VISUAIS & PALETAS
// ════════════════════════════════════════════════════════════════════════════════════

export const DEFAULT_FURRY_STYLES: FurryStyle[] = [
  { id: 'natural', name: 'Natural', color: '#81c784' },
  { id: 'neon', name: 'Neon / Synth', color: '#76ff03' },
  { id: 'pastel', name: 'Pastel', color: '#f8bbd0' },
  { id: 'dark', name: 'Dark / Sombrio', color: '#212121' },
  { id: 'metallic', name: 'Metálico', color: '#bdbdbd' },
  { id: 'glow', name: 'Brilhante / Glow', color: '#ffd700' },
  { id: 'matte', name: 'Fosco / Matte', color: '#78909c' },
  { id: 'rainbow', name: 'Arco-íris', color: '#e91e63' },
];

export const DEFAULT_FURRY_PALETTES: FurryPalette[] = [
  { id: 'melanico', name: 'Melânico (Preto Total)', colors: ['#212121', '#424242', '#616161'] },
  { id: 'albino', name: 'Albino (Branco Total)', colors: ['#ffffff', '#e0e0e0', '#bdbdbd'] },
  { id: 'dourado', name: 'Dourado', colors: ['#ffd700', '#ffb300', '#ffa000'] },
  { id: 'prateado', name: 'Prateado', colors: ['#bdbdbd', '#9e9e9e', '#78909c'] },
  { id: 'vermelho', name: 'Vermelho / Rubro', colors: ['#c62828', '#e53935', '#ef5350'] },
  { id: 'azul', name: 'Azul / Celeste', colors: ['#1565c0', '#42a5f5', '#81d4fa'] },
  { id: 'verde', name: 'Verde / Florestal', colors: ['#2e7d32', '#43a047', '#66bb6a'] },
  { id: 'roxo', name: 'Roxo / Violeta', colors: ['#7b1fa2', '#9c27b0', '#ab47bc'] },
  { id: 'laranja', name: 'Laranja / Âmbar', colors: ['#e65100', '#fb8c00', '#ffb74d'] },
  { id: 'rosa', name: 'Rosa / Pastel', colors: ['#f8bbd0', '#f48fb1', '#f06292'] },
  { id: 'marrom-terroso', name: 'Terroso / Natural', colors: ['#5d4037', '#8d6e63', '#d7ccc8'] },
  { id: 'artico', name: 'Ártico / Gelo', colors: ['#eceff1', '#b3e5fc', '#81d4fa'] },
  { id: 'marinho', name: 'Oceânico / Abissal', colors: ['#0d47a1', '#00838f', '#4dd0e1'] },
  { id: 'tropical', name: 'Tropical / Vibrante', colors: ['#00c853', '#ffd600', '#ff3d00'] },
  { id: 'vulcanico', name: 'Vulcânico / Brasa', colors: ['#212121', '#d84315', '#ff9100'] },
  { id: 'noturno', name: 'Noturno / Crepúsculo', colors: ['#1a1a2e', '#4a148c', '#7986cb'] },
  { id: 'pastel', name: 'Pastel Suave', colors: ['#f8bbd0', '#b2dfdb', '#fff9c4'] },
];

// ═════════════════════════════════════════════════════════════════════════════════════
// HELPERS DE BUSCA & HERANÇA TAXONÔMICA
// ═════════════════════════════════════════════════════════════════════════════════════

export function findTraitCategoryById(id: string): FurryTraitCategory | undefined {
  return DEFAULT_FURRY_TRAITS.find(t => t.id === id);
}

export function findTraitOption(categoryId: string, optionId: string): FurryTraitOption | undefined {
  const cat = findTraitCategoryById(categoryId);
  return cat?.options.find(o => o.id === optionId);
}

export function findStyleById(id: string): FurryStyle | undefined {
  return DEFAULT_FURRY_STYLES.find(s => s.id === id);
}

export function findPaletteById(id: string): FurryPalette | undefined {
  return DEFAULT_FURRY_PALETTES.find(p => p.id === id);
}

export function pickInheritedDefaults(inherited: InheritableTraits): {
  traits: Record<string, string | null>;
  inheritedKeys: string[];
  styleId: string | null;
  paletteId: string | null;
} {
  const traits: Record<string, string | null> = {};
  const inheritedKeys: string[] = [];

  for (const cat of DEFAULT_FURRY_TRAITS) {
    const candidates = (inherited as Record<string, string[] | undefined>)[cat.id];
    if (candidates && candidates.length > 0) {
      const valid = candidates.filter(optId => cat.options.some(o => o.id === optId));
      if (valid.length > 0) {
        traits[cat.id] = valid[Math.floor(Math.random() * valid.length)];
        inheritedKeys.push(cat.id);
      }
    }
  }

  let styleId: string | null = null;
  if (inherited.styles && inherited.styles.length > 0) {
    const validStyles = inherited.styles.filter(id => DEFAULT_FURRY_STYLES.some(s => s.id === id));
    if (validStyles.length > 0) {
      styleId = validStyles[Math.floor(Math.random() * validStyles.length)];
    }
  }

  let paletteId: string | null = null;
  if (inherited.colors && inherited.colors.length > 0) {
    const validPalettes = inherited.colors.filter(id => DEFAULT_FURRY_PALETTES.some(p => p.id === id));
    if (validPalettes.length > 0) {
      paletteId = validPalettes[Math.floor(Math.random() * validPalettes.length)];
    }
  }

  return { traits, inheritedKeys, styleId, paletteId };
}

// ═════════════════════════════════════════════════════════════════════════════════════
// ESTADO DO WIZARD
// ═════════════════════════════════════════════════════════════════════════════════════

export interface FurryLineageSelection {
  classId: string | null;
  familyId: string | null;
  groupId: string | null;
  speciesId: string | null;
  variantId: string | null;
}

export interface FurryWizardState extends FurryLineageSelection {
  step: number; // 1-7
  biomeFilter: BiomeTag | 'all';
  hybridMode: boolean;
  secondaryLineage: FurryLineageSelection | null;
  traits: Record<string, string | null>; // traitId -> optionId
  inheritedTraitKeys: string[];
  styleId: string | null;
  paletteId: string | null;
}

export const EMPTY_LINEAGE: FurryLineageSelection = {
  classId: null,
  familyId: null,
  groupId: null,
  speciesId: null,
  variantId: null,
};

export const DEFAULT_FURRY_WIZARD: FurryWizardState = {
  step: 1,
  ...EMPTY_LINEAGE,
  biomeFilter: 'all',
  hybridMode: false,
  secondaryLineage: null,
  traits: {},
  inheritedTraitKeys: [],
  styleId: null,
  paletteId: null,
};

export const FURRY_STEP_LABELS: Record<number, string> = {
  1: 'Classe',
  2: 'Ordem & Família',
  3: 'Grupo',
  4: 'Espécie',
  5: 'Variante',
  6: 'Características',
  7: 'Estilo & Cor',
};
