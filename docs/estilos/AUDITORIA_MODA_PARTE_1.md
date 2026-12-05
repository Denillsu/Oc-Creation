# Auditoria de Moda — Acervo × Sub-estilos pesquisados

> Data: 2026-12-05 · Escopo: 494 peças do `wardrobe.ts` × 4 sub-estilos já investigados (Streetwear, Y2K, Gorpcore, Techwear) · Método: extração estruturada + cruzamento qualitativo com as fichas Camada 1/2.

---

## 1. Resumo executivo

| Achado | Severidade | Impacto |
|---|---|---|
| **Hiper-categorização generalizada** (média 6,35 estilos por peça; máximo 16) | 🔴 Crítica | O filtro por estilo perde poder discriminatório — quase toda peça aparece em quase todo look |
| **11 peças órfãs** (sem nenhum estilo) | 🟠 Alta | Materiais e ferragens nunca aparecem em buscas por estilo |
| **Conflitos de estilo em 17 peças** (ex.: Punk + Old Money) | 🟠 Alta | Peças neutras catalogadas em estilos opostos confundem a composição |
| **Erros de categorização pontuais** (ex.: corrente de aço como Techwear, tabi como Y2K) | 🟡 Média | Dilui a identidade visual dos estilos |
| **Lacunas críticas** em Techwear (calçado) e Streetwear (jeans baggy) | 🟡 Média | Dificulta montar looks completos e fiéis |

**Conclusão:** o acervo é **quantitativamente robusto** (cobertura de camadas boa nos 4 estilos) mas **qualitativamente desregulado**. O problema não é falta de peças — é excesso e imprecisão de tags.

---

## 2. Metodologia

1. Extraí do `oc-forge/src/data/wardrobe.ts` cada peça com `nome`, `image` (⇒ camada pela pasta), e lista de `styles`.
2. Total: **494 peças**, **137 estilos únicos**, **3.137 tags** (média **6,35 estilos/peça**).
3. Cruzei as peças com as "peças obrigatórias/essenciais" definidas na Camada 2 das fichas de Streetwear, Y2K, Gorpcore e Techwear.
4. Analisei (a) cobertura por camada, (b) excesso de tags, (c) pares de estilos conflitantes, (d) coerência semântica de cada peça.

Distribuição de tags por peça:

| # estilos | peças |
|---|---|
| 0 | 11 |
| 2–4 | 187 |
| 5–7 | 117 |
| 8–10 | 123 |
| 11–13 | 46 |
| 14–16 | 10 |

> 56 peças (11%) têm **11 ou mais estilos**. Isso é o coração do problema.

---

## 3. Achado A — Hiper-categorização (crítico)

Exemplos extremos:

| Peça | # | Estilos (amostra) |
|---|---|---|
| Beaded Charm Bracelet Stack | **16** | Y2K, Coconut Girl, Beachcore, Surfcore, Boho Chic, Decora Kei, Scene, Harajuku, Candycore, Rainbowcore, Cluttercore, Kogal, Gyaru, Soft Girl, Fairy Kei, Larme Kei |
| Chunky Stainless Chain & Pendant | **15** | Hypebeast, Streetwear, Streetwear Japonês, Skater, Y2K, ...Techwear |
| Crochet Granny Cardigan | **15** | Cottagecore, Boho, Fairy Kei, Mori Kei, Decora, Soft Girl, ... |
| Oversized Linen Button-Up Shirt | **14** | Punk, Old Money, Quiet Luxury, Preppy, Normcore, Cottagecore, ... |
| Boxy Slogan Graphic Tee | **14** | Streetwear, Skate Punk, Grunge, Emo, Scene, Y2K, Harajuku, ... |

**Por que é grave:** no gerador de looks, uma pulseira com 16 estilos aparece em 16 propostas diferentes. O usuário tem a impressão de que Fairy Kei e Y2K são "o mesmo" — quando a ficha de cada um mostra que são estéticas distintas. A tag virou sinônimo de "peça versátil", não de "identidade de estilo".

**Diagnóstico:** faltou um **peso** por tag (tag primária vs. secundária). Toda tag tem o mesmo valor no código.

**Correção sugerida:** limitar a **máximo 5–6 estilos por peça**, priorizando os 2–3 estilos em que a peça é realmente *símbolo* (aparece na Camada 2 da ficha). Peças "coringa" (branco/neutro) podem ir até 6, nunca 16.

---

## 4. Achado B — Peças órfãs (11)

Nenhuma tem `styles`:

- **Materiais (7):** Linho Cru, Lã Batida & Tweed Donegal, Verniz Preto Líquido, Nylon Ripstop 3L com Membrana, Veludo Cotelê, Lã Fria Tropical, Cetim Charmeuse de Seda.
- **Hardware (4):** Punk/Biker/Industrial, Tático/Futurista (Fidlock), Rebites/Tachas/Spikes, Alfaiataria Nobre/Vintage.

**Impacto:** a UI de materiais/ferragens provavelmente filtra por estilo e essas peças ficam invisíveis quando se busca "Techwear" ou "Old Money". Curiosamente, os nomes já trazem a vocação (ex.: "Punk, Biker & Industrial", "Tático & Futurista") — basta convertê-los em tags.

**Correção sugerida:** mapear cada material/hardware para os estilos correspondentes (ex.: Nylon Ripstop 3L → Gorpcore, Techwear; Verniz Preto → Punk, Cyber Goth, McBling; Alfaiataria Nobre → Old Money, Quiet Luxury, Corporate Chic).

---

## 5. Achado C — Conflitos de estilo

Pares opostos encontrados na **mesma peça**:

| Combinação | Peças | Avaliação |
|---|---|---|
| Punk + Old Money | 3 (Oversized Linen Button-Up, Wide-Brim Straw Hat, Óculos Redondos Vintage) | ❌ Erro — são peças neutras reclassificadas demais |
| Punk + Quiet Luxury | 3 (mesmas + Flowy Linen Wide-Leg Pants) | ❌ Erro |
| Punk + Preppy | 1 (Minissaia Plissada Colegial) | ⚠️ Discutível — preppy com toque punk existe ("preppy punk"), mas não é o caso aqui |
| Gothic + Coquette | 6 (Corset, Tule Lolita, Mary Jane, Luvas de Gala, Meias de Renda) | ✅ **Legítimo** — é exatamente Gothic Lolita / Romantic Goth |
| Gothic + Soft Girl | 3 | ✅ Legítimo em Lolita |
| Gyaru + Old Money | 4 (pérolas, bolsa quilted, cardigan) | ✅ Legítimo — pérolas atravessam ambos |
| Maximalism + Normcore | 1 (Wayfarer) | ❌ Erro — Wayfarer é atemporal, não maximalista |

**Conclusão:** o conflito real está nas **peças neutras** (linho, straw hat, óculos redondos) que receberam tags de estilos diagonalmente opostos. Não são erros de "gosto", são erro de critério: peça-coringa entrou em tudo.

---

## 6. Análise por estilo pesquisado

### 6.1 Streetwear — 62 peças · ⚠️ Cobertura boa, sujeira pontual

**✅ Peças corretas e essenciais presentes:**
- Camiseta gráfica: `Boxy Slogan Graphic Tee`, `Camiseta de Banda Oversized`, `Baby Tee Canelada`
- Boné: `Boné Dad Cap`, `Boné Snapback`, `Bucket Hat`, `Beanie`, `Trucker Cap`
- Tênis skate: `Tênis Chunky Skate Anos 2000`, `Tênis Retrô de Skate Vulcanizado`, `Chunky Dad Sneakers`
- Hoodie: `Moletom Canguru Boxy (Heavyweight)`
- Calça baggy: `Calça de Moletom Baggy`, `Baggy Jorts`, `Super Wide-Leg Jeans`, `Calça Cargo Balão`

**❌ Erros de categorização:**
- `Sailor Seifuku Camisole` — uniforms colegial japonês, não é streetwear central (é Japonesa/Gyaru).
- `Haori Open-Front Kimono Jacket` e `Modern Hanbok Jeogori Top` — tradição asiática; caberiam em "Streetwear Japonês"/"K-Fashion", mas poluem a categoria genérica.
- `Insulated Ski Salopettes` e `Checkered Chef Pants` — Ski/Chefcore, não streetwear.
- `Calça Jeans Reta Normcore Anos 90` — o próprio nome diz Normcore; foi duplamente tagueada.

**🔴 Lacuna crítica:** falta um **jeans baggy denim clássico** (modelo JNCO / wide-leg com lavagem ácida e detalhe de bolso tipo "skate"). Há `Super Wide-Leg Jeans`, mas sem a assinatura gráfica/estampa do streetwear dos anos 90.

**Outras observações:** bom equilíbrio de camadas (outerwear 8, bottoms 12, headwear 7). Accessories com apenas 4 peças — correntes e cinto tático, mas **falta a corrente de ouro pesada "cuban link"** que é símbolo do hip-hop streetwear.

---

### 6.2 Y2K — 77 peças · ✅ Melhor cobertura do acervo

**✅ Peças corretas e essenciais presentes:**
- Baby tee: `Baby Tee Pop Y2K (Borboleta & Strass)`, `Baby Tee Canelada`, `Baby Band Tee Cropped`
- Low-rise/bootcut: `Low-Rise Bootcut Jeans`, `Calça Jeans Flare Y2K Cintura Baixa`
- Velour tracksuit: `Velour Zip Tracksuit Top` + `Velour Low-Rise Track Pants` ✅ par completo
- It bag: `Mini Heart-Shaped Bag`, `Nylon Baguette Shoulder Bag`, `Shoulder Bag Compacta`
- Óculos: `Tiny Rectangular 90s`, `Rimless Tinted`, `Heart-Shaped`, `Slim Futuristic Shield`
- Extras fiéis: `Corset Y2K Metálico`, `Top Assimétrico Clubwear`, `Rhinestone Tube Top`, `Face Gems`, `Phone Charm Strap`, `Rhinestone Trucker Cap`, `Cat-Ear Headphones`

**❌ Erros de categorização:**
- `Sling Bag Transversal Modular Techwear` e `Pochete Tática` — utilitários, não Y2K. (tags cruzadas do Techwear/Gorpcore vazando para Y2K).
- `Saia Cargo Utilitária Gorpcore / Techwear` — o nome já denuncia; não é Y2K.
- `Triangle Bikini Top` e `High-Waist Bikini Bottom` — Beachcore/Surfcore, não Y2K.
- `Split-Toe Tabi Boots` — vanguarda japonesa, não Y2K.
- `Shearling Mini Boots` e `Tênis Retrô de Corrida` — mais retrô/athleisure do que Y2K puro.

**🔴 Lacuna crítica:** apesar de 77 peças, **falta o item-símbolo "butterfly clip / presilha de borboleta"** em headwear/accessories e **a bolsa baguete estruturada com alça curta** (há a versão nylon, mas não a clássica de couro com logo). Também falta **calça jeans low-rise com strass nos bolsos** (versão "True Religion" early-2000s) — a flare Y2K existe, mas sem o strass.

**Outras observações:** 14 peças em outerwear é o maior número entre os 4 estilos — coerente com o revival Y2K (bombers satinados, puffer curto, jaqueta jeans cropped). Bom.

---

### 6.3 Gorpcore — 41 peças · ✅ Coerente, pequenas imprecisões

**✅ Peças corretas e essenciais presentes:**
- Shell 3L: `Shell Técnica Gorpcore 3L`, `Parka de Expedição Polar`, `Puffer Técnica de Expedição`
- Tênis trail: `Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)` ✅ equivalente ao XT-6
- Fleece: `Fleece Técnico Gorpcore (Polartec)`, `Thermal Quarter-Zip Fleece`
- Mochila: `Mochila de Trekking/Expedição`, `Mochila Tática MOLLE`, `Waterproof Dry Bag`
- Calça técnica: `Calça Cargo Utilitária Gorpcore`, `Calça Técnica Destacável`, `Bermuda Cargo Gorpcore`

**❌ Erros de categorização:**
- `Bomber MA-1 Militar` e `Parka Military Fishtail M-51` — Militarycore clássico; gorpcore pega emprestado, mas não são a assinatura do estilo.
- `Mirrored Ski Goggles`, `Moon Boots`, `Approach Climbing Shoes`, `Insulated Ski Gloves` — esporte específico (ski/escalada), não gorpcore urbano. Podem ficar como "adjacentes", mas não deveriam contar como essenciais.
- `Yellow Oilskin Slicker` — mais Fisherman/Workwear clássico do que técnico.

**🔴 Lacuna crítica:** falta **meia de trilha técnica Merino** (há apenas `Wool-Blend Ski Socks`, voltada a ski) e **garrafa/bottle térmica como acessório** — item de cena do gorpcore que reforça a narrativa "preparado para tudo".

**Outras observações:** 12 peças em outerwear (o maior número proporcional) — excelente; gorpcore é estilo de camada externa. Base layer com só 2 peças — **lacuna secundária**: faltaria uma camiseta técnica de secagem rápida com logo discreto.

---

### 6.4 Techwear — 36 peças · ⚠️ ponto mais fraco

**✅ Peças corretas e essenciais presentes:**
- Shell modular: `Shell Techwear Assimétrica (Ninja Shell)`, `Field Jacket Techwear Angular`, `Tech Trench Futurista Impermeável`
- Calça técnica: `Calça Encerada Cyberpunk`, `Arnês de Coxa e Suspensórios`, `Bermuda Cargo Techwear Balão`
- Sling bag: `Sling Bag Transversal Modular Techwear` ✅
- Balaclava: `Balaclava Técnica Tática`, `Visor Shield Monobloco`, `Half-Face Filter Respirator`
- Extras fiéis: `Óculos Inteligentes/AR`, `Goggles de Proteção Industrial`, `Luvas Táticas de Alto Impacto`, `Rede Técnica Geométrica (Spacer Mesh)`, `Corset Tático`, `Technical Lab Coat`

**❌ Erros de categorização:**
- `Chunky Stainless Chain & Pendant` — **corrente de aço é peça de streetwear/goth, não techwear**. Techwear evita joias ostentatórias; a ficha diz explicitamente "joias mínimas". ✅ Remover tag.
- `Pastel Surgical Face Mask` — é Y2K/Scene (máscara pastel), não o respirador tático. O `Half-Face Filter Respirator` já cumpre o papel. ✅ Remover tag.
- `Mirrored Ski Goggles` — ski, não techwear (já há `Goggles de Proteção Industrial`).
- `Insulated Ski Salopettes` — ski, não techwear.
- `Tênis de Trilha Salomon` — serve, mas é tag emprestada do Gorpcore; techwear pede silhueta mais robusta/arquitetônica.

**🔴 Lacuna crítica — o calçado:** apenas **2 peças** em `footwear` (`Tênis de Trilha` + `Tabi Boots`). Techwear pede um **bota técnica de sola grossa com construção tipo "ACRONYM x Nike Air Presto / Salomon XT-Quest"**, com cadarço rápido e TPU. Sem isso, o look techwear fica "incompleto na base".
**Lacuna secundária:** falta **colete/veste-sistema modular** (peça central do ACRONYM que "conversa" com a shell por zíperes) e **calça cargo com painéis MOLLE reais** (a `Calça Parachute Y2K Techwear` é leve demais para o sistema).

**Outras observações:** `Blusa de Gola Alta Ajustada` e `Mesh Long-Sleeve Layering Top` cobrem bem a base layer. Boa coerência nos acessórios (3 peças, todas funcionais).

---

## 7. Matriz de ações corretivas (priorizada)

| # | Ação | Peças afetadas | Prioridade |
|---|---|---|---|
| 1 | Implementar **tag primária vs. secundária** no modelo de dados (limitar primárias a 2–3 por peça) | 56 peças com 11+ tags | 🔴 |
| 2 | Reduzir tags das **3 peças com 15–16 estilos** para no máx. 6 | 3 | 🔴 |
| 3 | Adicionar tags às **11 peças órfãs** (materiais/hardware) | 11 | 🟠 |
| 4 | Remover tags de **peças neutras conflitantes** (linho, straw hat, óculos vintage de Punk/Old Money) | 6 | 🟠 |
| 5 | Remover `Chunky Stainless Chain` e `Pastel Surgical Face Mask` de Techwear | 2 | 🟠 |
| 6 | Remover `Saia Cargo`, `Sling/Pochete Tática` e biquínis de Y2K | 5 | 🟡 |
| 7 | Adicionar **jeans baggy gráfico** a Streetwear | 1 nova | 🟡 |
| 8 | Adicionar **butterfly clips + baguete de couro + jeans low-rise com strass** a Y2K | 3 novas | 🟡 |
| 9 | Adicionar **meia Merino de trilha** a Gorpcore | 1 nova | 🟡 |
| 10 | Adicionar **bota técnica robusta + colete modular MOLLE** a Techwear | 2 novas | 🟡 |
| 11 | Separar `Haori/Hanbok/Seifuku` da categoria Streetwear → Japonesa/Asiática | 3 | 🟡 |
| 12 | Separar itens de ski específicos de Gorpcore → categoria Esportiva/Ski | 4 | ⚪ |

---

## 8. Veredito final

> O guarda-roupa está **bem abastecido e visualmente coerente na seleção de peças**, mas o **sistema de tagging está inflado**. A auditoria não recomenda "adicionar muitas peças" — recomenda **refinar o que já existe**. Com as 12 ações acima, os 4 estilos pesquisados ganham identidade própria sem perder versatilidade, e o gerador de looks passa a respeitar a diferença entre "peça que combina" e "peça que define o estilo".

Os próximos passos naturais são: (a) executar as correções 1–6 no `wardrobe.ts`, e (b) estender a auditoria aos outros 132 sub-estilos — a mesma análise deve revelar padrões parecidos, já que a hiper-categorização é global, não específica destes 4.
