/**
 * generate_full_inventory.js
 * Versão aprimorada que inclui TODAS as peças do banco (483),
 * não apenas as do GROUPS_SCHEMA manual.
 * Para as peças sem schema manual, cria grupos automáticos por camada.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');

let downloadMap = {};
if (fs.existsSync('download_map.json')) {
  try { downloadMap = JSON.parse(fs.readFileSync('download_map.json', 'utf8')); } catch (e) {}
}

const LAYER_LABELS = {
  headwear: '💎 Cabeça & Chapéus (Headwear)',
  eyewear: '👓 Óculos & Visores (Eyewear)',
  gloves: '🧤 Luvas & Braços (Gloves)',
  bags: '👜 Bolsas & Mochilas (Bags)',
  outerwear: '🧥 Casacos & Jaquetas (Outerwear)',
  midlayer: '👔 Camada Intermediária (Midlayer)',
  baseLayer: '👕 Torso & Base (Base Layer)',
  bottoms: '👖 Parte Inferior (Bottoms)',
  footwearAndHosiery: '👟 Calçados & Meias (Footwear)',
  accessories: '💍 Joias & Acessórios (Accessories)',
};

let markdown = `# CONTROLE DE INVENTÁRIO — OC FORGE WARDROBE
> Gerado automaticamente em ${new Date().toISOString().slice(0, 10)}

`;

let totalPieces = 0;
let totalWithImage = 0;

// Sumário por camada
const summary = [];

for (const [layerKey, layer] of Object.entries(WARDROBE_DATABASE.layers)) {
  if (!layer.items) continue;

  const items = layer.items;
  const withImg = items.filter(i => i.image && i.image !== '' && fs.existsSync(i.image)).length;
  totalPieces += items.length;
  totalWithImage += withImg;

  summary.push({ label: LAYER_LABELS[layerKey] || layerKey, count: items.length, withImg });

  markdown += `## ${LAYER_LABELS[layerKey] || layerKey}\n\n`;
  markdown += `> ${withImg}/${items.length} com imagem\n\n`;
  markdown += `| # | Nome | Imagem | Arquivo Original | Estilos |\n`;
  markdown += `|---|------|:------:|------------------|---------|\n`;

  items.forEach((item, idx) => {
    const hasImg = item.image && item.image !== '' && fs.existsSync(item.image);
    const imgCell = hasImg ? '✅' : '⬜';
    const origFile = downloadMap[item.name] || '*(original)*';
    const stylesShort = (item.styles || []).slice(0, 3).map(s => s.split('(')[0].trim()).join(', ') + (item.styles && item.styles.length > 3 ? `... +${item.styles.length - 3}` : '');
    markdown += `| ${idx + 1} | ${item.name} | ${imgCell} | \`${origFile.slice(0, 40)}\` | ${stylesShort} |\n`;
  });

  markdown += '\n---\n\n';
}

// Sumário executivo no topo
const summaryTable = summary.map(s => `| ${s.label} | ${s.count} | ${s.withImg} | ${s.count - s.withImg} |`).join('\n');

const header = `## Sumário Executivo

| Camada | Total | Com Imagem | Pendentes |
|--------|------:|----------:|----------:|
${summaryTable}
| **TOTAL** | **${totalPieces}** | **${totalWithImage}** | **${totalPieces - totalWithImage}** |

---

`;

const finalDoc = markdown.replace('## Sumário', header + '## Sumário').replace('## 💎', header + '## 💎');

// Inserir header de sumário antes do primeiro ##
const finalFinal = markdown.split('\n').slice(0, 3).join('\n') + '\n\n' + header + markdown.split('\n').slice(3).join('\n');

fs.writeFileSync('CONTROLE_INVENTARIO_WARDROBE.md', finalFinal, 'utf8');
const brainPath = 'C:/Users/goade/.gemini/antigravity/brain/c4ea9039-303e-405a-920f-d3a0336094ee/CONTROLE_INVENTARIO_WARDROBE.md';
try { fs.writeFileSync(brainPath, finalFinal, 'utf8'); } catch (e) {}

console.log('Inventário completo gerado!');
console.log('Total de peças:', totalPieces);
console.log('Com imagem:', totalWithImage, `(${Math.round(totalWithImage/totalPieces*100)}%)`);
console.log('Pendentes:', totalPieces - totalWithImage);
