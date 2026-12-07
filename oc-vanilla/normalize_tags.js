const fs = require('fs');

// Carregar FURRY_CLOTHING_DATABASE do app.js
const appContent = fs.readFileSync('app.js', 'utf8');
const start = appContent.indexOf('const FURRY_CLOTHING_DATABASE = {');
const end = appContent.indexOf('\n};', start);
const str = appContent.slice(start, end + 3).replace('const FURRY_CLOTHING_DATABASE =', 'global.DB =');
eval(str);

const allCanonicalSubstyles = [];
for (const [cat, styles] of Object.entries(global.DB)) {
  for (const s of styles) allCanonicalSubstyles.push(s);
}

// Mapa para normalizar nomes incompletos para o nome canônico completo
const tagToCanonical = {};
for (const s of allCanonicalSubstyles) {
  const kw = s.split('(')[0].trim();
  tagToCanonical[kw.toLowerCase()] = s;
}

// Mapeamentos específicos para tags órfãs ou termos soltos
const orphanReplacements = {
  // Headwear & Urban
  'Streetwear': ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)'],
  'Hip-Hop': ['Hypebeast (Marcas urbanas de luxo & sneakers)', 'Streetwear Japonês (Harajuku urbano & oversized)'],
  'Moda Urbana & Streetwear': ['Skater (Largo, confortável & streetwear)', 'Normcore (Básico, neutro & despretensioso)'],
  'Outdoor': ['Gorpcore (Outdoor técnico no cotidiano)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'],
  'Festival': ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Y2K (Futurismo pop anos 2000)'],
  'Ficção Científica Militar': ['Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)'],
  'Artística': ['Dark Academia (Acadêmico vintage & sombrio)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)'],
  'Vintage Francês': ['Old Money (Clássico aristocrático & tecidos nobres)', 'Light Academia (Camisas claras, linho & tons suaves)'],
  'Militar Cerimonial': ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)'],
  'Elegante & Sofisticada': ['Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)'],
  'Workwear Retrô': ['Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)'],
  'Retrô, Vintage & Histórica': ['Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)'],
  'Winterwear': ['Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)'],
  'Militar Moderno': ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Techwear (Funcionalidade urbana futurista)'],
  'Witchcore': ['Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)'],
  'Fantasia': ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)'],
  'Gótica, Punk & Alternativa': ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)'],
  'Casual': ['Normcore (Básico, neutro & despretensioso)'],
  'Militar': ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)'],
  'Gothic': ['Romantic Goth (Veludo, rendas, corpetes & vampírico)'],

  // Eyewear
  'Intelectual Vintage': ['Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Light Academia (Camisas claras, linho & tons suaves)'],
  'Minimalismo': ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)'],
  'Retro Glamour': ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)'],
  'Romântica, Delicada & Fofa': ['Coquette (Laços, rendas & romantismo delicado)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)'],
  'Piloto': ['Americana (Denim clássico, jaquetas bomber & camisas western)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)'],
  'Sportswear': ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Blokecore (Camisas retrô & casual britânico)'],
  'Esportiva & Atividades': ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gorpcore (Outdoor técnico no cotidiano)'],
  'Pós-Apocalíptico': ['Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)'],
  'Futurista & Tecnológica': ['Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Techwear (Funcionalidade urbana futurista)'],
  'Sci-Fi': ['Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)'],
  'Sportswear Futurista': ['Chromecore (Superfícies metálicas espelhadas & prata líquida)'],
  'Ravewear': ['Cyber Goth (PVC, plataformas industriais & neon)'],
  'Industrial': ['Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)'],

  // Gloves
  'Formal': ['Corporate Chic (Alfaiataria moderna & ternos)', 'Old Money (Clássico aristocrático & tecidos nobres)'],
  'Combat Fantasy': ['Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)'],
  'Old Hollywood': ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)'],
  'Racing / Bikercore': ['Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)'],

  // Bags
  'Gorpcore Urbano': ['Gorpcore (Outdoor técnico no cotidiano)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)'],

  // Bottoms & Footwear
  'Artwear': ['Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)'],
  'Avant-garde': ['Cyber Goth (PVC, plataformas industriais & neon)'],
  'Fantasia / RPG': ['Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)'],
  'Minimalismo / Mod': ['Old Money (Clássico aristocrático & tecidos nobres)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)'],
  'Power Dressing': ['Corporate Chic (Alfaiataria moderna & ternos)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)'],
  'J-Fashion / Kogal': ['Kogal (Uniforme colegial estilizado com meias soltas soltas)'],
  'Vintage 60s': ['Edwardian (Rendas delicadas, camisas brancas e saias longas)']
};

// Ler e atualizar wardrobe-db.js
let dbContent = fs.readFileSync('wardrobe-db.js', 'utf8');

// Parsear cada array de styles em wardrobe-db.js e substituir
let updatedCount = 0;

dbContent = dbContent.replace(/styles:\s*\[([\s\S]*?)\]/g, (match, p1) => {
  // Extrair todas as strings
  const regex = /'([^']+)'|"([^"]+)"/g;
  let m;
  const oldTags = [];
  while ((m = regex.exec(p1)) !== null) {
    oldTags.push(m[1] || m[2]);
  }

  const newTags = new Set();
  for (const tag of oldTags) {
    if (orphanReplacements[tag]) {
      orphanReplacements[tag].forEach(t => newTags.add(t));
      updatedCount++;
    } else {
      // Se bate com um sub-estilo canônico direto
      const kw = tag.split('(')[0].trim().toLowerCase();
      if (tagToCanonical[kw]) {
        newTags.add(tagToCanonical[kw]);
      } else {
        newTags.add(tag);
      }
    }
  }

  const formatted = Array.from(newTags).map(t => `'${t.replace(/'/g, "\\'")}'`).join(', ');
  return `styles: [${formatted}]`;
});

fs.writeFileSync('wardrobe-db.js', dbContent, 'utf8');
console.log('Substituições de tags realizadas com sucesso! Ocorrências tratadas:', updatedCount);
