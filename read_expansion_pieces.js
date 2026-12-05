// read_expansion_pieces.js
'use strict';
const fs = require('fs');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');

// Injetar WARDROBE_DATABASE como global para o arquivo de expansão não quebrar no auto-merge
global.WARDROBE_DATABASE = WARDROBE_DATABASE;

// Ler o código e reescrever os `const` problemáticos como `var` para ficar acessível via eval no módulo
let code = fs.readFileSync('C:/Users/goade/Downloads/out. 13 - 14_26/novas_pecas_wardrobe.js', 'utf8');

// Substituir `const NEW_WARDROBE_` por `global.NWP_` para expor
code = code
  .replace(/const NEW_WARDROBE_LAYER_DEFS\s*=/g, 'global.NEW_WARDROBE_LAYER_DEFS =')
  .replace(/const NEW_WARDROBE_PIECES\s*=/g, 'global.NEW_WARDROBE_PIECES =');

// Executar em contexto deste módulo usando Function
const fn = new Function('require', 'global', 'WARDROBE_DATABASE', code);
fn(require, global, WARDROBE_DATABASE);

const pieces = global.NEW_WARDROBE_PIECES;
const layers = Object.keys(pieces);
let total = 0;
for (const k of layers) {
  const n = pieces[k].length;
  total += n;
  if (k === 'accessories') {
    console.log('accessories (' + n + '):', JSON.stringify(pieces[k].map(i => i.name), null, 2));
  } else {
    console.log(k + ': ' + n);
  }
}
console.log('TOTAL EXPANSION:', total);
