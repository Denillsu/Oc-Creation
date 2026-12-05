/**
 * integrate_expansion.js
 * Integra as 248 novas peças do pacote de expansão (out. 13 - 14_26) no projeto OC Forge.
 * 
 * O QUE ESTE SCRIPT FAZ:
 * 1. Mapeia cada uma das 248 imagens para sua peça correspondente (1-a-1)
 * 2. Cria os diretórios de destino faltantes
 * 3. Copia e renomeia todas as imagens para assets/wardrobe/<camada>/ com nomes limpos
 * 4. Appenda todas as 248 novas peças (com image: '...') ao wardrobe-db.js
 * 5. Cria a nova camada `accessories` na estrutura do banco
 * 6. Atualiza download_map.json com os nomes originais
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');
global.WARDROBE_DATABASE = WARDROBE_DATABASE;

const srcDir = 'C:/Users/goade/Downloads/out. 13 - 14_26';
const allFiles = fs.readdirSync(srcDir).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));

// Carregar novas peças
let code = fs.readFileSync(path.join(srcDir, 'novas_pecas_wardrobe.js'), 'utf8');
code = code.replace(/const NEW_WARDROBE_/g, 'global.NEW_WARDROBE_');
eval(code);

const allPieces = [];
for (const [layer, items] of Object.entries(global.NEW_WARDROBE_PIECES)) {
  items.forEach(item => allPieces.push({ layer, name: item.name, styles: item.styles, cut: item.cut, details: item.details, materials: item.recommendedMaterials, hardware: item.hardware }));
}

// ── 1. ALGORITMO DE MAPEAMENTO 1-to-1 ────────────────────────────────────────

function norm(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Regras manuais para os 5 casos especiais que o fuzzy não resolvia bem
const manualMap = {
  'Velour Low-Rise Track Pants': 'Velour_low-rise_track_pants_20261013184341.jpg',
  'Brothel Creepers': 'Platform_shoes_on_gray_background_20261013184341.jpg',
  'Moon Boots / Snow Boots': 'Cobalt_blue_snow_boots_20261013184341.jpg',
  'Shell & Puka Necklace': 'Shell_and_puka_necklace_displayed_20261013184341.jpg',
  'Canvas Waist Apron': allFiles.find(f => f.toLowerCase().includes('canvas_waist_apron')) || '',
  'Nylon Baguette Shoulder Bag': 'Nylon_shoulder_bag_displayed_20261013154606.jpg',
  'Low-Rise Bootcut Jeans': 'Dark-wash_bootcut_jeans_displayed_20261013184341.jpg',
  'Fleece Neck Gaiter': allFiles.find(f => f.toLowerCase().includes('fleece_neck_gaiter')) || '',
  'Victorian Button Ankle Boots': 'Black_leather_ankle_boots_displayed_20261013184341.jpg',
};

// Gerar todos os pares (peça, arquivo, score)
const pairs = [];
allPieces.forEach((p, pIdx) => {
  const pNorm = norm(p.name);
  const pWords = pNorm.split(' ').filter(w => w.length > 2);

  allFiles.forEach((f, fIdx) => {
    const fBase = f.replace(/_[0-9]{14}[^.]*\.jpg$/i, '').replace(/\.jpg$/i, '');
    const fNorm = norm(fBase);

    let score = 0;
    if (manualMap[p.name] === f) {
      score = 1000000; // prioridade absoluta
    } else if (fNorm === pNorm) {
      score = 9999;
    } else {
      const fWords = fNorm.split(' ').filter(w => w.length > 2);
      pWords.forEach(pw => {
        if (fWords.some(fw => fw === pw)) score += 10;
        else if (fWords.some(fw => fw.startsWith(pw) || pw.startsWith(fw))) score += 5;
        else if (fNorm.includes(pw)) score += 2;
      });
    }

    if (score > 0) pairs.push({ pIdx, fIdx, score, piece: p.name, layer: p.layer, file: f });
  });
});

// Ordenar por score descendente e atribuir 1-a-1
pairs.sort((a, b) => b.score - a.score);

const pieceAssigned = new Map(); // pIdx -> pair
const fileAssigned = new Map();  // fIdx -> pair

for (const pair of pairs) {
  if (!pieceAssigned.has(pair.pIdx) && !fileAssigned.has(pair.fIdx)) {
    pieceAssigned.set(pair.pIdx, pair);
    fileAssigned.set(pair.fIdx, pair);
  }
}

const unassigned = allPieces.filter((_, idx) => !pieceAssigned.has(idx));
if (unassigned.length > 0) {
  console.warn('AVISO: Peças sem imagem mapeada:', unassigned.map(p => p.name));
}

console.log(`Mapeamento concluído: ${pieceAssigned.size}/248 peças atribuídas.`);

// ── 2. CRIAR DIRETÓRIOS ───────────────────────────────────────────────────────
const layerDirMap = {
  headwear: 'assets/wardrobe/headwear',
  eyewear: 'assets/wardrobe/eyewear',
  gloves: 'assets/wardrobe/gloves',
  bags: 'assets/wardrobe/bags',
  outerwear: 'assets/wardrobe/outerwear',
  midlayer: 'assets/wardrobe/midlayer',
  baseLayer: 'assets/wardrobe/base_layer',
  bottoms: 'assets/wardrobe/bottoms',
  footwearAndHosiery: 'assets/wardrobe/footwear',
  accessories: 'assets/wardrobe/accessories',
};

for (const d of Object.values(layerDirMap)) {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
}

// ── 3. GERAR NOME DE ARQUIVO LIMPO (snake_case) ──────────────────────────────
function toSnakeCase(str) {
  return str
    .toLowerCase()
    .replace(/[àáâãä]/g, 'a').replace(/[èéêë]/g, 'e').replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o').replace(/[ùúûü]/g, 'u').replace(/[ç]/g, 'c')
    .replace(/[ñ]/g, 'n').replace(/[ý]/g, 'y')
    .replace(/[^a-z0-9\s_]/g, ' ')
    .trim()
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .substring(0, 60);
}

// ── 4. COPIAR IMAGENS E CONSTRUIR MAPEAMENTO FINAL ───────────────────────────
let downloadMap = {};
if (fs.existsSync('download_map.json')) {
  try { downloadMap = JSON.parse(fs.readFileSync('download_map.json', 'utf8')); } catch (e) {}
}

const finalMapping = []; // { piece, layer, srcFile, destRelPath }

for (let pIdx = 0; pIdx < allPieces.length; pIdx++) {
  const p = allPieces[pIdx];
  const pair = pieceAssigned.get(pIdx);
  if (!pair) continue;

  const destDir = layerDirMap[p.layer];
  const destFilename = toSnakeCase(p.name) + '.jpg';
  const destRelPath = `assets/wardrobe/${destDir.split('/').pop()}/${destFilename}`;
  const destAbsPath = path.join(destDir, destFilename);

  const srcPath = path.join(srcDir, pair.file);

  // Evitar sobrescrever arquivos existentes com o mesmo nome de uma camada diferente
  if (fs.existsSync(destAbsPath)) {
    const existing = fs.readFileSync(destAbsPath);
    const incoming = fs.readFileSync(srcPath);
    if (existing.equals(incoming)) {
      // Mesmo arquivo, ok
    }
    // Deixar sobrescrever — é um arquivo novo da expansão
  }

  fs.copyFileSync(srcPath, destAbsPath);
  downloadMap[p.name] = pair.file;

  finalMapping.push({
    piece: p.name,
    layer: p.layer,
    srcFile: pair.file,
    destRelPath,
    styles: p.styles,
    cut: p.cut,
    details: p.details,
    materials: p.materials,
    hardware: p.hardware,
  });
}

console.log(`Copiadas: ${finalMapping.length} imagens para assets/wardrobe/.`);

fs.writeFileSync('download_map.json', JSON.stringify(downloadMap, null, 2), 'utf8');

// ── 5. ATUALIZAR wardrobe-db.js ───────────────────────────────────────────────
let dbContent = fs.readFileSync('wardrobe-db.js', 'utf8');

// Helper para escapar aspas simples nos campos
function esc(s) { return (s || '').replace(/'/g, "\\'"); }

// Agrupar por camada
const byLayer = {};
for (const m of finalMapping) {
  if (!byLayer[m.layer]) byLayer[m.layer] = [];
  byLayer[m.layer].push(m);
}

// Para cada camada, gerar o JS dos novos itens e injetar ANTES do fechamento de `items: [...]` da camada
for (const [layerKey, items] of Object.entries(byLayer)) {
  if (layerKey === 'accessories') continue; // tratado separado abaixo

  // Encontrar o final do array items da camada
  // Pattern: buscar "  layerKey: {" no db
  const layerHeaderPattern = `  ${layerKey}: {`;
  const layerStart = dbContent.indexOf(layerHeaderPattern);
  if (layerStart === -1) {
    console.warn(`Camada ${layerKey} não encontrada no DB!`);
    continue;
  }

  // Encontrar o fechamento do items: [ ... ] desta camada
  const itemsArrayStart = dbContent.indexOf('items: [', layerStart);
  if (itemsArrayStart === -1) continue;

  // Encontrar o fechamento do array items (balanceando colchetes)
  let depth = 0;
  let pos = itemsArrayStart + 7; // depois de "items: "
  while (pos < dbContent.length) {
    if (dbContent[pos] === '[') depth++;
    else if (dbContent[pos] === ']') {
      depth--;
      if (depth === 0) break;
    }
    pos++;
  }

  // pos agora aponta para o ] de fechamento de items
  const insertionPoint = pos; // inserir ANTES do ]

  // Gerar JS das novas peças
  let newItemsJS = '';
  for (const m of items) {
    const stylesJS = m.styles.map(s => `'${esc(s)}'`).join(', ');
    const matsJS = (m.materials || []).map(s => `'${esc(s)}'`).join(', ');
    const hwJS = (m.hardware || []).map(s => `'${esc(s)}'`).join(', ');
    newItemsJS += `
      { name: '${esc(m.piece)}', image: '${m.destRelPath}', cut: '${esc(m.cut)}', details: '${esc(m.details)}', recommendedMaterials: [${matsJS}], hardware: [${hwJS}], styles: [${stylesJS}] },`;
  }

  dbContent = dbContent.slice(0, insertionPoint) + newItemsJS + '\n    ' + dbContent.slice(insertionPoint);
  console.log(`  → ${layerKey}: +${items.length} peças inseridas.`);
}

// ── 6. ADICIONAR A NOVA CAMADA accessories NO BANCO ──────────────────────────
const accessoryItems = byLayer['accessories'] || [];
let accItemsJS = '';
for (const m of accessoryItems) {
  const stylesJS = m.styles.map(s => `'${esc(s)}'`).join(', ');
  const matsJS = (m.materials || []).map(s => `'${esc(s)}'`).join(', ');
  const hwJS = (m.hardware || []).map(s => `'${esc(s)}'`).join(', ');
  accItemsJS += `
      { name: '${esc(m.piece)}', image: '${m.destRelPath}', cut: '${esc(m.cut)}', details: '${esc(m.details)}', recommendedMaterials: [${matsJS}], hardware: [${hwJS}], styles: [${stylesJS}] },`;
}

const accLayerJS = `
    accessories: {
      id: 'accessories',
      label: 'Joias & Acessórios',
      icon: '💍',
      order: 10,
      desc: 'Joias, cintos, lenços, gravatas e detalhes que fecham o figurino.',
      items: [${accItemsJS}
      ]
    },`;

// Inserir ANTES de `  materials:` no banco
const materialsPos = dbContent.indexOf('\n    materials:');
if (materialsPos !== -1) {
  dbContent = dbContent.slice(0, materialsPos) + accLayerJS + dbContent.slice(materialsPos);
  console.log(`  → accessories: +${accessoryItems.length} peças (nova camada criada).`);
}

fs.writeFileSync('wardrobe-db.js', dbContent, 'utf8');
console.log('wardrobe-db.js atualizado com sucesso!');
