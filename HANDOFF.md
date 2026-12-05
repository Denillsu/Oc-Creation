# Handoff — OC Forge

Documento de transferência do projeto para quem for continuar o desenvolvimento (você mesmo no futuro, ou outra pessoa/IA).

## 1. O que é o projeto

**OC Forge** é um gerador de personagens (OCs) rodando 100% no navegador — sem backend, sem build step. O usuário gira "roletas" temáticas (aparência, personalidade, estilo, origem, poderes, extras, intimidade, e agora furry/antro) para montar um personagem, que fica salvo em `localStorage`.

## 2. Stack e como rodar

- HTML + CSS + JS puro (nenhum framework, nenhum bundler).
- `Abrir_OC_Forge.bat`: sobe um `python -m http.server 8000` e abre `http://localhost:8000` no navegador (Windows). Se a porta 8000 já estiver ativa, não sobe outro servidor.
- `check.py`: verificador simples de chaves/parênteses balanceados em `app.js`. **Atenção:** ele tem falsos positivos com template literals/regex — use `node --check app.js` para validar sintaxe de verdade.
- Persistência: tudo em `localStorage` do navegador (`ocforge_*` keys), incluindo a chave de API de geração de imagem (Gemini/OpenAI) — client-side, sem servidor próprio.

## 3. Arquitetura (app.js)

Ponto de entrada: `init()` chamado em `DOMContentLoaded` (final do arquivo).

### Conceitos centrais

- **`CATEGORY_GROUPS`** (topo do arquivo): as "abas" de roleta — `aparencia`, `personalidade`, `estilo`, `origem`, `poderes`, `extras`, `intimidade`, e `furry` (novo, ver seção 5). Grupos com `hiddenFromRoulette: true` não aparecem nos pills de seleção da tela de Roletas (é o caso de `furry`, que tem sua própria aba/wizard).
- **`DEFAULT_CATEGORIES`**: lista de categorias (cada uma pertence a um `groupId`), cada categoria tem `items: [{text, color}]`. É o que alimenta as roletas giráveis.
- **`STATE`**: objeto global com tudo — `categories` (cópia mutável de `DEFAULT_CATEGORIES` + custom do usuário), `currentOC` (o personagem sendo editado), `ageGroup`, `anatomy`, etc.
- **Atributos do OC**: `STATE.currentOC.attributes[chaveUnica] = { category, icon, groupId, value, color }`. Esse formato é o contrato usado por `renderProfileGroups()`, `buildOCText()` (export/download) e `renderOCPreviewChips()` — **qualquer** atributo nesse formato, em qualquer `groupId` registrado em `CATEGORY_GROUPS`, aparece automaticamente no Perfil e no export, sem precisar mexer nessas funções.
- **Faixa etária** (`STATE.currentOC.ageGroup`): `crianca | adolescente | jovem-adulto | adulto | idoso`.

## 4. ⚠️ Fix de segurança aplicado — não reverter

**Problema encontrado:** o bloqueio de conteúdo de intimidade/anatomia sexual (categorias do grupo `intimidade`: comprimento/formato de pênis, estética de vulva, tamanho de seios, "energia sexual", fetiches etc.) só verificava `ageGroup === 'crianca'`. A faixa `adolescente` (menor de idade) **não** era bloqueada — ou seja, o app permitia gerar esse tipo de conteúdo para um personagem explicitamente marcado como adolescente.

**Correção:** criado o helper `isMinorAgeGroup(group)` (retorna `true` para `crianca` OU `adolescente`) e ele substituiu todas as checagens que antes só comparavam com `'crianca'`. Pontos afetados:

- `updateConfigLockUI()` e `updateAnatomyUI()` — desabilitam os checkboxes de anatomia.
- `checkCategoryVisibility()` — esconde categorias do grupo `intimidade` das roletas.
- `setAgeGroup()` — limpa atributos de intimidade e zera anatomia ao trocar para uma faixa de menor.
- `randomizeAnatomy()` — bloqueia o sorteio de anatomia.
- `renderGroupSelector()` — some com a aba "Intimidade & Romance" do seletor de grupos.

Se no futuro alguém adicionar uma nova faixa etária, ou uma nova função que leia `STATE.currentOC.ageGroup` para decidir o que mostrar/gerar, **use `isMinorAgeGroup()`**, nunca compare direto com `'crianca'`.

## 5. Criador e Gerenciador de Fursona (aba "🐾 Furry")

Wizard de etapas em cascata: **Classe → Família → Grupo → Espécie → Subespécie (opcional) → Características físicas → Estilo & Cor**.

### Dados e Customização (Persistência em localStorage)

- `DEFAULT_FURRY_TAXONOMY`, `DEFAULT_FURRY_SUBSPECIES`, `DEFAULT_FURRY_TRAITS`, `DEFAULT_FURRY_STYLES`, `DEFAULT_FURRY_PALETTES`: constantes com os valores de fábrica.
- `FURRY_TAXONOMY`, `FURRY_SUBSPECIES`, `FURRY_TRAITS`, `FURRY_STYLES`, `FURRY_PALETTES`: variáveis globais ativas e reativas carregadas do `localStorage` via `loadFurryFromStorage()` e salvas via `saveFurryToStorage()`.
- `resetFurryToDefaults()`: limpa o storage furry e restaura todos os dados de fábrica.

### Gerenciador Furry / Antro (`#modal-furry-manager`)

Permite ao usuário adicionar, editar e remover qualquer parte dos dados Furry através de uma interface visual dedicada:
1. **🧬 Taxonomia & Espécies**: Navegador em cascata de 4 colunas (Classes ➔ Famílias ➔ Grupos ➔ Espécies & Subespécies) com suporte a criar, renomear e excluir em cada nível hierárquico.
2. **🧶 Características Físicas (Traços)**: Permite criar novas categorias de traço (com ícone, nome e opções), editar categorias existentes, adicionar/excluir opções de qualquer traço ou excluir categorias inteiras.
3. **🎨 Estilos & Paletas**: Gerenciamento de chips para adicionar ou remover estilos visuais e paletas de cor.
4. **🔄 Restaurar Padrões**: Botão de restauração rápida com diálogo de confirmação.

Além disso, o próprio assistente possui botões rápidos in-line (`➕ Nova Espécie`, `➕ Nova Subespécie`, `➕ Nova Categoria de Características`, etc.) para agilizar a criação sem precisar sair do fluxo.

### Estado e lógica

- `FURRY_WIZARD`: estado do assistente (`step`, `classId`, `familyId`, `groupId`, `species`, `subspecies`, `traits{}`, `style`, `palette`).
- `furryFinalize()`: grava os atributos em `STATE.currentOC.attributes` com prefixo `furry-` (incluindo dinamicamente qualquer traço personalizado criado pelo usuário), todos com `groupId: 'furry'`.
- `furryRandomizeStep()` e `furryRandomizeAll()`: operam dinamicamente sobre qualquer taxonomia ou categoria de traço cadastrada, tratando categorias marcadas como opcionais com chance de ficar sem seleção.
- `furrySelectTrait()`: suporta seleção e desseleção rápida (toggle ao clicar novamente no chip, ou botão `✕ Limpar`).

## 6. Sistema de Morfologia Corporal, Lógica Biológica & Identidade Visual

Adicionado conjunto abrangente de características tanto no assistente Furry quanto nas Roletas do sistema:

1. **Divisões Mestras do Perfil (`MASTER_DIVISIONS`)**:
   - As características do OC agora são apresentadas e exportadas estruturadas em 4 grandes eixos:
     - 🎨 **Aparência, Físico, Biologia & Estilo** (design, silhueta, roupas, materiais, cabelo/juba, olhos, marcas, chifres, asas, cauda)
     - 🧠 **Personalidade & Comportamento** (traço, arquétipo, virtude, defeito, medo, motivação, alinhamento)
     - 📖 **Origem, História & Contexto Narrativo** (gênero, nacionalidade, classe, segredo, carreira, família, poderes místicos)
     - 💋 **Intimidade & Romance** (dinâmica e preferências íntimas para adultos)
   - Ao clicar em "Girar Todas as Roletas", o app conduz o usuário diretamente para a aba Perfil com todo o personagem dividido nesses 4 blocos.

2. **Características Físicas & Aparência Furry Completas (`DEFAULT_FURRY_TRAITS`)**:
   - Organizadas na Etapa 6 por seções e abas rápidas (`FURRY_TRAIT_GROUPS`):
     - 🐾 **Corpo & Porte**: Morfologia, Estatura/Altura (`height`), Locomoção, Extremidades, Proporções.
     - 🐺 **Rosto, Olhos & Juba**: Cabeça/Focinho, Orelhas, Juba/Crina/Cabelo (`maneHair`), Olhos/Pupilas, Cor dos Olhos & Heterocromia (`eyeColor`).
     - 🪽 **Chifres, Asas & Cauda**: Chifres & Galhadas (`horns`), Asas dedicadas (`wings`), Cauda, Estruturas e Formato.
     - 🛡️ **Pele, Cores & Marcas**: Cobertura/Textura, Padrões de cor, Cicatrizes/Marcas/Tatuagens (`bodyMarks`), Efeitos mágicos/visuais.
     - 🥋 **Roupas & Acessórios**: Estilo de Roupa (`clothing`), Acessórios marcantes (`accessories`), Dimorfismo visual e Estágio de vida.
   - Suporte a desseleção (toggle no chip ou botão `✕ Limpar`) e filtros por parte do corpo no assistente.

3. **Resumo Detalhado & Cópia Rápida da Fursona (`furrySummaryHTML` / `copyFurrySummary`)**:
   - O card de resumo da Etapa 7 agora apresenta explicitamente cada categoria acompanhada de seu valor (ex: `🎨 Estilo Visual: Neon / Synth`, `🌈 Paleta de Cor: Melânico (Preto Total)`, `👂 Orelhas: Tufadas`).
   - Adicionado botão dedicado **📋 Copiar Dados da Fursona** que formata a ficha completa em texto e copia diretamente para a área de transferência com feedback de toast.

4. **Migração & Versionamento (v5)**:
   - `loadFurryFromStorage()` detecta `ocforge_furry_traits_version !== 'v5'` e migra automaticamente para disponibilizar todas as partes visuais de fábrica sem necessidade de reset manual.

## 7. Validado

- `node --check app.js` — sintaxe validada com sucesso.
- Validação de tags HTML (`index.html`) — OK.
- Persistência e reatividade de dados em `localStorage` — OK.
