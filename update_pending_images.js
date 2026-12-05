const fs = require('fs');

let db = fs.readFileSync('wardrobe-db.js', 'utf8');

// 1. Limpar imagem do Arnês de Coxa
const arnesTarget = "name: 'Arnês de Coxa e Suspensórios (Thigh Garter Harness)',\n          image: 'assets/wardrobe/bottoms/arnes_coxa_suspensorios.jpg',";
const arnesReplacement = "name: 'Arnês de Coxa e Suspensórios (Thigh Garter Harness)',\n          image: '',";

if (db.includes(arnesTarget)) {
  db = db.replace(arnesTarget, arnesReplacement);
  console.log('Arnês de coxa desvinculado com sucesso!');
} else {
  console.log('Target arnes nao encontrado diretamente, usando regex');
  db = db.replace(
    /(name:\s*'Arnês de Coxa e Suspensórios \(Thigh Garter Harness\)',\s*image:\s*)'assets\/wardrobe\/bottoms\/arnes_coxa_suspensorios\.jpg'/,
    "$1''"
  );
}

// 2. Limpar imagem do Top de Rede / Manga Longa Fishnet
db = db.replace(
  /(name:\s*'Top de Rede \/ Manga Longa Fishnet',\s*image:\s*)'assets\/wardrobe\/base_layer\/fishnet_losangos_largos\.jpg'/,
  "$1''"
);
console.log('Top de Rede desvinculado!');

// 3. Limpar imagem da Malha Arrastão Fishnet Punk/Grunge
db = db.replace(
  /(name:\s*'Malha Arrastão Fishnet Punk\/Grunge \(Losangos Largos\)',\s*image:\s*)'assets\/wardrobe\/base_layer\/fishnet_losangos_largos\.jpg'/,
  "$1''"
);
console.log('Malha Arrastão Punk desvinculada!');

fs.writeFileSync('wardrobe-db.js', db, 'utf8');

// 4. Deletar imagem antiga do disco se existir
const imgPath = 'assets/wardrobe/base_layer/fishnet_losangos_largos.jpg';
if (fs.existsSync(imgPath)) {
  fs.unlinkSync(imgPath);
  console.log('Arquivo fishnet_losangos_largos.jpg removido do disco!');
}
const arnesImgPath = 'assets/wardrobe/bottoms/arnes_coxa_suspensorios.jpg';
if (fs.existsSync(arnesImgPath)) {
  fs.unlinkSync(arnesImgPath);
  console.log('Arquivo arnes_coxa_suspensorios.jpg removido do disco!');
}
