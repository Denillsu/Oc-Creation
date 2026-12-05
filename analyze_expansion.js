const fs = require('fs');
const path = require('path');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');
global.WARDROBE_DATABASE = WARDROBE_DATABASE;

const dir = 'C:/Users/goade/Downloads/out. 13 - 14_26';
const files = fs.readdirSync(dir);
const imgFiles = files.filter(f => f.endsWith('.jpg') || f.endsWith('.png'));

let code = fs.readFileSync(path.join(dir, 'novas_pecas_wardrobe.js'), 'utf8');
code = code.replace(/const NEW_WARDROBE_/g, 'global.NEW_WARDROBE_');
eval(code);

const allPieces = [];
for (const [layer, items] of Object.entries(global.NEW_WARDROBE_PIECES)) {
  items.forEach(item => allPieces.push({ layer, name: item.name }));
}

console.log('Total peças:', allPieces.length);
console.log('Total imagens:', imgFiles.length);

function norm(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

const matched = [];
const unmatchedPieces = [];
const usedImgs = new Set();

for (const p of allPieces) {
  const pNorm = norm(p.name);
  const pWords = pNorm.split(' ').filter(w => w.length > 2);
  
  let bestImg = null;
  let bestScore = 0;
  
  for (const img of imgFiles) {
    if (usedImgs.has(img)) continue;
    const imgBase = img.replace(/_[0-9]{14}.*\.jpg$/i, '').replace(/\.jpg$/i, '');
    const imgNorm = norm(imgBase);
    
    if (imgNorm === pNorm) {
      bestScore = 1000;
      bestImg = img;
      break;
    }
    
    let score = 0;
    const imgWords = imgNorm.split(' ').filter(w => w.length > 2);
    pWords.forEach(pw => {
      if (imgWords.some(iw => iw === pw)) score += 3;
      else if (imgWords.some(iw => iw.startsWith(pw) || pw.startsWith(iw))) score += 2;
      else if (imgNorm.includes(pw)) score += 1;
    });
    
    if (score > bestScore) {
      bestScore = score;
      bestImg = img;
    }
  }
  
  if (bestImg && bestScore >= 2) {
    matched.push({ piece: p.name, layer: p.layer, img: bestImg, score: bestScore });
    usedImgs.add(bestImg);
  } else {
    unmatchedPieces.push({ piece: p.name, layer: p.layer, bestImg, bestScore });
  }
}

console.log('Total matched:', matched.length);
console.log('Total unmatched pieces:', unmatchedPieces.length);
console.log('Total unused images:', imgFiles.length - usedImgs.size);

if (unmatchedPieces.length > 0) {
  console.log('\nUnmatched pieces:');
  unmatchedPieces.forEach(u => console.log('  - ' + u.piece + ' (' + u.layer + ') [best: ' + u.bestImg + ', score: ' + u.bestScore + ']'));
  
  const unusedList = imgFiles.filter(img => !usedImgs.has(img));
  console.log('\nUnused images:');
  unusedList.forEach(u => console.log('  - ' + u));
}
