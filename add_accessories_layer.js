/**
 * add_accessories_layer.js
 * Adiciona a camada `accessories` com as 32 peças ao wardrobe-db.js.
 * As imagens já foram copiadas pelo integrate_expansion.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');
global.WARDROBE_DATABASE = WARDROBE_DATABASE;

// Ler as 32 peças de accessories do arquivo de expansão
let code = fs.readFileSync('C:/Users/goade/Downloads/out. 13 - 14_26/novas_pecas_wardrobe.js', 'utf8');
code = code
  .replace(/const NEW_WARDROBE_LAYER_DEFS\s*=/g, 'global.NEW_WARDROBE_LAYER_DEFS =')
  .replace(/const NEW_WARDROBE_PIECES\s*=/g, 'global.NEW_WARDROBE_PIECES =');
const fn = new Function('require', 'global', 'WARDROBE_DATABASE', code);
fn(require, global, WARDROBE_DATABASE);
const accPieces = global.NEW_WARDROBE_PIECES.accessories;

// Ler o mapa de download para saber o nome original de cada arquivo
const downloadMap = JSON.parse(fs.readFileSync('download_map.json', 'utf8'));

// Ler lista real de arquivos em assets/wardrobe/accessories/
const accDir = 'assets/wardrobe/accessories';
const existingFiles = fs.existsSync(accDir) ? fs.readdirSync(accDir) : [];

function esc(s) { return (s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }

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

// Para cada peça de accessories, descobrir se a imagem já foi copiada
let accItemsJS = '';
let copiedCount = 0;
let missingCount = 0;

const srcDir = 'C:/Users/goade/Downloads/out. 13 - 14_26';
const allSrcFiles = fs.readdirSync(srcDir).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));

for (const piece of accPieces) {
  const destFilename = toSnakeCase(piece.name) + '.jpg';
  const destRelPath = `assets/wardrobe/accessories/${destFilename}`;
  const destAbsPath = path.join(accDir, destFilename);

  // Verificar se a imagem já existe
  let imagePath = destRelPath;
  if (!fs.existsSync(destAbsPath)) {
    // Tentar copiar agora
    // Procurar no srcDir
    const nameNorm = piece.name.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
    const nameWords = nameNorm.split(' ').filter(w => w.length > 2);

    let bestFile = null;
    let bestScore = 0;

    for (const f of allSrcFiles) {
      const fBase = f.replace(/_[0-9]{14}[^.]*\.jpg$/i, '').replace(/\.jpg$/i, '').toLowerCase().replace(/[^a-z0-9]/g, ' ');
      let score = 0;
      nameWords.forEach(w => {
        if (fBase.includes(w)) score += 10;
      });
      if (score > bestScore) { bestScore = score; bestFile = f; }
    }

    if (bestFile && bestScore > 0) {
      if (!fs.existsSync(accDir)) fs.mkdirSync(accDir, { recursive: true });
      fs.copyFileSync(path.join(srcDir, bestFile), destAbsPath);
      console.log(`  COPIADO: ${piece.name} <- ${bestFile}`);
      copiedCount++;
    } else {
      console.warn(`  AVISO: sem imagem para ${piece.name}`);
      imagePath = '';
      missingCount++;
    }
  } else {
    copiedCount++;
  }

  const stylesJS = piece.styles.map(s => `'${esc(s)}'`).join(', ');
  accItemsJS += `
      { name: '${esc(piece.name)}', image: '${imagePath}', cut: '${esc(piece.cut)}', details: '${esc(piece.details)}', recommendedMaterials: [], hardware: [], styles: [${stylesJS}] },`;
}

console.log(`\nItens: ${accPieces.length} | Imagens OK: ${copiedCount} | Sem imagem: ${missingCount}`);

// Construir o bloco da camada accessories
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

// Inserir no wardrobe-db.js ANTES de `    materials:`
let dbContent = fs.readFileSync('wardrobe-db.js', 'utf8');

if (dbContent.includes('accessories:')) {
  console.log('AVISO: camada accessories já existe no DB! Abortando para não duplicar.');
  process.exit(0);
}

const insertAt = dbContent.indexOf('\n  materials:');
if (insertAt === -1) {
  console.error('Não encontrei "    materials:" no wardrobe-db.js!');
  process.exit(1);
}

dbContent = dbContent.slice(0, insertAt) + accLayerJS + dbContent.slice(insertAt);
fs.writeFileSync('wardrobe-db.js', dbContent, 'utf8');
console.log('\nCamada accessories inserida com sucesso no wardrobe-db.js!');
