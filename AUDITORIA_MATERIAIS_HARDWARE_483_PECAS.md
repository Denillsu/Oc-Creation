# Auditoria de Materiais & Hardware por Peça — OC Forge Wardrobe (483 Peças)

> **Data:** 2026-12-04  
> **Base analisada:** `C:\Users\goade\Downloads\out. 13 - 19_46\materiais_hardware_por_peca.md` + `oc-forge/src/data/wardrobe.ts`  
> **Objetivo:** Definir as tags de **Material** e **Hardware** que compõem cada uma das **483 peças**, reaproveitando todas as imagens já existentes em `Downloads\out. 13 - 19_46` e `oc-forge/public/assets/wardrobe/` e listando exatamente quais imagens novas precisam ser providenciadas.

---

## Sumário Executivo

- **Total de peças analisadas:** **483** (`150` já mapeadas em `materiais_hardware_por_peca.md` + `333` analisadas peça a peça nesta auditoria).
- **Peças 100% cobertas por imagens já existentes:** **308/483** peças.
- **Peças que aguardam novas imagens de material/hardware:** **175/483** peças.
- **Banco de Materiais:** **101** swatches existentes em `Downloads\out. 13 - 19_46` + **4** swatches extras já presentes em `oc-forge/public/assets/wardrobe/materials/` + **35 novos materiais** a providenciar.
- **Banco de Hardware:** **49** componentes existentes em `Downloads\out. 13 - 19_46` + **2** componentes extras já presentes em `oc-forge/public/assets/wardrobe/hardware/` + **23 novos hardwares** a providenciar.

### Status de Cobertura por Camada

| Camada | Total | Prontas (Só Imagens Existentes) | Dependem de Imagem Nova |
|---|---:|---:|---:|
| 🧢 Cabeça & Chapéus | 40 | 19 | 21 |
| 👓 Óculos & Visores | 23 | 2 | 21 |
| 🧤 Luvas & Braços | 22 | 13 | 9 |
| 🎒 Bolsas & Mochilas | 30 | 17 | 13 |
| 🧥 Casacos & Jaquetas (Outerwear) | 82 | 29 | 53 |
| 👔 Camisas & Camadas Médias (Midlayer) | 52 | 38 | 14 |
| 👕 Camada de Base & Torso (Base Layer) | 58 | 49 | 9 |
| 👖 Calças, Saias & Pernas (Bottoms) | 84 | 58 | 26 |
| 👢 Calçados & Pés (Footwear) | 60 | 51 | 9 |
| 💍 Joias & Acessórios | 32 | 32 | 0 |
| **TOTAL** | **483** | **308** | **175** |

---

## 1. Imagens Faltantes para Você Providenciar

Todas as **101** imagens de materiais e **49** imagens de hardware do catálogo original já estão presentes na pasta `C:\Users\goade\Downloads\out. 13 - 19_46` (junto com 4 materiais e 2 hardwares aproveitáveis em `oc-forge/public/assets/wardrobe/`).
Para cobrir as peças restantes (especialmente `headwear`, `eyewear`, `gloves`, `bags`, `outerwear` e as 136 peças anteriores de `midlayer`/`baseLayer`/`bottoms`/`footwear`), faltam **35 imagens de materiais** e **23 imagens de hardware**, ordenadas abaixo por prioridade (maior número de peças impactadas):

### 1.1 Novos Materiais a Providenciar (35 imagens)

> **Padrão visual sugerido:** foto macro/swatch plano sobre fundo cinza neutro (`#808080`) com canto dobrado quando for tecido, no mesmo estilo dos swatches `20261013215221`.

| ID | Tag de Material | Qtd. Peças | Descrição para Gerar/Providenciar a Imagem | Peças que Usam |
|---|---|---:|---|---|
| `[NEW-M12]` | **Mirrored / Tinted Polycarbonate Lens** | 14 | Lentes de policarbonato espelhadas iridescentes e coloridas (âmbar/rosa/azul). | Óculos Cat-Eye Glamour Vintage, Óculos Aviador Clássico com Ponte Dupla, Óculos Esportivos Envolventes (Wraparound), Visor Shield Monobloco Cyberpunk *(+10 peças)* |
| `[NEW-M22]` | **Water-Resistant Cotton Gabardine** | 12 | Swatch de gabardine bege clássico de algodão com trama diagonal fechada. | Harrington Clássica Mod, Blazer de Alfaiataria Estruturado (Tailored Blazer), Trench Coat Clássico Bege (Gabardine Tradicional), Trench Coat Oversized Fluido (Dramático) *(+8 peças)* |
| `[NEW-M04]` | **Tortoiseshell / Polished Acetate** | 10 | Placa de acetato polido estilo tartaruga (amber/brown tortoiseshell) e acetato preto brilhante. | Tortoiseshell Claw Clip, Óculos Retangulares Estruturados (Office Siren), Óculos Cat-Eye Glamour Vintage, Classic Wayfarer Sunglasses *(+6 peças)* |
| `[NEW-M24]` | **Heavy Melton / Duffle Wool** | 10 | Swatch de lã pesada melton/duffle densa e feltrada para sobretudos e casacos. | Sobretudo de Alfaiataria Clássico (Tailored Overcoat), Sobretudo de Lã Oversized (Wool Coat), Wrap Coat Elegante (Casaco Robe Wrap), Sobretudo Double-Breasted Militar (Peacoat) *(+6 peças)* |
| `[NEW-M02]` | **Molded Wool Felt** | 8 | Swatch de feltro de lã prensado fosco e rígido para chapelaria/varsity. | Boina Clássica Basca, Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola), Pillbox Hat with Netted Veil, Floppy Felt Wide-Brim Hat *(+4 peças)* |
| `[NEW-M14]` | **Neoprene & Ballistic Nylon / Kevlar** | 8 | Swatch de nylon balístico Cordura 1000D / neoprene técnico com trama resistente à abrasão. | Luvas Sem Dedos com Reforço Tático, Luvas Táticas de Alto Impacto (Full Glove), Insulated Ski Gloves, Sling Bag Transversal Modular Techwear *(+4 peças)* |
| `[NEW-M19]` | **3L Waterproof Hardshell (Gore-Tex)** | 7 | Swatch de membrana técnica 3 camadas fosca com gotículas de água repelidas (DWR). | Field Jacket Gorpcore Técnica, Field Jacket Techwear Angular, Shell Técnica Gorpcore 3L (Hardshell), Shell Techwear Assimétrica (Ninja Shell) *(+3 peças)* |
| `[NEW-M03]` | **Faux Fur / Plush** | 6 | Amostra de pelúcia sintética densa de pelo médio/longo macio. | Pom-Pom Knit Beanie, Faux Fur Trapper Hat, Faux Fur Cuff Gloves, Parka de Expedição Polar (Expedition Parka) *(+2 peças)* |
| `[NEW-M09]` | **Matte ABS / Tech Plastic** | 6 | Placa de polímero ABS técnico preto fosco com textura microtexturizada. | Cat-Ear Headphones, Space Age Bubble Helmet Hat, Óculos Esportivos Envolventes (Wraparound), Visor Shield Monobloco Cyberpunk *(+2 peças)* |
| `[NEW-M16]` | **Open-Diamond Fishnet Mesh** | 6 | Swatch de malha arrastão (fishnet) preta de fios grossos com losangos largos. | Aquecedores de Braço / Arm Warmers de Malha, Fingerless Fishnet Gloves, Top de Rede / Manga Longa Fishnet, Body Mesh / Arrastão Goth (Transparente) *(+2 peças)* |
| `[NEW-M05]` | **Clear & Molded Polycarbonate / Acrylic** | 5 | Amostra de policarbonato transparente / acrílico óptico moldado de alto brilho. | Chrome Visor Cap, Space Age Bubble Helmet Hat, Goggles de Proteção Industrial / Aventura, Visor Shield Monobloco Cyberpunk *(+1 peças)* |
| `[NEW-M11]` | **Medical-Grade Silicone & Rubber Seal** | 5 | Amostra de silicone flexível fosco hipoalergênico / borracha de vedação. | Cat-Ear Headphones, Óculos Esportivos Envolventes (Wraparound), Goggles de Proteção Industrial / Aventura, Half-Face Filter Respirator *(+1 peças)* |
| `[NEW-M13]` | **Clear Optical Glass / Anti-Reflective Lens** | 5 | Lente óptica de cristal transparente com reflexo antirreflexo esverdeado/azulado sutil. | Óculos com Armação Metálica Redonda Vintage, Óculos Retangulares Estruturados (Office Siren), Óculos Inteligentes / AR Smart Glasses, Oversized Round Pastel Glasses *(+1 peças)* |
| `[NEW-M23]` | **Waxed Cotton / Oilskin** | 5 | Swatch de algodão encerado (waxed canvas/oilskin) com marcas sutis de dobra e pátina. | Chapéu Bucket Hat / Pescador, Bolsa Crossbody / Messenger Bag de Carteiro, Trench Coat Clássico Bege (Gabardine Tradicional), Yellow Oilskin Slicker *(+1 peças)* |
| `[NEW-M28]` | **Brushed Plaid Cotton Flannel** | 5 | Swatch de flanela de algodão xadrez escovada de toque macio. | Camisa de Flanela Xadrez Pesada, Camisa de Flanela Grunge (Buffalo Check), Camisa de Flanela Workwear Reforçada, Camisa de Flanela Técnica Gorpcore *(+1 peças)* |
| `[NEW-M01]` | **Woven Straw / Raffia** | 4 | Trançado natural de palha de trigo ou ráfia vegetal seca sobre fundo cinza neutro. | Wide-Brim Straw Sun Hat, Straw Boater Hat, Straw Basket Tote, Woven Raffia Bucket Bag |
| `[NEW-M17]` | **Holographic / Iridescent PVC Vinyl** | 4 | Swatch de vinil PVC transparente/holográfico com reflexo arco-íris prismático. | Holographic Mini Bag, Parka Fashion Oversized Experimental, Puffer Metalizada Futurista (Metallic Puffer), Holographic Windbreaker |
| `[NEW-M26]` | **Peach-Skin Matte Microfiber** | 4 | Swatch de microfibra ultrafosca aveludada (peach skin) de toque seco. | Parka Minimalista Urbana (Quiet Luxury), Puffer Minimalista Escandinava, Tech Trench Futurista Impermeável, Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave) |
| `[NEW-M35]` | **Opaque Matte Polyamide (80D)** | 4 | Swatch de malha poliamida opaca preta fosca de alta cobertura (80 Denier). | Body de Manga Longa Minimalista, Biker Shorts de Compressão Athleisure (Bermuda Ciclista), Vestido Justo Bodycon Minimalista (Gola Alta Midi), Meia-Calça Preta Opaca 80 Denier (Tights) |
| `[NEW-M10]` | **Matte Titanium / Brushed Alloy** | 3 | Placa metálica de titânio escovado fosco ultraleve. | Óculos Retangulares Estruturados (Office Siren), Óculos Inteligentes / AR Smart Glasses, Slim Futuristic Shield Sunglasses |
| `[NEW-M18]` | **Saffiano / Pebbled Textured Leather** | 3 | Swatch de couro saffiano estruturado com textura hachurada fina e brilho acetinado. | Bolsa Estruturada de Mão (Top-Handle), Structured Leather Doctor Bag, Leather Satchel Briefcase |
| `[NEW-M20]` | **Crinkle / Tactel Nylon** | 3 | Swatch de nylon amassado retrô (crinkle/tactel) leve com textura enrugada. | Harrington Color-block Retrô Sportswear, Corta-Vento Retrô Colorblock 80s/90s, Track Jacket Color-Block Streetwear Y2K |
| `[NEW-M29]` | **Heavyweight French Terry Fleece** | 3 | Swatch de moletom pesado 3 cabos (french terry) mostrando face lisa e avesso felpudo. | Moletom Canguru Boxy (Heavyweight Hoodie), Calça de Moletom Jogger Athleisure (French Terry), Calça de Moletom Baggy Streetwear Y2K (Open-Hem) |
| `[NEW-M06]` | **Artificial Silk Flowers & Foliage** | 2 | Arranjo macro de flores de seda artificiais e folhagem botânica sobre fundo cinza. | Flower Crown, Mini Top Hat with Lace & Roses |
| `[NEW-M08]` | **Terry Cloth** | 2 | Swatch de tecido atoalhado de algodão com laçadas macias absorventes. | Terry Cloth Headband, Terry Wristbands |
| `[NEW-M15]` | **Nitrile / Heat-Resistant Silicone** | 2 | Amostra de borracha nitrílica lisa / silicone térmico texturizado. | Nitrile Laboratory Gloves, Heat-Resistant Kitchen Gloves |
| `[NEW-M21]` | **Sherpa Curly Fleece** | 2 | Swatch de tecido sherpa creme encaracolado imitando lã de carneiro. | Sherpa Creme Cottagecore (Sherpa Jacket), Sherpa com Painéis de Sarja Workwear |
| `[NEW-M31]` | **Silk Taffeta** | 2 | Swatch de tafetá de seda estruturado e crocante com dobras nítidas. | Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta), Vestido de Baile Dramático de Alta-Costura (Ball Gown) |
| `[NEW-M07]` | **Craft Feathers** | 1 | Amostra de penas brancas leves e macias organizadas sobre fundo cinza. | Halo Headband with Feather Wings |
| `[NEW-M25]` | **Sashiko Quilted Indigo Cotton** | 1 | Swatch de tecido índigo japonês acolchoado com pontos brancos manuais sashiko. | Chore Jacket Japanese Workwear (Sashiko) |
| `[NEW-M27]` | **Bouclé Textured Tweed** | 1 | Swatch de tweed bouclé com fios entrelaçados irregulares e laçadas texturizadas. | Bouclé Tweed Jacket |
| `[NEW-M30]` | **Polyester Sport Tricot** | 1 | Swatch de tricot esportivo de poliéster com brilho acetinado retrô. | Jaqueta Track Jacket Retro Sportswear (Faixas Laterais) |
| `[NEW-M32]` | **3D Technical Spacer Mesh** | 1 | Swatch de rede técnica tridimensional (spacer mesh) preta perfurada. | Rede Técnica Geométrica Techwear (Spacer Mesh) |
| `[NEW-M33]` | **Coated Black Denim** | 1 | Swatch de denim preto encerado com acabamento resinado semibrilhante. | Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras) |
| `[NEW-M34]` | **Carved Natural Wood** | 1 | Bloco/amostra de madeira natural lixada de solado de tamanco. | Clogs de Madeira com Tachas Laterais (Tamancos Boho) |

### 1.2 Novos Hardwares a Providenciar (23 imagens)

> **Padrão visual sugerido:** foto macro de produto sobre fundo cinza neutro (`#808080`), no mesmo estilo dos hardwares `20261013194602`.

| ID | Tag de Hardware | Qtd. Peças | Descrição para Gerar/Providenciar a Imagem | Peças que Usam |
|---|---|---:|---|---|
| `[NEW-H14]` | **Matte Horn & Resin Suit Buttons** | 20 | Botões de chifre natural rajado e resina fosca de alfaiataria (4 furos). | Field Jacket Soft Workwear Heritage, Chore Jacket Workwear Clássica (French Workwear), Sherpa com Painéis de Sarja Workwear, Blazer de Alfaiataria Estruturado (Tailored Blazer) *(+16 peças)* |
| `[NEW-H02]` | **Plastic Cord Lock / Tanka Stopper** | 15 | Reguladores plásticos cilíndricos/ovais com mola (cord lock / tanka) para cordões. | Chapéu Bucket Hat / Pescador, Insulated Ski Gloves, Mochila de Trekking / Outdoor de Expedição, Field Jacket Gorpcore Técnica *(+11 peças)* |
| `[NEW-H05]` | **Eyeglass 5-Barrel Hinges & Nose Pads** | 15 | Dobradiças metálicas de precisão (5 pinos), micro-parafusos e plaquetas nasais de silicone. | Óculos com Armação Metálica Redonda Vintage, Óculos Retangulares Estruturados (Office Siren), Óculos Cat-Eye Glamour Vintage, Óculos Aviador Clássico com Ponte Dupla *(+11 peças)* |
| `[NEW-H09]` | **Aquaguard Waterproof Sealed Zipper** | 11 | Zíper técnico impermeável emborrachado preto fosco selado (Aquaguard). | Sling Bag Transversal Modular Techwear, Mochila Tática Militar MOLLE Assault Pack, Field Jacket Gorpcore Técnica, Chore Jacket Gorpcore Híbrida *(+7 peças)* |
| `[NEW-H11]` | **Heavy-Duty Plastic Tractor Zipper** | 9 | Zíper tratorado de dentes largos de resina/polímero resistente. | Mochila Clássica com Bolso Frontal, Harrington Color-block Retrô Sportswear, Parka Fashion Oversized Experimental, Corta-Vento Retrô Colorblock 80s/90s *(+5 peças)* |
| `[NEW-H15]` | **Hidden Magnetic Snap Closures** | 6 | Botões de pressão magnéticos embutidos para carcela invisível. | Chore Jacket Minimalista Contemporânea, Parka Minimalista Urbana (Quiet Luxury), Puffer Minimalista Escandinava, Sobretudo Matelassado Oversized (Quilted Coat) *(+2 peças)* |
| `[NEW-H10]` | **Magnetic Fidlock Snap Buckle** | 5 | Fivela magnética tática preta fosca de encaixe rápido (Fidlock). | Field Jacket Techwear Angular, Shell Techwear Assimétrica (Ninja Shell), Tech Trench Futurista Impermeável, Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants) *(+1 peças)* |
| `[NEW-H08]` | **Turn-Lock & Kiss-Lock Bag Clasp** | 4 | Fecho torniquete metálico dourado e fecho de armação tipo doctor bag. | Bolsa Estruturada de Mão (Top-Handle), Beaded Evening Clutch, Structured Leather Doctor Bag, Quilted Chain-Strap Bag |
| `[NEW-H12]` | **Duffle Coat Toggles & Leather Loops** | 4 | Fechos tipo alavanca (toggles) de madeira/chifre com alças de couro ou cordão. | Duffle Coat Tradicional Britânico, Duffle Coat Minimalista Contemporâneo, Duffle Coat Kawaii Curto e Amplo, Duffle Coat Oversized Dark Academia |
| `[NEW-H13]` | **Chenille Patches & Enamel Pins** | 4 | Patches bordados em relevo chenille e pins/bottons metálicos esmaltados. | Jaqueta Jeans Customizada com Patches (Embellished Denim), Jaqueta Varsity / Letterman Tradicional, Jaqueta Varsity Oversized Hip-Hop, Jaqueta Varsity Kawaii Decorada |
| `[NEW-H16]` | **Corset Steel Busk & Spiral Boning** | 4 | Fecho frontal metálico de corset (busk) e barbatanas espiraladas de aço. | Corset Estruturado / Espartilho Desossado, Corset Gothic Victorian (Overbust Brocado), Corset Romântico Rococó (Cetim & Laços), Vestido de Baile Dramático de Alta-Costura (Ball Gown) |
| `[NEW-H22]` | **Grosgrain Hatband Ribbon** | 4 | Fita de gorgorão estruturada para faixa externa de chapéus. | Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola), Wide-Brim Straw Sun Hat, Floppy Felt Wide-Brim Hat, Straw Boater Hat |
| `[NEW-H17]` | **Steel Safety Pins** | 3 | Alfinetes de segurança metálicos prateados punk. | Jaqueta Jeans Distressed Punk (Acid Wash), Camisa Social Punk Desconstruída (Alfinetes & Rasgos), Minissaia Plissada Punk Tartan (Alfinetes & Fivelas) |
| `[NEW-H21]` | **Welded Metal O-Rings & Carabiners** | 3 | Argolas metálicas soldadas O-ring e mosquetões táticos/punk. | Arnês de Coxa e Suspensórios (Thigh Garter Harness), Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness), Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG) |
| `[NEW-H01]` | **Snapback Plastic Strap** | 2 | Fecho plástico traseiro de boné snapback com pinos de encaixe. | Boné Snapback de Aba Reta, Rhinestone Trucker Cap |
| `[NEW-H04]` | **Padded Alice Headband Core** | 2 | Aro estrutural interno de tiara/arco de cabeça. | Padded Alice Headband, Halo Headband with Feather Wings |
| `[NEW-H06]` | **Respirator Filter Cartridge & Valve** | 2 | Cartucho circular de filtro respirador e válvula de ventilação lateral. | Goggles de Proteção Industrial / Aventura, Half-Face Filter Respirator |
| `[NEW-H07]` | **Molded Knuckle Guard Armor** | 2 | Placas rígidas termoformadas de polímero para proteção dos nós dos dedos em luvas táticas. | Luvas Sem Dedos com Reforço Tático, Luvas Táticas de Alto Impacto (Full Glove) |
| `[NEW-H18]` | **Horsebit Metal Bridle** | 2 | Bridão metálico dourado/prateado clássico para sapato loafer. | Sapato Loafer de Alfaiataria com Sola Tratorada, Loafer Penny / Horsebit Clássico (Old Money & Office Siren) |
| `[NEW-H20]` | **Heel Tip & Metal Heel Cap** | 2 | Capa/taco protetor metálico de salto agulha ou salto Luís XV. | Scarpin de Salto Fino e Bico Fino (Office Siren Pumps), Sapato de Salto Kitten Heel / Luís XV Rococó |
| `[NEW-H23]` | **Cotton Tassels & Braided Cords** | 2 | Pingentes tassels de linha de algodão trançada para batas boêmias. | Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse), Bata Boêmia Gótica (Chiffon Preto & Renda) |
| `[NEW-H03]` | **Claw Clip Metal Spring & Pin** | 1 | Mola espiral metálica e pino de eixo para presilha de cabelo. | Tortoiseshell Claw Clip |
| `[NEW-H19]` | **Quicklace Kevlar Cord & Stopper** | 1 | Sistema de cadarço fino rápido Kevlar com trava deslizante para tênis de trilha. | Tênis de Trilha Técnica Gorpcore (Salomon Quicklace) |

---

## 2. Catálogo de Imagens Já Existentes (Mapeamento 1-para-1)

### 2.1 Materiais Existentes (101 em `Downloads\out. 13 - 19_46` + 4 em `public/assets/wardrobe/materials`)

| ID | Nome da Tag de Material | Arquivo de Imagem Existente | Peças Usando |
|---|---|---|---:|
| `[1]` | Black Stretch Power-Mesh | `Downloads: Mesh_fabric_swatch_displayed_flat_20261013215221.jpg` | 6 |
| `[2]` | Brushed Mohair-Blend Knit | `Downloads: Pink_mohair_knit_swatch_flat_20261013215221.jpg` | 5 |
| `[3]` | Cotton Voile | `Downloads: Cotton_voile_fabric_swatch_20261013215221.jpg` | 16 |
| `[4]` | Cotton Poplin | `Downloads: Cotton_poplin_swatch_flat_layout_20261013215221.jpg` | 27 |
| `[5]` | Cotton Twill | `Downloads: Cotton_twill_fabric_swatch_displ…_20261013215221.jpg` | 34 |
| `[6]` | Iridescent Organza | `Downloads: Organza_fabric_swatch_lying_flat_20261013215221.jpg` | 6 |
| `[7]` | Jacquard Brocade | `Downloads: Burgundy_jacquard_brocade_swatch_20261013215221.jpg` | 7 |
| `[8]` | Printed Rayon | `Downloads: Printed_rayon_fabric_swatch_20261013215221.jpg` | 2 |
| `[9]` | Georgette | `Downloads: Pink_georgette_fabric_swatch_dis…_20261013215221.jpg` | 6 |
| `[10]` | Merino Intarsia Knit | `Downloads: Merino_intarsia_knit_swatch_20261013215221.jpg` | 2 |
| `[11]` | Cotton Crochet Granny Squares | `Downloads: Crochet_granny_squares_swatch_20261013215221.jpg` | 3 |
| `[12]` | Open-Weave Cotton Crochet | `Downloads: Cotton_crochet_swatch_photograph…_20261013215221.jpg` | 3 |
| `[13]` | Washed Linen | `Downloads: Washed_linen_swatch_on_gray_20261013215221.jpg` | 22 |
| `[14]` | Cotton Satin | `Downloads: Cotton_satin_swatch_photograph_20261013215221.jpg` | 11 |
| `[15]` | Wool-Blend Cable Knit | `Downloads: Navy_wool_knit_swatch_photographed_20261013215221.jpg` | 11 |
| `[16]` | Quilted Patchwork | `Downloads: Quilted_patchwork_swatch_photogr…_20261013215221.jpg` | 2 |
| `[17]` | Stretch Velour | `Downloads: Hot_pink_stretch_velour_swatch_20261013215221.jpg` | 4 |
| `[18]` | Indigo Shibori Cotton | `Downloads: Indigo_shibori_cotton_swatch_pho…_20261013215221.jpg` | 2 |
| `[19]` | Nylon-Elastane Stretch | `Downloads: Fabric_swatch_photographed_flat_20261013215221.jpg` | 18 |
| `[20]` | Silk Satin | `Downloads: Green_silk_satin_swatch_displayed_20261013215221.jpg` | 35 |
| `[21]` | Silk Charmeuse | `Downloads: Silk_charmeuse_swatch_photograph…_20261013215221.jpg` | 12 |
| `[22]` | Silk Crepe | `Downloads: Silk_crepe_fabric_swatch_20261013215221.jpg` | 6 |
| `[23]` | Indigo Chambray | `Downloads: Indigo_chambray_swatch_photograp…_20261013215221.jpg` | 2 |
| `[24]` | Fine-Gauge Rib Knit | `Downloads: Rib_knit_swatch_photograph_20261013215221.jpg` | 30 |
| `[25]` | Matte Silk-Blend | `Downloads: Fabric_swatch_photographed_from_…_20261013215221.jpg` | 3 |
| `[26]` | Cotton Piqué | `Downloads: White_cotton_piqué_swatch_photog…_20261013215221.jpg` | 3 |
| `[27]` | Grid Fleece | `Downloads: Green_fleece_fabric_swatch_20261013215221.jpg` | 4 |
| `[28]` | Fine Merino Knit | `Downloads: Merino_knit_swatch_lying_flat_20261013215221.jpg` | 24 |
| `[29]` | Cotton Jersey | `Downloads: Cotton_jersey_fabric_swatch_20261013215221.jpg` | 23 |
| `[30]` | Cotton Waffle Knit | `Downloads: Cotton_waffle_knit_swatch_texture_20261013215221.jpg` | 1 |
| `[31]` | Cotton Gingham | `Downloads: Cotton_gingham_fabric_swatch_20261013215221.jpg` | 2 |
| `[32]` | Iridescent Scale Sequin Fabric | `Downloads: Iridescent_scale_sequin_fabric_s…_20261013215221.jpg` | 2 |
| `[33]` | Cotton-Silk Blend | `Downloads: Cotton_silk_blend_fabric_swatch_20261013215221.jpg` | 7 |
| `[34]` | Stretch Floral Lace | `Downloads: Black_lace_swatch_photographed_flat_20261013215221.jpg` | 19 |
| `[35]` | Ribbed Swim Fabric | `Downloads: Ribbed_swim_fabric_swatch_20261013215221.jpg` | 3 |
| `[36]` | Silver Lamé Stretch | `Downloads: Silver_lamé_fabric_swatch_photog…_20261013215221.jpg` | 6 |
| `[37]` | Seamless Stretch Knit | `Downloads: Seamless_stretch_knit_swatch_20261013215221.jpg` | 6 |
| `[38]` | Rhinestone-Covered Stretch Fabric | `Downloads: Rhinestone_fabric_swatch_laid_flat_20261013215221.jpg` | 3 |
| `[39]` | Layered Tulle | `Downloads: Layered_tulle_swatch_photograph_20261013215221.jpg` | 5 |
| `[40]` | Iridescent Wired Tulle | `Downloads: Iridescent_wired_tulle_swatch_20261013215221.jpg` | 1 |
| `[41]` | Floral Print Cotton | `Downloads: Floral_print_cotton_swatch_20261013215221.jpg` | 5 |
| `[42]` | Metallic Foil-Coated Fabric | `Downloads: Metallic_foil-coated_fabric_swatch_20261013215221.jpg` | 2 |
| `[43]` | Metallic-Coated Stretch | `Downloads: Silver_metallic_fabric_swatch_di…_20261013215221.jpg` | 8 |
| `[44]` | Wool-Blend Crepe | `Downloads: Wool-blend_crepe_fabric_swatch_20261013215221.jpg` | 12 |
| `[45]` | Patchwork Cotton | `Downloads: Patchwork_cotton_swatch_lying_flat_20261013215221.jpg` | 3 |
| `[46]` | Chiffon | `Downloads: Chiffon_fabric_swatch_flat_lay_20261013215221.jpg` | 10 |
| `[47]` | Wool-Blend Suiting | `Downloads: Green_wool_swatch_on_gray_20261013215221.jpg` | 12 |
| `[48]` | Camel Wool Flannel | `Downloads: Camel_wool_flannel_swatch_20261013215221.jpg` | 5 |
| `[49]` | Black Cotton Sateen | `Downloads: Cotton_sateen_fabric_swatch_20261013215221.jpg` | 1 |
| `[50]` | Batik Cotton | `Downloads: Batik_cotton_fabric_swatch_20261013215221.jpg` | 1 |
| `[51]` | Shiny Spandex | `Downloads: Magenta_spandex_swatch_lying_flat_20261013215221.jpg` | 3 |
| `[52]` | Coated Polyethylene | `Downloads: Coated_polyethylene_fabric_swatch_20261013215221.jpg` | 6 |
| `[53]` | Quick-Dry Polyester | `Downloads: Polyester_swatch_with_coral_stripe_20261013215221.jpg` | 8 |
| `[54]` | Medium-Wash Denim | `Downloads: Denim_swatch_flat_lay_20261013215221.jpg` | 21 |
| `[55]` | Dark-Wash Denim | `Downloads: Dark_wash_denim_swatch_20261013215221.jpg` | 10 |
| `[56]` | Ombré Sequin Fabric | `Downloads: Sequin_fabric_swatch_flat_lay_20261013215221.jpg` | 1 |
| `[57]` | Stretch Cotton Twill | `Downloads: Black_stretch_cotton_twill_swatch_20261013215221.jpg` | 5 |
| `[58]` | Polka Dot Cotton | `Downloads: Polka_dot_cotton_swatch_displayed_20261013215221.jpg` | 1 |
| `[59]` | Natural Hemp | `Downloads: Hemp_fabric_swatch_on_gray_20261013215221.jpg` | 3 |
| `[60]` | Waterproof Ripstop Nylon | `Downloads: Blue_waterproof_ripstop_nylon_sw…_20261013215221.jpg` | 32 |
| `[61]` | Cotton Velvet | `Downloads: Cotton_velvet_fabric_swatch_20261013215221.jpg` | 13 |
| `[62]` | Wool Houndstooth | `Downloads: Wool_houndstooth_swatch_lying_flat_20261013215221.jpg` | 4 |
| `[63]` | Check Cotton Twill | `Downloads: Cotton_twill_swatch_lying_flat_20261013215221.jpg` | 1 |
| `[64]` | Silk Twill | `Downloads: Silk_twill_swatch_flat_lay_20261013215221.jpg` | 3 |
| `[65]` | Tartan Wool | `Downloads: Tartan_wool_swatch_lying_flat_20261013215221.jpg` | 5 |
| `[66]` | Nylon Webbing | `Downloads: Nylon_webbing_swatch_photographe…_20261013215221.jpg` | 11 |
| `[67]` | Heavy Canvas | `Downloads: Canvas_swatch_lying_flat_20261013215221.jpg` | 25 |
| `[68]` | Cotton Rib Sock Knit | `Downloads: White_cotton_knit_fabric_swatch_20261013215221.jpg` | 6 |
| `[69]` | Wool-Blend Terry Knit | `Downloads: Navy_wool-blend_terry_swatch_20261013215221.jpg` | 3 |
| `[70]` | Sheer Nylon | `Downloads: Nylon_swatch_on_gray_background_20261013215221.jpg` | 4 |
| `[71]` | Iridescent Fish-Scale Sheer | `Downloads: Fabric_swatch_photographed_from_…_20261013215221_2.jpg` | 1 |
| `[72]` | Athletic Mesh | `Downloads: White_athletic_mesh_swatch_displ…_20261013215221.jpg` | 12 |
| `[73]` | Padded Quilted Nylon | `Downloads: Blue_padded_nylon_swatch_displayed_20261013215221.jpg` | 15 |
| `[74]` | Shearling | `Downloads: Shearling_material_swatch_displa…_20261013215221.jpg` | 3 |
| `[75]` | Smooth Leather | `Downloads: Black_leather_swatch_flat_lay_20261013215221.jpg` | 80 |
| `[76]` | Smooth White Leather | `Downloads: White_leather_swatch_photographe…_20261013215221.jpg` | 6 |
| `[77]` | Patent Leather | `Downloads: Patent_leather_swatch_photograph…_20261013215221.jpg` | 22 |
| `[78]` | Faux Leather | `Downloads: Black_faux_leather_swatch_displayed_20261013215221.jpg` | 26 |
| `[79]` | Suede | `Downloads: Tan_suede_swatch_lying_flat_20261013215221.jpg` | 26 |
| `[80]` | Nubuck Leather | `Downloads: Nubuck_leather_swatch_photograph…_20261013215221.jpg` | 2 |
| `[81]` | Tooled Leather | `Downloads: Tooled_leather_swatch_photograph…_20261013215221.jpg` | 3 |
| `[82]` | Glossy Rubber | `Downloads: Create_a_highly_realistic,_premium_20261013215221.jpg` | 3 |
| `[83]` | Tread Rubber | `Downloads: Rubber_swatch_with_lug_tread_20261013215221.jpg` | 16 |
| `[84]` | Crepe Rubber | `Downloads: Crepe_rubber_swatch_flat_lay_20261013215221.jpg` | 1 |
| `[85]` | Gum Rubber | `Downloads: Gum_rubber_swatch_flat_lay_20261013215221.jpg` | 3 |
| `[86]` | EVA Foam | `Downloads: Coral_molded_EVA_foam_swatch_20261013215221.jpg` | 2 |
| `[87]` | Cork | `Downloads: Cork_swatch_photographed_from_above_20261013215221.jpg` | 1 |
| `[88]` | Natural Jute | `Downloads: Natural_jute_fabric_swatch_20261013215221.jpg` | 1 |
| `[89]` | Polished Resin | `Downloads: Polished_resin_swatch_displayed_…_20261013215221.jpg` | 2 |
| `[90]` | Polished Stainless Steel | `Downloads: Photographing_polished_stainless…_20261013215221.jpg` | 7 |
| `[91]` | Gold-Plated Brass | `Downloads: Gold-plated_brass_plate_on_surface_20261013215221.jpg` | 13 |
| `[92]` | Sterling Silver | `Downloads: Silver_plate_on_gray_background_20261013215221.jpg` | 5 |
| `[93]` | Antique Brass | `Downloads: Brass_sample_plate_photographed_20261013215221.jpg` | 3 |
| `[94]` | Freshwater Pearls | `Downloads: Freshwater_pearls_arranged_on_ba…_20261013215221.jpg` | 7 |
| `[95]` | Glass Seed Beads | `Downloads: Glass_seed_beads_pile_20261013215221.jpg` | 3 |
| `[96]` | Crystal Rhinestones | `Downloads: Crystal_rhinestones_arranged_on_…_20261013215221.jpg` | 6 |
| `[97]` | Raw Amethyst Crystal | `Downloads: Raw_amethyst_crystal_on_gray_20261013215221.jpg` | 1 |
| `[98]` | Puka Shells and Cowrie | `Downloads: Puka_and_cowrie_shells_arranged_20261013215221.jpg` | 1 |
| `[99]` | Natural Scallop Shell | `Downloads: Two_scallop_shells_arranged_neatly_20261013215221.jpg` | 1 |
| `[100]` | Carved Shell Cameo | `Downloads: Carved_shell_cameo_panel_20261013215221.jpg` | 1 |
| `[101]` | Braided Hemp Cord | `Downloads: Braided_hemp_cord_coiled_20261013215221.jpg` | 3 |
| `[PUB-M2]` | Donegal Tweed | `Public: materials/tecido_tweed.jpg` | 5 |
| `[PUB-M4]` | Black Technical Ripstop 3L | `Public: materials/tecido_ripstop.jpg` | 7 |
| `[PUB-M5]` | Wide-Wale Corduroy | `Public: materials/veludo_cotele.jpg` | 4 |
| `[PUB-M6]` | Tropical Wool (Super 120s) | `Public: materials/la_fria_tropical.jpg` | 7 |

### 2.2 Hardwares Existentes (49 em `Downloads\out. 13 - 19_46` + 2 em `public/assets/wardrobe/hardware`)

| ID | Nome da Tag de Hardware | Arquivo de Imagem Existente | Peças Usando |
|---|---|---|---:|
| `[1]` | Pearl-Effect Buttons | `Downloads: Pearl_effect_buttons_arranged_20261013194602.jpg` | 10 |
| `[2]` | Mother-of-Pearl Buttons | `Downloads: Mother-of-pearl_buttons_arranged…_20261013194602.jpg` | 12 |
| `[3]` | Antique Brass Buttons | `Downloads: Antique_brass_buttons_arranged_20261013194602.jpg` | 14 |
| `[4]` | Cloth-Covered Knot Buttons | `Downloads: Cloth-covered_knot_buttons_displ…_20261013194602.jpg` | 7 |
| `[5]` | Natural Wooden Buttons | `Downloads: Wooden_buttons_arranged_in_row_20261013194602.jpg` | 14 |
| `[6]` | Black Jet Buttons | `Downloads: Black_Jet_Buttons_arranged_neatly_20261013194602.jpg` | 4 |
| `[7]` | Pearl Snaps | `Downloads: Pearl_snap_fasteners_arranged_ne…_20261013194602.jpg` | 2 |
| `[8]` | Nickel Press Studs | `Downloads: Nickel_press_studs_product_photo…_20261013194602.jpg` | 43 |
| `[9]` | Jeans Tack Button and Copper Rivets | `Downloads: Jeans_button_and_copper_rivets_20261013194602.jpg` | 17 |
| `[10]` | Gold-Tone Metal Zipper | `Downloads: Gold_metal_zipper_photographed_20261013194602.jpg` | 6 |
| `[11]` | Chrome Metal Zipper | `Downloads: Chrome_metal_zipper_product_phot…_20261013194602.jpg` | 33 |
| `[12]` | Concealed Invisible Zipper | `Downloads: Concealed_invisible_zipper_produ…_20261013194602.jpg` | 29 |
| `[13]` | Nylon Coil Zipper | `Downloads: Nylon_coil_zipper_product_photog…_20261013194602.jpg` | 16 |
| `[14]` | Hook-and-Eye Closures | `Downloads: Create_a_highly_realistic,_premium_20261013194602.jpg` | 25 |
| `[15]` | Strap Slides and Rings | `Downloads: Strap_sliders_and_rings_product_20261013194602.jpg` | 16 |
| `[16]` | Side-Release Buckle and Tri-Glide | `Downloads: Buckle_and_tri_glide_set_20261013194602.jpg` | 13 |
| `[17]` | Dungaree Strap Buckles | `Downloads: Dungaree_strap_buckles_displayed_20261013194602.jpg` | 1 |
| `[18]` | Satin Ribbon Ties | `Downloads: Pink_satin_ribbon_bow_20261013194602.jpg` | 30 |
| `[19]` | Woven Elastic Band | `Downloads: Woven_elastic_band_photograph_20261013194602.jpg` | 29 |
| `[20]` | Drawstring Cord with Metal Aglets | `Downloads: Drawstring_cords_with_metal_aglets_20261013194602.jpg` | 17 |
| `[21]` | Hook-and-Loop Fastener Tape | `Downloads: Hook-and-loop_fastener_tape_disp…_20261013194602.jpg` | 15 |
| `[22]` | Metal Eyelets and Laces | `Downloads: Metal_eyelets_and_laces_20261013194602.jpg` | 31 |
| `[23]` | Boot Speed Hooks and D-Rings | `Downloads: Boot_speed_hooks_and_D-rings_20261013194602.jpg` | 2 |
| `[24]` | Silver Heart-Shaped Buckle | `Downloads: Heart-shaped_buckle_on_strap_20261013194602.jpg` | 2 |
| `[25]` | Pin Buckle and Strap Keeper | `Downloads: Pin_buckle_and_strap_keeper_20261013194602.jpg` | 36 |
| `[26]` | Copper Rivets and Burrs | `Downloads: Copper_rivets_and_burrs_20261013194602.jpg` | 10 |
| `[27]` | Wooden Beads and Cord Knots | `Downloads: Wooden_beads_and_cord_knots_20261013194602.jpg` | 5 |
| `[28]` | Western Oval Belt Buckle | `Downloads: Silver_belt_buckle_product_photo…_20261013194602.jpg` | 2 |
| `[29]` | Pyramid Studs | `Downloads: Pyramid_studs_product_photograph_20261013194602.jpg` | 7 |
| `[30]` | Conical Spikes | `Downloads: Conical_spikes_hardware_set_phot…_20261013194602.jpg` | 1 |
| `[31]` | Silver Curb Chain | `Downloads: Silver_curb_chain_coiled_20261013194602.jpg` | 8 |
| `[32]` | D-Ring and Roller Buckle | `Downloads: Buckle_and_D-ring_hardware_set_20261013194602.jpg` | 24 |
| `[33]` | Quick-Release Buckle | `Downloads: Quick-Release_Buckle_macro_photo…_20261013194602.jpg` | 14 |
| `[34]` | Gold-Plated Ear Posts | `Downloads: Gold_plated_ear_posts_photographed_20261013194602.jpg` | 2 |
| `[35]` | Hinged Hoop Closure | `Downloads: Gold-plated_hoop_earrings_displayed_20261013194602.jpg` | 1 |
| `[36]` | Lobster Clasp and Extender Chain | `Downloads: Lobster_clasp_and_extender_chain_20261013194602.jpg` | 8 |
| `[37]` | Gold Chains | `Downloads: Gold_chains_arranged_on_surface_20261013194602.jpg` | 5 |
| `[38]` | Stainless Cuban Link Chain | `Downloads: Stainless_Cuban_link_chain_photo…_20261013194602.jpg` | 1 |
| `[39]` | Pearl Strand Clasp | `Downloads: Pearl_strand_clasp_product_photo…_20261013194602.jpg` | 1 |
| `[40]` | Watch Pin Buckle and Crown | `Downloads: Watch_buckle_and_crown_components_20261013194602.jpg` | 1 |
| `[41]` | Pocket Watch Chain | `Downloads: Pocket_watch_chain_coiled_20261013194602.jpg` | 1 |
| `[42]` | Locket Hinge and Bail | `Downloads: Locket_hinge_and_bail_photograph_20261013194602.jpg` | 1 |
| `[43]` | Brooch Pin Back | `Downloads: Brooch_pin_back_displayed_20261013194602.jpg` | 1 |
| `[44]` | French Barrette Clip | `Downloads: Gold_French_barrette_clip_20261013194602.jpg` | 6 |
| `[45]` | Eyeglass Chain Loops | `Downloads: Eyeglass_chain_loops_photograph_20261013194602.jpg` | 1 |
| `[46]` | Phone Strap Lanyard Loop | `Downloads: Phone_strap_lanyard_loop_photograph_20261013194602.jpg` | 4 |
| `[47]` | Rhinestone Cup Chain | `Downloads: Rhinestone_cup_chain_product_pho…_20261013194602.jpg` | 6 |
| `[48]` | Elastic Stretch Cord | `Downloads: Elastic_stretch_cord_with_bead_20261013194602.jpg` | 1 |
| `[49]` | Double-Ring Gold Buckle | `Downloads: Gold_belt_buckle_on_surface_20261013194602.jpg` | 1 |
| `[PUB-H1]` | Heavy-Duty M8 Metal Zipper | `Public: hardware/hardware_ziper_m8.jpg` | 8 |
| `[PUB-H2]` | Tactical Cobra Quick-Release Buckle | `Public: hardware/hardware_fivela_cobra.jpg` | 1 |

---

## 3. Classificação Peça a Peça — Todas as 483 Peças

Legenda: `✅` = imagem já existente na pasta | `⚠️` = imagem faltante (`NEW-M..` / `NEW-H..`) que precisa ser providenciada.

### 🧢 Cabeça & Chapéus (`headwear` — 40 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Boné Dad Cap Desestruturado** | Auditoria Nova | ✅ Cotton Twill `[5]`, ✅ Medium-Wash Denim `[54]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 2 | **Boné Snapback de Aba Reta** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Heavy Canvas `[67]` | ⚠️ Snapback Plastic Strap `[NEW-H01]` | ⚠️ Faltam (1): [NEW-H01] Snapback Plastic Strap |
| 3 | **Chapéu Bucket Hat / Pescador** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Cotton Twill `[5]`, ⚠️ Waxed Cotton / Oilskin `[NEW-M23]` | ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Metal Eyelets and Laces `[22]` | ⚠️ Faltam (2): [NEW-M23] Waxed Cotton / Oilskin; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 4 | **Boné de Patrulha Militar / Field Cap** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Cotton Twill `[5]` | ✅ Hook-and-Loop Fastener Tape `[21]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 5 | **Boina Clássica Basca** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Smooth Leather `[75]` | — | ⚠️ Faltam (1): [NEW-M02] Molded Wool Felt |
| 6 | **Boina Newsboy / Flat Cap Vintage** | Auditoria Nova | ✅ Donegal Tweed `[PUB-M2]`, ✅ Tartan Wool `[65]`, ✅ Wide-Wale Corduroy `[PUB-M5]` | ✅ Cloth-Covered Knot Buttons `[4]` | ✅ Pronta |
| 7 | **Gorro Beanie de Malha Canelada** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 8 | **Balaclava Técnica Tática** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Nylon-Elastane Stretch `[19]` | — | ✅ Pronta |
| 9 | **Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Smooth Leather `[75]`, ✅ Cotton Velvet `[61]` | ✅ Pin Buckle and Strap Keeper `[25]`, ⚠️ Grosgrain Hatband Ribbon `[NEW-H22]` | ⚠️ Faltam (2): [NEW-M02] Molded Wool Felt; [NEW-H22] Grosgrain Hatband Ribbon |
| 10 | **Oversized Satin Hair Bow** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]` | ✅ French Barrette Clip `[44]`, ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 11 | **Crochet Bucket Hat** | Auditoria Nova | ✅ Cotton Crochet Granny Squares `[11]`, ✅ Open-Weave Cotton Crochet `[12]` | — | ✅ Pronta |
| 12 | **Wide-Brim Straw Sun Hat** | Auditoria Nova | ⚠️ Woven Straw / Raffia `[NEW-M01]` | ⚠️ Grosgrain Hatband Ribbon `[NEW-H22]`, ✅ Satin Ribbon Ties `[18]` | ⚠️ Faltam (2): [NEW-M01] Woven Straw / Raffia; [NEW-H22] Grosgrain Hatband Ribbon |
| 13 | **Rhinestone Tiara & Crown** | Auditoria Nova | ✅ Sterling Silver `[92]`, ✅ Crystal Rhinestones `[96]` | ✅ Rhinestone Cup Chain `[47]` | ✅ Pronta |
| 14 | **Animal-Ear Knit Beanie** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Wool-Blend Cable Knit `[15]`, ✅ Brushed Mohair-Blend Knit `[2]` | — | ✅ Pronta |
| 15 | **Flower Crown** | Auditoria Nova | ⚠️ Artificial Silk Flowers & Foliage `[NEW-M06]`, ✅ Braided Hemp Cord `[101]` | ✅ Satin Ribbon Ties `[18]` | ⚠️ Faltam (1): [NEW-M06] Artificial Silk Flowers & Foliage |
| 16 | **Lace Bonnet with Ribbon Ties** | Auditoria Nova | ✅ Stretch Floral Lace `[34]`, ✅ Cotton Poplin `[4]`, ✅ Cotton Voile `[3]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 17 | **Padded Alice Headband** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Velvet `[61]` | ⚠️ Padded Alice Headband Core `[NEW-H04]` | ⚠️ Faltam (1): [NEW-H04] Padded Alice Headband Core |
| 18 | **Cat-Ear Headphones** | Auditoria Nova | ⚠️ Matte ABS / Tech Plastic `[NEW-M09]`, ✅ Faux Leather `[78]`, ⚠️ Medical-Grade Silicone & Rubber Seal `[NEW-M11]` | — | ⚠️ Faltam (2): [NEW-M09] Matte ABS / Tech Plastic; [NEW-M11] Medical-Grade Silicone & Rubber Seal |
| 19 | **Double Ribbon Pigtail Bows** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]` | ✅ Satin Ribbon Ties `[18]`, ✅ French Barrette Clip `[44]` | ✅ Pronta |
| 20 | **Halo Headband with Feather Wings** | Auditoria Nova | ⚠️ Craft Feathers `[NEW-M07]`, ✅ Gold-Plated Brass `[91]` | ⚠️ Padded Alice Headband Core `[NEW-H04]` | ⚠️ Faltam (2): [NEW-M07] Craft Feathers; [NEW-H04] Padded Alice Headband Core |
| 21 | **Pillbox Hat with Netted Veil** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Layered Tulle `[39]`, ✅ Silk Satin `[20]` | ✅ French Barrette Clip `[44]` | ⚠️ Faltam (1): [NEW-M02] Molded Wool Felt |
| 22 | **Silk Head Scarf** | Auditoria Nova | ✅ Silk Twill `[64]`, ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]` | — | ✅ Pronta |
| 23 | **Tortoiseshell Claw Clip** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ✅ Polished Resin `[89]` | ⚠️ Claw Clip Metal Spring & Pin `[NEW-H03]` | ⚠️ Faltam (2): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-H03] Claw Clip Metal Spring & Pin |
| 24 | **Chrome Visor Cap** | Auditoria Nova | ✅ Metallic-Coated Stretch `[43]`, ⚠️ Clear & Molded Polycarbonate / Acrylic `[NEW-M05]`, ✅ Patent Leather `[77]` | ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (1): [NEW-M05] Clear & Molded Polycarbonate / Acrylic |
| 25 | **Floppy Felt Wide-Brim Hat** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]` | ⚠️ Grosgrain Hatband Ribbon `[NEW-H22]` | ⚠️ Faltam (2): [NEW-M02] Molded Wool Felt; [NEW-H22] Grosgrain Hatband Ribbon |
| 26 | **Pearl Hair Pins** | Auditoria Nova | ✅ Freshwater Pearls `[94]`, ✅ Gold-Plated Brass `[91]` | ✅ French Barrette Clip `[44]` | ✅ Pronta |
| 27 | **Structured Curved-Brim Ball Cap** | Auditoria Nova | ✅ Cotton Twill `[5]`, ✅ Stretch Cotton Twill `[57]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 28 | **Felt Cowboy Hat** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Smooth Leather `[75]` | ✅ Western Oval Belt Buckle `[28]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-M02] Molded Wool Felt |
| 29 | **Folded Bandana Head Wrap** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Printed Rayon `[8]` | — | ✅ Pronta |
| 30 | **Pom-Pom Knit Beanie** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]`, ⚠️ Faux Fur / Plush `[NEW-M03]` | — | ⚠️ Faltam (1): [NEW-M03] Faux Fur / Plush |
| 31 | **Rhinestone Trucker Cap** | Auditoria Nova | ✅ Cotton Twill `[5]`, ✅ Athletic Mesh `[72]`, ✅ Crystal Rhinestones `[96]` | ⚠️ Snapback Plastic Strap `[NEW-H01]`, ✅ Rhinestone Cup Chain `[47]` | ⚠️ Faltam (1): [NEW-H01] Snapback Plastic Strap |
| 32 | **Space Age Bubble Helmet Hat** | Auditoria Nova | ⚠️ Clear & Molded Polycarbonate / Acrylic `[NEW-M05]`, ✅ Smooth White Leather `[76]`, ⚠️ Matte ABS / Tech Plastic `[NEW-M09]` | ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (2): [NEW-M05] Clear & Molded Polycarbonate / Acrylic; [NEW-M09] Matte ABS / Tech Plastic |
| 33 | **Straw Boater Hat** | Auditoria Nova | ⚠️ Woven Straw / Raffia `[NEW-M01]` | ⚠️ Grosgrain Hatband Ribbon `[NEW-H22]` | ⚠️ Faltam (2): [NEW-M01] Woven Straw / Raffia; [NEW-H22] Grosgrain Hatband Ribbon |
| 34 | **Faux Fur Trapper Hat** | Auditoria Nova | ⚠️ Faux Fur / Plush `[NEW-M03]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Quick-Release Buckle `[33]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M03] Faux Fur / Plush |
| 35 | **Studded Leather Biker Cap** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Pyramid Studs `[29]`, ✅ Silver Curb Chain `[31]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 36 | **Leather Aviator Flight Cap** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Shearling `[74]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 37 | **Mini Top Hat with Lace & Roses** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Stretch Floral Lace `[34]`, ⚠️ Artificial Silk Flowers & Foliage `[NEW-M06]` | ✅ French Barrette Clip `[44]`, ✅ Satin Ribbon Ties `[18]` | ⚠️ Faltam (2): [NEW-M02] Molded Wool Felt; [NEW-M06] Artificial Silk Flowers & Foliage |
| 38 | **Terry Cloth Headband** | Auditoria Nova | ⚠️ Terry Cloth `[NEW-M08]` | ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M08] Terry Cloth |
| 39 | **Greek Fisherman Cap** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Cotton Twill `[5]`, ✅ Smooth Leather `[75]` | ✅ Antique Brass Buttons `[3]`, ✅ Wooden Beads and Cord Knots `[27]` | ✅ Pronta |
| 40 | **Classic Chef Toque** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Cotton Twill `[5]` | ✅ Hook-and-Loop Fastener Tape `[21]` | ✅ Pronta |

### 👓 Óculos & Visores (`eyewear` — 23 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Óculos com Armação Metálica Redonda Vintage** | Auditoria Nova | ✅ Gold-Plated Brass `[91]`, ✅ Polished Stainless Steel `[90]`, ⚠️ Clear Optical Glass / Anti-Reflective Lens `[NEW-M13]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (2): [NEW-M13] Clear Optical Glass / Anti-Reflective Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 2 | **Óculos Retangulares Estruturados (Office Siren)** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Matte Titanium / Brushed Alloy `[NEW-M10]`, ⚠️ Clear Optical Glass / Anti-Reflective Lens `[NEW-M13]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (4): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M10] Matte Titanium / Brushed Alloy; [NEW-M13] Clear Optical Glass / Anti-Reflective Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 3 | **Óculos Cat-Eye Glamour Vintage** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 4 | **Óculos Aviador Clássico com Ponte Dupla** | Auditoria Nova | ✅ Gold-Plated Brass `[91]`, ✅ Polished Stainless Steel `[90]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (2): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 5 | **Óculos Esportivos Envolventes (Wraparound)** | Auditoria Nova | ⚠️ Matte ABS / Tech Plastic `[NEW-M09]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]`, ⚠️ Medical-Grade Silicone & Rubber Seal `[NEW-M11]` | — | ⚠️ Faltam (3): [NEW-M09] Matte ABS / Tech Plastic; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-M11] Medical-Grade Silicone & Rubber Seal |
| 6 | **Goggles de Proteção Industrial / Aventura** | Auditoria Nova | ⚠️ Medical-Grade Silicone & Rubber Seal `[NEW-M11]`, ⚠️ Clear & Molded Polycarbonate / Acrylic `[NEW-M05]`, ✅ Nylon Webbing `[66]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Woven Elastic Band `[19]`, ⚠️ Respirator Filter Cartridge & Valve `[NEW-H06]` | ⚠️ Faltam (3): [NEW-M11] Medical-Grade Silicone & Rubber Seal; [NEW-M05] Clear & Molded Polycarbonate / Acrylic; [NEW-H06] Respirator Filter Cartridge & Valve |
| 7 | **Visor Shield Monobloco Cyberpunk** | Auditoria Nova | ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]`, ⚠️ Clear & Molded Polycarbonate / Acrylic `[NEW-M05]`, ⚠️ Matte ABS / Tech Plastic `[NEW-M09]` | — | ⚠️ Faltam (3): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-M05] Clear & Molded Polycarbonate / Acrylic; [NEW-M09] Matte ABS / Tech Plastic |
| 8 | **Óculos Inteligentes / AR Smart Glasses** | Auditoria Nova | ⚠️ Matte Titanium / Brushed Alloy `[NEW-M10]`, ⚠️ Matte ABS / Tech Plastic `[NEW-M09]`, ⚠️ Clear Optical Glass / Anti-Reflective Lens `[NEW-M13]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (4): [NEW-M10] Matte Titanium / Brushed Alloy; [NEW-M09] Matte ABS / Tech Plastic; [NEW-M13] Clear Optical Glass / Anti-Reflective Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 9 | **Round Tinted Hippie Sunglasses** | Auditoria Nova | ✅ Gold-Plated Brass `[91]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (2): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 10 | **Face Gems & Rhinestone Stickers** | Auditoria Nova | ✅ Crystal Rhinestones `[96]`, ✅ Freshwater Pearls `[94]` | — | ✅ Pronta |
| 11 | **Classic Wayfarer Sunglasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 12 | **Rimless Tinted Sunglasses** | Auditoria Nova | ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]`, ✅ Polished Stainless Steel `[90]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (2): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 13 | **Heart-Shaped Sunglasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 14 | **Oversized Round Pastel Glasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ✅ Polished Stainless Steel `[90]`, ⚠️ Clear Optical Glass / Anti-Reflective Lens `[NEW-M13]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M13] Clear Optical Glass / Anti-Reflective Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 15 | **Retro Surf Sunglasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 16 | **Pastel Surgical Face Mask** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Cotton Jersey `[29]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 17 | **Tiny Rectangular 90s Sunglasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ✅ Polished Stainless Steel `[90]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 18 | **Oversized Square Sunglasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 19 | **Tortoiseshell Round Glasses** | Auditoria Nova | ⚠️ Tortoiseshell / Polished Acetate `[NEW-M04]`, ⚠️ Clear Optical Glass / Anti-Reflective Lens `[NEW-M13]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (3): [NEW-M04] Tortoiseshell / Polished Acetate; [NEW-M13] Clear Optical Glass / Anti-Reflective Lens; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 20 | **Slim Futuristic Shield Sunglasses** | Auditoria Nova | ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]`, ⚠️ Matte Titanium / Brushed Alloy `[NEW-M10]`, ⚠️ Clear & Molded Polycarbonate / Acrylic `[NEW-M05]` | ⚠️ Eyeglass 5-Barrel Hinges & Nose Pads `[NEW-H05]` | ⚠️ Faltam (4): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-M10] Matte Titanium / Brushed Alloy; [NEW-M05] Clear & Molded Polycarbonate / Acrylic; [NEW-H05] Eyeglass 5-Barrel Hinges & Nose Pads |
| 21 | **Brass Steampunk Goggles with Loupes** | Auditoria Nova | ✅ Antique Brass `[93]`, ✅ Smooth Leather `[75]`, ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Copper Rivets and Burrs `[26]` | ⚠️ Faltam (1): [NEW-M12] Mirrored / Tinted Polycarbonate Lens |
| 22 | **Half-Face Filter Respirator** | Auditoria Nova | ⚠️ Medical-Grade Silicone & Rubber Seal `[NEW-M11]`, ⚠️ Matte ABS / Tech Plastic `[NEW-M09]`, ✅ Nylon Webbing `[66]` | ⚠️ Respirator Filter Cartridge & Valve `[NEW-H06]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ⚠️ Faltam (3): [NEW-M11] Medical-Grade Silicone & Rubber Seal; [NEW-M09] Matte ABS / Tech Plastic; [NEW-H06] Respirator Filter Cartridge & Valve |
| 23 | **Mirrored Ski Goggles** | Auditoria Nova | ⚠️ Mirrored / Tinted Polycarbonate Lens `[NEW-M12]`, ⚠️ Medical-Grade Silicone & Rubber Seal `[NEW-M11]`, ✅ Nylon Webbing `[66]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (2): [NEW-M12] Mirrored / Tinted Polycarbonate Lens; [NEW-M11] Medical-Grade Silicone & Rubber Seal |

### 🧤 Luvas & Braços (`gloves` — 22 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Luvas de Couro Social Completas** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Silk Satin `[20]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 2 | **Luvas Sem Dedos com Reforço Tático** | Auditoria Nova | ✅ Smooth Leather `[75]`, ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Nylon-Elastane Stretch `[19]` | ⚠️ Molded Knuckle Guard Armor `[NEW-H07]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H07] Molded Knuckle Guard Armor |
| 3 | **Luvas de Gala / Opera Gloves Longas** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Velvet `[61]`, ✅ Stretch Floral Lace `[34]` | ✅ Cloth-Covered Knot Buttons `[4]` | ✅ Pronta |
| 4 | **Aquecedores de Braço / Arm Warmers de Malha** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]`, ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]` | ✅ Metal Eyelets and Laces `[22]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 5 | **Luvas Táticas de Alto Impacto (Full Glove)** | Auditoria Nova | ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Faux Leather `[78]` | ⚠️ Molded Knuckle Guard Armor `[NEW-H07]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H07] Molded Knuckle Guard Armor |
| 6 | **Luvas de Condução com Dorso Aberto (Driving Gloves)** | Auditoria Nova | ✅ Smooth Leather `[75]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 7 | **Crochet Fingerless Gloves** | Auditoria Nova | ✅ Open-Weave Cotton Crochet `[12]`, ✅ Cotton Crochet Granny Squares `[11]` | — | ✅ Pronta |
| 8 | **Short Lace Gloves** | Auditoria Nova | ✅ Stretch Floral Lace `[34]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 9 | **Short White Cotton Gloves** | Auditoria Nova | ✅ Cotton Jersey `[29]`, ✅ Cotton Poplin `[4]` | ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 10 | **Metallic Wet-Look Gloves** | Auditoria Nova | ✅ Metallic-Coated Stretch `[43]`, ✅ Shiny Spandex `[51]`, ✅ Patent Leather `[77]` | — | ✅ Pronta |
| 11 | **Satin Wrist Gloves with Bow** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 12 | **Detached Ruffle Sleeves** | Auditoria Nova | ✅ Chiffon `[46]`, ✅ Cotton Voile `[3]`, ✅ Stretch Floral Lace `[34]` | ✅ Woven Elastic Band `[19]`, ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 13 | **Fair Isle Wool Mittens** | Auditoria Nova | ✅ Merino Intarsia Knit `[10]`, ✅ Fine Merino Knit `[28]`, ✅ Wool-Blend Cable Knit `[15]` | — | ✅ Pronta |
| 14 | **Leather Riding & Work Gloves** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Nubuck Leather `[80]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 15 | **Fingerless Fishnet Gloves** | Auditoria Nova | ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]`, ✅ Black Stretch Power-Mesh `[1]` | — | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 16 | **Insulated Ski Gloves** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Padded Quilted Nylon `[73]`, ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ✅ Hook-and-Loop Fastener Tape `[21]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 17 | **Terry Wristbands** | Auditoria Nova | ⚠️ Terry Cloth `[NEW-M08]` | ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M08] Terry Cloth |
| 18 | **Faux Fur Cuff Gloves** | Auditoria Nova | ✅ Suede `[79]`, ⚠️ Faux Fur / Plush `[NEW-M03]`, ✅ Smooth Leather `[75]` | — | ⚠️ Faltam (1): [NEW-M03] Faux Fur / Plush |
| 19 | **Studded Leather Fingerless Gloves** | Auditoria Nova | ✅ Smooth Leather `[75]` | ✅ Pyramid Studs `[29]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 20 | **Leather Motorcycle Gauntlets** | Auditoria Nova | ✅ Smooth Leather `[75]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 21 | **Nitrile Laboratory Gloves** | Auditoria Nova | ⚠️ Nitrile / Heat-Resistant Silicone `[NEW-M15]` | — | ⚠️ Faltam (1): [NEW-M15] Nitrile / Heat-Resistant Silicone |
| 22 | **Heat-Resistant Kitchen Gloves** | Auditoria Nova | ⚠️ Nitrile / Heat-Resistant Silicone `[NEW-M15]`, ✅ Heavy Canvas `[67]` | — | ⚠️ Faltam (1): [NEW-M15] Nitrile / Heat-Resistant Silicone |

### 🎒 Bolsas & Mochilas (`bags` — 30 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Shoulder Bag / Bolsa de Ombro Compacta** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Gold-Tone Metal Zipper `[10]`, ✅ Chrome Metal Zipper `[11]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 2 | **Bolsa Crossbody / Messenger Bag de Carteiro** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Smooth Leather `[75]`, ⚠️ Waxed Cotton / Oilskin `[NEW-M23]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Strap Slides and Rings `[15]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-M23] Waxed Cotton / Oilskin |
| 3 | **Bolsa Estruturada de Mão (Top-Handle)** | Auditoria Nova | ⚠️ Saffiano / Pebbled Textured Leather `[NEW-M18]`, ✅ Smooth Leather `[75]` | ⚠️ Turn-Lock & Kiss-Lock Bag Clasp `[NEW-H08]`, ✅ Gold-Tone Metal Zipper `[10]` | ⚠️ Faltam (2): [NEW-M18] Saffiano / Pebbled Textured Leather; [NEW-H08] Turn-Lock & Kiss-Lock Bag Clasp |
| 4 | **Sling Bag Transversal Modular Techwear** | Auditoria Nova | ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Tactical Cobra Quick-Release Buckle `[PUB-H2]`, ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 5 | **Pochete Tática / Belt Bag Utilitária** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Heavy Canvas `[67]`, ✅ Nylon Webbing `[66]` | ✅ Quick-Release Buckle `[33]`, ✅ Nylon Coil Zipper `[13]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ✅ Pronta |
| 6 | **Mochila Clássica com Bolso Frontal** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Medium-Wash Denim `[54]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ✅ Strap Slides and Rings `[15]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ⚠️ Faltam (1): [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 7 | **Mochila Tática Militar MOLLE Assault Pack** | Auditoria Nova | ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Nylon Webbing `[66]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ✅ Quick-Release Buckle `[33]`, ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 8 | **Mochila de Trekking / Outdoor de Expedição** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Nylon Webbing `[66]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Nylon Coil Zipper `[13]` | ⚠️ Faltam (1): [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 9 | **Straw Basket Tote** | Auditoria Nova | ⚠️ Woven Straw / Raffia `[NEW-M01]`, ✅ Smooth Leather `[75]` | — | ⚠️ Faltam (1): [NEW-M01] Woven Straw / Raffia |
| 10 | **Coffin-Shaped Chain Bag** | Auditoria Nova | ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]`, ✅ Cotton Velvet `[61]` | ✅ Silver Curb Chain `[31]`, ✅ Chrome Metal Zipper `[11]`, ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 11 | **Charm-Covered Tote Bag** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Medium-Wash Denim `[54]` | ✅ Phone Strap Lanyard Loop `[46]`, ✅ Lobster Clasp and Extender Chain `[36]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 12 | **Kawaii Mini Backpack with Charms** | Auditoria Nova | ✅ Faux Leather `[78]`, ✅ Stretch Velour `[17]` | ✅ Gold-Tone Metal Zipper `[10]`, ✅ Phone Strap Lanyard Loop `[46]`, ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 13 | **Mini Heart-Shaped Bag** | Auditoria Nova | ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]` | ✅ Silver Heart-Shaped Buckle `[24]`, ✅ Gold Chains `[37]`, ✅ Gold-Tone Metal Zipper `[10]` | ✅ Pronta |
| 14 | **Recycled Patchwork Tote** | Auditoria Nova | ✅ Patchwork Cotton `[45]`, ✅ Medium-Wash Denim `[54]`, ✅ Heavy Canvas `[67]` | — | ✅ Pronta |
| 15 | **Beaded Evening Clutch** | Auditoria Nova | ✅ Glass Seed Beads `[95]`, ✅ Silk Satin `[20]`, ✅ Crystal Rhinestones `[96]` | ⚠️ Turn-Lock & Kiss-Lock Bag Clasp `[NEW-H08]`, ✅ Gold Chains `[37]` | ⚠️ Faltam (1): [NEW-H08] Turn-Lock & Kiss-Lock Bag Clasp |
| 16 | **Fringed Suede Saddle Bag** | Auditoria Nova | ✅ Suede `[79]`, ✅ Tooled Leather `[81]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Antique Brass Buttons `[3]` | ✅ Pronta |
| 17 | **Holographic Mini Bag** | Auditoria Nova | ⚠️ Holographic / Iridescent PVC Vinyl `[NEW-M17]`, ✅ Metallic-Coated Stretch `[43]` | ✅ Chrome Metal Zipper `[11]`, ✅ Silver Curb Chain `[31]`, ✅ Strap Slides and Rings `[15]` | ⚠️ Faltam (1): [NEW-M17] Holographic / Iridescent PVC Vinyl |
| 18 | **Structured Leather Doctor Bag** | Auditoria Nova | ⚠️ Saffiano / Pebbled Textured Leather `[NEW-M18]`, ✅ Smooth Leather `[75]` | ⚠️ Turn-Lock & Kiss-Lock Bag Clasp `[NEW-H08]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (2): [NEW-M18] Saffiano / Pebbled Textured Leather; [NEW-H08] Turn-Lock & Kiss-Lock Bag Clasp |
| 19 | **Bow-Trimmed Mini Shoulder Bag** | Auditoria Nova | ✅ Faux Leather `[78]`, ✅ Silk Satin `[20]` | ✅ Satin Ribbon Ties `[18]`, ✅ Gold-Tone Metal Zipper `[10]` | ✅ Pronta |
| 20 | **Charm-Decorated School Satchel** | Auditoria Nova | ✅ Faux Leather `[78]`, ✅ Smooth Leather `[75]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Phone Strap Lanyard Loop `[46]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 21 | **Leather Satchel Briefcase** | Auditoria Nova | ✅ Smooth Leather `[75]`, ⚠️ Saffiano / Pebbled Textured Leather `[NEW-M18]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (1): [NEW-M18] Saffiano / Pebbled Textured Leather |
| 22 | **Slouchy Hobo Bag** | Auditoria Nova | ✅ Suede `[79]`, ✅ Smooth Leather `[75]` | ✅ Chrome Metal Zipper `[11]`, ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 23 | **Woven Raffia Bucket Bag** | Auditoria Nova | ⚠️ Woven Straw / Raffia `[NEW-M01]`, ✅ Smooth Leather `[75]` | ✅ Drawstring Cord with Metal Aglets `[20]` | ⚠️ Faltam (1): [NEW-M01] Woven Straw / Raffia |
| 24 | **Nylon Baguette Shoulder Bag** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Quick-Dry Polyester `[53]` | ✅ Chrome Metal Zipper `[11]`, ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 25 | **Quilted Chain-Strap Bag** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Gold Chains `[37]`, ⚠️ Turn-Lock & Kiss-Lock Bag Clasp `[NEW-H08]` | ⚠️ Faltam (1): [NEW-H08] Turn-Lock & Kiss-Lock Bag Clasp |
| 26 | **Quilted Puffer Belt Bag** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Quick-Release Buckle `[33]`, ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |
| 27 | **Waterproof Dry Bag** | Auditoria Nova | ✅ Coated Polyethylene `[52]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ✅ Quick-Release Buckle `[33]` | ✅ Pronta |
| 28 | **Bio-Hazard Utility Pouch** | Auditoria Nova | ✅ Coated Polyethylene `[52]`, ✅ Nylon Webbing `[66]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Quick-Release Buckle `[33]`, ✅ Nylon Coil Zipper `[13]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ✅ Pronta |
| 29 | **Canvas Knife Roll Bag** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Smooth Leather `[75]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Copper Rivets and Burrs `[26]` | ✅ Pronta |
| 30 | **Yoga Mat Carrier Tote** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Nylon Webbing `[66]` | ✅ Strap Slides and Rings `[15]`, ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |

### 🧥 Casacos & Jaquetas (Outerwear) (`outerwear` — 82 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Bomber MA-1 Militar Clássico** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 2 | **Bomber Satin Acetinado Y2K** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Chrome Metal Zipper `[11]`, ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |
| 3 | **Bomber Oversized Streetwear** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Heavy Canvas `[67]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ✅ Pronta |
| 4 | **Bomber de Couro Elegante (Leather Bomber)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]`, ✅ Faux Leather `[78]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 5 | **Jaqueta Jeans Trucker Clássica (Classic Trucker)** | Auditoria Nova | ✅ Dark-Wash Denim `[55]`, ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 6 | **Jaqueta Jeans Cropped Y2K (Cropped Trucker)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 7 | **Jaqueta Jeans Oversized Grunge** | Auditoria Nova | ✅ Medium-Wash Denim `[54]`, ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 8 | **Jaqueta Jeans Distressed Punk (Acid Wash)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Silver Curb Chain `[31]`, ⚠️ Steel Safety Pins `[NEW-H17]` | ⚠️ Faltam (1): [NEW-H17] Steel Safety Pins |
| 9 | **Jaqueta Jeans Customizada com Patches (Embellished Denim)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]`, ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Pyramid Studs `[29]`, ✅ Silver Curb Chain `[31]`, ⚠️ Chenille Patches & Enamel Pins `[NEW-H13]` | ⚠️ Faltam (1): [NEW-H13] Chenille Patches & Enamel Pins |
| 10 | **Jaqueta Biker Perfecto Clássica** | Auditoria Nova | ✅ Smooth Leather `[75]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Nickel Press Studs `[8]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 11 | **Jaqueta Biker Minimalista (Minimal Biker)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 12 | **Jaqueta Biker Cropped Envernizada Y2K** | Auditoria Nova | ✅ Patent Leather `[77]`, ✅ Metallic-Coated Stretch `[43]` | ✅ Chrome Metal Zipper `[11]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 13 | **Jaqueta Biker Oversized Dark (Distressed Leather)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ D-Ring and Roller Buckle `[32]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 14 | **Jaqueta Varsity / Letterman Tradicional** | Auditoria Nova | ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Smooth Leather `[75]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Nickel Press Studs `[8]`, ⚠️ Chenille Patches & Enamel Pins `[NEW-H13]` | ⚠️ Faltam (2): [NEW-M02] Molded Wool Felt; [NEW-H13] Chenille Patches & Enamel Pins |
| 15 | **Jaqueta Varsity Monocromática Streetwear** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Cotton Twill `[5]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 16 | **Jaqueta Varsity Oversized Hip-Hop** | Auditoria Nova | ✅ Faux Leather `[78]`, ⚠️ Molded Wool Felt `[NEW-M02]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Nickel Press Studs `[8]`, ⚠️ Chenille Patches & Enamel Pins `[NEW-H13]` | ⚠️ Faltam (2): [NEW-M02] Molded Wool Felt; [NEW-H13] Chenille Patches & Enamel Pins |
| 17 | **Jaqueta Varsity Kawaii Decorada** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Fine-Gauge Rib Knit `[24]`, ✅ Cotton Satin `[14]` | ✅ Nickel Press Studs `[8]`, ⚠️ Chenille Patches & Enamel Pins `[NEW-H13]` | ⚠️ Faltam (1): [NEW-H13] Chenille Patches & Enamel Pins |
| 18 | **Harrington Clássica Mod** | Auditoria Nova | ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Tartan Wool `[65]` | ✅ Chrome Metal Zipper `[11]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 19 | **Harrington Boxy Minimalista Streetwear** | Auditoria Nova | ✅ Cotton Twill `[5]`, ✅ Tropical Wool (Super 120s) `[PUB-M6]` | ✅ Chrome Metal Zipper `[11]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 20 | **Harrington Color-block Retrô Sportswear** | Auditoria Nova | ⚠️ Crinkle / Tactel Nylon `[NEW-M20]`, ✅ Athletic Mesh `[72]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]` | ⚠️ Faltam (2): [NEW-M20] Crinkle / Tactel Nylon; [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 21 | **Field Jacket Militar M-65 Clássica** | Auditoria Nova | ✅ Cotton Twill `[5]`, ✅ Heavy Canvas `[67]` | ✅ Nickel Press Studs `[8]`, ✅ Hook-and-Loop Fastener Tape `[21]`, ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 22 | **Field Jacket Gorpcore Técnica** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ✅ Black Technical Ripstop 3L `[PUB-M4]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (3): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-H09] Aquaguard Waterproof Sealed Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 23 | **Field Jacket Techwear Angular** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ✅ Black Technical Ripstop 3L `[PUB-M4]` | ⚠️ Magnetic Fidlock Snap Buckle `[NEW-H10]`, ✅ Concealed Invisible Zipper `[12]`, ✅ Quick-Release Buckle `[33]` | ⚠️ Faltam (2): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-H10] Magnetic Fidlock Snap Buckle |
| 24 | **Field Jacket Soft Workwear Heritage** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Cotton Twill `[5]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ Natural Wooden Buttons `[5]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 25 | **Chore Jacket Workwear Clássica (French Workwear)** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Dark-Wash Denim `[55]`, ✅ Cotton Twill `[5]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 26 | **Chore Jacket Japanese Workwear (Sashiko)** | Auditoria Nova | ⚠️ Sashiko Quilted Indigo Cotton `[NEW-M25]`, ✅ Indigo Shibori Cotton `[18]` | ✅ Natural Wooden Buttons `[5]` | ⚠️ Faltam (1): [NEW-M25] Sashiko Quilted Indigo Cotton |
| 27 | **Chore Jacket Gorpcore Híbrida** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Cotton Twill `[5]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ✅ Hook-and-Loop Fastener Tape `[21]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (1): [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 28 | **Chore Jacket Minimalista Contemporânea** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ✅ Wool-Blend Crepe `[44]`, ✅ Washed Linen `[13]` | ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]` | ⚠️ Faltam (1): [NEW-H15] Hidden Magnetic Snap Closures |
| 29 | **Parka Military Fishtail (M-51 Mod)** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Cotton Twill `[5]` | ✅ Nickel Press Studs `[8]`, ✅ Chrome Metal Zipper `[11]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 30 | **Parka de Expedição Polar (Expedition Parka)** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ⚠️ Faux Fur / Plush `[NEW-M03]`, ✅ Padded Quilted Nylon `[73]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ✅ Quick-Release Buckle `[33]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (3): [NEW-M03] Faux Fur / Plush; [NEW-H09] Aquaguard Waterproof Sealed Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 31 | **Parka Minimalista Urbana (Quiet Luxury)** | Auditoria Nova | ⚠️ Peach-Skin Matte Microfiber `[NEW-M26]` | ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (2): [NEW-M26] Peach-Skin Matte Microfiber; [NEW-H15] Hidden Magnetic Snap Closures |
| 32 | **Parka Fashion Oversized Experimental** | Auditoria Nova | ⚠️ Holographic / Iridescent PVC Vinyl `[NEW-M17]`, ✅ Iridescent Organza `[6]`, ✅ Waterproof Ripstop Nylon `[60]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ⚠️ Faltam (2): [NEW-M17] Holographic / Iridescent PVC Vinyl; [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 33 | **Corta-Vento Retrô Colorblock 80s/90s** | Auditoria Nova | ⚠️ Crinkle / Tactel Nylon `[NEW-M20]`, ✅ Athletic Mesh `[72]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (3): [NEW-M20] Crinkle / Tactel Nylon; [NEW-H11] Heavy-Duty Plastic Tractor Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 34 | **Shell Técnica Gorpcore 3L (Hardshell)** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ✅ Black Technical Ripstop 3L `[PUB-M4]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (3): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-H09] Aquaguard Waterproof Sealed Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 35 | **Shell Techwear Assimétrica (Ninja Shell)** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ✅ Black Technical Ripstop 3L `[PUB-M4]` | ⚠️ Magnetic Fidlock Snap Buckle `[NEW-H10]`, ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (3): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-H10] Magnetic Fidlock Snap Buckle; [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 36 | **Shell Técnica Minimalista Athleisure** | Auditoria Nova | ✅ Nylon-Elastane Stretch `[19]`, ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]` | ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (1): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex) |
| 37 | **Puffer Curta Y2K (Short Puffer)** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Shiny Spandex `[51]` | ✅ Chrome Metal Zipper `[11]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 38 | **Puffer Oversized Streetwear (Edredom)** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Coated Polyethylene `[52]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 39 | **Puffer Metalizada Futurista (Metallic Puffer)** | Auditoria Nova | ✅ Metallic Foil-Coated Fabric `[42]`, ⚠️ Holographic / Iridescent PVC Vinyl `[NEW-M17]`, ✅ Padded Quilted Nylon `[73]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]` | ⚠️ Faltam (1): [NEW-M17] Holographic / Iridescent PVC Vinyl |
| 40 | **Puffer Técnica de Expedição** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Waterproof Ripstop Nylon `[60]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (2): [NEW-H09] Aquaguard Waterproof Sealed Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 41 | **Puffer Minimalista Escandinava** | Auditoria Nova | ⚠️ Peach-Skin Matte Microfiber `[NEW-M26]`, ✅ Padded Quilted Nylon `[73]` | ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (2): [NEW-M26] Peach-Skin Matte Microfiber; [NEW-H15] Hidden Magnetic Snap Closures |
| 42 | **Jaqueta Matelassada Diamond Quilt Country** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Wide-Wale Corduroy `[PUB-M5]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 43 | **Sobretudo Matelassado Oversized (Quilted Coat)** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Washed Linen `[13]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]` | ⚠️ Faltam (1): [NEW-H15] Hidden Magnetic Snap Closures |
| 44 | **Jaqueta Matelassada Cetim Y2K Boudoir** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 45 | **Jaqueta Matelassada Patchwork Boho** | Auditoria Nova | ✅ Quilted Patchwork `[16]`, ✅ Patchwork Cotton `[45]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 46 | **Fleece Técnico Gorpcore (Polartec)** | Auditoria Nova | ✅ Grid Fleece `[27]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Nylon Coil Zipper `[13]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 47 | **Sherpa Creme Cottagecore (Sherpa Jacket)** | Auditoria Nova | ⚠️ Sherpa Curly Fleece `[NEW-M21]` | ✅ Natural Wooden Buttons `[5]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M21] Sherpa Curly Fleece |
| 48 | **Fleece Colorido Estampado Y2K** | Auditoria Nova | ✅ Grid Fleece `[27]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]` | ⚠️ Faltam (1): [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 49 | **Sherpa com Painéis de Sarja Workwear** | Auditoria Nova | ⚠️ Sherpa Curly Fleece `[NEW-M21]`, ✅ Cotton Twill `[5]`, ✅ Heavy Canvas `[67]` | ✅ Nickel Press Studs `[8]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M21] Sherpa Curly Fleece; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 50 | **Blazer de Alfaiataria Estruturado (Tailored Blazer)** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Wool-Blend Crepe `[44]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M22] Water-Resistant Cotton Gabardine; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 51 | **Blazer Oversized Andrógino** | Auditoria Nova | ✅ Donegal Tweed `[PUB-M2]`, ✅ Wool-Blend Suiting `[47]`, ✅ Wool Houndstooth `[62]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 52 | **Blazer Cropped Contemporâneo** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Washed Linen `[13]`, ✅ Wool-Blend Crepe `[44]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 53 | **Blazer Double-Breasted de Poder** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Cotton Velvet `[61]` | ✅ Antique Brass Buttons `[3]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 54 | **Blazer Soft Desestruturado (Soft Blazer)** | Auditoria Nova | ✅ Washed Linen `[13]`, ✅ Cotton Twill `[5]` | ✅ Cloth-Covered Knot Buttons `[4]`, ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 55 | **Trench Coat Clássico Bege (Gabardine Tradicional)** | Auditoria Nova | ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ⚠️ Waxed Cotton / Oilskin `[NEW-M23]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (3): [NEW-M22] Water-Resistant Cotton Gabardine; [NEW-M23] Waxed Cotton / Oilskin; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 56 | **Trench Coat Oversized Fluido (Dramático)** | Auditoria Nova | ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Wool-Blend Crepe `[44]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 57 | **Trench Coat de Couro Dark (Leather Trench)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]` | ✅ Black Jet Buttons `[6]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 58 | **Trench Coat Cropped Urbano** | Auditoria Nova | ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Washed Linen `[13]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (2): [NEW-M22] Water-Resistant Cotton Gabardine; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 59 | **Tech Trench Futurista Impermeável** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ⚠️ Peach-Skin Matte Microfiber `[NEW-M26]` | ⚠️ Magnetic Fidlock Snap Buckle `[NEW-H10]`, ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]` | ⚠️ Faltam (4): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-M26] Peach-Skin Matte Microfiber; [NEW-H10] Magnetic Fidlock Snap Buckle; [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 60 | **Sobretudo de Alfaiataria Clássico (Tailored Overcoat)** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]`, ✅ Camel Wool Flannel `[48]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 61 | **Sobretudo de Lã Oversized (Wool Coat)** | Auditoria Nova | ✅ Donegal Tweed `[PUB-M2]`, ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ Natural Wooden Buttons `[5]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 62 | **Wrap Coat Elegante (Casaco Robe Wrap)** | Auditoria Nova | ✅ Camel Wool Flannel `[48]`, ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]` | ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-M24] Heavy Melton / Duffle Wool |
| 63 | **Sobretudo Double-Breasted Militar (Peacoat)** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]` | ✅ Antique Brass Buttons `[3]`, ✅ Black Jet Buttons `[6]` | ⚠️ Faltam (1): [NEW-M24] Heavy Melton / Duffle Wool |
| 64 | **Cocoon Coat Esculpido Avant-Garde** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]`, ✅ Wool-Blend Crepe `[44]` | ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H15] Hidden Magnetic Snap Closures |
| 65 | **Duffle Coat Tradicional Britânico** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]`, ✅ Smooth Leather `[75]` | ⚠️ Duffle Coat Toggles & Leather Loops `[NEW-H12]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H12] Duffle Coat Toggles & Leather Loops |
| 66 | **Duffle Coat Minimalista Contemporâneo** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]` | ⚠️ Duffle Coat Toggles & Leather Loops `[NEW-H12]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H12] Duffle Coat Toggles & Leather Loops |
| 67 | **Duffle Coat Kawaii Curto e Amplo** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]`, ✅ Brushed Mohair-Blend Knit `[2]` | ⚠️ Duffle Coat Toggles & Leather Loops `[NEW-H12]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H12] Duffle Coat Toggles & Leather Loops |
| 68 | **Duffle Coat Oversized Dark Academia** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]`, ✅ Donegal Tweed `[PUB-M2]` | ⚠️ Duffle Coat Toggles & Leather Loops `[NEW-H12]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H12] Duffle Coat Toggles & Leather Loops |
| 69 | **Sheer Organza Overcoat** | Auditoria Nova | ✅ Iridescent Organza `[6]`, ✅ Chiffon `[46]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 70 | **Faux Fur Chubby Coat** | Auditoria Nova | ⚠️ Faux Fur / Plush `[NEW-M03]` | ✅ Hook-and-Eye Closures `[14]` | ⚠️ Faltam (1): [NEW-M03] Faux Fur / Plush |
| 71 | **Pastel Quilted Cropped Coat** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Cotton Satin `[14]` | ✅ Pearl-Effect Buttons `[1]`, ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 72 | **Holographic Windbreaker** | Auditoria Nova | ⚠️ Holographic / Iridescent PVC Vinyl `[NEW-M17]`, ✅ Coated Polyethylene `[52]` | ✅ Chrome Metal Zipper `[11]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (2): [NEW-M17] Holographic / Iridescent PVC Vinyl; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 73 | **Knitted Poncho Cape** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 74 | **Retro Insulated Ski Jacket** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Waterproof Ripstop Nylon `[60]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ✅ Nickel Press Studs `[8]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (2): [NEW-H11] Heavy-Duty Plastic Tractor Zipper; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 75 | **Yellow Oilskin Slicker** | Auditoria Nova | ⚠️ Waxed Cotton / Oilskin `[NEW-M23]`, ✅ Coated Polyethylene `[52]` | ✅ Nickel Press Studs `[8]`, ✅ Nylon Coil Zipper `[13]` | ⚠️ Faltam (1): [NEW-M23] Waxed Cotton / Oilskin |
| 76 | **Cropped Wool Peacoat Jacket** | Auditoria Nova | ⚠️ Heavy Melton / Duffle Wool `[NEW-M24]` | ✅ Antique Brass Buttons `[3]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M24] Heavy Melton / Duffle Wool; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 77 | **Long Black Leather Duster** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Nickel Press Studs `[8]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 78 | **Quilted Gilet Vest** | Auditoria Nova | ✅ Padded Quilted Nylon `[73]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Nickel Press Studs `[8]`, ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |
| 79 | **Shearling Aviator Jacket** | Auditoria Nova | ✅ Shearling `[74]`, ✅ Smooth Leather `[75]` | ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 80 | **Suede Fringe Jacket** | Auditoria Nova | ✅ Suede `[79]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 81 | **Bouclé Tweed Jacket** | Auditoria Nova | ⚠️ Bouclé Textured Tweed `[NEW-M27]`, ✅ Donegal Tweed `[PUB-M2]` | ✅ Pearl-Effect Buttons `[1]`, ✅ Antique Brass Buttons `[3]` | ⚠️ Faltam (1): [NEW-M27] Bouclé Textured Tweed |
| 82 | **Waxed Cotton Barn Jacket** | Auditoria Nova | ⚠️ Waxed Cotton / Oilskin `[NEW-M23]`, ✅ Wide-Wale Corduroy `[PUB-M5]` | ✅ Nickel Press Studs `[8]`, ✅ Antique Brass Buttons `[3]` | ⚠️ Faltam (1): [NEW-M23] Waxed Cotton / Oilskin |

### 👔 Camisas & Camadas Médias (Midlayer) (`midlayer` — 52 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Camisa de Flanela Xadrez Pesada** | Auditoria Nova | ⚠️ Brushed Plaid Cotton Flannel `[NEW-M28]` | ✅ Pearl Snaps `[7]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M28] Brushed Plaid Cotton Flannel; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 2 | **Camisa Social de Alfaiataria (Dress Shirt)** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Silk Satin `[20]` | ✅ Mother-of-Pearl Buttons `[2]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 3 | **Moletom Canguru Boxy (Heavyweight Hoodie)** | Auditoria Nova | ⚠️ Heavyweight French Terry Fleece `[NEW-M29]`, ✅ Cotton Jersey `[29]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ✅ Metal Eyelets and Laces `[22]` | ⚠️ Faltam (1): [NEW-M29] Heavyweight French Terry Fleece |
| 4 | **Cardigã de Tricô Trançado (Cable Knit)** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]`, ✅ Brushed Mohair-Blend Knit `[2]` | ✅ Natural Wooden Buttons `[5]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 5 | **Camisa Poeta Romântica com Babados** | Auditoria Nova | ✅ Chiffon `[46]`, ✅ Cotton Voile `[3]` | ✅ Cloth-Covered Knot Buttons `[4]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 6 | **Camisa Social Office Siren (Slim Fitted)** | Auditoria Nova | ✅ Cotton Poplin `[4]` | ✅ Mother-of-Pearl Buttons `[2]`, ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 7 | **Camisa Social Dark Academia (Oxford Button-Down)** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Cotton Twill `[5]` | ✅ Pearl-Effect Buttons `[1]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 8 | **Camisa Social Minimalista (Carcela Oculta)** | Auditoria Nova | ✅ Cotton Poplin `[4]` | ⚠️ Hidden Magnetic Snap Closures `[NEW-H15]`, ✅ Mother-of-Pearl Buttons `[2]` | ⚠️ Faltam (1): [NEW-H15] Hidden Magnetic Snap Closures |
| 9 | **Camisa Social Punk Desconstruída (Alfinetes & Rasgos)** | Auditoria Nova | ✅ Cotton Poplin `[4]` | ⚠️ Steel Safety Pins `[NEW-H17]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-H17] Steel Safety Pins |
| 10 | **Camisa de Flanela Grunge (Buffalo Check)** | Auditoria Nova | ⚠️ Brushed Plaid Cotton Flannel `[NEW-M28]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M28] Brushed Plaid Cotton Flannel; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 11 | **Camisa de Flanela Workwear Reforçada** | Auditoria Nova | ⚠️ Brushed Plaid Cotton Flannel `[NEW-M28]`, ✅ Heavy Canvas `[67]` | ✅ Nickel Press Studs `[8]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M28] Brushed Plaid Cotton Flannel; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 12 | **Camisa de Flanela Técnica Gorpcore** | Auditoria Nova | ⚠️ Brushed Plaid Cotton Flannel `[NEW-M28]`, ✅ Quick-Dry Polyester `[53]` | ✅ Nickel Press Studs `[8]`, ✅ Nylon Coil Zipper `[13]` | ⚠️ Faltam (1): [NEW-M28] Brushed Plaid Cotton Flannel |
| 13 | **Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave)** | Auditoria Nova | ⚠️ Brushed Plaid Cotton Flannel `[NEW-M28]`, ✅ Cotton Gingham `[31]`, ⚠️ Peach-Skin Matte Microfiber `[NEW-M26]` | ✅ Natural Wooden Buttons `[5]` | ⚠️ Faltam (2): [NEW-M28] Brushed Plaid Cotton Flannel; [NEW-M26] Peach-Skin Matte Microfiber |
| 14 | **Camisa de Futebol Retrô Blokecore (Classic Jersey)** | Auditoria Nova | ✅ Athletic Mesh `[72]`, ✅ Quick-Dry Polyester `[53]` | — | ✅ Pronta |
| 15 | **Camisa de Futebol Retrô Y2K (Jacquard Geométrico)** | Auditoria Nova | ✅ Quick-Dry Polyester `[53]`, ✅ Athletic Mesh `[72]` | — | ✅ Pronta |
| 16 | **Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)** | Auditoria Nova | ⚠️ Polyester Sport Tricot `[NEW-M30]`, ✅ Stretch Velour `[17]` | ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]`, ✅ Chrome Metal Zipper `[11]` | ⚠️ Faltam (2): [NEW-M30] Polyester Sport Tricot; [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 17 | **Track Jacket Color-Block Streetwear Y2K** | Auditoria Nova | ⚠️ Crinkle / Tactel Nylon `[NEW-M20]`, ✅ Athletic Mesh `[72]` | ✅ Chrome Metal Zipper `[11]`, ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]` | ⚠️ Faltam (2): [NEW-M20] Crinkle / Tactel Nylon; [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 18 | **Cardigã Transpassado Balletcore (Ballet Wrap Cardigan)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 19 | **Cardigã Transpassado Dark Academia (Lã Merino)** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Cloth-Covered Knot Buttons `[4]` | ✅ Pronta |
| 20 | **Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse)** | Auditoria Nova | ✅ Cotton Voile `[3]`, ✅ Washed Linen `[13]`, ✅ Georgette `[9]` | ⚠️ Cotton Tassels & Braided Cords `[NEW-H23]`, ✅ Wooden Beads and Cord Knots `[27]` | ⚠️ Faltam (1): [NEW-H23] Cotton Tassels & Braided Cords |
| 21 | **Bata Boêmia Gótica (Chiffon Preto & Renda)** | Auditoria Nova | ✅ Chiffon `[46]`, ✅ Stretch Floral Lace `[34]` | ⚠️ Cotton Tassels & Braided Cords `[NEW-H23]`, ✅ Silver Curb Chain `[31]` | ⚠️ Faltam (1): [NEW-H23] Cotton Tassels & Braided Cords |
| 22 | **Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]` | — | ✅ Pronta |
| 23 | **Suéter Trançado Oversized Dark Academia (Cable-Knit Preppy)** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]` | — | ✅ Pronta |
| 24 | **Mesh Long-Sleeve Layering Top** | MD Original | ✅ Black Stretch Power-Mesh `[1]`, ✅ Nylon-Elastane Stretch `[19]`, ✅ Seamless Stretch Knit `[37]` | — | ✅ Pronta |
| 25 | **Fluffy Mohair Cardigan** | MD Original | ✅ Brushed Mohair-Blend Knit `[2]`, ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]` | ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 26 | **Puff-Sleeve Ribbon Blouse** | MD Original | ✅ Cotton Voile `[3]`, ✅ Cotton-Silk Blend `[33]`, ✅ Georgette `[9]` | ✅ Satin Ribbon Ties `[18]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 27 | **Peter Pan Collar Blouse** | MD Original | ✅ Cotton Poplin `[4]`, ✅ Cotton Satin `[14]`, ✅ Cotton Voile `[3]` | ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 28 | **Sailor Collar Seifuku Blouse** | MD Original | ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Satin Ribbon Ties `[18]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 29 | **Sheer Organza Blouse** | MD Original | ✅ Iridescent Organza `[6]`, ✅ Georgette `[9]`, ✅ Cotton Voile `[3]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 30 | **Brocade Waistcoat** | MD Original | ✅ Jacquard Brocade `[7]`, ✅ Silk Satin `[20]` | ✅ Antique Brass Buttons `[3]` | ✅ Pronta |
| 31 | **Printed Camp Collar Shirt** | MD Original | ✅ Printed Rayon `[8]`, ✅ Washed Linen `[13]`, ✅ Cotton Poplin `[4]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 32 | **Technical Lab Coat** | MD Original | ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 33 | **Frilled Bolero Shrug** | MD Original | ✅ Georgette `[9]`, ✅ Chiffon `[46]`, ✅ Cotton-Silk Blend `[33]` | — | ✅ Pronta |
| 34 | **Intarsia Color-Block Knit Sweater** | MD Original | ✅ Merino Intarsia Knit `[10]`, ✅ Fine Merino Knit `[28]`, ✅ Wool-Blend Cable Knit `[15]` | — | ✅ Pronta |
| 35 | **Crochet Granny Cardigan** | MD Original | ✅ Cotton Crochet Granny Squares `[11]`, ✅ Fine Merino Knit `[28]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 36 | **Oversized Linen Button-Up Shirt** | MD Original | ✅ Washed Linen `[13]`, ✅ Cotton Poplin `[4]`, ✅ Cotton Voile `[3]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 37 | **Frilled Jabot Blouse** | MD Original | ✅ Cotton Satin `[14]`, ✅ Cotton Voile `[3]`, ✅ Silk Satin `[20]` | ✅ Pearl-Effect Buttons `[1]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 38 | **Knit Sweater Vest** | MD Original | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 39 | **Patchwork Quilted Overshirt** | MD Original | ✅ Quilted Patchwork `[16]`, ✅ Cotton Twill `[5]`, ✅ Indigo Chambray `[23]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 40 | **Velour Zip Tracksuit Top** | MD Original | ✅ Stretch Velour `[17]`, ✅ Cotton Jersey `[29]` | ✅ Gold-Tone Metal Zipper `[10]` | ✅ Pronta |
| 41 | **Haori Open-Front Kimono Jacket** | MD Original | ✅ Indigo Shibori Cotton `[18]`, ✅ Washed Linen `[13]`, ✅ Matte Silk-Blend `[25]` | — | ✅ Pronta |
| 42 | **Long-Sleeve Rash Guard** | MD Original | ✅ Nylon-Elastane Stretch `[19]`, ✅ Ribbed Swim Fabric `[35]` | — | ✅ Pronta |
| 43 | **Shoulder-Pad Power Blouse** | MD Original | ✅ Silk Satin `[20]`, ✅ Silk Charmeuse `[21]`, ✅ Silk Crepe `[22]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 44 | **Western Pearl-Snap Shirt** | MD Original | ✅ Indigo Chambray `[23]`, ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Pearl Snaps `[7]` | ✅ Pronta |
| 45 | **Cropped Pearl-Button Cardigan** | MD Original | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]`, ✅ Brushed Mohair-Blend Knit `[2]` | ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 46 | **Draped Silk Cowl Blouse** | MD Original | ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]`, ✅ Silk Crepe `[22]` | — | ✅ Pronta |
| 47 | **Modern Hanbok Jeogori Top** | MD Original | ✅ Matte Silk-Blend `[25]`, ✅ Silk Charmeuse `[21]`, ✅ Cotton-Silk Blend `[33]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 48 | **Varsity Cardigan with Letter Patch** | MD Original | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]` | ✅ Antique Brass Buttons `[3]` | ✅ Pronta |
| 49 | **Classic Piqué Polo** | MD Original | ✅ Cotton Piqué `[26]`, ✅ Cotton Jersey `[29]`, ✅ Fine Merino Knit `[28]` | ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 50 | **Thermal Quarter-Zip Fleece** | MD Original | ✅ Grid Fleece `[27]`, ✅ Cotton Jersey `[29]` | ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |
| 51 | **Tonal Monochrome Knit Polo** | MD Original | ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]`, ✅ Cotton Piqué `[26]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 52 | **Double-Breasted Chef Jacket** | MD Original | ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Cloth-Covered Knot Buttons `[4]` | ✅ Pronta |

### 👕 Camada de Base & Torso (Base Layer) (`baseLayer` — 58 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Baby Tee Canelada Y2K** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 2 | **Corset Estruturado / Espartilho Desossado** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Jacquard Brocade `[7]`, ✅ Smooth Leather `[75]` | ⚠️ Corset Steel Busk & Spiral Boning `[NEW-H16]`, ✅ Metal Eyelets and Laces `[22]`, ✅ Satin Ribbon Ties `[18]` | ⚠️ Faltam (1): [NEW-H16] Corset Steel Busk & Spiral Boning |
| 3 | **Regata Canelada Clássica (Ribbed Tank Top)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 4 | **Blusa de Gola Alta Ajustada (Turtleneck)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]`, ✅ Seamless Stretch Knit `[37]` | — | ✅ Pronta |
| 5 | **Top de Rede / Manga Longa Fishnet** | Auditoria Nova | ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]`, ✅ Black Stretch Power-Mesh `[1]` | — | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 6 | **Baby Tee Pop Y2K (Borboleta & Strass)** | Auditoria Nova | ✅ Cotton Jersey `[29]`, ✅ Rhinestone-Covered Stretch Fabric `[38]` | ✅ Rhinestone Cup Chain `[47]` | ✅ Pronta |
| 7 | **Baby Tee Grunge Desgastada (Garment-Dyed)** | Auditoria Nova | ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 8 | **Baby Tee Kawaii J-Fashion** | Auditoria Nova | ✅ Cotton Jersey `[29]` | ✅ Satin Ribbon Ties `[18]`, ✅ Pearl-Effect Buttons `[1]` | ✅ Pronta |
| 9 | **Baby Tee Minimalista Lisa** | Auditoria Nova | ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 10 | **Corset Gothic Victorian (Overbust Brocado)** | Auditoria Nova | ✅ Jacquard Brocade `[7]`, ✅ Cotton Velvet `[61]`, ✅ Stretch Floral Lace `[34]` | ⚠️ Corset Steel Busk & Spiral Boning `[NEW-H16]`, ✅ Metal Eyelets and Laces `[22]` | ⚠️ Faltam (1): [NEW-H16] Corset Steel Busk & Spiral Boning |
| 11 | **Corset Punk com Tachas e Ilhoses** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]` | ✅ Pyramid Studs `[29]`, ✅ Metal Eyelets and Laces `[22]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 12 | **Corset Romântico Rococó (Cetim & Laços)** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Jacquard Brocade `[7]`, ✅ Layered Tulle `[39]` | ✅ Satin Ribbon Ties `[18]`, ✅ Hook-and-Eye Closures `[14]`, ⚠️ Corset Steel Busk & Spiral Boning `[NEW-H16]` | ⚠️ Faltam (1): [NEW-H16] Corset Steel Busk & Spiral Boning |
| 13 | **Corset Y2K Metálico (Waist Cincher Futurista)** | Auditoria Nova | ✅ Metallic-Coated Stretch `[43]`, ✅ Patent Leather `[77]`, ✅ Silk Satin `[20]` | ✅ Chrome Metal Zipper `[11]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 14 | **Corset Tático Techwear (Painéis Geométricos)** | Auditoria Nova | ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Quick-Release Buckle `[33]`, ✅ D-Ring and Roller Buckle `[32]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (1): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar |
| 15 | **Corset Dark Academia (Brocado Sobre Camisa)** | Auditoria Nova | ✅ Jacquard Brocade `[7]`, ✅ Wide-Wale Corduroy `[PUB-M5]`, ✅ Wool-Blend Suiting `[47]` | ✅ Natural Wooden Buttons `[5]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 16 | **Regata Canelada Y2K Colorida (Cropped Ringer)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 17 | **Regata Canelada Minimalista (Essential Tank)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 18 | **Regata Gorpcore Racerback Técnica** | Auditoria Nova | ✅ Quick-Dry Polyester `[53]`, ✅ Nylon-Elastane Stretch `[19]` | — | ✅ Pronta |
| 19 | **Regata Canelada Office Siren (Decote Quadrado)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 20 | **Regata Canelada Soft Girl (Alças Delicadas)** | Auditoria Nova | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Stretch Floral Lace `[34]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 21 | **Blusa Vitoriana Clássica (Victorian Revival)** | Auditoria Nova | ✅ Cotton Voile `[3]`, ✅ Cotton Poplin `[4]`, ✅ Chiffon `[46]` | ✅ Mother-of-Pearl Buttons `[2]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 22 | **Blusa Vitoriana Gótica (Renda Preta)** | Auditoria Nova | ✅ Stretch Floral Lace `[34]`, ✅ Iridescent Organza `[6]`, ✅ Cotton Velvet `[61]` | ✅ Black Jet Buttons `[6]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 23 | **Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)** | Auditoria Nova | ✅ Cotton Poplin `[4]`, ✅ Washed Linen `[13]` | ✅ Antique Brass Buttons `[3]`, ✅ Copper Rivets and Burrs `[26]`, ✅ Gold Chains `[37]` | ✅ Pronta |
| 24 | **Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço)** | Auditoria Nova | ✅ Chiffon `[46]`, ✅ Cotton Poplin `[4]`, ✅ Stretch Floral Lace `[34]` | ✅ Satin Ribbon Ties `[18]`, ✅ Mother-of-Pearl Buttons `[2]` | ✅ Pronta |
| 25 | **Gola Alta Slim Fit Office (Mock Neck / Turtleneck)** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]`, ✅ Nylon-Elastane Stretch `[19]` | — | ✅ Pronta |
| 26 | **Gola Alta Dark Academia (Tricô Terroso)** | Auditoria Nova | ✅ Fine Merino Knit `[28]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 27 | **Gola Alta Mesh Transparente Goth (Second Skin)** | Auditoria Nova | ✅ Black Stretch Power-Mesh `[1]`, ✅ Stretch Floral Lace `[34]` | — | ✅ Pronta |
| 28 | **Camiseta de Banda Vintage Grunge (Band Tee)** | Auditoria Nova | ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 29 | **Camiseta de Banda Oversized Streetwear (Heavyweight)** | Auditoria Nova | ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 30 | **Baby Band Tee Y2K Cropped (Logotipo com Strass)** | Auditoria Nova | ✅ Cotton Jersey `[29]`, ✅ Rhinestone-Covered Stretch Fabric `[38]` | ✅ Rhinestone Cup Chain `[47]` | ✅ Pronta |
| 31 | **Top Assimétrico Techwear (Alça Única Diagonal)** | Auditoria Nova | ✅ Nylon-Elastane Stretch `[19]`, ✅ Faux Leather `[78]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Quick-Release Buckle `[33]` | ✅ Pronta |
| 32 | **Top Assimétrico Avant-Garde Escultural** | Auditoria Nova | ✅ Wool-Blend Crepe `[44]`, ✅ Matte Silk-Blend `[25]` | — | ✅ Pronta |
| 33 | **Top Assimétrico Clubwear Y2K (Cutouts & Lurex)** | Auditoria Nova | ✅ Silver Lamé Stretch `[36]`, ✅ Metallic-Coated Stretch `[43]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 34 | **Body de Manga Longa Minimalista** | Auditoria Nova | ⚠️ Opaque Matte Polyamide (80D) `[NEW-M35]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M35] Opaque Matte Polyamide (80D) |
| 35 | **Body Balletcore de Manga Longa** | Auditoria Nova | ✅ Nylon-Elastane Stretch `[19]`, ✅ Seamless Stretch Knit `[37]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 36 | **Body Mesh / Arrastão Goth (Transparente)** | Auditoria Nova | ✅ Black Stretch Power-Mesh `[1]`, ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]`, ✅ Stretch Floral Lace `[34]` | ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 37 | **Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)** | Auditoria Nova | ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]` | — | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 38 | **Rede Técnica Geométrica Techwear (Spacer Mesh)** | Auditoria Nova | ⚠️ 3D Technical Spacer Mesh `[NEW-M32]`, ✅ Athletic Mesh `[72]` | — | ⚠️ Faltam (1): [NEW-M32] 3D Technical Spacer Mesh |
| 39 | **Crochet Halter Top** | MD Original | ✅ Open-Weave Cotton Crochet `[12]`, ✅ Cotton-Silk Blend `[33]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 40 | **Waffle Henley Long-Sleeve** | MD Original | ✅ Cotton Waffle Knit `[30]`, ✅ Cotton Jersey `[29]` | ✅ Natural Wooden Buttons `[5]` | ✅ Pronta |
| 41 | **Boxy Slogan Graphic Tee** | MD Original | ✅ Cotton Jersey `[29]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 42 | **Breton Stripe Top** | MD Original | ✅ Cotton Jersey `[29]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 43 | **Gingham Tie-Front Crop Top** | MD Original | ✅ Cotton Gingham `[31]`, ✅ Cotton Poplin `[4]`, ✅ Cotton Voile `[3]` | — | ✅ Pronta |
| 44 | **Iridescent Scale Crop Top** | MD Original | ✅ Iridescent Scale Sequin Fabric `[32]`, ✅ Silver Lamé Stretch `[36]`, ✅ Seamless Stretch Knit `[37]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 45 | **Pastel Ruffle Camisole** | MD Original | ✅ Cotton-Silk Blend `[33]`, ✅ Georgette `[9]`, ✅ Silk Satin `[20]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 46 | **Distressed Lace Camisole** | MD Original | ✅ Stretch Floral Lace `[34]`, ✅ Black Stretch Power-Mesh `[1]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 47 | **Triangle Bikini Top** | MD Original | ✅ Ribbed Swim Fabric `[35]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 48 | **Rainbow Stripe Crop Tee** | MD Original | ✅ Cotton Jersey `[29]`, ✅ Fine-Gauge Rib Knit `[24]` | — | ✅ Pronta |
| 49 | **Sailor Seifuku Camisole** | MD Original | ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Satin Ribbon Ties `[18]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 50 | **Satin Halter Top** | MD Original | ✅ Silk Satin `[20]`, ✅ Silk Charmeuse `[21]` | ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 51 | **Seashell Bra Top** | MD Original | ✅ Natural Scallop Shell `[99]`, ✅ Braided Hemp Cord `[101]` | ✅ Wooden Beads and Cord Knots `[27]` | ✅ Pronta |
| 52 | **Silver Lamé Bodysuit** | MD Original | ✅ Silver Lamé Stretch `[36]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 53 | **Lace-Trim Silk Camisole** | MD Original | ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]`, ✅ Stretch Floral Lace `[34]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 54 | **Tonal Silk Shell Top** | MD Original | ✅ Silk Crepe `[22]`, ✅ Silk Charmeuse `[21]` | — | ✅ Pronta |
| 55 | **Fine-Gauge Knit Tank** | MD Original | ✅ Fine-Gauge Rib Knit `[24]`, ✅ Fine Merino Knit `[28]` | — | ✅ Pronta |
| 56 | **Retro Tennis Tank** | MD Original | ✅ Cotton Piqué `[26]`, ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 57 | **Seamless Sports Bra Top** | MD Original | ✅ Seamless Stretch Knit `[37]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 58 | **Rhinestone Tube Top** | MD Original | ✅ Rhinestone-Covered Stretch Fabric `[38]`, ✅ Silver Lamé Stretch `[36]` | ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |

### 👖 Calças, Saias & Pernas (Bottoms) (`bottoms` — 84 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Calça Cargo Balão / Parachute Pants** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Cotton Twill `[5]` | ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Nylon Coil Zipper `[13]`, ✅ Quick-Release Buckle `[33]` | ⚠️ Faltam (1): [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 2 | **Calça de Alfaiataria com Pregas Duplas** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Wool-Blend Crepe `[44]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]` | ⚠️ Faltam (2): [NEW-M22] Water-Resistant Cotton Gabardine; [NEW-H14] Matte Horn & Resin Suit Buttons |
| 3 | **Minissaia Plissada Colegial (Pleated Tennis Skirt)** | Auditoria Nova | ✅ Tartan Wool `[65]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]` | ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 4 | **Baggy Jorts (Bermuda Jeans Larga)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]`, ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 5 | **Slip Dress de Cetim com Corte em Viés** | Auditoria Nova | ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]`, ✅ Stretch Floral Lace `[34]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 6 | **Arnês de Coxa e Suspensórios (Thigh Garter Harness)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Nylon Webbing `[66]` | ⚠️ Welded Metal O-Rings & Carabiners `[NEW-H21]`, ✅ D-Ring and Roller Buckle `[32]`, ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Copper Rivets and Burrs `[26]` | ⚠️ Faltam (1): [NEW-H21] Welded Metal O-Rings & Carabiners |
| 7 | **Calça Cargo Utilitária Gorpcore (Joelhos Articulados)** | Auditoria Nova | ✅ Black Technical Ripstop 3L `[PUB-M4]`, ✅ Waterproof Ripstop Nylon `[60]`, ✅ Stretch Cotton Twill `[57]` | ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Nylon Coil Zipper `[13]`, ✅ Hook-and-Loop Fastener Tape `[21]` | ⚠️ Faltam (1): [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 8 | **Calça Parachute Y2K Techwear (Nylon Leve Franzido)** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Quick-Dry Polyester `[53]` | ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ⚠️ Faltam (1): [NEW-H02] Plastic Cord Lock / Tanka Stopper |
| 9 | **Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)** | Auditoria Nova | ✅ Dark-Wash Denim `[55]`, ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 10 | **Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Nickel Press Studs `[8]`, ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 11 | **Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Wool-Blend Crepe `[44]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 12 | **Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ✅ Camel Wool Flannel `[48]`, ✅ Wool Houndstooth `[62]` | ✅ Antique Brass Buttons `[3]`, ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 13 | **Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 14 | **Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 15 | **Calça de Couro Justa Punk/Rock (Zíperes & Painéis)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Chrome Metal Zipper `[11]`, ✅ Nickel Press Studs `[8]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 16 | **Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)** | Auditoria Nova | ⚠️ Coated Black Denim `[NEW-M33]`, ✅ Faux Leather `[78]` | ✅ Quick-Release Buckle `[33]`, ✅ D-Ring and Roller Buckle `[32]`, ⚠️ Heavy-Duty Plastic Tractor Zipper `[NEW-H11]` | ⚠️ Faltam (2): [NEW-M33] Coated Black Denim; [NEW-H11] Heavy-Duty Plastic Tractor Zipper |
| 17 | **Calça de Moletom Jogger Athleisure (French Terry)** | Auditoria Nova | ⚠️ Heavyweight French Terry Fleece `[NEW-M29]`, ✅ Cotton Jersey `[29]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ✅ Metal Eyelets and Laces `[22]` | ⚠️ Faltam (1): [NEW-M29] Heavyweight French Terry Fleece |
| 18 | **Calça de Moletom Baggy Streetwear Y2K (Open-Hem)** | Auditoria Nova | ⚠️ Heavyweight French Terry Fleece `[NEW-M29]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ✅ Metal Eyelets and Laces `[22]` | ⚠️ Faltam (1): [NEW-M29] Heavyweight French Terry Fleece |
| 19 | **Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)** | Auditoria Nova | ✅ Black Technical Ripstop 3L `[PUB-M4]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Nylon Coil Zipper `[13]`, ⚠️ Magnetic Fidlock Snap Buckle `[NEW-H10]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ⚠️ Faltam (1): [NEW-H10] Magnetic Fidlock Snap Buckle |
| 20 | **Calça Saruel Fluida Harem Boho (Artwear)** | Auditoria Nova | ✅ Washed Linen `[13]`, ✅ Cotton Voile `[3]`, ✅ Georgette `[9]` | ✅ Wooden Beads and Cord Knots `[27]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 21 | **Calça Pantalona Palazzo Fluida Elegante** | Auditoria Nova | ✅ Wool-Blend Crepe `[44]`, ✅ Silk Crepe `[22]`, ✅ Washed Linen `[13]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 22 | **Calça Chino de Sarja Clássica (Preppy & Smart Casual)** | Auditoria Nova | ✅ Stretch Cotton Twill `[57]`, ✅ Cotton Twill `[5]` | ⚠️ Matte Horn & Resin Suit Buttons `[NEW-H14]`, ✅ Chrome Metal Zipper `[11]` | ⚠️ Faltam (1): [NEW-H14] Matte Horn & Resin Suit Buttons |
| 23 | **Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Cotton Twill `[5]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Copper Rivets and Burrs `[26]` | ✅ Pronta |
| 24 | **Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)** | Auditoria Nova | ✅ Wool-Blend Suiting `[47]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 25 | **Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 26 | **Jorts Jeans de Alfaiataria Moderna (Raw Denim)** | Auditoria Nova | ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]`, ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 27 | **Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Washed Linen `[13]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 28 | **Bermuda Cargo Gorpcore Utilitária** | Auditoria Nova | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Heavy Canvas `[67]` | ✅ Nickel Press Studs `[8]`, ✅ Hook-and-Loop Fastener Tape `[21]`, ✅ Side-Release Buckle and Tri-Glide `[16]` | ✅ Pronta |
| 29 | **Bermuda Cargo Techwear Balão (Balloon Modular)** | Auditoria Nova | ⚠️ 3L Waterproof Hardshell (Gore-Tex) `[NEW-M19]`, ✅ Waterproof Ripstop Nylon `[60]` | ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ⚠️ Magnetic Fidlock Snap Buckle `[NEW-H10]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (3): [NEW-M19] 3L Waterproof Hardshell (Gore-Tex); [NEW-H09] Aquaguard Waterproof Sealed Zipper; [NEW-H10] Magnetic Fidlock Snap Buckle |
| 30 | **Culotte Fluida Ampla (Saia-Calça Minimalista)** | Auditoria Nova | ✅ Wool-Blend Crepe `[44]`, ✅ Washed Linen `[13]`, ✅ Silk Crepe `[22]` | ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 31 | **Skort Plissada Tenniscore (Saia-Shorts Híbrida)** | Auditoria Nova | ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 32 | **Biker Shorts de Compressão Athleisure (Bermuda Ciclista)** | Auditoria Nova | ✅ Nylon-Elastane Stretch `[19]`, ⚠️ Opaque Matte Polyamide (80D) `[NEW-M35]` | ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M35] Opaque Matte Polyamide (80D) |
| 33 | **Shorts Esportivo Retro Running (Split Shorts)** | Auditoria Nova | ✅ Quick-Dry Polyester `[53]`, ✅ Athletic Mesh `[72]` | ✅ Woven Elastic Band `[19]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 34 | **Chaps de Couro Biker / Western (Perneiras Abertas)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]`, ✅ Faux Leather `[78]` | ✅ D-Ring and Roller Buckle `[32]`, ✅ Heavy-Duty M8 Metal Zipper `[PUB-H1]`, ✅ Copper Rivets and Burrs `[26]` | ✅ Pronta |
| 35 | **Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)** | Auditoria Nova | ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]`, ✅ Nylon Webbing `[66]`, ✅ Faux Leather `[78]` | ⚠️ Welded Metal O-Rings & Carabiners `[NEW-H21]`, ✅ Quick-Release Buckle `[33]`, ✅ Nickel Press Studs `[8]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H21] Welded Metal O-Rings & Carabiners |
| 36 | **Bloomers Românticos Franzidos (Balletcore / Cottagecore)** | Auditoria Nova | ✅ Cotton Voile `[3]`, ✅ Washed Linen `[13]` | ✅ Woven Elastic Band `[19]`, ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 37 | **Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Heavy Canvas `[67]`, ✅ Antique Brass `[93]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Copper Rivets and Burrs `[26]`, ⚠️ Welded Metal O-Rings & Carabiners `[NEW-H21]` | ⚠️ Faltam (1): [NEW-H21] Welded Metal O-Rings & Carabiners |
| 38 | **Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)** | Auditoria Nova | ✅ Tartan Wool `[65]`, ✅ Wool-Blend Suiting `[47]` | ⚠️ Steel Safety Pins `[NEW-H17]`, ✅ Silver Curb Chain `[31]`, ✅ Pin Buckle and Strap Keeper `[25]` | ⚠️ Faltam (1): [NEW-H17] Steel Safety Pins |
| 39 | **Minissaia Plissada Y2K Low-Rise (Box Pleats)** | Auditoria Nova | ✅ Medium-Wash Denim `[54]`, ✅ Cotton Satin `[14]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 40 | **Saia Lápis Office Siren (Midi Alfaiataria)** | Auditoria Nova | ✅ Tropical Wool (Super 120s) `[PUB-M6]`, ⚠️ Water-Resistant Cotton Gabardine `[NEW-M22]`, ✅ Wool-Blend Crepe `[44]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ⚠️ Faltam (1): [NEW-M22] Water-Resistant Cotton Gabardine |
| 41 | **Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]` | ✅ Chrome Metal Zipper `[11]`, ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 42 | **Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)** | Auditoria Nova | ✅ Layered Tulle `[39]`, ✅ Iridescent Organza `[6]`, ✅ Stretch Floral Lace `[34]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 43 | **Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)** | Auditoria Nova | ✅ Layered Tulle `[39]`, ✅ Chiffon `[46]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 44 | **Saia Cargo Utilitária Gorpcore / Techwear** | Auditoria Nova | ✅ Black Technical Ripstop 3L `[PUB-M4]`, ✅ Waterproof Ripstop Nylon `[60]`, ✅ Heavy Canvas `[67]` | ⚠️ Plastic Cord Lock / Tanka Stopper `[NEW-H02]`, ⚠️ Aquaguard Waterproof Sealed Zipper `[NEW-H09]`, ✅ D-Ring and Roller Buckle `[32]` | ⚠️ Faltam (2): [NEW-H02] Plastic Cord Lock / Tanka Stopper; [NEW-H09] Aquaguard Waterproof Sealed Zipper |
| 45 | **Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)** | Auditoria Nova | ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]`, ✅ Silk Crepe `[22]` | ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 46 | **Mini Slip Dress Coquette Y2K (Renda & Lacinhos)** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Silk Charmeuse `[21]`, ✅ Stretch Floral Lace `[34]` | ✅ Satin Ribbon Ties `[18]`, ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 47 | **Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)** | Auditoria Nova | ✅ Floral Print Cotton `[41]`, ✅ Cotton Voile `[3]`, ✅ Washed Linen `[13]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 48 | **Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)** | Auditoria Nova | ✅ Cotton Velvet `[61]`, ✅ Stretch Floral Lace `[34]`, ⚠️ Silk Taffeta `[NEW-M31]` | ✅ Cloth-Covered Knot Buttons `[4]`, ✅ Hook-and-Eye Closures `[14]` | ⚠️ Faltam (1): [NEW-M31] Silk Taffeta |
| 49 | **Vestido Justo Bodycon Minimalista (Gola Alta Midi)** | Auditoria Nova | ⚠️ Opaque Matte Polyamide (80D) `[NEW-M35]`, ✅ Seamless Stretch Knit `[37]` | — | ⚠️ Faltam (1): [NEW-M35] Opaque Matte Polyamide (80D) |
| 50 | **Vestido de Baile Dramático de Alta-Costura (Ball Gown)** | Auditoria Nova | ⚠️ Silk Taffeta `[NEW-M31]`, ✅ Jacquard Brocade `[7]`, ✅ Iridescent Organza `[6]` | ⚠️ Corset Steel Busk & Spiral Boning `[NEW-H16]`, ✅ Metal Eyelets and Laces `[22]`, ✅ Concealed Invisible Zipper `[12]` | ⚠️ Faltam (2): [NEW-M31] Silk Taffeta; [NEW-H16] Corset Steel Busk & Spiral Boning |
| 51 | **Layered Pastel Tutu Mini Skirt** | MD Original | ✅ Layered Tulle `[39]`, ✅ Chiffon `[46]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 52 | **Floral Sundress** | MD Original | ✅ Floral Print Cotton `[41]`, ✅ Cotton-Silk Blend `[33]`, ✅ Cotton Voile `[3]` | ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 53 | **Metallic Foil Pleated Skirt** | MD Original | ✅ Metallic Foil-Coated Fabric `[42]`, ✅ Silver Lamé Stretch `[36]`, ✅ Metallic-Coated Stretch `[43]` | ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 54 | **Color-Block Wide-Leg Trousers** | MD Original | ✅ Wool-Blend Crepe `[44]`, ✅ Cotton Twill `[5]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 55 | **Faux Leather Mini Skirt** | MD Original | ✅ Faux Leather `[78]`, ✅ Smooth Leather `[75]` | ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 56 | **High-Waist Bikini Bottom** | MD Original | ✅ Ribbed Swim Fabric `[35]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 57 | **Patchwork Maxi Skirt** | MD Original | ✅ Patchwork Cotton `[45]`, ✅ Floral Print Cotton `[41]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 58 | **Chiffon Slip Gown** | MD Original | ✅ Chiffon `[46]`, ✅ Silk Charmeuse `[21]`, ✅ Silk Satin `[20]` | ✅ Strap Slides and Rings `[15]` | ✅ Pronta |
| 59 | **Pinafore Jumper Dress** | MD Original | ✅ Wool-Blend Suiting `[47]`, ✅ Cotton Twill `[5]`, ✅ Cotton Velvet `[61]` | ✅ Antique Brass Buttons `[3]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 60 | **Ribbon-Trim Tiered Mini Dress** | MD Original | ✅ Black Cotton Sateen `[49]`, ✅ Cotton Poplin `[4]` | ✅ Satin Ribbon Ties `[18]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 61 | **Batik Sarong Wrap Skirt** | MD Original | ✅ Batik Cotton `[50]`, ✅ Washed Linen `[13]`, ✅ Cotton-Silk Blend `[33]` | — | ✅ Pronta |
| 62 | **Flowy Linen Wide-Leg Pants** | MD Original | ✅ Washed Linen `[13]`, ✅ Natural Hemp `[59]`, ✅ Cotton Poplin `[4]` | ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 63 | **Linen Drawstring Shorts** | MD Original | ✅ Washed Linen `[13]`, ✅ Natural Hemp `[59]` | ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 64 | **Metallic Zip Space Jumpsuit** | MD Original | ✅ Metallic-Coated Stretch `[43]`, ✅ Silver Lamé Stretch `[36]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 65 | **Neon Spandex Leggings** | MD Original | ✅ Shiny Spandex `[51]`, ✅ Nylon-Elastane Stretch `[19]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 66 | **Biohazard Coverall Jumpsuit** | MD Original | ✅ Coated Polyethylene `[52]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Nylon Coil Zipper `[13]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 67 | **Board Shorts** | MD Original | ✅ Quick-Dry Polyester `[53]`, ✅ Waterproof Ripstop Nylon `[60]` | ✅ Hook-and-Loop Fastener Tape `[21]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 68 | **Denim Dungarees** | MD Original | ✅ Medium-Wash Denim `[54]`, ✅ Cotton Twill `[5]` | ✅ Dungaree Strap Buckles `[17]`, ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 69 | **Fishtail Sequin Maxi Skirt** | MD Original | ✅ Ombré Sequin Fabric `[56]`, ✅ Iridescent Scale Sequin Fabric `[32]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 70 | **High-Waist Capri Pants** | MD Original | ✅ Stretch Cotton Twill `[57]`, ✅ Medium-Wash Denim `[54]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 71 | **High-Waist Pleated Aviator Trousers** | MD Original | ✅ Cotton Twill `[5]`, ✅ Washed Linen `[13]` | ✅ Antique Brass Buttons `[3]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 72 | **Super Wide-Leg Jeans** | MD Original | ✅ Medium-Wash Denim `[54]`, ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 73 | **Swing Circle Skirt** | MD Original | ✅ Polka Dot Cotton `[58]`, ✅ Floral Print Cotton `[41]`, ✅ Cotton Poplin `[4]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 74 | **Tiered Prairie Maxi Skirt** | MD Original | ✅ Floral Print Cotton `[41]`, ✅ Cotton Voile `[3]`, ✅ Washed Linen `[13]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 75 | **Hemp Drawstring Trousers** | MD Original | ✅ Natural Hemp `[59]`, ✅ Washed Linen `[13]` | ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 76 | **Jodhpur Riding Breeches** | MD Original | ✅ Stretch Cotton Twill `[57]`, ✅ Suede `[79]`, ✅ Cotton Twill `[5]` | ✅ Nickel Press Studs `[8]` | ✅ Pronta |
| 77 | **Tonal Wool Trousers** | MD Original | ✅ Camel Wool Flannel `[48]`, ✅ Wool Houndstooth `[62]`, ✅ Cotton Twill `[5]` | ✅ Hook-and-Eye Closures `[14]`, ✅ Concealed Invisible Zipper `[12]` | ✅ Pronta |
| 78 | **Insulated Ski Salopettes** | MD Original | ✅ Waterproof Ripstop Nylon `[60]`, ✅ Padded Quilted Nylon `[73]` | ✅ Side-Release Buckle and Tri-Glide `[16]`, ✅ Nylon Coil Zipper `[13]` | ✅ Pronta |
| 79 | **Low-Rise Bootcut Jeans** | MD Original | ✅ Dark-Wash Denim `[55]`, ✅ Medium-Wash Denim `[54]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 80 | **Pumpkin Knee Breeches** | MD Original | ✅ Cotton Velvet `[61]`, ✅ Jacquard Brocade `[7]`, ✅ Silk Satin `[20]` | ✅ Antique Brass Buttons `[3]` | ✅ Pronta |
| 81 | **Retro Surf Cutoff Shorts** | MD Original | ✅ Medium-Wash Denim `[54]`, ✅ Dark-Wash Denim `[55]` | ✅ Jeans Tack Button and Copper Rivets `[9]` | ✅ Pronta |
| 82 | **Velour Low-Rise Track Pants** | MD Original | ✅ Stretch Velour `[17]`, ✅ Cotton Jersey `[29]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 83 | **Wool Houndstooth Midi Skirt** | MD Original | ✅ Wool Houndstooth `[62]`, ✅ Camel Wool Flannel `[48]`, ✅ Wool-Blend Suiting `[47]` | ✅ Concealed Invisible Zipper `[12]`, ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 84 | **Checkered Chef Pants** | MD Original | ✅ Check Cotton Twill `[63]`, ✅ Cotton Twill `[5]`, ✅ Cotton Poplin `[4]` | ✅ Drawstring Cord with Metal Aglets `[20]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |

### 👢 Calçados & Pés (Footwear) (`footwearAndHosiery` — 60 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Coturno Militar de Combate 14 Ilhoses** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Tread Rubber `[83]` | ✅ Metal Eyelets and Laces `[22]`, ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 2 | **Tênis Chunky Skate Anos 2000** | Auditoria Nova | ✅ Suede `[79]`, ✅ Heavy Canvas `[67]`, ✅ Tread Rubber `[83]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 3 | **Sapato Mary Jane com Salto Bloco e Plataforma** | Auditoria Nova | ✅ Patent Leather `[77]`, ✅ Smooth Leather `[75]`, ✅ Cotton Velvet `[61]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 4 | **Sapato Loafer de Alfaiataria com Sola Tratorada** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]`, ✅ Tread Rubber `[83]` | ⚠️ Horsebit Metal Bridle `[NEW-H18]` | ⚠️ Faltam (1): [NEW-H18] Horsebit Metal Bridle |
| 5 | **Polainas / Aquecedores de Perna (Leg Warmers)** | Auditoria Nova | ✅ Wool-Blend Cable Knit `[15]`, ✅ Fine-Gauge Rib Knit `[24]`, ⚠️ Faux Fur / Plush `[NEW-M03]` | — | ⚠️ Faltam (1): [NEW-M03] Faux Fur / Plush |
| 6 | **Coturno Punk / Grunge Industrial (Tratorado com Ganchos)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Heavy Canvas `[67]`, ✅ Tread Rubber `[83]` | ✅ Boot Speed Hooks and D-Rings `[23]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 7 | **Botas de Plataforma Góticas (Demonia / New Rock)** | Auditoria Nova | ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]`, ✅ Tread Rubber `[83]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Metal Eyelets and Laces `[22]`, ✅ D-Ring and Roller Buckle `[32]` | ✅ Pronta |
| 8 | **Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)** | Auditoria Nova | ✅ Athletic Mesh `[72]`, ✅ Tread Rubber `[83]`, ⚠️ Neoprene & Ballistic Nylon / Kevlar `[NEW-M14]` | ⚠️ Quicklace Kevlar Cord & Stopper `[NEW-H19]` | ⚠️ Faltam (2): [NEW-M14] Neoprene & Ballistic Nylon / Kevlar; [NEW-H19] Quicklace Kevlar Cord & Stopper |
| 9 | **Sapato Mary Jane Delicado (Preppy / Lolita / Coquette)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]`, ✅ Silk Satin `[20]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 10 | **Sapato Mary Jane Tratorado Gothic / Dark Academia** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]`, ✅ Tread Rubber `[83]` | ✅ Pin Buckle and Strap Keeper `[25]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 11 | **Sapato Oxford Brogue Clássico (Alfaiataria & Dark Academia)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Tread Rubber `[83]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 12 | **Loafer Penny / Horsebit Clássico (Old Money & Office Siren)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | ⚠️ Horsebit Metal Bridle `[NEW-H18]` | ⚠️ Faltam (1): [NEW-H18] Horsebit Metal Bridle |
| 13 | **Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)** | Auditoria Nova | ✅ Heavy Canvas `[67]`, ✅ Suede `[79]`, ✅ Gum Rubber `[85]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 14 | **Tênis Retrô de Corrida Runner (Vintage Esportivo Anos 80/90)** | Auditoria Nova | ✅ Athletic Mesh `[72]`, ✅ Suede `[79]`, ✅ EVA Foam `[86]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 15 | **Botas Western Cowboy Tradicionais (Bico Fino & Bordados)** | Auditoria Nova | ✅ Tooled Leather `[81]`, ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | — | ✅ Pronta |
| 16 | **Sapatilhas de Balé Delicadas (Balletcore / Coquette)** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Smooth Leather `[75]` | ✅ Satin Ribbon Ties `[18]`, ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 17 | **Botas de Montaria Equestres (Equestrian Riding Boots)** | Auditoria Nova | ✅ Smooth Leather `[75]` | ✅ Chrome Metal Zipper `[11]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 18 | **Botas Chelsea Clássicas (Painel Elástico Lateral)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Suede `[79]`, ✅ Tread Rubber `[83]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 19 | **Scarpin de Salto Fino e Bico Fino (Office Siren Pumps)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]` | ⚠️ Heel Tip & Metal Heel Cap `[NEW-H20]` | ⚠️ Faltam (1): [NEW-H20] Heel Tip & Metal Heel Cap |
| 20 | **Clogs de Madeira com Tachas Laterais (Tamancos Boho)** | Auditoria Nova | ✅ Smooth Leather `[75]`, ⚠️ Carved Natural Wood `[NEW-M34]` | ✅ Copper Rivets and Burrs `[26]`, ✅ Pyramid Studs `[29]` | ⚠️ Faltam (1): [NEW-M34] Carved Natural Wood |
| 21 | **Meias 3/4 Brancas Colegiais (Knee-High Socks)** | Auditoria Nova | ✅ Cotton Rib Sock Knit `[68]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 22 | **Meia-Calça Preta Opaca 80 Denier (Tights)** | Auditoria Nova | ⚠️ Opaque Matte Polyamide (80D) `[NEW-M35]` | ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M35] Opaque Matte Polyamide (80D) |
| 23 | **Meias com Borda de Renda Coquette / Rococó (Lace Trim Socks)** | Auditoria Nova | ✅ Cotton Rib Sock Knit `[68]`, ✅ Stretch Floral Lace `[34]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 24 | **Meia-Calça Arrastão Fishnet (Losangos Médios/Largos)** | Auditoria Nova | ⚠️ Open-Diamond Fishnet Mesh `[NEW-M16]`, ✅ Sheer Nylon `[70]` | ✅ Woven Elastic Band `[19]` | ⚠️ Faltam (1): [NEW-M16] Open-Diamond Fishnet Mesh |
| 25 | **Sapato de Salto Kitten Heel / Luís XV Rococó** | Auditoria Nova | ✅ Silk Satin `[20]`, ✅ Cotton Velvet `[61]`, ✅ Smooth Leather `[75]` | ✅ Rhinestone Cup Chain `[47]`, ⚠️ Heel Tip & Metal Heel Cap `[NEW-H20]` | ⚠️ Faltam (1): [NEW-H20] Heel Tip & Metal Heel Cap |
| 26 | **Rainbow Striped Knee Socks** | MD Original | ✅ Cotton Rib Sock Knit `[68]`, ✅ Wool-Blend Terry Knit `[69]` | — | ✅ Pronta |
| 27 | **Chunky Platform Sandals** | MD Original | ✅ Smooth White Leather `[76]`, ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 28 | **Iridescent Fish-Scale Tights** | MD Original | ✅ Iridescent Fish-Scale Sheer `[71]`, ✅ Sheer Nylon `[70]` | — | ✅ Pronta |
| 29 | **Bow Over-the-Knee Socks** | MD Original | ✅ Cotton Rib Sock Knit `[68]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 30 | **Espadrille Wedge Sandals** | MD Original | ✅ Natural Jute `[88]`, ✅ Heavy Canvas `[67]`, ✅ Glossy Rubber `[82]` | ✅ Satin Ribbon Ties `[18]` | ✅ Pronta |
| 31 | **Metallic Platform Boots** | MD Original | ✅ Patent Leather `[77]`, ✅ Faux Leather `[78]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 32 | **Pastel Platform Sneakers** | MD Original | ✅ Smooth Leather `[75]`, ✅ Smooth White Leather `[76]`, ✅ Tread Rubber `[83]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 33 | **Rocking Horse Platform Shoes** | MD Original | ✅ Patent Leather `[77]`, ✅ Smooth Leather `[75]`, ✅ Tread Rubber `[83]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 34 | **Rubber Wellington Boots** | MD Original | ✅ Glossy Rubber `[82]` | — | ✅ Pronta |
| 35 | **Heart-Buckle Platform Mary Janes** | MD Original | ✅ Patent Leather `[77]`, ✅ Smooth Leather `[75]` | ✅ Silver Heart-Shaped Buckle `[24]` | ✅ Pronta |
| 36 | **Victorian Button Ankle Boots** | MD Original | ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | ✅ Black Jet Buttons `[6]` | ✅ Pronta |
| 37 | **White Go-Go Boots** | MD Original | ✅ Patent Leather `[77]`, ✅ Smooth White Leather `[76]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 38 | **Chunky Dad Sneakers** | MD Original | ✅ Athletic Mesh `[72]`, ✅ Smooth Leather `[75]`, ✅ Tread Rubber `[83]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 39 | **Kitten Heel Slingbacks** | MD Original | ✅ Smooth Leather `[75]`, ✅ Patent Leather `[77]`, ✅ Suede `[79]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 40 | **Knee-High Stiletto Boots** | MD Original | ✅ Smooth Leather `[75]`, ✅ Faux Leather `[78]`, ✅ Patent Leather `[77]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 41 | **Rubber Flip-Flops** | MD Original | ✅ Glossy Rubber `[82]`, ✅ EVA Foam `[86]` | — | ✅ Pronta |
| 42 | **Split-Toe Tabi Boots** | MD Original | ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | ✅ Chrome Metal Zipper `[11]` | ✅ Pronta |
| 43 | **Strappy Minimalist Sandals** | MD Original | ✅ Smooth Leather `[75]`, ✅ Suede `[79]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 44 | **Brothel Creepers** | MD Original | ✅ Suede `[79]`, ✅ Crepe Rubber `[84]`, ✅ Smooth Leather `[75]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 45 | **Minimal White Court Sneakers** | MD Original | ✅ Smooth White Leather `[76]`, ✅ Smooth Leather `[75]`, ✅ Gum Rubber `[85]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 46 | **Seamed Back-Line Stockings** | MD Original | ✅ Sheer Nylon `[70]` | — | ✅ Pronta |
| 47 | **Suede Cork-Sole Clogs** | MD Original | ✅ Suede `[79]`, ✅ Cork `[87]`, ✅ Smooth Leather `[75]` | ✅ Copper Rivets and Burrs `[26]` | ✅ Pronta |
| 48 | **Suede Fringe Moccasin Boots** | MD Original | ✅ Suede `[79]`, ✅ Smooth Leather `[75]` | — | ✅ Pronta |
| 49 | **T-Strap Mary Jane Heels** | MD Original | ✅ Patent Leather `[77]`, ✅ Smooth Leather `[75]` | ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 50 | **Wheat Nubuck Work Boots** | MD Original | ✅ Nubuck Leather `[80]`, ✅ Smooth Leather `[75]`, ✅ Tread Rubber `[83]` | ✅ Boot Speed Hooks and D-Rings `[23]`, ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 51 | **Argyle Knee Socks** | MD Original | ✅ Cotton Rib Sock Knit `[68]`, ✅ Wool-Blend Terry Knit `[69]` | — | ✅ Pronta |
| 52 | **Gum-Sole Terrace Trainers** | MD Original | ✅ Suede `[79]`, ✅ Gum Rubber `[85]`, ✅ Heavy Canvas `[67]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 53 | **Shearling Mini Boots** | MD Original | ✅ Suede `[79]`, ✅ Shearling `[74]` | — | ✅ Pronta |
| 54 | **Slouch Loose Socks** | MD Original | ✅ Cotton Rib Sock Knit `[68]` | — | ✅ Pronta |
| 55 | **Wool-Blend Ski Socks** | MD Original | ✅ Wool-Blend Terry Knit `[69]` | — | ✅ Pronta |
| 56 | **Moon Boots / Snow Boots** | MD Original | ✅ Padded Quilted Nylon `[73]`, ✅ Tread Rubber `[83]` | ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 57 | **Sheer Seamless Tights** | MD Original | ✅ Sheer Nylon `[70]` | — | ✅ Pronta |
| 58 | **Slip-Resistant Kitchen Clogs** | MD Original | ✅ Faux Leather `[78]`, ✅ Tread Rubber `[83]` | — | ✅ Pronta |
| 59 | **Two-Tone Saddle Oxfords** | MD Original | ✅ Smooth Leather `[75]`, ✅ Smooth White Leather `[76]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |
| 60 | **Approach Climbing Shoes** | MD Original | ✅ Suede `[79]`, ✅ Tread Rubber `[83]`, ✅ Athletic Mesh `[72]` | ✅ Metal Eyelets and Laces `[22]` | ✅ Pronta |

### 💍 Joias & Acessórios (`accessories` — 32 peças)

| # | Peça | Fonte | Tags de Materiais | Tags de Hardware | Status de Imagens |
|---:|---|---|---|---|---|
| 1 | **Beaded Charm Bracelet Stack** | MD Original | ✅ Glass Seed Beads `[95]` | ✅ Elastic Stretch Cord `[48]` | ✅ Pronta |
| 2 | **Chunky Stainless Chain & Pendant** | MD Original | ✅ Polished Stainless Steel `[90]` | ✅ Stainless Cuban Link Chain `[38]`, ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 3 | **Pearl Strand Necklace** | MD Original | ✅ Freshwater Pearls `[94]` | ✅ Pearl Strand Clasp `[39]` | ✅ Pronta |
| 4 | **Minimal Dial Wristwatch** | MD Original | ✅ Polished Stainless Steel `[90]`, ✅ Smooth Leather `[75]` | ✅ Watch Pin Buckle and Crown `[40]` | ✅ Pronta |
| 5 | **Skinny Silk Necktie** | MD Original | ✅ Silk Satin `[20]`, ✅ Silk Twill `[64]` | — | ✅ Pronta |
| 6 | **Velvet Choker with Pendant** | MD Original | ✅ Cotton Velvet `[61]`, ✅ Sterling Silver `[92]` | ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 7 | **Crystal Pendant Necklace** | MD Original | ✅ Raw Amethyst Crystal `[97]`, ✅ Sterling Silver `[92]` | ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 8 | **Leather Belt with Statement Buckle** | MD Original | ✅ Tooled Leather `[81]`, ✅ Smooth Leather `[75]` | ✅ Western Oval Belt Buckle `[28]` | ✅ Pronta |
| 9 | **Studded & Chained Belt** | MD Original | ✅ Smooth Leather `[75]` | ✅ Pyramid Studs `[29]`, ✅ Silver Curb Chain `[31]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 10 | **Layered Gold Chain Necklaces** | MD Original | ✅ Gold-Plated Brass `[91]` | ✅ Gold Chains `[37]`, ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 11 | **Leather Wrist Cuff** | MD Original | ✅ Smooth Leather `[75]` | ✅ Pyramid Studs `[29]`, ✅ Pin Buckle and Strap Keeper `[25]` | ✅ Pronta |
| 12 | **Long Plaid Wool Scarf** | MD Original | ✅ Tartan Wool `[65]` | — | ✅ Pronta |
| 13 | **Ribbon Bow Tie** | MD Original | ✅ Silk Satin `[20]`, ✅ Cotton Satin `[14]` | ✅ Hook-and-Eye Closures `[14]` | ✅ Pronta |
| 14 | **Silk Neck Scarf** | MD Original | ✅ Silk Twill `[64]`, ✅ Silk Charmeuse `[21]` | — | ✅ Pronta |
| 15 | **Stacked Statement Rings** | MD Original | ✅ Gold-Plated Brass `[91]`, ✅ Crystal Rhinestones `[96]` | — | ✅ Pronta |
| 16 | **Pearl Drop Earrings** | MD Original | ✅ Freshwater Pearls `[94]`, ✅ Gold-Plated Brass `[91]` | ✅ Gold-Plated Ear Posts `[34]` | ✅ Pronta |
| 17 | **Spiked Studded Collar Choker** | MD Original | ✅ Smooth Leather `[75]`, ✅ Sterling Silver `[92]` | ✅ Conical Spikes `[30]`, ✅ D-Ring and Roller Buckle `[32]` *(sugestão: adicionar também `Pyramid Studs [29]`)* | ✅ Pronta |
| 18 | **Statement Gold Hoop Earrings** | MD Original | ✅ Gold-Plated Brass `[91]` | ✅ Hinged Hoop Closure `[35]` | ✅ Pronta |
| 19 | **Tactical Webbing Belt** | MD Original | ✅ Nylon Webbing `[66]` | ✅ Quick-Release Buckle `[33]` | ✅ Pronta |
| 20 | **Chunky Statement Earrings & Cuffs** | MD Original | ✅ Polished Resin `[89]`, ✅ Gold-Plated Brass `[91]` | ✅ Gold-Plated Ear Posts `[34]` | ✅ Pronta |
| 21 | **Heart Locket Necklace** | MD Original | ✅ Gold-Plated Brass `[91]` | ✅ Locket Hinge and Bail `[42]`, ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 22 | **Phone Charm Strap** | MD Original | ✅ Freshwater Pearls `[94]`, ✅ Glass Seed Beads `[95]` | ✅ Phone Strap Lanyard Loop `[46]` | ✅ Pronta |
| 23 | **Wide Cinch Waist Belt** | MD Original | ✅ Patent Leather `[77]`, ✅ Smooth Leather `[75]` | ✅ Double-Ring Gold Buckle `[49]` | ✅ Pronta |
| 24 | **Antique Pocket Watch & Chain** | MD Original | ✅ Antique Brass `[93]` | ✅ Pocket Watch Chain `[41]` | ✅ Pronta |
| 25 | **Cameo Brooch** | MD Original | ✅ Carved Shell Cameo `[100]`, ✅ Gold-Plated Brass `[91]` | ✅ Brooch Pin Back `[43]` | ✅ Pronta |
| 26 | **Fleece Neck Gaiter** | MD Original | ✅ Grid Fleece `[27]`, ✅ Cotton Jersey `[29]` | — | ✅ Pronta |
| 27 | **Rhinestone Body Chain** | MD Original | ✅ Crystal Rhinestones `[96]`, ✅ Sterling Silver `[92]` | ✅ Rhinestone Cup Chain `[47]`, ✅ Lobster Clasp and Extender Chain `[36]` | ✅ Pronta |
| 28 | **Shell & Puka Necklace** | MD Original | ✅ Puka Shells and Cowrie `[98]`, ✅ Braided Hemp Cord `[101]` | ✅ Wooden Beads and Cord Knots `[27]` | ✅ Pronta |
| 29 | **Tulle Fairy Wings** | MD Original | ✅ Iridescent Wired Tulle `[40]` | ✅ Woven Elastic Band `[19]` | ✅ Pronta |
| 30 | **Canvas Waist Apron** | MD Original | ✅ Heavy Canvas `[67]`, ✅ Cotton Twill `[5]` | ✅ Copper Rivets and Burrs `[26]`, ✅ Drawstring Cord with Metal Aglets `[20]` | ✅ Pronta |
| 31 | **Pearl Glasses Chain** | MD Original | ✅ Freshwater Pearls `[94]`, ✅ Gold-Plated Brass `[91]` | ✅ Eyeglass Chain Loops `[45]` | ✅ Pronta |
| 32 | **Hair Ribbon Streamers & Pearls** | MD Original | ✅ Silk Satin `[20]`, ✅ Freshwater Pearls `[94]` | ✅ French Barrette Clip `[44]` | ✅ Pronta |
