const fs = require('fs');

const imageUpdates = {
  // 1. Camisa Social (4)
  'Camisa Social Office Siren (Slim Fitted)': 'assets/wardrobe/midlayer/camisa_social_office_siren.jpg',
  'Camisa Social Dark Academia (Oxford Button-Down)': 'assets/wardrobe/midlayer/camisa_social_dark_academia.jpg',
  'Camisa Social Minimalista (Carcela Oculta)': 'assets/wardrobe/midlayer/camisa_social_minimalista.jpg',
  'Camisa Social Punk Desconstruída (Alfinetes & Rasgos)': 'assets/wardrobe/midlayer/camisa_social_punk.jpg',

  // 2. Camisa de Flanela (4)
  'Camisa de Flanela Grunge (Buffalo Check)': 'assets/wardrobe/midlayer/camisa_flanela_grunge.jpg',
  'Camisa de Flanela Workwear Reforçada': 'assets/wardrobe/midlayer/camisa_flanela_workwear.jpg',
  'Camisa de Flanela Técnica Gorpcore': 'assets/wardrobe/midlayer/camisa_flanela_gorpcore.jpg',
  'Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave)': 'assets/wardrobe/midlayer/camisa_flanela_cottagecore.jpg',

  // 3. Camisa de Futebol (2)
  'Camisa de Futebol Retrô Blokecore (Classic Jersey)': 'assets/wardrobe/midlayer/camisa_futebol_blokecore.jpg',
  'Camisa de Futebol Retrô Y2K (Jacquard Geométrico)': 'assets/wardrobe/midlayer/camisa_futebol_y2k.jpg',

  // 4. Track Jacket (2)
  'Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)': 'assets/wardrobe/midlayer/track_jacket_retro_sportswear.jpg',
  'Track Jacket Color-Block Streetwear Y2K': 'assets/wardrobe/midlayer/track_jacket_colorblock_y2k.jpg',

  // 5. Wrap Cardigan (2)
  'Cardigã Transpassado Balletcore (Ballet Wrap Cardigan)': 'assets/wardrobe/midlayer/cardiga_wrap_balletcore.jpg',
  'Cardigã Transpassado Dark Academia (Lã Merino)': 'assets/wardrobe/midlayer/cardiga_wrap_dark_academia.jpg',

  // 6. Bata Boêmia (2)
  'Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse)': 'assets/wardrobe/midlayer/bata_boemia_festival.jpg',
  'Bata Boêmia Gótica (Chiffon Preto & Renda)': 'assets/wardrobe/midlayer/bata_boemia_gotica.jpg',

  // 7. Suéter Trançado (2)
  'Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)': 'assets/wardrobe/midlayer/sueter_fisherman_tradicional.jpg',
  'Suéter Trançado Oversized Dark Academia (Cable-Knit Preppy)': 'assets/wardrobe/midlayer/sueter_oversized_dark_academia.jpg'
};

let db = fs.readFileSync('wardrobe-db.js', 'utf8');
let updated = 0;

for (const [name, imgPath] of Object.entries(imageUpdates)) {
  const needle = `name: '${name}',`;
  const idx = db.indexOf(needle);
  if (idx !== -1) {
    const after = db.indexOf("image: '", idx);
    const end = db.indexOf("',", after);
    if (after !== -1 && end !== -1 && after - idx < 120) {
      db = db.slice(0, after + 8) + imgPath + db.slice(end);
      updated++;
    } else {
      console.log('Não localizou campo image para:', name);
    }
  } else {
    console.log('Não localizou nome:', name);
  }
}

fs.writeFileSync('wardrobe-db.js', db, 'utf8');
console.log('Total de midlayer atualizados com imagem:', updated);
