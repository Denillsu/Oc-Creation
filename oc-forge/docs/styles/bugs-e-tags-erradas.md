# Tracker de Bugs, Regras e Tags Incorretas do Acervo (`Wardrobe`)

Documento vivo atualizado continuamente conforme cada categoria de `WARDROBE_STYLE_DATABASE` é auditada em `src/data/wardrobe.ts` e `src/components/Wardrobe.tsx`.

---

## 0. Bugs Globais do Motor (`src/components/Wardrobe.tsx` & `src/data/wardrobe.ts`)

- [ ] **Colisão por substring em `applySubstyle()`** (`src/components/Wardrobe.tsx`):
  - `sLow.includes(baseKeyword) || baseKeyword.includes(sLow)` faz com que `Streetwear` capture peças de `Streetwear Japonês` e `K-Fashion Streetwear` (e gera risco de colisão em subestilos curtos como `Emo`, `Punk`, `Y2K`, `Brat`, etc.).
  - **Colisão idêntica em `materials` e `hardwareProfiles`!** Ex.: `Punk` está herdando `Linho Cru / Washed Linen` (por causa de `'Desert Punk'`) e `Nylon Ripstop 3L` (por causa de `'Cyberpunk'`) porque `compatibleStyles.some(s => s.toLowerCase().includes(baseKeyword))` dá match de substring em `'punk'`!
  - **Correção planejada:** comparar pelo nome-base exato (`s.split('(')[0].trim().toLowerCase() === baseKeyword`) tanto em `layers` quanto em `materials` e `hardwareProfiles`.
- [ ] **Fallback genérico incompleto em `applySubstyle()`**:
  - Na Categoria 01, o fallback só verifica `['streetwear', 'skater', 'y2k', 'techwear', 'gorpcore', 'normcore', 'street goth', 'indie sleaze', 'hypebeast']`, deixando `Blokecore`, `Blokette`, `McBling`, `Scumbro`, `Skate Punk` e `Streetwear Japonês` de fora.
- [ ] **Camadas opcionais sorteadas de forma compulsória**:
  - `eyewear`, `gloves`, `headwear` e `bags` são preenchidas sempre que há >= 1 item elegível, obrigando o uso de óculos/luvas mesmo em estilos onde são raros ou possuem só 1 peça deslocada.
- [ ] **Cobertura insuficiente em `materials` (7 itens) e `hardwareProfiles` (4 itens)**:
  - Quando não há match direto em `compatibleStyles`, o sistema sorteia qualquer material/hardware aleatoriamente (ex.: *Linho Cru* ou *Alfaiataria Nobre* no `Skate Punk`).
- [ ] **Fichas técnicas vazias (`cut: ""`, `details: ""`)**:
  - 246 de 483 peças dependem do fallback genérico `getEnrichedPieceSpecs()`.
- [ ] **Tag fora do padrão (`"Vintage"`)**:
  - 2 peças em `wardrobe.ts` (`Boina Newsboy / Flat Cap Vintage` e `Luvas de Condução com Dorso Aberto`) usam `"Vintage"` sem corresponder a nenhum item exato de `WARDROBE_STYLE_DATABASE`.

---

## 1. Categoria 01 — Moda Urbana & Streetwear

### 1.1 Tags Erradas para REMOVER de Peças Existentes

| Camada | Peça | Tag(s) para remover | Motivo |
| :--- | :--- | :--- | :--- |
| `eyewear` | `Pastel Surgical Face Mask` | `Street Goth`, `Techwear` | Cor pastel destoa do monocromático sombrio e do stealth técnico |
| `bags` | `Canvas Knife Roll Bag` | `Scumbro` | Estojo de facas pertence a `Chefcore` / `Workwear` |
| `bottoms` | `Checkered Chef Pants` | `Scumbro` | Calça xadrez de cozinheiro (`Chefcore`), não Scumbro |
| `bottoms` | `Insulated Ski Salopettes` | `Streetwear`, `Techwear` | Macacão de esqui alpino (`Ski Bunny` / `Gorpcore`) |
| `bottoms` | `Shorts Esportivo Retro Running (Split Shorts)` | `Blokecore` *(ou manter só se houver jeans/track pants)* | Como item único de `bottoms`, faz todo look Blokecore parecer uniforme de corrida/jogo |
| `bottoms` | `Denim Dungarees` | `Indie Sleaze` | Jardineira jeans foge da silhueta noturna club/skinny do Indie Sleaze |
| `bottoms` | `Low-Rise Bootcut Jeans` | `Hypebeast` | Modelagem bootcut Y2K/McBling não representa o Hypebeast moderno |
| `midlayer` | `Technical Lab Coat` | `Techwear` | Jaleco de laboratório pertence a `Biopunk` / `Cybercore` |
| `midlayer` | `Printed Camp Collar Shirt` | `Normcore` | Camisa havaiana/estampada quebra o minimalismo anônimo do Normcore |
| `midlayer` | `Velour Zip Tracksuit Top` | `Hypebeast` | Peça típica de `McBling` / `Y2K`, não Hypebeast |
| `baseLayer` | `Sailor Seifuku Camisole` | `Blokette` *(ou manter secundário após camisa esportiva)* | Uniforme escolar japonês (`Kogal`), não deve ser única base do Blokette |
| `headwear` | `Pom-Pom Knit Beanie` | `Blokecore` | Gorro com pompom é `Ski Bunny` / inverno alpino, não pub britânico |
| `headwear` | `Rhinestone Trucker Cap` | `Skater` | Strass Y2K/McBling não pertence ao skate clássico |
| `headwear` | `Greek Fisherman Cap` | `Normcore` | Quepe náutico de nicho, fora do básico anônimo |
| `headwear` | `Folded Bandana Head Wrap` | `Scumbro` | Mais ligada a `Rockabilly`, `Chefcore` e `Skate Punk` |
| `footwearAndHosiery` | `Rubber Flip-Flops` | `Skater`, `Normcore` | Chinelo de dedo de praia (não substitui tênis de skate/caminhada) |
| `footwearAndHosiery` | `Slouch Loose Socks` | `Skater` | Meias soltas escolares japonesas (`Kogal` / `Gyaru`) |
| `footwearAndHosiery` | `Shearling Mini Boots` | `Normcore` | Bota UGG pertence a `Y2K` / `McBling` / `Soft Girl` |
| `footwearAndHosiery` | `Slip-Resistant Kitchen Clogs` | `Normcore` | Tamanco de cozinha (`Chefcore` / `Workwear`) |
| `footwearAndHosiery` | `Gum-Sole Terrace Trainers` | `Skate Punk` | Tênis estilo Adidas Samba é `Blokecore`/`Skater` moderno, não `Skate Punk` anos 80 |
| `accessories` | `Chunky Stainless Chain & Pendant` | `Techwear` | Corrente pesada destoa da discrição funcional tática |

### 1.2 Tags Faltantes para ADICIONAR em Peças Já Existentes

| Subestilo | Camada | Peças existentes que devem receber a tag |
| :--- | :--- | :--- |
| **Blokecore** | `headwear` | `Boné Dad Cap Desestruturado`, `Gorro Beanie de Malha Canelada` |
| **Blokecore** | `outerwear` | `Harrington Clássica Mod`, `Parka Military Fishtail (M-51 Mod)` |
| **Blokecore** | `bottoms` | `Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)`, `Low-Rise Bootcut Jeans`, `Baggy Jorts` |
| **Blokette** | `midlayer` | `Camisa de Futebol Retrô Blokecore (Classic Jersey)`, `Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)` |
| **Blokette** | `bottoms` | `Minissaia Plissada Colegial (Pleated Tennis Skirt)`, `Skort Plissada Tenniscore` *(e remover exclusividade de `Swing Circle Skirt`)* |
| **Blokette** | `footwearAndHosiery` | `Sapatilhas de Balé Delicadas`, `Sapato Mary Jane Delicado`, `Meias com Borda de Renda Coquette` |
| **Blokette** | `accessories` | `Pearl Strand Necklace` |
| **Indie Sleaze** | `outerwear` | `Jaqueta Biker Perfecto Clássica`, `Faux Fur Chubby Coat`, `Jaqueta Jeans Oversized Grunge` |
| **Indie Sleaze** | `footwearAndHosiery` | `Botas Chelsea Clássicas`, `Coturno Militar de Combate 14 Ilhoses` |
| **McBling** | `outerwear` | `Faux Fur Chubby Coat`, `Jaqueta Jeans Cropped Y2K`, `Jaqueta Biker Cropped Envernizada Y2K` |
| **McBling** | `bags` | `Mini Heart-Shaped Bag`, `Quilted Chain-Strap Bag` |
| **McBling** | `eyewear` | `Oversized Square Sunglasses` |
| **Hypebeast** | `bottoms` | `Calça Cargo Balão / Parachute Pants`, `Calça de Carpinteiro Carpenter Pants` |
| **Hypebeast** | `bags` | `Sling Bag Transversal Modular Techwear`, `Pochete Tática / Belt Bag Utilitária` |
| **Street Goth** | `baseLayer` | `Blusa de Gola Alta Ajustada (Turtleneck)`, `Camiseta de Banda Oversized Streetwear` |
| **Street Goth** | `bottoms` | `Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)` |
| **Street Goth** | `footwearAndHosiery` | `Coturno Militar de Combate 14 Ilhoses`, `Botas de Plataforma Góticas (Demonia / New Rock)` |
| **Street Goth** | `bags` | `Sling Bag Transversal Modular Techwear` |
| **Skater** | `outerwear` | `Jaqueta Jeans Oversized Grunge`, `Chore Jacket Workwear Clássica` |
| **Skater** | `midlayer` | `Camisa de Flanela Xadrez Pesada` |
| **Skate Punk** | `headwear` | `Boné Snapback de Aba Reta`, `Boné Dad Cap Desestruturado` |
| **Skate Punk** | `outerwear` | `Jaqueta Jeans Distressed Punk (Acid Wash)`, `Jaqueta Jeans Customizada com Patches` |
| **Skate Punk** | `bottoms` | `Calça de Carpinteiro Carpenter Pants`, `Baggy Jorts` |
| **Skate Punk** | `footwearAndHosiery` | `Tênis Chunky Skate Anos 2000`, `Coturno Militar de Combate 14 Ilhoses` |
| **Scumbro** | `headwear` | `Boné Dad Cap Desestruturado`, `Gorro Beanie de Malha Canelada` |
| **Scumbro** | `midlayer` | `Moletom Canguru Boxy (Heavyweight Hoodie)` |
| **Scumbro** | `bottoms` | `Shorts Esportivo Retro Running (Split Shorts)` |
| **Scumbro** | `accessories` | `Chunky Stainless Chain & Pendant`, `Layered Gold Chain Necklaces` |
| **Streetwear Japonês** | `headwear` | `Gorro Beanie de Malha Canelada`, `Chapéu Bucket Hat / Pescador` |
| **Streetwear Japonês** | `bags` | `Bolsa Crossbody / Messenger Bag de Carteiro`, `Sling Bag Transversal Modular Techwear` |
| **Streetwear Japonês** | `outerwear` | `Chore Jacket Japanese Workwear (Sashiko)`, `Field Jacket Militar M-65 Clássica`, `Harrington Boxy Minimalista Streetwear`, `Parka Military Fishtail (M-51 Mod)` |
| **Streetwear Japonês** | `midlayer` | `Moletom Canguru Boxy`, `Oversized Linen Button-Up Shirt` |
| **Streetwear Japonês** | `bottoms` | `Calça Cargo Balão / Parachute Pants`, `Calça de Carpinteiro Carpenter Pants` |
| **Streetwear Japonês** | `footwearAndHosiery` | `Chunky Dad Sneakers`, `Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)` |

### 1.3 Materiais e Hardware para Expandir (`src/data/wardrobe.ts`)
- **Materiais sem cobertura suficiente na Cat. 01:** `Streetwear`, `Hypebeast`, `Blokecore`, `McBling`, `Street Goth`, `Normcore`, `Blokette`, `Scumbro`, `Skate Punk`, `Streetwear Japonês` precisam de `compatibleStyles` nos materiais existentes (ex.: `Veludo Cotelê`, `Nylon Ripstop`, `Verniz Preto Líquido`, `Lã Batida`) e/ou novos materiais essenciais (ex.: **Denim 14oz / Selvedge**, **Algodão Pesado / Moletom Loopback**, **Veludo Plush / Velour**).
- **Hardware sem cobertura na Cat. 01:** expandir `compatibleStyles` de `Punk, Biker & Industrial Pesado` (para `Skate Punk`, `Street Goth`, `Indie Sleaze`) e `Tático & Futurista` (para `Streetwear`, `Hypebeast`, `Streetwear Japonês`).

---

## 2. Categoria 02 — Elegante & Sofisticada

### 2.0 Bug específico da Categoria 02 no `applySubstyle()` (`Wardrobe.tsx`)
- [ ] O fallback de categoria só testa `['old money', 'dark academia', 'corporate chic', 'office siren', 'quiet luxury', 'preppy', 'light academia']`, deixando **6 subestilos descobertos**: `Mob Wife`, `Clean Girl`, `Librarian Chic`, `Business Casual`, `Heritage Style` e `Sloane Ranger`.

### 2.1 Tags Erradas para REMOVER de Peças Existentes

| Camada | Peça | Tag(s) para remover | Motivo |
| :--- | :--- | :--- | :--- |
| `bottoms` | `Jorts Jeans de Alfaiataria Moderna (Raw Denim)` | `Business Casual`, `Quiet Luxury` | Bermudão jorts jeans não cumpre dress code Business Casual nem Quiet Luxury |
| `bottoms` | `Vestido de Baile Dramático de Alta-Costura (Ball Gown)` | `Old Money` | Faz o sorteio cotidiano de Old Money gerar vestido de gala |
| `footwearAndHosiery` | `Moon Boots / Snow Boots` | `Mob Wife` | Bota espacial acolchoada de neve (`Ski Bunny`) destoa do salto fino / bota stiletto |
| `headwear` | `Faux Fur Trapper Hat` | `Mob Wife` | Chapéu ushanka de neve alpina; melhor chapéu de feltro ou nenhum |
| `footwearAndHosiery` | `Split-Toe Tabi Boots` | `Quiet Luxury` | Design vanguardista Margiela/japonês chamativo demais para Stealth Wealth discreto |
| `outerwear` | `Jaqueta Varsity / Letterman Tradicional` | `Heritage Style` | Peça universitária americana (`Preppy`/`Americana`), não campo britânico |
| `baseLayer` | `Corset Dark Academia (Brocado Sobre Camisa)` | `Heritage Style` | Espartilho sobre camisa foge do Heritage rural clássico |
| `eyewear` | `Óculos Cat-Eye Glamour Vintage` | `Heritage Style` | Óculos glamour Pin-Up/Hollywood não combinam com tweed rural britânico |
| `headwear` | `Pom-Pom Knit Beanie`, `Greek Fisherman Cap` | `Heritage Style` | Pompom alpino e quepe grego destoam do `flat cap` / boina britânica |
| `headwear` | `Pillbox Hat with Netted Veil` | `Sloane Ranger` | Chapéu de cerimônia/funeral real, não cotidiano Chelsea |
| `gloves` | `Short White Cotton Gloves` | `Sloane Ranger` | Luva branca curta é formal/Mod, não dia a dia Sloane Ranger |
| `headwear` | `Wide-Brim Straw Sun Hat` | `Light Academia` | Chapéu largo de praia puxa para `Coastal Grandmother`/`Cottagecore` |
| `footwearAndHosiery` | `Espadrille Wedge Sandals`, `Suede Cork-Sole Clogs` | `Light Academia` | Sandália de praia e tamanco granola/boho destoam de museu/biblioteca clara |

### 2.2 Tags Faltantes para ADICIONAR em Peças Já Existentes

| Subestilo | Camada | Peças existentes que devem receber a tag |
| :--- | :--- | :--- |
| **Mob Wife** | `baseLayer` | `Lace-Trim Silk Camisole`, `Gola Alta Slim Fit Office (Mock Neck / Turtleneck)`, `Regata Canelada Office Siren`, `Body de Manga Longa Minimalista` *(hoje está VAZIO!)* |
| **Mob Wife** | `midlayer` | `Draped Silk Cowl Blouse` |
| **Mob Wife** | `bottoms` | `Calça de Couro Justa Punk/Rock (Zíperes & Painéis)`, `Calça Pantalona Palazzo Fluida Elegante`, `Saia Lápis Office Siren`, `Slip Dress de Cetim com Corte em Viés` |
| **Mob Wife** | `outerwear` | `Trench Coat de Couro Dark (Leather Trench)`, `Sobretudo de Alfaiataria Clássico` |
| **Clean Girl** | `outerwear` | `Blazer de Alfaiataria Estruturado`, `Blazer Soft Desestruturado`, `Trench Coat Clássico Bege`, `Parka Minimalista Urbana`, `Puffer Minimalista Escandinava`, `Wrap Coat Elegante` *(hoje está VAZIO!)* |
| **Librarian Chic** | `outerwear` | `Blazer Oversized Andrógino`, `Blazer Soft Desestruturado`, `Duffle Coat Tradicional Britânico`, `Trench Coat Clássico Bege` *(hoje está VAZIO!)* |
| **Librarian Chic** | `midlayer` | `Cardigã de Tricô Trançado (Cable Knit)`, `Cardigã Transpassado Dark Academia`, `Camisa Social Dark Academia (Oxford)` |
| **Librarian Chic** | `baseLayer` | `Blusa de Gola Alta Ajustada (Turtleneck)`, `Gola Alta Dark Academia (Tricô Terroso)` *(hoje está VAZIO!)* |
| **Librarian Chic** | `footwearAndHosiery` | `Sapato Oxford Brogue Clássico`, `Sapato Mary Jane Delicado`, `Loafer Penny / Horsebit Clássico`, `Meia-Calça Preta Opaca 80 Denier` |
| **Sloane Ranger** | `outerwear` | `Trench Coat Clássico Bege`, `Jaqueta Matelassada Diamond Quilt Country`, `Duffle Coat Tradicional Britânico` |
| **Sloane Ranger** | `bottoms` | `Calça Chino de Sarja Clássica`, `Saia Midi Fluida Evasê Old Money` |
| **Sloane Ranger** | `footwearAndHosiery` | `Botas de Montaria Equestres`, `Loafer Penny / Horsebit Clássico`, `Botas Chelsea Clássicas` |
| **Sloane Ranger** | `headwear` | `Padded Alice Headband` *(já tem)*, `Boina Clássica Basca` |
| **Preppy** | `outerwear` | `Blazer de Alfaiataria Estruturado` |
| **Dark Academia** | `accessories` | `Minimal Dial Wristwatch` |
| **Light Academia** | `bottoms` | `Bermuda de Alfaiataria com Pregas` |
| **Light Academia** | `footwearAndHosiery` | `Loafer Penny / Horsebit Clássico`, `Sapatilhas de Balé Delicadas` |

### 2.3 Materiais e Hardware para Expandir (`src/data/wardrobe.ts`)
- **Materiais sem cobertura na Cat. 02 (7 subestilos com 0 matches):** `Preppy`, `Light Academia`, `Mob Wife`, `Clean Girl`, `Librarian Chic`, `Business Casual` e `Sloane Ranger`!
  - Incluir compatibilidade nos existentes (`Lã Fria Tropical`, `Lã Batida & Tweed`, `Linho Cru`, `Cetim Charmeuse`, `Veludo Cotelê`).
- **Hardware sem cobertura na Cat. 02 (9 subestilos com 0 matches):** `Office Siren`, `Corporate Chic`, `Light Academia`, `Mob Wife`, `Clean Girl`, `Librarian Chic`, `Business Casual`, `Heritage Style` e `Sloane Ranger`!
  - Adicionar todos os elegantes/acadêmicos em `Alfaiataria Nobre, Vintage & Discreta` e criar/associar hardware dourado chamativo para `Mob Wife`.

---

## 3. Categoria 03 — Romântica, Delicada & Fofa

### 3.0 Bug específico da Categoria 03 no `applySubstyle()` (`Wardrobe.tsx`)
- [ ] O fallback de categoria só testa `['coquette', 'gothic lolita', 'princesscore', 'balletcore', 'soft girl']`, deixando **11 subestilos descobertos**: `Fairy Kei`, `Decora Kei`, `Dollette`, `Hime Gyaru`, `Yume Kawaii`, `Angelcore`, `Lovecore`, `Shoujo Kei`, `Larme Kei`, `Mori Kei Romântico` e `Cottage Lolita`.

### 3.1 Tags Erradas para REMOVER de Peças Existentes

| Camada | Peça | Tag(s) para remover | Motivo |
| :--- | :--- | :--- | :--- |
| `accessories` | `Tulle Fairy Wings` | `Angelcore`, `Mori Kei Romântico` | Asas de fada translúcidas são `Fairycore`; Angelcore usa penas de anjo e Mori Kei Romântico não usa asas |
| `headwear` | `Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)` | `Gothic Lolita` | Chapéu de bruxa/fantasia teatral foge do headdress/bonnet/mini-cartola Lolita real |
| `bottoms` | `Pumpkin Knee Breeches` | `Gothic Lolita` | Calção bufante masculino pertence a `Ouji Fashion` / `Rococore` |
| `baseLayer` | `Crochet Halter Top` | `Mori Kei Romântico` | Top frente-única de praia (`Coconut Girl`) contradiz a modéstia em camadas rústicas do Mori Kei |
| `footwearAndHosiery` | `Moon Boots / Snow Boots` | `Soft Girl` | Bota espacial pesada de neve (`Ski Bunny`) destoa do visual suave pastel |
| `gloves` | `Luvas de Gala / Opera Gloves Longas` | `Soft Girl` | Luva longa de gala não combina com casual meigo/escolar do Soft Girl |
| `baseLayer` | `Sailor Seifuku Camisole` | `Soft Girl` | Camisole de uniforme japonês pertence a `Kogal`/`Mizuiro`/`Shoujo Kei` |
| `midlayer` | `Velour Zip Tracksuit Top` | `Hime Gyaru` | Conjunto esportivo velour é `McBling` / `Gyaru` casual, não Hime Gyaru (princesa) |
| `bottoms` | `Velour Low-Rise Track Pants`, `Fishtail Sequin Maxi Skirt` | `Hime Gyaru` | Calça de moletom velour e saia sereia longa fogem dos minivestidos de babados Hime |
| `baseLayer` | `Iridescent Scale Crop Top`, `Rhinestone Tube Top` | `Hime Gyaru` | Top de escamas (`Mermaidcore`) e tube top de boate (`McBling`) não são peças de princesa |
| `headwear` | `Mini Top Hat with Lace & Roses` | `Hime Gyaru` | Mini cartola gótica pertence a `Gothic Lolita`/`Visual Kei`/`Steampunk` |
| `headwear` | `Halo Headband with Feather Wings` | `Fairy Kei`, `Lovecore` | Auréola angelical é específica de `Angelcore` / `Yume Kawaii` |

### 3.2 Tags Faltantes para ADICIONAR em Peças Já Existentes

| Subestilo | Camada | Peças existentes que devem receber a tag |
| :--- | :--- | :--- |
| **Angelcore** | `footwearAndHosiery` | `Sapatilhas de Balé Delicadas`, `Strappy Minimalist Sandals`, `Meias com Borda de Renda Coquette` *(hoje está VAZIO!)* |
| **Angelcore** | `accessories` | `Pearl Strand Necklace`, `Pearl Drop Earrings` |
| **Gothic Lolita** | `bags` | `Coffin-Shaped Chain Bag`, `Mini Heart-Shaped Bag` *(hoje está VAZIO!)* |
| **Gothic Lolita** | `outerwear` | `Wrap Coat Elegante`, `Long Black Leather Duster` *(ou criar `Princess Coat`)* *(hoje está VAZIO!)* |
| **Cottage Lolita** | `headwear` | `Wide-Brim Straw Sun Hat`, `Flower Crown`, `Straw Boater Hat` |
| **Cottage Lolita** | `bags` | `Straw Basket Tote` |
| **Cottage Lolita** | `bottoms` | `Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)`, `Floral Sundress` |
| **Cottage Lolita** | `midlayer` | `Puff-Sleeve Ribbon Blouse`, `Cropped Pearl-Button Cardigan` |
| **Cottage Lolita** | `footwearAndHosiery` | `Sapato Mary Jane Delicado`, `Meias com Borda de Renda Coquette`, `Meias 3/4 Brancas Colegiais` |
| **Cottage Lolita** | `accessories` | `Heart Locket Necklace`, `Ribbon Bow Tie`, `Canvas Waist Apron` *(hoje está VAZIO!)* |
| **Mori Kei Romântico** | `outerwear` | `Duffle Coat Kawaii Curto e Amplo`, `Sherpa Creme Cottagecore`, `Jaqueta Matelassada Patchwork Boho` |
| **Mori Kei Romântico** | `baseLayer` | `Blusa Vitoriana Clássica (Victorian Revival)` |
| **Mori Kei Romântico** | `footwearAndHosiery` | `Suede Cork-Sole Clogs`, `Clogs de Madeira com Tachas Laterais` |
| **Balletcore** | `outerwear` | `Wrap Coat Elegante`, `Pastel Quilted Cropped Coat` *(hoje está VAZIO!)* |
| **Princesscore** | `outerwear` | `Jaqueta Matelassada Cetim Y2K Boudoir`, `Sheer Organza Overcoat`, `Faux Fur Chubby Coat` *(hoje está VAZIO!)* |
| **Dollette** | `outerwear` | `Pastel Quilted Cropped Coat`, `Duffle Coat Kawaii Curto e Amplo` *(hoje está VAZIO!)* |
| **Shoujo Kei** | `outerwear` | `Duffle Coat Kawaii Curto e Amplo`, `Cropped Wool Peacoat Jacket` *(hoje está VAZIO!)* |
| **Decora Kei** | `outerwear` | `Pastel Quilted Cropped Coat`, `Jaqueta Varsity Kawaii Decorada`, `Fleece Colorido Estampado Y2K` *(hoje está VAZIO!)* |
| **Fairy Kei** | `outerwear` | `Corta-Vento Retrô Colorblock 80s/90s`, `Fleece Colorido Estampado Y2K` |
| **Lovecore** | `midlayer` | `Cropped Pearl-Button Cardigan`, `Puff-Sleeve Ribbon Blouse` |
| **Lovecore** | `footwearAndHosiery` | `Sapatilhas de Balé Delicadas`, `Bow Over-the-Knee Socks` |

### 3.3 Materiais e Hardware para Expandir (`src/data/wardrobe.ts`)
- **Materiais:** Apenas `Coquette` possui material (`Cetim Charmeuse de Seda`); **15 de 16 subestilos estão com 0 materiais**. Associar `Cetim Charmeuse` e `Linho Cru` (para `Mori Kei Romântico`, `Cottage Lolita`, `Dollette`) e criar materiais dedicados (Renda, Tule, Algodão Poplin/Gingham, Veludo).
- **Hardware:** **Todos os 16 subestilos estão com 0 hardware**. Associar `Alfaiataria Nobre, Vintage & Discreta` aos clássicos (`Coquette`, `Cottage Lolita`, `Dollette`) e criar perfil dedicado de fitas/pérolas/corações para o restante.




---

## 4. Categoria 04 — Gótica, Punk & Alternativa

### 4.0 Bugs de Código e Fallback (`Wardrobe.tsx` / `categories.ts`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 04 contempla apenas `['punk', 'gothic', 'romantic goth', 'grunge', 'bikercore', 'cyber goth', 'mall goth', 'deathrock', 'street goth']`. Ficam **de fora (8 de 14 subestilos)**: `Whimsigoth`, `Pastel Goth`, `Emo`, `Scene`, `Rivethead`, `Visual Kei`, `Jirai Kei` e `Fairy Grunge`.
- **Colisão de substring em `materials` e `hardwareProfiles`**: como a filtragem usa `.includes()` sem fronteira de palavra, o subestilo **`Punk`** herda indevidamente:
  - `Linho Cru / Washed Linen` (por conter `'Desert Punk'`)
  - `Nylon Ripstop 3L com Membrana Impermeável` (por conter `'Cyberpunk'`)
  - Hardware `Tático & Futurista` (por conter `'Cyberpunk'`)

### 4.1 Tags Erradas para Remover
- **`Whimsigoth`**:
  - `Rainbow Stripe Crop Tee` (`baseLayer`) — estética arco-íris/Kidcore/Scene fora da paleta celestial/mística escura.
  - `Rainbow Striped Knee Socks` (`footwearAndHosiery`) — mesmo conflito de paleta.
  - `Tulle Fairy Wings` (`accessories`) — fantasia de fada literal, fora do guarda-roupa Whimsigoth.
- **`Fairy Grunge`**:
  - `Halo Headband with Feather Wings` (`headwear`) — peça angelical literal (substituir/parear com peças terrosas/desgastadas).
  - `Tulle Fairy Wings` (`accessories`) — asa de fantasia literal (faz o look parecer fantasia em vez de estilo).
- **`Visual Kei`**:
  - `Pastel Surgical Face Mask` (`eyewear`) — tag errada (máscara cirúrgica pastel é de estética `Menhera` / `Pastel Goth` / `Kawaii`, não de `Visual Kei`).

### 4.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Slots completamente vazios**:
  - **`Pastel Goth` → `bottoms` (0 peças)**: necessita urgente de tags em saias plissadas/couro sintético e leggings/calças escuras.
  - **`Scene` → `outerwear` (0 peças)**: necessita tags em hoodies/jaquetas com estampa gráfica, zip-up hoodies ou jaquetas leves.
  - **`Jirai Kei` → `outerwear` (0 peças)**: necessita tags em casacos/blazers escuros curtos ou cardigans/capas compatíveis.
- **Slots sub-representados com peças existentes que deveriam receber tag**:
  - **`Cyber Goth`**: `eyewear` possui apenas 1 peça e carece de tags para `Goggles de Proteção Industrial` e `Half-Face Filter Respirator`.
  - **`Emo`**: `footwearAndHosiery` possui apenas 2 peças e carece de tags para `Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)` e `Coturno Militar`.
  - **`Deathrock`**: `bottoms` possui apenas 1 peça (`Faux Leather Mini Skirt`), faltando calças rasgadas/leggings/meias-arrastão marcadas para o subestilo.
  - **`Rivethead`**: `bottoms` possui apenas 1 peça (`Faux Leather Mini Skirt`) e `footwearAndHosiery` possui apenas 1 peça (`Brothel Creepers`), faltando calças cargo/táticas e coturnos pesados.
  - **`Fairy Grunge`**: `footwearAndHosiery` possui apenas 1 peça (`Brothel Creepers`), faltando tags em `Coturno Militar` / `Coturno Punk`.

### 4.3 Materiais e Hardware para Expandir
- **Materiais (`0` matches em quase toda a categoria)**:
  - **12 de 14 subestilos** estão com `Materiais (0)` (`Romantic Goth`, `Grunge`, `Whimsigoth`, `Pastel Goth`, `Mall Goth`, `Emo`, `Scene`, `Deathrock`, `Rivethead`, `Visual Kei`, `Jirai Kei`, `Fairy Grunge`).
  - Apenas `Cyber Goth` (`Verniz Preto Líquido`) e `Punk` (3 materiais, sendo 2 por colisão de substring) retornam resultados.
- **Hardware (`0` matches em 11 subestilos)**:
  - Apenas `Punk`, `Grunge` e `Mall Goth` retornam perfis de hardware; os demais **11 subestilos** (`Romantic Goth`, `Cyber Goth`, `Whimsigoth`, `Pastel Goth`, `Emo`, `Scene`, `Deathrock`, `Rivethead`, `Visual Kei`, `Jirai Kei`, `Fairy Grunge`) estão com `Hardware (0)`.


---

## 5. Categoria 05 — Natural, Campestre & Boêmia

### 5.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 05 contempla apenas `['cottagecore', 'boho chic', 'cabincore', 'granola', 'mori kei', 'natural']`. Ficam **de fora (11 de 16 subestilos)**: `Coastal Grandmother`, `Goblincore`, `Fairycore`, `Forestcore`, `Farmcore`, `Bloomcore`, `Coastal Cowgirl`, `Coconut Girl`, `Mermaidcore`, `Beachcore` e `Sea Witch`.

### 5.1 Tags Erradas para Remover
- **`Mori Kei` & `Bloomcore`**:
  - `Tulle Fairy Wings` (`accessories`) — adereço literal de fantasia de fada; Mori Kei é moda cotidiana japonesa de camadas e Bloomcore é estética floral realista.
- **`Fairycore`**:
  - `Halo Headband with Feather Wings` (`headwear`) — peça angelical literal (`Angelcore`).
  - `Tulle Fairy Wings` (`accessories`) — asa de fantasia literal (faz o look parecer fantasia infantil/cosplay).
  - `Seashell Bra Top` (`baseLayer`) — peça praiana/sereia, fora da estética botânica de bosque do Fairycore.
- **`Goblincore`**:
  - `Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)` (`bottoms`) — peça literal de armadura medieval/RPG, fora da estética contemporânea de brechó/bosque do Goblincore.
- **`Sea Witch`**:
  - `Yellow Oilskin Slicker` (`outerwear`) — amarelo vibrante conflita diretamente com a paleta escura abissal/tempestuosa do Sea Witch.
  - `Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)` (`headwear`) — risco alto de parecer fantasia de Halloween literal.
- **`Coastal Grandmother`**:
  - `Yellow Oilskin Slicker` (`outerwear`) e `Greek Fisherman Cap` (`headwear`) — peças náuticas rústicas de tempestade/pescador que destoam da sofisticação limpa de linho/areia dos Hamptons.

### 5.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Tag crítica ausente (GAP nº 1 da categoria)**:
  - **`Coastal Cowgirl` → `Botas Western Cowboy Tradicionais (Bico Fino & Bordados)` (`footwearAndHosiery`)**: a bota cowboy é a peça definidora do estilo e está sem tag; hoje `Coastal Cowgirl` só possui `Espadrille Wedge Sandals` em calçados!
- **Slots completamente vazios**:
  - **`Cabincore` → `bags` (0 peças)**: faltam tags em mochilas de lona/couro rústico ou totes pesadas.
  - **`Bloomcore` → `outerwear` (0 peças)**: falta tag em `Jaqueta Jeans Trucker Clássica` (ou bolero/jaqueta leve) e `eyewear` (0).
  - **`Coconut Girl`, `Mermaidcore`, `Beachcore` → `outerwear` (0 peças)**: embora sejam estilos de verão, o gerador fica sem opção de sobreposição leve (ex.: camisa aberta ou kimono/haori leve de praia).
- **Slots sub-representados com peças existentes que deveriam receber tag**:
  - **`Sea Witch`**: `footwearAndHosiery` possui **apenas 1 item (`Iridescent Fish-Scale Tights`)**, ou seja, **0 sapatos/botas**! Necessita tags em botas/coturnos pretos gastos ou sandálias escuras.
  - **`Coastal Grandmother`**: faltam tags em suéteres de tricô creme/náutico (`Suéter Trançado Fisherman Tradicional`, `Cardigã de Tricô Trançado`) para o clássico suéter amarrado nos ombros.
  - **`Granola`**: `footwearAndHosiery` tem tamancos de cortiça, mas carece de sandália de tiras outdoor (Teva/Chaco).

### 5.3 Materiais e Hardware para Expandir
- **Materiais (`15 de 16` subestilos zerados!)**:
  - Apenas **`Cottagecore`** dá match (`Linho Cru / Washed Linen`). Todos os outros **15 subestilos** (`Boho Chic`, `Mori Kei`, `Coastal Grandmother`, `Goblincore`, `Fairycore`, `Forestcore`, `Granola`, `Farmcore`, `Bloomcore`, `Cabincore`, `Coastal Cowgirl`, `Coconut Girl`, `Mermaidcore`, `Beachcore`, `Sea Witch`) retornam **`Materiais (0)`**.
- **Hardware (`16 de 16` subestilos zerados!)**:
  - **100% da Categoria 05** retorna **`Hardware (0)`** (faltam perfis de madeira, latão envelhecido, madrepérola, prata oxidada e corda/couro trançado).


---

## 6. Categoria 06 — Futurista & Tecnológica

### 6.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 06 contempla apenas `['cyberpunk', 'techwear', 'steampunk', 'y3k', 'sci-fi', 'futurista']`. Ficam **de fora (10 de 13 subestilos)**: `Vaporwave`, `Solarpunk`, `Chromecore`, `Cybercore`, `Atompunk`, `Dieselpunk`, `Biopunk`, `Space Age`, `Industrial Fashion` e `Post-Apocalyptic`.

### 6.1 Tags Erradas para Remover
- **`Steampunk` & `Post-Apocalyptic`**:
  - `Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)` (`bottoms`) — peça literal de fantasia bárbara/medieval de RPG, fora do guarda-roupa Steampunk vitoriano e insuficiente como única calça/parte de baixo vestível de Post-Apocalyptic.
- **`Solarpunk`**:
  - `Biohazard Coverall Jumpsuit` (`bottoms`) — estética de risco biológico/tóxico conflita diretamente com a utopia ecológica limpa e solar do Solarpunk.
- **`Dieselpunk`**:
  - `Mini Top Hat with Lace & Roses` (`headwear`) e `Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)` (`baseLayer`) — peças vitorianas do século XIX (`Steampunk`), incompatíveis com o período entre-guerras (1920–45) do Dieselpunk.
- **`Vaporwave`**:
  - `Round Tinted Hippie Sunglasses` (`eyewear`) — estética hippie anos 70 em vez de óculos geométricos 80s/90s.
  - `Iridescent Scale Crop Top` (`baseLayer`) e `Iridescent Fish-Scale Tights` (`footwearAndHosiery`) — peças de sereia (`Mermaidcore`) fora do código Vaporwave.
- **`Biopunk`**:
  - `Leather Aviator Flight Cap` (`headwear`) — chapéu de aviador retrô sem ligação com biotecnologia/laboratório orgânico.

### 6.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Slots completamente vazios**:
  - **`Post-Apocalyptic` → `midlayer` (0 peças) e `baseLayer` (0 peças)**: o subestilo não possui nenhuma camisa, regata, segunda pele ou malha para usar por baixo do sobretudo!
  - **`Steampunk` → `outerwear` (0 peças) e `gloves` (0 peças)**: faltam tags em sobretudos/capas/dusters e luvas de couro ou renda sem dedos.
  - **`Cyberpunk` → `midlayer` (0 peças)**: falta tag em hoodies técnicos, coletes ou segundas peles (`Mesh Long-Sleeve Layering Top`).
  - **`Atompunk` → `outerwear` (0 peças)**: falta jaqueta ou trench retrô-espacial.
  - **`Space Age` → `accessories` (0 peças)**: faltam brincos geométricos/órbita e cintos largos.
  - **`Industrial Fashion` → `headwear` (0 peças)**: falta tag em boné tático ou balaclava (`Boné de Patrulha Militar / Field Cap`, `Balaclava Técnica Tática`).
- **Tags faltantes em peças existentes**:
  - **`Cyberpunk`**: `footwearAndHosiery` só tem `Metallic Platform Boots` — adicionar tag em `Coturno Militar de Combate 14 Ilhoses` ou `Coturno Punk / Grunge Industrial`.
  - **`Dieselpunk`**: `footwearAndHosiery` só tem `Victorian Button Ankle Boots` (vitoriana!) — adicionar tag em `Coturno Militar de Combate 14 Ilhoses` ou `Wheat Nubuck Work Boots`.

### 6.3 Materiais e Hardware para Expandir
- **Materiais (`12 de 13` subestilos zerados)**:
  - Apenas **`Cyberpunk`** dá match (`Nylon Ripstop 3L com Membrana Impermeável`). Todos os outros **12 subestilos** retornam **`Materiais (0)`**.
- **Hardware (`11 de 13` subestilos zerados)**:
  - Apenas **`Cyberpunk`** e **`Industrial Fashion`** dão match (`Tático & Futurista (Fidlock / Quick-Release)`). Todos os outros **11 subestilos** retornam **`Hardware (0)`** — inclusive **`Steampunk`** e **`Dieselpunk`**, que precisam urgentemente de perfil de latão, cobre e engrenagens.


---

## 7. Categoria 07 — Retrô, Vintage & Histórica

### 7.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 07 contempla apenas `['vintage', 'rockabilly', '70s hippie', 'mod 60s', 'victorian-inspired', 'americana', 'retro']`. Ficam **de fora (9 de 14 subestilos)**: `80s Glam`, `90s Minimalism`, `Regencycore`, `Rococore`, `Edwardian`, `Pin-Up`, `Old Hollywood Glamour`, `Westerncore` e `Vintage Workwear`.
- **Poluição de `Vintage Workwear` por peças culinárias**: o subestilo `Vintage Workwear` está puxando 6 itens de cozinha (`Classic Chef Toque`, `Heat-Resistant Kitchen Gloves`, `Canvas Knife Roll Bag`, `Double-Breasted Chef Jacket`, `Checkered Chef Pants`, `Slip-Resistant Kitchen Clogs`) — seja por tag compartilhada incorretamente ou colisão com `Workwear` no item.

### 7.1 Tags Erradas para Remover
- **`Vintage Workwear`**:
  - `Classic Chef Toque` (`headwear`), `Heat-Resistant Kitchen Gloves` (`gloves`), `Canvas Knife Roll Bag` (`bags`), `Double-Breasted Chef Jacket` (`midlayer`), `Checkered Chef Pants` (`bottoms`), `Slip-Resistant Kitchen Clogs` (`footwearAndHosiery`) — uniforme de Chef de Cozinha moderno, nada a ver com *Vintage Workwear* fabril/ferroviário dos anos 30.
- **`80s Glam`**:
  - `Terry Cloth Headband` (`headwear`), `Terry Wristbands` (`gloves`), `Retro Tennis Tank` (`baseLayer`) — peças de aeróbica/tênis anos 80 (`Tenniscore` / `80s Workout`), incompatíveis com o glamour noturno *Dynasty* do `80s Glam`.
- **`Rockabilly`**:
  - `Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)` (`bottoms`) — calça boca de sino dos anos 70, oposta à silhueta dobrada/cigarrete dos anos 50.
  - `Chaps de Couro Biker / Western (Perneiras Abertas)` (`bottoms`) — peça de montaria western/biker extrema.
- **`Victorian-Inspired`**:
  - `Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)` (`baseLayer`) — contém engrenagens (`Steampunk`), destoando do vitoriano histórico puro.
- **`Regencycore`**:
  - `Corset Gothic Victorian (Overbust Brocado)` e `Blusa Vitoriana Clássica (Victorian Revival)` (`baseLayer`) — anacronismo histórico (Regency é 1811–1820 com cintura império logo abaixo do busto, não espartilho vitoriano apertado).
  - `Pumpkin Knee Breeches` (`bottoms`) — peça renascentista/masculina fora da estética Regência feminina.
- **`Rococore`**:
  - `Bouclé Tweed Jacket` (`outerwear`) — casaquinho Chanel do século XX, anacrônico para Rococó do séc. XVIII.
  - `Pillbox Hat with Netted Veil` (`headwear`) — chapéu dos anos 1950–60.
- **`Mod 60s`**:
  - `Sailor Collar Seifuku Blouse` (`midlayer`) e `Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)` (`bottoms`) — uniforme escolar japonês/Dark Academia fora do Mod britânico anos 60.
- **`Pin-Up`**:
  - `White Go-Go Boots` (`footwearAndHosiery`) — bota dos anos 60 (`Mod 60s` / `Space Age`), anacrônica para Pin-Up dos anos 40–50.
- **`Old Hollywood Glamour`**:
  - `Shoulder-Pad Power Blouse` (`midlayer`) — ombreiras corporativas dos anos 80.
  - `High-Waist Capri Pants` (`bottoms`) — peça casual diurna anos 50/60, fora da gala noturna Old Hollywood.

### 7.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Slots completamente vazios**:
  - **`90s Minimalism` → `outerwear` (0 peças)**: adicionar tag em blazers retos minimalistas (`Blazer Soft Desestruturado`, `Trench Coat Clássico`).
  - **`Victorian-Inspired` → `outerwear` (0 peças)**: falta sobretudo vitoriano/capa de lã.
  - **`Regencycore` → `outerwear` (0 peças)**: falta casaco curto *Spencer* / *Pelisse* (e falta tag em `Luvas de Gala / Opera Gloves Longas`).
  - **`Edwardian` → `baseLayer` (0 peças) e `outerwear` (0 peças)**: além disso, `bottoms` tem apenas 1 peça masculina (`Pumpkin Knee Breeches`), faltando saia/vestido Edwardiano!
  - **`Mod 60s` → `bags` (0 peças)**: faltam bolsas estruturadas pequenas anos 60.
  - **`Pin-Up` → `outerwear` (0 peças) e `midlayer` (0 peças)**: falta cardigã cropped na cintura / bolero anos 50.
- **Tags faltantes em peças existentes**:
  - **`Regencycore`**: adicionar tag em `Luvas de Gala / Opera Gloves Longas` (`gloves`).
  - **`Americana` & `Westerncore` & `Rockabilly`**: faltam calças jeans clássicas (reta/bootcut/cuffed) no slot `bottoms`.

### 7.3 Materiais e Hardware para Expandir
- **Materiais (`11 de 14` subestilos zerados)**:
  - Apenas **`70s Hippie`** (`Veludo Cotelê`), **`90s Minimalism`** (`Cetim Charmeuse de Seda`) e **`Mod 60s`** (`Verniz Preto Líquido`) dão match. Os outros **11 subestilos** estão com `Materiais (0)`.
- **Hardware (`14 de 14` subestilos zerados)**:
  - **100% da Categoria 07** retorna **`Hardware (0)`** (faltam perfis de pérola/camafeu/ouro antigo para Vitoriano/Regency/Rococó/Old Hollywood, latão de fivelas para Westerncore/Workwear e prata/cromado vintage para Rockabilly/80s Glam).


---

## 8. Categoria 08 — Esportiva & Atividades

### 8.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 08 contempla `['gorpcore', 'tenniscore', 'workwear', 'military', 'militarycore', 'bikercore', 'gymcore', 'climbercore', 'athleisure', 'sportswear', 'pilates princess']`. Ficam **de fora (5 de 13 subestilos)**: `Equestrian`, `Surfcore`, `Ski Bunny`, `Fisherman Aesthetic` e `Chefcore`.
- **Match perdido em `Fisherman Aesthetic`**: o item `Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)` possui "Fisherman" no nome, mas **não dá match** com o subestilo `Fisherman Aesthetic` por falta da tag no array `styles`.

### 8.1 Tags Erradas para Remover
- **`Workwear`**:
  - `Classic Chef Toque` (`headwear`), `Heat-Resistant Kitchen Gloves` (`gloves`), `Canvas Knife Roll Bag` (`bags`), `Double-Breasted Chef Jacket` (`midlayer`), `Checkered Chef Pants` (`bottoms`), `Slip-Resistant Kitchen Clogs` (`footwearAndHosiery`) — peças culinárias exclusivas de `Chefcore` que estão poluindo `Workwear` (e `Vintage Workwear`).
- **`Fisherman Aesthetic`**:
  - `Sailor Collar Seifuku Blouse` (`midlayer`) — uniforme escolar japonês, sem relação com pescador atlântico.
  - `Linen Drawstring Shorts` e `Board Shorts` (`bottoms`) — bermudas de verão/surf incompatíveis com clima frio/chuvoso de porto.
  - `Shell & Puka Necklace` (`accessories`) — colar de surfista tropical.
- **`Pilates Princess`**:
  - `Neon Spandex Leggings` (`bottoms`) — cores neon anos 80 conflitam diretamente com a paleta pastel/neutra suave do estilo.
- **`Equestrian`**:
  - `Felt Cowboy Hat` (`headwear`) e `Fringed Suede Saddle Bag` (`bags`) — estética western/boho americana em vez de hipismo clássico inglês.
- **`Gymcore`**:
  - `Baggy Jorts (Bermuda Jeans Larga)` (`bottoms`) — bermuda jeans pesada inadequada para treino/academia.
- **`Athleisure`**:
  - `Mochila Tática Militar MOLLE Assault Pack` (`bags`) — mochila militar pesada demais para estética *clean athleisure*.
- **`Surfcore`**:
  - `Terry Wristbands` (`gloves`) — munhequeira de tênis/academia.

### 8.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Slots completamente vazios**:
  - **`Militarycore` → `midlayer` (0 peças) e `baseLayer` (0 peças)**: faltam tags em camisetas básicas/henley (`Waffle Henley Long-Sleeve`, `Regata Canelada Clássica`) e suéteres/flanelas oliva; além disso, `bottoms` tem apenas `High-Waist Pleated Aviator Trousers` (falta calça cargo militar!).
  - **`Equestrian` → `midlayer` (0 peças), `baseLayer` (0 peças) e `eyewear` (0 peças)**: faltam tags em blusas sociais/gola alta (`Blusa de Gola Alta Ajustada (Turtleneck)`, `Classic Piqué Polo`) e falta blazer de montaria.
  - **`Bikercore` → `midlayer` (0 peças) e `bags` (0 peças)**: faltam moletons/segundas peles escuras e mochila/bolsa de couro.
  - **`Ski Bunny` → `baseLayer` (0 peças)**: falta tag em `Blusa de Gola Alta Ajustada (Turtleneck)` ou segunda pele térmica.
  - **`Pilates Princess` → `outerwear` (0 peças)**: falta jaqueta cropped/trench leve ou puffer pastel.
  - **`Surfcore` & `Chefcore` → `outerwear` (0 peças)**: falta camada externa casual pós-atividade.
  - **`Athleisure` & `Gymcore` → `accessories` (0 peças)**: faltam tags em `Minimal Dial Wristwatch` / smartwatch ou fones.
- **Tag crítica ausente em peça existente**:
  - **`Fisherman Aesthetic`**: adicionar tag em `Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)` (`midlayer`).

### 8.3 Materiais e Hardware para Expandir
- **Materiais (`12 de 13` subestilos zerados)**:
  - Apenas **`Workwear`** dá match (`Veludo Cotelê`). Todos os outros **12 subestilos** retornam **`Materiais (0)`**.
- **Hardware (`12 de 13` subestilos zerados)**:
  - Apenas **`Bikercore`** dá match (`Punk, Biker & Industrial Pesado` e `Rebites, Tachas & Spikes`). Todos os outros **12 subestilos** retornam **`Hardware (0)`**.


---

## 9. Categoria 09 — Maximalista & Cores Vivas

### 9.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **CRÍTICO — Categoria 09 não possui fallback em `applySubstyle()` (`src/components/Wardrobe.tsx`)**: nos `else if` das linhas 294–312, o código salta diretamente da Categoria 08 (`'Esportiva' || 'Atividades'`) para a Categoria 10 (`'Japonesa' || 'Asiática'`). **Não existe bloco `else if (cat.includes('Maximalista') || cat.includes('Cores Vivas'))`**! Como resultado, qualquer slot sem `directMatches` (como `outerwear` em `Monochrome` e `Cluttercore`, ou `gloves` em 7 subestilos) retorna `null` sem fallback de categoria.

### 9.1 Tags Erradas para Remover
- **Nenhuma tag gravemente incompatível** foi encontrada na Categoria 09 (o acervo desta categoria é bastante coerente com as propostas de cada subestilo). Pequenos ajustes opcionais:
  - `Barbiecore`: `Woven Raffia Bucket Bag` funciona apenas para vertente praia (*Malibu*), sendo menos alinhado ao glam rosa-vinil padrão.
  - `Dark Luxury`: `Faux Fur Trapper Hat` (`headwear`) é muito esportivo/inverno (*Ski Bunny*) para uma estética de luxo noturno.

### 9.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **Slots completamente vazios**:
  - **`Monochrome` → `outerwear` (0 peças)**: adicionar tag em `Blazer Soft Desestruturado (Soft Blazer)` e `Trench Coat Clássico`.
  - **`Cluttercore` → `outerwear` (0 peças) e `eyewear` (0 peças)**: falta adicionar tag em `Jaqueta Jeans Customizada com Patches (Embellished Denim)` (já existe no acervo para `Maximalism`!) e em óculos divertidos/retrô.
  - **`Dopamine Dressing`, `Monochrome`, `Candycore`, `Rainbowcore`, `Cluttercore`, `Brat`, `Color Blocking` → `gloves` (0 peças)**.
- **Slots com apenas meia-calça (0 sapatos/tênis)**:
  - **`Rainbowcore`**, **`Cluttercore`** e **`Color Blocking`**: `footwearAndHosiery` possui **apenas `Rainbow Striped Knee Socks`** (0 calçados!). Adicionar tags em `Pastel Platform Sneakers`, `Chunky Platform Sandals` ou `Minimal White Court Sneakers`.
- **Tags faltantes em peças existentes**:
  - **`Color Blocking`**: adicionar tag em `Corta-Vento Retrô Colorblock 80s/90s` e `Harrington Color-block Retrô Sportswear` (`outerwear`) + `Jaqueta Track Jacket Retro Sportswear` (`midlayer`).
  - **`Texture Mixing`**: adicionar tags em peças de **couro, cetim e renda** já existentes (ex.: `Jaqueta Biker Perfecto Clássica`, `Satin Halter Top`, `Lace-Trim Silk Camisole`, `Sheer Organza Blouse`, `Faux Leather Mini Skirt`).
  - **`Brat`**: adicionar tag em `Jaqueta Biker Oversized Dark (Distressed Leather)` ou `Jaqueta Biker Perfecto Clássica` (`outerwear`).

### 9.3 Materiais e Hardware para Expandir
- **Materiais (`11 de 11` subestilos zerados — 100%)**:
  - Todos os **11 subestilos** da Categoria 09 retornam **`Materiais (0)`** (nem `Barbiecore`, `Dark Luxury`, `Monochrome` ou `Texture Mixing` têm materiais compatíveis!).
- **Hardware (`11 de 11` subestilos zerados — 100%)**:
  - Todos os **11 subestilos** retornam **`Hardware (0)`**.


---

## 10. Categoria 10 — Moda Japonesa & Asiática

### 10.0 Bugs de Código e Fallback (`Wardrobe.tsx`)
- **Subestilos órfãos no fallback de `applySubstyle()` (`src/components/Wardrobe.tsx`)**: o fallback da Categoria 10 contempla apenas `['kogal', 'jirai kei', 'acubi style', 'harajuku', 'ouji', 'gothic lolita']`. Ficam **de fora (6 de 11 subestilos)**: `Gyaru`, `Hime Gyaru`, `Korean Minimalist`, `Mizuiro`, `Ulzzang` e `K-Fashion Streetwear`.
- **Colisão por substring entre `Gyaru` e `Hime Gyaru`**: como a filtragem usa `.includes('gyaru')`, o subestilo `Gyaru` herda automaticamente todas as peças exclusivas de `Hime Gyaru` (`Corset Romântico Rococó`, `Saia de Tule Lolita Bell-Shaped`, `Mini Top Hat with Lace & Roses`, `Rocking Horse Platform Shoes`).

### 10.1 Tags Erradas para Remover
- **`Ouji Fashion`**:
  - `Pinafore Jumper Dress` (`bottoms`) — vestido feminino de alças em um subestilo especificamente de bermuda/príncipe (`Boystyle`).
- **`Mizuiro`**:
  - `Modern Hanbok Jeogori Top` (`midlayer`) — peça tradicional coreana (`Hanbok`) em uma subcultura japonesa de Akihabara/Shinjuku (`Mizuiro Kaiwai`).
- **`Ulzzang` & `K-Fashion Streetwear`**:
  - `Sailor Seifuku Camisole` (`baseLayer`) — uniforme escolar japonês (*Seifuku*) marcado em estilos urbanos coreanos.
- **`Acubi Style`**:
  - `Modern Hanbok Jeogori Top` e `Haori Open-Front Kimono Jacket` (`midlayer`) — peças tradicionais históricas destoam do minimalismo Y2K urbano contemporâneo de Seul.
- **`Hime Gyaru`**:
  - `Velour Zip Tracksuit Top` (`midlayer`) e `Velour Low-Rise Track Pants` (`bottoms`) — conjunto esportivo *tracksuit* conflita com a estética aristocrática de princesa.

### 10.2 Tags Faltantes em Peças Existentes & Slots Vazios
- **BUG CRÍTICO — Slot `bottoms` zerado**:
  - **`Harajuku Street` → `bottoms` (0 peças)**: não existe nenhuma calça, saia ou vestido marcado para `Harajuku Street`! Adicionar tags em `Calça Cargo Balão / Parachute Pants`, `Layered Pastel Tutu Mini Skirt`, `Minissaia Plissada Y2K Low-Rise`, `Patchwork Maxi Skirt` e `Super Wide-Leg Jeans`.
- **Gap crítico de peça-assinatura em `Kogal`**:
  - **`Kogal` → `bottoms`**: possui apenas `Pinafore Jumper Dress`! Faltam tags urgentes em **`Minissaia Plissada Colegial (Pleated Tennis Skirt)`** e **`Minissaia Plissada Y2K Low-Rise (Box Pleats)`** para parear com `Slouch Loose Socks`.
- **Outros slots vazios e tags faltantes**:
  - **`Jirai Kei` → `outerwear` (0 peças)**: falta casaco curto escuro com laços/pele falsa.
  - **`Ouji Fashion` → `outerwear` (0 peças), `baseLayer` (0 peças), `eyewear` (0 peças)**: faltam capa/fraque e segunda pele/camisa base.
  - **`Acubi Style` → `footwearAndHosiery`**: só tem `Split-Toe Tabi Boots`; adicionar tags em `Chunky Dad Sneakers` e `Tênis Chunky Skate Anos 2000`.
  - **`Mizuiro`**: `accessories` = 0; `bottoms` só tem `Super Wide-Leg Jeans` (adicionar `Minissaia Plissada Colegial` e `Meias 3/4 Brancas Colegiais`).
  - **`Ulzzang`**: `accessories` = 0; adicionar tags em `Moletom Canguru Boxy`, `Minissaia Plissada Colegial`.
  - **`K-Fashion Streetwear`**: adicionar tags em `Moletom Canguru Boxy`, `Calça Cargo Balão / Parachute Pants`, `Jaqueta Varsity Oversized Hip-Hop` e `Puffer Oversized Streetwear`.

### 10.3 Materiais e Hardware para Expandir
- **Materiais (`11 de 11` subestilos zerados — 100%)**:
  - Todos os **11 subestilos** da Categoria 10 retornam **`Materiais (0)`**.
- **Hardware (`11 de 11` subestilos zerados — 100%)**:
  - Todos os **11 subestilos** retornam **`Hardware (0)`**.
