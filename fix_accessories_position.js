/**
 * fix_accessories_position.js
 * Remove o bloco accessories que foi inserido fora do objeto layers
 * e o reinsere no lugar correto: dentro de layers{}, como última camada antes do fechamento.
 */
'use strict';
const fs = require('fs');

let db = fs.readFileSync('wardrobe-db.js', 'utf8');

// 1. Extrair e remover o bloco accessories que está fora de layers
const accStart = db.indexOf('\n    accessories: {');
if (accStart === -1) {
  console.error('Bloco accessories não encontrado!');
  process.exit(1);
}

// Encontrar o fim do bloco accessories (procurar o `},` que fecha o objeto da camada)
let depth = 0;
let pos = accStart + 1;
let accEnd = -1;
while (pos < db.length) {
  if (db[pos] === '{') depth++;
  else if (db[pos] === '}') {
    depth--;
    if (depth === 0) { accEnd = pos; break; }
  }
  pos++;
}
// accEnd aponta para o } final do objeto accessories
// incluir a vírgula que vem depois se houver
let sliceEnd = accEnd + 1;
if (db[sliceEnd] === ',') sliceEnd++;

const accBlock = db.slice(accStart, sliceEnd);
console.log('Bloco extraído, comprimento:', accBlock.length, 'chars');
console.log('Início:', JSON.stringify(accBlock.slice(0, 60)));
console.log('Fim:', JSON.stringify(accBlock.slice(-60)));

// 2. Remover o bloco do lugar errado
db = db.slice(0, accStart) + db.slice(sliceEnd);

// 3. Encontrar o fechamento do objeto layers
const layersStart = db.indexOf('  layers: {');
let depth2 = 0;
let pos2 = layersStart + 10;
let layersClosePos = -1;
while (pos2 < db.length) {
  if (db[pos2] === '{') depth2++;
  else if (db[pos2] === '}') {
    depth2--;
    if (depth2 === 0) { layersClosePos = pos2; break; }
  }
  pos2++;
}

console.log('layers fecha em:', layersClosePos);
console.log('Contexto antes do close:', JSON.stringify(db.slice(layersClosePos - 80, layersClosePos + 10)));

// 4. Inserir o bloco accessories ANTES do } que fecha layers
// Garantir que tem vírgula no bloco (o extraído já deve ter ,)
const accBlockToInsert = accBlock.trim().endsWith(',') ? accBlock : accBlock + ',';

db = db.slice(0, layersClosePos) + accBlockToInsert + '\n  ' + db.slice(layersClosePos);

fs.writeFileSync('wardrobe-db.js', db, 'utf8');
console.log('\nReinserção concluída!');
