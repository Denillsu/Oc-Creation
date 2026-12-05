```javascript
const fs = require('fs');

console.log('Iniciando catalogação técnica das peças...');

let code = fs.readFileSync('src/data/wardrobe.ts', 'utf8');

// Banco de dados enciclopédico com corte, detalhes, tecidos e ferragens para as peças
const DESCRIPTIONS = {
  // ── CABEÇA & CHAPÉUS ──
  'Oversized Satin Hair Bow': {
    cut: 'Laço amplo escultural em fita de cetim armada para fixação no topo ou traseira do penteado',
    details: 'Presilha bico-de-pato metálica inferior oculta, pontas longas drapeadas com corte em V chanfrado',
    materials: ['Cetim duchese encorpado', 'Seda pesada'],
    hardware: ['Presilha bico de pato em aço niquelado']
  },
  'Crochet Bucket Hat': {
    cut: 'Copa arredondada flexível com aba curta caída em crochê manual vazado',
    details: 'Trama floral artesanal tipo granny square em relevo, borda ondulada com acabamento em ponto caranguejo',
    materials: ['Fio de algodão mercerizado', 'Linha de crochê rústica'],
    hardware: ['Sem ferragens']
  },
  'Wide-Brim Straw Sun Hat': {
    cut: 'Copa abaulada clássica com aba circular ampla e maleável para proteção solar dramática',
    details: 'Trançado artesanal de palha de trigo ou ráfia, fita de gorgorão preta ao redor da copa com laço minimalista',
    materials: ['Palha natural de trigo trançada', 'Ráfia vegetal'],
    hardware: ['Sem ferragens']
  },
  'Rhinestone Tiara & Crown': {
    cut: 'Arco metálico curvado anatômico com pontas verticais ascendentes em formato de coroa principesca',
    details: 'Cravação pavê de cristais brilhantes e zircônias facetadas, pentes laterais de fixação nos cabelos',
    materials: ['Liga metálica prateada', 'Cristais de strass lapidados'],
    hardware: ['Armação metálica de encaixe com pentes de dentes']
  },
  'Animal-Ear Knit Beanie': {
    cut: 'Gorro ajustado com orelhas tridimensionais integradas modeladas no topo',
    details: 'Trama grossa canelada 2x2 com costura superior estruturada que mantém o formato das orelhinhas ereto',
    materials: ['Fio acrílico macio', 'Lã merino com stretch'],
    hardware: ['Sem ferragens']
  },
  'Flower Crown': {
    cut: 'Coroa circular flexível com flores e folhagens dispostas em camadas contínuas',
    details: 'Estrutura interna aramada maleável encapada com fita floral verde, mix de botões e pétalas abertas',
    materials: ['Flores de tecido acetinado', 'Fita floral de celulose', 'Arame flexível'],
    hardware: ['Fitas traseiras de cetim para laço de ajuste']
  },
  'Lace Bonnet with Ribbon Ties': {
    cut: 'Capota vitoriana que contorna a cabeça cobrindo as orelhas com aba frontal debruada',
    details: 'Babados densos de renda chantilly franzida, forro de cambraia de algodão e faixas largas de cetim para amarrar sob o queixo',
    materials: ['Renda francesa chantilly', 'Cambraia de algodão pura'],
    hardware: ['Fitas largas de gorgorão ou cetim']
  },
  'Padded Alice Headband': {
    cut: 'Tiara larga acolchoada em relevo arredondado alto no topo da cabeça',
    details: 'Estrutura interna ergonômica flexível revestida com espuma densa e forro de veludo ou cetim sem costuras externas',
    materials: ['Veludo de seda', 'Cetim brilhante', 'Espuma de alta densidade'],
    hardware: ['Estrutura interna flexível com ponteiras protegidas']
  },
  'Cat-Ear Headphones': {
    cut: 'Headset circumaural moderno com arcos ergonômicos e orelhas felinas luminosas acopladas',
    details: 'Almofadas auriculares em couro sintético macio, iluminação LED RGB nas conchas e nas orelhas superiores',
    materials: ['Polímero ABS injetado fosco', 'Alumínio escovado', 'Espuma viscoelástica'],
    hardware: ['Haste extensível de aço inox', 'Conectores USB/P3 banhados a ouro']
  },
  'Double Ribbon Pigtail Bows': {
    cut: 'Par de laços médios em fita de gorgorão para fixação simétrica em maria-chiquinha ou tranças',
    details: 'Nó central estruturado com acabamento reforçado, pontas diagonais seladas a calor anti-desfiamento',
    materials: ['Gorgorão encorpado', 'Fita de cetim acetinada'],
    hardware: ['Elásticos de cabelo reforçados ou presilhas tic-tac de metal']
  },
  'Halo Headband with Feather Wings': {
    cut: 'Diadema metálico invisível sustentando uma auréola flutuante acompanhada de pequenas asas laterais',
    details: 'Asas de penas alvas naturais sobre base aramada, auréola rígida dourada ou prateada suspensa por suportes finos',
    materials: ['Penas naturais selecionadas', 'Haste metálica ultrafina', 'Arame de joalheria'],
    hardware: ['Tiara metálica flexível de apoio']
  },
  'Pillbox Hat with Netted Veil': {
    cut: 'Chapéu clássico estilo caixa de pílula de copa reta circular rígida e sem abas',
    details: 'Véu de tela birdcage (rede de olhos abertos) caindo suavemente sobre os olhos, broche floral ou nó de fita na lateral',
    materials: ['Feltro de lã moldado', 'Tule de rede francês (birdcage netting)'],
    hardware: ['Pente interno de fixação de metal']
  },
  'Silk Head Scarf': {
    cut: 'Lenço quadrado de proporção 70x70cm para amarração na cabeça em triângulo clássico retrô',
    details: 'Bainha enrolada à mão com acabamento de alta-costura, estampa gráfica geométrica ou barroca com brilho nobre',
    materials: ['Twill de seda pura 100%', 'Cetim de seda natural'],
    hardware: ['Sem ferragens']
  },
  'Tortoiseshell Claw Clip': {
    cut: 'Presilha piranha curva anatômica com dentes entrelaçados para prender coques e mechas',
    details: 'Padrão tartaruga translúcido em acetato com polimento de alto brilho, mola de alta pressão oculta',
    materials: ['Acetato de celulose ecológico', 'Resina brilhante'],
    hardware: ['Mola espiral de aço inox reforçada']
  },
  'Chrome Visor Cap': {
    cut: 'Viseira esportiva futurista de aba arqueada contínua sem copa superior',
    details: 'Superfície frontal espelhada cromada reflexiva total, tira elástica traseira com velcro de ajuste rápido',
    materials: ['Policarbonato cromado espelhado', 'Neoprene respirável'],
    hardware: ['Fita elástica traseira com fivela de perfil baixo']
  },
  'Floppy Felt Wide-Brim Hat': {
    cut: 'Copa suave arredondada com aba extra larga ondulada e maleável estilo anos 70',
    details: 'Feltro macio que cria ondulações fluidas com o movimento, fita de couro fino trançado ao redor da copa',
    materials: ['Feltro de lã de pelo macio', 'Couro natural finíssimo'],
    hardware: ['Pequena fivela metálica envelhecida na tira']
  },
  'Pearl Hair Pins': {
    cut: 'Conjunto de grampos e bobs finos com pérolas esféricas cravejadas em linha',
    details: 'Grampos metálicos com acabamento dourado ou prateado com pérolas sintéticas de diâmetros graduados',
    materials: ['Pérolas de vidro lustradas', 'Metal esmaltado'],
    hardware: ['Grampos flexíveis de pressão']
  },
  'Structured Curved-Brim Ball Cap': {
    cut: 'Boné clássico de beisebol com 6 painéis estruturados na frente e aba pré-curvada esportiva',
    details: 'Ilhós bordados de ventilação, fita interna antitranspirante reforçada, ajuste traseiro por tira de tecido com fivela de pressão',
    materials: ['Sarja de algodão peletizada', 'Lona leve'],
    hardware: ['Fivela de fita metálica escovada com passador']
  },
  'Felt Cowboy Hat': {
    cut: 'Copa alta com vinco central clássico (cattleman crease) e abas laterais rigidamente curvadas para cima',
    details: 'Feltro grosso engomado impermeável, faixa de couro estreita na base da copa com fivela ornamental gravada',
    materials: ['Feltro de castor ou lã batida pesada rígida'],
    hardware: ['Fivela metálica western cinzelada']
  },
  'Folded Bandana Head Wrap': {
    cut: 'Faixa dobrada de bandana amarrada ao redor da testa e têmporas com nós aparentes',
    details: 'Estampa paisley tradicional clássica, tecido de algodão lavado suave e respirável',
    materials: ['Tricoline de algodão 100%'],
    hardware: ['Sem ferragens (amarração manual por nó)']
  },
  'Pom-Pom Knit Beanie': {
    cut: 'Gorro volumoso de malha com dobra larga na barra e pompom felpudo no topo',
    details: 'Ponto de tricô canelado em relevo espesso, pompom de fios de lã ou pele sintética de alto volume',
    materials: ['Lã acrílica encorpada', 'Pele sintética no pompom'],
    hardware: ['Sem ferragens']
  },
  'Rhinestone Trucker Cap': {
    cut: 'Boné trucker de copa frontal alta espumada com tela mesh respirável na traseira e aba curva',
    details: 'Bordado frontal icônico decorado com strass brilhantes aplicados, fecho traseiro snapback de plástico',
    materials: ['Poliéster acolchoado frontal', 'Tela mesh de poliamida'],
    hardware: ['Fecho snapback regulável plástico de pinos']
  },
  'Space Age Bubble Helmet Hat': {
    cut: 'Cúpula esférica translúcida inspirada no design aeroespacial retrô dos anos 1960',
    details: 'Viseira curva com vedação inferior acolchoada, anel de fixação na base com recortes de ventilação circulares',
    materials: ['Acrílico translúcido moldado', 'Alumínio polido'],
    hardware: ['Anel de travamento com rebites de cabeça chata']
  },
  'Straw Boater Hat': {
    cut: 'Copa perfeitamente plana e cilíndrica com aba circular curta e reta rígida (estilo canotier)',
    details: 'Trançado rígido de palha engomada, fita larga de gorgorão listrado bicolores envolvendo a copa com laço plano',
    materials: ['Palha de trigo densamente trançada', 'Fita de gorgorão'],
    hardware: ['Sem ferragens']
  },
  'Faux Fur Trapper Hat': {
    cut: 'Gorro de aviador com abas auriculares acolchoadas que descem para proteger o queixo e bochechas',
    details: 'Forro e debruados em pele sintética felpuda espessa, tiras inferiores com fivela snap para prender sob o queixo ou no topo',
    materials: ['Pele sintética sherpa/felpuda', 'Nylon impermeável externo'],
    hardware: ['Fivela de liberação rápida de plástico']
  },
  'Studded Leather Biker Cap': {
    cut: 'Quepe estilo motociclista/militar de couro estruturado com aba frontal curta envernizada',
    details: 'Fileira de tachas piramidais metálicas na cinta frontal, corrente prateada sobreposta à pala da aba',
    materials: ['Couro bovino natural rígido', 'Verniz na aba'],
    hardware: ['Corrente de metal prateada', 'Tachas piramidais de aço', 'Botões laterais de âncora']
  },
  'Leather Aviator Flight Cap': {
    cut: 'Capacete maleável de piloto dos anos 1930 contornando o crânio com abas auriculares perfuradas',
    details: 'Costuras pespontadas duplas anatômicas, forro interno de lã de carneiro macia e tira de queixo com fivela de rolete',
    materials: ['Couro bovino envelhecido distressed', 'Lã de carneiro natural'],
    hardware: ['Fivelas de rolete em latão envelhecido', 'Botões de pressão de fixação para óculos']
  },
  'Mini Top Hat with Lace & Roses': {
    cut: 'Cartola miniatura rígida cilíndrica usada inclinada na lateral da cabeça sobre tiara ou presilha',
    details: 'Revestimento de veludo preto com aplicações de rosas de tecido artesanais, babados de renda e correntes delicadas pendentes',
    materials: ['Feltro estruturado', 'Veludo escuro', 'Renda chantilly'],
    hardware: ['Presilhas metálicas inferiores ocultas para fixação no penteado']
  },
  'Terry Cloth Headband': {
    cut: 'Faixa esportiva tubular elástica ajustada à testa para contenção de suor',
    details: 'Tecido atoalhado absorvente de malha felpuda macia com alta elasticidade e listras atléticas retrô contrastantes',
    materials: ['Malha atoalhada de algodão com elastano'],
    hardware: ['Sem ferragens']
  },
  'Greek Fisherman Cap': {
    cut: 'Copa macia desestruturada com aba rígida frontal curta e cinta ornamental trançada sobre a base',
    details: 'Bordados de ramos de louro em relevo na aba, cordão náutico trançado frontal fixado por botões metálicos gravados',
    materials: ['Sarja de lã espessa', 'Veludo cotelê ou algodão grosso'],
    hardware: ['Botões de metal gravados de âncora']
  },
  'Classic Chef Toque': {
    cut: 'Copa alta cilíndrica com dezenas de pregas verticais franzidas (plissadas) no topo da base reta',
    details: 'Base rígida engomada com altura proporcional tradicional, tecido branco impecável resistente a calor',
    materials: ['Tricoline de algodão engomado 100%'],
    hardware: ['Sem ferragens (fechamento por velcro ou botão de tecido oculto)']
  },

  // ── ÓCULOS & VISORES ──
  'Round Tinted Hippie Sunglasses': {
    cut: 'Aros circulares finos de diâmetro médio com lentes translúcidas coloridas em degradê suave',
    details: 'Hastes ultrafinas de metal com ponteiras de silicone, plaquetas nasais móveis ajustáveis',
    materials: ['Aço inoxidável dourado', 'Lentes de policarbonato coloridas'],
    hardware: ['Parafusos minúsculos de dobradiça de precisão']
  },
  'Face Gems & Rhinestone Stickers': {
    cut: 'Aplicações adesivas de pedrarias e cristais facetados dispostos ao redor das sobrancelhas e maçãs do rosto',
    details: 'Base autocolante de grau cosmético com brilho iridescente que reflete luz em múltiplos prismas',
    materials: ['Cristais acrílicos lapidados', 'Glitter cosmético'],
    hardware: ['Adesivo hipoalergênico']
  },
  'Classic Wayfarer Sunglasses': {
    cut: 'Armação trapezoidal robusta de cantos superiores suavemente angulados',
    details: 'Rebites metálicos horizontais nas extremidades frontais superiores, hastes espessas com alma de metal interna',
    materials: ['Acetato preto polido espesso', 'Lentes de cristal escuras'],
    hardware: ['Dobradiças de 5 pinos de metal reforçadas']
  },
  'Rimless Tinted Sunglasses': {
    cut: 'Lentes soltas sem aro externo fixadas diretamente na ponte nasal e hastes por micro-parafusos',
    details: 'Borda facetada bisotada das lentes, degradê suave nos tons rosa, azul ou âmbar característico dos anos 2000',
    materials: ['Titânio leve', 'Policarbonato bisotado'],
    hardware: ['Parafusos de fixação direta na lente']
  },
  'Heart-Shaped Sunglasses': {
    cut: 'Armação moldada em formato lúdico de coração com cantos arredondados',
    details: 'Aros plásticos coloridos brilhantes com lentes protetoras escuras ou coloridas coordenadas',
    materials: ['Acetato moldado em alto relevo'],
    hardware: ['Dobradiças metálicas embutidas']
  },
  'Oversized Round Pastel Glasses': {
    cut: 'Armação circular ampla de grandes proporções com bordas translúcidas em tons doces pastel',
    details: 'Aros arredondados espessos com chanfro suave para conforto na face, hastes confortáveis flexíveis',
    materials: ['TR90 flexível translúcido', 'Lentes transparentes anti-reflexo'],
    hardware: ['Dobradiças embutidas sem parafusos aparentes']
  },
  'Retro Surf Sunglasses': {
    cut: 'Armação esportiva de formato retangular alongado com curvatura envolvente sutil',
    details: 'Cores fluorescentes ou estampa neon retrô nos aros, lentes polarizadas espelhadas laranja ou azuis',
    materials: ['Polímero emborrachado flexível', 'Lentes polarizadas'],
    hardware: ['Pinos de articulação plásticos integrados']
  },
  'Pastel Surgical Face Mask': {
    cut: 'Máscara anatômica dobrável de 3 camadas com pregas horizontais ou corte 3D bico de pato',
    details: 'Clipe nasal metálico interno ajustável, elásticos auriculares ultramacios em tons rosa bebê ou menta',
    materials: ['Tecido não-tecido SMS respirável', 'Camada de filtro meltblown'],
    hardware: ['Clipe nasal de alumínio flexível embutido']
  },
  'Tiny Rectangular 90s Sunglasses': {
    cut: 'Armação horizontal ultra-estreita de perfil fino e minimalista',
    details: 'Lentes retangulares minúsculas escuras, hastes retas com perfil fino clássico do minimalismo dos anos 90',
    materials: ['Metal fosco ou acetato preto fino'],
    hardware: ['Parafusos de precisão em aço']
  },
  'Oversized Square Sunglasses': {
    cut: 'Armação quadrada de grandes dimensões cobrindo da sobrancelha às maçãs do rosto',
    details: 'Aros espessos e imponentes com linhas retas marcantes, lentes degradê profundas',
    materials: ['Acetato italiano premium com brilho de vidro'],
    hardware: ['Dobradiças de 7 dentes de alta resistência']
  },
  'Tortoiseshell Round Glasses': {
    cut: 'Aros circulares clássicos em padrão tartaruga texturizado marrom e âmbar',
    details: 'Ponte nasal em formato de fechadura (keyhole bridge), hastes com reforço metálico decorativo gravado',
    materials: ['Acetato padrão tartaruga vintage polido'],
    hardware: ['Rebites prateados nas hastes']
  },
  'Slim Futuristic Shield Sunglasses': {
    cut: 'Lente única contínua aerodinâmica sem separação central de perfil baixo e agressivo',
    details: 'Superfície espelhada cromada sem aro inferior, hastes anatômicas com saídas de ar aerodinâmicas',
    materials: ['Policarbonato espelhado de alta tenacidade'],
    hardware: ['Pinos de encaixe por pressão']
  },
  'Brass Steampunk Goggles with Loupes': {
    cut: 'Copas oculares cilíndricas de latão com almofadas de couro acolchoado e lentes de ampliação dobráveis',
    details: 'Lentes auxiliares circulares móveis em braços articulados, ranhuras de ventilação lateral com engrenagens decorativas',
    materials: ['Latão polido envelhecido', 'Couro natural marrom'],
    hardware: ['Parafusos de rolete de latão', 'Fivela de aperto na cinta de couro']
  },
  'Half-Face Filter Respirator': {
    cut: 'Máscara respiratória cobrindo nariz, boca e queixo com cartuchos de filtragem duplos laterais',
    details: 'Válvula de exalação frontal central de silicone, arneses de cabeça ajustáveis em 4 pontos de ancoragem',
    materials: ['Silicone medicinal macio flexível', 'Plástico ABS nos cartuchos'],
    hardware: ['Fivelas tensoras plásticas', 'Encaixes baioneta de troca rápida']
  },
  'Mirrored Ski Goggles': {
    cut: 'Lente esférica panorâmica ampla com curvatura dupla horizontal e vertical para campo de visão total',
    details: 'Espuma facial de tripla camada aveludada, aberturas superiores de ventilação com tela anti-neblina, tira elástica larga siliconada',
    materials: ['Lente dupla de policarbonato com película espelhada', 'Espuma hipoalergênica'],
    hardware: ['Fivelas duplas deslizantes na tira elástica de ajuste']
  },

  // ── LUVAS & BRAÇOS ──
  'Crochet Fingerless Gloves': {
    cut: 'Luvas sem dedos cobrindo do dorso da mão até a metade do antebraço em ponto de crochê vazado',
    details: 'Abertura anatômica para o polegar, bordas com acabamento de bico de crochê delicado em tons naturais',
    materials: ['Linha de algodão rústica', 'Fio mercerizado suave'],
    hardware: ['Sem ferragens']
  },
  'Short Lace Gloves': {
    cut: 'Luvas curtas terminando no pulso com corte anatômico justo aos dedos',
    details: 'Renda com desenhos florais recortados, borda superior finalizada com babadinho franzido e elástico discreto',
    materials: ['Renda elástica de poliamida com elastano'],
    hardware: ['Pequeno botão de madrepérola no pulso opcional']
  },
  'Short White Cotton Gloves': {
    cut: 'Luvas formais curtas no pulso com três nervuras pespontadas clássicas no dorso da mão',
    details: 'Costuras externas precisas entre os dedos, punho reto com elástico interior sutil para aderência perfeita',
    materials: ['Algodão penteado 100% de trama fechada'],
    hardware: ['Sem ferragens']
  },
  'Metallic Wet-Look Gloves': {
    cut: 'Luvas médias ajustadas ao braço com superfície líquida brilhante hiper-reflexiva',
    details: 'Costuras ultrafinas embutidas com elasticidade multidirecional, acabamento laminado que reluz à menor iluminação',
    materials: ['Spandex laminado metalizado com efeito wet-look'],
    hardware: ['Sem ferragens']
  },
  'Satin Wrist Gloves with Bow': {
    cut: 'Luvas delicadas na altura do punho com decote sutil em V no dorso',
    details: 'Pequeno laço de fita de cetim aplicado na borda externa do pulso com pingente de pérola central',
    materials: ['Cetim com elastano elástico e sedoso'],
    hardware: ['Sem ferragens']
  },
  'Detached Ruffle Sleeves': {
    cut: 'Mangas independentes destacadas que começam no bíceps com elástico e descem bufantes até o pulso',
    details: 'Múltiplas camadas de babados franzidos escalonados em cascata terminando em punhos elásticos delicados',
    materials: ['Organza translúcida', 'Chiffon de seda leve'],
    hardware: ['Elásticos internos franzidos']
  },
  'Fair Isle Wool Mittens': {
    cut: 'Mitenes tradicionais fechadas com compartimento único para os quatro dedos e polegar separado',
    details: 'Padronagem jacquard geométrica tradicional escocesa (Fair Isle) em tons contrastantes, punho canelado longo e elástico',
    materials: ['Lã pura de Shetland densamente tecida'],
    hardware: ['Sem ferragens']
  },
  'Leather Riding & Work Gloves': {
    cut: 'Luvas de cano curto reforçadas com reforço em camadas duplas na palma e entre os dedos de rédea',
    details: 'Costuras em pesponto duplo resistente a atrito, fecho elástico no pulso com tira de couro e botão de pressão',
    materials: ['Couro de bezerro flexível e resistente a rasgos'],
    hardware: ['Botão snap metálico de alta pressão']
  },
  'Fingerless Fishnet Gloves': {
    cut: 'Luvas tubulares de malha arrastão que cobrem do pulso até a base dos nós dos dedos',
    details: 'Trama de losangos abertos elásticos com bainha canelada justa nas extremidades para fixação sem enrolar',
    materials: ['Nylon arrastão elástico de alta tenacidade'],
    hardware: ['Sem ferragens']
  },
  'Insulated Ski Gloves': {
    cut: 'Luvas acolchoadas de alta proteção térmica com dedos pré-curvados ergonômicos e cano longo com vedação de neve',
    details: 'Palma antiderrapante emborrachada aderente, membrana impermeável interna respirável, tira de aperto com fivela no pulso e cordão elástico na barra',
    materials: ['Nylon ripstop impermeável', 'Isolamento Thinsulate', 'Reforço emborrachado'],
    hardware: ['Fivela de compressão no pulso', 'Mosquetão plástico lateral para unir o par']
  },
  'Terry Wristbands': {
    cut: 'Munhequeiras tubulares curtas e elásticas ajustadas aos pulsos',
    details: 'Tecido felpudo atoalhado denso de alto poder de absorção com elasticidade contínua e toque esportivo retrô',
    materials: ['Malha atoalhada de algodão e elastodieno'],
    hardware: ['Sem ferragens']
  },
  'Faux Fur Cuff Gloves': {
    cut: 'Luvas sociais de couro ou camurça com punho amplo adornado por volumosa gola de pele sintética',
    details: 'Forro térmico acetinado interno macio, punho debruado com pelagem felpuda macia e acabamento de alta classe',
    materials: ['Couro sintético nappa macio', 'Pele sintética de pelo longo'],
    hardware: ['Sem ferragens']
  },
  'Studded Leather Fingerless Gloves': {
    cut: 'Luvas sem dedos de corte agressivo com dorso aberto e fita de fechamento no pulso',
    details: 'Placas de tachas metálicas cônicas e piramidais rebitadas sobre os nós dos dedos, palma acolchoada antiderrapante',
    materials: ['Couro bovino espesso resistente'],
    hardware: ['Tachas metálicas de aço inox', 'Fecho de velcro com fivela de retorno']
  },
  'Leather Motorcycle Gauntlets': {
    cut: 'Luvas longas de cano largo estruturado que sobe cobrindo a metade do antebraço sobre a manga da jaqueta',
    details: 'Protetores rígidos moldados de carbono ou polímero nos nós dos dedos, tira de velcro de ajuste duplo no pulso e punho',
    materials: ['Couro de cabra de alta abrasão', 'Placas de proteção moldadas'],
    hardware: ['Fivelas tensoras de nylon e velcro de alta densidade']
  },
  'Nitrile Laboratory Gloves': {
    cut: 'Luvas finas descartáveis cirúrgicas ajustadas como uma segunda pele até o punho com viés enrolado',
    details: 'Superfície com textura micro-rugosa nas pontas dos dedos para aderência de precisão, ausência de pó interno',
    materials: ['Borracha de nitrilo sintética hipoalergênica'],
    hardware: ['Sem ferragens']
  },
  'Heat-Resistant Kitchen Gloves': {
    cut: 'Luvas grossas acolchoadas de proteção térmica estendidas até o antebraço',
    details: 'Costuras em fio de aramida anti-chama, estampa de silicone antiderrapante em linhas na palma para aderência a panelas quentes',
    materials: ['Fibras térmicas de Nomex/Kevlar', 'Silicone de grau culinário'],
    hardware: ['Alça de tecido na borda para pendurar']
  },

  // ── BOLSAS & MOCHILAS ──
  'Straw Basket Tote': {
    cut: 'Bolsa tote ampla aberta em formato de cesto de palha trançada com base plana estável',
    details: 'Alças duplas em couro pespontado rebitadas no corpo da bolsa, borda superior com acabamento irregular natural trançado',
    materials: ['Palha de ráfia trançada à mão', 'Couro atanado nas alças'],
    hardware: ['Rebites de reforço em latão nas alças']
  },
  'Coffin-Shaped Chain Bag': {
    cut: 'Bolsa transversal estruturada rígida com silhueta icônica em formato de caixão gótico',
    details: 'Abertura frontal com zíper contínuo ao redor do perímetro, cruz prateada em relevo na tampa e alça de corrente metálica pesada',
    materials: ['Couro sintético PU rígido estruturado', 'Forro de veludo vermelho'],
    hardware: ['Alça de corrente de elos metálicos prateados', 'Puxador de zíper em formato de morcego/cruz']
  },
  'Charm-Covered Tote Bag': {
    cut: 'Sacola tote espaçosa de lona com alças longas de ombro personalizada com dezenas de penduricalhos',
    details: 'Aplicação maximalista de chaveiros de pelúcia, pins metálicos, fitas estampadas e pequenos laços presos nas alças e costuras',
    materials: ['Canvas de algodão pesado cru 12oz', 'Enfeites de pelúcia e metal'],
    hardware: ['Mosquetões de chaveiro, argolas em D metálicas e ilhoses decorativos']
  },
  'Kawaii Mini Backpack with Charms': {
    cut: 'Mochilinha compacta de formato abaulado com bolso frontal transparente estilo ita-bag para expor broches',
    details: 'Zíperes em cores pastel contrastantes com puxadores em formato de estrela ou coração, forro interno com divisórias para celular',
    materials: ['Couro sintético fosco pastel', 'Painel frontal de vinil transparente'],
    hardware: ['Zíperes de nylon colorido com puxadores metálicos estilizados']
  },
  'Mini Heart-Shaped Bag': {
    cut: 'Bolsinha compacta esculpida em formato de coração simétrico de perfil rígido',
    details: 'Alça transversal fina removível com mosquetões, fecho superior com zíper duplo e acabamento perolado ou envernizado',
    materials: ['Couro envernizado (patent leather)', 'Forro de cetim macio'],
    hardware: ['Argolas e mosquetões de metal dourado reluzente']
  },
  'Recycled Patchwork Tote': {
    cut: 'Bolsa sacola desestruturada ampla montada a partir de retalhos geométricos reaproveitados',
    details: 'Costuras aparentes em pesponto rústico unindo pedaços de jeans, lonas e sarjas com lavagens contrastantes',
    materials: ['Retalhos de tecidos reciclados (denim, canvas, sarja)'],
    hardware: ['Sem ferragens metálicas']
  },
  'Beaded Evening Clutch': {
    cut: 'Carteira de mão rígida retangular compacta com fecho superior de fecho beijo (kiss-lock)',
    details: 'Superfície inteiramente bordada à mão com canutilhos e miçangas de vidro brilhantes formando padrões florais requintados',
    materials: ['Bordado de pedrarias e miçangas', 'Base de cetim estruturada'],
    hardware: ['Fecho beijo de metal esculpido com fecho de esfera']
  },
  'Fringed Suede Saddle Bag': {
    cut: 'Bolsa tiracolo arredondada em formato de sela hípica com aba frontal curva sobreposta',
    details: 'Franjas de camurça longas pendentes ao longo da borda inferior que balançam com o caminhar, fivela ocidental esculpida na frente',
    materials: ['Camurça bovina rústica aveludada', 'Couro atanado'],
    hardware: ['Fivela metálica gravada estilo western', 'Rebites de fixação']
  },
  'Holographic Mini Bag': {
    cut: 'Bolsinha geométrica moderna com ângulos retos e material reflexivo com efeito arco-íris',
    details: 'Acabamento espelhado que decompõe a luz branca em espectros coloridos iridescentes a cada ângulo de visão',
    materials: ['TPU holográfico laminado de alta durabilidade'],
    hardware: ['Zíper invertido com puxador de acrílico prismático']
  },
  'Structured Leather Doctor Bag': {
    cut: 'Bolsa clássica de médico com armação superior metálica sanfonada de boca larga que trava aberta',
    details: 'Alça curta de mão arredondada reforçada, cantoneiras inferiores de couro rebitadas e fecho central de chave com trava de pressão',
    materials: ['Couro bovino encorpado de flor integral (full grain)'],
    hardware: ['Armação sanfonada de latão polido', 'Fecho de pressão com orifício de chave']
  },
  'Bow-Trimmed Mini Shoulder Bag': {
    cut: 'Bolsa de ombro retangular estreita estilo baguette anos 2000 para uso rente à axila',
    details: 'Laços delicados de fita de cetim aplicados nas junções das alças, tecido acetinado acolchoado com pespontos suaves',
    materials: ['Cetim duchese acolchoado levemente', 'Forro de tafetá'],
    hardware: ['Zíper fino de nylon com puxador metálico discreto']
  },
  'Charm-Decorated School Satchel': {
    cut: 'Bolsa transversal de estudante rígida com aba dupla frontal presa por duas tiras de fivela paralelas',
    details: 'Alça de mão superior e alça longa transversal regulável com chaveiros de mascotes e penduricalhos típicos colegiais',
    materials: ['Couro sintético espesso fosco resistente'],
    hardware: ['Fivelas de rolete metálicas frontais com botões magnéticos ocultos']
  },
  'Leather Satchel Briefcase': {
    cut: 'Pasta executiva clássica com divisórias internas para documentos e fecho de travamento duplo',
    details: 'Alça de mão ergonômica rebitada, costuras reforçadas em linha encerada grossa e bolsos frontais sob a pala principal',
    materials: ['Couro bovino rústico curtido ao vegetal'],
    hardware: ['Fechos de fivela com trava de pressão em latão fosco']
  },
  'Slouchy Hobo Bag': {
    cut: 'Bolsa ampla em formato de meia-lua desestruturada com caimento drapeado que afunda no centro',
    details: 'Alça larga contínua confortável para o ombro, abertura principal com zíper flexível e interior cavernoso sem divisórias rígidas',
    materials: ['Pelica de couro macio', 'Camurça flexível'],
    hardware: ['Argolas metálicas de conexão de alça']
  },
  'Woven Raffia Bucket Bag': {
    cut: 'Bolsa cilíndrica em formato de balde (bucket bag) com fundo circular estruturado em trançado natural',
    details: 'Fecho superior por cordão tipo saco (drawstring) em tecido de algodão embutido, alça transversal de couro fino regulável',
    materials: ['Fibras naturais de ráfia trançada', 'Cordão de algodão'],
    hardware: ['Ilhoses metálicos por onde passa o cordão de aperto']
  },
  'Nylon Baguette Shoulder Bag': {
    cut: 'Bolsinha horizontal compacta e esguia inspirada no design minimalista de luxo do final dos anos 1990',
    details: 'Alça curta de couro ajustada ao ombro, zíper metálico plano e placa triangular de logo esmaltada na frente',
    materials: ['Nylon balístico acetinado de alta densidade'],
    hardware: ['Zíper metálico prateado com puxador gravado']
  },
  'Quilted Chain-Strap Bag': {
    cut: 'Bolsa retangular com tampa frontal inteiramente acolchoada em padrão de losangos matelassados regulares',
    details: 'Alça de corrente metálica dourada entrelaçada com tira de couro que pode ser usada dupla no ombro ou longa transversal',
    materials: ['Couro nappa acolchoado macio'],
    hardware: ['Fecho torniquete rotativo de metal', 'Corrente metálica dourada com couro']
  },
  'Quilted Puffer Belt Bag': {
    cut: 'Pochete anatômica curva confeccionada em gomos bufantes acolchoados para uso na cintura ou transversal no peito',
    details: 'Gomos volumosos com isolamento macio, fita larga de webbing ajustável e zíper com dentes plásticos grossos esportivos',
    materials: ['Nylon ripstop semibrilhante', 'Enchimento de espuma macia'],
    hardware: ['Fivela plástica de engate rápido (side-release buckle)']
  },
  'Waterproof Dry Bag': {
    cut: 'Saco estanque cilíndrico selado sem costuras permeáveis com fechamento superior por enrolamento (roll-top)',
    details: 'Três dobras na borda superior travadas por fivela garantem impermeabilidade total contra água e chuva, alça removível',
    materials: ['Lona de PVC emborrachada termoselada 500D'],
    hardware: ['Fivela plástica de engate rápido', 'Argolas em D plásticas para alça']
  },
  'Bio-Hazard Utility Pouch': {
    cut: 'Bolsa utilitária compacta modular projetada para contenção de amostras em cenários científicos ou pós-apocalípticos',
    details: 'Símbolo internacional de risco biológico estampado, fecho hermético com zíper vedado e fitas traseiras para fixação em cintos táticos',
    materials: ['Polímero emborrachado amarelo de alta visibilidade'],
    hardware: ['Zíper estanque selado de poliuretano', 'Botões de pressão táticos']
  },
  'Canvas Knife Roll Bag': {
    cut: 'Estojo enrolável em lona espessa com múltiplos bolsos verticais paralelos para facas e utensílios culinários',
    details: 'Aba protetora superior de tecido que dobra sobre as lâminas antes de enrolar, duas tiras de couro externas com fivelas para fechar o rolo',
    materials: ['Canvas encerado pesado 16oz', 'Tiras de couro atanado'],
    hardware: ['Fivelas metálicas de rolete', 'Rebites de reforço em cada divisória']
  },
  'Yoga Mat Carrier Tote': {
    cut: 'Bolsa lateral alongada com recortes passantes ou tiras externas projetadas para transportar um tapete de yoga enrolado',
    details: 'Compartimento central amplo para roupas e garrafa de água, alças de ombro largas e acolchoadas para conforto no transporte',
    materials: ['Canvas de algodão lavado leve', 'Malha mesh nos bolsos laterais'],
    hardware: ['Fivelas tensoras reguláveis para travar o tapete']
  },

  // ── CASACOS & JAQUETAS (OUTERWEAR) ──
  'Sheer Organza Overcoat': {
    cut: 'Sobretudo longo fluido com corte de alfaiataria em tecido completamente transparente e translúcido',
    details: 'Lapelas estruturadas, bolsos embutidos sem forro que revelam as camadas de roupa interiores, costuras francesas invisíveis',
    materials: ['Organza de seda ou poliéster cristal de toque seco'],
    hardware: ['Botões de madrepérola transparentes']
  },
  'Faux Fur Chubby Coat': {
    cut: 'Casaco curto volumoso de silhueta arredondada e felpuda que termina na altura do quadril',
    details: 'Pelagem sintética ultra macia e densa com forro de cetim encorpado, fechos ocultos de colchetes na carcela frontal',
    materials: ['Pele sintética de pelo médio denso', 'Forro de cetim charmeuse'],
    hardware: ['Colchetes de pele metálicos ocultos']
  },
  'Pastel Quilted Cropped Coat': {
    cut: 'Jaqueta cropped acolchoada terminando na cintura alta com gola arredondada suave',
    details: 'Pespontos acolchoados em padrão floral ou ondulado suave em tons doces de azul celeste ou rosa pastel',
    materials: ['Nylon leve acetinado', 'Enchimento térmico fino e macio'],
    hardware: ['Zíper frontal de metal prateado com puxador de argola']
  },
  'Holographic Windbreaker': {
    cut: 'Corta-vento leve e fluido com capuz ajustável e barra com elástico para bloquear o vento',
    details: 'Tecido com revestimento holográfico metálico que reflete cores prismáticas na luz ambiente, forro em tela mesh respirável',
    materials: ['Nylon com laminação holográfica iridescente'],
    hardware: ['Zíper invertido estanque', 'Stoppers elásticos plásticos no capuz']
  },
  'Knitted Poncho Cape': {
    cut: 'Capa ampla triangular que cai sobre os ombros com abertura central para a cabeça e franjas nas bordas',
    details: 'Tricô artesanal em ponto relevo com motivos étnicos ou nórdicos, caimento pesado que envolve os braços como um xale',
    materials: ['Fio de lã grossa mesclada', 'Alpaca macia'],
    hardware: ['Sem ferragens (veste pela cabeça)']
  },
  'Retro Insulated Ski Jacket': {
    cut: 'Jaqueta técnica de esqui dos anos 1980 com ombros estruturados e recortes color-block geométricos marcantes',
    details: 'Gola alta acolchoada com capuz escamoteável, punhos duplos com elástico anti-neve e saia interna para selagem na cintura',
    materials: ['Nylon taslan impermeável', 'Isolamento sintético de alta retenção'],
    hardware: ['Zíper tratorado de dentes grossos', 'Botões de pressão esmaltados contrastantes']
  },
  'Yellow Oilskin Slicker': {
    cut: 'Capa impermeável longa clássica de pescador com corte reto amplo e capuz com aba protetora',
    details: 'Tecido encerado/emborrachado amarelo de alta visibilidade 100% à prova dágua, costuras vulcanizadas e carcela com botões de pressão',
    materials: ['Lona encerada de algodão oilskin pesado', 'PVC impermeabilizado'],
    hardware: ['Botões de pressão anticorrosivos de latão marítimo']
  },
  'Cropped Wool Peacoat Jacket': {
    cut: 'Jaqueta estilo marinheiro (peacoat) encurtada na altura da cintura com corte trespassado (double-breasted)',
    details: 'Lapelas largas entalhadas, duas fileiras de botões grandes gravados com âncora e bolsos verticais aquecedores de mão',
    materials: ['Lã melton pesada de alta densidade'],
    hardware: ['Botões náuticos de massa dura com gravação de âncora']
  },
  'Long Black Leather Duster': {
    cut: 'Casaco de couro longo até o tornozelo com caimento reto dramático e fenda traseira alta para movimentação',
    details: 'Pala protetora de ombros sobreposta (storm capelet), gola ampla que pode ser levantada contra o vento e cinto de couro com fivela',
    materials: ['Couro bovino liso pesado e estruturado'],
    hardware: ['Fivelas e botões metálicos com banho escurecido oxidado']
  },
  'Quilted Gilet Vest': {
    cut: 'Colete sem mangas acolchoado ajustado com gola alta e cavas com debrum elástico',
    details: 'Costuras em padrão de losangos matelassados clássicos, acabamentos em veludo cotelê na gola e fendas laterais com botões de pressão',
    materials: ['Poliéster semibrilhante impermeável', 'Veludo cotelê nos detalhes'],
    hardware: ['Zíper de metal de duas vias', 'Botões de pressão metálicos']
  },
  'Shearling Aviator Jacket': {
    cut: 'Jaqueta clássica de piloto de bombardeiro com corte reto e gola ampla de pele de carneiro natural',
    details: 'Couro exterior envelhecido marrom profundo, todo o interior forrado com lã de carneiro felpuda visível na gola e punhos dobrados',
    materials: ['Couro duplo de carneiro com pelo natural (shearling)'],
    hardware: ['Fivelas de rolete metálicas nas tiras de ajuste da gola e cintura']
  },
  'Suede Fringe Jacket': {
    cut: 'Jaqueta reta de camurça anos 1970 com gola de camisa clássica e pala frontal pontuda',
    details: 'Franjas longas de camurça cortadas ao longo de toda a extensão do peito, costas e mangas que criam movimento espetacular',
    materials: ['Camurça bovina natural macia e aveludada'],
    hardware: ['Botões de pressão perolados ou de osso rústico']
  },
  'Bouclé Tweed Jacket': {
    cut: 'Casaquinho curto de alta-costura francês sem gola com silhueta reta e estruturada',
    details: 'Tecido de tweed bouclé com fios em laçada de texturas contrastantes, debrum trançado ao redor de todas as bordas e quatro bolsinhos frontais',
    materials: ['Tweed de lã bouclé com fios metálicos'],
    hardware: ['Botões ornamentais de metal dourado cinzelados']
  },
  'Waxed Cotton Barn Jacket': {
    cut: 'Casaco utilitário de campo reto e confortável com comprimento na altura das coxas',
    details: 'Lona de algodão tratada com cera repelente à água, gola e punhos virados em veludo cotelê marrom e bolsos de fole gigantes',
    materials: ['Algodão encerado (waxed cotton) de alta gramatura', 'Veludo cotelê grosso'],
    hardware: ['Zíper duplo de latão reforçado com puxador de argola']
  },

  // ── CAMADA MÉDIA (MIDLAYER) ──
  'Mesh Long-Sleeve Layering Top': {
    cut: 'Segunda pele de manga longa inteiramente confeccionada em tela mesh fina e elástica para sobreposições visuais',
    details: 'Costuras externas planas overloque contrastantes em zigue-zague, gola redonda anatômica e barra com acabamento sem costura',
    materials: ['Mesh de poliéster com elastano ultrafino'],
    hardware: ['Sem ferragens']
  },
  'Fluffy Mohair Cardigan': {
    cut: 'Cardigã folgado oversized aconchegante com decote em V profundo e ombros caídos',
    details: 'Trama fofa com pelos longos escovados de mohair com toque aveludado suave, botões grandes de tartaruga ou madrepérola',
    materials: ['Fio de mohair com lã e poliamida'],
    hardware: ['Botões grandes de resina tartaruga']
  },
  'Puff-Sleeve Ribbon Blouse': {
    cut: 'Blusa romântica de silhueta acinturada com mangas curtas bufantes franzidas e estruturadas',
    details: 'Decote quadrado com pequenos babadinhos de renda, laços finos de fita de cetim aplicados no peito e nos punhos das mangas',
    materials: ['Popeline de algodão fina', 'Renda de entremeio'],
    hardware: ['Pequenos botões forrados de tecido nas costas']
  },
  'Peter Pan Collar Blouse': {
    cut: 'Blusa clássica de caimento reto com gola arredondada plana icônica (estilo Peter Pan)',
    details: 'Gola debruada em cor contrastante ou com acabamento em renda inglesa perfurada, punhos com botão único delicado',
    materials: ['Tricoline de algodão puro', 'Cambraia macia'],
    hardware: ['Botões de madrepérola na carcela frontal']
  },
  'Sailor Collar Seifuku Blouse': {
    cut: 'Blusa com corte reto e gola marinheira ampla quadrada nas costas com pontas triangulares na frente',
    details: 'Três listras brancas aplicadas ao longo de toda a borda da gola marinheira, laço ou gravatinha frontal de nó triangular',
    materials: ['Sarja leve de uniforme de algodão/poliéster'],
    hardware: ['Sem ferragens expostas']
  },
  'Sheer Organza Blouse': {
    cut: 'Blusa fluida ampla e estruturada em tecido rígido translúcido com mangas volumosas bispo',
    details: 'Gola laço (pussy-bow) longa que pode ser amarrada em nó ou laço no pescoço, punhos altos com múltiplos botões',
    materials: ['Organza de seda pura cristal'],
    hardware: ['Botões forrados minúsculos nos punhos']
  },
  'Brocade Waistcoat': {
    cut: 'Colete de alfaiataria ajustado ao corpo com decote em V clássico e pontas angulares na barra frontal',
    details: 'Tecido brocado com relevos florais e fios dourados entrelaçados, costas em cetim liso com fita e fivela de aperto lombar',
    materials: ['Jacquard brocado rico', 'Costas de cetim acetinado'],
    hardware: ['Botões de metal cinzelado dourados', 'Fivela de ajuste traseira']
  },
  'Printed Camp Collar Shirt': {
    cut: 'Camisa casual de caimento solto e quadrado (boxy) com gola cubana aberta em V sem botão no colarinho',
    details: 'Estampa tropical ou geométrica vibrante por toda a peça, carcela frontal com botões de madeira ou coco e fendas laterais',
    materials: ['Viscose de bambu fluida e fresca', 'Linho misto'],
    hardware: ['Botões naturais de coco polido']
  },
  'Technical Lab Coat': {
    cut: 'Jaleco/casaco reto de comprimento até o joelho com cortes ergonômicos e gola padre ou lapela limpa',
    details: 'Fechamento assimétrico com zíper vedado ou botões de pressão magnéticos, bolsos corte a laser com divisórias para instrumentos',
    materials: ['Poliéster técnico antiestático com tratamento repelente'],
    hardware: ['Fechos magnéticos de pressão ocultos', 'Zíperes invisíveis']
  },
  'Frilled Bolero Shrug': {
    cut: 'Bolero curtíssimo aberto terminando logo abaixo das axilas, cobrindo apenas ombros e braços',
    details: 'Múltiplos babados densos de renda ao longo de todo o decote e punhos das mangas compridas',
    materials: ['Renda floral elástica', 'Chiffon leve'],
    hardware: ['Colchete de metal discreto no centro do decote']
  },
  'Intarsia Color-Block Knit Sweater': {
    cut: 'Suéter de gola redonda com caimento regular em blocos de cores contrastantes puros integrados na tecelagem',
    details: 'Técnica intarsia onde as cores mudam sem sobreposição de fios no verso, barra e punhos canelados com elasticidade firme',
    materials: ['Fio de lã merino fina e algodão penteado'],
    hardware: ['Sem ferragens']
  },
  'Crochet Granny Cardigan': {
    cut: 'Cardigã aberto solto montado a partir de quadrados de crochê multicoloridos com flores centrais',
    details: 'Costuras de união artesanais em ponto baixo com fio preto ou cru de contraste, bordas com acabamento rústico',
    materials: ['Fio de algodão de alta torção'],
    hardware: ['Botões de madeira esculpida']
  },
  'Oversized Linen Button-Up Shirt': {
    cut: 'Camisa social ampla e despojada com ombros caídos e barra suavemente curva mais longa nas costas',
    details: 'Tecido de linho puro amassado naturalmente com bolso único no peito e mangas fáceis de enrolar',
    materials: ['Linho puro 100% pré-lavado (washed linen)'],
    hardware: ['Botões de madrepérola legítima']
  },
  'Frilled Jabot Blouse': {
    cut: 'Camisa clássica barroca com babado cascata frontal (jabô) descendo do colarinho até o meio do peito',
    details: 'Gola alta dobrada com babados de cambraia engomada, punhos em sino com renda sobreposta',
    materials: ['Algodão fino cambraia', 'Renda valenciana'],
    hardware: ['Broche de camafeu ou botões de pérola']
  },
  'Knit Sweater Vest': {
    cut: 'Colete de tricô sem mangas com decote em V clássico universitário e cavas caneladas confortáveis',
    details: 'Ponto arroz ou trança central discreta, barra e decote canelados com listras atléticas contrastantes',
    materials: ['Lã acrílica macia', 'Algodão penteado'],
    hardware: ['Sem ferragens']
  },
  'Patchwork Quilted Overshirt': {
    cut: 'Camisa-jaqueta grossa acolchoada confeccionada em blocos de tecidos variados unidos por matelassê',
    details: 'Pespontos em formato de onda unindo os retalhos à camada de manta interna, fechamento por botões de pressão metálicos',
    materials: ['Retalhos de algodão, flanela e lona', 'Enchimento térmico leve'],
    hardware: ['Botões de pressão metálicos esmaltados']
  },
  'Velour Zip Tracksuit Top': {
    cut: 'Jaqueta de agasalho curta ajustada em veludo plush macio com gola alta e zíper frontal completo',
    details: 'Brilho aveludado característico da era 2000, bolsos frontais canguru e puxador de zíper com logo ou strass',
    materials: ['Veludo plush de poliéster com elastano'],
    hardware: ['Zíper metálico prateado com puxador decorado']
  },
  'Haori Open-Front Kimono Jacket': {
    cut: 'Jaqueta tradicional japonesa de corte reto em T com mangas largas quadradas que caem abertas',
    details: 'Frente aberta sem abotoamento que se segura por cordões frontais trançados (haori himo), estampa interna ou externa artística',
    materials: ['Crepe de seda chirimen ou algodão estruturado'],
    hardware: ['Cordões trançados de seda para amarração']
  },
  'Long-Sleeve Rash Guard': {
    cut: 'Camiseta de lycra de compressão anatômica de manga longa com costuras planas ergonômicas',
    details: 'Proteção solar UV50+, tecido elástico quadridirecional de secagem ultrarrápida projetado para atrito contra pranchas de surf',
    materials: ['Poliamida com elastano de alta densidade'],
    hardware: ['Costuras flatlock antifricção']
  },
  'Shoulder-Pad Power Blouse': {
    cut: 'Camisa elegante dos anos 1980 com ombreiras estruturadas marcantes que ampliam a linha dos ombros',
    details: 'Decote transpassado ou abotoamento com carcela limpa, caimento acetinado drapeado com pregas que afunilam na cintura',
    materials: ['Cetim de seda crepe da china'],
    hardware: ['Botões forrados na mesma seda']
  },
  'Western Pearl-Snap Shirt': {
    cut: 'Camisa western com pala pontuda estilizada recortada na frente dos ombros e nas costas',
    details: 'Dois bolsos frontais com lapela em formato de asa de gaivota, costuras reforçadas em pesponto duplo e botões de pressão perolados',
    materials: ['Denim leve lavado', 'Algodão fio tinto xadrez'],
    hardware: ['Botões de pressão de madrepérola metálicos (pearl snaps)']
  },
  'Cropped Pearl-Button Cardigan': {
    cut: 'Cardigã fino curto na cintura com decote redondo e mangas longas justas e elegantes',
    details: 'Carcela frontal abotoada por pequenas pérolas esféricas peroladas cintilantes, acabamentos em ponto barra nas extremidades',
    materials: ['Tricô fino de viscose com poliamida e toque sedoso'],
    hardware: ['Botões de pérola sintética com haste metálica']
  },
  'Draped Silk Cowl Blouse': {
    cut: 'Regata ou blusa sem mangas com decote degagê (cowl neck) que forma drapeados fluidos em camadas no peito',
    details: 'Corte no viés para caimento líquido sobre o tronco, tecido de brilho acetinado suave que escorre sobre o corpo',
    materials: ['Seda pura charmeuse', 'Cetim de viscose encorpado'],
    hardware: ['Sem ferragens']
  },
  'Modern Hanbok Jeogori Top': {
    cut: 'Casaco curto tradicional coreano redesenhado para a moda moderna com transpasse frontal amarrado por laço longo (otgoreum)',
    details: 'Gola branca em faixa limpa (dongjeong), mangas levemente curvas em linha suave e tecido em cores sóbrias contemporâneas',
    materials: ['Linho misto estruturado', 'Algodão acetinado'],
    hardware: ['Laço de fita de tecido para amarração']
  },
  'Varsity Cardigan with Letter Patch': {
    cut: 'Cardigã pesado e volumoso de tricô com decote em V clássico colegial e listras esportivas nos punhos',
    details: 'Grande letra de aplique em tecido atoalhado (chenille) no peito esquerdo, bolsos frontais embutidos e botões grandes de massa',
    materials: ['Lã pesada com ponto canelado encorpado'],
    hardware: ['Botões grandes de resina']
  },
  'Classic Piqué Polo': {
    cut: 'Camisa polo clássica de manga curta com colarinho canelado estruturado e peitilho de 2 a 3 botões',
    details: 'Tecido de malha piqué com micro-relevo respirável em textura favo de mel, aberturas laterais curtas na barra reforçadas',
    materials: ['Malha piqué 100% algodão penteado de alta gramatura'],
    hardware: ['Botões perolados de 4 furos com costura cruzada']
  },
  'Thermal Quarter-Zip Fleece': {
    cut: 'Pulôver térmico de fleece com gola alta fechada por meio zíper frontal no peito (quarter-zip)',
    details: 'Puxador de cordão com ponteira plástica no zíper, tecido térmico escovado com retenção de calor e punhos elásticos finos',
    materials: ['Fleece micropolar sintético antipilling'],
    hardware: ['Zíper invertido de nylon com puxador esportivo']
  },
  'Tonal Monochrome Knit Polo': {
    cut: 'Camisa polo contemporânea de tricô fino sem botões com gola aberta limpa em formato de V minimalista',
    details: 'Construção monocromática sofisticada sem costuras aparentes, caimento reto refinado com barra e punhos sem elasticidade excessiva',
    materials: ['Fio de lã merino ultrafina com seda'],
    hardware: ['Sem ferragens (gola aberta inteiriça)']
  },
  'Double-Breasted Chef Jacket': {
    cut: 'Dólmã de chef de cozinha profissional com fechamento trespassado duplo reversível',
    details: 'Duas fileiras paralelas de 5 botões de nó de tecido ou pressão, gola mandarim/padre alta e bolso termômetro na manga esquerda',
    materials: ['Sarja de algodão pesada e resistente a manchas'],
    hardware: ['Botões de pressão ou botões de nó artesanais']
  },

  // ── TORSO & BASE (BASE LAYER) ──
  'Crochet Halter Top': {
    cut: 'Top cropped amarrado no pescoço e nas costas com decote triangular e costas totalmente abertas',
    details: 'Trabalho artesanal de crochê com motivos florais vazados, cordões longos com miçangas nas pontas para amarração',
    materials: ['Fio de algodão de torção firme'],
    hardware: ['Sem ferragens']
  },
  'Waffle Henley Long-Sleeve': {
    cut: 'Camiseta de manga longa com gola redonda e peitilho frontal abotoado de 3 botões',
    details: 'Malha térmica com textura quadriculada tipo waffle (favo), punhos canelados justos que não sobem no braço',
    materials: ['Malha waffle de algodão térmico encorpado'],
    hardware: ['Botões de madeira ou osso rústicos']
  },
  'Boxy Slogan Graphic Tee': {
    cut: 'Camiseta ampla de corte quadrado (boxy fit) com gola careca canelada grossa de 2.5cm',
    details: 'Estampa tipográfica marcante com frases irônicas ou logotipos em silk screen emborrachado de alta definição',
    materials: ['Algodão penteado pesado heavyweight 240g/m²'],
    hardware: ['Sem ferragens']
  },
  'Breton Stripe Top': {
    cut: 'Camiseta clássica de manga comprida com decote canoa largo expondo as clavículas e listras marinheiras horizontais',
    details: '21 listras clássicas azul-marinho sobre fundo branco cru, tecido firme de alta durabilidade e pequenas fendas laterais',
    materials: ['Algodão jersey pesado e denso'],
    hardware: ['Sem ferragens']
  },
  'Gingham Tie-Front Crop Top': {
    cut: 'Top curto com estampa xadrez miúda (vichy/gingham) que se amarra com nó frontal volumoso no centro do peito',
    details: 'Mangas curtas com elástico franzido, decote coração delicado e barra com lastex nas costas para ajuste perfeito',
    materials: ['Tricoline de algodão com estampa vichy'],
    hardware: ['Sem ferragens']
  },
  'Iridescent Scale Crop Top': {
    cut: 'Top justo sem mangas com corte cropped reto e alças finas reguláveis',
    details: 'Tecido coberto de lantejoulas ou textura emborrachada em formato de escamas de peixe com reflexo holográfico verde e violeta',
    materials: ['Malha com aplicações de escamas de lantejoulas iridescentes'],
    hardware: ['Reguladores de metal nas alças']
  },
  'Pastel Ruffle Camisole': {
    cut: 'Regata delicada com alças espaguete finíssimas e decote com múltiplos babadinhos franzidos em tom doce',
    details: 'Pequenos laços de fita de cetim no decote, bainha ondulada tipo frufru (lettuce edge) e toque sedoso',
    materials: ['Modal acetinado com elastano'],
    hardware: ['Reguladores de metal nas alças']
  },
  'Distressed Lace Camisole': {
    cut: 'Regatinha de cetim e renda com barras e pontas intencionalmente desgastadas e puídas estilo grunge',
    details: 'Entremeios de renda preta desfiada sobre tecido desbotado em lavagem estonada com pequenos puídos decorativos',
    materials: ['Viscose acetinada lavada', 'Renda de algodão puída'],
    hardware: ['Reguladores metálicos oxidados nas alças']
  },
  'Triangle Bikini Top': {
    cut: 'Top cortininha clássico com dois triângulos deslizantes sobre o cordão inferior com alças para amarrar no pescoço e costas',
    details: 'Bojos removíveis com forro duplo que não fica translúcido quando molhado, costuras invisíveis com elástico embutido',
    materials: ['Lycra praia de alta durabilidade com proteção UV'],
    hardware: ['Ponteiras metálicas inoxidáveis nos cordões']
  },
  'Rainbow Stripe Crop Tee': {
    cut: 'Baby tee cropped com listras multicoloridas horizontais vibrantes com as cores do arco-íris',
    details: 'Gola careca em ribana contrastante amarela ou vermelha, malha elástica que se molda confortavelmente ao tronco',
    materials: ['Jersey de algodão com elastano'],
    hardware: ['Sem ferragens']
  },
  'Sailor Seifuku Camisole': {
    cut: 'Regata curta justa com gola estilizada de marinheiro e gravatinha triangular integrada na frente',
    details: 'Acabamento em fita branca contrastante na gola azul, caimento leve e jovial com alças confortáveis',
    materials: ['Algodão com elastano de toque macio'],
    hardware: ['Sem ferragens']
  },
  'Satin Halter Top': {
    cut: 'Top de cetim com alça contínua que envolve a nuca deixando as costas completamente nuas e decote drapeado frontal',
    details: 'Brilho espelhado nobre que reflete pontos de luz, corte enviesado que modela a silhueta com caimento líquido',
    materials: ['Cetim de seda charmeuse encorpado'],
    hardware: ['Fecho de colchete discreto na nuca']
  },
  'Seashell Bra Top': {
    cut: 'Top com bojos esculpidos em formato tridimensional de conchas marinhas de vieira',
    details: 'Ranhuras em relevo no formato das conchas, acabamento perolado brilhante e alças decoradas com miçangas de pérola',
    materials: ['Bojos moldados com revestimento perolado', 'Cordões com pérolas'],
    hardware: ['Fecho de gancho metálico traseiro']
  },
  'Silver Lamé Bodysuit': {
    cut: 'Body de manga comprida e gola alta confeccionado em tecido metálico brilhante espelhado prateado',
    details: 'Tecido lamé líquido que reflete luz prateada contínua, costuras reforçadas embutidas e fecho de pressão na entreperna',
    materials: ['Malha lamé prateada com stretch'],
    hardware: ['Botões de pressão metálicos na entreperna']
  },
  'Lace-Trim Silk Camisole': {
    cut: 'Regata nobre com decote em V debruado com renda chantilly francesa recortada à mão nos contornos florais',
    details: 'Alças reguláveis ultrafinas, corte no viés que abraça o busto com elegância e barra levemente ondulada',
    materials: ['Seda pura 100%', 'Renda francesa chantilly'],
    hardware: ['Reguladores de metal finos nas alças']
  },
  'Tonal Silk Shell Top': {
    cut: 'Blusa sem mangas de alfaiataria com gola redonda fechada e corte reto solto minimalista',
    details: 'Costuras embutidas com forro de seda duplo que evita qualquer transparência, pequena fenda com botão forrado na nuca',
    materials: ['Crepe de seda pura de acabamento fosco elegante'],
    hardware: ['Pequeno botão de madrepérola na nuca']
  },
  'Fine-Gauge Knit Tank': {
    cut: 'Regata justa confeccionada em tricô fino com textura lisa e decote quadrado moderno',
    details: 'Acabamento tubular limpo nas cavas e decote sem costuras aparentes, densidade encorpada que não marca',
    materials: ['Tricô de viscose com poliamida e toque fresco'],
    hardware: ['Sem ferragens']
  },
  'Retro Tennis Tank': {
    cut: 'Regata esportiva de decote em V clássico com debrum canelado listrado em verde e azul-marinho',
    details: 'Pequeno bordado de raquetes cruzadas no peito esquerdo, malha canelada de alta compressão e respirabilidade',
    materials: ['Algodão esportivo com elastano'],
    hardware: ['Sem ferragens']
  },
  'Seamless Sports Bra Top': {
    cut: 'Top esportivo inteiriço sem costuras laterais com alças largas e faixa elástica reforçada sob o busto',
    details: 'Tecelagem sem costura com zonas de compressão diferenciadas para sustentação anatômica em tons pastéis ou neutros',
    materials: ['Microfibra de poliamida com elastano de alta densidade'],
    hardware: ['Sem ferragens']
  },
  'Rhinestone Tube Top': {
    cut: 'Top tomara-que-caia reto sem alças inteiramente bordado com linhas de strass brilhantes',
    details: 'Silicone interno aderente ao longo do decote para evitar deslizamento, forro duplo macio confortável contra a pele',
    materials: ['Tecido elástico denso com malha de strass aplicada'],
    hardware: ['Zíper lateral invisível']
  },

  // ── PARTE INFERIOR (BOTTOMS) ──
  'Layered Pastel Tutu Mini Skirt': {
    cut: 'Minissaia volumosa e rodada construída em múltiplas camadas de tule translúcido em tons pastel degradê',
    details: 'Cós elástico macio em cetim que não aperta a cintura, camadas escalonadas com bainha de corte a fio levemente armada',
    materials: ['Tule ilusão macio', 'Forro de cetim anti-transparência'],
    hardware: ['Cós elástico anatômico']
  },
  'Floral Sundress': {
    cut: 'Vestido de verão solto e esvoaçante com decote coração suave e saia rodada em formato evasê na altura do joelho',
    details: 'Alças finas de amarrar nos ombros com laços, estampa botânica de flores silvestres sobre fundo claro com bolsos embutidos nas costuras',
    materials: ['Algodão tricoline leve e fresco', 'Viscose fluida'],
    hardware: ['Zíper invisível na lateral']
  },
  'Metallic Foil Pleated Skirt': {
    cut: 'Saia plissada midi com pregas estreitas contínuas em tecido metalizado espelhado',
    details: 'Efeito laminado prateado brilhante que reluz em reflexos verticais nítidos ao caminhar, cós elástico preto contrastante',
    materials: ['Poliéster com laminação metálica plissada a ferro térmico'],
    hardware: ['Cós elástico estruturado']
  },
  'Color-Block Wide-Leg Trousers': {
    cut: 'Calça de alfaiataria com pernas retas extra largas divididas em grandes blocos assimétricos de cores puras contrastantes',
    details: 'Cós alto com passantes, bolsos faca e divisão vertical de tons diferentes entre as pernas esquerda e direita',
    materials: ['Sarja encorpada de algodão com viscose'],
    hardware: ['Colchete de alfaiataria embutido e zíper de metal']
  },
  'Faux Leather Mini Skirt': {
    cut: 'Minissaia reta justa (A-line sutil) confeccionada em couro sintético de alta espessura com cintura alta',
    details: 'Pespontos estruturados, zíper metálico traseiro visível e forro de malha aveludada macia que impede atrito contra as pernas',
    materials: ['Poliuretano PU de alta densidade imitação couro'],
    hardware: ['Zíper metálico aparente prateado']
  },
  'High-Waist Bikini Bottom': {
    cut: 'Calcinha de biquíni com cintura alta que sobe até a altura do umbigo com corte cavado nas pernas',
    details: 'Painel frontal forrado duplo com leve compressão abdominal e costuras embutidas que não marcam a pele',
    materials: ['Lycra praia com proteção UV50+'],
    hardware: ['Sem ferragens']
  },
  'Patchwork Maxi Skirt': {
    cut: 'Saia longa ampla em camadas franzidas horizontais (tiered) montada com retalhos de estampas e texturas variadas',
    details: 'Combinação de estampas florais, xadrez e veludo unidos por costuras reforçadas, cós com elástico e cordão de ajuste',
    materials: ['Retalhos de algodão, gaze e veludo leve'],
    hardware: ['Cordão de amarração com miçangas nas pontas']
  },
  'Chiffon Slip Gown': {
    cut: 'Vestido longo de gala cortado no viés que escorre pelo corpo até o chão com alças espaguete finas',
    details: 'Camada superior de chiffon translúcido esvoaçante sobre forro de cetim, decote sutil em V e fenda lateral discreta',
    materials: ['Chiffon de seda pura', 'Forro de cetim charmeuse'],
    hardware: ['Reguladores de metal nas alças']
  },
  'Pinafore Jumper Dress': {
    cut: 'Vestido avental sem mangas com alças largas que cruzam nas costas e decote quadrado sobreposto à camisa',
    details: 'Saia evasê com pregas largas frontais, bolsos aplicados profundos e botões de madeira laterais no cós',
    materials: ['Sarja de algodão encorpada', 'Lã fria xadrez'],
    hardware: ['Botões de madeira ou fivelas de jardineira metálicas']
  },
  'Ribbon-Trim Tiered Mini Dress': {
    cut: 'Vestido curto acinturado com corpete ajustado e saia curta rodada em três camadas franzidas sobrepostas',
    details: 'Cada camada é debruada com fita de cetim contrastante preta ou rosa, decote fechado com laço de fita no colarinho',
    materials: ['Tricoline acetinada com fitas de cetim'],
    hardware: ['Zíper invisível nas costas']
  },
  'Batik Sarong Wrap Skirt': {
    cut: 'Saia envelope de amarrar na lateral com pontas assimétricas e fenda natural em tecido estampado artesanal',
    details: 'Estampa tradicional em técnica batik de tingimento por cera em motivos orgânicos solares com franjas sutis nas pontas',
    materials: ['Viscose de algodão fluida e leve'],
    hardware: ['Fita longa do próprio tecido para nó lateral']
  },
  'Flowy Linen Wide-Leg Pants': {
    cut: 'Calça pantalona super ampla e esvoaçante de pernas soltas e caimento vertical relaxado',
    details: 'Cós alto plano na frente com elástico suave nas costas, bolsos laterais faca profundos e tecido com textura porosa nobre',
    materials: ['Linho puro pré-lavado com caimento macio'],
    hardware: ['Cordão interno de ajuste em algodão cru']
  },
  'Linen Drawstring Shorts': {
    cut: 'Shorts de caimento relaxado com comprimento no meio da coxa e cós elástico com cordão de amarração frontal',
    details: 'Bolsos faca confortáveis, barra com dobra italiana fixa e tecido de linho respirável ideal para climas quentes',
    materials: ['Linho puro misto com algodão'],
    hardware: ['Ponteiras de madeira no cordão de ajuste']
  },
  'Metallic Zip Space Jumpsuit': {
    cut: 'Macacão inteiriço futurista de manga comprida com modelagem ajustada e recortes anatômicos nos joelhos e cotovelos',
    details: 'Grande zíper metálico frontal central de duas vias que vai do queixo ao quadril, gola alta e detalhes em tiras reflexivas',
    materials: ['Tecido laminado sintético prateado com elasticidade'],
    hardware: ['Zíper tratorado de duas vias prateado de destaque']
  },
  'Neon Spandex Leggings': {
    cut: 'Calça legging anatômica de alta compressão em cores neon ultrabrilhantes (verde-limão, pink elétrico ou ciano)',
    details: 'Cintura alta com cós duplo largo sem elástico que não enrola, costuras reforçadas em flatlock antifricção',
    materials: ['Spandex de alto brilho com proteção UV'],
    hardware: ['Costuras flatlock reforçadas']
  },
  'Biohazard Coverall Jumpsuit': {
    cut: 'Macacão de proteção integral amplo com capuz integrado e elásticos nos punhos e tornozelos para vedação',
    details: 'Cor amarelo de segurança com fechamento por zíper frontal coberto por carcela autoadesiva impermeável',
    materials: ['Polietileno de alta densidade Tyvek anti-contaminação'],
    hardware: ['Zíper de nylon com carcela de proteção']
  },
  'Board Shorts': {
    cut: 'Bermuda de surf longa terminando logo acima dos joelhos com pernas retas sem elástico na cintura',
    details: 'Cós plano rígido com braguilha de neoprene e cordão de amarração frontal, bolso lateral com ilhós de drenagem de água',
    materials: ['Poliéster com elastano quadridirecional e acabamento repelente'],
    hardware: ['Ilhós de latão inoxidável no bolso e cordão']
  },
  'Denim Dungarees': {
    cut: 'Jardineira/macacão clássico de denim com pernas retas, suspensórios ajustáveis e babador frontal com bolso porta-ferramentas',
    details: 'Costuras triplas em linha ocre contrastante, botões de pressão jeans nas laterais do quadril e alças cruzadas nas costas',
    materials: ['Denim 100% algodão rígido 12oz de alta resistência'],
    hardware: ['Fivelas de jardineira em latão envelhecido e botões metálicos']
  },
  'Fishtail Sequin Maxi Skirt': {
    cut: 'Saia longa ajustada no quadril e coxas que se abre dramaticamente a partir dos joelhos em cauda de sereia (fishtail)',
    details: 'Superfície inteiramente bordada com lantejoulas brilhantes que refletem tons de concha e água marinha, zíper traseiro embutido',
    materials: ['Malha com bordado contínuo de paetês'],
    hardware: ['Zíper invisível traseiro']
  },
  'High-Waist Capri Pants': {
    cut: 'Calça justa com comprimento até a metade da panturrilha (pescador) e cintura alta clássica dos anos 1950',
    details: 'Pequena fenda de 5cm na lateral da barra de cada perna, fechamento lateral por zíper invisível e tecido elástico estruturado',
    materials: ['Brim acetinado com bastante elastano'],
    hardware: ['Zíper invisível lateral']
  },
  'High-Waist Pleated Aviator Trousers': {
    cut: 'Calça de alfaiataria militar de cintura altíssima com pregas duplas volumosas nos quadris e pernas afuniladas no tornozelo',
    details: 'Passadores de cinto largos com fecho de botão duplo no cós, bolsos utilitários frontais com abas e barras abotoadas nos tornozelos',
    materials: ['Sarja pesada de lã e algodão verde oliva ou cáqui'],
    hardware: ['Botões de massa militar e fivela de ajuste lateral no cós']
  },
  'Super Wide-Leg Jeans': {
    cut: 'Calça jeans de pernas retas gigantescas e volumosas que caem em dobras amplas cobrindo os sapatos',
    details: 'Cintura média com passadores largos, lavagem estonada vintage clara e barra larga desfeita com desfiado sutil',
    materials: ['Denim rígido 100% algodão pesado sem elastano'],
    hardware: ['Botão de liga metálica e rebites clássicos de cobre']
  },
  'Swing Circle Skirt': {
    cut: 'Saia cortada em círculo completo de 360 graus que se abre em volume monumental quando em movimento de dança',
    details: 'Cós estreito estruturado que acentua a cintura, estampa retrô de poá (bolinhas) e caimento volumoso sustentado',
    materials: ['Algodão encorpado engomado'],
    hardware: ['Zíper e botão metálico no cós']
  },
  'Tiered Prairie Maxi Skirt': {
    cut: 'Saia longa e ampla dividida em três camadas horizontais franzidas com volume crescente em direção à barra',
    details: 'Estampa floral campestre delicada, cós elástico com cordão de amarração e detalhes de entremeio de renda em cada costura',
    materials: ['Gaze de algodão suave com textura rústica'],
    hardware: ['Cordão de tecido para amarração']
  },
  'Hemp Drawstring Trousers': {
    cut: 'Calça reta e solta confeccionada em fibra ecológica sustentável de cânhamo com caimento rústico e natural',
    details: 'Cós elástico confortável com cordão de algodão cru, bolsos faca e textura têxtil com nós visíveis naturais da fibra',
    materials: ['Tecido 100% cânhamo ecológico respirável'],
    hardware: ['Sem ferragens']
  },
  'Jodhpur Riding Breeches': {
    cut: 'Calça hípica de montaria tradicional com volume exagerado nas coxas que se afunila subitamente abaixo dos joelhos',
    details: 'Reforço interno de camurça ou couro no interior dos joelhos contra atrito de sela e presilhas de fita sob a sola do pé',
    materials: ['Sarja encorpada com elastano de alta recuperação', 'Reforços de camurça'],
    hardware: ['Botões de pressão metálicos nos tornozelos']
  },
  'Tonal Wool Trousers': {
    cut: 'Calça de alfaiataria reta com vinco frontal afiado a ferro e caimento vertical impecável em tom neutro puro',
    details: 'Cós contínuo limpo sem passantes (clean waist), bolsos faca embutidos e barra simples com acabamento invisível',
    materials: ['Lã fria Super 130s de toque sedoso e caimento fluido'],
    hardware: ['Colchete interno de gancho de alfaiataria']
  },
  'Insulated Ski Salopettes': {
    cut: 'Calça de esqui com suspensórios elásticos ajustáveis e peitilho acolchoado para retenção térmica total',
    details: 'Reforço anti-corte de borda de esqui no interior dos tornozelos, polainas internas elásticas anti-neve com silicone aderente',
    materials: ['Nylon técnico 3L laminado com membrana impermeável', 'Isolamento térmico leve'],
    hardware: ['Fivelas de travamento nos suspensórios', 'Zíperes estanques impermeáveis']
  },
  'Low-Rise Bootcut Jeans': {
    cut: 'Calça jeans de cintura ultrabaixa (low-rise) ajustada no quadril e coxas que se alarga levemente do joelho até a barra (bootcut)',
    details: 'Bolsos traseiros com bordados ornamentais e aplicação de rebites e strass, lavagem estonada nos joelhos e coxas',
    materials: ['Denim com bastante elastano para ajuste perfeito ao corpo'],
    hardware: ['Botão brilhante de pressão e rebites cromados']
  },
  'Pumpkin Knee Breeches': {
    cut: 'Calções volumosos bufantes estilo elisabetano/renascentista cortados na altura dos joelhos',
    details: 'Acolchoamento estrutural interno que mantém o formato de abóbora redondo, faixas de veludo verticais e punhos justos abotoados nos joelhos',
    materials: ['Veludo cotelê nobre ou damasco encorpado', 'Forro de tafetá'],
    hardware: ['Botões forrados nos joelhos']
  },
  'Retro Surf Cutoff Shorts': {
    cut: 'Shorts jeans curtíssimo cortado a tesoura a partir de uma calça vintage com barra desfiada natural',
    details: 'Desfiados longos de fios brancos na barra, bolsos forrados aparecendo abaixo da linha de corte e lavagem bleached claríssima',
    materials: ['Denim 100% algodão desgastado'],
    hardware: ['Botão e rebites de cobre oxidado']
  },
  'Velour Low-Rise Track Pants': {
    cut: 'Calça de moletom em veludo plush com cintura baixa elástica e pernas amplas soltas',
    details: 'Cordão largo de fita de cetim no cós, bordado ou aplicação de strass no quadril traseiro e tecido aveludado super macio',
    materials: ['Veludo plush elástico de alto brilho'],
    hardware: ['Ponteiras de metal cromado no cordão de ajuste']
  },
  'Wool Houndstooth Midi Skirt': {
    cut: 'Saia midi de alfaiataria com comprimento abaixo do joelho em clássico padrão pied-de-poule (houndstooth)',
    details: 'Pences elegantes de cintura, fenda central traseira para liberdade ao caminhar e forro interno acetinado que não prende nas pernas',
    materials: ['Lã batida encorpada em padrão preto e branco'],
    hardware: ['Zíper invisível traseiro e colchete']
  },
  'Checkered Chef Pants': {
    cut: 'Calça folgada e confortável com pernas retas amplas e cós elástico com cordão de ajuste',
    details: 'Padronagem quadriculada miúda preta e branca tradicional de cozinheiro que camufla manchas, bolsos profundos funcionais',
    materials: ['Sarja de algodão respirável e resistente a lavagens industriais'],
    hardware: ['Sem ferragens (cós elástico com cordão)']
  },

  // ── CALÇADOS & MEIAS (FOOTWEAR) ──
  'Rainbow Striped Knee Socks': {
    cut: 'Meias até o joelho com punho canelado elástico decoradas com faixas horizontais de todas as cores do arco-íris',
    details: 'Malha de algodão macia com elastano que mantém as meias esticadas sem escorregar pela perna',
    materials: ['Algodão penteado com poliamida e elastano'],
    hardware: ['Sem ferragens']
  },
  'Chunky Platform Sandals': {
    cut: 'Sandália com sola plataforma contínua espessa e tiras largas sobre o peito do pé e tornozelo',
    details: 'Plataforma leve em EVA moldado de 8cm de altura com solado tratorado e fecho de velcro nas tiras',
    materials: ['Couro sintético ou tiras de nylon acolchoado', 'Sola em EVA'],
    hardware: ['Fivelas ou fechos de velcro reforçados']
  },
  'Iridescent Fish-Scale Tights': {
    cut: 'Meia-calça elástica de cintura alta com estampa holográfica em padrão de escamas de peixe reluzentes',
    details: 'Trama semitransparente com brilho verde-água e lilás conforme a luz incide nas pernas',
    materials: ['Poliamida com elastano fio 40D e acabamento holográfico'],
    hardware: ['Sem ferragens']
  },
  'Bow Over-the-Knee Socks': {
    cut: 'Meias compridas que ultrapassam o joelho (over-the-knee) com barra elástica canelada superior',
    details: 'Pequeno laço de fita de cetim aplicado no centro da barra superior de cada perna',
    materials: ['Malha de algodão canelada branca ou preta macia'],
    hardware: ['Sem ferragens']
  },
  'Espadrille Wedge Sandals': {
    cut: 'Sandália anabela com salto plataforma em cunha esculpido revestido de corda de juta trançada',
    details: 'Cabedal em lona de algodão fechado na frente e tiras longas de fita para amarrar ao redor do tornozelo',
    materials: ['Juta natural trançada na sola', 'Lona de algodão puro'],
    hardware: ['Sem ferragens (amarração manual por fitas de tecido)']
  },
  'Metallic Platform Boots': {
    cut: 'Botas de cano médio até a canela com solado plataforma reto imponente de 10cm de altura',
    details: 'Superfície inteiramente prateada metálica espelhada, zíper lateral para calce e bico arredondado amplo',
    materials: ['Poliuretano PU laminado espelhado prateado'],
    hardware: ['Zíper metálico lateral reforçado']
  },
  'Pastel Platform Sneakers': {
    cut: 'Tênis esportivo casual com solado plataforma de borracha de 6cm de altura em blocos de cores doces pastel',
    details: 'Painéis sobrepostos em camurça sintética lilás, menta e rosa bebê, cadarços largos e forro acolchoado',
    materials: ['Couro sintético e camurça pastel', 'Borracha leve na sola'],
    hardware: ['Ilhoses metálicos esmaltados em branco']
  },
  'Rocking Horse Platform Shoes': {
    cut: 'Sapato icônico com sola de madeira recortada em arco sob a sola imitando os pés de um cavalo de balanço',
    details: 'Cabedal estilo Mary Jane de couro com tiras cruzadas no tornozelo e bico arredondado Lolita',
    materials: ['Sola de madeira leve esculpida', 'Couro natural na gáspea'],
    hardware: ['Fivelas metálicas prateadas nas tiras']
  },
  'Rubber Wellington Boots': {
    cut: 'Botas de borracha impermeáveis de cano alto até o joelho com sola tratorada aderente contra lama',
    details: 'Borracha vulcanizada brilhante com fivela lateral ornamental e forro interno de algodão de secagem rápida',
    materials: ['Borracha natural vulcanizada 100% impermeável'],
    hardware: ['Fivela lateral metálica de ajuste']
  },
  'Heart-Buckle Platform Mary Janes': {
    cut: 'Sapato plataforma de salto bloco alto com fivelas metálicas em formato romântico de coração nas tiras frontais',
    details: 'Verniz preto brilhante (patent leather) com solado grosso tratorado e bico quadrado ou arredondado',
    materials: ['Verniz de poliuretano sintético de alto brilho'],
    hardware: ['Fivelas metálicas esculpidas em coração']
  },
  'Victorian Button Ankle Boots': {
    cut: 'Botinas de cano curto no tornozelo com fileira de botões decorativos na lateral e salto carretel clássico',
    details: 'Cabedal bicolor em couro com painel superior de tecido brocado e bico afilado refinado do século XIX',
    materials: ['Couro legítimo polido', 'Painéis de tecido damasco/brocado'],
    hardware: ['Fileira de 8 botões esféricos metálicos']
  },
  'White Go-Go Boots': {
    cut: 'Botas de cano alto logo abaixo do joelho com salto bloco quadrado médio de 5cm icônicas dos anos 1960',
    details: 'Couro vinílico branco de alto brilho com zíper inteiriço na lateral interna e bico levemente arredondado',
    materials: ['Vinil sintético branco brilhante'],
    hardware: ['Zíper lateral embutido de metal']
  },
  'Chunky Dad Sneakers': {
    cut: 'Tênis esportivo volumoso com solado tridimensional esculpido em múltiplas camadas de espuma com silhueta pesada',
    details: 'Cabedal complexo com sobreposição de mesh respirável, camurça cinza e detalhes refletivos 3M com cadarços tubulares',
    materials: ['Mesh de poliéster', 'Camurça bovina', 'Entressola moldada de EVA'],
    hardware: ['Ilhoses em passadores de fita têxtil']
  },
  'Kitten Heel Slingbacks': {
    cut: 'Scarpin decotado com salto fino baixo (kitten heel) de 4cm e tira elástica aberta no calcanhar (slingback)',
    details: 'Bico fino afiado que alonga a silhueta, palmilha acolchoada e acabamento polido sofisticado',
    materials: ['Couro de pelica macio ou verniz'],
    hardware: ['Fivela metálica mínima de ajuste na tira traseira']
  },
  'Knee-High Stiletto Boots': {
    cut: 'Botas de cano alto até o joelho com salto fino agulha (stiletto) de 10cm e bico pontudo afiado',
    details: 'Couro macio que se molda como uma luva às panturrilhas com zíper lateral invisível',
    materials: ['Couro bovino nappa macio ou couro sintético stretch'],
    hardware: ['Zíper lateral longo de metal']
  },
  'Rubber Flip-Flops': {
    cut: 'Chinelos de dedo clássicos com tiras de borracha em formato de Y fixadas na sola plana',
    details: 'Sola de borracha antiderrapante com padrão texturizado na palmilha e tira flexível confortável entre os dedos',
    materials: ['Borracha expandida flexível'],
    hardware: ['Sem ferragens']
  },
  'Split-Toe Tabi Boots': {
    cut: 'Botas modernas de couro com a ponta dividida separando o dedão dos outros dedos (estilo japonês tabi)',
    details: 'Salto cilíndrico de madeira ou bloco e fecho traseiro por colchetes metálicos ocultos (kohaze)',
    materials: ['Couro bovino macio flexível'],
    hardware: ['Fechos metálicos tradicionais kohaze']
  },
  'Strappy Minimalist Sandals': {
    cut: 'Sandálias de salto fino com tiras de couro finíssimas quase invisíveis cruzando o peito do pé e tornozelo',
    details: 'Design minimalista puro anos 90 com solado quadrado (square toe) e fivela minúscula no tornozelo',
    materials: ['Couro legítimo finíssimo'],
    hardware: ['Micro-fivela de metal prateada']
  },
  'Brothel Creepers': {
    cut: 'Sapatos clássicos da subcultura punk e rockabilly com solado de borracha crepe espesso e estriado',
    details: 'Cabedal de camurça com trança de couro entrelaçada na pala superior e passadores de cadarço em argolas D-ring metálicas',
    materials: ['Camurça natural espessa', 'Sola de borracha crepe natural'],
    hardware: ['Argolas em D prateadas nos passadores de cadarço']
  },
  'Minimal White Court Sneakers': {
    cut: 'Tênis de quadra clássico de perfil baixo e silhueta limpa sem detalhes espalhafatosos',
    details: 'Couro branco liso premium, solado de borracha costurado ao cabedal e cadarços de algodão plano encerados',
    materials: ['Couro bovino liso premium de alta qualidade'],
    hardware: ['Ilhoses cegos embutidos']
  },
  'Seamed Back-Line Stockings': {
    cut: 'Meias finas translúcidas que sobem até as coxas com clássica costura vertical preta percorrendo toda a parte traseira',
    details: 'Calcanhar reforçado em formato de pirâmide retrô cubana e punho largo superior para fixação em cinta-liga',
    materials: ['Nylon fino cristal transparente 15D'],
    hardware: ['Sem ferragens (prende em cinta-liga)']
  },
  'Suede Cork-Sole Clogs': {
    cut: 'Tamanco anatômico fechado na frente e aberto no calcanhar com palmilha moldada de cortiça e látex',
    details: 'Cabedal de camurça aveludada macia com tira ajustável com fivela metálica sobre o peito do pé',
    materials: ['Camurça natural macia', 'Sola de cortiça anatômica e EVA'],
    hardware: ['Fivela metálica com pino ajustável']
  },
  'Suede Fringe Moccasin Boots': {
    cut: 'Botas rústicas de cano médio em camurça macia com solado plano flexível de borracha',
    details: 'Camadas de franjas de camurça que contornam o cano balançando a cada passo e costuras aparentes artesanais na biqueira',
    materials: ['Camurça bovina flexível de toque macio'],
    hardware: ['Sem ferragens']
  },
  'T-Strap Mary Jane Heels': {
    cut: 'Sapato de salto médio com uma tira longitudinal perpendicular unindo a biqueira à tira do tornozelo em formato de T',
    details: 'Salto bloco confortável de 6cm, bico redondo clássico e fivela lateral de ajuste',
    materials: ['Couro polido com brilho nobre'],
    hardware: ['Fivela metálica ajustável']
  },
  'Wheat Nubuck Work Boots': {
    cut: 'Botas pesadas de trabalho de cano médio em couro nobuck na cor trigo/mostarda icônica',
    details: 'Colarinho acolchoado preto de couro no tornozelo, solado tratorado grosso de borracha e cadarços bicolores trançados',
    materials: ['Couro nobuck aveludado impermeável'],
    hardware: ['Ilhoses hexagonais de latão anti-ferrugem']
  },
  'Argyle Knee Socks': {
    cut: 'Meias compridas até o joelho com tradicional padronagem de losangos xadrez entrelaçados (Argyle)',
    details: 'Linhas diagonais finas pontilhadas cruzando os blocos de cor, punho elástico canelado que não desce na perna',
    materials: ['Mistura de lã e algodão macia e respirável'],
    hardware: ['Sem ferragens']
  },
  'Gum-Sole Terrace Trainers': {
    cut: 'Tênis de camurça de perfil baixo clássico do futebol britânico dos anos 1970 com solado de borracha âmbar (gum sole)',
    details: 'Três faixas laterais contrastantes em couro, biqueira curta com costura em T e língua fina de espuma',
    materials: ['Camurça natural e couro liso', 'Sola de borracha natural gum'],
    hardware: ['Sem ferragens (cadarços de algodão)']
  },
  'Shearling Mini Boots': {
    cut: 'Botas curtas de cano na altura do tornozelo com silhueta fofa e arredondada sem fechos ou amarrações',
    details: 'Todo o interior forrado com pele de carneiro felpuda quentíssima e exterior em camurça macia com solado plano em EVA',
    materials: ['Pele dupla de carneiro com lã natural interior'],
    hardware: ['Sem ferragens']
  },
  'Slouch Loose Socks': {
    cut: 'Meias brancas super longas de malha canelada frouxa que se empilham em dobras franzidas sobre os sapatos',
    details: 'Tecelagem larga com elasticidade suave projetada especificamente para descer em efeito sanfona sobre panturrilhas e sapatos',
    materials: ['Algodão grosso de malha canelada pesada'],
    hardware: ['Sem ferragens']
  },
  'Wool-Blend Ski Socks': {
    cut: 'Meias térmicas compridas acolchoadas com zonas de compressão diferenciadas no tornozelo e peito do pé',
    details: 'Painéis reforçados na canela para proteção contra o atrito da bota rígida de esqui, propriedades de absorção de umidade',
    materials: ['Lã merino técnica com elastano'],
    hardware: ['Sem ferragens']
  },
  'Moon Boots / Snow Boots': {
    cut: 'Botas para neve gigantescas acolchoadas com formato tubular bufante e solado emborrachado grosso',
    details: 'Cadarços longos cruzados ao redor de todo o cano da bota para ajuste firme e isolamento térmico extremo contra congelamento',
    materials: ['Nylon emborrachado impermeável', 'Isolamento de espuma celular espessa'],
    hardware: ['Passadores e anéis de cadarço plásticos de alta resistência']
  },
  'Sheer Seamless Tights': {
    cut: 'Meia-calça fina ultrafina e uniforme de cintura alta sem costuras laterais para visual invisível sob vestidos',
    details: 'Fio 15D aveludado de altíssima transparência que dá efeito acetinado bronzeado ou natural nas pernas',
    materials: ['Poliamida com elastano fio 15D'],
    hardware: ['Sem ferragens']
  },
  'Slip-Resistant Kitchen Clogs': {
    cut: 'Tamancos profissionais fechados inteiramente moldados em borracha impermeável com biqueira reforçada',
    details: 'Solado com cravos especiais anti-derrapagem para pisos molhados e gordurosos de cozinha, palmilha ergonômica lavável',
    materials: ['Polímero emborrachado injetado de célula fechada'],
    hardware: ['Sem ferragens']
  },
  'Two-Tone Saddle Oxfords': {
    cut: 'Sapato Oxford clássico anos 1950 com um painel de couro em formato de sela em cor escura contrastando com o restante do cabedal branco',
    details: 'Solado baixo de borracha vermelha clássica (red brick sole), bico arredondado tradicional e costuras duplas reforçadas',
    materials: ['Couro bovino legítimo polido bicolor'],
    hardware: ['Ilhoses metálicos esmaltados']
  },
  'Approach Climbing Shoes': {
    cut: 'Calçado técnico híbrido entre tênis de trilha e bota de escalada com bico de borracha envolvente e cadarços até a ponta dos dedos',
    details: 'Solado com composto de borracha aderente Vibram Megagrip para escalada em rocha e alça traseira para mosquetão na mochila',
    materials: ['Camurça impermeabilizada de alta espessura', 'Borracha técnica'],
    hardware: ['Ilhoses metálicos reforçados até a ponta do bico']
  },

  // ── JOIAS & ACESSÓRIOS ──
  'Beaded Charm Bracelet Stack': {
    cut: 'Conjunto de múltiplas pulseiras elásticas sobrepostas de miçangas coloridas com pingentes variados',
    details: 'Mix de contas de vidro, cristais e letrinhas plásticas com pequenos pingentes metálicos de estrela, coração e lua',
    materials: ['Miçangas de vidro e acrílico', 'Fio de silicone elástico'],
    hardware: ['Fechos de mosquetão pequenos e argolas']
  },
  'Chunky Stainless Chain & Pendant': {
    cut: 'Corrente pesada de elos cubanos (cuban link) grossos com pingente maciço geométrico central',
    details: 'Aço cirúrgico com polimento espelhado de alta resistência a riscos e fecho tipo gaveta reforçado com trava de segurança',
    materials: ['Aço inoxidável cirúrgico 316L polido'],
    hardware: ['Fecho de caixa/gaveta com travas de segurança laterais']
  },
  'Pearl Strand Necklace': {
    cut: 'Colar clássico de pérolas esféricas em fio único alinhadas com comprimento na altura da clavícula (estilo princesa)',
    details: 'Pérolas perfeitamente calibradas com nós artesanais entre cada pérola no fio de seda para evitar atrito mútuo',
    materials: ['Pérolas de água doce cultivadas', 'Fio de seda pura'],
    hardware: ['Fecho de filigrana dourado de segurança']
  },
  'Minimal Dial Wristwatch': {
    cut: 'Relógio de pulso minimalista com caixa circular ultrafina de metal escovado e mostrador limpo sem números',
    details: 'Ponteiros finos afiados, vidro de cristal de safira anti-riscos e pulseira de couro liso legítimo com costura tonal',
    materials: ['Aço inoxidável fosco escovado', 'Pulseira de couro legítimo'],
    hardware: ['Fivela metálica tradicional com pino']
  },
  'Skinny Silk Necktie': {
    cut: 'Gravata esguia e estreita com largura de 5cm na ponta confeccionada em seda pura',
    details: 'Entretela interna de lã que confere peso e nó impecável, forro personalizado e passador de segurança traseiro',
    materials: ['Twill de seda pura 100%'],
    hardware: ['Sem ferragens']
  },
  'Velvet Choker with Pendant': {
    cut: 'Gargantilha justa ao pescoço em fita de veludo preto macio de 2cm de largura',
    details: 'Pingente barroco gótico de metal escuro suspenso no centro com cristal ou gota pendente, fecho ajustável com correntinha',
    materials: ['Fita de veludo de seda macia', 'Pingente de liga metálica'],
    hardware: ['Fecho lagosta metálico com corrente extensora']
  },
  'Crystal Pendant Necklace': {
    cut: 'Cordão longo de couro ou corrente fina com uma ponta de cristal de quartzo natural bruto ou lapidado como pingente',
    details: 'Cristal engastado em trama de metal torcido ou tampa metálica rústica preservando as facetas naturais da pedra',
    materials: ['Cristal de quartzo natural ou ametista', 'Cordão encerado'],
    hardware: ['Engaste metálico de latão ou prata']
  },
  'Leather Belt with Statement Buckle': {
    cut: 'Cinto de couro largo de 4cm de espessura com grande fivela metálica cinzelada em relevo dramático',
    details: 'Couro atanado pesado com bordas polidas e escurecidas, fivela com arabescos gravados estilo western ou floral',
    materials: ['Couro bovino de flor integral 4mm'],
    hardware: ['Fivela metálica forjada cinzelada com passador de metal']
  },
  'Studded & Chained Belt': {
    cut: 'Cinto de couro preto com duas ou três fileiras contínuas de tachas metálicas e correntes prateadas pendentes na lateral',
    details: 'Ilhoses metálicos ao longo de todo o comprimento do cinto e correntes que ligam a fivela ao passador do quadril',
    materials: ['Couro bovino preto encorpado'],
    hardware: ['Tachas piramidais de metal', 'Correntes de elos cromados', 'Fivela de pino duplo']
  },
  'Layered Gold Chain Necklaces': {
    cut: 'Conjunto de 3 a 4 correntes douradas de diferentes espessuras e comprimentos escalonados no peito',
    details: 'Mix de corrente de elos finos com corrente veneziana e pingentes de moeda antiga ou medalhão sagrado no centro',
    materials: ['Metal com banho dourado reluzente'],
    hardware: ['Fechos de mosquetão independentes em cada corrente']
  },
  'Leather Wrist Cuff': {
    cut: 'Bracelete largo de couro cobrindo 6 a 8cm do pulso com perfil cilíndrico firme',
    details: 'Tiras de ajuste com fivelas paralelas ou fileira de botões de pressão reforçados, pespontos decorativos encerados',
    materials: ['Couro bovino grosso de acabamento fosco'],
    hardware: ['Fivelas de rolete metálicas ou botões snap']
  },
  'Long Plaid Wool Scarf': {
    cut: 'Cachecol extra longo e largo de 2 metros de comprimento em padrão clássico xadrez tartan escocês',
    details: 'Franjas soltas desfiadas nas extremidades, tecido escovado macio que pode ser enrolado em múltiplas voltas ao redor do pescoço',
    materials: ['Lã de cordeiro pura escovada'],
    hardware: ['Sem ferragens']
  },
  'Ribbon Bow Tie': {
    cut: 'Gravata borboleta pré-amarrada em fita de cetim ou gorgorão com laço volumoso simétrico',
    details: 'Faixa de pescoço ajustável com fecho discreto oculto sob o colarinho, caimento estruturado e impecável',
    materials: ['Cetim duchese pesado com brilho nobre'],
    hardware: ['Gancho e passador metálicos de ajuste de circunferência']
  },
  'Silk Neck Scarf': {
    cut: 'Lenço pequeno quadrado de seda (bandana de 50x50cm) dobrado finamente para amarrar ao redor do pescoço',
    details: 'Estampa clássica de equitação ou motivos náuticos com nós curtos frontais ou laterais elegantes',
    materials: ['Twill de seda pura 100%'],
    hardware: ['Sem ferragens']
  },
  'Stacked Statement Rings': {
    cut: 'Conjunto de anéis variados de diferentes espessuras para uso acumulado em múltiplos dedos e falanges',
    details: 'Mix de anéis com pedrarias lapidadas, faixas metálicas largas com inscrições e anéis finos de falange',
    materials: ['Prata de lei ou metal com banho envelhecido', 'Pedras semipreciosas'],
    hardware: ['Aros metálicos esculpidos']
  },
  'Pearl Drop Earrings': {
    cut: 'Brincos com base metálica no lóbulo sustentando uma pérola suspensa em gota que oscila com o movimento da cabeça',
    details: 'Pino com tarraxa de segurança e haste com micro-zircônia incrustada conectando a pérola luminosa',
    materials: ['Pérolas de água doce em gota', 'Prata 925 com banho de ródio'],
    hardware: ['Pino e tarraxa tipo borboleta']
  },
  'Spiked Studded Collar Choker': {
    cut: 'Coleira de couro justa ao pescoço cravejada de spikes cônicos metálicos pontiagudos de 2cm',
    details: 'Argola central O-ring de metal soldado e fecho traseiro por fivela de rolete com múltiplos furos de ajuste',
    materials: ['Couro bovino preto rígido'],
    hardware: ['Spikes metálicos cônicos rosqueados', 'Argola central O-ring soldada', 'Fivela de rolete']
  },
  'Statement Gold Hoop Earrings': {
    cut: 'Brincos de argola clássicos de grande diâmetro (6 a 8cm) com tubo metálico de espessura marcante',
    details: 'Superfície tubular polida em alto brilho dourado com fecho de trava embutida no aro',
    materials: ['Liga metálica banhada a ouro 18k'],
    hardware: ['Fecho de clique com pino articulado']
  },
  'Tactical Webbing Belt': {
    cut: 'Cinto tático de fita de nylon militar de alta tenacidade de 38mm de largura sem furos tradicionais',
    details: 'Fivela metálica de liberação rápida de alumínio aeronáutico (estilo Cobra) que trava com clique mecânico sólido',
    materials: ['Fita webbing militar de poliamida reforçada'],
    hardware: ['Fivela tática de liberação rápida (quick-release) de alumínio']
  },
  'Chunky Statement Earrings & Cuffs': {
    cut: 'Maxi-brincos esculturais geométricos acompanhados de ear cuffs de pressão que sobem pela cartilagem da orelha',
    details: 'Formas orgânicas abstratas em metal polido ou resina colorida que emolduram o rosto com forte impacto visual',
    materials: ['Resina colorida', 'Liga metálica moldada'],
    hardware: ['Pinos de titânio hipoalergênicos e grampos de pressão']
  },
  'Heart Locket Necklace': {
    cut: 'Medalhão relicário clássico em formato de coração articulado que se abre revelando compartimento para foto interna',
    details: 'Gravações florais delicadas na tampa frontal polida suspenso por corrente veneziana fina com fecho seguro',
    materials: ['Prata ou latão com banho dourado polido'],
    hardware: ['Dobradiça minúscula de precisão e fecho de pressão']
  },
  'Phone Charm Strap': {
    cut: 'Alça decorativa de pulso para celular montada em cordão de alta resistência com miçangas e penduricalhos',
    details: 'Contas acrílicas em formatos de estrelas, corações e laços com laço fino reforçado para prender na capinha do celular',
    materials: ['Contas de acrílico e resina', 'Cordão de nylon de alta resistência'],
    hardware: ['Sem ferragens metálicas']
  },
  'Wide Cinch Waist Belt': {
    cut: 'Cinto largo tipo espartilho (cinch belt) de 10 a 12cm de largura que afunila e contorna a cintura',
    details: 'Painel frontal de couro com amarração cruzada de cadarços ou fivelas duplas e elástico traseiro largo de alta compressão',
    materials: ['Couro sintético estruturado', 'Elástico de alta densidade'],
    hardware: ['Ilhoses metálicos com cadarço ou fivelas duplas de pressão']
  },
  'Antique Pocket Watch & Chain': {
    cut: 'Relógio de bolso mecânico redondo de caixa articulada com tampa protetora (estilo caçador/hunter)',
    details: 'Mostrador clássico com numerais romanos, tampa gravada com arabescos e corrente Albert com fecho T-bar para prender no colete',
    materials: ['Latão polido envelhecido ou aço prateado'],
    hardware: ['Corrente metálica de elos com fecho mosquetão e barra T-bar']
  },
  'Cameo Brooch': {
    cut: 'Broche oval clássico com escultura em alto relevo de perfil feminino clássico (camafeu) montado em moldura de metal',
    details: 'Base escura de ônix ou resina com silhueta branca esculpida, moldura oval trabalhada em filigrana e alfinete de segurança traseiro',
    materials: ['Resina esculpida ou concha natural', 'Moldura metálica de filigrana'],
    hardware: ['Alfinete traseiro com trava de segurança de rolete']
  },
  'Fleece Neck Gaiter': {
    cut: 'Gola tubular ajustada que cobre do pescoço até o nariz e boca para proteção contra vento gelado e neve',
    details: 'Tecido de microfleece felpudo de secagem rápida com costuras elásticas planas e cordão de ajuste com stopper na borda superior',
    materials: ['Fleece micropolar térmico respirável'],
    hardware: ['Stopper plástico de ajuste elástico']
  },
  'Rhinestone Body Chain': {
    cut: 'Arnês de joalheria com correntes finas decoradas com strass que cruzam o pescoço, peito e cintura contornando o tronco',
    details: 'Ponto focal de cristal central no esterno de onde partem as correntes brilhantes que cintilam a cada respiração',
    materials: ['Correntes metálicas finas com cravação contínua de zircônias'],
    hardware: ['Fechos mosquetão duplos e correntes extensoras no pescoço e cintura']
  },
  'Shell & Puka Necklace': {
    cut: 'Colar curto no estilo gargantilha composto por pequenas conchas naturais brancas polidas em formato de anel (puka shells)',
    details: 'Conchas naturais de bordas arredondadas e furo central enfiadas em cordão resistente com fecho de rosca em barril',
    materials: ['Conchas naturais autênticas de puka'],
    hardware: ['Fecho de rosca de barril em metal']
  },
  'Tulle Fairy Wings': {
    cut: 'Par de asas de fada etéreas montadas sobre armação aramada leve curvada inspirada em asas de libélula ou borboleta',
    details: 'Tecido de tule translúcido esticado com brilho de glitter e veios desenhados com fios iridescentes, alças elásticas transparentes nos ombros',
    materials: ['Tule translúcido com glitter', 'Arame maleável de aço flexível'],
    hardware: ['Alças elásticas transparentes de silicone']
  },
  'Canvas Waist Apron': {
    cut: 'Avental de cintura sem peito com comprimento até o meio da coxa e bolsos utilitários frontais divididos',
    details: 'Tiras longas de amarrar na cintura de fita de algodão grosso, bolsos reforçados com rebites nos cantos para ferramentas ou blocos',
    materials: ['Canvas de algodão pesado lavado 12oz'],
    hardware: ['Rebites metálicos de reforço nos cantos dos bolsos']
  },
  'Pearl Glasses Chain': {
    cut: 'Correntinha fina para óculos composta por pequenas pérolas delicadas com presilhas de silicone nas extremidades',
    details: 'Argolas elásticas de borracha transparente que se prendem às hastes dos óculos com anel metálico deslizante de aperto',
    materials: ['Minipérolas de água doce', 'Fio de aço de joalheria encapado'],
    hardware: ['Presilhas de silicone com mola espiral metálica de retenção']
  },
  'Hair Ribbon Streamers & Pearls': {
    cut: 'Conjunto de presilhas com fitas de cetim longas e esvoaçantes que caem pelo comprimento do cabelo acompanhadas de fios de pérolas',
    details: 'Fitas finas com pontas seladas que dançam com o vento, presilha metálica discreta que fica oculta sob as mechas',
    materials: ['Fitas de cetim de seda', 'Fios com contas de pérolas'],
    hardware: ['Presilhas tic-tac metálicas de fixação']
  }
};

// Ler e atualizar cada peça com campos vazios
let updatedCount = 0;

for (const [name, data] of Object.entries(DESCRIPTIONS)) {
  const needle = `name: '${name}',`;
  const idx = code.indexOf(needle);
  if (idx !== -1) {
    // Localizar o fechamento deste objeto (ou a próxima linha com styles:)
    const itemEnd = code.indexOf('}', idx);
    const itemSlice = code.slice(idx, itemEnd + 1);

    // Substituir cut
    let newSlice = itemSlice;
    if (newSlice.includes("cut: '',") || newSlice.includes('cut: ""')) {
      newSlice = newSlice.replace(/cut:\s*['"]['"],?/, `cut: '${data.cut.replace(/'/g, "\\'")}',`);
      updatedCount++;
    }

    // Substituir details
    if (newSlice.includes("details: '',") || newSlice.includes('details: ""')) {
      newSlice = newSlice.replace(/details:\s*['"]['"],?/, `details: '${data.details.replace(/'/g, "\\'")}',`);
    }

    // Substituir recommendedMaterials se vazio
    if (newSlice.includes("recommendedMaterials: []") && data.materials.length) {
      const matsStr = data.materials.map(m => `'${m.replace(/'/g, "\\'")}'`).join(', ');
      newSlice = newSlice.replace('recommendedMaterials: []', `recommendedMaterials: [${matsStr}]`);
    }

    // Substituir hardware se vazio
    if (newSlice.includes("hardware: []") && data.hardware.length) {
      const hwStr = data.hardware.map(h => `'${h.replace(/'/g, "\\'")}'`).join(', ');
      newSlice = newSlice.replace('hardware: []', `hardware: [${hwStr}]`);
    }

    code = code.slice(0, idx) + newSlice + code.slice(itemEnd + 1);
  }
}

fs.writeFileSync('src/data/wardrobe.ts', code, 'utf8');
console.log(`✅ Sucesso! ${updatedCount} peças foram enriquecidas com cortes e detalhes técnicos!`);
```