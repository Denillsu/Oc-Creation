# Auditoria de Moda — Categoria 02: Elegante & Sofisticada

> Data: 2026-12-05 · Escopo: peças do `wardrobe.ts` ligadas aos 13 sub-estilos da categoria · Detalhes completos em `BUGS_E_TAGS_ERRADAS.md` e `PECAS_CRITICAS_FALTANTES.md` · Fichas de referência: `02-elegante-sofisticada/*.md` (13 arquivos).

---

## 1. Resumo executivo

| Métrica | Valor |
|---|---|
| Sub-estilos auditados | 13/13 |
| Peças no acervo com tags da categoria | 504 ocorrências (peças repetidas entre estilos) |
| Bugs registrados | **47** |
| Peças críticas faltantes | **18** (15 abertas, 3 parciais) |
| Secundárias | 16 |
| Estilos bem cobertos | 6 (Office Siren, Dark Academia, Preppy, Corporate Chic, Light Academia, Heritage Style) |
| Estilos problemáticos | **3** (Librarian Chic, Mob Wife, Sloane Ranger) |

**Conclusão:** ao contrário da categoria 01 (onde o problema era **excesso** de tags), aqui o problema é **duplo**: (a) excesso persistente em peças neutras de alfaiataria, e (b) **falta de peças-símbolo** nos estilos mais específicos. Três estilos são "subconjuntos" de outros e precisam de identidade própria no banco.

---

## 2. Cobertura por estilo

| Estilo | Peças | Camadas mais fracas | Veredito |
|---|---|---|---|
| Office Siren | 31 | eyewear (1), bags (2) | ✅ Coerente |
| Old Money | 60 | base_layer (2), eyewear (2) | ✅ Excelente |
| Dark Academia | 43 | eyewear (1), gloves (1) | ✅ Coerente |
| Quiet Luxury | 56 | bags (2), gloves (1) | ⚠️ Coerente, com infiltrações |
| Preppy | 50 | eyewear (1), bags (2) | ✅ Coerente |
| Corporate Chic | 36 | base_layer (3), accessories (4) | ⚠️ Duplicado de Office Siren |
| Light Academia | 39 | base_layer (2), bags (2) | ✅ Coerente |
| Mob Wife | 21 | **bottoms (1), midlayer (1)** | 🔴 Muito fragmentado |
| Clean Girl | 45 | eyewear (2), bags (3) | ⚠️ Contradições internas |
| Librarian Chic | 18 | **zero outerwear, zero base_layer** | 🔴 Vazio |
| Business Casual | 33 | bottoms (4), base_layer (3) | ⚠️ Falta calçado essencial |
| Heritage Style | 44 | bottoms (3), bags (2) | ✅ Excelente |
| Sloane Ranger | 28 | **bottoms (2), bags (1)** | 🔴 Sem vestidos |

---

## 3. Achados estruturais

### 3.1 Corporate Chic ≈ Office Siren (duplicidade)
Ambos compartilham praticamente o mesmo conjunto: `Calça de Alfaiataria com Pregas Duplas`, `Saia Lápis Office Siren`, `Blazer de Alfaiataria Estruturado`, `Camisa Social`, `Loafer`, `Scarpin`. Não há peça que diferencie "alfaiataria moderna" de "corporativo sensual". **Ação:** criar 2–3 peças exclusivas para cada um (ex.: power blazer de ombros marcados para Office Siren; pantsuit coordenado para Corporate Chic).

### 3.2 Librarian Chic é um subconjunto sem identidade
18 peças, nenhuma em `outerwear` ou `base_layer`. O que existe (Peter Pan Collar Blouse, Knit Sweater Vest, óculos tartaruga, saia houndstooth) é idêntico ao Dark Academia leve. **Ação:** adicionar cardigã oversized, vestido midi e Oxford flats — e remover `Ribbon Bow Tie` (é Coquette).

### 3.3 Hiper-categorização persiste
Peças com 12–15 tags continuam dominando a categoria: `Pearl Strand Necklace` (15), `Minimal Dial Wristwatch` (14), `Skinny Silk Necktie` (14), `Oversized Linen Button-Up Shirt` (14), `Puff-Sleeve Ribbon Blouse` (14), `Peter Pan Collar Blouse` (13), `Long Plaid Wool Scarf` (12), `Silk Neck Scarf` (12), `Cropped Pearl-Button Cardigan` (10). O mesmo diagnóstico da categoria 01: falta tag primária/secundária.

### 3.4 Conflitos internos
- **Clean Girl + Mob Wife** (`Layered Gold Chain`, `Stacked Statement Rings`) — minimalismo vs. maximalismo.
- **Clean Girl + Y2K** — 10 peças, incluindo bolsa baguete, boné e bota shearling.
- **Quiet Luxury + Hypebeast/Streetwear** — correntes e óculos Y2K.
- ⚪ **Legítimos:** Old Money + Gyaru (pérolas), Gothic + Coquette (Lolita).

---

## 4. Análise por estilo (destaques)

**Office Siren** — Muito fiel: gola alta ajustada, decote quadrado, calça de pregas duplas, saia lápis, scarpin, óculos retangulares, gravata fina. Único erro: `Sapato Kitten Heel Luís XV Rococó` pertence a Rococó/Princesscore.

**Old Money** — O melhor da categoria (60 peças): pérolas, tweed, trench, loafer horsebit, luvas de couro, boater hat. Erro: `Vestido de Baile Dramático` contradiz a discrição do estilo.

**Dark Academia** — Tweed, Oxford button-down, satchel, relógio de bolso, meia argyle, duffle coat. Erro: `Chore Jacket` é workwear contemporâneo.

**Quiet Luxury** — Boa seleção de neutros e alfaiataria, mas `Shell Técnica`, `Puffer Escandinava`, `Cocoon Coat Avant-Garde`, `Tabi` e `Jorts` infiltraram-se. Falta o cashmere liso sem logo.

**Preppy** — Polo, tricô cable-knit, saia plissada, saddle shoes, meias argyle, varsity. Erro: `Thermal Quarter-Zip Fleece` (Gorpcore).

**Corporate Chic** — Ver 3.1.

**Light Academia** — Contraparte clara coerente (linho, tons suaves, cesta de palha), mas `Espadrille`, `Clogs` e `Blusa Puff-Sleeve` puxam para Boho/Coquette.

**Mob Wife** — 21 peças só: casaco curto de pele, bolsa acolchoada, brincos statement, óculos oversized. **Falta o casaco de pele longo e o vestido de couro** — sem eles, o estilo não se monta.

**Clean Girl** — Boa base (tanks, Baby tee minimalista, body, white court sneakers), mas joias maximalistas e bolsa Y2K degradam a proposta. **Faltam argolinha pequena e camiseta branca clássica.**

**Librarian Chic** — Ver 3.2.

**Business Casual** — Chino, blazer soft, polo, tênis branco. **Nenhum loafer tagueado** — peça obrigatória do dress code.

**Heritage Style** — Excelente: Waxed Barn Jacket, tweed, brogues, Wellington, flat cap, argyle. Erros: `Corset`, `Varsity` (americano) e `Harrington Mod`.

**Sloane Ranger** — Pérolas, head scarf, pillbox hat, boater, Breton stripe, Wellingtons — mas **zero vestidos** e só 2 peças de baixo. Falta o floral midi Laura Ashley.

---

## 5. Matriz de ações (priorizada)

| # | Ação | Prioridade |
|---|---|---|
| 1 | Adicionar cardigã oversized + vestido midi + Oxford flats + casaco a Librarian Chic | 🔴 |
| 2 | Adicionar casaco de pele longo + vestido de couro a Mob Wife | 🔴 |
| 3 | Adicionar argolinha pequena + white tee a Clean Girl | 🔴 |
| 4 | Adicionar loafer chato a Business Casual | 🔴 |
| 5 | Adicionar vestido floral midi a Sloane Ranger | 🔴 |
| 6 | Diferenciar Corporate Chic de Office Siren com peças exclusivas | 🟠 |
| 7 | Remover tags indevidas de Clean Girl (7) e Quiet Luxury (8) | 🟠 |
| 8 | Reduzir tags das 9 peças com 12–15 estilos | 🟠 |
| 9 | Adicionar cashmere liso a Quiet Luxury e Old Money | 🟡 |
| 10 | Separar `Chore Jacket`, `Fleece`, `Moon Boots`, `Corset`, `Varsity` das categorias erradas | 🟡 |

---

## 6. Veredito

> A categoria 02 tem **mais peças e mais coerência visual** que a 01, mas sofre de um problema diferente: os estilos "de nicho" (Librarian, Mob Wife, Sloane Ranger) foram preenchidos com peças emprestadas dos estilos vizinhos em vez de ganhar peças próprias. O trabalho aqui é **dar identidade própria aos extremos e podar as tags dos intermediários**.
>
> Próximo passo: categoria 03 (Romântica, Delicada & Fofa) — 16 sub-estilos, incluindo os clusters Lolita e Kei que devem revelar conflitos parecidos com os de Y2K.
