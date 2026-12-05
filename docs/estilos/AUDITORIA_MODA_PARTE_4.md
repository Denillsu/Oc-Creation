# Auditoria de Moda — Categoria 04: Gótica, Punk & Alternativa

> Data: 2026-12-05 · Escopo: peças do `wardrobe.ts` ligadas aos 14 sub-estilos da categoria · Detalhes em `BUGS_E_TAGS_ERRADAS.md` (seção F) e `PECAS_CRITICAS_FALTANTES.md` (seção F4).

---

## 1. Resumo executivo

| Métrica | Valor |
|---|---|
| Sub-estilos auditados | 14/14 |
| Bugs registrados | **49** |
| Peças críticas faltantes | **10** (5 abertas, 5 parciais) |
| Secundárias | 8 |
| Maior problema | **Punk: 110 peças (22% do acervo)** |

**Conclusão:** é a categoria do **excesso absoluto**. Enquanto a 03 sofria de peças faltando, aqui um único estilo (Punk) domina 22% de todo o guarda-roupa e absorveu peças que não têm nada a ver com o estilo — balaclava tática, óculos de realidade aumentada, chapéu de palha, luvas de laboratório. Ao mesmo tempo, Pastel Goth e Fairy Grunge têm 10 peças cada e não fecham um look. O contraste é o mais extremo do projeto.

---

## 2. Cobertura por estilo

| Estilo | Peças | Situação |
|---|---|---|
| **Punk** | **110** | 🔴 Hiper-categorizado — 22% do acervo |
| Romantic Goth | 33 | ✅ Coerente (com 3 peças punk infiltradas) |
| Grunge | 29 | ✅ Coerente (com elementos Fairy Grunge) |
| Visual Kei | 25 | ⚠️ Temático, mas sem alfaiataria teatral |
| Whimsigoth | 24 | ✅ Místico/veludo presente |
| Cyber Goth | 23 | ⚠️ Falta neon próprio |
| Mall Goth | 23 | ✅ Coerente |
| Scene | 22 | ✅ Coerente |
| Deathrock | 19 | ⚠️ Sem estampa de morcego |
| Rivethead | 19 | ⚠️ Sem coturno tagueado |
| Emo | 17 | ⚠️ Sem jeans skinny |
| Jirai Kei | 17 | ⚠️ Só 1 peça de baixo |
| **Pastel Goth** | **10** | 🔴 1 peça por camada |
| **Fairy Grunge** | **10** | 🔴 1 peça por camada, todas emprestadas |

---

## 3. Achado central: o "Punk-coringa"

Punk é a tag mais usada do banco — 110 peças, com distribuição de 3 a 15 tags por peça. Exemplos de peças classificadas como Punk:

- `Balaclava Técnica Tática` (Techwear)
- `Óculos Inteligentes / AR Smart Glasses` (Futurista)
- `Space Age Bubble Helmet Hat` (Space Age)
- `Nitrile Laboratory Gloves` (Lab/Techwear)
- `Goggles de Proteção Industrial` (Rivethead/Techwear)
- `Wide-Brim Straw Sun Hat` (Natural/Old Money)
- `Crochet Bucket Hat` (Cottagecore/Boho)
- `Faux Fur Trapper Hat` (Mob Wife/Inverno)

**Diagnóstico:** Punk virou sinônimo de "alternativo", "escuro" ou "industrial". Como o gerador de looks sortea por estilo, um look Punk pode sair com óculos AR e luvas de laboratório — o que destrói a identidade do estilo.

**Correção:** manter como Punk **primário** apenas as ~25–30 peças-símbolo (jaqueta Perfecto, camisa desconstruída, calça rasgada, tartan com alfinetes, creepers, coturno, bandana, choker, spikes). O restante vira **secundária** ou é removido.

---

## 4. Outros achados

### 4.1 Os dois estilos mais vazios
- **Pastel Goth (10):** só 1 peça por camada; nenhuma com caveira/cruz em pastel — o símbolo que define a fusão preto+doce.
- **Fairy Grunge (10):** todas as peças são emprestadas de Fairy Kei/Grunge/Cottagecore. O acervo tem flanela e tem renda, mas nunca as tagueou juntas para formar o estilo.

### 4.2 Peças-símbolo citadas na descrição, mas ausentes
- **Deathrock:** nenhuma peça com morcego.
- **Emo:** nenhum jeans skinny (só o reto grunge).
- **Rivethead:** nenhum coturno próprio (só Creepers).
- **Jirai Kei:** nenhum vestido rosa/preto (só 1 peça de baixo).

### 4.3 Peças existentes, mas sem a tag correta
- `Neon Spandex Leggings` → Scene, deveria ser também **Cyber Goth**
- `Jaqueta Jeans Customizada com Patches` → Visual Kei, deveria ser também **Deathrock**
- `Coturno Punk/Grunge Industrial` → sem tag **Rivethead**
- `Vestido Vitoriano Gótico (Veludo)` → sem tag **Whimsigoth**

### 4.4 Conflitos (todos já conhecidos de categorias anteriores)
Punk + Old Money (3), Punk + Preppy (1), Punk + Clean Girl (2), Scene + Normcore (1). Nenhum par legítimo novo apareceu — ao contrário das categorias 02/03.

---

## 5. Análise por estilo (síntese)

**Romantic Goth** — Veludo, renda, corset brocado, cameo, choker e duster de couro. Infiltrações: calça/saia de couro "Punk/Rock" e Duffle Coat Dark Academia.

**Grunge** — Flanela buffalo check, band tee, jeans desgastado, Vans e coturno. Contaminação leve de Fairy Grunge (asas de tule, organza).

**Cyber Goth** — PVC, mesh, plataforma, visor e luvas metálicas. Falta o neon que o define — a leggings neon está categorizada só em Scene.

**Whimsigoth** — Cristal, relógio de bolso, cameo, patchwork maxi, chapéu de bruxa e poncho. Erros: crop tee arco-íris e Haori.

**Pastel Goth / Fairy Grunge** — Ver 4.1.

**Mall Goth** — Coffin bag, spikes, fishnet, creepers, tartan — o mais fiel ao Hot Topic 2000s.

**Emo / Scene** — Emo com band tee, gravata fina e creepers, mas sem skinny. Scene com neon, laços e charms, coerente.

**Deathrock / Rivethead** — Estruturas corretas (fishnet, couro, goggles industrial), faltando os símbolos gráficos e o calçado.

**Visual Kei** — Chapéu dramático, colete brocado, jabot, plataforma e tabi — mas sem a alfaiataria teatral.

**Jirai Kei** — Cinco Mary Janes e laços, mas um único vestido e nenhum bicolor rosa/preto.

---

## 6. Matriz de ações (priorizada)

| # | Ação | Prioridade |
|---|---|---|
| 1 | **Reduzir Punk de 110 para ~30 peças** — remover techwear/futurista/cottagecore/old money | 🔴 |
| 2 | Criar jeans skinny preto (Emo) e estampa de morcego (Deathrock) | 🔴 |
| 3 | Criar caveira pastel (Pastel Goth) e combinado flanela+renda (Fairy Grunge) | 🔴 |
| 4 | Adicionar tags: Neon Leggings→Cyber Goth, Jaqueta Patches→Deathrock, Coturno→Rivethead, Vestido Veludo→Whimsigoth | 🔴 |
| 5 | Criar alfaiataria teatral (Visual Kei) e vestido rosa/preto (Jirai Kei) | 🟠 |
| 6 | Remover Haori/Pumpkin Breeches de Visual Kei e Whimsigoth | 🟠 |
| 7 | Limpar conflitos Punk + Old Money/Clean Girl/Preppy | 🟡 |

---

## 7. Veredito

> A categoria 04 expôs o **limite do modelo de tags**: um estilo com 110 peças deixa de ser estilo e passa a ser "categoria curinga". A correção mais importante de toda a auditoria até aqui não é criar peças novas — é **podar Punk**. Feito isso, os 13 estilos restantes ganham espaço no gerador e os dois estilos vazios (Pastel Goth, Fairy Grunge) recebem as peças-símbolo que faltam.
>
> Próximo passo: categoria 05 (Natural, Campestre & Boêmia) — 16 sub-estilos, onde a fronteira com Mori Kei, Fairy Grunge e Cottagecore deve gerar sobreposições interessantes.
