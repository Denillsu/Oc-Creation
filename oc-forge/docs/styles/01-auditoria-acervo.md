# Auditoria de Moda do Acervo — Categoria 01 (Moda Urbana & Streetwear)

Auditoria técnica realizada sobre as **483 peças** (10 camadas), **7 materiais** e **4 perfis de hardware** de `src/data/wardrobe.ts`, cruzada com a lógica de montagem de `applySubstyle()` em `src/components/Wardrobe.tsx` e os dossiês de [01-moda-urbana-streetwear.md](./01-moda-urbana-streetwear.md).

---

## 1. Diagnóstico Geral do Motor & Dados

### A. Bugs estruturais em `src/components/Wardrobe.tsx` (`applySubstyle`)
1. **Colisão por substring (`sLow.includes(baseKeyword) || baseKeyword.includes(sLow)`)**:
   - Ao sortear **`Streetwear`**, o filtro captura também peças de **`Streetwear Japonês`** e **`K-Fashion Streetwear`**.
2. **Fallback genérico incompleto para 6 subestilos da Categoria 01**:
   - Se um subestilo fica sem peças em alguma camada, o fallback só procura pelas palavras `streetwear, skater, y2k, techwear, gorpcore, normcore, street goth, indie sleaze, hypebeast`.
   - Subestilos como **`Blokecore`**, **`Blokette`**, **`McBling`**, **`Scumbro`**, **`Skate Punk`** e **`Streetwear Japonês`** ficam sem rede de segurança específica e caem em peças aleatórias ou vazias.
3. **Preenchimento compulsório de camadas opcionais**:
   - Sempre que existe ao menos 1 item elegível em `eyewear` ou `gloves`, o sorteio **obriga** o personagem a usar óculos ou luvas (ex.: `Skate Punk` sempre ganha luva com tachas; `Street Goth` sempre ganha máscara cirúrgica pastel porque é o único item em `eyewear`!).
4. **Cobertura insuficiente em Materiais e Hardware**:
   - Dos 15 subestilos de Categoria 01, **10 não têm nenhum material compatível** (`Streetwear`, `Blokecore`, `McBling`, `Hypebeast`, `Street Goth`, `Normcore`, `Blokette`, `Scumbro`, `Skate Punk`, `Streetwear Japonês`) e **13 não têm nenhum perfil de hardware compatível** (apenas `Gorpcore` e `Techwear` dão match). Isso faz o sistema sortear **Linho Cru** ou **Alfaiataria Nobre** para looks de rua/punk.
5. **Fichas técnicas (`cut` e `details`) vazias em 50,9% do acervo**:
   - 246 de 483 peças dependem do fallback genérico `getEnrichedPieceSpecs()`.

---

## 2. Auditoria Subestilo por Subestilo

### 1. Streetwear *(40 peças com match exato)*
- **Cobertura:** Boa em `outerwear` (6), `bottoms` (7), `footwear` (5), `bags` (5), `accessories` (4).
- **Mal categorizadas:**
  - `Insulated Ski Salopettes` (macacão de esqui) aparece em `bottoms`.
  - `Baby Tee Canelada Y2K` aparece em `baseLayer` (faz mais sentido em looks Y2K/femininos, embora aceitável como variação).
- **Faltam peças críticas:**
  - **Tênis de Basquete Retrô Cano Alto/Médio** (estilo Jordan 1 / Dunk / Air Force 1) — existe apenas skate chunky, vulcanizado, Samba e bota Timberland.
  - **Camiseta Boxy Lisa Pesada** (não apenas de banda/slogan) e **Calça Chino / Track Pant Streetwear**.

### 2. Y2K *(68 peças com match exato)*
- **Cobertura:** Excelente em quase todas as camadas (`outerwear`: 13, `baseLayer`: 10, `bottoms`: 14, `eyewear`: 6, `accessories`: 7).
- **Mal categorizadas / Sobrepostas:**
  - Algumas peças claramente **McBling** (2003–2008) estão misturadas em Y2K (`Faux Fur Chubby Coat`, `Jaqueta Matelassada Cetim Y2K Boudoir`, `Rhinestone Tube Top`, `Velour Low-Rise Track Pants`, `Shearling Mini Boots`). Não é um erro grave pelo uso popular do termo, mas dilui a diferença entre Y2K tech e McBling.
- **Faltam peças críticas:**
  - **Tênis Tech Runner Prata/Metálico** (estilo Nike Shox / Ozweego prata) para a vertente futurista 2000.

### 3. Gorpcore *(41 peças com match exato)*
- **Cobertura:** **A mais bem estruturada da categoria** — cobre todas as 10 camadas + material (`Nylon Ripstop 3L`) + hardware (`Tático & Futurista`).
- **Mal categorizadas:**
  - `Bomber MA-1 Militar Clássico` e `Parka Military Fishtail` são mais *Militarycore/Mod* do que trilha técnica, embora aceitáveis como variação urbana.
- **Faltam peças críticas:** Nenhuma grave; opcionalmente uma **Bota de Trekking Leve** (além do Salomon e da Moon Boot).

### 4. Techwear *(36 peças com match exato)*
- **Cobertura:** Muito forte em todas as camadas + material + hardware.
- **Mal categorizadas:**
  - **`Pastel Surgical Face Mask`** em `eyewear` — cor pastel quebra a paleta Stealth/Urban Ninja.
  - **`Insulated Ski Salopettes`** em `bottoms` (mais *Ski Bunny / Gorpcore*).
  - **`Technical Lab Coat`** em `midlayer` (mais *Biopunk / Cybercore* do que Techwear ergonômico).
  - **`Chunky Stainless Chain & Pendant`** em `accessories` (corrente grossa destoa da discrição funcional tática).
- **Faltam peças críticas:**
  - **Tênis / Bota Tática High-Top Preta com Zíper** (estilo ACRONYM x Nike / Lupinek) — hoje só há Salomon e Tabi Boots.

### 5. Indie Sleaze *(31 peças com match exato)*
- **Cobertura:** Boa em `midlayer` (5), `baseLayer` (5) e `accessories` (4), mas **`outerwear` está VAZIO (0 peças)**!
- **Mal categorizadas:**
  - `Denim Dungarees` (jardineira) e `Super Wide-Leg Jeans` em `bottoms` fogem da silhueta justa/skinny noturna do Indie Sleaze.
- **Faltam peças críticas:**
  - **Tags em Outerwear que já existem no acervo:** `Jaqueta Biker Perfecto Clássica`, `Faux Fur Chubby Coat` e `Jaqueta Jeans Oversized` deveriam ter `Indie Sleaze`!
  - **Peças novas ausentes no acervo:** **Disco Pants / Legging Brilhante (American Apparel)**, **Calça Skinny Preta Rasgada**, **Shorts Jeans Curto Desfiado** (só existem *Baggy Jorts* longos!) e **Bota Ankle Boot / Lita / Chelsea gasta** em `footwear`.

### 6. Blokecore *(12 peças com match exato)*
- **Cobertura:** Fraca e desequilibrada (`bottoms`: 1, `outerwear`: 1, `headwear`: 1).
- **Mal categorizadas (Erros graves):**
  - **`Shorts Esportivo Retro Running (Split Shorts)`** é a **única** peça em `bottoms`! Isso faz todo look sorteado parecer que o personagem vai correr maratona ou jogar bola — justamente o erro que transforma Blokecore em "fantasia de atleta".
  - **`Pom-Pom Knit Beanie`** (gorro com pompom) como único headwear e **`Quilted Gilet Vest`** como único outerwear não representam o visual de arquibancada/pub inglês.
- **Faltam peças críticas (muitas já existem no acervo, só falta a tag!):**
  - **Tags em peças existentes:** `Calça Jeans Reta Normcore` e `Low-Rise Bootcut Jeans` em `bottoms`; `Jaqueta Track Jacket Retro Sportswear` (está só em `midlayer`, poderia contar como capa), `Harrington Clássica Mod` e `Parka Military Fishtail` em `outerwear`; `Boné Dad Cap Desestruturado` e `Gorro Beanie de Malha Canelada` em `headwear`.

### 7. Skater *(30 peças com match exato)*
- **Cobertura:** Boa em `headwear` (5), `bottoms` (8) e `footwear` (5).
- **Mal categorizadas:**
  - `Rhinestone Trucker Cap` (strass McBling) em `headwear` e `Rubber Flip-Flops` / `Slouch Loose Socks` em `footwear` fogem do padrão skate clássico.
  - Faltam tags `Skater` em `Camisa de Flanela Xadrez` (`midlayer`) e `Jaqueta Jeans Oversized` / `Chore Jacket` (`outerwear`).
- **Faltam peças críticas:**
  - **Cinto de Cadarço / Chaveiro com Mosquetão** (acessório icônico do skate).

### 8. McBling *(19 peças com match exato)*
- **Cobertura:** **`outerwear` está VAZIO (0 peças)**; apenas 1 item em `headwear`, `bags`, `midlayer` e `accessories`.
- **Mal categorizadas:**
  - `Metallic Platform Boots` em `footwear` puxa mais para Cyber/Chromecore do que McBling.
- **Faltam peças críticas (várias já existem, falta tag!):**
  - **Tags em peças existentes:** `Faux Fur Chubby Coat` e `Jaqueta Jeans Cropped Y2K` em `outerwear`; `Mini Heart-Shaped Bag` e `Quilted Chain-Strap Bag` em `bags`; `Statement Gold Hoop Earrings` e `Layered Gold Chain Necklaces` em `accessories` (já têm, ou falta `Quilted Chain-Strap Bag`).
  - **Peça nova ausente:** **Micro-Minissaia Jeans / Saia Jeans Cintura Baixa** e **Óculos Bug-Eye Gigante** (hoje tem `Oversized Square Sunglasses` sem tag `McBling`).

### 9. Hypebeast *(22 peças com match exato)*
- **Cobertura:** Boa em `outerwear` (3) e `accessories` (4), fraca em `bottoms` (2) e `footwear` (2).
- **Mal categorizadas:**
  - `Low-Rise Bootcut Jeans` em `bottoms` e `Velour Zip Tracksuit Top` em `midlayer` não são peças típicas do Hypebeast (melhor `Calça Cargo` e `Jeans Reto/Slim Rasgado`).
- **Faltam peças críticas:**
  - **Tags em peças existentes:** `Calça Cargo Balão` e `Calça de Carpinteiro Carpenter Pants` em `bottoms`; `Sling Bag Transversal` / `Pochete Tática` em `bags`.
  - **Peças novas ausentes:** **Sneaker High-Top / Basquete Collab** (Jordan 1 / Dunk / Yeezy 350/700).

### 10. Street Goth *(18 peças com match exato)*
- **Cobertura:** Crítica — **`baseLayer` VAZIO (0)**, **`bags` VAZIO (0)** e **`footwearAndHosiery` VAZIO (0)**!
- **Mal categorizadas (Erros graves):**
  - **`Pastel Surgical Face Mask`** em `eyewear` (totalmente fora da paleta monocromática escura).
  - **`Faux Leather Mini Skirt`** como única peça de `bottoms` (não há nenhuma calça para looks masculinos/andrógino-dark!).
- **Faltam peças críticas:**
  - **Tags em peças existentes:** `Blusa de Gola Alta Ajustada (Turtleneck)` e `Camiseta de Banda Oversized` em `baseLayer`; `Calça Encerada Cyberpunk` em `bottoms`; `Coturno Militar` e `Botas de Plataforma Góticas` em `footwearAndHosiery`!
  - **Peças novas ausentes:** **Camiseta Longline Preta (barra longa/curva)**, **Calça Drop-Crotch (Pods/Sweatpants escuras)** e **High-Top Escultural estilo Rick Owens (Geobasket/Ramones)**.

### 11. Normcore *(50 peças com match exato)*
- **Cobertura:** Excelente quantidade em todas as camadas.
- **Mal categorizadas:**
  - **`Slip-Resistant Kitchen Clogs`** (tamanco de cozinha Chefcore!), **`Shearling Mini Boots`** (UGG) e **`Rubber Flip-Flops`** em `footwear`; **`Greek Fisherman Cap`** em `headwear`; **`Printed Camp Collar Shirt`** (camisa havaiana estampada) em `midlayer` — diluem o minimalismo anônimo do Normcore.
- **Faltam peças críticas:** Bem coberto; apenas limpar os excessos acima e adicionar `Normcore` no material `Lã Batida` / `Algodão básico`.

### 12. Blokette *(10 peças com match exato)*
- **Cobertura:** Muito rasa (`outerwear`: 0, `eyewear`: 0, `midlayer`: 1, `baseLayer`: 1, `bottoms`: 1).
- **Mal categorizadas:**
  - `Sailor Seifuku Camisole` (uniforme escolar japonês) como única `baseLayer` e `Swing Circle Skirt` (saia godê anos 50!) como única `bottoms` distorcem a estética.
- **Faltam peças críticas (quase todas já existem no acervo sem a tag!):**
  - **Tags em peças existentes:** `Camisa de Futebol Retrô Blokecore` e `Jaqueta Track Jacket Retro Sportswear` em `midlayer`; `Minissaia Plissada Colegial` e `Skort Plissada Tenniscore` em `bottoms`; `Sapatilhas de Balé Delicadas`, `Sapato Mary Jane Delicado` e `Meias com Borda de Renda` em `footwearAndHosiery`; `Pearl Strand Necklace` em `accessories`!

### 13. Scumbro *(17 peças com match exato)*
- **Cobertura:** Razoável em `bottoms` (5) e `outerwear` (3), fraca em `accessories` (0) e `midlayer` (1).
- **Mal categorizadas (Erros graves):**
  - **`Canvas Knife Roll Bag`** (estojo de facas de chef!) em `bags`.
  - **`Checkered Chef Pants`** (calça xadrez de cozinheiro!) em `bottoms`.
  - **`Folded Bandana Head Wrap`** em `headwear` (mais Rockabilly/Chefcore/Skate Punk do que Scumbro).
- **Faltam peças críticas:**
  - **Tags em peças existentes:** `Moletom Canguru Boxy`, `Boné Dad Cap Desestruturado`, `Gorro Beanie`, `Chunky Stainless Chain`, `Shorts Esportivo Retro Running` (estilo basquete).
  - **Peças novas ausentes:** **Camiseta Tie-Dye Oversized** e **Chinelo Slide Esportivo com Meia** (hoje só há chinelo de dedo de praia).

### 14. Skate Punk *(14 peças com match exato)*
- **Cobertura:** **`bags` VAZIO (0)**, `outerwear`: 1, `bottoms`: 1.
- **Mal categorizadas:**
  - `Gum-Sole Terrace Trainers` (Adidas Samba) em `footwear` foge do visual skate punk de lona/cano alto.
  - `Baby Tee Grunge` em `baseLayer` é mais feminina/90s do que o padrão cut-off unissex.
- **Faltam peças críticas:**
  - **Tags em peças existentes:** `Boné Snapback` / `Boné Dad Cap`, `Coturno Militar` ou `Tênis Chunky Skate`, `Jaqueta Jeans Distressed Punk`, `Jaqueta Jeans Customizada com Patches`, `Calça de Carpinteiro Carpenter Pants`, `Baggy Jorts`.
  - **Peça nova ausente:** **Colete Jeans Sem Mangas com Patches** e **Camiseta Regata Cut-Off com Caveira/Banda**.

### 15. Streetwear Japonês *(9 peças com match exato)*
- **Cobertura:** **Criticamente sub-tagueado** (apenas 1 item em quase todas as camadas, e `0` em `eyewear` e `gloves`).
- **Mal categorizadas:**
  - **`Haori Open-Front Kimono Jacket`** é a única peça de `midlayer` — reforçando exatamente o estereótipo de "streetwear japonês = quimono" criticado na pesquisa, enquanto peças reais de Ura-Hara/City Boy estão sem a tag!
- **Faltam peças críticas (quase todas já existem no acervo, falta adicionar a tag `Streetwear Japonês`!):**
  - **Tags em peças existentes:** `Chore Jacket Japanese Workwear (Sashiko)`, `Field Jacket Militar M-65 Clássica`, `Harrington Boxy Minimalista`, `Parka Military Fishtail`, `Oversized Linen Button-Up Shirt`, `Moletom Canguru Boxy`, `Calça Cargo Balão`, `Calça de Carpinteiro Carpenter Pants`, `Chunky Dad Sneakers`, `Tênis Retrô de Skate Vulcanizado`, `Bolsa Crossbody / Messenger Bag`, `Gorro Beanie`.

---

## 3. Plano de Ação Recomendado para o Acervo

1. **Corrigir a lógica de `applySubstyle()` em `Wardrobe.tsx`**:
   - Comparar o prefixo exato (`s.split('(')[0].trim().toLowerCase() === baseKeyword`) em vez de `.includes()`, evitando que `Streetwear` puxe `Streetwear Japonês`.
   - Tornar camadas opcionais (`eyewear`, `gloves`, `headwear`) probabilísticas por subestilo em vez de obrigatórias.
   - Completar o fallback de `materials` e `hardwareProfiles` para todos os subestilos.
2. **Limpar tags incorretas em `wardrobe.ts`** (ex.: remover `Street Goth` e `Techwear` de `Pastel Surgical Face Mask`, remover `Scumbro` de `Knife Roll Bag` e `Checkered Chef Pants`, remover `Streetwear` de `Insulated Ski Salopettes`, remover `Blokecore` de `Split Shorts` ou adicionar jeans/track pants).
3. **Espalhar tags corretas nas peças já existentes** (especialmente `Streetwear Japonês`, `Blokette`, `Blokecore`, `Indie Sleaze`, `Street Goth`, `McBling` e `Skate Punk`).
4. **Adicionar ~6–8 peças novas de alta prioridade** (Tênis High-Top Basquete/Avant-Garde, Disco Pants, Camiseta Longline Preta, Drop-Crotch Pants, Camiseta Tie-Dye, Chinelo Slide + Meia, Colete Jeans c/ Patches, Calça Track Pant esportiva).
