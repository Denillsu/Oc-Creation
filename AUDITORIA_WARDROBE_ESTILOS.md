# Auditoria Completa — Guarda-Roupa & Estilos (OC Forge)

> **Data da Auditoria:** 2026-12-04  
> **Repositório:** `C:\Users\goade\.gemini\antigravity\scratch\oc-roulette`  
> **Fontes Auditadas:** `oc-forge/src/data/wardrobe.ts`, `oc-forge/src/data/categories.ts`, `oc-forge/src/components/Wardrobe.tsx` (paridade verificada com `wardrobe-db.js` e `app.js` na raiz).

---

## 1. Sumário Executivo

- **Total de Peças Catalogadas:** **483** peças distribuídas em **10 camadas anatômicas**.
- **Total de Macro-Categorias:** **10** categorias principais.
- **Total de Sub-Estilos Cadastrados:** **136** entradas no catálogo (**134** nomes-base únicos; `Hime Gyaru` e `Jirai Kei` aparecem em 2 categorias cada).
- **Integridade de Imagens:** **483/483** arquivos presentes em `oc-forge/public/assets/wardrobe/`. *(Obs.: a pasta legada `assets/wardrobe/` na raiz está vazia; os ativos de produção ficam em `oc-forge/public/assets/wardrobe/`.)*
- **Especificações Técnicas no Banco:** **235/483** peças possuem `cut`, `details`, `recommendedMaterials` e `hardware` explícitos no banco; **248** peças recebem especificações automáticas em tempo de execução via `getEnrichedPieceSpecs()`.
- **Materiais & Ferragens:** **7** amostras de tecidos/materiais, **4** perfis de ferragens e **4** estados de conservação/pátina.
- **Paridade Legado (Raiz) × App React (`oc-forge`):** `wardrobe-db.js === oc-forge/src/data/wardrobe.ts` (**100% idênticos**) e `FURRY_CLOTHING_DATABASE (sem Natural) === WARDROBE_STYLE_DATABASE` (**100% idênticos**).

### Visão Geral por Camada

| Sigla | Camada | Chave (`layerKey`) | Peças | % do Acervo | Specs no DB | Specs Dinâmicas | Imagens OK |
|:---:|---|---|---:|---:|---:|---:|---:|
| `HW` | 🧢 Cabeça & Chapéus | `headwear` | 40 | 8.3% | 9 | 31 | 40/40 |
| `EW` | 👓 Óculos & Visores | `eyewear` | 23 | 4.8% | 8 | 15 | 23/23 |
| `GL` | 🧤 Luvas & Braços | `gloves` | 22 | 4.6% | 6 | 16 | 22/22 |
| `BG` | 🎒 Bolsas & Mochilas | `bags` | 30 | 6.2% | 8 | 22 | 30/30 |
| `OW` | 🧥 Casacos & Jaquetas (Outerwear) | `outerwear` | 82 | 17.0% | 68 | 14 | 82/82 |
| `ML` | 👔 Camisas & Camadas Médias (Midlayer) | `midlayer` | 52 | 10.8% | 23 | 29 | 52/52 |
| `BL` | 👕 Camada de Base & Torso (Base Layer) | `baseLayer` | 58 | 12.0% | 38 | 20 | 58/58 |
| `BT` | 👖 Calças, Saias & Pernas (Bottoms) | `bottoms` | 84 | 17.4% | 50 | 34 | 84/84 |
| `FW` | 👢 Calçados & Pés (Footwear) | `footwearAndHosiery` | 60 | 12.4% | 25 | 35 | 60/60 |
| `AC` | 💍 Joias & Acessórios | `accessories` | 32 | 6.6% | 0 | 32 | 32/32 |
| — | **TOTAL** | — | **483** | **100.0%** | **235** | **248** | **483/483** |

---

## 2. Achados Técnicos e Regras Reais de Aparição no App

Ao auditar o algoritmo de seleção (`applySubstyle` em `oc-forge/src/components/Wardrobe.tsx` e `wardrobeApplySubstyle` em `app.js`), o app classifica e sorteia peças em **dois níveis**:
1. **Match Direto (Nível 1):** compara o nome-base do sub-estilo selecionado (`fullSubstyleName.split('(')[0].trim().toLowerCase()`) contra cada string em `item.styles` usando `sLow.includes(baseKeyword) || baseKeyword.includes(sLow)`.
2. **Fallback por Macro-Categoria (Nível 2):** se uma camada tiver `0` peças no Nível 1, o app busca peças cujos `styles` contenham palavras-chave associadas à macro-categoria selecionada.

Dessa lógica decorrem **5 achados de auditoria importantes**:

### 2.1 Tag Órfã `"Vintage"` (2 peças)
- Duas peças contêm a string literal `"Vintage"` em `styles`, sem descrição entre parênteses e **sem sub-estilo correspondente** chamado `"Vintage"` em `WARDROBE_STYLE_DATABASE`:
  - `Boina Newsboy / Flat Cap Vintage` (`headwear`)
  - `Luvas de Condução com Dorso Aberto (Driving Gloves)` (`gloves`)
- **Impacto:** como `"vintage workwear".includes("vintage")` é verdadeiro, ambas acabam aparecendo diretamente quando o usuário escolhe **`Vintage Workwear`** (e no fallback da categoria `Retrô, Vintage & Histórica`).

### 2.2 Sub-Estilos Duplicados em Duas Macro-Categorias
- **`Hime Gyaru`** aparece em:
  - `Romântica, Delicada & Fofa`: `Hime Gyaru (Princesa exagerada com babados e laços)`
  - `Moda Japonesa & Asiática`: `Hime Gyaru (Vestidos aristocráticos cheios de babados e tiara)`
- **`Jirai Kei`** aparece em:
  - `Gótica, Punk & Alternativa`: `Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)`
  - `Moda Japonesa & Asiática`: `Jirai Kei (Laços pretos/rosa, babados e plataformas)`
- **Impacto:** como o app ignora o texto entre parênteses ao filtrar, selecionar qualquer uma das duas entradas retorna exatamente o mesmo conjunto de peças; porém, no banco de peças algumas peças trazem a tag de uma categoria e outras a da segunda.

### 2.3 Colisões de Substring (`includes`) no Filtro Direto
Como o filtro verifica `includes` nos dois sentidos em toda a string (incluindo o texto explicativo entre parênteses), certos sub-estilos acabam puxando peças de outros sub-estilos:

| Sub-Estilo Selecionado | Também captura peças marcadas apenas com: | Motivo técnico da colisão |
|---|---|---|
| **Grunge** | `Fairy Grunge` | Substring presente no nome ou na descrição entre parênteses |
| **Gyaru** | `Hime Gyaru` | Substring presente no nome ou na descrição entre parênteses |
| **Maximalism** | `Decora Kei`, `Scene` | Substring presente no nome ou na descrição entre parênteses |
| **Mori Kei** | `Mori Kei Romântico` | Substring presente no nome ou na descrição entre parênteses |
| **Punk** | `Atompunk`, `Biopunk`, `Cyberpunk`, `Dieselpunk`, `Skate Punk`, `Solarpunk`, `Steampunk` | Substring presente no nome ou na descrição entre parênteses |
| **Streetwear** | `K-Fashion Streetwear`, `Scumbro`, `Skater`, `Streetwear Japonês` | Substring presente no nome ou na descrição entre parênteses |
| **Vintage Workwear** | `Vintage` | Substring presente no nome ou na descrição entre parênteses |
| **Workwear** | `Vintage Workwear` | Substring presente no nome ou na descrição entre parênteses |
| **Y2K** | `Acubi Style` | Substring presente no nome ou na descrição entre parênteses |

### 2.4 Ausência de Fallback na Macro-Categoria `Maximalista & Cores Vivas`
- Em `Wardrobe.tsx` (linhas 285–304) e `app.js` (linhas 8098–8117), existem blocos `else if` de afinidade para **9 das 10 macro-categorias**, mas **falta o bloco para `Maximalista & Cores Vivas`**.
- **Impacto:** 7 dos 11 sub-estilos dessa categoria deixam camadas vazias (`null`) quando não têm peça direta:
  - `Dopamine Dressing` (sem `gloves`)
  - `Monochrome` (sem `gloves`, `outerwear`)
  - `Candycore` (sem `gloves`)
  - `Rainbowcore` (sem `gloves`)
  - `Cluttercore` (sem `eyewear`, `gloves`, `outerwear`)
  - `Brat` (sem `gloves`)
  - `Color Blocking` (sem `gloves`)

### 2.5 Cobertura Direta vs. Dependência de Fallback
- Dos **1360 cruzamentos possíveis** (136 sub-estilos × 10 camadas):
  - **144 slots** não possuem peça direta pelo nome-base exato (dependem do fallback de macro-categoria).
  - **136 slots** continuam sem peça direta mesmo considerando o match por `includes`.
- Todos os 136 sub-estilos possuem pelo menos **8 peças diretas** distribuídas em no mínimo **5 camadas** (nenhum sub-estilo está vazio).

---

## 3. Classificação Taxonômica: Que Peças Existem no Guarda-Roupa

Abaixo está a classificação funcional das **483 peças** dentro de cada uma das 10 camadas:

### 🧢 Cabeça & Chapéus (`headwear` — 40 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Boné / Quepe / Visor Cap | 9 | 22.5% |
| Chapéu (Aba / Cartola / Pillbox) | 7 | 17.5% |
| Tiara / Coroa / Faixa de Cabeça | 5 | 12.5% |
| Gorro / Beanie | 3 | 7.5% |
| Boina / Flat Cap | 2 | 5.0% |
| Chapéu Bucket Hat | 2 | 5.0% |
| Laço de Cabelo | 2 | 5.0% |
| Lenço / Bandana de Cabeça | 2 | 5.0% |
| Presilha / Grampo de Cabelo | 2 | 5.0% |
| Balaclava | 1 | 2.5% |
| Bonnet / Touca com Renda | 1 | 2.5% |
| Capacete / Chapéu Espacial | 1 | 2.5% |
| Chapéu de Chef (Toque) | 1 | 2.5% |
| Gorro Trapper / Ushanka | 1 | 2.5% |
| Headphone / Fone Estilizado | 1 | 2.5% |

### 👓 Óculos & Visores (`eyewear` — 23 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Óculos de Sol | 8 | 34.8% |
| Óculos de Grau / Armação | 5 | 21.7% |
| Goggles / Visor | 4 | 17.4% |
| Máscara Facial / Respirador | 2 | 8.7% |
| Óculos de Sol / Esportivo | 2 | 8.7% |
| Adesivo / Joia Facial | 1 | 4.3% |
| Óculos Inteligentes (AR) | 1 | 4.3% |

### 🧤 Luvas & Braços (`gloves` — 22 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Luvas Curtas / Completas | 12 | 54.5% |
| Luvas Sem Dedos (Fingerless) | 4 | 18.2% |
| Aquecedores de Braço / Mangas Destacáveis | 2 | 9.1% |
| Luvas Longas / Manoplas | 2 | 9.1% |
| Luvas Mitene (Mittens) | 1 | 4.5% |
| Munhequeiras | 1 | 4.5% |

### 🎒 Bolsas & Mochilas (`bags` — 30 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Bolsa de Ombro / Mão | 11 | 36.7% |
| Tote Bag / Bolsa Utilitária | 6 | 20.0% |
| Bolsa Tiracolo / Messenger / Satchel | 4 | 13.3% |
| Mochila | 4 | 13.3% |
| Pochete / Pouch Utilitário | 3 | 10.0% |
| Clutch / Bolsa de Festa | 1 | 3.3% |
| Sling Bag Transversal | 1 | 3.3% |

### 🧥 Casacos & Jaquetas (Outerwear) (`outerwear` — 82 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Sobretudo / Trench / Casaco Longo | 19 | 23.2% |
| Jaqueta Puffer / Matelassada | 9 | 11.0% |
| Jaqueta Utilitária (Field / Chore / Barn) | 9 | 11.0% |
| Corta-Vento / Hardshell / Capa de Chuva | 6 | 7.3% |
| Blazer | 5 | 6.1% |
| Jaqueta Jeans | 5 | 6.1% |
| Fleece / Jaqueta Sherpa | 4 | 4.9% |
| Jaqueta Biker / Couro | 4 | 4.9% |
| Jaqueta Bomber | 4 | 4.9% |
| Jaqueta Varsity / Letterman | 4 | 4.9% |
| Parka | 4 | 4.9% |
| Jaqueta Especializada (Aviador / Camurça / Tweed) | 3 | 3.7% |
| Jaqueta Harrington | 3 | 3.7% |
| Colete Acolchoado (Outerwear) | 1 | 1.2% |
| Jaqueta / Casaco Peacoat | 1 | 1.2% |
| Poncho / Capa | 1 | 1.2% |

### 👔 Camisas & Camadas Médias (Midlayer) (`midlayer` — 52 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Camisa Social / Casual / Overshirt | 10 | 19.2% |
| Blusa / Bata | 9 | 17.3% |
| Cardigã / Bolero | 8 | 15.4% |
| Camisa de Flanela | 5 | 9.6% |
| Moletom / Track Jacket / Fleece | 5 | 9.6% |
| Suéter / Tricô | 3 | 5.8% |
| Camisa Esportiva / Jersey | 2 | 3.8% |
| Camisa Polo | 2 | 3.8% |
| Jaleco / Dólmã Profissional | 2 | 3.8% |
| Sobreposição Tradicional Asiática (Haori / Jeogori) | 2 | 3.8% |
| Blusa Segunda Pele (Layering Top) | 1 | 1.9% |
| Camisa Térmica / Rash Guard | 1 | 1.9% |
| Colete de Tricô (Sweater Vest) | 1 | 1.9% |
| Colete Estruturado (Waistcoat) | 1 | 1.9% |

### 👕 Camada de Base & Torso (Base Layer) (`baseLayer` — 58 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Regata / Camisole / Halter | 15 | 25.9% |
| Corset / Espartilho | 7 | 12.1% |
| Baby Tee | 6 | 10.3% |
| Blusa Gola Alta / Henley | 5 | 8.6% |
| Camiseta / Tee | 5 | 8.6% |
| Top / Cropped | 5 | 8.6% |
| Blusa Vitoriana | 4 | 6.9% |
| Body / Bodysuit | 4 | 6.9% |
| Top / Biquíni / Tomara-que-caia | 4 | 6.9% |
| Top / Malha Rede (Fishnet / Mesh) | 3 | 5.2% |

### 👖 Calças, Saias & Pernas (Bottoms) (`bottoms` — 84 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Saia / Minissaia | 19 | 22.6% |
| Calça Casual / Técnica / Legging | 13 | 15.5% |
| Shorts / Bermuda / Bloomers | 13 | 15.5% |
| Calça de Alfaiataria / Chino / Montaria | 11 | 13.1% |
| Vestido | 10 | 11.9% |
| Calça Jeans | 6 | 7.1% |
| Macacão / Jardineira | 4 | 4.8% |
| Peça Estrutural / Arnês / Chaps | 4 | 4.8% |
| Calça Cargo / Parachute | 3 | 3.6% |
| Saia-Shorts (Skort) | 1 | 1.2% |

### 👢 Calçados & Pés (Footwear) (`footwearAndHosiery` — 60 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Bota | 14 | 23.3% |
| Meia / Meia-Calça / Polaina | 13 | 21.7% |
| Tênis / Sneaker | 9 | 15.0% |
| Tamanco / Sandália / Chinelo | 7 | 11.7% |
| Sapato Mary Jane | 5 | 8.3% |
| Sapato Social / Loafer / Oxford | 5 | 8.3% |
| Sapato de Salto | 3 | 5.0% |
| Coturno | 2 | 3.3% |
| Sapatilha | 1 | 1.7% |
| Sapato Plataforma (Rocking Horse) | 1 | 1.7% |

### 💍 Joias & Acessórios (`accessories` — 32 peças)

| Tipo / Classificação de Peça | Qtd. | % da Camada |
|---|---:|---:|
| Colar / Gargantilha (Choker) | 8 | 25.0% |
| Broche / Relógio de Bolso / Pingente / Fita | 4 | 12.5% |
| Cinto | 4 | 12.5% |
| Brinco / Ear Cuff | 3 | 9.4% |
| Cachecol / Lenço de Pescoço / Polaina | 3 | 9.4% |
| Pulseira / Bracelete / Relógio | 3 | 9.4% |
| Gravata / Gravata Borboleta | 2 | 6.3% |
| Anéis | 1 | 3.1% |
| Asas Decorativas | 1 | 3.1% |
| Avental | 1 | 3.1% |
| Corrente Corporal (Body Chain) | 1 | 3.1% |
| Corrente de Óculos | 1 | 3.1% |

---

## 4. Auditoria por Macro-Categoria e Sub-Estilo (Matriz de Cobertura)

Legenda das camadas: `HW` Cabeça · `EW` Óculos · `GL` Luvas · `BG` Bolsas · `OW` Casacos · `ML` Camada Média · `BL` Torso/Base · `BT` Pernas/Vestidos · `FW` Calçados/Meias · `AC` Joias/Acessórios.  
Os números mostram a quantidade de peças por **Match Exato (Nome-Base)**; quando o match em runtime (`includes`) retorna mais peças por colisão, o valor em runtime aparece entre parênteses: `exato (runtime)`.

### Categoria: Moda Urbana & Streetwear (15 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Streetwear** | 40 (62) | 4 (7) | 2 (3) | 0 | 5 (7) | 6 (8) | 3 (7) | 4 (5) | 7 (12) | 5 (9) | 4 | GL |
| **Y2K** | 68 (77) | 4 (5) | 6 | 0 | 4 (5) | 13 (14) | 4 (6) | 10 | 14 (16) | 6 (7) | 7 (8) | GL |
| **Gorpcore** | 41 | 4 | 2 | 1 | 6 | 12 | 2 | 2 | 6 | 4 | 2 | Nenhuma (10/10) |
| **Techwear** | 36 | 2 | 7 | 2 | 3 | 3 | 2 | 4 | 8 | 2 | 3 | Nenhuma (10/10) |
| **Indie Sleaze** | 31 | 3 | 3 | 0 | 2 | 0 | 5 | 5 | 6 | 3 | 4 | GL, OW |
| **Blokecore** | 12 | 1 | 1 | 0 | 1 | 1 | 3 | 1 | 1 | 2 | 1 | GL |
| **Skater** | 30 | 5 | 1 | 0 | 3 | 2 | 3 | 2 | 8 | 5 | 1 | GL |
| **McBling** | 19 | 1 | 3 | 0 | 1 | 0 | 1 | 5 | 4 | 3 | 1 | GL, OW |
| **Hypebeast** | 22 | 3 | 2 | 0 | 1 | 3 | 3 | 2 | 2 | 2 | 4 | GL |
| **Street Goth** | 18 | 2 | 1 | 3 | 0 | 6 | 1 | 0 | 1 | 0 | 4 | BG, BL, FW |
| **Normcore** | 50 | 6 | 2 | 0 | 5 | 6 | 7 | 6 | 6 | 9 | 3 | GL |
| **Blokette** | 10 | 2 | 0 | 0 | 2 | 0 | 1 | 1 | 1 | 2 | 1 | EW, GL, OW |
| **Scumbro** | 17 | 1 | 1 | 0 | 2 | 3 | 1 | 1 | 5 | 3 | 0 | GL, AC |
| **Skate Punk** | 14 | 1 | 0 | 1 | 0 | 1 | 3 | 2 | 1 | 2 | 3 | EW, BG |
| **Streetwear Japonês** | 9 | 2 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | EW, GL |

### Categoria: Elegante & Sofisticada (13 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Office Siren** | 31 | 0 | 1 | 0 | 2 | 4 | 3 | 5 | 6 | 7 | 3 | HW, GL |
| **Old Money** | 60 | 7 | 3 | 2 | 3 | 12 | 8 | 2 | 10 | 9 | 4 | Nenhuma (10/10) |
| **Dark Academia** | 43 | 2 | 2 | 1 | 3 | 8 | 6 | 4 | 5 | 7 | 5 | Nenhuma (10/10) |
| **Quiet Luxury** | 56 | 3 | 4 | 1 | 2 | 11 | 5 | 6 | 11 | 8 | 5 | Nenhuma (10/10) |
| **Preppy** | 50 | 4 | 1 | 2 | 2 | 5 | 10 | 3 | 9 | 9 | 5 | Nenhuma (10/10) |
| **Corporate Chic** | 36 | 0 | 2 | 1 | 3 | 6 | 5 | 3 | 6 | 6 | 4 | HW |
| **Light Academia** | 39 | 6 | 2 | 0 | 2 | 3 | 8 | 2 | 6 | 4 | 6 | GL |
| **Mob Wife** | 21 | 2 | 1 | 1 | 2 | 4 | 1 | 0 | 1 | 3 | 6 | BL |
| **Clean Girl** | 45 | 4 | 2 | 0 | 3 | 0 | 5 | 9 | 9 | 9 | 4 | GL, OW |
| **Librarian Chic** | 18 | 2 | 2 | 0 | 2 | 0 | 2 | 0 | 2 | 2 | 6 | GL, OW, BL |
| **Business Casual** | 33 | 2 | 1 | 0 | 2 | 5 | 6 | 3 | 4 | 5 | 5 | GL |
| **Heritage Style** | 44 | 5 | 3 | 3 | 2 | 12 | 5 | 3 | 3 | 4 | 4 | Nenhuma (10/10) |
| **Sloane Ranger** | 28 | 4 | 1 | 3 | 1 | 3 | 4 | 2 | 2 | 3 | 5 | Nenhuma (10/10) |

### Categoria: Romântica, Delicada & Fofa (16 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Coquette** | 38 | 2 | 1 | 2 | 2 | 2 | 4 | 6 | 6 | 7 | 6 | Nenhuma (10/10) |
| **Balletcore** | 15 | 2 | 0 | 2 | 1 | 0 | 2 | 2 | 3 | 2 | 1 | EW, OW |
| **Fairy Kei** | 17 | 2 | 2 | 0 | 1 | 1 | 2 | 3 | 1 | 3 | 2 | GL |
| **Decora Kei** | 17 | 2 | 3 | 0 | 2 | 0 | 2 | 3 | 1 | 2 | 2 | GL, OW |
| **Princesscore** | 16 | 2 | 0 | 1 | 1 | 0 | 3 | 1 | 3 | 1 | 4 | EW, OW |
| **Gothic Lolita** | 25 | 4 | 0 | 3 | 0 | 0 | 4 | 4 | 4 | 5 | 1 | EW, BG, OW |
| **Soft Girl** | 37 | 5 | 3 | 2 | 1 | 3 | 5 | 5 | 3 | 7 | 3 | Nenhuma (10/10) |
| **Dollette** | 20 | 3 | 1 | 2 | 1 | 0 | 4 | 1 | 3 | 3 | 2 | OW |
| **Hime Gyaru** | 36 | 4 | 2 | 2 | 2 | 3 | 5 | 3 | 5 | 6 | 4 | Nenhuma (10/10) |
| **Yume Kawaii** | 18 | 4 | 1 | 0 | 3 | 1 | 3 | 1 | 2 | 2 | 1 | GL |
| **Angelcore** | 15 | 3 | 1 | 1 | 1 | 1 | 4 | 1 | 2 | 0 | 1 | FW |
| **Lovecore** | 16 | 3 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | Nenhuma (10/10) |
| **Shoujo Kei** | 15 | 2 | 0 | 1 | 2 | 0 | 2 | 1 | 2 | 2 | 3 | EW, OW |
| **Larme Kei** | 22 | 3 | 0 | 2 | 2 | 1 | 4 | 2 | 1 | 3 | 4 | EW |
| **Mori Kei Romântico** | 14 | 2 | 1 | 1 | 1 | 1 | 2 | 1 | 3 | 1 | 1 | Nenhuma (10/10) |
| **Cottage Lolita** | 8 | 1 | 0 | 1 | 1 | 0 | 2 | 1 | 1 | 1 | 0 | EW, OW, AC |

### Categoria: Gótica, Punk & Alternativa (14 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Romantic Goth** | 33 | 2 | 0 | 4 | 1 | 5 | 4 | 7 | 4 | 4 | 2 | EW |
| **Punk** | 27 (110) | 1 (12) | 0 (9) | 5 (9) | 1 (6) | 3 (14) | 1 (8) | 3 (13) | 6 (20) | 4 (11) | 3 (8) | EW |
| **Grunge** | 21 (29) | 1 (2) | 0 (1) | 2 | 0 (1) | 2 (3) | 3 (4) | 4 | 2 (3) | 4 (5) | 3 (4) | EW, BG |
| **Cyber Goth** | 23 | 0 | 1 | 2 | 1 | 2 | 1 | 5 | 3 | 5 | 3 | HW |
| **Whimsigoth** | 24 | 3 | 1 | 3 | 1 | 2 | 3 | 2 | 1 | 2 | 6 | Nenhuma (10/10) |
| **Pastel Goth** | 10 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 0 | 3 | 1 | EW, BT |
| **Mall Goth** | 23 | 2 | 0 | 3 | 1 | 2 | 1 | 3 | 2 | 5 | 4 | EW |
| **Emo** | 17 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 2 | 5 | Nenhuma (10/10) |
| **Scene** | 22 | 2 | 1 | 3 | 3 | 0 | 1 | 2 | 2 | 2 | 6 | OW |
| **Deathrock** | 19 | 1 | 1 | 2 | 1 | 1 | 1 | 4 | 1 | 3 | 4 | Nenhuma (10/10) |
| **Rivethead** | 19 | 1 | 3 | 5 | 1 | 1 | 1 | 1 | 1 | 1 | 4 | Nenhuma (10/10) |
| **Visual Kei** | 25 | 3 | 1 | 3 | 1 | 3 | 4 | 1 | 2 | 3 | 4 | Nenhuma (10/10) |
| **Jirai Kei** | 17 | 1 | 1 | 1 | 2 | 0 | 1 | 2 | 1 | 5 | 3 | OW |
| **Fairy Grunge** | 10 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | Nenhuma (10/10) |

### Categoria: Natural, Campestre & Boêmia (16 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Cottagecore** | 33 | 3 | 1 | 2 | 1 | 5 | 5 | 2 | 6 | 5 | 3 | Nenhuma (10/10) |
| **Boho Chic** | 45 | 7 | 1 | 1 | 4 | 4 | 6 | 1 | 10 | 5 | 6 | Nenhuma (10/10) |
| **Mori Kei** | 23 (29) | 2 (3) | 1 | 1 | 0 (1) | 5 | 4 (5) | 0 (1) | 6 (7) | 3 | 1 (2) | BG, BL |
| **Coastal Grandmother** | 19 | 4 | 1 | 0 | 1 | 1 | 1 | 2 | 2 | 3 | 4 | GL |
| **Goblincore** | 21 | 1 | 0 | 1 | 1 | 3 | 3 | 1 | 5 | 3 | 3 | EW |
| **Fairycore** | 18 | 2 | 1 | 1 | 1 | 1 | 3 | 3 | 3 | 1 | 2 | Nenhuma (10/10) |
| **Forestcore** | 19 | 3 | 0 | 0 | 2 | 2 | 3 | 1 | 4 | 3 | 1 | EW, GL |
| **Granola** | 34 | 3 | 0 | 3 | 2 | 5 | 3 | 1 | 7 | 6 | 4 | EW |
| **Farmcore** | 20 | 2 | 0 | 1 | 1 | 5 | 3 | 2 | 3 | 2 | 1 | EW |
| **Bloomcore** | 12 | 1 | 0 | 1 | 2 | 0 | 1 | 1 | 2 | 2 | 2 | EW, OW |
| **Cabincore** | 28 | 3 | 0 | 3 | 0 | 6 | 6 | 1 | 3 | 4 | 2 | EW, BG |
| **Coastal Cowgirl** | 22 | 2 | 1 | 0 | 4 | 2 | 3 | 2 | 5 | 1 | 2 | GL |
| **Coconut Girl** | 22 | 2 | 1 | 0 | 2 | 0 | 3 | 3 | 7 | 2 | 2 | GL, OW |
| **Mermaidcore** | 16 | 1 | 2 | 0 | 2 | 0 | 1 | 3 | 3 | 3 | 1 | GL, OW |
| **Beachcore** | 23 | 2 | 1 | 0 | 2 | 0 | 3 | 4 | 6 | 3 | 2 | GL, OW |
| **Sea Witch** | 18 | 2 | 0 | 0 | 1 | 2 | 2 | 4 | 4 | 1 | 2 | EW, GL |

### Categoria: Futurista & Tecnológica (13 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Cyberpunk** | 32 | 3 | 6 | 2 | 3 | 6 | 0 | 4 | 5 | 1 | 2 | ML |
| **Vaporwave** | 19 | 2 | 3 | 1 | 1 | 2 | 1 | 3 | 2 | 3 | 1 | Nenhuma (10/10) |
| **Steampunk** | 16 | 3 | 3 | 0 | 1 | 0 | 1 | 2 | 3 | 1 | 2 | GL, OW |
| **Solarpunk** | 17 | 2 | 1 | 1 | 1 | 1 | 4 | 1 | 4 | 1 | 1 | Nenhuma (10/10) |
| **Chromecore** | 22 | 2 | 4 | 1 | 1 | 2 | 3 | 2 | 3 | 2 | 2 | Nenhuma (10/10) |
| **Y3K** | 23 | 2 | 3 | 1 | 1 | 4 | 3 | 2 | 2 | 4 | 1 | Nenhuma (10/10) |
| **Cybercore** | 22 | 2 | 5 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | Nenhuma (10/10) |
| **Atompunk** | 15 | 3 | 2 | 1 | 2 | 0 | 1 | 1 | 3 | 1 | 1 | OW |
| **Dieselpunk** | 17 | 4 | 2 | 1 | 1 | 2 | 1 | 1 | 2 | 1 | 2 | Nenhuma (10/10) |
| **Biopunk** | 10 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | Nenhuma (10/10) |
| **Space Age** | 14 | 2 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 3 | 0 | AC |
| **Industrial Fashion** | 21 | 0 | 3 | 2 | 1 | 3 | 1 | 4 | 4 | 2 | 1 | HW |
| **Post-Apocalyptic** | 20 | 1 | 2 | 4 | 2 | 4 | 0 | 0 | 2 | 2 | 3 | ML, BL |

### Categoria: Retrô, Vintage & Histórica (14 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Rockabilly** | 33 | 5 | 3 | 2 | 1 | 2 | 2 | 1 | 7 | 5 | 5 | Nenhuma (10/10) |
| **70s Hippie** | 28 | 4 | 1 | 1 | 3 | 3 | 4 | 1 | 5 | 4 | 2 | Nenhuma (10/10) |
| **80s Glam** | 14 | 1 | 1 | 2 | 1 | 2 | 1 | 1 | 2 | 2 | 1 | Nenhuma (10/10) |
| **90s Minimalism** | 19 | 2 | 1 | 0 | 2 | 0 | 2 | 4 | 2 | 2 | 4 | GL, OW |
| **Victorian-Inspired** | 21 | 2 | 0 | 1 | 1 | 0 | 3 | 5 | 3 | 1 | 5 | EW, OW |
| **Regencycore** | 20 | 2 | 1 | 2 | 2 | 0 | 3 | 2 | 2 | 2 | 4 | OW |
| **Rococore** | 23 | 2 | 0 | 3 | 2 | 1 | 3 | 1 | 2 | 4 | 5 | EW |
| **Edwardian** | 20 | 3 | 1 | 2 | 2 | 0 | 2 | 0 | 1 | 4 | 5 | OW, BL |
| **Mod 60s** | 20 | 3 | 1 | 1 | 0 | 2 | 1 | 1 | 4 | 5 | 2 | BG |
| **Pin-Up** | 20 | 3 | 2 | 1 | 1 | 0 | 0 | 1 | 4 | 5 | 3 | OW, ML |
| **Old Hollywood Glamour** | 26 | 4 | 2 | 3 | 2 | 1 | 2 | 2 | 3 | 3 | 4 | Nenhuma (10/10) |
| **Americana** | 26 | 2 | 2 | 1 | 1 | 5 | 4 | 1 | 4 | 4 | 2 | Nenhuma (10/10) |
| **Westerncore** | 15 | 1 | 1 | 1 | 1 | 3 | 1 | 1 | 3 | 2 | 1 | Nenhuma (10/10) |
| **Vintage Workwear** | 25 (26) | 5 | 0 | 2 (3) | 2 | 3 | 3 | 1 | 4 | 3 | 2 | EW |

### Categoria: Esportiva & Atividades (13 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Tenniscore** | 19 | 2 | 0 | 1 | 1 | 3 | 3 | 2 | 2 | 4 | 1 | EW |
| **Militarycore** | 24 | 4 | 2 | 2 | 1 | 7 | 0 | 0 | 1 | 3 | 4 | ML, BL |
| **Workwear** | 32 (38) | 3 (6) | 1 | 3 | 2 (3) | 8 | 3 | 1 | 5 (6) | 4 (5) | 2 | Nenhuma (10/10) |
| **Bikercore** | 19 | 1 | 1 | 4 | 0 | 3 | 0 | 1 | 4 | 1 | 4 | BG, ML |
| **Equestrian** | 12 | 2 | 0 | 1 | 1 | 3 | 0 | 0 | 1 | 2 | 2 | EW, ML, BL |
| **Athleisure** | 35 | 2 | 2 | 1 | 5 | 5 | 4 | 3 | 8 | 5 | 0 | AC |
| **Gymcore** | 27 | 2 | 1 | 2 | 2 | 3 | 3 | 4 | 6 | 4 | 0 | AC |
| **Surfcore** | 20 | 1 | 1 | 1 | 2 | 0 | 4 | 3 | 5 | 1 | 2 | OW |
| **Ski Bunny** | 15 | 2 | 1 | 2 | 1 | 3 | 1 | 0 | 1 | 2 | 2 | BL |
| **Fisherman Aesthetic** | 15 | 2 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | Nenhuma (10/10) |
| **Climbercore** | 26 | 1 | 1 | 1 | 2 | 7 | 2 | 1 | 5 | 4 | 2 | Nenhuma (10/10) |
| **Pilates Princess** | 21 | 2 | 0 | 1 | 1 | 0 | 3 | 5 | 2 | 4 | 3 | EW, OW |
| **Chefcore** | 11 | 2 | 1 | 1 | 1 | 0 | 1 | 1 | 2 | 1 | 1 | OW |

### Categoria: Maximalista & Cores Vivas (11 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Barbiecore** | 27 | 2 | 2 | 1 | 2 | 4 | 4 | 4 | 3 | 3 | 2 | Nenhuma (10/10) |
| **Maximalism** | 19 (47) | 1 (5) | 0 (4) | 0 (3) | 2 (4) | 5 | 2 (4) | 3 (5) | 2 (5) | 2 (4) | 2 (8) | EW, GL |
| **Dopamine Dressing** | 22 | 1 | 2 | 0 | 2 | 3 | 3 | 3 | 4 | 2 | 2 | GL |
| **Monochrome** | 15 | 1 | 1 | 0 | 1 | 0 | 2 | 3 | 2 | 4 | 1 | GL, OW |
| **Candycore** | 18 | 3 | 2 | 0 | 3 | 1 | 2 | 1 | 2 | 2 | 2 | GL |
| **Rainbowcore** | 13 | 1 | 1 | 0 | 2 | 2 | 1 | 1 | 3 | 1 | 1 | GL |
| **Cluttercore** | 12 | 1 | 0 | 0 | 2 | 0 | 1 | 1 | 2 | 1 | 4 | EW, GL, OW |
| **Dark Luxury** | 21 | 2 | 1 | 1 | 2 | 1 | 2 | 3 | 2 | 2 | 5 | Nenhuma (10/10) |
| **Brat** | 23 | 2 | 3 | 0 | 3 | 1 | 1 | 3 | 3 | 4 | 3 | GL |
| **Color Blocking** | 12 | 1 | 1 | 0 | 1 | 1 | 1 | 3 | 2 | 1 | 1 | GL |
| **Texture Mixing** | 12 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | 1 | Nenhuma (10/10) |

### Categoria: Moda Japonesa & Asiática (11 sub-estilos)

| Sub-Estilo | Total Peças | HW | EW | GL | BG | OW | ML | BL | BT | FW | AC | Camadas sem Match Direto |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Gyaru** | 34 (61) | 2 (5) | 3 (4) | 0 (2) | 2 (3) | 3 (5) | 2 (6) | 6 (8) | 6 (10) | 5 (10) | 5 (8) | GL |
| **Hime Gyaru** | 36 | 4 | 2 | 2 | 2 | 3 | 5 | 3 | 5 | 6 | 4 | Nenhuma (10/10) |
| **Acubi Style** | 23 | 1 | 1 | 0 | 2 | 5 | 3 | 4 | 5 | 1 | 1 | GL |
| **Jirai Kei** | 17 | 1 | 1 | 1 | 2 | 0 | 1 | 2 | 1 | 5 | 3 | OW |
| **Korean Minimalist** | 38 | 1 | 1 | 0 | 1 | 10 | 5 | 6 | 7 | 4 | 3 | GL |
| **Kogal** | 19 | 1 | 1 | 1 | 1 | 1 | 4 | 1 | 1 | 4 | 4 | Nenhuma (10/10) |
| **Harajuku Street** | 25 | 3 | 2 | 0 | 3 | 4 | 3 | 3 | 0 | 5 | 2 | GL, BT |
| **Ouji Fashion** | 16 | 1 | 0 | 2 | 2 | 0 | 4 | 0 | 3 | 2 | 2 | EW, OW, BL |
| **Mizuiro** | 17 | 2 | 1 | 0 | 2 | 2 | 5 | 2 | 1 | 2 | 0 | GL, AC |
| **Ulzzang** | 12 | 1 | 2 | 0 | 1 | 1 | 3 | 1 | 1 | 2 | 0 | GL, AC |
| **K-Fashion Streetwear** | 10 | 1 | 1 | 0 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | GL |

---

## 5. Catálogo Auditado Completo — Todas as 483 Peças

Cada peça abaixo é classificada por seu **Tipo Funcional**, **Origem da Especificação Técnica** (`Completa` no DB ou `Dinâmica` via `getEnrichedPieceSpecs`), **Macro-Categorias** e **Sub-Estilos** em que aparece (sem truncamento).

### 🧢 Cabeça & Chapéus (`headwear` — 40 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Boné Dad Cap Desestruturado** | Boné / Quepe / Visor Cap | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Normcore, Streetwear, Skater, Gorpcore, Gymcore, Athleisure, Tenniscore | — |
| 2 | **Boné Snapback de Aba Reta** | Boné / Quepe / Visor Cap | Completa | Moda Urbana & Streetwear | Streetwear, Skater, Hypebeast, Streetwear Japonês, Normcore | — |
| 3 | **Chapéu Bucket Hat / Pescador** | Chapéu Bucket Hat | Completa | Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Streetwear, Gorpcore, Y2K, Granola, Boho Chic, Skater, Normcore | — |
| 4 | **Boné de Patrulha Militar / Field Cap** | Boné / Quepe / Visor Cap | Completa | Esportiva & Atividades; Moda Urbana & Streetwear; Futurista & Tecnológica | Militarycore, Workwear, Techwear, Dieselpunk, Cyberpunk | Puxada por: Punk |
| 5 | **Boina Clássica Basca** | Boina / Flat Cap | Completa | Elegante & Sofisticada; Natural, Campestre & Boêmia; Esportiva & Atividades | Dark Academia, Boho Chic, Old Money, Light Academia, Militarycore, Heritage Style, Quiet Luxury | — |
| 6 | **Boina Newsboy / Flat Cap Vintage** | Boina / Flat Cap | Completa | Elegante & Sofisticada; Retrô, Vintage & Histórica | Old Money, Dark Academia, Vintage Workwear, Heritage Style, Rockabilly | Tag órfã: `Vintage` · Puxada por: Workwear |
| 7 | **Gorro Beanie de Malha Canelada** | Gorro / Beanie | Completa | Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Natural, Campestre & Boêmia; Esportiva & Atividades | Skater, Grunge, Normcore, Streetwear, Cabincore, Fisherman Aesthetic | — |
| 8 | **Balaclava Técnica Tática** | Balaclava | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica; Esportiva & Atividades | Techwear, Gorpcore, Street Goth, Cyberpunk, Militarycore | Puxada por: Punk |
| 9 | **Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)** | Chapéu (Aba / Cartola / Pillbox) | Completa | Gótica, Punk & Alternativa; Natural, Campestre & Boêmia; Futurista & Tecnológica; Romântica, Delicada & Fofa | Whimsigoth, Sea Witch, Steampunk, Romantic Goth, Gothic Lolita, Visual Kei | Puxada por: Punk |
| 10 | **Oversized Satin Hair Bow** | Laço de Cabelo | Dinâmica | Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Maximalista & Cores Vivas | Coquette, Blokette, Princesscore, Dollette, Lovecore, Shoujo Kei, Larme Kei, Hime Gyaru, Balletcore, Barbiecore, Soft Girl | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 11 | **Crochet Bucket Hat** | Chapéu Bucket Hat | Dinâmica | Maximalista & Cores Vivas; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Futurista & Tecnológica | Dopamine Dressing, Rainbowcore, Candycore, Color Blocking, Maximalism, Cluttercore, Coconut Girl, 70s Hippie, Boho Chic, Texture Mixing, Solarpunk | Puxada por: Punk |
| 12 | **Wide-Brim Straw Sun Hat** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Elegante & Sofisticada; Futurista & Tecnológica | Coastal Grandmother, Coastal Cowgirl, Coconut Girl, Beachcore, Boho Chic, Cottagecore, Farmcore, Surfcore, Mermaidcore, Old Money, Light Academia, Mori Kei, Solarpunk | Puxada por: Punk |
| 13 | **Rhinestone Tiara & Crown** | Tiara / Coroa / Faixa de Cabeça | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Retrô, Vintage & Histórica; Maximalista & Cores Vivas | Princesscore, Angelcore, Hime Gyaru, Rococore, Barbiecore, Dollette, Yume Kawaii, Old Hollywood Glamour, Gyaru | `Hime Gyaru` em 2 cats |
| 14 | **Animal-Ear Knit Beanie** | Gorro / Beanie | Dinâmica | Romântica, Delicada & Fofa; Maximalista & Cores Vivas; Moda Japonesa & Asiática | Yume Kawaii, Decora Kei, Fairy Kei, Candycore, Soft Girl, Larme Kei, Harajuku Street, Lovecore | Puxada por: Maximalism |
| 15 | **Flower Crown** | Tiara / Coroa / Faixa de Cabeça | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa | Fairycore, Bloomcore, Cottagecore, Forestcore, Angelcore, Mori Kei, Boho Chic, 70s Hippie, Whimsigoth, Mori Kei Romântico | — |
| 16 | **Lace Bonnet with Ribbon Ties** | Bonnet / Touca com Renda | Dinâmica | Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Gothic Lolita, Cottage Lolita, Dollette, Regencycore, Victorian-Inspired, Edwardian, Cottagecore, Mori Kei Romântico, Shoujo Kei | Puxada por: Mori Kei |
| 17 | **Padded Alice Headband** | Tiara / Coroa / Faixa de Cabeça | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Romântica, Delicada & Fofa; Natural, Campestre & Boêmia | Sloane Ranger, Preppy, Light Academia, Clean Girl, Old Money, Blokette, Librarian Chic, Soft Girl, Coastal Grandmother, Business Casual | — |
| 18 | **Cat-Ear Headphones** | Headphone / Fone Estilizado | Dinâmica | Romântica, Delicada & Fofa; Futurista & Tecnológica; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Yume Kawaii, Cybercore, Harajuku Street, Vaporwave, Y2K, Decora Kei, Mizuiro, Candycore | Puxada por: Maximalism |
| 19 | **Double Ribbon Pigtail Bows** | Laço de Cabelo | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa | Jirai Kei, Larme Kei, Kogal, Harajuku Street, Scene, Emo, Gothic Lolita, Mall Goth | Puxada por: Maximalism · `Jirai Kei` em 2 cats |
| 20 | **Halo Headband with Feather Wings** | Tiara / Coroa / Faixa de Cabeça | Dinâmica | Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Natural, Campestre & Boêmia | Angelcore, Lovecore, Yume Kawaii, Fairy Kei, Pastel Goth, Fairy Grunge, Fairycore | Puxada por: Grunge |
| 21 | **Pillbox Hat with Netted Veil** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Maximalista & Cores Vivas | Old Hollywood Glamour, Mod 60s, Pin-Up, Edwardian, Sloane Ranger, Rockabilly, Rococore, Dark Luxury | — |
| 22 | **Silk Head Scarf** | Lenço / Bandana de Cabeça | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Natural, Campestre & Boêmia; Esportiva & Atividades | Old Hollywood Glamour, Sloane Ranger, Coastal Grandmother, Quiet Luxury, Mod 60s, Pin-Up, Old Money, Equestrian, 90s Minimalism | — |
| 23 | **Tortoiseshell Claw Clip** | Presilha / Grampo de Cabelo | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Esportiva & Atividades | Clean Girl, Y2K, Brat, Normcore, Business Casual, Light Academia, Indie Sleaze, 90s Minimalism, Pilates Princess, Monochrome | — |
| 24 | **Chrome Visor Cap** | Boné / Quepe / Visor Cap | Dinâmica | Futurista & Tecnológica | Space Age, Chromecore, Y3K, Cybercore, Vaporwave, Atompunk, Cyberpunk | Puxada por: Punk |
| 25 | **Floppy Felt Wide-Brim Hat** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Elegante & Sofisticada; Moda Urbana & Streetwear | 70s Hippie, Boho Chic, Mob Wife, Old Hollywood Glamour, Indie Sleaze, Goblincore, Forestcore, Heritage Style | — |
| 26 | **Pearl Hair Pins** | Presilha / Grampo de Cabelo | Dinâmica | Elegante & Sofisticada; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Clean Girl, Coquette, Old Money, Quiet Luxury, Soft Girl, Hime Gyaru, Light Academia, Librarian Chic, Balletcore | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 27 | **Structured Curved-Brim Ball Cap** | Boné / Quepe / Visor Cap | Dinâmica | Moda Japonesa & Asiática; Moda Urbana & Streetwear; Elegante & Sofisticada | K-Fashion Streetwear, Ulzzang, Korean Minimalist, Acubi Style, Mizuiro, Streetwear Japonês, Clean Girl, Hypebeast | Puxada por: Streetwear, Y2K |
| 28 | **Felt Cowboy Hat** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Esportiva & Atividades | Westerncore, Coastal Cowgirl, Americana, Rockabilly, Farmcore, Equestrian | — |
| 29 | **Folded Bandana Head Wrap** | Lenço / Bandana de Cabeça | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Chefcore, Rockabilly, Pin-Up, Workwear, Vintage Workwear, Skate Punk, Scumbro, Boho Chic, 70s Hippie | Puxada por: Streetwear, Punk |
| 30 | **Pom-Pom Knit Beanie** | Gorro / Beanie | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Elegante & Sofisticada | Ski Bunny, Gorpcore, Granola, Cabincore, Climbercore, Soft Girl, Preppy, Heritage Style, Blokecore | — |
| 31 | **Rhinestone Trucker Cap** | Boné / Quepe / Visor Cap | Dinâmica | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Gótica, Punk & Alternativa | McBling, Y2K, Brat, Gyaru, Hypebeast, Indie Sleaze, Scene, Skater | Puxada por: Streetwear, Maximalism |
| 32 | **Space Age Bubble Helmet Hat** | Capacete / Chapéu Espacial | Dinâmica | Futurista & Tecnológica; Retrô, Vintage & Histórica | Space Age, Atompunk, Mod 60s, Y3K, Chromecore | Puxada por: Punk |
| 33 | **Straw Boater Hat** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica | Preppy, Old Money, Sloane Ranger, Light Academia, Regencycore, Edwardian, Americana, Rockabilly | — |
| 34 | **Faux Fur Trapper Hat** | Gorro Trapper / Ushanka | Dinâmica | Elegante & Sofisticada; Esportiva & Atividades; Natural, Campestre & Boêmia; Maximalista & Cores Vivas; Futurista & Tecnológica | Mob Wife, Ski Bunny, Cabincore, Dark Luxury, Forestcore, Granola, Dieselpunk | Puxada por: Punk |
| 35 | **Studded Leather Biker Cap** | Boné / Quepe / Visor Cap | Dinâmica | Esportiva & Atividades; Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Bikercore, Punk, Rivethead, Deathrock, Mall Goth, Street Goth, Visual Kei | — |
| 36 | **Leather Aviator Flight Cap** | Boné / Quepe / Visor Cap | Dinâmica | Futurista & Tecnológica; Esportiva & Atividades; Retrô, Vintage & Histórica | Dieselpunk, Militarycore, Atompunk, Steampunk, Post-Apocalyptic, Vintage Workwear, Biopunk | Puxada por: Punk, Workwear |
| 37 | **Mini Top Hat with Lace & Roses** | Chapéu (Aba / Cartola / Pillbox) | Dinâmica | Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Futurista & Tecnológica; Retrô, Vintage & Histórica; Moda Japonesa & Asiática | Gothic Lolita, Romantic Goth, Steampunk, Visual Kei, Whimsigoth, Victorian-Inspired, Hime Gyaru, Dieselpunk, Ouji Fashion | Puxada por: Punk, Gyaru · `Hime Gyaru` em 2 cats |
| 38 | **Terry Cloth Headband** | Tiara / Coroa / Faixa de Cabeça | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Elegante & Sofisticada | Tenniscore, 80s Glam, Gymcore, Athleisure, Pilates Princess, Preppy | — |
| 39 | **Greek Fisherman Cap** | Boné / Quepe / Visor Cap | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Retrô, Vintage & Histórica; Elegante & Sofisticada | Fisherman Aesthetic, Sea Witch, Beachcore, Normcore, Vintage Workwear, Coastal Grandmother, Heritage Style | Puxada por: Workwear |
| 40 | **Classic Chef Toque** | Chapéu de Chef (Toque) | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica | Chefcore, Workwear, Vintage Workwear | — |

### 👓 Óculos & Visores (`eyewear` — 23 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Óculos com Armação Metálica Redonda Vintage** | Óculos de Grau / Armação | Completa | Elegante & Sofisticada; Futurista & Tecnológica; Natural, Campestre & Boêmia | Dark Academia, Steampunk, Librarian Chic, Light Academia, Cottagecore, Old Money, Quiet Luxury | Puxada por: Punk |
| 2 | **Óculos Retangulares Estruturados (Office Siren)** | Óculos de Grau / Armação | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Clean Girl, Quiet Luxury, Old Money | — |
| 3 | **Óculos Cat-Eye Glamour Vintage** | Óculos de Grau / Armação | Completa | Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Elegante & Sofisticada | Old Hollywood Glamour, Pin-Up, Coquette, Soft Girl, Heritage Style, Rockabilly | — |
| 4 | **Óculos Aviador Clássico com Ponte Dupla** | Óculos de Sol / Esportivo | Completa | Retrô, Vintage & Histórica; Esportiva & Atividades; Moda Urbana & Streetwear; Elegante & Sofisticada | Americana, Militarycore, Bikercore, Streetwear, Normcore, Heritage Style, Rockabilly | — |
| 5 | **Óculos Esportivos Envolventes (Wraparound)** | Óculos de Sol / Esportivo | Completa | Esportiva & Atividades; Moda Urbana & Streetwear; Futurista & Tecnológica | Athleisure, Blokecore, Gorpcore, Y2K, Gymcore, Cyberpunk | Puxada por: Punk |
| 6 | **Goggles de Proteção Industrial / Aventura** | Goggles / Visor | Completa | Futurista & Tecnológica; Gótica, Punk & Alternativa; Esportiva & Atividades; Moda Urbana & Streetwear | Steampunk, Industrial Fashion, Rivethead, Workwear, Post-Apocalyptic, Cyberpunk, Techwear | Puxada por: Punk |
| 7 | **Visor Shield Monobloco Cyberpunk** | Goggles / Visor | Completa | Futurista & Tecnológica; Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Cyberpunk, Y3K, Cybercore, Chromecore, Cyber Goth, Techwear | Puxada por: Punk |
| 8 | **Óculos Inteligentes / AR Smart Glasses** | Óculos Inteligentes (AR) | Completa | Futurista & Tecnológica; Moda Urbana & Streetwear | Cyberpunk, Techwear, Y3K, Cybercore | Puxada por: Punk |
| 9 | **Round Tinted Hippie Sunglasses** | Óculos de Sol | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Gótica, Punk & Alternativa; Futurista & Tecnológica; Moda Urbana & Streetwear; Maximalista & Cores Vivas; Romântica, Delicada & Fofa | 70s Hippie, Boho Chic, Whimsigoth, Vaporwave, Indie Sleaze, Mori Kei, Fairycore, Dopamine Dressing, Rainbowcore, Mori Kei Romântico, Fairy Grunge, Solarpunk, Texture Mixing | Puxada por: Punk, Grunge |
| 10 | **Face Gems & Rhinestone Stickers** | Adesivo / Joia Facial | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Hime Gyaru, Gyaru, Decora Kei, Fairy Kei, Mermaidcore, Y2K, Angelcore, McBling, Barbiecore, Brat | Puxada por: Maximalism · `Hime Gyaru` em 2 cats |
| 11 | **Classic Wayfarer Sunglasses** | Óculos de Sol | Dinâmica | Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Retrô, Vintage & Histórica | Indie Sleaze, Scene, Emo, Streetwear, Normcore, Rockabilly, Mod 60s, Americana, Skater, Scumbro, Westerncore, Deathrock | Puxada por: Maximalism |
| 12 | **Rimless Tinted Sunglasses** | Óculos de Sol | Dinâmica | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Futurista & Tecnológica | Y2K, Brat, McBling, Gyaru, Vaporwave, Chromecore, Hypebeast, Indie Sleaze, Dopamine Dressing, Color Blocking | — |
| 13 | **Heart-Shaped Sunglasses** | Óculos de Sol | Dinâmica | Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Moda Japonesa & Asiática | Lovecore, Y2K, Barbiecore, Soft Girl, Dollette, Candycore, Pin-Up, Harajuku Street, Decora Kei, Hime Gyaru | Puxada por: Maximalism, Gyaru · `Hime Gyaru` em 2 cats |
| 14 | **Oversized Round Pastel Glasses** | Óculos de Grau / Armação | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Ulzzang, Mizuiro, Soft Girl, Yume Kawaii, Fairy Kei, Kogal, Candycore, Decora Kei | Puxada por: Maximalism |
| 15 | **Retro Surf Sunglasses** | Óculos de Sol | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Japonesa & Asiática | Surfcore, Beachcore, Coconut Girl, Coastal Cowgirl, Fisherman Aesthetic, Gyaru, Mermaidcore | — |
| 16 | **Pastel Surgical Face Mask** | Máscara Facial / Respirador | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Futurista & Tecnológica; Moda Urbana & Streetwear | Jirai Kei, Harajuku Street, Ulzzang, K-Fashion Streetwear, Visual Kei, Cybercore, Techwear, Street Goth | Puxada por: Streetwear · `Jirai Kei` em 2 cats |
| 17 | **Tiny Rectangular 90s Sunglasses** | Óculos de Sol | Dinâmica | Retrô, Vintage & Histórica; Moda Urbana & Streetwear; Elegante & Sofisticada; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Futurista & Tecnológica | 90s Minimalism, Y2K, Clean Girl, Brat, Quiet Luxury, Korean Minimalist, Acubi Style, Hypebeast, Chromecore, Monochrome | — |
| 18 | **Oversized Square Sunglasses** | Óculos de Sol | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Natural, Campestre & Boêmia; Maximalista & Cores Vivas | Old Hollywood Glamour, Mob Wife, Old Money, Quiet Luxury, Sloane Ranger, Coastal Grandmother, Dark Luxury, 80s Glam | — |
| 19 | **Tortoiseshell Round Glasses** | Óculos de Grau / Armação | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Esportiva & Atividades | Dark Academia, Light Academia, Librarian Chic, Heritage Style, Preppy, Edwardian, Regencycore, Business Casual, Corporate Chic, Chefcore | — |
| 20 | **Slim Futuristic Shield Sunglasses** | Óculos de Sol | Dinâmica | Moda Urbana & Streetwear; Futurista & Tecnológica; Gótica, Punk & Alternativa | Y2K, Y3K, Chromecore, Cybercore, Space Age, Atompunk, Cyberpunk, Vaporwave, Techwear, Rivethead, McBling | Puxada por: Punk |
| 21 | **Brass Steampunk Goggles with Loupes** | Goggles / Visor | Dinâmica | Futurista & Tecnológica | Steampunk, Dieselpunk, Atompunk, Industrial Fashion | Puxada por: Punk |
| 22 | **Half-Face Filter Respirator** | Máscara Facial / Respirador | Dinâmica | Futurista & Tecnológica; Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Biopunk, Post-Apocalyptic, Cyberpunk, Cybercore, Industrial Fashion, Rivethead, Techwear, Dieselpunk | Puxada por: Punk |
| 23 | **Mirrored Ski Goggles** | Goggles / Visor | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear | Ski Bunny, Gorpcore, Climbercore, Techwear, Militarycore, Athleisure | — |

### 🧤 Luvas & Braços (`gloves` — 22 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Luvas de Couro Social Completas** | Luvas Curtas / Completas | Completa | Elegante & Sofisticada | Old Money, Dark Academia, Corporate Chic, Quiet Luxury | — |
| 2 | **Luvas Sem Dedos com Reforço Tático** | Luvas Sem Dedos (Fingerless) | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Gótica, Punk & Alternativa; Futurista & Tecnológica | Techwear, Bikercore, Punk, Rivethead, Post-Apocalyptic, Industrial Fashion, Gymcore, Romantic Goth, Visual Kei | — |
| 3 | **Luvas de Gala / Opera Gloves Longas** | Luvas Longas / Manoplas | Completa | Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa | Old Hollywood Glamour, Coquette, Gothic Lolita, Romantic Goth, Soft Girl | — |
| 4 | **Aquecedores de Braço / Arm Warmers de Malha** | Aquecedores de Braço / Mangas Destacáveis | Completa | Gótica, Punk & Alternativa; Romântica, Delicada & Fofa | Emo, Scene, Punk, Grunge, Balletcore, Romantic Goth, Visual Kei | Puxada por: Maximalism |
| 5 | **Luvas Táticas de Alto Impacto (Full Glove)** | Luvas Curtas / Completas | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Futurista & Tecnológica | Techwear, Militarycore, Cyberpunk, Workwear | Puxada por: Punk |
| 6 | **Luvas de Condução com Dorso Aberto (Driving Gloves)** | Luvas Curtas / Completas | Completa | Elegante & Sofisticada; Esportiva & Atividades; Retrô, Vintage & Histórica | Old Money, Bikercore, Heritage Style, Rockabilly | Tag órfã: `Vintage` · Puxada por: Vintage Workwear |
| 7 | **Crochet Fingerless Gloves** | Luvas Sem Dedos (Fingerless) | Dinâmica | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Futurista & Tecnológica; Maximalista & Cores Vivas | Fairycore, Cottagecore, Boho Chic, Mori Kei, Goblincore, Cabincore, Granola, 70s Hippie, Whimsigoth, Bloomcore, Mori Kei Romântico, Solarpunk, Texture Mixing | Puxada por: Punk |
| 8 | **Short Lace Gloves** | Luvas Curtas / Completas | Dinâmica | Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Gothic Lolita, Cottage Lolita, Dollette, Victorian-Inspired, Regencycore, Edwardian, Pastel Goth, Romantic Goth, Hime Gyaru, Rococore, Whimsigoth | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 9 | **Short White Cotton Gloves** | Luvas Curtas / Completas | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Moda Japonesa & Asiática | Pin-Up, Rockabilly, Mod 60s, Old Hollywood Glamour, Edwardian, Regencycore, Preppy, Sloane Ranger, Kogal, Ouji Fashion | — |
| 10 | **Metallic Wet-Look Gloves** | Luvas Curtas / Completas | Dinâmica | Futurista & Tecnológica; Gótica, Punk & Alternativa | Space Age, Chromecore, Y3K, Cybercore, Cyber Goth, Atompunk, Cyberpunk, Rivethead, Vaporwave | Puxada por: Punk |
| 11 | **Satin Wrist Gloves with Bow** | Luvas Curtas / Completas | Dinâmica | Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Coquette, Princesscore, Lovecore, Barbiecore, Balletcore, Shoujo Kei, Larme Kei, Dollette, Angelcore | — |
| 12 | **Detached Ruffle Sleeves** | Aquecedores de Braço / Mangas Destacáveis | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica | Jirai Kei, Gothic Lolita, Larme Kei, Whimsigoth, Rococore, Ouji Fashion, Hime Gyaru | Puxada por: Gyaru · `Hime Gyaru` em 2 cats; `Jirai Kei` em 2 cats |
| 13 | **Fair Isle Wool Mittens** | Luvas Mitene (Mittens) | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Elegante & Sofisticada; Romântica, Delicada & Fofa | Ski Bunny, Cabincore, Preppy, Heritage Style, Granola, Cottagecore, Soft Girl, Sloane Ranger | — |
| 14 | **Leather Riding & Work Gloves** | Luvas Curtas / Completas | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Elegante & Sofisticada | Equestrian, Workwear, Westerncore, Farmcore, Americana, Vintage Workwear, Heritage Style, Fisherman Aesthetic, Sloane Ranger | — |
| 15 | **Fingerless Fishnet Gloves** | Luvas Sem Dedos (Fingerless) | Dinâmica | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Punk, Scene, Emo, Cyber Goth, Mall Goth, Deathrock, Visual Kei, Rivethead, Street Goth, Grunge, Fairy Grunge | Puxada por: Maximalism |
| 16 | **Insulated Ski Gloves** | Luvas Curtas / Completas | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Ski Bunny, Gorpcore, Climbercore, Granola, Cabincore, Militarycore | — |
| 17 | **Terry Wristbands** | Munhequeiras | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica | Tenniscore, Gymcore, 80s Glam, Athleisure, Pilates Princess, Surfcore | — |
| 18 | **Faux Fur Cuff Gloves** | Luvas Curtas / Completas | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Maximalista & Cores Vivas | Mob Wife, Old Hollywood Glamour, Dark Luxury, Rococore, 80s Glam | — |
| 19 | **Studded Leather Fingerless Gloves** | Luvas Sem Dedos (Fingerless) | Dinâmica | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Esportiva & Atividades; Futurista & Tecnológica | Punk, Skate Punk, Rivethead, Deathrock, Mall Goth, Street Goth, Bikercore, Post-Apocalyptic, Scene | Puxada por: Maximalism |
| 20 | **Leather Motorcycle Gauntlets** | Luvas Longas / Manoplas | Dinâmica | Esportiva & Atividades; Gótica, Punk & Alternativa; Futurista & Tecnológica; Moda Urbana & Streetwear | Bikercore, Rivethead, Dieselpunk, Post-Apocalyptic, Mall Goth, Street Goth, Punk | — |
| 21 | **Nitrile Laboratory Gloves** | Luvas Curtas / Completas | Dinâmica | Futurista & Tecnológica | Biopunk, Post-Apocalyptic, Cybercore, Industrial Fashion | Puxada por: Punk |
| 22 | **Heat-Resistant Kitchen Gloves** | Luvas Curtas / Completas | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica | Chefcore, Workwear, Vintage Workwear | — |

### 🎒 Bolsas & Mochilas (`bags` — 30 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Shoulder Bag / Bolsa de Ombro Compacta** | Bolsa de Ombro / Mão | Completa | Moda Urbana & Streetwear; Elegante & Sofisticada | Normcore, Office Siren, Clean Girl, Quiet Luxury, Y2K, Old Money | — |
| 2 | **Bolsa Crossbody / Messenger Bag de Carteiro** | Bolsa Tiracolo / Messenger / Satchel | Completa | Esportiva & Atividades; Elegante & Sofisticada; Moda Urbana & Streetwear | Workwear, Dark Academia, Streetwear, Normcore, Skater | — |
| 3 | **Bolsa Estruturada de Mão (Top-Handle)** | Bolsa de Ombro / Mão | Completa | Elegante & Sofisticada; Romântica, Delicada & Fofa | Old Money, Coquette, Corporate Chic, Quiet Luxury | — |
| 4 | **Sling Bag Transversal Modular Techwear** | Sling Bag Transversal | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica; Moda Japonesa & Asiática | Techwear, Cyberpunk, Streetwear, Gorpcore, Acubi Style | Puxada por: Y2K, Punk |
| 5 | **Pochete Tática / Belt Bag Utilitária** | Pochete / Pouch Utilitário | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Streetwear, Gorpcore, Y2K, Gymcore, Athleisure, Skater, Normcore | — |
| 6 | **Mochila Clássica com Bolso Frontal** | Mochila | Completa | Moda Urbana & Streetwear | Skater, Normcore, Streetwear | — |
| 7 | **Mochila Tática Militar MOLLE Assault Pack** | Mochila | Completa | Esportiva & Atividades; Moda Urbana & Streetwear; Futurista & Tecnológica | Militarycore, Techwear, Post-Apocalyptic, Athleisure, Gorpcore | — |
| 8 | **Mochila de Trekking / Outdoor de Expedição** | Mochila | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola, Athleisure | — |
| 9 | **Straw Basket Tote** | Tote Bag / Bolsa Utilitária | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Elegante & Sofisticada; Romântica, Delicada & Fofa | Coastal Grandmother, Coconut Girl, Beachcore, Boho Chic, Cottagecore, Farmcore, Surfcore, Mermaidcore, Coastal Cowgirl, Light Academia, Mori Kei Romântico, Bloomcore | Puxada por: Mori Kei |
| 10 | **Coffin-Shaped Chain Bag** | Bolsa de Ombro / Mão | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Mall Goth, Romantic Goth, Pastel Goth, Emo, Scene, Visual Kei, Cyber Goth, Punk, Deathrock, Jirai Kei, Whimsigoth, Rivethead | Puxada por: Maximalism · `Jirai Kei` em 2 cats |
| 11 | **Charm-Covered Tote Bag** | Tote Bag / Bolsa Utilitária | Dinâmica | Maximalista & Cores Vivas; Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Gótica, Punk & Alternativa | Cluttercore, Maximalism, Decora Kei, Harajuku Street, Scene, Brat, Dopamine Dressing, Candycore, Rainbowcore, Texture Mixing | — |
| 12 | **Kawaii Mini Backpack with Charms** | Mochila | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Jirai Kei, Decora Kei, Harajuku Street, Yume Kawaii, Fairy Kei, Larme Kei, Ulzzang, Scene, Candycore, Mizuiro | Puxada por: Maximalism · `Jirai Kei` em 2 cats |
| 13 | **Mini Heart-Shaped Bag** | Bolsa de Ombro / Mão | Dinâmica | Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Maximalista & Cores Vivas; Moda Japonesa & Asiática | Lovecore, Y2K, Barbiecore, Dollette, Candycore, Hime Gyaru, Princesscore, Shoujo Kei, Larme Kei, Gyaru, Yume Kawaii | `Hime Gyaru` em 2 cats |
| 14 | **Recycled Patchwork Tote** | Tote Bag / Bolsa Utilitária | Dinâmica | Futurista & Tecnológica; Natural, Campestre & Boêmia; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa | Solarpunk, Granola, Boho Chic, Goblincore, Forestcore, Maximalism, Cluttercore, Texture Mixing, 70s Hippie, Fairy Grunge | Puxada por: Punk, Grunge |
| 15 | **Beaded Evening Clutch** | Clutch / Bolsa de Festa | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Maximalista & Cores Vivas | Old Hollywood Glamour, Rococore, Regencycore, Edwardian, Mob Wife, Dark Luxury, Pin-Up, 80s Glam | — |
| 16 | **Fringed Suede Saddle Bag** | Bolsa Tiracolo / Messenger / Satchel | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Esportiva & Atividades | Westerncore, Coastal Cowgirl, 70s Hippie, Boho Chic, Americana, Rockabilly, Equestrian, Forestcore | — |
| 17 | **Holographic Mini Bag** | Bolsa de Ombro / Mão | Dinâmica | Futurista & Tecnológica; Maximalista & Cores Vivas | Space Age, Y3K, Chromecore, Vaporwave, Cybercore, Atompunk, Cyberpunk, Rainbowcore, Dopamine Dressing | Puxada por: Punk |
| 18 | **Structured Leather Doctor Bag** | Bolsa de Ombro / Mão | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Futurista & Tecnológica | Dark Academia, Librarian Chic, Heritage Style, Business Casual, Corporate Chic, Vintage Workwear, Edwardian, Victorian-Inspired, Steampunk, Dieselpunk | Puxada por: Punk, Workwear |
| 19 | **Bow-Trimmed Mini Shoulder Bag** | Bolsa de Ombro / Mão | Dinâmica | Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Moda Japonesa & Asiática | Coquette, Balletcore, Blokette, Soft Girl, Angelcore, Yume Kawaii, Cottage Lolita, Mizuiro | — |
| 20 | **Charm-Decorated School Satchel** | Bolsa Tiracolo / Messenger / Satchel | Dinâmica | Moda Japonesa & Asiática; Elegante & Sofisticada; Moda Urbana & Streetwear; Romântica, Delicada & Fofa | Kogal, Gyaru, Preppy, Ouji Fashion, Harajuku Street, Blokette, Shoujo Kei | — |
| 21 | **Leather Satchel Briefcase** | Bolsa Tiracolo / Messenger / Satchel | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Moda Japonesa & Asiática | Dark Academia, Light Academia, Librarian Chic, Preppy, Business Casual, Corporate Chic, Heritage Style, Regencycore, Ouji Fashion | — |
| 22 | **Slouchy Hobo Bag** | Bolsa de Ombro / Mão | Dinâmica | Moda Urbana & Streetwear; Retrô, Vintage & Histórica; Maximalista & Cores Vivas; Natural, Campestre & Boêmia | Indie Sleaze, Scumbro, 90s Minimalism, Brat, Boho Chic, 70s Hippie, Normcore, Color Blocking | Puxada por: Streetwear |
| 23 | **Woven Raffia Bucket Bag** | Bolsa de Ombro / Mão | Dinâmica | Natural, Campestre & Boêmia; Maximalista & Cores Vivas | Coconut Girl, Mermaidcore, Sea Witch, Coastal Cowgirl, Barbiecore, Bloomcore, Fairycore | — |
| 24 | **Nylon Baguette Shoulder Bag** | Bolsa de Ombro / Mão | Dinâmica | Retrô, Vintage & Histórica; Moda Urbana & Streetwear; Elegante & Sofisticada; Maximalista & Cores Vivas; Moda Japonesa & Asiática | 90s Minimalism, Y2K, Clean Girl, Brat, Indie Sleaze, McBling, Korean Minimalist, Monochrome, Acubi Style | — |
| 25 | **Quilted Chain-Strap Bag** | Bolsa de Ombro / Mão | Dinâmica | Elegante & Sofisticada; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Mob Wife, Dark Luxury, Sloane Ranger, Old Money, Office Siren, Old Hollywood Glamour, Rococore, Hime Gyaru | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 26 | **Quilted Puffer Belt Bag** | Pochete / Pouch Utilitário | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Moda Japonesa & Asiática | Ski Bunny, Gorpcore, Streetwear, Hypebeast, Techwear, Athleisure, Streetwear Japonês, K-Fashion Streetwear, Blokecore | — |
| 27 | **Waterproof Dry Bag** | Tote Bag / Bolsa Utilitária | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Surfcore, Beachcore, Gorpcore, Fisherman Aesthetic, Climbercore, Coastal Cowgirl | — |
| 28 | **Bio-Hazard Utility Pouch** | Pochete / Pouch Utilitário | Dinâmica | Futurista & Tecnológica | Biopunk, Post-Apocalyptic, Industrial Fashion, Atompunk, Cyberpunk | Puxada por: Punk |
| 29 | **Canvas Knife Roll Bag** | Tote Bag / Bolsa Utilitária | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Chefcore, Workwear, Vintage Workwear, Scumbro | Puxada por: Streetwear |
| 30 | **Yoga Mat Carrier Tote** | Tote Bag / Bolsa Utilitária | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada | Pilates Princess, Athleisure, Gymcore, Clean Girl, Tenniscore | — |

### 🧥 Casacos & Jaquetas (Outerwear) (`outerwear` — 82 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Bomber MA-1 Militar Clássico** | Jaqueta Bomber | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Retrô, Vintage & Histórica | Streetwear, Militarycore, Americana, Gorpcore, Skater, Athleisure | — |
| 2 | **Bomber Satin Acetinado Y2K** | Jaqueta Bomber | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Skater, Streetwear Japonês, Acubi Style | Puxada por: Streetwear |
| 3 | **Bomber Oversized Streetwear** | Jaqueta Bomber | Completa | Moda Urbana & Streetwear | Streetwear, Hypebeast, Scumbro, Normcore | — |
| 4 | **Bomber de Couro Elegante (Leather Bomber)** | Jaqueta Bomber | Completa | Elegante & Sofisticada; Esportiva & Atividades | Old Money, Quiet Luxury, Bikercore, Mob Wife | — |
| 5 | **Jaqueta Jeans Trucker Clássica (Classic Trucker)** | Jaqueta Jeans | Completa | Retrô, Vintage & Histórica; Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Americana, Workwear, Normcore, Farmcore | — |
| 6 | **Jaqueta Jeans Cropped Y2K (Cropped Trucker)** | Jaqueta Jeans | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Acubi Style, Gyaru | — |
| 7 | **Jaqueta Jeans Oversized Grunge** | Jaqueta Jeans | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Grunge, Normcore, Skate Punk | Puxada por: Punk |
| 8 | **Jaqueta Jeans Distressed Punk (Acid Wash)** | Jaqueta Jeans | Completa | Gótica, Punk & Alternativa; Futurista & Tecnológica | Punk, Grunge, Emo, Post-Apocalyptic | — |
| 9 | **Jaqueta Jeans Customizada com Patches (Embellished Denim)** | Jaqueta Jeans | Completa | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Maximalista & Cores Vivas | Punk, Harajuku Street, Maximalism, Visual Kei | — |
| 10 | **Jaqueta Biker Perfecto Clássica** | Jaqueta Biker / Couro | Completa | Gótica, Punk & Alternativa; Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Punk, Bikercore, Rockabilly, Street Goth, Mall Goth | — |
| 11 | **Jaqueta Biker Minimalista (Minimal Biker)** | Jaqueta Biker / Couro | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Old Money, Korean Minimalist | — |
| 12 | **Jaqueta Biker Cropped Envernizada Y2K** | Jaqueta Biker / Couro | Completa | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Gótica, Punk & Alternativa | Y2K, Barbiecore, Cyber Goth, Pastel Goth | — |
| 13 | **Jaqueta Biker Oversized Dark (Distressed Leather)** | Jaqueta Biker / Couro | Completa | Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Futurista & Tecnológica | Street Goth, Romantic Goth, Post-Apocalyptic, Industrial Fashion | — |
| 14 | **Jaqueta Varsity / Letterman Tradicional** | Jaqueta Varsity / Letterman | Completa | Elegante & Sofisticada; Retrô, Vintage & Histórica | Preppy, Americana, Heritage Style | — |
| 15 | **Jaqueta Varsity Monocromática Streetwear** | Jaqueta Varsity / Letterman | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Streetwear, Normcore, Korean Minimalist | — |
| 16 | **Jaqueta Varsity Oversized Hip-Hop** | Jaqueta Varsity / Letterman | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Streetwear, Hypebeast, Scumbro, Harajuku Street | — |
| 17 | **Jaqueta Varsity Kawaii Decorada** | Jaqueta Varsity / Letterman | Completa | Moda Japonesa & Asiática; Maximalista & Cores Vivas | Harajuku Street, Maximalism | — |
| 18 | **Harrington Clássica Mod** | Jaqueta Harrington | Completa | Retrô, Vintage & Histórica; Elegante & Sofisticada | Mod 60s, Preppy, Heritage Style | — |
| 19 | **Harrington Boxy Minimalista Streetwear** | Jaqueta Harrington | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Streetwear, Normcore, Korean Minimalist | — |
| 20 | **Harrington Color-block Retrô Sportswear** | Jaqueta Harrington | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Y2K, Athleisure, Tenniscore | — |
| 21 | **Field Jacket Militar M-65 Clássica** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Esportiva & Atividades; Futurista & Tecnológica; Moda Urbana & Streetwear | Militarycore, Workwear, Post-Apocalyptic, Gorpcore | — |
| 22 | **Field Jacket Gorpcore Técnica** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola | — |
| 23 | **Field Jacket Techwear Angular** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Industrial Fashion | Puxada por: Punk |
| 24 | **Field Jacket Soft Workwear Heritage** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Esportiva & Atividades; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Workwear, Farmcore, Vintage Workwear, Cabincore | — |
| 25 | **Chore Jacket Workwear Clássica (French Workwear)** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Esportiva & Atividades; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Workwear, Vintage Workwear, Farmcore | — |
| 26 | **Chore Jacket Japanese Workwear (Sashiko)** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Esportiva & Atividades; Natural, Campestre & Boêmia | Workwear, Goblincore, Mori Kei | — |
| 27 | **Chore Jacket Gorpcore Híbrida** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Gorpcore, Climbercore | — |
| 28 | **Chore Jacket Minimalista Contemporânea** | Jaqueta Utilitária (Field / Chore / Barn) | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Korean Minimalist, Dark Academia | — |
| 29 | **Parka Military Fishtail (M-51 Mod)** | Parka | Completa | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Militarycore, Mod 60s, Gorpcore | — |
| 30 | **Parka de Expedição Polar (Expedition Parka)** | Parka | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Gorpcore, Climbercore, Militarycore | — |
| 31 | **Parka Minimalista Urbana (Quiet Luxury)** | Parka | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Korean Minimalist, Business Casual | — |
| 32 | **Parka Fashion Oversized Experimental** | Parka | Completa | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Futurista & Tecnológica | Y2K, Maximalism, Cyberpunk | Puxada por: Punk |
| 33 | **Corta-Vento Retrô Colorblock 80s/90s** | Corta-Vento / Hardshell / Capa de Chuva | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Y2K, Athleisure, Gymcore, Tenniscore | — |
| 34 | **Shell Técnica Gorpcore 3L (Hardshell)** | Corta-Vento / Hardshell / Capa de Chuva | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Gorpcore, Climbercore, Gymcore | — |
| 35 | **Shell Techwear Assimétrica (Ninja Shell)** | Corta-Vento / Hardshell / Capa de Chuva | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Industrial Fashion | Puxada por: Punk |
| 36 | **Shell Técnica Minimalista Athleisure** | Corta-Vento / Hardshell / Capa de Chuva | Completa | Esportiva & Atividades; Elegante & Sofisticada | Athleisure, Quiet Luxury, Gymcore | — |
| 37 | **Puffer Curta Y2K (Short Puffer)** | Jaqueta Puffer / Matelassada | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Acubi Style, Gyaru | — |
| 38 | **Puffer Oversized Streetwear (Edredom)** | Jaqueta Puffer / Matelassada | Completa | Moda Urbana & Streetwear; Maximalista & Cores Vivas | Streetwear, Hypebeast, Scumbro, Maximalism | — |
| 39 | **Puffer Metalizada Futurista (Metallic Puffer)** | Jaqueta Puffer / Matelassada | Completa | Futurista & Tecnológica; Maximalista & Cores Vivas | Y3K, Cyberpunk, Barbiecore | Puxada por: Punk |
| 40 | **Puffer Técnica de Expedição** | Jaqueta Puffer / Matelassada | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Gorpcore, Climbercore, Militarycore | — |
| 41 | **Puffer Minimalista Escandinava** | Jaqueta Puffer / Matelassada | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Korean Minimalist | — |
| 42 | **Jaqueta Matelassada Diamond Quilt Country** | Jaqueta Puffer / Matelassada | Completa | Esportiva & Atividades; Elegante & Sofisticada | Equestrian, Preppy, Heritage Style, Old Money | — |
| 43 | **Sobretudo Matelassado Oversized (Quilted Coat)** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Korean Minimalist, Dark Academia | — |
| 44 | **Jaqueta Matelassada Cetim Y2K Boudoir** | Jaqueta Puffer / Matelassada | Completa | Moda Urbana & Streetwear; Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Y2K, Coquette, Soft Girl, Barbiecore | — |
| 45 | **Jaqueta Matelassada Patchwork Boho** | Jaqueta Puffer / Matelassada | Completa | Natural, Campestre & Boêmia | Cottagecore, Boho Chic, Mori Kei, Goblincore | — |
| 46 | **Fleece Técnico Gorpcore (Polartec)** | Fleece / Jaqueta Sherpa | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola | — |
| 47 | **Sherpa Creme Cottagecore (Sherpa Jacket)** | Fleece / Jaqueta Sherpa | Completa | Natural, Campestre & Boêmia | Cottagecore, Mori Kei, Cabincore, Forestcore | — |
| 48 | **Fleece Colorido Estampado Y2K** | Fleece / Jaqueta Sherpa | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Maximalista & Cores Vivas | Y2K, Harajuku Street, Maximalism | — |
| 49 | **Sherpa com Painéis de Sarja Workwear** | Fleece / Jaqueta Sherpa | Completa | Esportiva & Atividades; Natural, Campestre & Boêmia | Workwear, Cabincore, Farmcore | — |
| 50 | **Blazer de Alfaiataria Estruturado (Tailored Blazer)** | Blazer | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Business Casual, Old Money | — |
| 51 | **Blazer Oversized Andrógino** | Blazer | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Dark Academia, Korean Minimalist, Heritage Style | — |
| 52 | **Blazer Cropped Contemporâneo** | Blazer | Completa | Moda Urbana & Streetwear; Elegante & Sofisticada; Moda Japonesa & Asiática; Esportiva & Atividades | Y2K, Office Siren, Acubi Style, Tenniscore | — |
| 53 | **Blazer Double-Breasted de Poder** | Blazer | Completa | Elegante & Sofisticada | Corporate Chic, Old Money, Office Siren, Mob Wife | — |
| 54 | **Blazer Soft Desestruturado (Soft Blazer)** | Blazer | Completa | Elegante & Sofisticada; Natural, Campestre & Boêmia | Light Academia, Cottagecore, Business Casual, Boho Chic | — |
| 55 | **Trench Coat Clássico Bege (Gabardine Tradicional)** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada | Dark Academia, Old Money, Corporate Chic, Heritage Style | — |
| 56 | **Trench Coat Oversized Fluido (Dramático)** | Sobretudo / Trench / Casaco Longo | Completa | Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Elegante & Sofisticada | Street Goth, Romantic Goth, Dark Academia | — |
| 57 | **Trench Coat de Couro Dark (Leather Trench)** | Sobretudo / Trench / Casaco Longo | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Futurista & Tecnológica | Romantic Goth, Street Goth, Cyberpunk, Visual Kei | Puxada por: Punk |
| 58 | **Trench Coat Cropped Urbano** | Sobretudo / Trench / Casaco Longo | Completa | Moda Urbana & Streetwear; Elegante & Sofisticada | Y2K, Office Siren | — |
| 59 | **Tech Trench Futurista Impermeável** | Sobretudo / Trench / Casaco Longo | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Y3K | Puxada por: Punk |
| 60 | **Sobretudo de Alfaiataria Clássico (Tailored Overcoat)** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada | Old Money, Corporate Chic, Quiet Luxury, Business Casual | — |
| 61 | **Sobretudo de Lã Oversized (Wool Coat)** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada | Dark Academia, Heritage Style, Light Academia | — |
| 62 | **Wrap Coat Elegante (Casaco Robe Wrap)** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada; Romântica, Delicada & Fofa | Quiet Luxury, Old Money, Coquette | — |
| 63 | **Sobretudo Double-Breasted Militar (Peacoat)** | Sobretudo / Trench / Casaco Longo | Completa | Esportiva & Atividades; Elegante & Sofisticada | Militarycore, Old Money, Heritage Style, Corporate Chic | — |
| 64 | **Cocoon Coat Esculpido Avant-Garde** | Sobretudo / Trench / Casaco Longo | Completa | Moda Japonesa & Asiática; Elegante & Sofisticada | Korean Minimalist, Quiet Luxury | — |
| 65 | **Duffle Coat Tradicional Britânico** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada | Preppy, Heritage Style, Dark Academia, Old Money | — |
| 66 | **Duffle Coat Minimalista Contemporâneo** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Korean Minimalist | — |
| 67 | **Duffle Coat Kawaii Curto e Amplo** | Sobretudo / Trench / Casaco Longo | Completa | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa | Mori Kei, Soft Girl, Cottagecore | — |
| 68 | **Duffle Coat Oversized Dark Academia** | Sobretudo / Trench / Casaco Longo | Completa | Elegante & Sofisticada; Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Dark Academia, Romantic Goth, Street Goth | — |
| 69 | **Sheer Organza Overcoat** | Sobretudo / Trench / Casaco Longo | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Futurista & Tecnológica; Moda Japonesa & Asiática; Gótica, Punk & Alternativa | Fairycore, Angelcore, Y3K, Chromecore, Cybercore, Vaporwave, Hime Gyaru, Whimsigoth, Sea Witch, Mizuiro, Fairy Grunge, Biopunk | Puxada por: Punk, Grunge, Gyaru · `Hime Gyaru` em 2 cats |
| 70 | **Faux Fur Chubby Coat** | Sobretudo / Trench / Casaco Longo | Dinâmica | Elegante & Sofisticada; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Esportiva & Atividades; Moda Urbana & Streetwear | Mob Wife, Dark Luxury, Old Hollywood Glamour, 80s Glam, Hime Gyaru, Barbiecore, Ski Bunny, Y2K, Brat, Texture Mixing | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 71 | **Pastel Quilted Cropped Coat** | Sobretudo / Trench / Casaco Longo | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Mizuiro, Soft Girl, Yume Kawaii, Ulzzang, Fairy Kei, Candycore, Lovecore, Larme Kei | — |
| 72 | **Holographic Windbreaker** | Corta-Vento / Hardshell / Capa de Chuva | Dinâmica | Futurista & Tecnológica; Maximalista & Cores Vivas | Space Age, Chromecore, Y3K, Vaporwave, Cybercore, Dopamine Dressing, Rainbowcore | — |
| 73 | **Knitted Poncho Cape** | Poncho / Capa | Dinâmica | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Futurista & Tecnológica | Boho Chic, 70s Hippie, Cottagecore, Forestcore, Goblincore, Granola, Westerncore, Mori Kei, Whimsigoth, Cabincore, Mori Kei Romântico, Solarpunk | Puxada por: Punk |
| 74 | **Retro Insulated Ski Jacket** | Jaqueta Puffer / Matelassada | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Ski Bunny, 80s Glam, Gorpcore, Y2K, Color Blocking, Dopamine Dressing, Climbercore, Rainbowcore | — |
| 75 | **Yellow Oilskin Slicker** | Corta-Vento / Hardshell / Capa de Chuva | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Maximalista & Cores Vivas; Retrô, Vintage & Histórica | Fisherman Aesthetic, Gorpcore, Sea Witch, Coastal Grandmother, Dopamine Dressing, Workwear, Vintage Workwear, Granola | — |
| 76 | **Cropped Wool Peacoat Jacket** | Jaqueta / Casaco Peacoat | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa | Gyaru, Hime Gyaru, Acubi Style, K-Fashion Streetwear, Kogal | Puxada por: Streetwear, Y2K · `Hime Gyaru` em 2 cats |
| 77 | **Long Black Leather Duster** | Sobretudo / Trench / Casaco Longo | Dinâmica | Gótica, Punk & Alternativa; Futurista & Tecnológica; Moda Urbana & Streetwear; Esportiva & Atividades | Deathrock, Romantic Goth, Rivethead, Cyber Goth, Post-Apocalyptic, Dieselpunk, Street Goth, Bikercore, Mall Goth, Visual Kei | Puxada por: Punk |
| 78 | **Quilted Gilet Vest** | Colete Acolchoado (Outerwear) | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Sloane Ranger, Preppy, Gorpcore, Heritage Style, Equestrian, Ski Bunny, Athleisure, Old Money, Normcore, Cabincore, Blokecore | — |
| 79 | **Shearling Aviator Jacket** | Jaqueta Especializada (Aviador / Camurça / Tweed) | Dinâmica | Futurista & Tecnológica; Esportiva & Atividades; Elegante & Sofisticada; Retrô, Vintage & Histórica | Dieselpunk, Militarycore, Mob Wife, Westerncore, 70s Hippie, Americana, Heritage Style | Puxada por: Punk |
| 80 | **Suede Fringe Jacket** | Jaqueta Especializada (Aviador / Camurça / Tweed) | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | 70s Hippie, Westerncore, Boho Chic, Coastal Cowgirl, Americana, Rockabilly | — |
| 81 | **Bouclé Tweed Jacket** | Jaqueta Especializada (Aviador / Camurça / Tweed) | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica | Old Money, Sloane Ranger, Heritage Style, Corporate Chic, Business Casual, Light Academia, Rococore | — |
| 82 | **Waxed Cotton Barn Jacket** | Jaqueta Utilitária (Field / Chore / Barn) | Dinâmica | Elegante & Sofisticada; Natural, Campestre & Boêmia; Esportiva & Atividades | Heritage Style, Sloane Ranger, Farmcore, Equestrian, Coastal Cowgirl, Cabincore, Workwear, Granola | — |

### 👔 Camisas & Camadas Médias (Midlayer) (`midlayer` — 52 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Camisa de Flanela Xadrez Pesada** | Camisa de Flanela | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Grunge, Skate Punk, Cabincore, Indie Sleaze | Puxada por: Punk |
| 2 | **Camisa Social de Alfaiataria (Dress Shirt)** | Camisa Social / Casual / Overshirt | Completa | Elegante & Sofisticada | Corporate Chic, Old Money, Dark Academia, Office Siren | — |
| 3 | **Moletom Canguru Boxy (Heavyweight Hoodie)** | Moletom / Track Jacket / Fleece | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Skater, Streetwear, Hypebeast, Gymcore, Normcore | — |
| 4 | **Cardigã de Tricô Trançado (Cable Knit)** | Cardigã / Bolero | Completa | Elegante & Sofisticada; Natural, Campestre & Boêmia | Light Academia, Preppy, Cottagecore, Heritage Style | — |
| 5 | **Camisa Poeta Romântica com Babados** | Camisa Social / Casual / Overshirt | Completa | Gótica, Punk & Alternativa; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Romantic Goth, Victorian-Inspired, Gothic Lolita | — |
| 6 | **Camisa Social Office Siren (Slim Fitted)** | Camisa Social / Casual / Overshirt | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Business Casual | — |
| 7 | **Camisa Social Dark Academia (Oxford Button-Down)** | Camisa Social / Casual / Overshirt | Completa | Elegante & Sofisticada | Dark Academia, Preppy, Light Academia, Heritage Style | — |
| 8 | **Camisa Social Minimalista (Carcela Oculta)** | Camisa Social / Casual / Overshirt | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática; Moda Urbana & Streetwear | Clean Girl, Quiet Luxury, Korean Minimalist, Normcore | — |
| 9 | **Camisa Social Punk Desconstruída (Alfinetes & Rasgos)** | Camisa Social / Casual / Overshirt | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Punk, Skate Punk, Grunge, Emo | — |
| 10 | **Camisa de Flanela Grunge (Buffalo Check)** | Camisa de Flanela | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Grunge, Skate Punk, Indie Sleaze | Puxada por: Punk |
| 11 | **Camisa de Flanela Workwear Reforçada** | Camisa de Flanela | Completa | Esportiva & Atividades; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Workwear, Vintage Workwear, Farmcore, Cabincore | — |
| 12 | **Camisa de Flanela Técnica Gorpcore** | Camisa de Flanela | Completa | Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Esportiva & Atividades | Gorpcore, Granola, Climbercore | — |
| 13 | **Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave)** | Camisa de Flanela | Completa | Natural, Campestre & Boêmia | Cottagecore, Mori Kei, Forestcore, Goblincore | — |
| 14 | **Camisa de Futebol Retrô Blokecore (Classic Jersey)** | Camisa Esportiva / Jersey | Completa | Moda Urbana & Streetwear | Blokecore, Streetwear, Normcore | — |
| 15 | **Camisa de Futebol Retrô Y2K (Jacquard Geométrico)** | Camisa Esportiva / Jersey | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Skater, Acubi Style, Harajuku Street | Puxada por: Streetwear |
| 16 | **Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)** | Moletom / Track Jacket / Fleece | Completa | Esportiva & Atividades; Moda Urbana & Streetwear | Athleisure, Blokecore, Tenniscore, Gymcore | — |
| 17 | **Track Jacket Color-Block Streetwear Y2K** | Moletom / Track Jacket / Fleece | Completa | Moda Urbana & Streetwear | Y2K, Streetwear, Skater, Hypebeast | — |
| 18 | **Cardigã Transpassado Balletcore (Ballet Wrap Cardigan)** | Cardigã / Bolero | Completa | Romântica, Delicada & Fofa; Esportiva & Atividades | Balletcore, Coquette, Soft Girl, Pilates Princess | — |
| 19 | **Cardigã Transpassado Dark Academia (Lã Merino)** | Cardigã / Bolero | Completa | Elegante & Sofisticada | Dark Academia, Light Academia, Preppy, Quiet Luxury | — |
| 20 | **Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse)** | Blusa / Bata | Completa | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Boho Chic, 70s Hippie, Cottagecore | — |
| 21 | **Bata Boêmia Gótica (Chiffon Preto & Renda)** | Blusa / Bata | Completa | Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Natural, Campestre & Boêmia | Romantic Goth, Gothic Lolita, Boho Chic | — |
| 22 | **Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)** | Suéter / Tricô | Completa | Elegante & Sofisticada; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Heritage Style, Old Money, Cabincore, Normcore | — |
| 23 | **Suéter Trançado Oversized Dark Academia (Cable-Knit Preppy)** | Suéter / Tricô | Completa | Elegante & Sofisticada | Dark Academia, Preppy, Light Academia | — |
| 24 | **Mesh Long-Sleeve Layering Top** | Blusa Segunda Pele (Layering Top) | Dinâmica | Gótica, Punk & Alternativa; Futurista & Tecnológica; Moda Urbana & Streetwear | Cyber Goth, Cybercore, Y3K, Chromecore, Space Age, Rivethead, Visual Kei, Mall Goth, Scene, Street Goth, Techwear, Deathrock | Puxada por: Maximalism |
| 25 | **Fluffy Mohair Cardigan** | Cardigã / Bolero | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Gótica, Punk & Alternativa | Soft Girl, Lovecore, Mizuiro, Barbiecore, Ulzzang, Yume Kawaii, Angelcore, Pastel Goth, Fairy Kei, Candycore, Decora Kei, Dollette | Puxada por: Maximalism |
| 26 | **Puff-Sleeve Ribbon Blouse** | Blusa / Bata | Dinâmica | Romântica, Delicada & Fofa; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Elegante & Sofisticada; Moda Japonesa & Asiática | Coquette, Princesscore, Cottagecore, Fairycore, Rococore, Regencycore, Light Academia, Mori Kei Romântico, Dollette, Shoujo Kei, Angelcore, Hime Gyaru, Larme Kei, Yume Kawaii | Puxada por: Mori Kei, Gyaru · `Hime Gyaru` em 2 cats |
| 27 | **Peter Pan Collar Blouse** | Blusa / Bata | Dinâmica | Romântica, Delicada & Fofa; Elegante & Sofisticada; Moda Japonesa & Asiática | Princesscore, Dollette, Cottage Lolita, Shoujo Kei, Preppy, Light Academia, Librarian Chic, Kogal, Soft Girl, Ouji Fashion, Larme Kei, Sloane Ranger, Coquette | — |
| 28 | **Sailor Collar Seifuku Blouse** | Blusa / Bata | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Esportiva & Atividades; Gótica, Punk & Alternativa; Retrô, Vintage & Histórica | Kogal, Gyaru, Harajuku Street, Yume Kawaii, Fairy Kei, Fisherman Aesthetic, Mizuiro, Larme Kei, Jirai Kei, Mod 60s | `Jirai Kei` em 2 cats |
| 29 | **Sheer Organza Blouse** | Blusa / Bata | Dinâmica | Romântica, Delicada & Fofa; Natural, Campestre & Boêmia; Moda Japonesa & Asiática; Gótica, Punk & Alternativa; Futurista & Tecnológica | Angelcore, Fairycore, Sea Witch, Hime Gyaru, Mizuiro, Whimsigoth, Y3K, Chromecore, Fairy Grunge | Puxada por: Grunge, Gyaru · `Hime Gyaru` em 2 cats |
| 30 | **Brocade Waistcoat** | Colete Estruturado (Waistcoat) | Dinâmica | Futurista & Tecnológica; Retrô, Vintage & Histórica; Moda Japonesa & Asiática; Gótica, Punk & Alternativa; Elegante & Sofisticada | Steampunk, Victorian-Inspired, Dieselpunk, Edwardian, Regencycore, Ouji Fashion, Visual Kei, Rococore, Romantic Goth, Whimsigoth, Dark Academia | Puxada por: Punk |
| 31 | **Printed Camp Collar Shirt** | Camisa Social / Casual / Overshirt | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Retrô, Vintage & Histórica; Futurista & Tecnológica; Maximalista & Cores Vivas | Surfcore, Coconut Girl, Beachcore, Scumbro, Americana, Rockabilly, Vaporwave, Dopamine Dressing, Indie Sleaze, Normcore | Puxada por: Streetwear |
| 32 | **Technical Lab Coat** | Jaleco / Dólmã Profissional | Dinâmica | Futurista & Tecnológica; Moda Urbana & Streetwear | Biopunk, Cybercore, Y3K, Chromecore, Industrial Fashion, Techwear, Solarpunk, Atompunk | Puxada por: Punk |
| 33 | **Frilled Bolero Shrug** | Cardigã / Bolero | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Hime Gyaru, Princesscore, Gothic Lolita, Cottage Lolita, Larme Kei, Dollette, Angelcore, Ouji Fashion | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 34 | **Intarsia Color-Block Knit Sweater** | Suéter / Tricô | Dinâmica | Maximalista & Cores Vivas; Elegante & Sofisticada; Romântica, Delicada & Fofa | Color Blocking, Dopamine Dressing, Rainbowcore, Candycore, Maximalism, Preppy, Decora Kei, Barbiecore | — |
| 35 | **Crochet Granny Cardigan** | Cardigã / Bolero | Dinâmica | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Futurista & Tecnológica | Fairycore, Cottagecore, Boho Chic, 70s Hippie, Mori Kei, Granola, Goblincore, Forestcore, Bloomcore, Coastal Cowgirl, Coconut Girl, Soft Girl, Cabincore, Mori Kei Romântico, Solarpunk | Puxada por: Punk |
| 36 | **Oversized Linen Button-Up Shirt** | Camisa Social / Casual / Overshirt | Dinâmica | Natural, Campestre & Boêmia; Elegante & Sofisticada; Esportiva & Atividades; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Futurista & Tecnológica | Coastal Grandmother, Coastal Cowgirl, Beachcore, Quiet Luxury, Clean Girl, Old Money, Light Academia, Boho Chic, Farmcore, Mori Kei, Surfcore, Korean Minimalist, Monochrome, Solarpunk | Puxada por: Punk |
| 37 | **Frilled Jabot Blouse** | Blusa / Bata | Dinâmica | Moda Japonesa & Asiática; Gótica, Punk & Alternativa; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Ouji Fashion, Visual Kei, Rococore, Regencycore, Gothic Lolita, Romantic Goth, Victorian-Inspired, Edwardian | — |
| 38 | **Knit Sweater Vest** | Colete de Tricô (Sweater Vest) | Dinâmica | Elegante & Sofisticada; Moda Japonesa & Asiática; Moda Urbana & Streetwear | Preppy, Light Academia, Dark Academia, Librarian Chic, Old Money, Sloane Ranger, Korean Minimalist, Ulzzang, Kogal, Indie Sleaze, Mizuiro, Heritage Style, Business Casual | — |
| 39 | **Patchwork Quilted Overshirt** | Camisa Social / Casual / Overshirt | Dinâmica | Maximalista & Cores Vivas; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Futurista & Tecnológica | Cluttercore, Texture Mixing, Maximalism, Boho Chic, 70s Hippie, Goblincore, Solarpunk, Forestcore, Cabincore, Dopamine Dressing | Puxada por: Punk |
| 40 | **Velour Zip Tracksuit Top** | Moletom / Track Jacket / Fleece | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas; Esportiva & Atividades | McBling, Y2K, Gyaru, Hime Gyaru, Barbiecore, Brat, Athleisure, Hypebeast | `Hime Gyaru` em 2 cats |
| 41 | **Haori Open-Front Kimono Jacket** | Sobreposição Tradicional Asiática (Haori / Jeogori) | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Natural, Campestre & Boêmia; Gótica, Punk & Alternativa | Streetwear Japonês, Harajuku Street, Mori Kei, Boho Chic, Whimsigoth, Visual Kei, Sea Witch, Acubi Style | Puxada por: Streetwear, Y2K |
| 42 | **Long-Sleeve Rash Guard** | Camisa Térmica / Rash Guard | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia | Surfcore, Beachcore, Coconut Girl, Mermaidcore, Athleisure, Gymcore | — |
| 43 | **Shoulder-Pad Power Blouse** | Blusa / Bata | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Maximalista & Cores Vivas | 80s Glam, Corporate Chic, Office Siren, Dark Luxury, Old Hollywood Glamour, Mob Wife, Business Casual | — |
| 44 | **Western Pearl-Snap Shirt** | Camisa Social / Casual / Overshirt | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Esportiva & Atividades; Moda Urbana & Streetwear | Westerncore, Coastal Cowgirl, Americana, Rockabilly, Farmcore, Workwear, Vintage Workwear, Indie Sleaze, 70s Hippie | — |
| 45 | **Cropped Pearl-Button Cardigan** | Cardigã / Bolero | Dinâmica | Romântica, Delicada & Fofa; Elegante & Sofisticada; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Moda Urbana & Streetwear; Esportiva & Atividades | Coquette, Clean Girl, Old Money, Balletcore, Hime Gyaru, Barbiecore, Y2K, Soft Girl, Sloane Ranger, Pilates Princess | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 46 | **Draped Silk Cowl Blouse** | Blusa / Bata | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Maximalista & Cores Vivas | 90s Minimalism, Old Hollywood Glamour, Quiet Luxury, Clean Girl, Corporate Chic, Business Casual, Old Money, Dark Luxury | — |
| 47 | **Modern Hanbok Jeogori Top** | Sobreposição Tradicional Asiática (Haori / Jeogori) | Dinâmica | Moda Japonesa & Asiática | K-Fashion Streetwear, Korean Minimalist, Ulzzang, Acubi Style, Mizuiro | Puxada por: Streetwear, Y2K |
| 48 | **Varsity Cardigan with Letter Patch** | Cardigã / Bolero | Dinâmica | Elegante & Sofisticada; Esportiva & Atividades; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Preppy, Tenniscore, Blokette, Kogal, Americana, Pilates Princess | — |
| 49 | **Classic Piqué Polo** | Camisa Polo | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada; Moda Urbana & Streetwear; Retrô, Vintage & Histórica | Tenniscore, Preppy, Old Money, Sloane Ranger, Business Casual, Blokecore, Normcore, Heritage Style, Americana | — |
| 50 | **Thermal Quarter-Zip Fleece** | Moletom / Track Jacket / Fleece | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Elegante & Sofisticada | Ski Bunny, Gorpcore, Climbercore, Granola, Cabincore, Preppy, Athleisure, Normcore, Surfcore | — |
| 51 | **Tonal Monochrome Knit Polo** | Camisa Polo | Dinâmica | Maximalista & Cores Vivas; Elegante & Sofisticada; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Monochrome, Quiet Luxury, Clean Girl, Old Money, Korean Minimalist, 90s Minimalism, Business Casual, Corporate Chic | — |
| 52 | **Double-Breasted Chef Jacket** | Jaleco / Dólmã Profissional | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica | Chefcore, Workwear, Vintage Workwear | — |

### 👕 Camada de Base & Torso (Base Layer) (`baseLayer` — 58 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Baby Tee Canelada Y2K** | Baby Tee | Completa | Moda Urbana & Streetwear; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Y2K, Coquette, Acubi Style, Streetwear, Indie Sleaze | — |
| 2 | **Corset Estruturado / Espartilho Desossado** | Corset / Espartilho | Completa | Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Retrô, Vintage & Histórica; Futurista & Tecnológica | Gothic Lolita, Romantic Goth, Victorian-Inspired, Coquette, Steampunk | Puxada por: Punk |
| 3 | **Regata Canelada Clássica (Ribbed Tank Top)** | Regata / Camisole / Halter | Completa | Moda Urbana & Streetwear; Elegante & Sofisticada; Esportiva & Atividades | Normcore, Streetwear, Clean Girl, Bikercore, Gymcore, Athleisure | — |
| 4 | **Blusa de Gola Alta Ajustada (Turtleneck)** | Blusa Gola Alta / Henley | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Esportiva & Atividades | Dark Academia, Office Siren, Korean Minimalist, Techwear, Pilates Princess | — |
| 5 | **Top de Rede / Manga Longa Fishnet** | Top / Malha Rede (Fishnet / Mesh) | Completa | Gótica, Punk & Alternativa | Punk, Deathrock, Cyber Goth, Mall Goth | — |
| 6 | **Baby Tee Pop Y2K (Borboleta & Strass)** | Baby Tee | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Gyaru, Acubi Style, McBling | — |
| 7 | **Baby Tee Grunge Desgastada (Garment-Dyed)** | Baby Tee | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Grunge, Skate Punk, Indie Sleaze | Puxada por: Punk |
| 8 | **Baby Tee Kawaii J-Fashion** | Baby Tee | Completa | Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Fairy Kei, Decora Kei, Harajuku Street, Soft Girl | Puxada por: Maximalism |
| 9 | **Baby Tee Minimalista Lisa** | Baby Tee | Completa | Elegante & Sofisticada; Moda Urbana & Streetwear; Moda Japonesa & Asiática | Clean Girl, Normcore, Korean Minimalist, Quiet Luxury | — |
| 10 | **Corset Gothic Victorian (Overbust Brocado)** | Corset / Espartilho | Completa | Gótica, Punk & Alternativa; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Romantic Goth, Victorian-Inspired, Gothic Lolita, Regencycore | — |
| 11 | **Corset Punk com Tachas e Ilhoses** | Corset / Espartilho | Completa | Gótica, Punk & Alternativa; Futurista & Tecnológica | Punk, Cyber Goth, Industrial Fashion, Rivethead | — |
| 12 | **Corset Romântico Rococó (Cetim & Laços)** | Corset / Espartilho | Completa | Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Coquette, Rococore, Romantic Goth, Hime Gyaru | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 13 | **Corset Y2K Metálico (Waist Cincher Futurista)** | Corset / Espartilho | Completa | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Gótica, Punk & Alternativa | Y2K, Barbiecore, Cyber Goth, McBling | — |
| 14 | **Corset Tático Techwear (Painéis Geométricos)** | Corset / Espartilho | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Industrial Fashion | Puxada por: Punk |
| 15 | **Corset Dark Academia (Brocado Sobre Camisa)** | Corset / Espartilho | Completa | Elegante & Sofisticada; Retrô, Vintage & Histórica | Dark Academia, Victorian-Inspired, Heritage Style | — |
| 16 | **Regata Canelada Y2K Colorida (Cropped Ringer)** | Regata / Camisole / Halter | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Acubi Style, Gyaru | — |
| 17 | **Regata Canelada Minimalista (Essential Tank)** | Regata / Camisole / Halter | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática; Moda Urbana & Streetwear | Clean Girl, Quiet Luxury, Korean Minimalist, Normcore | — |
| 18 | **Regata Gorpcore Racerback Técnica** | Regata / Camisole / Halter | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Gorpcore, Gymcore, Athleisure, Climbercore | — |
| 19 | **Regata Canelada Office Siren (Decote Quadrado)** | Regata / Camisole / Halter | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Business Casual | — |
| 20 | **Regata Canelada Soft Girl (Alças Delicadas)** | Regata / Camisole / Halter | Completa | Romântica, Delicada & Fofa | Soft Girl, Coquette, Balletcore, Lovecore | — |
| 21 | **Blusa Vitoriana Clássica (Victorian Revival)** | Blusa Vitoriana | Completa | Retrô, Vintage & Histórica; Elegante & Sofisticada | Victorian-Inspired, Regencycore, Dark Academia, Light Academia | — |
| 22 | **Blusa Vitoriana Gótica (Renda Preta)** | Blusa Vitoriana | Completa | Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Romantic Goth, Gothic Lolita, Visual Kei, Jirai Kei | `Jirai Kei` em 2 cats |
| 23 | **Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)** | Blusa Vitoriana | Completa | Futurista & Tecnológica; Retrô, Vintage & Histórica | Steampunk, Dieselpunk, Victorian-Inspired | Puxada por: Punk |
| 24 | **Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço)** | Blusa Vitoriana | Completa | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa | Jirai Kei, Gothic Lolita, Larme Kei | `Jirai Kei` em 2 cats |
| 25 | **Gola Alta Slim Fit Office (Mock Neck / Turtleneck)** | Blusa Gola Alta / Henley | Completa | Elegante & Sofisticada | Office Siren, Quiet Luxury, Corporate Chic, Clean Girl | — |
| 26 | **Gola Alta Dark Academia (Tricô Terroso)** | Blusa Gola Alta / Henley | Completa | Elegante & Sofisticada | Dark Academia, Light Academia, Preppy, Heritage Style | — |
| 27 | **Gola Alta Mesh Transparente Goth (Second Skin)** | Blusa Gola Alta / Henley | Completa | Gótica, Punk & Alternativa | Romantic Goth, Cyber Goth, Deathrock, Mall Goth | — |
| 28 | **Camiseta de Banda Vintage Grunge (Band Tee)** | Camiseta / Tee | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Grunge, Skate Punk, Indie Sleaze, Emo | Puxada por: Punk |
| 29 | **Camiseta de Banda Oversized Streetwear (Heavyweight)** | Camiseta / Tee | Completa | Moda Urbana & Streetwear | Streetwear, Hypebeast, Skater, Scumbro | — |
| 30 | **Baby Band Tee Y2K Cropped (Logotipo com Strass)** | Baby Tee | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, McBling, Acubi Style | — |
| 31 | **Top Assimétrico Techwear (Alça Única Diagonal)** | Top / Cropped | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Industrial Fashion | Puxada por: Punk |
| 32 | **Top Assimétrico Avant-Garde Escultural** | Top / Cropped | Completa | Maximalista & Cores Vivas; Moda Japonesa & Asiática | Maximalism, Dopamine Dressing, Korean Minimalist | — |
| 33 | **Top Assimétrico Clubwear Y2K (Cutouts & Lurex)** | Top / Cropped | Completa | Moda Urbana & Streetwear; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Futurista & Tecnológica | Y2K, Barbiecore, Gyaru, Vaporwave | — |
| 34 | **Body de Manga Longa Minimalista** | Body / Bodysuit | Completa | Elegante & Sofisticada; Moda Urbana & Streetwear | Clean Girl, Quiet Luxury, Office Siren, Normcore | — |
| 35 | **Body Balletcore de Manga Longa** | Body / Bodysuit | Completa | Romântica, Delicada & Fofa; Esportiva & Atividades | Balletcore, Soft Girl, Pilates Princess, Coquette | — |
| 36 | **Body Mesh / Arrastão Goth (Transparente)** | Body / Bodysuit | Completa | Gótica, Punk & Alternativa | Romantic Goth, Deathrock, Cyber Goth, Mall Goth | — |
| 37 | **Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)** | Top / Malha Rede (Fishnet / Mesh) | Completa | Gótica, Punk & Alternativa | Punk, Grunge, Deathrock, Emo | — |
| 38 | **Rede Técnica Geométrica Techwear (Spacer Mesh)** | Top / Malha Rede (Fishnet / Mesh) | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Gorpcore, Industrial Fashion | Puxada por: Punk |
| 39 | **Crochet Halter Top** | Regata / Camisole / Halter | Dinâmica | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Esportiva & Atividades; Romântica, Delicada & Fofa; Futurista & Tecnológica; Maximalista & Cores Vivas | Coconut Girl, Boho Chic, 70s Hippie, Beachcore, Surfcore, Cottagecore, Fairycore, Bloomcore, Mori Kei Romântico, Solarpunk, Texture Mixing | Puxada por: Punk, Mori Kei |
| 40 | **Waffle Henley Long-Sleeve** | Blusa Gola Alta / Henley | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Cabincore, Granola, Farmcore, Workwear, Vintage Workwear, Chefcore, Normcore, Fisherman Aesthetic, Forestcore | — |
| 41 | **Boxy Slogan Graphic Tee** | Camiseta / Tee | Dinâmica | Maximalista & Cores Vivas; Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Brat, Streetwear, Y2K, Hypebeast, Indie Sleaze, Scene, Skater, Harajuku Street, K-Fashion Streetwear, Streetwear Japonês, Maximalism, Cluttercore, Color Blocking, Blokecore | — |
| 42 | **Breton Stripe Top** | Camiseta / Tee | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Elegante & Sofisticada; Moda Urbana & Streetwear; Retrô, Vintage & Histórica | Fisherman Aesthetic, Coastal Grandmother, Preppy, Normcore, Old Money, Sloane Ranger, Heritage Style, Beachcore, Clean Girl, Mod 60s, 90s Minimalism | — |
| 43 | **Gingham Tie-Front Crop Top** | Top / Cropped | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Pin-Up, Rockabilly, Americana, Westerncore, Coastal Cowgirl, Cottagecore, Farmcore | — |
| 44 | **Iridescent Scale Crop Top** | Top / Cropped | Dinâmica | Natural, Campestre & Boêmia; Futurista & Tecnológica; Maximalista & Cores Vivas; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Mermaidcore, Chromecore, Y3K, Vaporwave, Space Age, Cybercore, Barbiecore, Sea Witch, Hime Gyaru, Biopunk | Puxada por: Punk, Gyaru · `Hime Gyaru` em 2 cats |
| 45 | **Pastel Ruffle Camisole** | Regata / Camisole / Halter | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Princesscore, Dollette, Yume Kawaii, Angelcore, Lovecore, Shoujo Kei, Larme Kei, Soft Girl, Coquette, Cottage Lolita, Fairy Kei, Decora Kei, Mizuiro | Puxada por: Maximalism |
| 46 | **Distressed Lace Camisole** | Regata / Camisole / Halter | Dinâmica | Gótica, Punk & Alternativa; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Fairy Grunge, Whimsigoth, Pastel Goth, Romantic Goth, Grunge, Fairycore, Goblincore, Sea Witch, Indie Sleaze | — |
| 47 | **Triangle Bikini Top** | Top / Biquíni / Tomara-que-caia | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Moda Japonesa & Asiática; Moda Urbana & Streetwear | Beachcore, Surfcore, Coconut Girl, Mermaidcore, Gyaru, Y2K, Coastal Cowgirl, Sea Witch | — |
| 48 | **Rainbow Stripe Crop Tee** | Camiseta / Tee | Dinâmica | Maximalista & Cores Vivas; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Rainbowcore, Candycore, Decora Kei, Dopamine Dressing, Color Blocking, Maximalism, Scene, Harajuku Street, Fairy Kei, Whimsigoth | — |
| 49 | **Sailor Seifuku Camisole** | Regata / Camisole / Halter | Dinâmica | Moda Japonesa & Asiática; Moda Urbana & Streetwear; Romântica, Delicada & Fofa | Kogal, Mizuiro, Ulzzang, K-Fashion Streetwear, Blokette, Soft Girl | Puxada por: Streetwear |
| 50 | **Satin Halter Top** | Regata / Camisole / Halter | Dinâmica | Retrô, Vintage & Histórica; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Maximalista & Cores Vivas | 90s Minimalism, Y2K, Gyaru, McBling, Brat, Old Hollywood Glamour, Dark Luxury, Monochrome | — |
| 51 | **Seashell Bra Top** | Top / Biquíni / Tomara-que-caia | Dinâmica | Natural, Campestre & Boêmia | Mermaidcore, Sea Witch, Coconut Girl, Beachcore, Fairycore | — |
| 52 | **Silver Lamé Bodysuit** | Body / Bodysuit | Dinâmica | Futurista & Tecnológica | Space Age, Chromecore, Y3K, Cybercore, Vaporwave, Cyberpunk, Atompunk | Puxada por: Punk |
| 53 | **Lace-Trim Silk Camisole** | Regata / Camisole / Halter | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Natural, Campestre & Boêmia; Maximalista & Cores Vivas; Moda Japonesa & Asiática | 90s Minimalism, Old Hollywood Glamour, Quiet Luxury, Clean Girl, Coastal Grandmother, Office Siren, Dark Luxury, Korean Minimalist, Business Casual | — |
| 54 | **Tonal Silk Shell Top** | Regata / Camisole / Halter | Dinâmica | Maximalista & Cores Vivas; Elegante & Sofisticada; Retrô, Vintage & Histórica | Monochrome, Dark Luxury, Corporate Chic, 90s Minimalism, Color Blocking | — |
| 55 | **Fine-Gauge Knit Tank** | Regata / Camisole / Halter | Dinâmica | Elegante & Sofisticada; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Esportiva & Atividades | Clean Girl, Quiet Luxury, Korean Minimalist, Old Money, Monochrome, Pilates Princess, Business Casual, Sloane Ranger | — |
| 56 | **Retro Tennis Tank** | Regata / Camisole / Halter | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Elegante & Sofisticada | Tenniscore, 80s Glam, Gymcore, Preppy, Pilates Princess | — |
| 57 | **Seamless Sports Bra Top** | Top / Biquíni / Tomara-que-caia | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada | Pilates Princess, Athleisure, Gymcore, Clean Girl, Surfcore, Tenniscore | — |
| 58 | **Rhinestone Tube Top** | Top / Biquíni / Tomara-que-caia | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas | McBling, Y2K, Gyaru, Hime Gyaru, Brat, Dopamine Dressing, Barbiecore | `Hime Gyaru` em 2 cats |

### 👖 Calças, Saias & Pernas (Bottoms) (`bottoms` — 84 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Calça Cargo Balão / Parachute Pants** | Calça Cargo / Parachute | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Esportiva & Atividades | Gorpcore, Techwear, Streetwear, Acubi Style, Y2K, Gymcore, Athleisure | — |
| 2 | **Calça de Alfaiataria com Pregas Duplas** | Calça de Alfaiataria / Chino / Montaria | Completa | Elegante & Sofisticada | Dark Academia, Old Money, Office Siren, Quiet Luxury, Corporate Chic | — |
| 3 | **Minissaia Plissada Colegial (Pleated Tennis Skirt)** | Saia / Minissaia | Completa | Esportiva & Atividades; Elegante & Sofisticada; Gótica, Punk & Alternativa; Romântica, Delicada & Fofa | Tenniscore, Preppy, Punk, Coquette, Athleisure | — |
| 4 | **Baggy Jorts (Bermuda Jeans Larga)** | Shorts / Bermuda / Bloomers | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Streetwear, Skater, Y2K, Indie Sleaze, Gymcore | — |
| 5 | **Slip Dress de Cetim com Corte em Viés** | Vestido | Completa | Elegante & Sofisticada; Gótica, Punk & Alternativa | Clean Girl, Office Siren, Romantic Goth | — |
| 6 | **Arnês de Coxa e Suspensórios (Thigh Garter Harness)** | Peça Estrutural / Arnês / Chaps | Completa | Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Futurista & Tecnológica | Techwear, Punk, Cyberpunk, Cyber Goth | — |
| 7 | **Calça Cargo Utilitária Gorpcore (Joelhos Articulados)** | Calça Cargo / Parachute | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola | — |
| 8 | **Calça Parachute Y2K Techwear (Nylon Leve Franzido)** | Calça Cargo / Parachute | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Futurista & Tecnológica | Y2K, Techwear, Acubi Style, Cyberpunk | Puxada por: Punk |
| 9 | **Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)** | Calça Jeans | Completa | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | 70s Hippie, Rockabilly, Boho Chic | — |
| 10 | **Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)** | Calça Jeans | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Natural, Campestre & Boêmia | Y2K, Gyaru, Boho Chic, McBling | — |
| 11 | **Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)** | Calça de Alfaiataria / Chino / Montaria | Completa | Elegante & Sofisticada | Office Siren, Old Money, Corporate Chic, Quiet Luxury | — |
| 12 | **Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)** | Calça de Alfaiataria / Chino / Montaria | Completa | Elegante & Sofisticada | Dark Academia, Light Academia, Preppy, Heritage Style | — |
| 13 | **Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)** | Calça Jeans | Completa | Moda Urbana & Streetwear; Elegante & Sofisticada; Moda Japonesa & Asiática | Normcore, Clean Girl, Streetwear, Korean Minimalist | — |
| 14 | **Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)** | Calça Jeans | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Grunge, Skate Punk, Indie Sleaze, Emo | Puxada por: Punk |
| 15 | **Calça de Couro Justa Punk/Rock (Zíperes & Painéis)** | Calça Casual / Técnica / Legging | Completa | Gótica, Punk & Alternativa; Esportiva & Atividades; Retrô, Vintage & Histórica | Punk, Bikercore, Rockabilly, Romantic Goth | — |
| 16 | **Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)** | Calça Casual / Técnica / Legging | Completa | Futurista & Tecnológica; Moda Urbana & Streetwear; Gótica, Punk & Alternativa | Cyberpunk, Techwear, Industrial Fashion, Cyber Goth | Puxada por: Punk |
| 17 | **Calça de Moletom Jogger Athleisure (French Terry)** | Calça Casual / Técnica / Legging | Completa | Esportiva & Atividades; Elegante & Sofisticada; Moda Urbana & Streetwear | Athleisure, Gymcore, Clean Girl, Normcore | — |
| 18 | **Calça de Moletom Baggy Streetwear Y2K (Open-Hem)** | Calça Casual / Técnica / Legging | Completa | Moda Urbana & Streetwear | Streetwear, Skater, Y2K, Hypebeast, Scumbro | — |
| 19 | **Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)** | Calça Casual / Técnica / Legging | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola | — |
| 20 | **Calça Saruel Fluida Harem Boho (Artwear)** | Calça Casual / Técnica / Legging | Completa | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Boho Chic, 70s Hippie, Mori Kei | — |
| 21 | **Calça Pantalona Palazzo Fluida Elegante** | Calça Casual / Técnica / Legging | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Quiet Luxury, Old Money, Korean Minimalist, Corporate Chic | — |
| 22 | **Calça Chino de Sarja Clássica (Preppy & Smart Casual)** | Calça de Alfaiataria / Chino / Montaria | Completa | Elegante & Sofisticada | Preppy, Business Casual, Old Money, Light Academia | — |
| 23 | **Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)** | Calça Casual / Técnica / Legging | Completa | Esportiva & Atividades; Moda Urbana & Streetwear; Retrô, Vintage & Histórica | Workwear, Skater, Vintage Workwear, Streetwear | — |
| 24 | **Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)** | Calça de Alfaiataria / Chino / Montaria | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Dark Academia, Preppy, Ouji Fashion, Mod 60s | — |
| 25 | **Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)** | Shorts / Bermuda / Bloomers | Completa | Moda Urbana & Streetwear | Streetwear, Skater, Y2K, Indie Sleaze, Scumbro | — |
| 26 | **Jorts Jeans de Alfaiataria Moderna (Raw Denim)** | Shorts / Bermuda / Bloomers | Completa | Moda Japonesa & Asiática; Elegante & Sofisticada; Moda Urbana & Streetwear | Korean Minimalist, Quiet Luxury, Normcore, Business Casual | — |
| 27 | **Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)** | Shorts / Bermuda / Bloomers | Completa | Elegante & Sofisticada | Office Siren, Preppy, Corporate Chic, Quiet Luxury, Old Money | — |
| 28 | **Bermuda Cargo Gorpcore Utilitária** | Shorts / Bermuda / Bloomers | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Climbercore, Granola, Workwear | — |
| 29 | **Bermuda Cargo Techwear Balão (Balloon Modular)** | Shorts / Bermuda / Bloomers | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica | Techwear, Cyberpunk, Industrial Fashion | Puxada por: Punk |
| 30 | **Culotte Fluida Ampla (Saia-Calça Minimalista)** | Saia / Minissaia | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática | Clean Girl, Korean Minimalist, Quiet Luxury | — |
| 31 | **Skort Plissada Tenniscore (Saia-Shorts Híbrida)** | Saia-Shorts (Skort) | Completa | Esportiva & Atividades; Elegante & Sofisticada; Romântica, Delicada & Fofa | Tenniscore, Preppy, Athleisure, Coquette | — |
| 32 | **Biker Shorts de Compressão Athleisure (Bermuda Ciclista)** | Shorts / Bermuda / Bloomers | Completa | Esportiva & Atividades; Moda Urbana & Streetwear | Athleisure, Gymcore, Pilates Princess, Y2K | — |
| 33 | **Shorts Esportivo Retro Running (Split Shorts)** | Shorts / Bermuda / Bloomers | Completa | Esportiva & Atividades; Moda Urbana & Streetwear | Athleisure, Gymcore, Blokecore | — |
| 34 | **Chaps de Couro Biker / Western (Perneiras Abertas)** | Peça Estrutural / Arnês / Chaps | Completa | Retrô, Vintage & Histórica; Esportiva & Atividades; Gótica, Punk & Alternativa | Westerncore, Bikercore, Punk, Rockabilly | — |
| 35 | **Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)** | Peça Estrutural / Arnês / Chaps | Completa | Moda Urbana & Streetwear; Futurista & Tecnológica; Gótica, Punk & Alternativa | Techwear, Cyberpunk, Industrial Fashion, Cyber Goth | Puxada por: Punk |
| 36 | **Bloomers Românticos Franzidos (Balletcore / Cottagecore)** | Shorts / Bermuda / Bloomers | Completa | Romântica, Delicada & Fofa; Natural, Campestre & Boêmia | Balletcore, Cottagecore, Coquette, Mori Kei | — |
| 37 | **Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)** | Peça Estrutural / Arnês / Chaps | Completa | Futurista & Tecnológica; Natural, Campestre & Boêmia | Post-Apocalyptic, Steampunk, Goblincore | Puxada por: Punk |
| 38 | **Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)** | Saia / Minissaia | Completa | Gótica, Punk & Alternativa | Punk, Mall Goth, Visual Kei, Grunge | — |
| 39 | **Minissaia Plissada Y2K Low-Rise (Box Pleats)** | Saia / Minissaia | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática | Y2K, Gyaru, Acubi Style, McBling | — |
| 40 | **Saia Lápis Office Siren (Midi Alfaiataria)** | Saia / Minissaia | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Old Money, Quiet Luxury | — |
| 41 | **Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)** | Saia / Minissaia | Completa | Gótica, Punk & Alternativa; Esportiva & Atividades; Retrô, Vintage & Histórica | Punk, Bikercore, Rockabilly, Romantic Goth | — |
| 42 | **Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)** | Saia / Minissaia | Completa | Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Gothic Lolita, Coquette, Hime Gyaru | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 43 | **Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)** | Saia / Minissaia | Completa | Romântica, Delicada & Fofa | Balletcore, Fairy Kei, Soft Girl | — |
| 44 | **Saia Cargo Utilitária Gorpcore / Techwear** | Saia / Minissaia | Completa | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Esportiva & Atividades | Gorpcore, Techwear, Acubi Style, Climbercore | Puxada por: Y2K |
| 45 | **Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)** | Saia / Minissaia | Completa | Elegante & Sofisticada | Old Money, Quiet Luxury, Clean Girl, Light Academia | — |
| 46 | **Mini Slip Dress Coquette Y2K (Renda & Lacinhos)** | Vestido | Completa | Romântica, Delicada & Fofa; Moda Urbana & Streetwear | Coquette, Y2K, Soft Girl | — |
| 47 | **Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)** | Vestido | Completa | Natural, Campestre & Boêmia | Cottagecore, Mori Kei, Boho Chic, Forestcore | — |
| 48 | **Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)** | Vestido | Completa | Gótica, Punk & Alternativa; Elegante & Sofisticada; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Romantic Goth, Dark Academia, Victorian-Inspired, Gothic Lolita | — |
| 49 | **Vestido Justo Bodycon Minimalista (Gola Alta Midi)** | Vestido | Completa | Elegante & Sofisticada | Office Siren, Clean Girl, Quiet Luxury | — |
| 50 | **Vestido de Baile Dramático de Alta-Costura (Ball Gown)** | Vestido | Completa | Elegante & Sofisticada; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Old Money, Victorian-Inspired, Regencycore, Gothic Lolita | — |
| 51 | **Layered Pastel Tutu Mini Skirt** | Saia / Minissaia | Dinâmica | Romântica, Delicada & Fofa; Maximalista & Cores Vivas | Princesscore, Dollette, Yume Kawaii, Angelcore, Lovecore, Shoujo Kei, Decora Kei, Candycore, Rainbowcore, Barbiecore | Puxada por: Maximalism |
| 52 | **Floral Sundress** | Vestido | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica | Cottagecore, Bloomcore, Fairycore, Coconut Girl, Coastal Cowgirl, Beachcore, Boho Chic, Soft Girl, Mori Kei Romântico, Pin-Up, Rockabilly, Farmcore | Puxada por: Mori Kei |
| 53 | **Metallic Foil Pleated Skirt** | Saia / Minissaia | Dinâmica | Futurista & Tecnológica; Maximalista & Cores Vivas | Space Age, Chromecore, Y3K, Vaporwave, Cybercore, Dopamine Dressing, Texture Mixing, Atompunk | Puxada por: Punk |
| 54 | **Color-Block Wide-Leg Trousers** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Maximalista & Cores Vivas | Color Blocking, Dopamine Dressing, Rainbowcore, Candycore, Maximalism, Barbiecore, Cluttercore | — |
| 55 | **Faux Leather Mini Skirt** | Saia / Minissaia | Dinâmica | Elegante & Sofisticada; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Esportiva & Atividades | Mob Wife, Dark Luxury, 80s Glam, Brat, Gyaru, Y2K, Mall Goth, Street Goth, Bikercore, Deathrock, Rivethead | — |
| 56 | **High-Waist Bikini Bottom** | Shorts / Bermuda / Bloomers | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Retrô, Vintage & Histórica | Beachcore, Surfcore, Coconut Girl, Mermaidcore, Sea Witch, Gyaru, Y2K, Pin-Up, Coastal Cowgirl | — |
| 57 | **Patchwork Maxi Skirt** | Saia / Minissaia | Dinâmica | Maximalista & Cores Vivas; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Futurista & Tecnológica; Gótica, Punk & Alternativa | Texture Mixing, Cluttercore, Maximalism, Boho Chic, 70s Hippie, Solarpunk, Goblincore, Forestcore, Dopamine Dressing, Whimsigoth, Fairy Grunge | Puxada por: Punk, Grunge |
| 58 | **Chiffon Slip Gown** | Vestido | Dinâmica | Romântica, Delicada & Fofa; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Moda Japonesa & Asiática | Angelcore, Fairycore, Old Hollywood Glamour, Hime Gyaru, Rococore, Princesscore, Balletcore, Sea Witch | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 59 | **Pinafore Jumper Dress** | Vestido | Dinâmica | Romântica, Delicada & Fofa; Elegante & Sofisticada; Moda Japonesa & Asiática; Natural, Campestre & Boêmia | Cottage Lolita, Dollette, Preppy, Kogal, Light Academia, Librarian Chic, Cottagecore, Mori Kei, Mori Kei Romântico, Shoujo Kei, Ouji Fashion | — |
| 60 | **Ribbon-Trim Tiered Mini Dress** | Vestido | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa | Jirai Kei, Larme Kei, Lovecore, Hime Gyaru, Dollette, Coquette, Princesscore, Yume Kawaii | Puxada por: Gyaru · `Hime Gyaru` em 2 cats; `Jirai Kei` em 2 cats |
| 61 | **Batik Sarong Wrap Skirt** | Saia / Minissaia | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades | Coconut Girl, Beachcore, Mermaidcore, Boho Chic, Surfcore, Sea Witch | — |
| 62 | **Flowy Linen Wide-Leg Pants** | Calça Casual / Técnica / Legging | Dinâmica | Natural, Campestre & Boêmia; Elegante & Sofisticada; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Futurista & Tecnológica | Coastal Grandmother, Beachcore, Coconut Girl, Boho Chic, Quiet Luxury, Clean Girl, Monochrome, Korean Minimalist, Mori Kei, Light Academia, Solarpunk | Puxada por: Punk |
| 63 | **Linen Drawstring Shorts** | Shorts / Bermuda / Bloomers | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Surfcore, Beachcore, Coconut Girl, Coastal Grandmother, Fisherman Aesthetic, Normcore | — |
| 64 | **Metallic Zip Space Jumpsuit** | Macacão / Jardineira | Dinâmica | Futurista & Tecnológica; Retrô, Vintage & Histórica | Space Age, Atompunk, Mod 60s, Y3K, Chromecore, Vaporwave | Puxada por: Punk |
| 65 | **Neon Spandex Leggings** | Calça Casual / Técnica / Legging | Dinâmica | Retrô, Vintage & Histórica; Esportiva & Atividades; Maximalista & Cores Vivas; Gótica, Punk & Alternativa | 80s Glam, Gymcore, Athleisure, Rainbowcore, Dopamine Dressing, Color Blocking, Scene, Pilates Princess | Puxada por: Maximalism |
| 66 | **Biohazard Coverall Jumpsuit** | Macacão / Jardineira | Dinâmica | Futurista & Tecnológica; Esportiva & Atividades | Biopunk, Post-Apocalyptic, Industrial Fashion, Cybercore, Dieselpunk, Workwear, Solarpunk | Puxada por: Punk |
| 67 | **Board Shorts** | Shorts / Bermuda / Bloomers | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Surfcore, Beachcore, Coconut Girl, Skater, Scumbro, Fisherman Aesthetic, Normcore | Puxada por: Streetwear |
| 68 | **Denim Dungarees** | Macacão / Jardineira | Dinâmica | Natural, Campestre & Boêmia; Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Farmcore, Workwear, Vintage Workwear, Americana, Granola, Cottagecore, Skater, Indie Sleaze, Goblincore, Cabincore, Chefcore, Y2K | Puxada por: Streetwear |
| 69 | **Fishtail Sequin Maxi Skirt** | Saia / Minissaia | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Retrô, Vintage & Histórica; Futurista & Tecnológica | Mermaidcore, Sea Witch, Hime Gyaru, Old Hollywood Glamour, Chromecore | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 70 | **High-Waist Capri Pants** | Calça Casual / Técnica / Legging | Dinâmica | Retrô, Vintage & Histórica | Pin-Up, Rockabilly, Mod 60s, Americana, Old Hollywood Glamour, 90s Minimalism | — |
| 71 | **High-Waist Pleated Aviator Trousers** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Futurista & Tecnológica; Esportiva & Atividades; Retrô, Vintage & Histórica | Dieselpunk, Militarycore, Atompunk, Vintage Workwear, Americana, Steampunk | Puxada por: Punk, Workwear |
| 72 | **Super Wide-Leg Jeans** | Calça Jeans | Dinâmica | Moda Japonesa & Asiática; Moda Urbana & Streetwear; Elegante & Sofisticada | K-Fashion Streetwear, Ulzzang, Korean Minimalist, Acubi Style, Streetwear Japonês, Normcore, Indie Sleaze, Mizuiro, Clean Girl, Skater | Puxada por: Streetwear, Y2K |
| 73 | **Swing Circle Skirt** | Saia / Minissaia | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Rockabilly, Pin-Up, Americana, Mod 60s, Coastal Cowgirl, Blokette | — |
| 74 | **Tiered Prairie Maxi Skirt** | Saia / Minissaia | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica | Cottagecore, Boho Chic, Fairycore, Bloomcore, Mori Kei, Mori Kei Romântico, Forestcore, 70s Hippie, Coastal Cowgirl, Westerncore, Goblincore, Granola | — |
| 75 | **Hemp Drawstring Trousers** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Futurista & Tecnológica; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Solarpunk, Granola, Goblincore, Forestcore, Cabincore, Farmcore, Boho Chic, 70s Hippie | Puxada por: Punk |
| 76 | **Jodhpur Riding Breeches** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Equestrian, Sloane Ranger, Heritage Style, Preppy, Old Money, Westerncore, Coastal Cowgirl | — |
| 77 | **Tonal Wool Trousers** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Maximalista & Cores Vivas; Elegante & Sofisticada; Retrô, Vintage & Histórica; Moda Japonesa & Asiática | Monochrome, Quiet Luxury, Corporate Chic, Business Casual, Clean Girl, 90s Minimalism, Korean Minimalist, Dark Luxury | — |
| 78 | **Insulated Ski Salopettes** | Macacão / Jardineira | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Ski Bunny, Gorpcore, Climbercore, Techwear, Cabincore, Granola, Streetwear | — |
| 79 | **Low-Rise Bootcut Jeans** | Calça Jeans | Dinâmica | Maximalista & Cores Vivas; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Gótica, Punk & Alternativa | Brat, Y2K, McBling, Gyaru, Indie Sleaze, Scene, Hypebeast | Puxada por: Maximalism |
| 80 | **Pumpkin Knee Breeches** | Calça de Alfaiataria / Chino / Montaria | Dinâmica | Moda Japonesa & Asiática; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Futurista & Tecnológica; Romântica, Delicada & Fofa | Ouji Fashion, Regencycore, Rococore, Visual Kei, Steampunk, Edwardian, Victorian-Inspired, Gothic Lolita | Puxada por: Punk |
| 81 | **Retro Surf Cutoff Shorts** | Shorts / Bermuda / Bloomers | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear | Surfcore, Coconut Girl, Skater, Scumbro | Puxada por: Streetwear |
| 82 | **Velour Low-Rise Track Pants** | Calça Casual / Técnica / Legging | Dinâmica | Moda Urbana & Streetwear; Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Esportiva & Atividades | McBling, Y2K, Hime Gyaru, Brat, Barbiecore, Gyaru, Athleisure | `Hime Gyaru` em 2 cats |
| 83 | **Wool Houndstooth Midi Skirt** | Saia / Minissaia | Dinâmica | Elegante & Sofisticada | Sloane Ranger, Heritage Style, Librarian Chic, Preppy, Dark Academia, Light Academia, Old Money, Business Casual | — |
| 84 | **Checkered Chef Pants** | Calça Casual / Técnica / Legging | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Chefcore, Workwear, Vintage Workwear, Scumbro | Puxada por: Streetwear |

### 👢 Calçados & Pés (Footwear) (`footwearAndHosiery` — 60 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Coturno Militar de Combate 14 Ilhoses** | Coturno | Completa | Gótica, Punk & Alternativa; Esportiva & Atividades; Moda Urbana & Streetwear; Futurista & Tecnológica | Punk, Grunge, Militarycore, Streetwear, Workwear, Bikercore, Post-Apocalyptic | — |
| 2 | **Tênis Chunky Skate Anos 2000** | Tênis / Sneaker | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Skater, Y2K, Streetwear, Indie Sleaze, Gymcore, Athleisure | — |
| 3 | **Sapato Mary Jane com Salto Bloco e Plataforma** | Sapato Mary Jane | Completa | Elegante & Sofisticada; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Dark Academia, Coquette, Jirai Kei, Preppy, Gothic Lolita | `Jirai Kei` em 2 cats |
| 4 | **Sapato Loafer de Alfaiataria com Sola Tratorada** | Sapato Social / Loafer / Oxford | Completa | Elegante & Sofisticada | Old Money, Dark Academia, Corporate Chic, Preppy, Quiet Luxury, Office Siren | — |
| 5 | **Polainas / Aquecedores de Perna (Leg Warmers)** | Meia / Meia-Calça / Polaina | Completa | Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Gótica, Punk & Alternativa; Esportiva & Atividades | Balletcore, Y2K, Cyber Goth, Pastel Goth, Pilates Princess, Gymcore | — |
| 6 | **Coturno Punk / Grunge Industrial (Tratorado com Ganchos)** | Coturno | Completa | Gótica, Punk & Alternativa; Futurista & Tecnológica | Punk, Grunge, Industrial Fashion, Deathrock, Mall Goth | — |
| 7 | **Botas de Plataforma Góticas (Demonia / New Rock)** | Bota | Completa | Gótica, Punk & Alternativa; Maximalista & Cores Vivas | Cyber Goth, Romantic Goth, Mall Goth, Visual Kei, Maximalism | — |
| 8 | **Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)** | Tênis / Sneaker | Completa | Moda Urbana & Streetwear; Esportiva & Atividades; Natural, Campestre & Boêmia | Gorpcore, Techwear, Climbercore, Granola, Athleisure | — |
| 9 | **Sapato Mary Jane Delicado (Preppy / Lolita / Coquette)** | Sapato Mary Jane | Completa | Elegante & Sofisticada; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Preppy, Coquette, Gothic Lolita, Jirai Kei, Soft Girl | `Jirai Kei` em 2 cats |
| 10 | **Sapato Mary Jane Tratorado Gothic / Dark Academia** | Sapato Mary Jane | Completa | Elegante & Sofisticada; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Dark Academia, Romantic Goth, Jirai Kei, Grunge | `Jirai Kei` em 2 cats |
| 11 | **Sapato Oxford Brogue Clássico (Alfaiataria & Dark Academia)** | Sapato Social / Loafer / Oxford | Completa | Elegante & Sofisticada | Dark Academia, Old Money, Corporate Chic, Light Academia, Heritage Style | — |
| 12 | **Loafer Penny / Horsebit Clássico (Old Money & Office Siren)** | Sapato Social / Loafer / Oxford | Completa | Elegante & Sofisticada | Old Money, Office Siren, Quiet Luxury, Preppy, Clean Girl | — |
| 13 | **Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)** | Tênis / Sneaker | Completa | Moda Urbana & Streetwear; Gótica, Punk & Alternativa | Skater, Streetwear, Grunge, Skate Punk, Normcore | Puxada por: Punk |
| 14 | **Tênis Retrô de Corrida Runner (Vintage Esportivo Anos 80/90)** | Tênis / Sneaker | Completa | Moda Urbana & Streetwear; Esportiva & Atividades | Normcore, Athleisure, Y2K, Gymcore, Tenniscore | — |
| 15 | **Botas Western Cowboy Tradicionais (Bico Fino & Bordados)** | Bota | Completa | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Westerncore, Boho Chic, 70s Hippie, Americana | — |
| 16 | **Sapatilhas de Balé Delicadas (Balletcore / Coquette)** | Sapatilha | Completa | Romântica, Delicada & Fofa; Elegante & Sofisticada | Balletcore, Coquette, Clean Girl, Soft Girl | — |
| 17 | **Botas de Montaria Equestres (Equestrian Riding Boots)** | Bota | Completa | Esportiva & Atividades; Elegante & Sofisticada | Equestrian, Old Money, Preppy, Heritage Style | — |
| 18 | **Botas Chelsea Clássicas (Painel Elástico Lateral)** | Bota | Completa | Elegante & Sofisticada; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Old Money, Mod 60s, Rockabilly, Business Casual, Normcore | — |
| 19 | **Scarpin de Salto Fino e Bico Fino (Office Siren Pumps)** | Sapato de Salto | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Mob Wife, Quiet Luxury | — |
| 20 | **Clogs de Madeira com Tachas Laterais (Tamancos Boho)** | Tamanco / Sandália / Chinelo | Completa | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Boho Chic, 70s Hippie, Cottagecore, Mori Kei | — |
| 21 | **Meias 3/4 Brancas Colegiais (Knee-High Socks)** | Meia / Meia-Calça / Polaina | Completa | Elegante & Sofisticada; Moda Japonesa & Asiática; Esportiva & Atividades; Romântica, Delicada & Fofa | Preppy, Kogal, Tenniscore, Dark Academia, Coquette | — |
| 22 | **Meia-Calça Preta Opaca 80 Denier (Tights)** | Meia / Meia-Calça / Polaina | Completa | Elegante & Sofisticada | Office Siren, Corporate Chic, Dark Academia, Clean Girl, Quiet Luxury | — |
| 23 | **Meias com Borda de Renda Coquette / Rococó (Lace Trim Socks)** | Meia / Meia-Calça / Polaina | Completa | Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Coquette, Rococore, Gothic Lolita, Soft Girl, Jirai Kei | `Jirai Kei` em 2 cats |
| 24 | **Meia-Calça Arrastão Fishnet (Losangos Médios/Largos)** | Meia / Meia-Calça / Polaina | Completa | Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Punk, Romantic Goth, Mall Goth, Deathrock, Cyber Goth, Indie Sleaze | — |
| 25 | **Sapato de Salto Kitten Heel / Luís XV Rococó** | Sapato de Salto | Completa | Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Elegante & Sofisticada | Coquette, Rococore, Office Siren, Edwardian, Old Money | — |
| 26 | **Rainbow Striped Knee Socks** | Meia / Meia-Calça / Polaina | Dinâmica | Maximalista & Cores Vivas; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | Rainbowcore, Candycore, Decora Kei, Scene, Dopamine Dressing, Color Blocking, Maximalism, Cluttercore, Harajuku Street, Fairy Kei, Whimsigoth, Pastel Goth | — |
| 27 | **Chunky Platform Sandals** | Tamanco / Sandália / Chinelo | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Maximalista & Cores Vivas | Gyaru, Hime Gyaru, Y2K, Boho Chic, Beachcore, Mermaidcore, Dopamine Dressing, Barbiecore, McBling, Texture Mixing | `Hime Gyaru` em 2 cats |
| 28 | **Iridescent Fish-Scale Tights** | Meia / Meia-Calça / Polaina | Dinâmica | Natural, Campestre & Boêmia; Futurista & Tecnológica; Maximalista & Cores Vivas | Mermaidcore, Chromecore, Y3K, Cybercore, Vaporwave, Space Age, Sea Witch, Barbiecore | — |
| 29 | **Bow Over-the-Knee Socks** | Meia / Meia-Calça / Polaina | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Moda Urbana & Streetwear | Kogal, Coquette, Blokette, Dollette, Yume Kawaii, Shoujo Kei, Hime Gyaru, Soft Girl, Larme Kei, Fairy Kei | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 30 | **Espadrille Wedge Sandals** | Tamanco / Sandália / Chinelo | Dinâmica | Natural, Campestre & Boêmia; Elegante & Sofisticada | Coastal Grandmother, Coastal Cowgirl, Coconut Girl, Beachcore, Boho Chic, Old Money, Sloane Ranger, Light Academia, Mermaidcore, Cottagecore, Bloomcore | — |
| 31 | **Metallic Platform Boots** | Bota | Dinâmica | Futurista & Tecnológica; Gótica, Punk & Alternativa; Moda Urbana & Streetwear | Chromecore, Y3K, Cybercore, Space Age, Cyber Goth, Vaporwave, Cyberpunk, McBling | Puxada por: Punk |
| 32 | **Pastel Platform Sneakers** | Tênis / Sneaker | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Maximalista & Cores Vivas | Yume Kawaii, Fairy Kei, Soft Girl, Mizuiro, Harajuku Street, Candycore, Decora Kei, Hime Gyaru | Puxada por: Maximalism, Gyaru · `Hime Gyaru` em 2 cats |
| 33 | **Rocking Horse Platform Shoes** | Sapato Plataforma (Rocking Horse) | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Gothic Lolita, Cottage Lolita, Dollette, Princesscore, Shoujo Kei, Larme Kei, Hime Gyaru, Rococore, Lovecore | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 34 | **Rubber Wellington Boots** | Bota | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada; Natural, Campestre & Boêmia; Futurista & Tecnológica | Fisherman Aesthetic, Heritage Style, Sloane Ranger, Farmcore, Cottagecore, Goblincore, Forestcore, Cabincore, Granola, Workwear, Biopunk | Puxada por: Punk |
| 35 | **Heart-Buckle Platform Mary Janes** | Sapato Mary Jane | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa | Jirai Kei, Larme Kei, Lovecore, Dollette, Hime Gyaru, Harajuku Street, Emo, Mall Goth | Puxada por: Gyaru · `Hime Gyaru` em 2 cats; `Jirai Kei` em 2 cats |
| 36 | **Victorian Button Ankle Boots** | Bota | Dinâmica | Retrô, Vintage & Histórica; Futurista & Tecnológica; Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Victorian-Inspired, Edwardian, Steampunk, Romantic Goth, Whimsigoth, Gothic Lolita, Regencycore, Dieselpunk, Ouji Fashion, Rococore | Puxada por: Punk |
| 37 | **White Go-Go Boots** | Bota | Dinâmica | Futurista & Tecnológica; Retrô, Vintage & Histórica; Maximalista & Cores Vivas | Space Age, Mod 60s, Atompunk, 70s Hippie, Pin-Up, Y3K, Barbiecore, Vaporwave | Puxada por: Punk |
| 38 | **Chunky Dad Sneakers** | Tênis / Sneaker | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Esportiva & Atividades; Elegante & Sofisticada | Normcore, Blokecore, K-Fashion Streetwear, Ulzzang, Athleisure, Hypebeast, Scumbro, Clean Girl, Gymcore | Puxada por: Streetwear |
| 39 | **Kitten Heel Slingbacks** | Sapato de Salto | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Moda Japonesa & Asiática; Maximalista & Cores Vivas | 90s Minimalism, Clean Girl, Quiet Luxury, Old Money, Korean Minimalist, Brat, Corporate Chic, Business Casual, Old Hollywood Glamour, Monochrome | — |
| 40 | **Knee-High Stiletto Boots** | Bota | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Maximalista & Cores Vivas; Gótica, Punk & Alternativa; Moda Japonesa & Asiática | 80s Glam, Mob Wife, Dark Luxury, Office Siren, Cyber Goth, Pin-Up, Gyaru, Brat | — |
| 41 | **Rubber Flip-Flops** | Tamanco / Sandália / Chinelo | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Moda Japonesa & Asiática | Surfcore, Beachcore, Coconut Girl, Scumbro, Skater, Normcore, Gyaru | Puxada por: Streetwear |
| 42 | **Split-Toe Tabi Boots** | Bota | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Futurista & Tecnológica; Elegante & Sofisticada; Gótica, Punk & Alternativa | Streetwear Japonês, Harajuku Street, Techwear, Acubi Style, Korean Minimalist, Y3K, Quiet Luxury, Visual Kei | Puxada por: Streetwear, Y2K |
| 43 | **Strappy Minimalist Sandals** | Tamanco / Sandália / Chinelo | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Natural, Campestre & Boêmia; Esportiva & Atividades | 90s Minimalism, Clean Girl, Quiet Luxury, Korean Minimalist, Monochrome, Coastal Grandmother, Business Casual, Pilates Princess, Bloomcore | — |
| 44 | **Brothel Creepers** | Sapato Social / Loafer / Oxford | Dinâmica | Retrô, Vintage & Histórica; Gótica, Punk & Alternativa | Rockabilly, Deathrock, Punk, Pastel Goth, Mall Goth, Emo, Visual Kei, Scene, Fairy Grunge, Rivethead | Puxada por: Grunge, Maximalism |
| 45 | **Minimal White Court Sneakers** | Tênis / Sneaker | Dinâmica | Esportiva & Atividades; Elegante & Sofisticada; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Tenniscore, Clean Girl, Korean Minimalist, Preppy, Pilates Princess, Business Casual, Normcore, Mizuiro, Ulzzang, Monochrome | — |
| 46 | **Seamed Back-Line Stockings** | Meia / Meia-Calça / Polaina | Dinâmica | Retrô, Vintage & Histórica; Romântica, Delicada & Fofa; Moda Japonesa & Asiática | Pin-Up, Rockabilly, Old Hollywood Glamour, Mod 60s, Edwardian, Hime Gyaru, 80s Glam | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 47 | **Suede Cork-Sole Clogs** | Tamanco / Sandália / Chinelo | Dinâmica | Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Elegante & Sofisticada; Futurista & Tecnológica | Granola, Normcore, Cottagecore, Coastal Grandmother, Mori Kei, Forestcore, Goblincore, Light Academia, Solarpunk | Puxada por: Punk |
| 48 | **Suede Fringe Moccasin Boots** | Bota | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Romântica, Delicada & Fofa | 70s Hippie, Boho Chic, Westerncore, Forestcore, Cottagecore, Goblincore, Mori Kei, Fairycore, Mori Kei Romântico | — |
| 49 | **T-Strap Mary Jane Heels** | Sapato Mary Jane | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada | Pin-Up, Rockabilly, Mod 60s, Old Hollywood Glamour, Americana, Edwardian, Librarian Chic, Regencycore | — |
| 50 | **Wheat Nubuck Work Boots** | Bota | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Moda Urbana & Streetwear; Futurista & Tecnológica | Workwear, Vintage Workwear, Farmcore, Cabincore, Hypebeast, Streetwear, Americana, Post-Apocalyptic, Industrial Fashion | — |
| 51 | **Argyle Knee Socks** | Meia / Meia-Calça / Polaina | Dinâmica | Elegante & Sofisticada; Esportiva & Atividades; Moda Japonesa & Asiática | Preppy, Dark Academia, Light Academia, Librarian Chic, Heritage Style, Sloane Ranger, Tenniscore, Ouji Fashion | — |
| 52 | **Gum-Sole Terrace Trainers** | Tênis / Sneaker | Dinâmica | Moda Urbana & Streetwear; Esportiva & Atividades | Blokecore, Blokette, Scumbro, Streetwear, Indie Sleaze, Skater, Skate Punk, Militarycore | Puxada por: Punk |
| 53 | **Shearling Mini Boots** | Bota | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Elegante & Sofisticada; Esportiva & Atividades; Maximalista & Cores Vivas | Y2K, Gyaru, Soft Girl, Clean Girl, Pilates Princess, Athleisure, Normcore, Brat, McBling | — |
| 54 | **Slouch Loose Socks** | Meia / Meia-Calça / Polaina | Dinâmica | Moda Japonesa & Asiática; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Kogal, Gyaru, Harajuku Street, Y2K, Skater, Brat | Puxada por: Streetwear |
| 55 | **Wool-Blend Ski Socks** | Meia / Meia-Calça / Polaina | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Ski Bunny, Gorpcore, Granola, Cabincore, Climbercore, Fisherman Aesthetic, Militarycore | — |
| 56 | **Moon Boots / Snow Boots** | Bota | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Elegante & Sofisticada; Romântica, Delicada & Fofa | Ski Bunny, Gorpcore, Cabincore, Granola, Climbercore, Mob Wife, Soft Girl | — |
| 57 | **Sheer Seamless Tights** | Meia / Meia-Calça / Polaina | Dinâmica | Elegante & Sofisticada; Maximalista & Cores Vivas | Corporate Chic, Office Siren, Quiet Luxury, Old Money, Clean Girl, Business Casual, Monochrome, Dark Luxury | — |
| 58 | **Slip-Resistant Kitchen Clogs** | Tamanco / Sandália / Chinelo | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Moda Urbana & Streetwear | Chefcore, Workwear, Vintage Workwear, Normcore | — |
| 59 | **Two-Tone Saddle Oxfords** | Sapato Social / Loafer / Oxford | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Esportiva & Atividades; Moda Japonesa & Asiática | Rockabilly, Americana, Preppy, Pin-Up, Mod 60s, Vintage Workwear, Equestrian, Kogal | Puxada por: Workwear |
| 60 | **Approach Climbing Shoes** | Tênis / Sneaker | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia | Climbercore, Gorpcore, Granola | — |

### 💍 Joias & Acessórios (`accessories` — 32 peças)

| # | Peça | Classificação (Tipo) | Spec DB | Macro-Categorias | Sub-Estilos Oficiais (Match Exato) | Extras via Colisão / Notas |
|---:|---|---|---|---|---|---|
| 1 | **Beaded Charm Bracelet Stack** | Pulseira / Bracelete / Relógio | Dinâmica | Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Esportiva & Atividades; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Maximalista & Cores Vivas | Y2K, Coconut Girl, Beachcore, Surfcore, Boho Chic, Decora Kei, Scene, Harajuku Street, Candycore, Rainbowcore, Cluttercore, Kogal, Gyaru, Soft Girl, Fairy Kei, Larme Kei | Puxada por: Maximalism |
| 2 | **Chunky Stainless Chain & Pendant** | Colar / Gargantilha (Choker) | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Futurista & Tecnológica; Gótica, Punk & Alternativa | Hypebeast, Streetwear, Streetwear Japonês, Skater, Techwear, Acubi Style, Y3K, Chromecore, Cybercore, Street Goth, Indie Sleaze, K-Fashion Streetwear, Korean Minimalist, Cyberpunk, Rivethead | Puxada por: Y2K, Punk |
| 3 | **Pearl Strand Necklace** | Colar / Gargantilha (Choker) | Dinâmica | Elegante & Sofisticada; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Moda Japonesa & Asiática; Natural, Campestre & Boêmia; Maximalista & Cores Vivas | Old Money, Sloane Ranger, Coquette, Quiet Luxury, Light Academia, Preppy, Librarian Chic, Regencycore, Edwardian, Old Hollywood Glamour, Hime Gyaru, Coastal Grandmother, Dark Luxury, Princesscore, Balletcore | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |
| 4 | **Minimal Dial Wristwatch** | Pulseira / Bracelete / Relógio | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Esportiva & Atividades; Retrô, Vintage & Histórica | Quiet Luxury, Business Casual, Corporate Chic, Normcore, Clean Girl, Old Money, Korean Minimalist, Monochrome, Tenniscore, Militarycore, Office Siren, Preppy, 90s Minimalism, Pilates Princess | — |
| 5 | **Skinny Silk Necktie** | Gravata / Gravata Borboleta | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Moda Japonesa & Asiática; Moda Urbana & Streetwear; Gótica, Punk & Alternativa | Preppy, Corporate Chic, Business Casual, Dark Academia, Mod 60s, Rockabilly, Kogal, Ouji Fashion, Office Siren, Heritage Style, Indie Sleaze, Librarian Chic, Scene, Emo | Puxada por: Maximalism |
| 6 | **Velvet Choker with Pendant** | Colar / Gargantilha (Choker) | Dinâmica | Gótica, Punk & Alternativa; Romântica, Delicada & Fofa; Retrô, Vintage & Histórica; Moda Japonesa & Asiática; Moda Urbana & Streetwear | Romantic Goth, Gothic Lolita, Whimsigoth, Pastel Goth, Mall Goth, Grunge, Emo, Victorian-Inspired, Edwardian, Visual Kei, Cyber Goth, Jirai Kei, Deathrock, Street Goth | `Jirai Kei` em 2 cats |
| 7 | **Crystal Pendant Necklace** | Colar / Gargantilha (Choker) | Dinâmica | Natural, Campestre & Boêmia; Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Futurista & Tecnológica; Esportiva & Atividades | Boho Chic, 70s Hippie, Fairycore, Whimsigoth, Mori Kei, Goblincore, Forestcore, Solarpunk, Granola, Bloomcore, Cottagecore, Sea Witch, Pilates Princess | Puxada por: Punk |
| 8 | **Leather Belt with Statement Buckle** | Cinto | Dinâmica | Retrô, Vintage & Histórica; Natural, Campestre & Boêmia; Esportiva & Atividades; Elegante & Sofisticada; Moda Urbana & Streetwear | Westerncore, Coastal Cowgirl, Americana, Rockabilly, Workwear, Vintage Workwear, Equestrian, Heritage Style, Bikercore, Militarycore, Normcore, Mob Wife, Business Casual | — |
| 9 | **Studded & Chained Belt** | Cinto | Dinâmica | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Esportiva & Atividades | Punk, Grunge, Skate Punk, Street Goth, Mall Goth, Emo, Scene, Rivethead, Deathrock, Cyber Goth, Visual Kei, Bikercore, Y2K | Puxada por: Maximalism |
| 10 | **Layered Gold Chain Necklaces** | Colar / Gargantilha (Choker) | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Maximalista & Cores Vivas; Moda Japonesa & Asiática; Retrô, Vintage & Histórica; Esportiva & Atividades | Clean Girl, Quiet Luxury, Y2K, Brat, Mob Wife, Dark Luxury, Korean Minimalist, Streetwear, Hypebeast, 90s Minimalism, Pilates Princess, Gyaru | — |
| 11 | **Leather Wrist Cuff** | Pulseira / Bracelete / Relógio | Dinâmica | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Esportiva & Atividades; Futurista & Tecnológica | Punk, Skate Punk, Scene, Emo, Rivethead, Bikercore, Visual Kei, Deathrock, Mall Goth, Grunge, Post-Apocalyptic, Dieselpunk | Puxada por: Maximalism |
| 12 | **Long Plaid Wool Scarf** | Cachecol / Lenço de Pescoço / Polaina | Dinâmica | Elegante & Sofisticada; Natural, Campestre & Boêmia; Esportiva & Atividades; Moda Urbana & Streetwear | Heritage Style, Dark Academia, Preppy, Librarian Chic, Light Academia, Cabincore, Granola, Ski Bunny, Indie Sleaze, Normcore, Sloane Ranger, Blokecore | — |
| 13 | **Ribbon Bow Tie** | Gravata / Gravata Borboleta | Dinâmica | Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Elegante & Sofisticada; Retrô, Vintage & Histórica | Kogal, Ouji Fashion, Coquette, Blokette, Soft Girl, Librarian Chic, Preppy, Light Academia, Princesscore, Dollette, Shoujo Kei, Rococore | — |
| 14 | **Silk Neck Scarf** | Cachecol / Lenço de Pescoço / Polaina | Dinâmica | Retrô, Vintage & Histórica; Elegante & Sofisticada; Natural, Campestre & Boêmia; Esportiva & Atividades | Old Hollywood Glamour, Sloane Ranger, Office Siren, Corporate Chic, Mod 60s, Pin-Up, Rockabilly, Quiet Luxury, Coastal Grandmother, 90s Minimalism, Business Casual, Equestrian | — |
| 15 | **Stacked Statement Rings** | Anéis | Dinâmica | Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Gótica, Punk & Alternativa; Maximalista & Cores Vivas; Elegante & Sofisticada; Romântica, Delicada & Fofa | Y2K, Indie Sleaze, Boho Chic, Whimsigoth, Maximalism, Clean Girl, Dark Luxury, Mob Wife, Lovecore, Coquette, Goblincore, Cluttercore | — |
| 16 | **Pearl Drop Earrings** | Brinco / Ear Cuff | Dinâmica | Elegante & Sofisticada; Retrô, Vintage & Histórica; Romântica, Delicada & Fofa | Old Money, Quiet Luxury, Old Hollywood Glamour, Coquette, Corporate Chic, Business Casual, Sloane Ranger, Regencycore, Light Academia, Clean Girl, Rococore | — |
| 17 | **Spiked Studded Collar Choker** | Colar / Gargantilha (Choker) | Dinâmica | Gótica, Punk & Alternativa; Moda Urbana & Streetwear; Esportiva & Atividades | Punk, Rivethead, Cyber Goth, Deathrock, Scene, Emo, Mall Goth, Skate Punk, Bikercore, Street Goth, Visual Kei | Puxada por: Maximalism |
| 18 | **Statement Gold Hoop Earrings** | Brinco / Ear Cuff | Dinâmica | Elegante & Sofisticada; Moda Urbana & Streetwear; Moda Japonesa & Asiática; Maximalista & Cores Vivas; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Mob Wife, Y2K, Gyaru, Brat, Dark Luxury, Hypebeast, Streetwear, 90s Minimalism, Boho Chic, Pin-Up, Rockabilly | — |
| 19 | **Tactical Webbing Belt** | Cinto | Dinâmica | Moda Urbana & Streetwear; Esportiva & Atividades; Futurista & Tecnológica | Techwear, Gorpcore, Militarycore, Climbercore, Post-Apocalyptic, Cyberpunk, Streetwear, Hypebeast, Industrial Fashion, Cybercore, Biopunk | Puxada por: Punk |
| 20 | **Chunky Statement Earrings & Cuffs** | Brinco / Ear Cuff | Dinâmica | Maximalista & Cores Vivas; Elegante & Sofisticada; Natural, Campestre & Boêmia; Retrô, Vintage & Histórica | Maximalism, Dopamine Dressing, Cluttercore, Texture Mixing, Color Blocking, Barbiecore, Mob Wife, Dark Luxury, Boho Chic, 70s Hippie | — |
| 21 | **Heart Locket Necklace** | Colar / Gargantilha (Choker) | Dinâmica | Romântica, Delicada & Fofa; Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Lovecore, Coquette, Dollette, Princesscore, Larme Kei, Soft Girl, Jirai Kei, Shoujo Kei, Hime Gyaru, Victorian-Inspired | Puxada por: Gyaru · `Hime Gyaru` em 2 cats; `Jirai Kei` em 2 cats |
| 22 | **Phone Charm Strap** | Broche / Relógio de Bolso / Pingente / Fita | Dinâmica | Gótica, Punk & Alternativa; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Moda Urbana & Streetwear; Maximalista & Cores Vivas | Jirai Kei, Decora Kei, Harajuku Street, Scene, Y2K, Kogal, Gyaru, Cluttercore, Candycore, Larme Kei | Puxada por: Maximalism · `Jirai Kei` em 2 cats |
| 23 | **Wide Cinch Waist Belt** | Cinto | Dinâmica | Retrô, Vintage & Histórica; Futurista & Tecnológica; Natural, Campestre & Boêmia; Elegante & Sofisticada | Pin-Up, Rockabilly, Old Hollywood Glamour, 80s Glam, Edwardian, Victorian-Inspired, Rococore, Steampunk, Cottagecore, Mob Wife | Puxada por: Punk |
| 24 | **Antique Pocket Watch & Chain** | Broche / Relógio de Bolso / Pingente / Fita | Dinâmica | Futurista & Tecnológica; Retrô, Vintage & Histórica; Elegante & Sofisticada; Gótica, Punk & Alternativa | Steampunk, Dieselpunk, Victorian-Inspired, Edwardian, Dark Academia, Heritage Style, Whimsigoth, Americana, Atompunk | Puxada por: Punk |
| 25 | **Cameo Brooch** | Broche / Relógio de Bolso / Pingente / Fita | Dinâmica | Retrô, Vintage & Histórica; Gótica, Punk & Alternativa; Elegante & Sofisticada | Victorian-Inspired, Edwardian, Regencycore, Romantic Goth, Whimsigoth, Light Academia, Librarian Chic, Dark Academia, Rococore | — |
| 26 | **Fleece Neck Gaiter** | Cachecol / Lenço de Pescoço / Polaina | Dinâmica | Esportiva & Atividades; Moda Urbana & Streetwear; Natural, Campestre & Boêmia; Futurista & Tecnológica | Ski Bunny, Gorpcore, Climbercore, Techwear, Fisherman Aesthetic, Cabincore, Granola, Militarycore, Post-Apocalyptic | — |
| 27 | **Rhinestone Body Chain** | Corrente Corporal (Body Chain) | Dinâmica | Moda Urbana & Streetwear; Moda Japonesa & Asiática; Romântica, Delicada & Fofa; Maximalista & Cores Vivas; Futurista & Tecnológica | Y2K, McBling, Gyaru, Hime Gyaru, Brat, Barbiecore, Dopamine Dressing, Chromecore, Vaporwave | `Hime Gyaru` em 2 cats |
| 28 | **Shell & Puka Necklace** | Colar / Gargantilha (Choker) | Dinâmica | Esportiva & Atividades; Natural, Campestre & Boêmia | Surfcore, Coconut Girl, Beachcore, Mermaidcore, Sea Witch, Coastal Cowgirl, Boho Chic, Fisherman Aesthetic, Coastal Grandmother | — |
| 29 | **Tulle Fairy Wings** | Asas Decorativas | Dinâmica | Natural, Campestre & Boêmia; Romântica, Delicada & Fofa; Gótica, Punk & Alternativa | Fairycore, Angelcore, Fairy Grunge, Bloomcore, Yume Kawaii, Fairy Kei, Whimsigoth, Mori Kei Romântico | Puxada por: Grunge, Mori Kei |
| 30 | **Canvas Waist Apron** | Avental | Dinâmica | Esportiva & Atividades; Retrô, Vintage & Histórica; Natural, Campestre & Boêmia | Chefcore, Workwear, Vintage Workwear, Farmcore, Cottagecore, Granola, Goblincore | — |
| 31 | **Pearl Glasses Chain** | Corrente de Óculos | Dinâmica | Elegante & Sofisticada; Romântica, Delicada & Fofa; Natural, Campestre & Boêmia | Librarian Chic, Light Academia, Old Money, Coquette, Dark Academia, Coastal Grandmother, Sloane Ranger | — |
| 32 | **Hair Ribbon Streamers & Pearls** | Broche / Relógio de Bolso / Pingente / Fita | Dinâmica | Romântica, Delicada & Fofa; Moda Japonesa & Asiática; Retrô, Vintage & Histórica | Hime Gyaru, Larme Kei, Shoujo Kei, Rococore, Regencycore, Princesscore | Puxada por: Gyaru · `Hime Gyaru` em 2 cats |

---

## 6. Auditoria de Materiais, Ferragens e Pátina

### 6.1 Materiais & Texturas (`WARDROBE_DATABASE.materials` — 7 perfis)

| # | Material | Categoria Têxtil | Resposta à Luz | Estilos Compatíveis (`compatibleStyles`) | Macro-Categorias Oficiais Relacionadas |
|---:|---|---|---|---|---|
| 1 | **Linho Cru / Washed Linen** | Naturais & Rústicos | Ultra-fosco, absorve iluminação direta sem reflexos | `Cottagecore`, `Natural, Campestre & Boêmia`, `Desert Punk`, `Quiet Luxury` | Natural, Campestre & Boêmia; Elegante & Sofisticada *(aliases: `Desert Punk`)* |
| 2 | **Lã Batida & Tweed Donegal** | Naturais & Rústicos | Fosco profundo com pequenos pontilhados de cor contrastantes na trama | `Dark Academia`, `Heritage Style`, `Elegante & Sofisticada`, `Vintage` | Elegante & Sofisticada *(aliases: `Vintage`)* |
| 3 | **Verniz Preto Líquido (Patent Leather)** | Couros & Peles | Espelhado reflexivo total tipo vidro, reflete fontes de luz pontuais com bordas duras | `Cyber Goth`, `Punk`, `Fetish Fashion`, `Mod 60s`, `Y2K` | Gótica, Punk & Alternativa; Retrô, Vintage & Histórica; Moda Urbana & Streetwear *(aliases: `Fetish Fashion`)* |
| 4 | **Nylon Ripstop 3L com Membrana Impermeável** | Técnicos & Sintéticos | Acabamento semibrilhante técnico com vincos limpos e geométricos | `Techwear`, `Gorpcore`, `Futurista & Tecnológica`, `Cyberpunk` | Moda Urbana & Streetwear; Futurista & Tecnológica |
| 5 | **Veludo Cotelê (Wide-Wale Corduroy)** | Naturais & Rústicos | Brilho acetinado sutil ao longo das canaletas quando exposto à luz angular | `70s Hippie`, `Skater`, `Indie Sleaze`, `Workwear Retrô` | Retrô, Vintage & Histórica; Moda Urbana & Streetwear *(aliases: `Workwear Retrô`)* |
| 6 | **Lã Fria Tropical (Super 120s)** | Alfaiataria Nobre | Brilho sedoso e discreto de alta elegância sob luz suave | `Corporate Chic`, `Old Money`, `Office Siren`, `Elegante & Sofisticada` | Elegante & Sofisticada |
| 7 | **Cetim Charmeuse de Seda** | Fluidos & Acetinados | Realces especulares intensos e contínuos de luz, contraste alto de luz e sombra | `90s Minimalism`, `Coquette`, `Romântica, Delicada & Fofa`, `Old Hollywood` | Retrô, Vintage & Histórica; Romântica, Delicada & Fofa *(aliases: `Old Hollywood`)* |

### 6.2 Perfis de Ferragens & Hardware (`WARDROBE_DATABASE.hardwareProfiles` — 4 perfis)

| # | Perfil de Ferragem | Acabamento | Estilos Compatíveis (`compatibleStyles`) | Macro-Categorias Oficiais Relacionadas |
|---:|---|---|---|---|
| 1 | **Punk, Biker & Industrial Pesado** | Prata polida cromada com áreas oxidadas ou metal níquel escovado | `Punk`, `Gótica, Punk & Alternativa`, `Bikercore`, `Grunge`, `Mall Goth` | Gótica, Punk & Alternativa; Esportiva & Atividades |
| 2 | **Tático & Futurista (Fidlock / Quick-Release)** | Preto fosco anodizado antirreflexo | `Techwear`, `Cyberpunk`, `Gorpcore`, `Futurista & Tecnológica`, `Industrial Fashion` | Moda Urbana & Streetwear; Futurista & Tecnológica |
| 3 | **Rebites, Tachas & Spikes Rebitados** | Metal níquel polido e latão envelhecido | `Punk`, `Gothic`, `Mall Goth`, `Bikercore` | Gótica, Punk & Alternativa; Esportiva & Atividades *(aliases: `Gothic`)* |
| 4 | **Alfaiataria Nobre, Vintage & Discreta** | Latão escovado discreto, madrepérola ou revestimento do próprio tecido | `Old Money`, `Dark Academia`, `Elegante & Sofisticada`, `Quiet Luxury`, `Preppy` | Elegante & Sofisticada |

### 6.3 Estados de Conservação / Pátina (`WARDROBE_DATABASE.conditions` — 4 níveis)

| ID | Rótulo | Descrição | Uso Automático em `applySubstyle` |
|---|---|---|---|
| `factory_new` | **Impecável / Recém-Confeccionado** | Tecidos engomados e limpos sem vincos residuais, costuras retas sem fios soltos, ferragens sem arranhões e couros perfeitamente uniformes. | Ativado para `Old Money`, `Clean Girl`, `Quiet Luxury`, `Office Siren` |
| `broken_in` | **Amaciado pelo Uso (Broken-In)** | Couro maleável que se adaptou às articulações do corpo, denim confortável com vincos suaves atrás do joelho e tecido amaciado pelas lavagens caseiras. | Padrão geral para a maioria dos sub-estilos |
| `vintage_patina` | **Pátina Vintage / Estonado** | Cores clareadas nas áreas de maior atrito e costuras, couro com nuances douradas/escuras naturais e metais com oxidação suave que revela a idade da peça. | Ativado para tags contendo `vintage`, `retro`, `dark academia`, `steampunk` |
| `battle_distressed` | **Desgaste Severo / Reparado (Battle Distressed)** | Barras desfiadas, remendos manuais com pesponto grosso contrastante (sashiko ou zigue-zague), furos com trama exposta, rebites arranhados e marcas de poeira ou atrito. | Ativado para tags contendo `punk`, `grunge`, `post-apocalyptic`, `workwear` (e `scumbro` no `app.js` legado) |
