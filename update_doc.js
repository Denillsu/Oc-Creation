const fs = require('fs');

let doc = fs.readFileSync('CONTROLE_INVENTARIO_WARDROBE.md', 'utf8');

// 1. Resumo Executivo
doc = doc.replace(
  /\| \*\*Parte Inferior\*\* \| 7 subgrupos \| \*\*44\*\* \| \*\*4\*\* \| \*\*40\*\* \| \*\*9%\*\* \|/,
  '| **Parte Inferior** | 7 subgrupos | **44** | **44** | **0** | **100%** |'
);
doc = doc.replace(
  /\| \*\*Corpo Inteiro\*\* \| 2 subgrupos \| \*\*9\*\* \| \*\*3\*\* \| \*\*6\*\* \| \*\*33%\*\* \|/,
  '| **Corpo Inteiro** | 2 subgrupos | **9** | **9** | **0** | **100%** |'
);
doc = doc.replace(
  /\| \*\*TOTAL GERAL DE PEÇAS\*\* \| — \| \*\*235\*\* \| \*\*139\*\* \| \*\*96\*\* \| \*\*59%\*\* \|/,
  '| **TOTAL GERAL DE PEÇAS** | — | **235** | **185** | **50** | **79%** |'
);

// 2. Cabeçalhos
doc = doc.replace(
  '# 2. Parte Inferior — Bottoms — (4/44 com imagens)',
  '# 2. Parte Inferior — Bottoms — (44/44 com imagens)'
);
doc = doc.replace(
  '### ❌ Calças Jeans e Denim (0/4 com imagem)',
  '### ✅ Calças Jeans e Denim (4/4 com imagem)'
);
doc = doc.replace(
  '### ⚠️ Calças de Alfaiataria e Chinos (1/6 com imagem)',
  '### ✅ Calças de Alfaiataria e Chinos (6/6 com imagem)'
);
doc = doc.replace(
  '### ⚠️ Calças Cargo, Parachute e Técnicas (1/5 com imagem)',
  '### ✅ Calças Cargo, Parachute e Técnicas (5/5 com imagem)'
);
doc = doc.replace(
  '### ❌ Calças de Moletom, Couro e Outras (0/5 com imagem)',
  '### ✅ Calças de Moletom, Couro e Outras (5/5 com imagem)'
);
doc = doc.replace(
  '### ⚠️ Bermudas e Shorts (1/9 com imagem)',
  '### ✅ Bermudas e Shorts (9/9 com imagem)'
);
doc = doc.replace(
  '### ⚠️ Saias (Minissaias, Midi, Lápis, Tule e Cargo) (1/11 com imagem)',
  '### ✅ Saias (Minissaias, Midi, Lápis, Tule e Cargo) (11/11 com imagem)'
);
doc = doc.replace(
  '### ❌ Peças Híbridas de Quadril e Pernas (0/4 com imagem)',
  '### ✅ Peças Híbridas de Quadril e Pernas (4/4 com imagem)'
);
doc = doc.replace(
  '# 3. Corpo Inteiro — Full Body — (3/9 com imagens)',
  '# 3. Corpo Inteiro — Full Body — (9/9 com imagens)'
);
doc = doc.replace(
  '### ❌ Vestidos e Trajes Completos (0/6 com imagem)',
  '### ✅ Vestidos e Trajes Completos (6/6 com imagem)'
);

// Mapeamento de substituição para linhas das tabelas
const rowUpdates = [
  // Jeans
  {
    name: 'Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)',
    orig: 'Raw_indigo_disco_flare_jeans_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_jeans_flare_retro.jpg'
  },
  {
    name: 'Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)',
    orig: 'Flare_jeans_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_jeans_flare_y2k.jpg'
  },
  {
    name: 'Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)',
    orig: 'Blue_jeans_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_jeans_reta_normcore.jpg'
  },
  {
    name: 'Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)',
    orig: 'Grunge_90s_jeans_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_jeans_reta_grunge.jpg'
  },

  // Alfaiataria e Chinos
  {
    name: 'Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)',
    orig: 'Photograph_of_tailored_trousers_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_alfaiataria_office_siren.jpg'
  },
  {
    name: 'Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)',
    orig: 'Pleated_trousers_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_alfaiataria_wideleg.jpg'
  },
  {
    name: 'Calça Pantalona Palazzo Fluida Elegante',
    orig: 'Palazzo_pants_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_pantalona_palazzo.jpg'
  },
  {
    name: 'Calça Chino de Sarja Clássica (Preppy & Smart Casual)',
    orig: 'Chino_pants_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_chino_sarja.jpg'
  },
  {
    name: 'Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)',
    orig: 'Pleated_trousers_product_photograph_20261013105615_2.jpg',
    path: 'assets/wardrobe/bottoms/calca_escolar_plissada.jpg'
  },

  // Cargo, Parachute, Técnicas
  {
    name: 'Calça Cargo Utilitária Gorpcore (Joelhos Articulados)',
    orig: 'Utility_cargo_pants_studio_photo…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_cargo_utilitaria_gorpcore.jpg'
  },
  {
    name: 'Calça Parachute Y2K Techwear (Nylon Leve Franzido)',
    orig: 'Techwear_parachute_pants_product…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_parachute_y2k.jpg'
  },
  {
    name: 'Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)',
    orig: 'Convertible_hiking_pants_product…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_tecnica_destacavel.jpg'
  },
  {
    name: 'Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)',
    orig: 'Workwear_carpenter_pants_product…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_carpinteiro_workwear.jpg'
  },

  // Moletom, Couro, Outras
  {
    name: 'Calça de Couro Justa Punk/Rock (Zíperes & Painéis)',
    orig: 'Leather_pants_studio_product_pho…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_couro_justa_punk.jpg'
  },
  {
    name: 'Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)',
    orig: 'Cyberpunk_industrial_pants_produ…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_encerada_cyberpunk.jpg'
  },
  {
    name: 'Calça de Moletom Jogger Athleisure (French Terry)',
    orig: 'Gray_sweatpants_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_moletom_jogger.jpg'
  },
  {
    name: 'Calça de Moletom Baggy Streetwear Y2K (Open-Hem)',
    orig: 'Streetwear_sweatpants_product_ph…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_moletom_baggy.jpg'
  },
  {
    name: 'Calça Saruel Fluida Harem Boho (Artwear)',
    orig: 'Harem_pants_product_photograph_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/calca_saruel_harem.jpg'
  },

  // Bermudas e Shorts
  {
    name: 'Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)',
    orig: 'Denim_jorts_product_photograph_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/jorts_jeans_baggy_skate.jpg'
  },
  {
    name: 'Jorts Jeans de Alfaiataria Moderna (Raw Denim)',
    orig: 'Dark_denim_tailored_jorts_photog…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/jorts_jeans_alfaiataria.jpg'
  },
  {
    name: 'Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)',
    orig: 'Tailored_pleated_bermuda_shorts_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/bermuda_alfaiataria_pregas.jpg'
  },
  {
    name: 'Bermuda Cargo Gorpcore Utilitária',
    orig: 'Utility_cargo_bermuda_product_ph…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/bermuda_cargo_gorpcore.jpg'
  },
  {
    name: 'Bermuda Cargo Techwear Balão (Balloon Modular)',
    orig: 'Techwear_cargo_shorts_displayed_…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/bermuda_cargo_techwear.jpg'
  },
  {
    name: 'Biker Shorts de Compressão Athleisure (Bermuda Ciclista)',
    orig: 'Biker_shorts_studio_product_phot…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/biker_shorts_compressao.jpg'
  },
  {
    name: 'Shorts Esportivo Retro Running (Split Shorts)',
    orig: 'Red_retro_running_shorts_product…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/shorts_esportivo_retro_running.jpg'
  },
  {
    name: 'Bloomers Românticos Franzidos (Balletcore / Cottagecore)',
    orig: 'Vintage_balletcore_bloomers_prod…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/bloomers_balletcore.jpg'
  },

  // Saias
  {
    name: 'Culotte Fluida Ampla (Saia-Calça Minimalista)',
    orig: 'Studio_product_photograph_of_cul…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/culotte_fluida_ampla.jpg'
  },
  {
    name: 'Skort Plissada Tenniscore (Saia-Shorts Híbrida)',
    orig: 'Studio_product_photograph_of_skort_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/skort_plissada_tenniscore.jpg'
  },
  {
    name: 'Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)',
    orig: 'Punk_tartan_pleated_mini_skirt_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/minissaia_plissada_punk_tartan.jpg'
  },
  {
    name: 'Minissaia Plissada Y2K Low-Rise (Box Pleats)',
    orig: 'Pink_pleated_micro_mini_skirt_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/minissaia_plissada_y2k_lowrise.jpg'
  },
  {
    name: 'Saia Lápis Office Siren (Midi Alfaiataria)',
    orig: 'Pencil_skirt_studio_product_phot…_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_lapis_office_siren.jpg'
  },
  {
    name: 'Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)',
    orig: 'Leather_pencil_skirt_product_pho…_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_lapis_couro_punk.jpg'
  },
  {
    name: 'Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)',
    orig: 'Create_a_photorealistic_commercial_studio_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_tule_lolita_bell.jpg'
  },
  {
    name: 'Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)',
    orig: 'Pink_tulle_skirt_product_photograph_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_tule_balletcore.jpg'
  },
  {
    name: 'Saia Cargo Utilitária Gorpcore / Techwear',
    orig: 'Utility_cargo_skirt_product_phot…_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_cargo_utilitaria.jpg'
  },
  {
    name: 'Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)',
    orig: 'Cream_midi_skirt_product_photograph_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/saia_midi_fluida_evase.jpg'
  },

  // Peças Híbridas
  {
    name: 'Arnês de Coxa e Suspensórios (Thigh Garter Harness)',
    orig: 'Techwear_parachute_pant_product_…_20261013105615.jpg',
    path: 'assets/wardrobe/bottoms/arnes_coxa_suspensorios.jpg'
  },
  {
    name: 'Chaps de Couro Biker / Western (Perneiras Abertas)',
    orig: 'Leather_chaps_studio_product_pho…_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/chaps_couro_biker.jpg'
  },
  {
    name: 'Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)',
    orig: 'Techwear_garment_on_ghost_mannequin_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/arnes_quadril_cyberpunk.jpg'
  },
  {
    name: 'Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)',
    orig: 'Leather_loincloth_and_tasset_set_20261013110922.jpg',
    path: 'assets/wardrobe/bottoms/tanga_paineis_tassetas.jpg'
  },

  // Vestidos
  {
    name: 'Slip Dress de Cetim com Corte em Viés',
    orig: 'Satin_slip_dress_product_photograph_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/slip_dress_cetim_vies.jpg'
  },
  {
    name: 'Mini Slip Dress Coquette Y2K (Renda & Lacinhos)',
    orig: 'Satin_mini_slip_dress_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/mini_slip_dress_coquette.jpg'
  },
  {
    name: 'Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)',
    orig: 'Cottagecore_prairie_milkmaid_dre…_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/vestido_milkmaid_cottagecore.jpg'
  },
  {
    name: 'Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)',
    orig: 'Victorian_dress_product_photograph_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/vestido_vitoriano_gotico.jpg'
  },
  {
    name: 'Vestido Justo Bodycon Minimalista (Gola Alta Midi)',
    orig: 'Black_bodycon_dress_studio_photo…_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/vestido_bodycon_minimalista.jpg'
  },
  {
    name: 'Vestido de Baile Dramático de Alta-Costura (Ball Gown)',
    orig: 'Gothic_Lolita_ball_gown_on_20261013112012.jpg',
    path: 'assets/wardrobe/bottoms/vestido_baile_dramatico.jpg'
  }
];

let replacedCount = 0;
for (const item of rowUpdates) {
  const needle = `| **${item.name}** | ❌ Não | — | — |`;
  const replacement = `| **${item.name}** | ✅ Sim | ${item.orig} | ${item.path} |`;
  if (doc.includes(needle)) {
    doc = doc.replace(needle, replacement);
    replacedCount++;
  } else {
    console.log('Não encontrou needle exata para:', item.name);
  }
}

console.log('Linhas atualizadas na tabela:', replacedCount);
fs.writeFileSync('CONTROLE_INVENTARIO_WARDROBE.md', doc, 'utf8');
fs.writeFileSync('C:/Users/goade/.gemini/antigravity/brain/c4ea9039-303e-405a-920f-d3a0336094ee/CONTROLE_INVENTARIO_WARDROBE.md', doc, 'utf8');
console.log('Documento atualizado com sucesso no workspace e no brain!');
