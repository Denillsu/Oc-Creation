const fs = require('fs');

const imageUpdates = {
  // Baby Tees
  'Baby Tee Pop Y2K (Borboleta & Strass)': 'assets/wardrobe/base_layer/baby_tee_pop_y2k.jpg',
  'Baby Tee Grunge Desgastada (Garment-Dyed)': 'assets/wardrobe/base_layer/baby_tee_grunge.jpg',
  'Baby Tee Kawaii J-Fashion': 'assets/wardrobe/base_layer/baby_tee_kawaii.jpg',
  'Baby Tee Minimalista Lisa': 'assets/wardrobe/base_layer/baby_tee_minimalista.jpg',

  // Corsets
  'Corset Gothic Victorian (Overbust Brocado)': 'assets/wardrobe/base_layer/corset_overbust_brocado.jpg',
  'Corset Punk com Tachas e Ilhoses': 'assets/wardrobe/base_layer/corset_punk_tachas.jpg',
  'Corset Romântico Rococó (Cetim & Laços)': 'assets/wardrobe/base_layer/corset_romantico_rococo.jpg',
  'Corset Y2K Metálico (Waist Cincher Futurista)': 'assets/wardrobe/base_layer/corset_y2k_metalico.jpg',
  'Corset Tático Techwear (Painéis Geométricos)': 'assets/wardrobe/base_layer/corset_tatico_techwear.jpg',
  'Corset Dark Academia (Brocado Sobre Camisa)': 'assets/wardrobe/base_layer/corset_dark_academia.jpg',

  // Regatas
  'Regata Canelada Y2K Colorida (Cropped Ringer)': 'assets/wardrobe/base_layer/regata_y2k_ringer.jpg',
  'Regata Canelada Minimalista (Essential Tank)': 'assets/wardrobe/base_layer/regata_minimalista.jpg',
  'Regata Gorpcore Racerback Técnica': 'assets/wardrobe/base_layer/regata_gorpcore_racerback.jpg',
  'Regata Canelada Office Siren (Decote Quadrado)': 'assets/wardrobe/base_layer/regata_office_siren.jpg',
  'Regata Canelada Soft Girl (Alças Delicadas)': 'assets/wardrobe/base_layer/regata_minimalista.jpg', // ou reutilizar

  // Blusas Vitorianas
  'Blusa Vitoriana Clássica (Victorian Revival)': 'assets/wardrobe/base_layer/blusa_vitoriana_classica.jpg',
  'Blusa Vitoriana Gótica (Renda Preta)': 'assets/wardrobe/base_layer/blusa_vitoriana_gotica.jpg',
  'Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)': 'assets/wardrobe/base_layer/blusa_vitoriana_steampunk.jpg',
  'Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço)': 'assets/wardrobe/base_layer/blusa_vitoriana_jirai_kei.jpg',

  // Gola Alta
  'Blusa de Gola Alta Ajustada (Turtleneck)': 'assets/wardrobe/base_layer/gola_alta_slim_office.jpg',
  'Gola Alta Slim Fit Office (Mock Neck / Turtleneck)': 'assets/wardrobe/base_layer/gola_alta_slim_office.jpg',
  'Gola Alta Dark Academia (Tricô Terroso)': 'assets/wardrobe/base_layer/gola_alta_dark_academia.jpg',
  'Gola Alta Mesh Transparente Goth (Second Skin)': 'assets/wardrobe/base_layer/gola_alta_mesh_goth.jpg',

  // Camisetas de Banda
  'Camiseta de Banda Vintage Grunge (Band Tee)': 'assets/wardrobe/base_layer/band_tee_grunge_vintage.jpg',
  'Camiseta de Banda Oversized Streetwear (Heavyweight)': 'assets/wardrobe/base_layer/band_tee_oversized_streetwear.jpg',
  'Baby Band Tee Y2K Cropped (Logotipo com Strass)': 'assets/wardrobe/base_layer/baby_band_tee_y2k.jpg',

  // Tops Assimétricos
  'Top Assimétrico Techwear (Alça Única Diagonal)': 'assets/wardrobe/base_layer/top_assimetrico_techwear.jpg',
  'Top Assimétrico Avant-Garde Escultural': 'assets/wardrobe/base_layer/top_assimetrico_avantgarde.jpg',
  'Top Assimétrico Clubwear Y2K (Cutouts & Lurex)': 'assets/wardrobe/base_layer/top_assimetrico_clubwear_y2k.jpg',

  // Bodys
  'Body de Manga Longa Minimalista': 'assets/wardrobe/base_layer/body_manga_longa_minimalista.jpg',
  'Body Balletcore de Manga Longa': 'assets/wardrobe/base_layer/body_balletcore_manga_longa.jpg',
  'Body Mesh / Arrastão Goth (Transparente)': 'assets/wardrobe/base_layer/body_mesh_goth.jpg',

  // Fishnet & Redes
  'Top de Rede / Manga Longa Fishnet': 'assets/wardrobe/base_layer/fishnet_losangos_largos.jpg',
  'Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)': 'assets/wardrobe/base_layer/fishnet_losangos_largos.jpg',
  'Rede Técnica Geométrica Techwear (Spacer Mesh)': 'assets/wardrobe/base_layer/rede_tecnica_spacer_mesh.jpg'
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
console.log('Total de tops atualizados com imagem:', updated);
