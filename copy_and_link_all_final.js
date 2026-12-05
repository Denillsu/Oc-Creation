const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/goade/Downloads/out. 13 - 11_33';
const files = fs.readdirSync(srcDir);

// Mapping para as 57 peças pendentes + 1 desduplicação de Gola Alta (arquivo 40)
const mapping = [
  // HEADWEAR (7)
  { idx: 6, layer: 'headwear', dest: 'bone_snapback.jpg', name: 'Boné Snapback de Aba Reta' },
  { idx: 13, layer: 'headwear', dest: 'chapeu_bucket_hat.jpg', name: 'Chapéu Bucket Hat / Pescador' },
  { idx: 38, layer: 'headwear', dest: 'bone_patrulha_militar.jpg', name: 'Boné de Patrulha Militar / Field Cap' },
  { idx: 12, layer: 'headwear', dest: 'boina_newsboy.jpg', name: 'Boina Newsboy / Flat Cap Vintage' },
  { idx: 31, layer: 'headwear', dest: 'gorro_beanie.jpg', name: 'Gorro Beanie de Malha Canelada' },
  { idx: 50, layer: 'headwear', dest: 'balaclava_tatica.jpg', name: 'Balaclava Técnica Tática' },
  { idx: 9, layer: 'headwear', dest: 'chapeu_bruxa_fantasia.jpg', name: 'Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)' },

  // EYEWEAR (6)
  { idx: 2, layer: 'eyewear', dest: 'oculos_retangulares_office.jpg', name: 'Óculos Retangulares Estruturados (Office Siren)' },
  { idx: 58, layer: 'eyewear', dest: 'oculos_cat_eye.jpg', name: 'Óculos Cat-Eye Glamour Vintage' },
  { idx: 21, layer: 'eyewear', dest: 'oculos_aviador.jpg', name: 'Óculos Aviador Clássico com Ponte Dupla' },
  { idx: 46, layer: 'eyewear', dest: 'oculos_esportivos_wraparound.jpg', name: 'Óculos Esportivos Envolventes (Wraparound)' },
  { idx: 47, layer: 'eyewear', dest: 'goggles_industriais.jpg', name: 'Goggles de Proteção Industrial / Aventura' },
  { idx: 45, layer: 'eyewear', dest: 'oculos_inteligentes_ar.jpg', name: 'Óculos Inteligentes / AR Smart Glasses' },

  // GLOVES (6)
  { idx: 33, layer: 'gloves', dest: 'luvas_couro_social.jpg', name: 'Luvas de Couro Social Completas' },
  { idx: 52, layer: 'gloves', dest: 'luvas_sem_dedos_taticas.jpg', name: 'Luvas Sem Dedos com Reforço Tático' },
  { idx: 5, layer: 'gloves', dest: 'luvas_gala_opera.jpg', name: 'Luvas de Gala / Opera Gloves Longas' },
  { idx: 49, layer: 'gloves', dest: 'aquecedores_braco_arm_warmers.jpg', name: 'Aquecedores de Braço / Arm Warmers de Malha' },
  { idx: 53, layer: 'gloves', dest: 'luvas_taticas_full.jpg', name: 'Luvas Táticas de Alto Impacto (Full Glove)' },
  { idx: 34, layer: 'gloves', dest: 'luvas_conducao_driving.jpg', name: 'Luvas de Condução com Dorso Aberto (Driving Gloves)' },

  // BAGS (8)
  { idx: 11, layer: 'bags', dest: 'shoulder_bag_couro.jpg', name: 'Shoulder Bag / Bolsa de Ombro Compacta' },
  { idx: 29, layer: 'bags', dest: 'bolsa_crossbody_messenger.jpg', name: 'Bolsa Crossbody / Messenger Bag de Carteiro' },
  { idx: 28, layer: 'bags', dest: 'bolsa_top_handle_estruturada.jpg', name: 'Bolsa Estruturada de Mão (Top-Handle)' },
  { idx: 7, layer: 'bags', dest: 'sling_bag_techwear.jpg', name: 'Sling Bag Transversal Modular Techwear' },
  { idx: 51, layer: 'bags', dest: 'pochete_tatica_belt_bag.jpg', name: 'Pochete Tática / Belt Bag Utilitária' },
  { idx: 0, layer: 'bags', dest: 'mochila_classica.jpg', name: 'Mochila Clássica com Bolso Frontal' },
  { idx: 37, layer: 'bags', dest: 'mochila_tatica_molle.jpg', name: 'Mochila Tática Militar MOLLE Assault Pack' },
  { idx: 57, layer: 'bags', dest: 'mochila_trekking_outdoor.jpg', name: 'Mochila de Trekking / Outdoor de Expedição' },

  // MIDLAYER (2)
  { idx: 15, layer: 'midlayer', dest: 'cardiga_trico_trancado.jpg', name: 'Cardigã de Tricô Trançado (Cable Knit)' },
  { idx: 23, layer: 'midlayer', dest: 'camisa_poeta_romantica.jpg', name: 'Camisa Poeta Romântica com Babados' },

  // BASE LAYER (2 pendentes + 1 desduplicação de Gola Alta)
  { idx: 3, layer: 'baseLayer', dest: 'top_rede_fishnet_manga_longa.jpg', name: 'Top de Rede / Manga Longa Fishnet' },
  { idx: 20, layer: 'baseLayer', dest: 'malha_arrastao_fishnet_punk.jpg', name: 'Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)' },
  { idx: 40, layer: 'baseLayer', dest: 'blusa_gola_alta_ajustada.jpg', name: 'Blusa de Gola Alta Ajustada (Turtleneck)' },

  // BOTTOMS (1)
  { idx: 55, layer: 'bottoms', dest: 'arnes_coxa_suspensorios.jpg', name: 'Arnês de Coxa e Suspensórios (Thigh Garter Harness)' },

  // FOOTWEAR & HOSIERY (21)
  { idx: 32, layer: 'footwearAndHosiery', dest: 'polainas_leg_warmers.jpg', name: 'Polainas / Aquecedores de Perna (Leg Warmers)' },
  { idx: 16, layer: 'footwearAndHosiery', dest: 'coturno_punk_grunge_tratorado.jpg', name: 'Coturno Punk / Grunge Industrial (Tratorado com Ganchos)' },
  { idx: 42, layer: 'footwearAndHosiery', dest: 'botas_plataforma_goticas.jpg', name: 'Botas de Plataforma Góticas (Demonia / New Rock)' },
  { idx: 56, layer: 'footwearAndHosiery', dest: 'tenis_trilha_gorpcore.jpg', name: 'Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)' },
  { idx: 4, layer: 'footwearAndHosiery', dest: 'sapato_mary_jane_delicado.jpg', name: 'Sapato Mary Jane Delicado (Preppy / Lolita / Coquette)' },
  { idx: 36, layer: 'footwearAndHosiery', dest: 'sapato_mary_jane_tratorado.jpg', name: 'Sapato Mary Jane Tratorado Gothic / Dark Academia' },
  { idx: 39, layer: 'footwearAndHosiery', dest: 'sapato_oxford_brogue.jpg', name: 'Sapato Oxford Brogue Clássico (Alfaiataria & Dark Academia)' },
  { idx: 14, layer: 'footwearAndHosiery', dest: 'loafer_penny_horsebit.jpg', name: 'Loafer Penny / Horsebit Clássico (Old Money & Office Siren)' },
  { idx: 44, layer: 'footwearAndHosiery', dest: 'tenis_skate_vulcanizado.jpg', name: 'Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)' },
  { idx: 60, layer: 'footwearAndHosiery', dest: 'tenis_retro_running.jpg', name: 'Tênis Retrô de Corrida Runner (Vintage Esportivo Anos 80/90)' },
  { idx: 18, layer: 'footwearAndHosiery', dest: 'botas_western_cowboy.jpg', name: 'Botas Western Cowboy Tradicionais (Bico Fino & Bordados)' },
  { idx: 1, layer: 'footwearAndHosiery', dest: 'sapatilhas_bale_delicadas.jpg', name: 'Sapatilhas de Balé Delicadas (Balletcore / Coquette)' },
  { idx: 35, layer: 'footwearAndHosiery', dest: 'botas_montaria_equestres.jpg', name: 'Botas de Montaria Equestres (Equestrian Riding Boots)' },
  { idx: 41, layer: 'footwearAndHosiery', dest: 'botas_chelsea_classicas.jpg', name: 'Botas Chelsea Clássicas (Painel Elástico Lateral)' },
  { idx: 48, layer: 'footwearAndHosiery', dest: 'scarpin_salto_fino_bico_fino.jpg', name: 'Scarpin de Salto Fino e Bico Fino (Office Siren Pumps)' },
  { idx: 26, layer: 'footwearAndHosiery', dest: 'clogs_madeira_tachas.jpg', name: 'Clogs de Madeira com Tachas Laterais (Tamancos Boho)' },
  { idx: 62, layer: 'footwearAndHosiery', dest: 'meias_3_4_brancas_colegiais.jpg', name: 'Meias 3/4 Brancas Colegiais (Knee-High Socks)' },
  { idx: 8, layer: 'footwearAndHosiery', dest: 'meia_calca_preta_opaca_80d.jpg', name: 'Meia-Calça Preta Opaca 80 Denier (Tights)' },
  { idx: 63, layer: 'footwearAndHosiery', dest: 'meias_borda_renda_coquette.jpg', name: 'Meias com Borda de Renda Coquette / Rococó (Lace Trim Socks)' },
  { idx: 19, layer: 'footwearAndHosiery', dest: 'meia_calca_arrastao_fishnet.jpg', name: 'Meia-Calça Arrastão Fishnet (Losangos Médios/Largos)' },
  { idx: 30, layer: 'footwearAndHosiery', dest: 'sapato_salto_kitten_heel.jpg', name: 'Sapato de Salto Kitten Heel / Luís XV Rococó' },

  // MATERIALS (3)
  { idx: 17, isMaterial: true, dest: 'veludo_cotele.jpg', name: 'Veludo Cotelê (Wide-Wale Corduroy)' },
  { idx: 25, isMaterial: true, dest: 'la_fria_tropical.jpg', name: 'Lã Fria Tropical (Super 120s)' },
  { idx: 43, isMaterial: true, dest: 'cetim_charmeuse.jpg', name: 'Cetim Charmeuse de Seda' },

  // HARDWARE (1)
  { idx: 54, isHardware: true, dest: 'alfaiataria_nobre_hardware.jpg', name: 'Alfaiataria Nobre, Vintage & Discreta' }
];

// 1. Garantir diretórios de destino
const dirs = [
  'assets/wardrobe/headwear',
  'assets/wardrobe/eyewear',
  'assets/wardrobe/gloves',
  'assets/wardrobe/bags',
  'assets/wardrobe/outerwear',
  'assets/wardrobe/midlayer',
  'assets/wardrobe/base_layer',
  'assets/wardrobe/bottoms',
  'assets/wardrobe/footwear',
  'assets/wardrobe/materials',
  'assets/wardrobe/hardware'
];
dirs.forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 2. Copiar arquivos e atualizar downloadMap
let downloadMap = {};
if (fs.existsSync('download_map.json')) {
  try { downloadMap = JSON.parse(fs.readFileSync('download_map.json', 'utf8')); } catch (e) {}
}

let copiedCount = 0;
const imageUpdates = {};

for (const m of mapping) {
  const srcFile = files[m.idx];
  const srcPath = path.join(srcDir, srcFile);

  let targetDir = '';
  let projectRelPath = '';

  if (m.isMaterial) {
    targetDir = 'assets/wardrobe/materials';
    projectRelPath = `assets/wardrobe/materials/${m.dest}`;
  } else if (m.isHardware) {
    targetDir = 'assets/wardrobe/hardware';
    projectRelPath = `assets/wardrobe/hardware/${m.dest}`;
  } else {
    // Para as camadas de roupa
    let subfolder = m.layer;
    if (m.layer === 'baseLayer') subfolder = 'base_layer';
    if (m.layer === 'footwearAndHosiery') subfolder = 'footwear';
    targetDir = `assets/wardrobe/${subfolder}`;
    projectRelPath = `assets/wardrobe/${subfolder}/${m.dest}`;
  }

  const targetPath = path.join(targetDir, m.dest);
  fs.copyFileSync(srcPath, targetPath);
  copiedCount++;

  imageUpdates[m.name] = {
    path: projectRelPath,
    isMaterial: m.isMaterial,
    isHardware: m.isHardware,
    layer: m.layer
  };
  downloadMap[m.name] = srcFile;
}

console.log(`Copiadas com sucesso: ${copiedCount} imagens!`);
fs.writeFileSync('download_map.json', JSON.stringify(downloadMap, null, 2), 'utf8');

// 3. Atualizar wardrobe-db.js
let db = fs.readFileSync('wardrobe-db.js', 'utf8');
let dbUpdated = 0;

for (const [name, info] of Object.entries(imageUpdates)) {
  const needle = `name: '${name}',`;
  const idx = db.indexOf(needle);
  if (idx !== -1) {
    const after = db.indexOf("image: '", idx);
    const end = db.indexOf("',", after);
    if (after !== -1 && end !== -1 && after - idx < 120) {
      db = db.slice(0, after + 8) + info.path + db.slice(end);
      dbUpdated++;
    } else {
      // Caso image: '' (string vazia)
      const afterEmpty = db.indexOf("image: ''", idx);
      if (afterEmpty !== -1 && afterEmpty - idx < 120) {
        db = db.slice(0, afterEmpty) + `image: '${info.path}'` + db.slice(afterEmpty + 9);
        dbUpdated++;
      } else {
        console.log('Não localizou campo image para:', name);
      }
    }
  } else {
    console.log('Não localizou nome no db:', name);
  }
}

fs.writeFileSync('wardrobe-db.js', db, 'utf8');
console.log(`Total de itens atualizados em wardrobe-db.js: ${dbUpdated}`);
