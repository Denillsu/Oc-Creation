const fs = require('fs');

const imageUpdates = {
  'Biker Shorts de Compressão Athleisure (Bermuda Ciclista)': 'assets/wardrobe/bottoms/biker_shorts_compressao.jpg',
  'Vestido Justo Bodycon Minimalista (Gola Alta Midi)': 'assets/wardrobe/bottoms/vestido_bodycon_minimalista.jpg',
  'Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)': 'assets/wardrobe/bottoms/calca_jeans_reta_normcore.jpg',
  'Calça Chino de Sarja Clássica (Preppy & Smart Casual)': 'assets/wardrobe/bottoms/calca_chino_sarja.jpg',
  'Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)': 'assets/wardrobe/bottoms/calca_tecnica_destacavel.jpg',
  'Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)': 'assets/wardrobe/bottoms/vestido_milkmaid_cottagecore.jpg',
  'Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)': 'assets/wardrobe/bottoms/saia_midi_fluida_evase.jpg',
  'Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)': 'assets/wardrobe/bottoms/saia_tule_lolita_bell.jpg',
  'Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)': 'assets/wardrobe/bottoms/calca_encerada_cyberpunk.jpg',
  'Jorts Jeans de Alfaiataria Moderna (Raw Denim)': 'assets/wardrobe/bottoms/jorts_jeans_alfaiataria.jpg',
  'Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)': 'assets/wardrobe/bottoms/jorts_jeans_baggy_skate.jpg',
  'Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)': 'assets/wardrobe/bottoms/calca_jeans_flare_y2k.jpg',
  'Vestido de Baile Dramático de Alta-Costura (Ball Gown)': 'assets/wardrobe/bottoms/vestido_baile_dramatico.jpg',
  'Calça de Moletom Jogger Athleisure (French Terry)': 'assets/wardrobe/bottoms/calca_moletom_jogger.jpg',
  'Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)': 'assets/wardrobe/bottoms/calca_jeans_reta_grunge.jpg',
  'Calça Saruel Fluida Harem Boho (Artwear)': 'assets/wardrobe/bottoms/calca_saruel_harem.jpg',
  'Chaps de Couro Biker / Western (Perneiras Abertas)': 'assets/wardrobe/bottoms/chaps_couro_biker.jpg',
  'Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)': 'assets/wardrobe/bottoms/tanga_paineis_tassetas.jpg',
  'Calça de Couro Justa Punk/Rock (Zíperes & Painéis)': 'assets/wardrobe/bottoms/calca_couro_justa_punk.jpg',
  'Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)': 'assets/wardrobe/bottoms/saia_lapis_couro_punk.jpg',
  'Minissaia Plissada Colegial (Pleated Tennis Skirt)': 'assets/wardrobe/bottoms/minissaia_plissada_navy.jpg',
  'Calça Pantalona Palazzo Fluida Elegante': 'assets/wardrobe/bottoms/calca_pantalona_palazzo.jpg',
  'Saia Lápis Office Siren (Midi Alfaiataria)': 'assets/wardrobe/bottoms/saia_lapis_office_siren.jpg',
  'Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)': 'assets/wardrobe/bottoms/calca_alfaiataria_office_siren.jpg',
  'Minissaia Plissada Y2K Low-Rise (Box Pleats)': 'assets/wardrobe/bottoms/minissaia_plissada_y2k_lowrise.jpg',
  'Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)': 'assets/wardrobe/bottoms/saia_tule_balletcore.jpg',
  'Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)': 'assets/wardrobe/bottoms/calca_alfaiataria_wideleg.jpg',
  'Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)': 'assets/wardrobe/bottoms/calca_escolar_plissada.jpg',
  'Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)': 'assets/wardrobe/bottoms/minissaia_plissada_punk_tartan.jpg',
  'Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)': 'assets/wardrobe/bottoms/calca_jeans_flare_retro.jpg',
  'Shorts Esportivo Retro Running (Split Shorts)': 'assets/wardrobe/bottoms/shorts_esportivo_retro_running.jpg',
  'Mini Slip Dress Coquette Y2K (Renda & Lacinhos)': 'assets/wardrobe/bottoms/mini_slip_dress_coquette.jpg',
  'Slip Dress de Cetim com Corte em Viés': 'assets/wardrobe/bottoms/slip_dress_cetim_vies.jpg',
  'Calça de Moletom Baggy Streetwear Y2K (Open-Hem)': 'assets/wardrobe/bottoms/calca_moletom_baggy.jpg',
  'Culotte Fluida Ampla (Saia-Calça Minimalista)': 'assets/wardrobe/bottoms/culotte_fluida_ampla.jpg',
  'Skort Plissada Tenniscore (Saia-Shorts Híbrida)': 'assets/wardrobe/bottoms/skort_plissada_tenniscore.jpg',
  'Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)': 'assets/wardrobe/bottoms/bermuda_alfaiataria_pregas.jpg',
  'Bermuda Cargo Techwear Balão (Balloon Modular)': 'assets/wardrobe/bottoms/bermuda_cargo_techwear.jpg',
  'Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)': 'assets/wardrobe/bottoms/arnes_quadril_cyberpunk.jpg',
  'Calça Parachute Y2K Techwear (Nylon Leve Franzido)': 'assets/wardrobe/bottoms/calca_parachute_y2k.jpg',
  'Arnês de Coxa e Suspensórios (Thigh Garter Harness)': 'assets/wardrobe/bottoms/arnes_coxa_suspensorios.jpg',
  'Bermuda Cargo Gorpcore Utilitária': 'assets/wardrobe/bottoms/bermuda_cargo_gorpcore.jpg',
  'Calça Cargo Utilitária Gorpcore (Joelhos Articulados)': 'assets/wardrobe/bottoms/calca_cargo_utilitaria_gorpcore.jpg',
  'Saia Cargo Utilitária Gorpcore / Techwear': 'assets/wardrobe/bottoms/saia_cargo_utilitaria.jpg',
  'Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)': 'assets/wardrobe/bottoms/vestido_vitoriano_gotico.jpg',
  'Bloomers Românticos Franzidos (Balletcore / Cottagecore)': 'assets/wardrobe/bottoms/bloomers_balletcore.jpg',
  'Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)': 'assets/wardrobe/bottoms/calca_carpinteiro_workwear.jpg'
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
console.log('Total de bottoms atualizados com imagem:', updated);
