const fs = require('fs');
const path = require('path');
const { WARDROBE_DATABASE } = require('./wardrobe-db.js');

// 1. Carregar mapa de nomes originais de download
let downloadMap = {};
if (fs.existsSync('download_map.json')) {
  try {
    downloadMap = JSON.parse(fs.readFileSync('download_map.json', 'utf8'));
  } catch (e) {}
}

// Helper para encontrar item no banco por nome
function findItem(layerKey, itemName) {
  const layer = WARDROBE_DATABASE.layers[layerKey];
  if (!layer) return null;
  return layer.items.find(i => i.name === itemName);
}

// 2. Definição da Estrutura Editorial de Subcategorias com os nomes exatos do banco
const GROUPS_SCHEMA = [
  {
    title: '1. Parte Superior — Tops',
    desc: 'Peças que vestem o tronco: camisetas, regatas, camisas, blusas, suéteres, moletons, jaquetas e casacos.',
    subgroups: [
      {
        name: 'Camisetas, Baby Tees e Regatas',
        layer: 'baseLayer',
        items: [
          'Baby Tee Canelada Y2K',
          'Regata Canelada Clássica (Ribbed Tank Top)',
          'Baby Tee Pop Y2K (Borboleta & Strass)',
          'Baby Tee Grunge Desgastada (Garment-Dyed)',
          'Baby Tee Kawaii J-Fashion',
          'Baby Tee Minimalista Lisa',
          'Regata Canelada Y2K Colorida (Cropped Ringer)',
          'Regata Canelada Minimalista (Essential Tank)',
          'Regata Gorpcore Racerback Técnica',
          'Regata Canelada Office Siren (Decote Quadrado)',
          'Regata Canelada Soft Girl (Alças Delicadas)',
          'Camiseta de Banda Vintage Grunge (Band Tee)',
          'Camiseta de Banda Oversized Streetwear (Heavyweight)',
          'Baby Band Tee Y2K Cropped (Logotipo com Strass)'
        ]
      },
      {
        name: 'Camisas Sociais, Blusas e Batas',
        subgroupsCombined: true,
        itemsWithLayer: [
          { layer: 'baseLayer', name: 'Blusa de Gola Alta Ajustada (Turtleneck)' },
          { layer: 'baseLayer', name: 'Blusa Vitoriana Clássica (Victorian Revival)' },
          { layer: 'baseLayer', name: 'Blusa Vitoriana Gótica (Renda Preta)' },
          { layer: 'baseLayer', name: 'Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)' },
          { layer: 'baseLayer', name: 'Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço)' },
          { layer: 'baseLayer', name: 'Gola Alta Slim Fit Office (Mock Neck / Turtleneck)' },
          { layer: 'baseLayer', name: 'Gola Alta Dark Academia (Tricô Terroso)' },
          { layer: 'baseLayer', name: 'Gola Alta Mesh Transparente Goth (Second Skin)' },
          { layer: 'midlayer', name: 'Camisa de Flanela Xadrez Pesada' },
          { layer: 'midlayer', name: 'Camisa Social de Alfaiataria (Dress Shirt)' },
          { layer: 'midlayer', name: 'Camisa Poeta Romântica com Babados' },
          { layer: 'midlayer', name: 'Camisa Social Office Siren (Slim Fitted)' },
          { layer: 'midlayer', name: 'Camisa Social Dark Academia (Oxford Button-Down)' },
          { layer: 'midlayer', name: 'Camisa Social Minimalista (Carcela Oculta)' },
          { layer: 'midlayer', name: 'Camisa Social Punk Desconstruída (Alfinetes & Rasgos)' },
          { layer: 'midlayer', name: 'Camisa de Flanela Grunge (Buffalo Check)' },
          { layer: 'midlayer', name: 'Camisa de Flanela Workwear Reforçada' },
          { layer: 'midlayer', name: 'Camisa de Flanela Técnica Gorpcore' },
          { layer: 'midlayer', name: 'Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave)' },
          { layer: 'midlayer', name: 'Camisa de Futebol Retrô Blokecore (Classic Jersey)' },
          { layer: 'midlayer', name: 'Camisa de Futebol Retrô Y2K (Jacquard Geométrico)' },
          { layer: 'midlayer', name: 'Track Jacket Color-Block Streetwear Y2K' },
          { layer: 'midlayer', name: 'Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)' },
          { layer: 'midlayer', name: 'Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse)' },
          { layer: 'midlayer', name: 'Bata Boêmia Gótica (Chiffon Preto & Renda)' }
        ]
      },
      {
        name: 'Corsets e Tops Especiais',
        layer: 'baseLayer',
        items: [
          'Corset Estruturado / Espartilho Desossado',
          'Corset Gothic Victorian (Overbust Brocado)',
          'Corset Punk com Tachas e Ilhoses',
          'Corset Romântico Rococó (Cetim & Laços)',
          'Corset Y2K Metálico (Waist Cincher Futurista)',
          'Corset Tático Techwear (Painéis Geométricos)',
          'Corset Dark Academia (Brocado Sobre Camisa)',
          'Top Assimétrico Techwear (Alça Única Diagonal)',
          'Top Assimétrico Avant-Garde Escultural',
          'Top Assimétrico Clubwear Y2K (Cutouts & Lurex)',
          'Top de Rede / Manga Longa Fishnet',
          'Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)',
          'Rede Técnica Geométrica Techwear (Spacer Mesh)'
        ]
      },
      {
        name: 'Suéteres, Cardigãs e Moletons',
        layer: 'midlayer',
        items: [
          'Moletom Canguru Boxy (Heavyweight Hoodie)',
          'Cardigã de Tricô Trançado (Cable Knit)',
          'Cardigã Transpassado Balletcore (Ballet Wrap Cardigan)',
          'Cardigã Transpassado Dark Academia (Lã Merino)',
          'Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)',
          'Suéter Trançado Oversized Dark Academia (Cable-Knit Preppy)'
        ]
      },
      {
        name: 'Jaquetas Casuais e Urbanas',
        layer: 'outerwear',
        items: [
          'Bomber MA-1 Militar Clássico',
          'Bomber Satin Acetinado Y2K',
          'Bomber Oversized Streetwear',
          'Bomber de Couro Elegante (Leather Bomber)',
          'Jaqueta Jeans Trucker Clássica (Classic Trucker)',
          'Jaqueta Jeans Cropped Y2K (Cropped Trucker)',
          'Jaqueta Jeans Oversized Grunge',
          'Jaqueta Jeans Distressed Punk (Acid Wash)',
          'Jaqueta Jeans Customizada com Patches (Embellished Denim)',
          'Jaqueta Biker Perfecto Clássica',
          'Jaqueta Biker Minimalista (Minimal Biker)',
          'Jaqueta Biker Cropped Envernizada Y2K',
          'Jaqueta Biker Oversized Dark (Distressed Leather)',
          'Jaqueta Varsity / Letterman Tradicional',
          'Jaqueta Varsity Monocromática Streetwear',
          'Jaqueta Varsity Oversized Hip-Hop',
          'Jaqueta Varsity Kawaii Decorada',
          'Harrington Clássica Mod',
          'Harrington Boxy Minimalista Streetwear',
          'Harrington Color-block Retrô Sportswear'
        ]
      },
      {
        name: 'Jaquetas Utilitárias, Militares e Corta-Ventos',
        layer: 'outerwear',
        items: [
          'Field Jacket Militar M-65 Clássica',
          'Field Jacket Gorpcore Técnica',
          'Field Jacket Techwear Angular',
          'Field Jacket Soft Workwear Heritage',
          'Chore Jacket Workwear Clássica (French Workwear)',
          'Chore Jacket Japanese Workwear (Sashiko)',
          'Chore Jacket Gorpcore Híbrida',
          'Chore Jacket Minimalista Contemporânea',
          'Parka Military Fishtail (M-51 Mod)',
          'Parka de Expedição Polar (Expedition Parka)',
          'Parka Minimalista Urbana (Quiet Luxury)',
          'Parka Fashion Oversized Experimental',
          'Corta-Vento Retrô Colorblock 80s/90s',
          'Shell Técnica Gorpcore 3L (Hardshell)',
          'Shell Techwear Assimétrica (Ninja Shell)',
          'Shell Técnica Minimalista Athleisure'
        ]
      },
      {
        name: 'Jaquetas Acolchoadas, Puffer, Matelassê e Fleece',
        layer: 'outerwear',
        items: [
          'Puffer Curta Y2K (Short Puffer)',
          'Puffer Oversized Streetwear (Edredom)',
          'Puffer Metalizada Futurista (Metallic Puffer)',
          'Puffer Técnica de Expedição',
          'Puffer Minimalista Escandinava',
          'Jaqueta Matelassada Diamond Quilt Country',
          'Sobretudo Matelassado Oversized (Quilted Coat)',
          'Jaqueta Matelassada Cetim Y2K Boudoir',
          'Jaqueta Matelassada Patchwork Boho',
          'Fleece Técnico Gorpcore (Polartec)',
          'Sherpa Creme Cottagecore (Sherpa Jacket)',
          'Fleece Colorido Estampado Y2K',
          'Sherpa com Painéis de Sarja Workwear'
        ]
      },
      {
        name: 'Alfaiataria e Casacos Clássicos',
        layer: 'outerwear',
        items: [
          'Blazer de Alfaiataria Estruturado (Tailored Blazer)',
          'Blazer Oversized Andrógino',
          'Blazer Cropped Contemporâneo',
          'Blazer Double-Breasted de Poder',
          'Blazer Soft Desestruturado (Soft Blazer)',
          'Trench Coat Clássico Bege (Gabardine Tradicional)',
          'Trench Coat Oversized Fluido (Dramático)',
          'Trench Coat de Couro Dark (Leather Trench)',
          'Trench Coat Cropped Urbano',
          'Tech Trench Futurista Impermeável',
          'Sobretudo de Alfaiataria Clássico (Tailored Overcoat)',
          'Sobretudo de Lã Oversized (Wool Coat)',
          'Wrap Coat Elegante (Casaco Robe Wrap)',
          'Sobretudo Double-Breasted Militar (Peacoat)',
          'Cocoon Coat Esculpido Avant-Garde',
          'Duffle Coat Tradicional Britânico',
          'Duffle Coat Minimalista Contemporâneo',
          'Duffle Coat Kawaii Curto e Amplo',
          'Duffle Coat Oversized Dark Academia'
        ]
      }
    ]
  },
  {
    title: '2. Parte Inferior — Bottoms',
    desc: 'Peças que vestem a parte inferior do corpo: calças, jeans, bermudas, shorts e saias.',
    subgroups: [
      {
        name: 'Calças Jeans e Denim',
        layer: 'bottoms',
        items: [
          'Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)',
          'Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)',
          'Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)',
          'Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)'
        ]
      },
      {
        name: 'Calças de Alfaiataria e Chinos',
        layer: 'bottoms',
        items: [
          'Calça de Alfaiataria com Pregas Duplas',
          'Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)',
          'Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)',
          'Calça Pantalona Palazzo Fluida Elegante',
          'Calça Chino de Sarja Clássica (Preppy & Smart Casual)',
          'Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)'
        ]
      },
      {
        name: 'Calças Cargo, Parachute e Técnicas',
        layer: 'bottoms',
        items: [
          'Calça Cargo Balão / Parachute Pants',
          'Calça Cargo Utilitária Gorpcore (Joelhos Articulados)',
          'Calça Parachute Y2K Techwear (Nylon Leve Franzido)',
          'Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)',
          'Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)'
        ]
      },
      {
        name: 'Calças de Moletom, Couro e Outras',
        layer: 'bottoms',
        items: [
          'Calça de Couro Justa Punk/Rock (Zíperes & Painéis)',
          'Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)',
          'Calça de Moletom Jogger Athleisure (French Terry)',
          'Calça de Moletom Baggy Streetwear Y2K (Open-Hem)',
          'Calça Saruel Fluida Harem Boho (Artwear)'
        ]
      },
      {
        name: 'Bermudas e Shorts',
        layer: 'bottoms',
        items: [
          'Baggy Jorts (Bermuda Jeans Larga)',
          'Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)',
          'Jorts Jeans de Alfaiataria Moderna (Raw Denim)',
          'Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)',
          'Bermuda Cargo Gorpcore Utilitária',
          'Bermuda Cargo Techwear Balão (Balloon Modular)',
          'Biker Shorts de Compressão Athleisure (Bermuda Ciclista)',
          'Shorts Esportivo Retro Running (Split Shorts)',
          'Bloomers Românticos Franzidos (Balletcore / Cottagecore)'
        ]
      },
      {
        name: 'Saias (Minissaias, Midi, Lápis, Tule e Cargo)',
        layer: 'bottoms',
        items: [
          'Minissaia Plissada Colegial (Pleated Tennis Skirt)',
          'Culotte Fluida Ampla (Saia-Calça Minimalista)',
          'Skort Plissada Tenniscore (Saia-Shorts Híbrida)',
          'Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)',
          'Minissaia Plissada Y2K Low-Rise (Box Pleats)',
          'Saia Lápis Office Siren (Midi Alfaiataria)',
          'Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)',
          'Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)',
          'Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)',
          'Saia Cargo Utilitária Gorpcore / Techwear',
          'Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)'
        ]
      },
      {
        name: 'Peças Híbridas de Quadril e Pernas',
        layer: 'bottoms',
        items: [
          'Arnês de Coxa e Suspensórios (Thigh Garter Harness)',
          'Chaps de Couro Biker / Western (Perneiras Abertas)',
          'Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)',
          'Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)'
        ]
      }
    ]
  },
  {
    title: '3. Corpo Inteiro — Full Body',
    desc: 'Peças que formam um conjunto único ou cobrem o corpo integralmente: vestidos, bodies/collants e trajes de gala.',
    subgroups: [
      {
        name: 'Vestidos e Trajes Completos',
        layer: 'bottoms',
        items: [
          'Slip Dress de Cetim com Corte em Viés',
          'Mini Slip Dress Coquette Y2K (Renda & Lacinhos)',
          'Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)',
          'Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)',
          'Vestido Justo Bodycon Minimalista (Gola Alta Midi)',
          'Vestido de Baile Dramático de Alta-Costura (Ball Gown)'
        ]
      },
      {
        name: 'Bodies e Collants Inteiros',
        layer: 'baseLayer',
        items: [
          'Body de Manga Longa Minimalista',
          'Body Balletcore de Manga Longa',
          'Body Mesh / Arrastão Goth (Transparente)'
        ]
      }
    ]
  },
  {
    title: '4. Calçados & Meias — Shoes & Hosiery',
    desc: 'Calçados, coturnos, sapatos, tênis, saltos, meias e meias-calças.',
    subgroups: [
      {
        name: 'Botas e Coturnos',
        layer: 'footwearAndHosiery',
        items: [
          'Coturno Militar de Combate 14 Ilhoses',
          'Coturno Punk / Grunge Industrial (Tratorado com Ganchos)',
          'Botas de Plataforma Góticas (Demonia / New Rock)',
          'Botas Western Cowboy Tradicionais (Bico Fino & Bordados)',
          'Botas de Montaria Equestres (Equestrian Riding Boots)',
          'Botas Chelsea Clássicas (Painel Elástico Lateral)'
        ]
      },
      {
        name: 'Tênis (Skate, Trilha e Corrida)',
        layer: 'footwearAndHosiery',
        items: [
          'Tênis Chunky Skate Anos 2000',
          'Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)',
          'Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)',
          'Tênis Retrô de Corrida Runner (Vintage Esportivo Anos 80/90)'
        ]
      },
      {
        name: 'Sapatos Sociais, Oxfords, Loafers e Clogs',
        layer: 'footwearAndHosiery',
        items: [
          'Sapato Loafer de Alfaiataria com Sola Tratorada',
          'Sapato Oxford Brogue Clássico (Alfaiataria & Dark Academia)',
          'Loafer Penny / Horsebit Clássico (Old Money & Office Siren)',
          'Clogs de Madeira com Tachas Laterais (Tamancos Boho)'
        ]
      },
      {
        name: 'Saltos, Mary Janes e Sapatilhas',
        layer: 'footwearAndHosiery',
        items: [
          'Sapato Mary Jane com Salto Bloco e Plataforma',
          'Sapato Mary Jane Delicado (Preppy / Lolita / Coquette)',
          'Sapato Mary Jane Tratorado Gothic / Dark Academia',
          'Sapatilhas de Balé Delicadas (Balletcore / Coquette)',
          'Scarpin de Salto Fino e Bico Fino (Office Siren Pumps)',
          'Sapato de Salto Kitten Heel / Luís XV Rococó'
        ]
      },
      {
        name: 'Meias e Meias-Calças Especializadas',
        layer: 'footwearAndHosiery',
        items: [
          'Polainas / Aquecedores de Perna (Leg Warmers)',
          'Meias 3/4 Brancas Colegiais (Knee-High Socks)',
          'Meia-Calça Preta Opaca 80 Denier (Tights)',
          'Meias com Borda de Renda Coquette / Rococó (Lace Trim Socks)',
          'Meia-Calça Arrastão Fishnet (Losangos Médios/Largos)'
        ]
      }
    ]
  },
  {
    title: '5. Acessórios & Equipamentos — Accessories',
    desc: 'Chapéus, óculos, luvas, bolsas e mochilas.',
    subgroups: [
      {
        name: 'Cabeça & Chapéus',
        layer: 'headwear',
        items: [
          'Boné Dad Cap Desestruturado',
          'Boné Snapback de Aba Reta',
          'Chapéu Bucket Hat / Pescador',
          'Boné de Patrulha Militar / Field Cap',
          'Boina Clássica Basca',
          'Boina Newsboy / Flat Cap Vintage',
          'Gorro Beanie de Malha Canelada',
          'Balaclava Técnica Tática',
          'Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)'
        ]
      },
      {
        name: 'Óculos & Visores',
        layer: 'eyewear',
        items: [
          'Óculos com Armação Metálica Redonda Vintage',
          'Óculos Retangulares Estruturados (Office Siren)',
          'Óculos Cat-Eye Glamour Vintage',
          'Óculos Aviador Clássico com Ponte Dupla',
          'Óculos Esportivos Envolventes (Wraparound)',
          'Goggles de Proteção Industrial / Aventura',
          'Visor Shield Monobloco Cyberpunk',
          'Óculos Inteligentes / AR Smart Glasses'
        ]
      },
      {
        name: 'Luvas & Braços',
        layer: 'gloves',
        items: [
          'Luvas de Couro Social Completas',
          'Luvas Sem Dedos com Reforço Tático',
          'Luvas de Gala / Opera Gloves Longas',
          'Aquecedores de Braço / Arm Warmers de Malha',
          'Luvas Táticas de Alto Impacto (Full Glove)',
          'Luvas de Condução com Dorso Aberto (Driving Gloves)'
        ]
      },
      {
        name: 'Bolsas & Mochilas',
        layer: 'bags',
        items: [
          'Shoulder Bag / Bolsa de Ombro Compacta',
          'Bolsa Crossbody / Messenger Bag de Carteiro',
          'Bolsa Estruturada de Mão (Top-Handle)',
          'Sling Bag Transversal Modular Techwear',
          'Pochete Tática / Belt Bag Utilitária',
          'Mochila Clássica com Bolso Frontal',
          'Mochila Tática Militar MOLLE Assault Pack',
          'Mochila de Trekking / Outdoor de Expedição'
        ]
      }
    ]
  },
  {
    title: '6. Joias & Acessórios',
    desc: 'Joias, cintos, lenços, gravatas e detalhes que fecham o figurino.',
    subgroups: [
      {
        name: 'Joias & Acessórios',
        layer: 'accessories',
        items: [
          'Beaded Charm Bracelet Stack',
          'Chunky Stainless Chain & Pendant',
          'Pearl Strand Necklace',
          'Minimal Dial Wristwatch',
          'Skinny Silk Necktie',
          'Velvet Choker with Pendant',
          'Crystal Pendant Necklace',
          'Leather Belt with Statement Buckle',
          'Studded & Chained Belt',
          'Layered Gold Chain Necklaces',
          'Leather Wrist Cuff',
          'Long Plaid Wool Scarf',
          'Ribbon Bow Tie',
          'Silk Neck Scarf',
          'Stacked Statement Rings',
          'Pearl Drop Earrings',
          'Spiked Studded Collar Choker',
          'Statement Gold Hoop Earrings',
          'Tactical Webbing Belt',
          'Chunky Statement Earrings & Cuffs',
          'Heart Locket Necklace',
          'Phone Charm Strap',
          'Wide Cinch Waist Belt',
          'Antique Pocket Watch & Chain',
          'Cameo Brooch',
          'Fleece Neck Gaiter',
          'Rhinestone Body Chain',
          'Shell & Puka Necklace',
          'Tulle Fairy Wings',
          'Canvas Waist Apron',
          'Pearl Glasses Chain',
          'Hair Ribbon Streamers & Pearls'
        ]
      }
    ]
  }
];

// 3. Montar dados detalhados e contagens
let totalPieces = 0;
let totalWithImage = 0;

const groupSummaries = [];

let markdownContent = '';

for (const group of GROUPS_SCHEMA) {
  let groupTotal = 0;
  let groupWithImage = 0;
  let groupSectionsMd = '';

  for (const sg of group.subgroups) {
    let sgItems = [];
    if (sg.subgroupsCombined) {
      sgItems = sg.itemsWithLayer.map(it => {
        const itemObj = findItem(it.layer, it.name);
        return { itemObj, layer: it.layer, expectedName: it.name };
      });
    } else {
      sgItems = sg.items.map(name => {
        const itemObj = findItem(sg.layer, name);
        return { itemObj, layer: sg.layer, expectedName: name };
      });
    }

    let sgTotal = sgItems.length;
    let sgWithImage = 0;

    let rowsMd = '';
    sgItems.forEach((si, idx) => {
      const it = si.itemObj;
      const hasImg = it && it.image && it.image !== '' && fs.existsSync(it.image);
      if (hasImg) {
        sgWithImage++;
      }

      const statusIcon = hasImg ? '✅ Sim' : '❌ Não';
      const origName = (it && downloadMap[it.name]) ? downloadMap[it.name] : '—';
      const projPath = (hasImg && it) ? it.image : '—';
      const stylesStr = (it && it.styles) ? it.styles.join(', ') : '—';

      rowsMd += `| ${idx + 1} | **${si.expectedName}** | ${statusIcon} | ${origName} | ${projPath} | ${stylesStr} |\n`;
    });

    groupTotal += sgTotal;
    groupWithImage += sgWithImage;

    const sgStatusIcon = (sgWithImage === sgTotal) ? '✅' : (sgWithImage === 0 ? '❌' : '⚠️');
    groupSectionsMd += `\n### ${sgStatusIcon} ${sg.name} (${sgWithImage}/${sgTotal} com imagem)\n\n`;
    groupSectionsMd += `| # | Nome da Peça no App | Imagem | Nome Original da Imagem (Download) | Arquivo no Projeto | Estilos Associados |\n`;
    groupSectionsMd += `|---|---|:---:|---|---|---|\n`;
    groupSectionsMd += rowsMd;
  }

  totalPieces += groupTotal;
  totalWithImage += groupWithImage;

  const pct = Math.round((groupWithImage / groupTotal) * 100);
  groupSummaries.push({
    title: group.title.split('—')[0].trim().replace(/^\d+\.\s*/, ''),
    subgroupsCount: group.subgroups.length,
    total: groupTotal,
    withImage: groupWithImage,
    pending: groupTotal - groupWithImage,
    pct: pct
  });

  const headerPct = `${groupWithImage}/${groupTotal} com imagens`;
  markdownContent += `\n---\n\n# ${group.title} — (${headerPct})\n\n> ${group.desc}\n${groupSectionsMd}`;
}

// 4. Seções 6 e 7 (Materiais e Hardware)
let matTotal = WARDROBE_DATABASE.materials.length;
let matWithImg = 0;
let matRowsMd = '';

WARDROBE_DATABASE.materials.forEach((m, idx) => {
  const hasImg = m.image && m.image !== '' && fs.existsSync(m.image);
  if (hasImg) matWithImg++;
  const statusIcon = hasImg ? '✅ Sim' : '❌ Não';
  const origName = downloadMap[m.name] || '—';
  const projPath = hasImg ? m.image : '—';
  const styles = m.compatibleStyles ? m.compatibleStyles.join(', ') : '—';
  matRowsMd += `| ${idx + 1} | **${m.name}** | ${m.category} | ${statusIcon} | ${origName} | ${projPath} | ${styles} |\n`;
});

let hwTotal = WARDROBE_DATABASE.hardwareProfiles.length;
let hwWithImg = 0;
let hwRowsMd = '';

WARDROBE_DATABASE.hardwareProfiles.forEach((h, idx) => {
  const hasImg = h.image && h.image !== '' && fs.existsSync(h.image);
  if (hasImg) hwWithImg++;
  const statusIcon = hasImg ? '✅ Sim' : '❌ Não';
  const origName = downloadMap[h.name] || '—';
  const projPath = hasImg ? h.image : '—';
  const styles = h.compatibleStyles ? h.compatibleStyles.join(', ') : '—';
  hwRowsMd += `| ${idx + 1} | **${h.name}** | ${statusIcon} | ${origName} | ${projPath} | ${styles} |\n`;
});

// 5. Montar Cabeçalho e Tabela do Resumo Executivo
const totalPending = totalPieces - totalWithImage;
const overallPct = Math.round((totalWithImage / totalPieces) * 100);

let executiveTable = `| Grande Grupo | Subcategorias | Total de Peças | Com Imagem (✅) | Pendente (❌) | Cobertura |\n`;
executiveTable += `|---|---|:---:|:---:|:---:|:---:|\n`;

for (const gs of groupSummaries) {
  executiveTable += `| **${gs.title}** | ${gs.subgroupsCount} subgrupos | **${gs.total}** | **${gs.withImage}** | **${gs.pending}** | **${gs.pct}%** |\n`;
}
executiveTable += `| **TOTAL GERAL DE PEÇAS** | — | **${totalPieces}** | **${totalWithImage}** | **${totalPending}** | **${overallPct}%** |\n`;
executiveTable += `| 🧵 **Matriz de Tecidos & Materiais** | 7 amostras macro | ${matTotal} | ${matWithImg} | ${matTotal - matWithImg} | ${Math.round(matWithImg/matTotal*100)}% |\n`;
executiveTable += `| ⚙️ **Perfis de Hardware & Ferragens** | 4 perfis de estilo | ${hwTotal} | ${hwWithImg} | ${hwTotal - hwWithImg} | ${Math.round(hwWithImg/hwTotal*100)}% |\n`;

const finalDoc = `# 📋 Catálogo Geral e Controle de Inventário — OC Forge

> **Documento de Auditoria e Organização Estruturada do Vestuário**
> Data de geração automática: ${new Date().toLocaleDateString('pt-BR')}
> Gerado dinamicamente a partir de \`wardrobe-db.js\` via \`generate_inventory.js\`.

## 📊 Resumo Executivo da Organização

${executiveTable}
${markdownContent}

---

# 6. Matriz de Tecidos e Materiais (${matWithImg}/${matTotal} com imagem)

> Amostras macro de textura têxtil, resposta de luz e drapeado.

| # | Nome do Material / Tecido | Categoria | Imagem | Nome Original da Imagem | Arquivo no Projeto | Estilos Compatíveis |
|---|---|---|:---:|---|---|---|
${matRowsMd}

---

# 7. Perfis de Hardware e Ferragens (${hwWithImg}/${hwTotal} com imagem)

> Conjuntos de ferragens, acabamentos metálicos, zíperes e fechamentos mecânicos.

| # | Perfil de Hardware | Imagem | Nome Original da Imagem | Arquivo no Projeto | Estilos Compatíveis |
|---|---|:---:|---|---|---|
${hwRowsMd}
`;

fs.writeFileSync('CONTROLE_INVENTARIO_WARDROBE.md', finalDoc, 'utf8');
const brainPath = 'C:/Users/goade/.gemini/antigravity/brain/c4ea9039-303e-405a-920f-d3a0336094ee/CONTROLE_INVENTARIO_WARDROBE.md';
try {
  fs.writeFileSync(brainPath, finalDoc, 'utf8');
} catch (e) {}

console.log(`Inventário gerado com sucesso!`);
console.log(`Total de peças catalogadas: ${totalPieces}`);
console.log(`Com imagem existente em disco: ${totalWithImage} (${overallPct}%)`);
console.log(`Pendentes de imagem: ${totalPending}`);
