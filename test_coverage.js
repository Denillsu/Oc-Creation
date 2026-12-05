'use strict';
const fs = require('fs');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');

const app = fs.readFileSync('app.js', 'utf8');
const idx = app.indexOf('FURRY_CLOTHING_DATABASE');
let depth = 0;
let pos = app.indexOf('{', idx);
while (pos < app.length) {
  if (app[pos] === '{') depth++;
  else if (app[pos] === '}') {
    depth--;
    if (depth === 0) break;
  }
  pos++;
}

const objStr = app.slice(app.indexOf('{', idx), pos + 1);
const furryDB = eval('(' + objStr + ')');

let totalSubstyles = 0;
let coveredSubstyles = 0;
const emptySubstyles = [];
const coverageMap = {};

const allItems = [];
Object.values(WARDROBE_DATABASE.layers).forEach(layer => {
  if (layer.items) allItems.push(...layer.items);
});

for (const [category, substyles] of Object.entries(furryDB)) {
  if (category === 'Natural / Pelagem') continue;
  coverageMap[category] = [];
  for (const sub of substyles) {
    totalSubstyles++;
    const key = sub.split('(')[0].trim().toLowerCase();
    const matches = allItems.filter(item => (item.styles || []).some(s => s.toLowerCase().includes(key)));
    coverageMap[category].push({ sub, count: matches.length });
    if (matches.length > 0) {
      coveredSubstyles++;
    } else {
      emptySubstyles.push({ category, sub });
    }
  }
}

console.log('========================================================');
console.log('RESULTADO DA AUDITORIA DE COBERTURA:');
console.log(`Total de peças ativas no banco: ${allItems.length}`);
console.log(`Sub-estilos cadastrados (exceto Natural): ${totalSubstyles}`);
console.log(`Sub-estilos com peças: ${coveredSubstyles}/${totalSubstyles} (${Math.round(coveredSubstyles/totalSubstyles*100)}%)`);
console.log('========================================================');

if (emptySubstyles.length > 0) {
  console.log(`Sub-estilos sem nenhuma peça (${emptySubstyles.length}):`);
  emptySubstyles.forEach(e => console.log(` - [${e.category}] ${e.sub}`));
} else {
  console.log('PERFEITO: 100% dos sub-estilos possuem peças associadas!');
}

console.log('\nTop 5 sub-estilos com mais peças:');
const allSubList = [];
Object.values(coverageMap).forEach(arr => allSubList.push(...arr));
allSubList.sort((a, b) => b.count - a.count);
allSubList.slice(0, 5).forEach(s => console.log(` - ${s.sub.split('(')[0].trim()}: ${s.count} peças`));

console.log('\nSub-estilos com menos peças (mínimo):');
allSubList.slice(-5).forEach(s => console.log(` - ${s.sub.split('(')[0].trim()}: ${s.count} peças`));
