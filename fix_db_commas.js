/**
 * fix_db_commas.js
 * Corrige o problema de vírgulas faltando entre itens de arrays no wardrobe-db.js
 * Regra: quando encontrar  }  seguido (com apenas espaço/newline) de {  dentro de um array de items,
 * inserir vírgula se não houver uma.
 */
'use strict';
const fs = require('fs');

let content = fs.readFileSync('wardrobe-db.js', 'utf8');

// Regex: } seguido de espaço/newlines e depois {
// Garante que seja uma transição objeto→objeto dentro do array
const before = content.length;
content = content.replace(/\}\s*\n(\s*)\{/g, (match, indent) => {
  return '},\n' + indent + '{';
});

// Também corrigir casos onde já há vírgula duplicada: },  ,
content = content.replace(/},\s*,/g, '},');

const after = content.length;
fs.writeFileSync('wardrobe-db.js', content, 'utf8');
console.log('Fix concluído. Antes:', before, 'bytes | Depois:', after, 'bytes');
