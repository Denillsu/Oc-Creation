const fs = require('fs');

const imageUpdates = {
  'Bomber MA-1 Militar Clássico': 'assets/wardrobe/outerwear/bomber_ma1_militar.jpg',
  'Bomber Satin Acetinado Y2K': 'assets/wardrobe/outerwear/bomber_satin_y2k.jpg',
  'Bomber Oversized Streetwear': 'assets/wardrobe/outerwear/bomber_oversized_streetwear.jpg',
  'Bomber de Couro Elegante (Leather Bomber)': 'assets/wardrobe/outerwear/bomber_couro_elegante.jpg',

  'Jaqueta Jeans Trucker Clássica (Classic Trucker)': 'assets/wardrobe/outerwear/jeans_trucker_classica.jpg',
  'Jaqueta Jeans Cropped Y2K (Cropped Trucker)': 'assets/wardrobe/outerwear/jeans_cropped_y2k.jpg',
  'Jaqueta Jeans Oversized Grunge': 'assets/wardrobe/outerwear/jeans_oversized_grunge.jpg',
  'Jaqueta Jeans Distressed Punk (Acid Wash)': 'assets/wardrobe/outerwear/jeans_distressed_punk.jpg',
  'Jaqueta Jeans Customizada com Patches (Embellished Denim)': 'assets/wardrobe/outerwear/jeans_customizada_patches.jpg',

  'Jaqueta Biker Perfecto Clássica': 'assets/wardrobe/outerwear/biker_perfecto_classica.jpg',
  'Jaqueta Biker Minimalista (Minimal Biker)': 'assets/wardrobe/outerwear/biker_minimalista.jpg',
  'Jaqueta Biker Cropped Envernizada Y2K': 'assets/wardrobe/outerwear/biker_cropped_envernizada.jpg',
  'Jaqueta Biker Oversized Dark (Distressed Leather)': 'assets/wardrobe/outerwear/biker_oversized_dark.jpg',

  'Jaqueta Varsity / Letterman Tradicional': 'assets/wardrobe/outerwear/varsity_tradicional.jpg',
  'Jaqueta Varsity Monocromática Streetwear': 'assets/wardrobe/outerwear/varsity_monocromatica.jpg',
  'Jaqueta Varsity Oversized Hip-Hop': 'assets/wardrobe/outerwear/varsity_oversized_hiphop.jpg',
  'Jaqueta Varsity Kawaii Decorada': 'assets/wardrobe/outerwear/varsity_kawaii_decorada.jpg',

  'Harrington Clássica Mod': 'assets/wardrobe/outerwear/harrington_classica_mod.jpg',
  'Harrington Boxy Minimalista Streetwear': 'assets/wardrobe/outerwear/harrington_boxy_minimalista.jpg',
  'Harrington Color-block Retrô Sportswear': 'assets/wardrobe/outerwear/harrington_colorblock_retro.jpg',

  'Field Jacket Militar M-65 Clássica': 'assets/wardrobe/outerwear/field_m65_militar.jpg',
  'Field Jacket Gorpcore Técnica': 'assets/wardrobe/outerwear/field_gorpcore_tecnica.jpg',
  'Field Jacket Techwear Angular': 'assets/wardrobe/outerwear/field_techwear_angular.jpg',
  'Field Jacket Soft Workwear Heritage': 'assets/wardrobe/outerwear/field_soft_workwear.jpg',

  'Chore Jacket Workwear Clássica (French Workwear)': 'assets/wardrobe/outerwear/chore_workwear_classica.jpg',
  'Chore Jacket Japanese Workwear (Sashiko)': 'assets/wardrobe/outerwear/chore_japanese_sashiko.jpg',
  'Chore Jacket Gorpcore Híbrida': 'assets/wardrobe/outerwear/chore_gorpcore_hibrida.jpg',
  'Chore Jacket Minimalista Contemporânea': 'assets/wardrobe/outerwear/chore_minimalista.jpg',

  'Parka Military Fishtail (M-51 Mod)': 'assets/wardrobe/outerwear/parka_fishtail_m51.jpg',
  'Parka de Expedição Polar (Expedition Parka)': 'assets/wardrobe/outerwear/parka_expedicao_polar.jpg',
  'Parka Minimalista Urbana (Quiet Luxury)': 'assets/wardrobe/outerwear/parka_minimalista_urbana.jpg',
  'Parka Fashion Oversized Experimental': 'assets/wardrobe/outerwear/parka_fashion_experimental.jpg',

  'Corta-Vento Retrô Colorblock 80s/90s': 'assets/wardrobe/outerwear/cortavento_retro_colorblock.jpg',
  'Shell Técnica Gorpcore 3L (Hardshell)': 'assets/wardrobe/outerwear/shell_gorpcore_3l.jpg',
  'Shell Techwear Assimétrica (Ninja Shell)': 'assets/wardrobe/outerwear/shell_techwear_assimetrica.jpg',
  'Shell Técnica Minimalista Athleisure': 'assets/wardrobe/outerwear/shell_tecnica_minimalista.jpg',

  'Puffer Curta Y2K (Short Puffer)': 'assets/wardrobe/outerwear/puffer_curta_y2k.jpg',
  'Puffer Oversized Streetwear (Edredom)': 'assets/wardrobe/outerwear/puffer_oversized_edredom.jpg',
  'Puffer Metalizada Futurista (Metallic Puffer)': 'assets/wardrobe/outerwear/puffer_metalizada_futurista.jpg',
  'Puffer Técnica de Expedição': 'assets/wardrobe/outerwear/puffer_tecnica_expedicao.jpg',
  'Puffer Minimalista Escandinava': 'assets/wardrobe/outerwear/puffer_minimalista_escandinava.jpg',

  'Jaqueta Matelassada Diamond Quilt Country': 'assets/wardrobe/outerwear/quilted_diamond_country.jpg',
  'Sobretudo Matelassado Oversized (Quilted Coat)': 'assets/wardrobe/outerwear/quilted_oversized_coat.jpg',
  'Jaqueta Matelassada Cetim Y2K Boudoir': 'assets/wardrobe/outerwear/quilted_cetim_boudoir.jpg',
  'Jaqueta Matelassada Patchwork Boho': 'assets/wardrobe/outerwear/quilted_patchwork_boho.jpg',

  'Fleece Técnico Gorpcore (Polartec)': 'assets/wardrobe/outerwear/fleece_tecnico_gorpcore.jpg',
  'Sherpa Creme Cottagecore (Sherpa Jacket)': 'assets/wardrobe/outerwear/sherpa_creme_cottagecore.jpg',
  'Fleece Colorido Estampado Y2K': 'assets/wardrobe/outerwear/fleece_colorido_y2k.jpg',
  'Sherpa com Painéis de Sarja Workwear': 'assets/wardrobe/outerwear/sherpa_paineis_sarja.jpg',

  'Blazer de Alfaiataria Estruturado (Tailored Blazer)': 'assets/wardrobe/outerwear/blazer_alfaiataria_estruturado.jpg',
  'Blazer Oversized Andrógino': 'assets/wardrobe/outerwear/blazer_oversized_androgino.jpg',
  'Blazer Cropped Contemporâneo': 'assets/wardrobe/outerwear/blazer_cropped_contemporaneo.jpg',
  'Blazer Double-Breasted de Poder': 'assets/wardrobe/outerwear/blazer_double_breasted_poder.jpg',
  'Blazer Soft Desestruturado (Soft Blazer)': 'assets/wardrobe/outerwear/blazer_soft_desestruturado.jpg',

  'Trench Coat Clássico Bege (Gabardine Tradicional)': 'assets/wardrobe/outerwear/trench_classico_bege.jpg',
  'Trench Coat Oversized Fluido (Dramático)': 'assets/wardrobe/outerwear/trench_oversized_fluido.jpg',
  'Trench Coat de Couro Dark (Leather Trench)': 'assets/wardrobe/outerwear/trench_couro_dark.jpg',
  'Trench Coat Cropped Urbano': 'assets/wardrobe/outerwear/trench_cropped_urbano.jpg',
  'Tech Trench Futurista Impermeável': 'assets/wardrobe/outerwear/trench_tech_impermeavel.jpg',

  'Sobretudo de Alfaiataria Clássico (Tailored Overcoat)': 'assets/wardrobe/outerwear/sobretudo_alfaiataria_classico.jpg',
  'Sobretudo de Lã Oversized (Wool Coat)': 'assets/wardrobe/outerwear/sobretudo_la_oversized.jpg',
  'Wrap Coat Elegante (Casaco Robe Wrap)': 'assets/wardrobe/outerwear/wrap_coat_elegante.jpg',
  'Sobretudo Double-Breasted Militar (Peacoat)': 'assets/wardrobe/outerwear/sobretudo_peacoat_militar.jpg',
  'Cocoon Coat Esculpido Avant-Garde': 'assets/wardrobe/outerwear/cocoon_coat_esculpido.jpg',

  'Duffle Coat Tradicional Britânico': 'assets/wardrobe/outerwear/duffle_tradicional_britanico.jpg',
  'Duffle Coat Minimalista Contemporâneo': 'assets/wardrobe/outerwear/duffle_minimalista_contemporaneo.jpg',
  'Duffle Coat Kawaii Curto e Amplo': 'assets/wardrobe/outerwear/duffle_kawaii_curto.jpg',
  'Duffle Coat Oversized Dark Academia': 'assets/wardrobe/outerwear/duffle_oversized_dark_academia.jpg'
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
console.log('Total de casacos/jaquetas atualizados com imagem:', updated);
