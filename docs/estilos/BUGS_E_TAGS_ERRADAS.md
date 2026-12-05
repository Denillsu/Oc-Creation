# 🐞 Bugs & Tags Erradas — Guarda-roupa OC Forge

> **Arquivo vivo.** Registre aqui todo bug, tag incorreta, duplicata ou conflito encontrado durante a auditoria de moda. Atualize a coluna **Status** e o **log** ao rodar cada categoria.
>
> Escopo inicial: **Categoria 01 — Moda Urbana & Streetwear** (4 sub-estilos pesquisados: Streetwear, Y2K, Gorpcore, Techwear).

---

## 📊 Progresso da auditoria

| Categoria | Sub-estilos | Analisada? | Bugs registrados | Última atualização |
|---|---|---|---|---|
| 01 — Moda Urbana & Streetwear | 15 | ✅ Parcial (4/15) | 34 | 2026-12-05 |
| 02 — Elegante & Sofisticada | 13 | ✅ 13/13 concluída | 47 | 2026-12-05 |
| 03 — Romântica, Delicada & Fofa | 16 | ✅ 16/16 concluída | 50 | 2026-12-05 |
| 04 — Gótica, Punk & Alternativa | 14 | ✅ 14/14 concluída | 54 | 2026-12-05 |
| 05 — Natural, Campestre & Boêmia | 16 | ⬜ Não | 0 | — |
| 06 — Futurista & Tecnológica | 13 | ⬜ Não | 0 | — |
| 07 — Retrô, Vintage & Histórica | 14 | ⬜ Não | 0 | — |
| 08 — Esportiva & Atividades | 13 | ⬜ Não | 0 | — |
| 09 — Maximalista & Cores Vivas | 11 | ⬜ Não | 0 | — |
| 10 — Moda Japonesa & Asiática | 11 | ⬜ Não | 0 | — |

**Legenda de status:** `🔴 Aberto` · `🟡 Em discussão` · `✅ Corrigido` · `⚪ Não é bug (legítimo)`

---

## A. Bugs estruturais (afetam todas as categorias)

| ID | Bug | Evidência | Severidade | Status |
|---|---|---|---|---|
| A1 | **Hiper-categorização** — média de 6,35 estilos por peça; 56 peças com 11+ tags; máximo 16. O filtro por estilo perde poder discriminatório. | 3.137 tags / 494 peças | 🔴 | 🔴 Aberto |
| A2 | **Falta peso de tag** (primária vs. secundária) — toda tag vale igual no gerador. | `Beaded Charm Bracelet Stack` aparece em 16 looks | 🔴 | 🔴 Aberto |
| A3 | **11 peças órfãs** sem nenhum estilo (7 materiais + 4 ferragens) — nunca aparecem em buscas. | Ver lista A3 abaixo | 🟠 | 🔴 Aberto |
| A4 | **Conflitos de estilos opostos** na mesma peça por excesso de tags neutras. | Ver tabela C abaixo | 🟠 | 🔴 Aberto |

### A3 — Peças órfãs (0 estilos)

| Peça | Camada | Tag sugerida | Status |
|---|---|---|---|
| Linho Cru / Washed Linen | materials | Natural, Boho Chic, Coastal Grandmother, Old Money | 🔴 Aberto |
| Lã Batida & Tweed Donegal | materials | Old Money, Dark Academia, Heritage Style, Preppy | 🔴 Aberto |
| Verniz Preto Líquido (Patent Leather) | materials | Punk, Cyber Goth, McBling, Office Siren | 🔴 Aberto |
| Nylon Ripstop 3L com Membrana Impermeável | materials | Gorpcore, Techwear, Outdoor | 🔴 Aberto |
| Veludo Cotelê (Wide-Wale Corduroy) | materials | Dark Academia, 70s Hippie, Workwear, Cottagecore | 🔴 Aberto |
| Lã Fria Tropical (Super 120s) | materials | Old Money, Quiet Luxury, Corporate Chic, Corporate Siren | 🔴 Aberto |
| Cetim Charmeuse de Seda | materials | Elegante, Coquette, Y2K Boudoir, Old Hollywood | 🔴 Aberto |
| Punk, Biker & Industrial Pesado | hardware | Punk, Biker, Cyber Goth, Rivethead | 🔴 Aberto |
| Tático & Futurista (Fidlock / Quick-Release) | hardware | Techwear, Gorpcore, Militarycore | 🔴 Aberto |
| Rebites, Tachas & Spikes Rebitados | hardware | Punk, Goth, Biker, Street Goth | 🔴 Aberto |
| Alfaiataria Nobre, Vintage & Discreta | hardware | Old Money, Quiet Luxury, Heritage, Corporate | 🔴 Aberto |

---

## B. Tags erradas por peça — Categoria 01

### B1. Hiper-categorização (top offenders)

| ID | Peça | # tags | Tags problemáticas (amostra) | Ação sugerida | Status |
|---|---|---|---|---|---|
| B1-01 | Beaded Charm Bracelet Stack | 16 | Y2K, Coconut Girl, Beachcore, Surfcore, Boho Chic, Decora Kei, Scene, Harajuku, Candycore, Rainbowcore, Cluttercore, Kogal, Gyaru, Soft Girl, Fairy Kei, Larme Kei | Reduzir a ≤5 (ex.: Y2K, Fairy Kei, Candycore, Soft Girl, Larme Kei) | 🔴 Aberto |
| B1-02 | Chunky Stainless Chain & Pendant | 15 | Hypebeast, Streetwear, Streetwear Japonês, Skater, Y2K, **Techwear** (ver B4-01) | Reduzir a ≤5; remover Techwear | 🔴 Aberto |
| B1-03 | Pearl Strand Necklace | 15 | Gyaru, Old Money, Coquette, ... | Reduzir a ≤5 (Gyaru, Old Money, Coquette, Classic) | 🔴 Aberto |
| B1-04 | Crochet Granny Cardigan | 15 | Cottagecore, Boho, Fairy Kei, Mori Kei, Decora, Soft Girl, ... | Reduzir a ≤5 | 🔴 Aberto |
| B1-05 | Oversized Linen Button-Up Shirt | 14 | **Punk + Old Money + Quiet Luxury + Preppy** (ver C1) | Reduzir a ≤5; remover Punk | 🔴 Aberto |
| B1-06 | Velvet Choker with Pendant | 14 | Gothic, Coquette, Goth, Y2K, ... | Reduzir a ≤5 | 🔴 Aberto |
| B1-07 | Boxy Slogan Graphic Tee | 14 | Streetwear, Skate Punk, Grunge, Emo, Scene, Y2K, Harajuku... | Reduzir a ≤5 (Streetwear, Skate Punk, Grunge, Harajuku) | 🔴 Aberto |
| B1-08 | Minimal Dial Wristwatch | 14 | Normcore, Old Money, Techwear, ... | Reduzir a ≤5 | 🔴 Aberto |
| B1-09 | Puff-Sleeve Ribbon Blouse | 14 | Coquette, Romantic, Larme Kei, ... | Reduzir a ≤5 | 🔴 Aberto |
| B1-10 | Skinny Silk Necktie | 14 | Old Money, Office Siren, Gothic Lolita, ... | Reduzir a ≤5 | 🔴 Aberto |
| B1-11..25 | Knit Sweater Vest, Peter Pan Collar Blouse, Studded & Chained Belt, Round Tinted Hippie Sunglasses, Pastel Ruffle Camisole, Wide-Brim Straw Sun Hat, Crochet Fingerless Gloves, Crystal Pendant Necklace, Leather Belt with Statement Buckle, Coffin-Shaped Chain Bag, Silk Neck Scarf, Stacked Statement Rings, Ribbon Bow Tie, Leather Wrist Cuff, Long Plaid Wool Scarf | 12–13 cada | Excesso genérico | Reduzir a ≤5 | 🔴 Aberto |

### B2. Streetwear — tags indevidas

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| B2-01 | Sailor Seifuku Camisole | Streetwear | Moda Japonesa / Gyaru / Kogal | 🔴 Aberto |
| B2-02 | Haori Open-Front Kimono Jacket | Streetwear | Moda Japonesa (Ura-Harajuku) | 🔴 Aberto |
| B2-03 | Modern Hanbok Jeogori Top | Streetwear | Moda Coreana / K-Fashion | 🔴 Aberto |
| B2-04 | Insulated Ski Salopettes | Streetwear | Esportiva / Ski (ver B4-04) | 🔴 Aberto |
| B2-05 | Checkered Chef Pants | Streetwear | Esportiva / Chefcore | 🔴 Aberto |
| B2-06 | Calça Jeans Reta Normcore Anos 90 | Streetwear + Normcore | Normcore (remover Streetwear) | 🟡 Em discussão |

### B3. Y2K — tags indevidas

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| B3-01 | Sling Bag Transversal Modular Techwear | Y2K | Techwear | 🔴 Aberto |
| B3-02 | Pochete Tática / Belt Bag Utilitária | Y2K | Gorpcore / Techwear | 🔴 Aberto |
| B3-03 | Saia Cargo Utilitária Gorpcore / Techwear | Y2K | Gorpcore / Techwear | 🔴 Aberto |
| B3-04 | Triangle Bikini Top | Y2K | Beachcore / Surfcore | 🔴 Aberto |
| B3-05 | High-Waist Bikini Bottom | Y2K | Beachcore / Surfcore | 🔴 Aberto |
| B3-06 | Split-Toe Tabi Boots | Y2K | Moda Japonesa / Vanguarda | 🔴 Aberto |
| B3-07 | Shearling Mini Boots | Y2K | Retrô / Athleisure | 🟡 Em discussão |
| B3-08 | Tênis Retrô de Corrida Runner | Y2K | Retrô / Athleisure | 🟡 Em discussão |

### B4. Gorpcore / Techwear — tags indevidas

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| B4-01 | Chunky Stainless Chain & Pendant | **Techwear** | Remover (é Streetwear/Goth — techwear pede joias mínimas) | 🔴 Aberto |
| B4-02 | Pastel Surgical Face Mask | **Techwear** | Y2K / Scene (o `Half-Face Filter Respirator` já é o techwear) | 🔴 Aberto |
| B4-03 | Mirrored Ski Goggles | Gorpcore + Techwear | Esportiva / Ski (há `Goggles de Proteção Industrial` p/ techwear) | 🔴 Aberto |
| B4-04 | Insulated Ski Salopettes | Streetwear + Gorpcore + Techwear | Esportiva / Ski | 🔴 Aberto |
| B4-05 | Bomber MA-1 Militar Clássico | Gorpcore | Militarycore (adjacente, remover tag primária) | 🟡 Em discussão |
| B4-06 | Parka Military Fishtail (M-51 Mod) | Gorpcore | Militarycore | 🟡 Em discussão |
| B4-07 | Moon Boots / Snow Boots | Gorpcore | Esportiva / Ski | 🟡 Em discussão |
| B4-08 | Approach Climbing Shoes | Gorpcore | Esportiva / Escalada | 🟡 Em discussão |
| B4-09 | Insulated Ski Gloves | Gorpcore | Esportiva / Ski | 🟡 Em discussão |
| B4-10 | Yellow Oilskin Slicker | Gorpcore | Fisherman / Workwear | 🟡 Em discussão |
| B4-11 | Tênis de Trilha Salomon | Techwear | Manter só como **secundária** (é tag emprestada do Gorpcore) | 🟡 Em discussão |

---

## C. Conflitos de estilo (mesma peça, estilos opostos)

| ID | Combinação | Peças | Veredito | Status |
|---|---|---|---|---|
| C1 | Punk + Old Money | Wide-Brim Straw Sun Hat, Óculos com Armação Metálica Redonda Vintage, Oversized Linen Button-Up Shirt | ❌ Erro — peças neutras super-tagueadas | 🔴 Aberto |
| C2 | Punk + Quiet Luxury | Óculos Redondos Vintage, Oversized Linen Button-Up, Flowy Linen Wide-Leg Pants | ❌ Erro | 🔴 Aberto |
| C3 | Punk + Preppy | Minissaia Plissada Colegial | 🟡 "Preppy punk" existe, mas esta é colegial comum | 🟡 Em discussão |
| C4 | Maximalism + Normcore | Classic Wayfarer Sunglasses | ❌ Erro — Wayfarer é atemporal | 🔴 Aberto |
| C5 | Gothic + Coquette (6 peças) | Corset, Tule Lolita, Mary Jane, Luvas de Gala, Meias de Renda... | ⚪ **Legítimo** — é Gothic Lolita | ⚪ Não é bug |
| C6 | Gothic + Soft Girl (3) | Luvas de Gala, Mary Jane, Meias de Renda | ⚪ Legítimo em Lolita | ⚪ Não é bug |
| C7 | Gyaru + Old Money (4) | Pearl Hair Pins, Quilted Chain-Strap Bag, Cropped Pearl-Button Cardigan, Pearl Strand Necklace | ⚪ Legítimo — pérolas atravessam ambos | ⚪ Não é bug |

---

## D. Tags erradas — Categoria 02 (Elegante & Sofisticada)

### D1. Office Siren — 31 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D1-01 | Sapato de Salto Kitten Heel / Luís XV Rococó | Office Siren | Rococó / Princesscore (office siren pede scarpin de bico fino) | 🔴 Aberto |
| D1-02 | Blazer Cropped Contemporâneo | Office Siren | Contemporâneo / Y2K (alfaiataria cropped ≠ power blazer) | 🟡 Em discussão |
| D1-03 | Trench Coat Cropped Urbano | Office Siren | Contemporâneo / Y2K | 🟡 Em discussão |

### D2. Old Money — 60 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D2-01 | Vestido de Baile Dramático de Alta-Costura (Ball Gown) | Old Money | Princesscore / Old Hollywood / Regencycore (old money é discreto) | 🔴 Aberto |
| D2-02 | Bomber de Couro Elegante | Old Money | Mob Wife / Rock chic | 🟡 Em discussão |
| D2-03 | Jaqueta Biker Minimalista | Old Money | Mob Wife / Street Goth | 🟡 Em discussão |
| D2-04 | Oversized Linen Button-Up Shirt | Old Money (+ Punk + Quiet Luxury + Preppy) | Reduzir; manter só como neutro (já em B1-05) | 🔴 Aberto |

### D3. Dark Academia — 43 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D3-01 | Chore Jacket Minimalista Contemporânea | Dark Academia | Workwear contemporâneo | 🔴 Aberto |
| D3-02 | Bolsa Crossbody / Messenger Bag de Carteiro | Dark Academia | Streetwear / Utilitário (o estilo pede satchel/doctor bag, que existem) | 🟡 Em discussão |
| D3-03 | Sapato Mary Jane com Salto Bloco e Plataforma | Dark Academia | Gothic / 2000s (dark academia pede Mary Jane chata ou Oxford) | 🟡 Em discussão |
| D3-04 | Meias 3/4 Brancas Colegiais | Dark Academia | Preppy / Coquette | 🟡 Em discussão |

### D4. Quiet Luxury — 56 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D4-01 | Shell Técnica Minimalista Athleisure | Quiet Luxury | Athleisure / Techwear light | 🔴 Aberto |
| D4-02 | Puffer Minimalista Escandinava | Quiet Luxury | Athleisure / Normcore invernal | 🔴 Aberto |
| D4-03 | Cocoon Coat Esculpido Avant-Garde | Quiet Luxury | Vanguarda japonesa (Yohji/Kimheesu Lee) | 🔴 Aberto |
| D4-04 | Split-Toe Tabi Boots | Quiet Luxury | Japonesa / Vanguarda (já em B3-06) | 🔴 Aberto |
| D4-05 | Jorts Jeans de Alfaiataria Moderna | Quiet Luxury | Contemporâneo / Streetwear | 🟡 Em discussão |
| D4-06 | Layered Gold Chain Necklaces | Quiet Luxury | Hypebeast / Y2K (quiet luxury evita acúmulo de joias) | 🟡 Em discussão |
| D4-07 | Tiny Rectangular 90s Sunglasses | Quiet Luxury | Y2K | 🟡 Em discussão |
| D4-08 | Baby Tee Minimalista Lisa | Quiet Luxury | Normcore / Clean Girl | 🟡 Em discussão |

### D5. Preppy — 50 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D5-01 | Thermal Quarter-Zip Fleece | Preppy | Gorpcore | 🔴 Aberto |
| D5-02 | Gola Alta Dark Academia (Tricô Terroso) | Preppy | Dark Academia (manter só como secundária) | 🟡 Em discussão |
| D5-03 | Pinafore Jumper Dress | Preppy | Cottagecore / Retrô (aceitável como secundária) | 🟡 Em discussão |
| D5-04 | Minissaia Plissada Colegial | Preppy + Punk | Preppy (remover Punk — ver C3) | 🟡 Em discussão |
| D5-05 | **Blazer navy com botões de latão** (essencial na ficha) não está tagueado em Preppy | — | Adicionar tag Preppy ao blazer existente, ou criar peça específica | 🔴 Aberto |

### D6. Corporate Chic — 36 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D6-01 | Óculos Tortoiseshell Round Glasses | Corporate Chic | Librarian / Dark Academia | 🟡 Em discussão |
| D6-02 | **Duplicidade estrutural** — Corporate Chic e Office Siren compartilham praticamente todo o acervo (mesma calça de alfaiataria, mesma saia lápis, mesmo blazer, mesma camisa, mesmos sapatos) | — | Diferenciar: Office Siren = sensual/estruturado/2023; Corporate Chic = alfaiataria clássica moderna. Adicionar peças exclusivas p/ cada uma | 🔴 Aberto |
| D6-03 | `Blazer Soft Desestruturado (Soft Blazer)` — essencial na ficha de Corporate Chic, mas só está tagueado em Business Casual | — | Adicionar tag Corporate Chic | 🔴 Aberto |

### D7. Light Academia — 39 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D7-01 | Straw Basket Tote | Light Academia | Cottagecore / Beachcore | 🟡 Em discussão |
| D7-02 | Puff-Sleeve Ribbon Blouse | Light Academia | Coquette / Romântica | 🟡 Em discussão |
| D7-03 | Espadrille Wedge Sandals | Light Academia | Boho / Cottagecore | 🟡 Em discussão |
| D7-04 | Suede Cork-Sole Clogs | Light Academia | Boho / Folk | 🟡 Em discussão |
| D7-05 | **Blazer de linho sem estrutura** (essencial na ficha) não está tagueado em Light Academia | — | Reatribuir `Blazer Soft Desestruturado` também para Light Academia | 🔴 Aberto |

### D8. Mob Wife — 21 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D8-01 | Moon Boots / Snow Boots | Mob Wife | Esportiva / Ski | 🔴 Aberto |
| D8-02 | Beaded Evening Clutch | Mob Wife | Glamour / Festa (mob wife pede bolsa de couro estruturada grande) | 🟡 Em discussão |
| D8-03 | **Calça/legging de couro (essencial)** e **peça de animal print (comum)** não existem tagueadas em Mob Wife | — | Ver peças F2-16 e S2-13 | 🔴 Aberto |

### D9. Clean Girl — 45 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D9-01 | Layered Gold Chain Necklaces | Clean Girl | Hypebeast / Mob Wife (clean girl = brincos argolinha, sem acúmulo) | 🔴 Aberto |
| D9-02 | Stacked Statement Rings | Clean Girl | Mob Wife / Maximalism | 🔴 Aberto |
| D9-03 | Nylon Baguette Shoulder Bag | Clean Girl | Y2K | 🔴 Aberto |
| D9-04 | Yoga Mat Carrier Tote | Clean Girl | Athleisure | 🟡 Em discussão |
| D9-05 | Chunky Dad Sneakers | Clean Girl | Streetwear (o estilo pede white court sneakers, que existem) | 🟡 Em discussão |
| D9-06 | Structured Curved-Brim Ball Cap | Clean Girl | Streetwear | 🟡 Em discussão |
| D9-07 | Shearling Mini Boots | Clean Girl | Y2K | 🟡 Em discussão |

### D10. Librarian Chic — 18 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D10-01 | Ribbon Bow Tie | Librarian Chic | Coquette / Dark Academia | 🟡 Em discussão |
| D10-02 | **Cobertura estrutural** — 18 peças, **zero outerwear e zero base_layer**. É praticamente um subconjunto de Dark Academia sem identidade própria | — | Adicionar cardigã oversized, midi dress e Oxford flats (ver arquivo de peças faltantes) | 🔴 Aberto |
| D10-03 | **Saia midi plissada** (essencial na ficha) não existe — há mini plissada e midi houndstooth, mas não a combinação | — | Ver peça F2-18 | 🔴 Aberto |

### D11. Business Casual — 33 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D11-01 | Leather Belt with Statement Buckle | Business Casual | Punk / Biker (business casual pede cinto discreto) | 🟡 Em discussão |
| D11-02 | Lace-Trim Silk Camisole | Business Casual | Office Siren / Coquette | 🟡 Em discussão |
| D11-03 | Jorts Jeans de Alfaiataria Moderna | Business Casual | Contemporâneo / Smart summer | 🟡 Em discussão |
| D11-04 | **Camisa Oxford button-down despojada** (essencial na ficha) não está tagueada em Business Casual — a que existe é `Camisa Social Office Siren (Slim Fitted)`, sensual demais | — | Adicionar tag Business Casual à Oxford existente em Dark Academia, ou criar versão relaxada | 🔴 Aberto |

### D12. Heritage Style — 44 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D12-01 | Corset Dark Academia (Brocado Sobre Camisa) | Heritage Style | Dark Academia | 🔴 Aberto |
| D12-02 | Jaqueta Varsity / Letterman Tradicional | Heritage Style | Preppy americano (heritage é britânico rural) | 🔴 Aberto |
| D12-03 | Harrington Clássica Mod | Heritage Style | Mod 60s | 🟡 Em discussão |
| D12-04 | Óculos Cat-Eye Glamour Vintage | Heritage Style | Retrô / Old Hollywood | 🟡 Em discussão |
| D12-05 | Blazer Oversized Andrógeno | Heritage Style | Contemporâneo | 🟡 Em discussão |

### D13. Sloane Ranger — 28 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| D13-01 | Quilted Chain-Strap Bag | Sloane Ranger | Chanel / City chic (Sloane pede tote simples ou satchel) | 🟡 Em discussão |
| D13-02 | Oversized Square Sunglasses | Sloane Ranger | 80s / Y2K (Diana usava, mas é tag fraca) | 🟡 Em discussão |

### D14. Conflitos — Categoria 02

| Combinação | Peças | Veredito | Status |
|---|---|---|---|
| Clean Girl + Mob Wife | Layered Gold Chain Necklaces, Stacked Statement Rings | ❌ Erro — minimalismo vs. maximalismo | 🔴 Aberto |
| Quiet Luxury + Hypebeast | Tiny Rectangular Sunglasses, Layered Gold Chain | ❌ Erro | 🔴 Aberto |
| Quiet Luxury + Streetwear | Split-Toe Tabi Boots, Layered Gold Chain | ❌ Erro | 🔴 Aberto |
| Clean Girl + Y2K | 10 peças (Baguette, Ball Cap, Cropped Cardigan, Shearling Mini Boots, etc.) | ❌ Erro — só `Shoulder Bag Compacta` e `Tortoiseshell Claw Clip` são plausíveis | 🔴 Aberto |
| Office Siren + Coquette | Sapato Kitten Heel Luís XV | ❌ Erro | 🔴 Aberto |
| Old Money + Punk | Straw Hat, Óculos Vintage, Linen Shirt | ❌ Erro (já em C1) | 🔴 Aberto |
| Preppy + Punk | Minissaia Plissada Colegial | 🟡 Discutível (já em C3) | 🟡 Em discussão |
| Old Money + Gyaru | 4 peças de pérolas | ⚪ Legítimo (já em C7) | ⚪ Não é bug |

---

## E. Tags erradas — Categoria 03 (Romântica, Delicada & Fofa)

### E1. Coquette — 38 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E1-01 | Stacked Statement Rings | Coquette | Mob Wife / Maximalism | 🔴 Aberto |
| E1-02 | Baby Tee Canelada Y2K | Coquette | Y2K (manter só como secundária) | 🟡 Em discussão |
| E1-03 | Jaqueta Matelassada Cetim Y2K Boudoir | Coquette | Y2K / Boudoir | 🔴 Aberto |
| E1-04 | Corset Estruturado / Espartilho Desossado | Coquette + Punk | Gothic / Romantic Goth (remover Punk) | 🟡 Em discussão |

### E2. Balletcore — 15 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E2-01 | Chiffon Slip Gown | Balletcore | Glamour / Coquette (balletcore pede tutu curto e collants) | 🟡 Em discussão |
| E2-02 | **Cobertura** — 15 peças, **zero outerwear**, 1 accessory, 1 bag | — | Adicionar casaco/wrap de balé e sapatilhas com fita | 🔴 Aberto |

### E3. Fairy Kei — 17 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E3-01 | Tulle Fairy Wings | Fairy Kei + Angelcore + Yume Kawaii + Mori Kei | Manter em Fairy Kei/Angelcore; remover de Mori Kei (não é floresta) | 🟡 Em discussão |
| E3-02 | **Cobertura** — 17 peças, só 1 peça de baixo | — | Adicionar saia skater pastel e camiseta vintage gráfica | 🔴 Aberto |

### E4. Decora Kei — 17 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E4-01 | **Cobertura** — só 1 peça de baixo, nenhum "hair clip set" (assínatura do Decora) | — | Adicionar kit de presilhas/broches e saia tutu em camadas (a tutu já existe) | 🔴 Aberto |
| E4-02 | Intarsia Color-Block Knit Sweater | Decora Kei | Harajuku Street / Academy (é divertido, mas não "decora") | 🟡 Em discussão |

### E5. Princesscore — 16 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E5-01 | Rocking Horse Platform Shoes | Princesscore | Fantasia / Cosplay (é sapato "cavalo de balanço", não realeza) | 🟡 Em discussão |
| E5-02 | **Cobertura** — só 1 base_layer e 1 footwear, nenhum vestido de princesa com corpete | — | Adicionar ball gown com mangas bufantes | 🔴 Aberto |
| E5-03 | Mini Heart-Shaped Bag | Princesscore | Y2K / Lovecore | 🟡 Em discussão |
| E5-04 | **Peças essenciais da ficha existem no acervo mas não estão tagueadas em Princesscore**: `Corset Romântico Rococó`, `Saia de Tule Lolita`, `Luvas de Gala / Opera Gloves Longas`, `Rhinestone Tiara` | — | Adicionar tag Princesscore a essas 4 peças | 🔴 Aberto |

### E6. Gothic Lolita — 25 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E6-01 | Vestido de Baile Dramático de Alta-Costura | Gothic Lolita | Princesscore / Old Hollywood (já em D2-01) | 🔴 Aberto |
| E6-02 | Pumpkin Knee Breeches | Gothic Lolita | Halloween / Cosplay (não é lolita) | 🔴 Aberto |
| E6-03 | Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço) | Gothic Lolita | Jirai Kei (categoria 04/10) | 🔴 Aberto |

### E7. Soft Girl — 37 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E7-01 | Moon Boots / Snow Boots | Soft Girl | Esportiva / Ski | 🔴 Aberto |
| E7-02 | Shearling Mini Boots | Soft Girl | Y2K | 🔴 Aberto |
| E7-03 | Fair Isle Wool Mittens | Soft Girl | Heritage / Nordic | 🟡 Em discussão |
| E7-04 | Crochet Granny Cardigan | Soft Girl + Punk | Cottagecore (remover Punk) | 🟡 Em discussão |
| E7-05 | `Vestido Romântico Campestre Milkmaid` — citado na ficha Soft Girl, mas só tagueado em Mori Kei/Cottagecore | — | Adicionar tag Soft Girl | 🟡 Em discussão |

### E8. Dollette — 20 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E8-01 | **Cobertura** — 20 peças quase idênticas a Princesscore/Coquette (mesma tutu, mesmo laço, mesma tiara) | — | Diferenciar com vestido A-line polido e colarinho Peter Pan próprios | 🔴 Aberto |
| E8-02 | Rocking Horse Platform Shoes | Dollette | Fantasia / Cosplay | 🟡 Em discussão |

### E9. Hime Gyaru — 36 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E9-01 | Velour Low-Rise Track Pants | Hime Gyaru | Y2K / McBling | 🔴 Aberto |
| E9-02 | Velour Zip Tracksuit Top | Hime Gyaru | Y2K / McBling | 🔴 Aberto |
| E9-03 | Rhinestone Tube Top | Hime Gyaru | Y2K / Clubwear | 🟡 Em discussão |
| E9-04 | `Vestido de renda Jesus Diamante` (essencial na ficha) não existe tagueado em Hime Gyaru | — | Adicionar tag a `Chiffon Slip Gown` ou criar peça específica | 🔴 Aberto |

### E10. Yume Kawaii — 18 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E10-01 | **Cobertura** — só 1 base_layer, 2 bottoms; quase idêntico a Fairy Kei | — | Adicionar vestido etéreo em camadas de tule e acessório de sonho | 🔴 Aberto |
| E10-02 | Rhinestone Tiara & Crown | Yume Kawaii | Princesscore / Angelcore | 🟡 Em discussão |
| E10-03 | Acessórios lua/estrela/nuvem (essenciais na ficha) não existem tagueados em Yume Kawaii | — | Ver F3-17 | 🔴 Aberto |

### E11. Angelcore — 15 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E11-01 | **Cobertura** — 15 peças, **zero footwear**, 1 accessory, 1 bag | — | Adicionar calçado branco/plataforma celestial | 🔴 Aberto |
| E11-02 | Tulle Fairy Wings | Angelcore + Fairy Kei + Mori Kei | Remover de Mori Kei | 🟡 Em discussão |

### E12. Lovecore — 16 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E12-01 | Stacked Statement Rings | Lovecore + Mob Wife | Remover de Lovecore (conflito) | 🔴 Aberto |
| E12-02 | **Cobertura** — acessórios de coração existem, mas **nenhuma peça de roupa com estampa de coração** | — | Adicionar camiseta/vestido heart-print | 🔴 Aberto |

### E13. Shoujo Kei — 15 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E13-01 | **Cobertura** — 15 peças, zero outerwear, só 1 base_layer | — | Adicionar cardigã escolar e saia plissada anime | 🔴 Aberto |
| E13-02 | Lace Bonnet with Ribbon Ties | Shoujo Kei | Lolita / Cottagecore | 🟡 Em discussão |
| E13-03 | `Cropped Pearl-Button Cardigan` e `Mary Jane Delicado` (essenciais na ficha) existem mas sem tag Shoujo Kei | — | Adicionar tag Shoujo Kei | 🔴 Aberto |

### E14. Larme Kei — 22 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E14-01 | **Cobertura** — só 1 peça de baixo (`Ribbon-Trim Tiered Mini Dress`) | — | Adicionar vestido/saia midi de renda translúcida | 🔴 Aberto |
| E14-02 | Blusa Vitoriana Jirai Kei | Larme Kei | Jirai Kei (comum em ambos, mas manter só como secundária) | 🟡 Em discussão |
| E14-03 | `Choker de contraste` (essencial na ficha) não está tagueado em Larme Kei — `Velvet Choker` só em Gothic Lolita | — | Adicionar tag Larme Kei ao choker existente | 🔴 Aberto |

### E15. Mori Kei — 29 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E15-01 | Haori Open-Front Kimono Jacket | Mori Kei | Moda Japonesa (já em B2-02) | 🔴 Aberto |
| E15-02 | Chore Jacket Japanese Workwear (Sashiko) | Mori Kei | Japonesa / Workwear | 🔴 Aberto |
| E15-03 | Tulle Fairy Wings | Mori Kei | Fairy Kei / Angelcore | 🔴 Aberto |
| E15-04 | Round Tinted Hippie Sunglasses | Mori Kei | 70s Hippie / Boho | 🟡 Em discussão |
| E15-05 | Anágua/saia inferior de renda (essencial na ficha Mori Kei Romântico) não existe | — | Ver F3-16 | 🔴 Aberto |

### E16. Cottage Lolita — 8 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| E16-01 | **Cobertura crítica** — 8 peças; zero eyewear, zero accessories, zero outerwear. É subconjunto de Gothic Lolita + Cottagecore | — | Adicionar vestido lolita floral/tartan com petticoat e acessórios de jardim | 🔴 Aberto |
| E16-02 | Bow-Trimmed Mini Shoulder Bag | Cottage Lolita | Comum demais (presente em 6 estilos) | 🟡 Em discussão |
| E16-03 | **Peças essenciais da ficha existem, mas sem tag Cottage Lolita**: `Wide-Brim Straw Sun Hat`, `Straw Basket Tote`, `Flower Crown`, `Crochet Fingerless Gloves`, `Vestido Romântico Campestre Milkmaid` | — | Adicionar tag Cottage Lolita a essas 5 peças — resolve 2 das lacunas "críticas" sem criar peça nova | 🔴 Aberto |

### E17. Conflitos — Categoria 03

| Combinação | Peças | Veredito | Status |
|---|---|---|---|
| Coquette + Punk | Corset Estruturado, Minissaia Plissada Colegial | ❌ Erro | 🔴 Aberto |
| Soft Girl + Punk | Crochet Granny Cardigan | ❌ Erro | 🔴 Aberto |
| Lovecore + Mob Wife | Stacked Statement Rings | ❌ Erro | 🔴 Aberto |
| Hime Gyaru + Old Money | 4 peças de pérolas | ⚪ Legítimo (mesmo padrão de C7) | ⚪ Não é bug |

---

## F. Tags erradas — Categoria 04 (Gótica, Punk & Alternativa)

### F1. Punk — 🔴 110 peças (22% de todo o acervo)

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F1-01 | **Hiper-categorização macro** — Punk virou sinônimo de "qualquer coisa alternativa": 110 peças, de balaclava tática a chapéu de palha | — | Reduzir para ~25–30 peças-símbolo; manter o resto como secundária | 🔴 Aberto |
| F1-02 | Balaclava Técnica Tática | Punk | Techwear | 🔴 Aberto |
| F1-03 | Óculos Inteligentes / AR Smart Glasses | Punk | Techwear / Futurista | 🔴 Aberto |
| F1-04 | Space Age Bubble Helmet Hat | Punk | Space Age / Futurista | 🔴 Aberto |
| F1-05 | Nitrile Laboratory Gloves | Punk | Techwear / Lab | 🔴 Aberto |
| F1-06 | Goggles de Proteção Industrial | Punk | Techwear / Rivethead | 🔴 Aberto |
| F1-07 | Wide-Brim Straw Sun Hat | Punk | Natural / Old Money (já em C1) | 🔴 Aberto |
| F1-08 | Óculos Esportivos Envolventes (Wraparound) | Punk | Y2K / Gorpcore | 🟡 Em discussão |
| F1-09 | Faux Fur Trapper Hat | Punk | Mob Wife / Inverno | 🟡 Em discussão |
| F1-10 | Crochet Bucket Hat | Punk | Cottagecore / Boho | 🟡 Em discussão |

### F2. Grunge — 29 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F2-01 | Tulle Fairy Wings | Grunge | Fairy Grunge / Fairy Kei | 🔴 Aberto |
| F2-02 | Halo Headband with Feather Wings | Grunge | Angelcore / Fairy Grunge | 🔴 Aberto |
| F2-03 | Sheer Organza Blouse / Overcoat | Grunge | Whimsigoth / Fairy Grunge | 🟡 Em discussão |
| F2-04 | Sapato Mary Jane Tratorado Gothic | Grunge | Gothic / Dark Academia | 🟡 Em discussão |
| F2-05 | Round Tinted Hippie Sunglasses | Grunge | 70s Hippie / Boho | 🟡 Em discussão |

### F3. Cyber Goth — 23 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F3-01 | Polainas / Leg Warmers | Cyber Goth | Y2K / Balletcore | 🟡 Em discussão |
| F3-02 | Knee-High Stiletto Boots | Cyber Goth | Office Siren / Mob Wife | 🟡 Em discussão |
| F3-03 | Coffin-Shaped Chain Bag | Cyber Goth | Mall Goth / Gothic (genérico) | 🟡 Em discussão |
| F3-04 | `Neon Spandex Leggings` (típicas do estilo) só estão tagueadas em Scene | — | Adicionar tag Cyber Goth | 🔴 Aberto |
| F3-05 | *Fluffies* (perneiras de pele falsa, essenciais na ficha) não existem | — | Ver S4-09 | 🔴 Aberto |

### F4. Whimsigoth — 24 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F4-01 | Rainbow Stripe Crop Tee | Whimsigoth | Fairy Kei / Decora Kei | 🔴 Aberto |
| F4-02 | Haori Open-Front Kimono Jacket | Whimsigoth | Moda Japonesa | 🔴 Aberto |
| F4-03 | Stacked Statement Rings | Whimsigoth | Mall Goth / Maximalism | 🟡 Em discussão |
| F4-04 | `Colar de fases da lua` (essencial na ficha) não existe no acervo | — | Ver F4-10 | 🔴 Aberto |

### F5. Pastel Goth — 10 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F5-01 | **Cobertura** — 10 peças, 1 por camada, nenhuma peça com caveira/cruz pastel | — | Adicionar colar caveira pastel e meias listradas (já existem em Fairy Kei) | 🔴 Aberto |
| F5-02 | `Layered Pastel Tutu Mini Skirt` e `Pinafore Jumper Dress` (essenciais na ficha) não têm tag Pastel Goth | — | Adicionar tag Pastel Goth | 🔴 Aberto |

### F6. Mall Goth — 23 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F6-01 | Heart-Buckle Platform Mary Janes | Mall Goth | Lovecore / Dollette | 🟡 Em discussão |
| F6-02 | Double Ribbon Pigtail Bows | Mall Goth | Jirai Kei / Gothic Lolita | 🟡 Em discussão |
| F6-03 | `Super Wide-Leg Jeans` e `Baggy Jorts` (calça Tripp/JNCO essencial) não têm tag Mall Goth | — | Adicionar tag Mall Goth | 🔴 Aberto |

### F7. Emo — 17 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F7-01 | **Calçado/silhueta** — só `Brothel Creepers` e `Heart-Buckle Mary Janes`; falta jeans skinny preto (a calça existente é reta grunge) | — | Ver peça F4-01 | 🔴 Aberto |
| F7-02 | Classic Wayfarer Sunglasses | Emo | Normcore / Atemporal | 🟡 Em discussão |
| F7-03 | `Tênis Retrô de Skate Vulcanizado` (Converse essencial na ficha) não tem tag Emo | — | Adicionar tag Emo | 🔴 Aberto |

### F8. Scene — 22 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F8-01 | Classic Wayfarer Sunglasses | Scene | Normcore (conflito em C4) | 🔴 Aberto |
| F8-02 | Low-Rise Bootcut Jeans | Scene | Y2K | 🟡 Em discussão |
| F8-03 | Skinny jeans coloridos/estampados (essencial na ficha) não existem | — | Ver F4-11 | 🔴 Aberto |

### F9. Deathrock — 19 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F9-01 | Classic Wayfarer Sunglasses | Deathrock | Normcore | 🟡 Em discussão |
| F9-02 | `Jaqueta Jeans Customizada com Patches` (típica do estilo) só está em Visual Kei | — | Adicionar tag Deathrock | 🔴 Aberto |
| F9-03 | **Nenhuma peça com estampa de morcego**, apesar de constar na descrição do estilo | — | Ver peça F4-02 | 🔴 Aberto |
| F9-04 | `Camiseta de Banda Vintage Grunge` (essencial na ficha Deathrock) não tem tag Deathrock | — | Adicionar tag Deathrock | 🔴 Aberto |

### F10. Rivethead — 19 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F10-01 | Faux Leather Mini Skirt | Rivethead | Punk / Mall Goth | 🟡 Em discussão |
| F10-02 | `Coturno Punk / Grunge Industrial` (essencial) não está tagueado em Rivethead | — | Adicionar tag Rivethead | 🔴 Aberto |
| F10-03 | Calça cargo/BDU (essencial na ficha) existe, mas só em Gorpcore/Techwear | — | Adicionar tag Rivethead | 🔴 Aberto |

### F11. Visual Kei — 25 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F11-01 | Haori Open-Front Kimono Jacket | Visual Kei | Japonesa (já em E15-01) | 🔴 Aberto |
| F11-02 | Pumpkin Knee Breeches | Visual Kei | Halloween / Cosplay (já em E6-02) | 🔴 Aberto |
| F11-03 | Pastel Surgical Face Mask | Visual Kei | Y2K / Scene | 🟡 Em discussão |
| F11-04 | **Falta alfaiataria teatral** (casaco de cauda, blazer de manga bufante) | — | Ver peça F4-06 | 🔴 Aberto |
| F11-05 | `Frilled Jabot Blouse` e `Camisa Poeta Romântica` (essenciais na ficha) não têm tag Visual Kei | — | Adicionar tag Visual Kei | 🔴 Aberto |

### F12. Jirai Kei — 17 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F12-01 | Coffin-Shaped Chain Bag | Jirai Kei | Gothic / Mall Goth | 🔴 Aberto |
| F12-02 | **Falta vestido rosa/preto com laço** (a peça `Ribbon-Trim Tiered Mini Dress` é rosa/clara e está em 6 estilos) | — | Ver peça F4-07 | 🔴 Aberto |

### F13. Fairy Grunge — 10 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F13-01 | **Cobertura** — 10 peças, 1 por camada, todas emprestadas de Fairy Kei/Grunge/Cottagecore | — | Adicionar flanela sobre vestido de renda | 🔴 Aberto |
| F13-02 | **As 5 peças essenciais da ficha já existem, mas nenhuma tem tag Fairy Grunge**: `Camisa de Flanela Xadrez Pesada`, `Distressed Lace Camisole`, fishnet + leg warmers, `Patchwork Maxi Skirt`, plataformas/Converse | — | Adicionar tag Fairy Grunge a essas peças — resolve o estilo sem criar nada novo | 🔴 Aberto |

### F14. Romantic Goth — 33 peças

| ID | Peça | Tag errada | Tag correta sugerida | Status |
|---|---|---|---|---|
| F14-01 | Calça de Couro Justa Punk/Rock | Romantic Goth | Punk / Biker | 🟡 Em discussão |
| F14-02 | Saia Lápis de Couro Punk/Rock | Romantic Goth | Punk / Biker | 🟡 Em discussão |
| F14-03 | Duffle Coat Oversized Dark Academia | Romantic Goth | Dark Academia | 🟡 Em discussão |
| F14-04 | `Vestido Vitoriano Gótico (Veludo)` (essencial na ficha) não tem tag Romantic Goth — só Gothic Lolita | — | Adicionar tag Romantic Goth | 🔴 Aberto |

### F15. Conflitos — Categoria 04

| Combinação | Peças | Veredito | Status |
|---|---|---|---|
| Punk + Old Money | 3 (Straw Hat, Óculos Vintage, Linen Shirt) | ❌ Erro (já em C1) | 🔴 Aberto |
| Punk + Preppy | Minissaia Plissada Colegial | ❌ Erro (já em C3) | 🔴 Aberto |
| Punk + Clean Girl | Linen Shirt, Flowy Linen Pants | ❌ Erro | 🔴 Aberto |
| Scene + Normcore | Classic Wayfarer | ❌ Erro (já em C4) | 🔴 Aberto |

---

## 📝 Log de atualizações

| Data | Categoria | O que mudou |
|---|---|---|
| 2026-12-05 | 01 | Criação do arquivo. 34 bugs registrados (4 estruturais, 25 tags erradas, 5 conflitos). 3 conflitos marcados como legítimos. |
| 2026-12-05 | 02 | +41 bugs registrados (13 estilos auditados). Destaques: Clean Girl com 7 tags indevidas, Corporate Chic duplicado de Office Siren, Librarian Chic sem outerwear/base layer, 8 grupos de conflito. |
| 2026-12-05 | 02 | +6 bugs após cruzamento com as 13 fichas escritas (tags essenciais ausentes em Preppy, Corporate Chic, Light Academia, Mob Wife, Librarian Chic e Business Casual). Total: 47. |
| 2026-12-05 | 03 | +42 bugs registrados (16 estilos auditados). Destaques: Cottage Lolita com 8 peças, Angelcore sem calçado, Mori Kei com Haori/Sashiko, Hime Gyaru com moletom Y2K, Gothic Lolita com elementos de cosplay. |
| 2026-12-05 | 03 | +3 bugs após cruzamento com 8 fichas escritas (peças essenciais existentes mas sem tag em Princesscore, Cottage Lolita e Soft Girl). Total: 45. |
| 2026-12-05 | 03 | +5 bugs após cruzamento com as 8 fichas restantes (tags ausentes em Hime Gyaru, Yume Kawaii, Shoujo Kei, Larme Kei e Mori Kei Romântico). **Total final: 50.** |
| 2026-12-05 | 04 | +44 bugs registrados (14 estilos auditados). Destaque absoluto: Punk com 110 peças (22% do acervo) — hiper-categorização extrema, com balaclava tática, óculos AR e luvas de laboratório. |
| 2026-12-05 | 04 | +4 bugs após cruzamento com 4 fichas (Fairy Grunge 100% sem tag, Whimsigoth sem colar de lua, Deathrock sem band tee, Romantic Goth sem vestido de veludo). |
| 2026-12-05 | 04 | +1 bug após cruzamento com Visual Kei (blusas de babado essenciais sem tag). |

---

## Como atualizar

1. Ao analisar uma nova categoria, adicione uma seção `B<n>. <Nome do estilo> — tags indevidas` com a mesma tabela.
2. Use IDs sequenciais (`B5-01`, `B6-01`...) para não colidir.
3. Ao corrigir algo no `wardrobe.ts`, mude o status para `✅ Corrigido` e registre no log com a data.
4. Se descobrir que um "bug" era legítimo, mude para `⚪ Não é bug` e explique o motivo.
