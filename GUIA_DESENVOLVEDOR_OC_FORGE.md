# 📘 Guia Técnico & Arquitetura de Desenvolvimento — OC Forge

> **Manual de Engenharia e Arquitetura do Sistema**  
> Destinado a desenvolvedores e IAs para manutenção, evolução e customização do projeto.  
> Atualizado em: **13 de Outubro de 2026**

---

## 1. Visão Geral e Filosofia do Projeto

O **OC Forge** é uma aplicação web rica para **Character Design**, criação e desenvolvimento de personagens originais (*Original Characters / OCs*). O projeto opera **100% no navegador (Client-Side)**, sem necessidade de servidores de aplicação, banco de dados relacional ou etapas complexas de compilação (*zero build step*).

### 🛠️ Pilha Tecnológica (Stack)
- **HTML5 Semântico:** Estrutura modular em seção única com troca dinâmica de abas.
- **CSS3 Puro:** Sistema de design fundamentado em variáveis CSS (`var(--...)`), Grid, Flexbox e suporte a filtros gráficos/modos de mesclagem (`mix-blend-mode`).
- **JavaScript Moderno (ES6+ Vanilla):** Orientado a estado global reativo simples, sem frameworks externos (sem React, Vue ou bundlers como Vite/Webpack).
- **Armazenamento:** `localStorage` do navegador para persistência de personagens, categorias customizadas e configurações.

### 📁 Estrutura de Arquivos do Projeto
```text
oc-roulette/
├── index.html                    # Interface principal, estrutura das abas e modais
├── style.css                     # Design tokens, tipografia, efeitos visuais e responsividade
├── app.js                        # Motor principal: roletas, perfil, wizard furry, controle de estado
├── wardrobe-db.js                # Banco enciclopédico de peças de vestuário, materiais e ferragens
├── Abrir_OC_Forge.bat            # Script de inicialização rápida via servidor local Python
├── CONTROLE_INVENTARIO_WARDROBE.md # Inventário e auditoria de imagens de vestuário
├── HANDOFF.md                    # Histórico e decisões de segurança das roletas
└── assets/
    └── wardrobe/                 # Imagens em manequim invisível (Ghost Mannequin)
        ├── headwear/             # Chapéus, bonés e acessórios de cabeça
        ├── eyewear/              # Óculos, visores e máscaras
        ├── gloves/               # Luvas e mangas
        ├── bags/                 # Mochilas, bolsas e pochetes
        ├── outerwear/            # Casacos, jaquetas, trench coats e parkas
        ├── midlayer/             # Camisas, suéteres, blusas e moletons
        ├── base_layer/           # Camisetas, baby tees, regatas, corsets e bodies
        ├── bottoms/              # Calças, bermudas, saias e vestidos
        ├── footwear/             # Calçados, botas e sapatos
        ├── materials/            # Amostras macro de texturas têxteis
        └── hardware/             # Amostras de zíperes, fivelas e metais
```

---

## 2. Arquitetura Geral e Fluxo de Dados

### 2.1 Ponto de Entrada
O ponto de partida do script é a função `init()`, disparada no evento `DOMContentLoaded` no final do [`app.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/app.js). Ela carrega os dados do `localStorage`, popula as roletas e constrói a interface.

### 2.2 Estrutura de Abas e Navegação
A navegação entre módulos é gerenciada pela função `showSection(sectionId)`:
- `roulette`: Roletas temáticas interativas com travas e filtros de idade/anatomia.
- `profile`: Exibição consolidada da ficha do personagem, gerador de prompts de IA e botões de exportação.
- `wardrobe`: Provador virtual e arquitetura técnica de figurino (Lookbook Editorial).
- `furry`: Assistente em 7 etapas para criação de fursonas e personagens antropomórficos.
- `myocs`: Gerenciador de personagens salvos com cartões e ações CRUD.
- `manage`: Editor de opções de roletas do usuário e ferramentas de backup/restauração.

### 2.3 Contrato de Atributos do Personagem (`STATE.currentOC`)
Todo o sistema converge para um objeto de personagem ativo:
```javascript
STATE.currentOC = {
  id: "oc_1728830000000",
  name: "Nome do Personagem",
  ageGroup: "jovem-adulto", // "crianca" | "adolescente" | "jovem-adulto" | "adulto" | "idoso"
  anatomy: {
    hasBreasts: true,
    hasPenis: false,
    hasVulva: true
  },
  attributes: {
    // Chave única do atributo:
    "corte-cabelo": {
      category: "Corte de Cabelo",
      icon: "💇",
      groupId: "aparencia",
      value: "Wolf Cut Desfiado",
      color: "#ff7675"
    }
  }
};
```
> [!IMPORTANT]
> **Regra de Segurança de Menores:** O helper `isMinorAgeGroup(group)` no [`app.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/app.js) retorna `true` para `crianca` ou `adolescente`. Perfis com essas faixas bloqueiam completamente a exibição, sorteio e armazenamento de qualquer conteúdo do grupo `intimidade`.

---

## 3. O Sistema do Guarda-Roupa Modular (*Wardrobe Builder*)

O Guarda-Roupa Modular foi construído sob uma **perspectiva técnica de figurinismo e character design**, permitindo vestir personagens por camadas funcionais, caimento têxtil, resposta de luz e pátina de uso.

### 3.1 As 9 Camadas Anatômicas (`WARDROBE_DATABASE.layers`)
O vestuário é estratificado em **9 camadas** ordenadas pela proximidade e sobreposição ao corpo:

| Ordem | Chave (`layerKey`) | Rótulo no App | Ícone | Função no Figurino |
|:---:|---|---|:---:|---|
| **1** | `headwear` | Cabeça & Chapéus | 🧢 | Enquadramento facial, silhueta superior e identidade de classe/tribo urbana. |
| **2** | `eyewear` | Óculos & Visores | 👓 | Expressividade do olhar, tecnologia ou mistério visual. |
| **3** | `gloves` | Luvas & Braços | 🧤 | Proteção mecânica, tática ou requinte formal. |
| **4** | `bags` | Bolsas & Mochilas | 🎒 | Volume utilitário, bagagem de lore e funcionalidade prática. |
| **5** | `outerwear` | Casacos & Jaquetas | 🧥 | Camada de proteção externa definidora da silhueta mestre e volume. |
| **6** | `midlayer` | Camadas Intermediárias | 👔 | Camisas, suéteres e malhas para sobreposição (*layering*). |
| **7** | `baseLayer` | Torso / Tops & Bodies | 👕 | Primeira camada sobre a pele: camisetas, baby tees, regatas, corsets e bodies. |
| **8** | `bottoms` | Pernas / Saias / Vestidos | 👖 | Silhueta inferior: calças, bermudas, saias, peças híbridas e vestidos. |
| **9** | `footwearAndHosiery` | Calçados & Meias | 👟 | Ponto de contato com o solo: peso visual, postura e mobilidade. |

### 3.2 Estrutura de Dados de uma Peça de Roupa
Cada item dentro de `WARDROBE_DATABASE.layers[layerKey].items` segue a estrutura padronizada:
```javascript
{
  name: 'Calça Cargo Utilitária Gorpcore (Joelhos Articulados)',
  image: 'assets/wardrobe/bottoms/calca_cargo_utilitaria_gorpcore.jpg', // Caminho relativo ou string vazia ''
  cut: 'Modelagem relaxada com joelhos pré-articulados por pregas e cordões elásticos na barra',
  details: '6 bolsos funcionais com fole, reforço ripstop no entrepernas e passadores reforçados',
  recommendedMaterials: ['Nylon Ripstop impermeável', 'Sarja técnica com elastano'],
  hardware: ['Zíperes Aquaguard selados', 'Fivelas de liberação rápida'],
  styles: [
    'Gorpcore (Outdoor técnico no cotidiano)',
    'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)',
    'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'
  ]
}
```

### 3.3 Camadas Suplementares de Materialidade e Pátina
Além das peças de roupa, o figurino possui 3 eixos de acabamento visual:
1. **Tecido & Textura Principal (`WARDROBE_DATABASE.materials`):** Define a matéria-prima preponderante, comportamento de peso/drapeado e reflexão de luz (ex.: *Lã Fria de Alfaiataria*, *Nylon Ripstop 3L*, *Couro Bovino Pesado*).
2. **Perfil de Ferragens & Hardware (`WARDROBE_DATABASE.hardwareProfiles`):** Define a identidade dos metais, zíperes, fivelas e reforços mecânicos (ex.: *Prata Envelhecida & Latão*, *Cromado Brilhante High-Tech*, *Preto Fosco Tático*).
3. **Pátina e Conservação (`WARDROBE_DATABASE.conditions`):** Conta a história de uso da peça:
   - `mint`: Novo / Impecável (*Pristine*)
   - `broken_in`: Amaciado pelo Uso (*Broken-In*)
   - `weathered`: Envelhecido / Desbotado (*Weathered*)
   - `battle_damaged`: Danificado em Batalha / Puído (*Battle-Damaged*)

---

## 4. O Sistema de Categorias de Moda, Sub-Estilos e Algoritmo de Geração

O guarda-roupa não sorteia itens ao acaso sem sentido estético; ele possui um mecanismo de **afinidade estilística em dois níveis** para montar looks coerentes.

### 4.1 A Relação entre `FURRY_CLOTHING_DATABASE` e `WARDROBE_DATABASE`
No [`app.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/app.js), a constante `FURRY_CLOTHING_DATABASE` atua como o catálogo central de inteligência de moda, organizando **10 Macro-Categorias** e **126 Sub-Estilos Especializados** (125 estilos de vestuário + 1 opção natural/pelagem). 

Abaixo está a catalogação literal completa de todas as categorias e sub-estilos registrados no sistema:

#### 1. 🏙️ Moda Urbana & Streetwear (14 sub-estilos)
1. **Y2K (Futurismo pop anos 2000):** Estética pop futurista da virada do milênio, óculos envolventes, calças parachute/cargo e tecidos brilhantes ou acetinados.
2. **Gorpcore (Outdoor técnico no cotidiano):** Roupas técnicas de trilha e montanhismo adaptadas ao dia a dia urbano (Gore-Tex, Salomon, Arc'teryx, mosquetões).
3. **Techwear (Funcionalidade urbana futurista):** Silhuetas assimétricas táticas pretas, tiras modulares, tecidos impermeáveis e hardware industrial magnético.
4. **Indie Sleaze (Cena indie anos 2000 & vintage):** Visual despojado da era dos blogs de moda (2006–2012), camisetas surradas, botas de couro, flanela e atitude festeira.
5. **Blokecore (Camisas retrô & casual britânico):** Camisas de futebol retrô dos anos 90 combinadas com jeans retos e tênis clássicos de camurça.
6. **Skater (Largo, confortável & streetwear):** Roupas amplas para skate: camisetas pesadas (heavyweight), calças baggy/jorts, lona e solados retos.
7. **McBling (Veludo, strass & logos 2000s):** Conjuntos de veludo plush, bonés von dutch, logotipos brilhantes, strass e glamour extravagante dos anos 2000.
8. **Hypebeast (Marcas urbanas de luxo & sneakers):** Peças de edição limitada, logos de streetwear de alta gama, jaquetas bomber/puffer volumosas e tênis raros.
9. **Street Goth (Sobreposição escura & botas pesadas):** Estética urbana sombria com sobreposições dramáticas em camadas pretas, alfaiataria desconstruída e coturnos pesados.
10. **Normcore (Básico, neutro & despretensioso):** Roupas comuns e funcionais sem ostentação de marcas (camisetas lisas, jeans retos e paleta neutra).
11. **Blokette (Camisa esportiva com toques delicados):** Fusão de camisas de time (Blokecore) com elementos hiperfemininos (laços, fitas, saias plissadas e sapatilhas).
12. **Scumbro (Mix irreverente de estampas e streetwear):** Mistura propositalmente caótica e relaxada de chinelos com meias, camisas florais, bermudas largas e bonés.
13. **Skate Punk (Jeans rasgado, flanela & lona):** Visual clássico do punk de pista dos anos 90, jeans puídos, tênis de lona desbotados e camisas abertas sobre camisetas de banda.
14. **Streetwear Japonês (Harajuku urbano & oversized):** Silhuetas amplas com drop shoulder, design gráfico experimental, cortes assimétricos e sobreposições ousadas.

#### 2. 💎 Elegante & Sofisticada (13 sub-estilos)
1. **Office Siren (Corporativo sensual & estruturado):** Alfaiataria corporativa anos 90/2000 com silhueta curvilínea, saias lápis midi, camisas ajustadas e armações retangulares.
2. **Old Money (Clássico aristocrático & tecidos nobres):** Estética de herança familiar europeia/americana, blazers estruturados, suéteres nos ombros, linho, seda e cashmere.
3. **Dark Academia (Acadêmico vintage & sombrio):** Inspiração literária e universitária do século XIX/XX, blazers de tweed, sobretudos pesados, golas altas e tons terrosos escuros.
4. **Quiet Luxury (Luxo minimalista sem logotipos):** Elegância contemporânea discreta com caimento impecável, tecidos de altíssima densidade e ausência total de logotipos.
5. **Preppy (Universitário clássico & esportivo):** Estilo universitário da Ivy League, suéteres trançados, mocassins, meias brancas, saias plissadas e coletes de tricô.
6. **Corporate Chic (Alfaiataria moderna & ternos):** Ternos completos e blazers double-breasted com corte editorial contemporâneo e cortes retos imponentes.
7. **Light Academia (Camisas claras, linho & tons suaves):** Variação solar da Dark Academia focada em bege, cru, camisas de algodão leve, cardigãs finos e estética renascentista.
8. **Mob Wife (Casacos volumosos, couro & joias marcantes):** Opulência expressiva com sobretudos pesados, estampa animal print, couro brilhante e presença dramática.
9. **Clean Girl (Cortes retos, minimalista & neutro):** Visual polido, regatas caneladas básicas, alfaiataria despretensiosa, tons monocromáticos e estética arrumada.
10. **Librarian Chic (Cardigãs, saias midi & sapatos vintage):** Intelectual vintage com cardigãs abotoados, saias pregueadas abaixo do joelho, óculos clássicos e sapatos Oxford.
11. **Business Casual (Chinos, blazers & formal despojado):** Equilíbrio entre formalidade e conforto, calças chino de sarja, camisas sociais abertas no colarinho e blazers leves.
12. **Heritage Style (Tweed britânico, xadrez & botas de couro):** Tradição campestre inglesa, jaquetas de caça enceradas, xadrez Príncipe de Gales e couro envernizado rústico.
13. **Sloane Ranger (Aristocracia clássica inglesa):** Casual clássico da nobreza londrina, jaquetas acolchoadas matelassadas, botas de montaria e pérolas.

#### 3. 🎀 Romântica, Delicada & Fofa (16 sub-estilos)
1. **Coquette (Laços, rendas & romantismo delicado):** Foco em laçarotes de fita de cetim, rendas delicadas, babados, tons pastel de rosa e pérolas.
2. **Balletcore (Tule, collants, cardigãs & sapatilhas):** Inspirado no treino clássico de bailarinas, saias de tule, bodies ajustados, polainas caneladas e laços cruzados.
3. **Fairy Kei (Pastel nostálgico 80s/90s & fofura):** J-Fashion pastel retrô dos anos 80 e 90, saias volumosas de tule arco-íris, estampas fofas e meias coloridas.
4. **Decora Kei (Maximalismo de presilhas, laços & cor):** Estilo de Harajuku baseado no acúmulo de dezenas de presilhas coloridas, band-aids decorados e camadas alegres.
5. **Princesscore (Mangas bufantes, corpetes & realeza):** Silhuetas de conto de fadas com saias armadas, mangas bufantes, tecidos brocados e detalhes principescos.
6. **Gothic Lolita (Vestidos vitorianos escuros estruturados):** Subcultura japonesa elegante de vestidos estruturados com anágua em formato de sino (bell-shaped), rendas pretas e golas vitorianas.
7. **Soft Girl (Tons pastel, cardigãs & visual meigo):** Doçura casual com suéteres oversized macios, baby tees delicadas, presilhas e paleta açucarada.
8. **Dollette (Estilo boneca com acabamento polido):** Roupas de inspiração retrô que remetem a bonecas de porcelana antigas, vestidos acinturados e meias rendadas.
9. **Hime Gyaru (Princesa exagerada com babados e laços):** Estilo japonês que une o glamour maximalista Gyaru com a realeza de vestidos cheios de laços, tiaras e babados.
10. **Yume Kawaii (Fofura onírica com toques etéreos):** Estética de sonhos com tons lavanda e menta, nuvens, luas suaves e acessórios delicados.
11. **Angelcore (Branco, asas, pérolas & estética celestial):** Tecidos brancos translúcidos, chiffon, asas simbólicas, penas e brilhos suaves dourados/prateados.
12. **Lovecore (Corações, tons de rosa/vermelho & romance):** Temática central de romance com estampas de coração, bordados afetivos e paleta rubra e rosada.
13. **Shoujo Kei (Inspirado em heroínas clássicas de anime):** Roupas românticas com golas de marinheiro, laços frontais dramáticos e estética nostálgica de animes clássicos.
14. **Larme Kei (Doçura moderna e melancólica):** Revista de moda japonesa que traduz fofura contemporânea com sobriedade elegante e toques melancólicos.
15. **Mori Kei Romântico (Camadas rústicas com rendas):** Camadas de tecidos naturais com sobreposição de rendas antigas, babados artesanais e tons de chá.
16. **Cottage Lolita (Silhueta Lolita em estampas campestres):** Formato clássico armado Lolita combinado com motivos florais de chita, aventais e clima de piquenique bucólico.

#### 4. 🖤 Gótica, Punk & Alternativa (14 sub-estilos)
1. **Romantic Goth (Veludo, rendas, corpetes & vampírico):** Elegância vitoriana sombria com veludo molhado, espartilhos de amarração, babados pretos e caimento dramático.
2. **Punk (Jaqueta de couro, tachas, patches & xadrez):** Rebeldia crua com jaquetas Perfecto cravejadas de rebites, alfinetes de fralda, correntes pesadas e tartan escocês.
3. **Grunge (Flanela desgastada, jeans rasgado & botas):** Desleixo consciente dos anos 90, camisas de flanela xadrez bufalo, jeans desfiados com rasgos e coturnos gastos.
4. **Cyber Goth (PVC, plataformas industriais & neon):** Fusão de preto vinílico industrial com detalhes em neon fluorescente, respiradores/máscaras e solados gigantes.
5. **Whimsigoth (Místico, veludo, luas & inspiração 90s):** Magia boêmia dos anos 90, batas translúcidas escuras, motivos de lua/estrelas, veludo amassado e pedras naturais.
6. **Pastel Goth (Preto contrastando com mechas e tons pastel):** Fusão da iconografia sombria (morcegos, esqueletos e cruzes) com paletas em rosa bebê, lilás e menta.
7. **Mall Goth (Visual alternativo anos 2000, correntes & spikes):** Estética dos shoppings nos anos 2000, calças largas estilo bondage com fitas, spikes e camisetas de bandas numetal.
8. **Emo (Jeans skinny, franja, camisetas de banda & ilhoses):** Cintos com fileiras duplas de ilhós de metal, jeans escuros colados, munhequeiras e xadrez de tabuleiro.
9. **Scene (Cores elétricas, estampas ousadas & maximalismo):** Cabelos volumosos desfiados, estampa de oncinha neon, tutus coloridos e sobreposição de acessórios plásticos.
10. **Deathrock (Morcegos, meia arrastão & jaquetas customizadas):** Vertente do pós-punk com meias arrastão rasgadas sobrepostas, jaquetas com ossos pintados e pins de bandas.
11. **Rivethead (Industrial pesado, calças utilitárias & coturnos):** Foco em música industrial, calças de trabalho manchadas, botas militares de bico de aço e cintos táticos.
12. **Visual Kei (Alfaiataria dramática teatral & rock japonês):** Teatralidade andrógina com alfaiataria assimétrica, dragonas douradas, golas imperiais e maquiagem cênica.
13. **Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane):** Estética urbana japonesa moderna combinando blusas de gola alta fechada com laços grandes, minissaias pretas plissadas e plataformas Mary Jane.
14. **Fairy Grunge (Sobreposições escuras com elementos da floresta):** Estética mágica deteriorada com meias compridas de tricô puídas, tons musgo/terra e asas translúcidas esfarrapadas.

#### 5. 🌿 Natural, Campestre & Boêmia (16 sub-estilos)
1. **Cottagecore (Vestidos florais, aventais & vida bucólica):** Vida simples no campo, vestidos soltos de algodão floral, aventais de linho, chapéus de palha e cestas.
2. **Boho Chic (Franjas, batas, crochê & tecidos fluidos):** Boemia artística dos anos 70 com batas bordadas, mangas sino, vestidos amplos, camurça com franjas e chapéus floppy.
3. **Mori Kei (Estilo menina da floresta, camadas & gaze):** Subcultura japonesa focada em parecer alguém que vive nos bosques, com sobreposições volumosas de gaze, lã crua e tons de folhas secas.
4. **Coastal Grandmother (Linho fresco, tricô & elegância praiana):** Luxo campestre litorâneo com calças de linho branco soltas, suéteres de tricô creme e chapéus de aba larga.
5. **Goblincore (Tons terrosos, remendos & clima de bosque rústico):** Amor pelo chão da floresta, cogumelos, tons de musgo e lama, macacões com remendos visíveis e bolsos cheios de tesouros.
6. **Fairycore (Mangas transparentes, elementos botânicos & fluidez):** Roupas leves que remetem a fadas reais, tecidos esvoaçantes com fios brilhantes e motivos botânicos.
7. **Forestcore (Tons de musgo, casacos quentes & exploração):** Visual imersivo em tons de pinheiro e terra úmida, parkas impermeáveis forradas e botas rústicas.
8. **Granola (Fleece, sandálias outdoor & tecidos ecológicos):** Estilo ecológico funcional, jaquetas de fleece felpudo colorido, sandálias com meias de lã e mochilas de lona.
9. **Farmcore (Macacões, jeans rústico & utilitário rural):** Vida na fazenda com macacões resistentes de brim, bandanas no pescoço, camisas xadrez e botas de couro cru.
10. **Bloomcore (Estampas botânicas vibrantes & flores):** Explosão de cores de jardins botânicos em vestidos primaveris floridos e estampas botânicas detalhadas.
11. **Cabincore (Xadrez lenhador, lã grossa & botas pesadas):** Calor e isolamento de cabanas na montanha com jaquetas grossas com forro de carneiro (Sherpa) e flanela grossa.
12. **Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano):** Fusão de botas western de couro com vestidos leves de verão e chapéus de palha.
13. **Coconut Girl (Visual tropical 2000s, miçangas & praia):** Estética havaiana dos anos 2000 com estampas de hibisco, colares de miçanga e regatas halter.
14. **Mermaidcore (Iridescente, redes, pérolas & tons oceânicos):** Brilho perolado de sereia, tecidos com escamas holográficas, rendas de rede e tons de água-marinha.
15. **Beachcore (Camisas soltas de algodão, shorts & clima solar):** Roupas frescas de férias solares, bermudas de sarja clara e camisas de botão abertas.
16. **Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas):** Mistério dos oceanos profundos com tecidos escuros esfarrapados, tons de algas pretas e adornos de conchas marinhas.

#### 6. 🚀 Futurista & Tecnológica (13 sub-estilos)
1. **Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes):** Alta tecnologia e baixa qualidade de vida, jaquetas de corte geométrico, tiras refletivas, vinil e acentos luminosos.
2. **Vaporwave (Gradientes neon, jaquetas retrô & estética 90s):** Nostalgia digital dos anos 80 e 90 com estampas gregas clássicas, gradientes ciano/magenta e jaquetas corta-vento retrô.
3. **Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor):** Era vitoriana com tecnologia avançada a vapor, óculos de aviador (goggles), coletes de couro e fivelas de bronze.
4. **Solarpunk (Fibras ecológicas, macacões solares & verde com dourado):** Visão otimista e ecológica do futuro, tecidos sustentáveis, linho cru combinado com detalhes dourados solares.
5. **Chromecore (Superfícies metálicas espelhadas & prata líquida):** Roupas completamente cobertas de tecidos espelhados prateados, puffer prateadas e tecidos metalizados fluidos.
6. **Y3K (Hiper-futurismo espacial & tecidos inteligentes):** Moda futurista espacial extrema do ano 3000, silhuetas aerodinâmicas ultra limpas, membranas translúcidas e tecidos inteligentes.
7. **Cybercore (Aparência androide com detalhes translúcidos):** Estética robótica contemporânea com recortes angulares no tronco e acessórios eletrônicos embutidos.
8. **Atompunk (Retrofuturismo nuclear dos anos 1950):** O futuro como era imaginado na Era Espacial dos anos 50, com formas aerodinâmicas, golas de foguete e cores saturadas.
9. **Dieselpunk (Estética mecânica e pesada dos anos 1930-40):** Maquinário pesado da era do diesel, casacos pesados de couro de piloto, rebites expostos e máscaras antigas.
10. **Biopunk (Elementos orgânicos modificados & exoesqueletos):** Roupas com tubulações biológicas, silhuetas semelhantes a carapaças de insetos e tecidos texturizados mutantes.
11. **Space Age (Geométrico retrô anos 60 & capacetes estilosos):** Futurismo retrô dos anos 1960 inspirado na missão Apolo, vestidos trapézio de vinil branco e botas lunares.
12. **Industrial Fashion (Fitas de segurança, tiras de nylon & hardware):** Roupas inspiradas em canteiros de obra distópicos com fitas amarelas/pretas de advertência, fechos magnéticos e mosquetões pesados.
13. **Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata):** Sobrevivência em mundos destruídos, tecidos manchados de terra, ataduras nos braços, capuzes esfarrapados e proteções improvisadas.

#### 7. ⏳ Retrô, Vintage & Histórica (14 sub-estilos)
1. **Rockabilly (Jaqueta de couro, jeans de dobra & anos 50):** Cultura do rock dos anos 1950 com jeans escuros com barra dobrada larga, jaquetas Perfecto de couro e topetes estruturados.
2. **70s Hippie (Calça boca de sino, camurça, psicodélico & franjas):** Anos 1970 com calças jeans boca de sino bem abertas, coletes de camurça com franjas longas e estampas florais psicodélicas.
3. **80s Glam (Ombreiras marcadas, lamê brilhante & extravagância):** Anos 1980 com ombreiras gigantescas, tecidos de lamê brilhante, calças de lycra e cores elétricas.
4. **90s Minimalism (Slip dress, vestidos retos & alfaiataria clean):** Década de 1990 pura com vestidos slip dress de corte em viés de cetim, camisetas brancas sob vestidos e calças retas pretas.
5. **Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado):** Moda do século XIX com golas rufadas e altas até o queixo, broches de camafeu, espartilhos estruturados e tecidos pesados de brocado.
6. **Regencycore (Corte império, luvas compridas & vestidos fluidos):** Moda do início dos anos 1800 (época da Regência inglesa) com vestidos de cintura império marcada logo abaixo do peito e luvas de ópera compridas.
7. **Rococore (Pastéis luxuosos, laçarotes & corte cortesão):** Século XVIII aristocrático com tecidos em tons pastéis de Versalhes, grandes laços no peito e brocados com fios dourados.
8. **Edwardian (Rendas delicadas, camisas brancas e saias longas):** Início dos anos 1900 com blusas de renda fina transparente trabalhada (camisas de gibson girl) e saias longas afuniladas.
9. **Mod 60s (Vestidos trapézio gráficos e botas brancas):** Revolução jovem dos anos 60 em Londres com minivestidos em formato trapézio (A-line), estampas geométricas e botas Go-Go brancas de cano médio.
10. **Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha):** Glamour das ilustrações retrô com vestidos rodados acinturados, estampas de poá (bolinhas) e decotes coração clássicos.
11. **Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais):** Época de ouro do cinema com vestidos de seda que abraçam o corpo, estolas de pele sintética e luvas longas acetinadas.
12. **Americana (Denim clássico, jaquetas bomber & camisas western):** Identidade tradicional dos Estados Unidos com jaquetas de caminhoneiro em denim cru rígido, botas de trabalho e camisetas lisas.
13. **Westerncore (Botas de cowboy, camisas com pala & fivelas grandes):** Universo dos cowboys com camisas com pala pontuda contrastante, fivelas gigantescas prateadas de cinto e botas de montaria rústicas.
14. **Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos):** Uniformes pesados dos operários dos anos 1930 com lona de algodão duck grossa, botões de massa e costuras triplas reforçadas.

#### 8. 🏃 Esportiva & Atividades (13 sub-estilos)
1. **Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros):** Elegância clássica das quadras de tênis com saias plissadas brancas curtas, camisas polo caneladas e cardigãs amarrados no pescoço.
2. **Militarycore (Camuflagem, calças cargo, parkas & sarja oliva):** Padrões de camuflagem militar, jaquetas M-65, verde oliva tático, tecidos anti-rasgo ripstop e calças de fole amplo.
3. **Workwear (Jaquetas Carhartt, calças de carpinteiro & lona):** Jaquetas de lona pesada com gola de veludo cotelê, calças de carpinteiro com alça lateral para ferramentas e rebites cravados.
4. **Bikercore (Jaquetas de motociclista pesadas & couro com zíperes):** Trajes para pilotagem em alta velocidade com reforço acolchoado nos cotovelos, zíperes robustos e calças de couro articuladas.
5. **Equestrian (Blazers de montaria, calças justas & botas de cano alto):** Hípica clássica com blazers entalhados acinturados de lã, calças justas estilo culote e botas altas de montaria engraxadas.
6. **Athleisure (Leggings premium, tops esportivos & corta-ventos):** Transição perfeita do treino para a vida urbana com leggings de alta compressão, tops esportivos anatômicos e jaquetas corta-vento leves.
7. **Gymcore (Moletons oversized, faixas e roupas de treino):** Roupas de musculação dos anos 90 com moletons cinzas grossos cortados, regatas de cava profunda e faixas de suor.
8. **Surfcore (Bermudas de surf, camisetas soltas & tie-dye):** Praia e surf com bermudas compridas de secagem rápida, camisetas soltas com lavagem estonada e estampas solares.
9. **Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética):** Moda luxuosa dos resorts de esqui com casacos acolchoados puffers volumosos e óculos espelhados de neve.
10. **Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha):** Pescadores de águas geladas com gorros de lã curtos acima da orelha, capas impermeáveis amarelas e suéteres grossos de lã crua.
11. **Climbercore (Bermudas de escalada, mosquetões & calçados aderentes):** Escaladores de rocha com calças e bermudas reforçadas com cinto de fita integrado, mosquetões funcionais pendurados e sapatos aderentes.
12. **Pilates Princess (Tons pastel, meias caneladas & bodies ajustados):** Roupas de studio com macacões inteiriços anatômicos, meias brancas caneladas com babadinho e paleta rosa suave/cinza mescla.
13. **Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho):** Cozinhas profissionais de alta gastronomia com calças confortáveis xadrez de cozinheiro, dólmãs impecáveis e tamancos de couro ergonômicos.

#### 9. 🎨 Maximalista & Cores Vivas (11 sub-estilos)
1. **Barbiecore (Rosa vibrante integral, vinil & glamour pop):** Explosão monocromática de rosa choque, vestidos tubinho brilhantes, vinil pink e acessórios chamativos.
2. **Maximalism (Mistura destemida de estampas, texturas & joias pesadas):** Rejeição consciente do minimalismo, combinando múltiplas estampas geométricas, casacos felpudos e muitos anéis e colares sobrepostos.
3. **Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia):** Uso de paletas elétricas hiper-saturadas (amarelo sol, laranja cítrico e azul cobalto) voltadas para transmitir otimismo visual.
4. **Monochrome (Look inteiro em um único tom com variação de texturas):** Composição rigorosa de uma única cor da cabeça aos pés, trabalhando o contraste entre o brilho do couro, o fosco da lã e a transparência do tule.
5. **Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica):** Estética doce com tons confeitados de azul algodão-doce e amarelo pastel, com bolsas e broches em formatos de doces.
6. **Rainbowcore (Multicolorido, arco-íris & meias listradas):** Celebração de todas as cores do prisma simultaneamente em blusas listradas, meias altas coloridas e sapatos alegres.
7. **Cluttercore (Muitos broches, chaveiros, patches e penduricalhos):** Acúmulo afetivo de penduricalhos, dezenas de pins e chaveiros presos em bolsas, mochilas e lapelas.
8. **Dark Luxury (Veludo negro, seda profunda & joias extravagantes):** Maximalismo aristocrático noturno com tecidos pesados de veludo preto combinados com pedras preciosas volumosas e bordados em fio de ouro.
9. **Brat (Verde-limão, camisetas justas e atitude clubber rebelde):** Estética clubber e irreverente com toques de verde-limão ácido, óculos escuros finos, camisetas baby tees brancas e atitude desinibida.
10. **Color Blocking (Blocos geométricos de cores contrastantes puras):** Construção visual com grandes blocos de cores opostas e complementares puras (como roxo e mostarda, ou vermelho e rosa).
11. **Texture Mixing (Contraste tátil de couro, tricô, cetim e renda):** Foco na riqueza tátil, sobrepondo materiais opostos como couro rígido sobre vestidos esvoaçantes de cetim com golas de tricô rústico.

#### 10. 🌸 Moda Japonesa & Asiática (11 sub-estilos)
1. **Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante):** Subcultura icônica de Tóquio com botas altas de plataforma, minissaias curtas, unhas decoradas maximalistas e cabelos volumosos marcantes.
2. **Hime Gyaru (Vestidos aristocráticos cheios de babados e tiara):** Fusão da atitude Gyaru com a estética de princesas europeias, cabelos em penteados gigantescos cheios de rosas e vestidos rodados de renda.
3. **Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático):** Tendência asiática moderna que equilibra tops curtos ajustados minimalistas com calças utilitárias baggy amplas em tons neutros desbotados.
4. **Jirai Kei (Laços pretos/rosa, babados e plataformas):** "Estilo mina terrestre" com silhuetas de golas fechadas pretas, laços de fita de cetim, broches com camafeu de coração e saltos pesados de plataforma.
5. **Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros):** Moda contemporânea de Seul com silhuetas desestruturadas elegantes, calças wide-leg fluidas de alfaiataria e paleta de cinzas, beges e preto.
6. **Kogal (Uniforme colegial estilizado com meias soltas soltas):** Estilização do uniforme escolar japonês clássico com saias plissadas encurtadas, coletes soltos e as famosas meias brancas largas enrugadas (*loose socks*).
7. **Harajuku Street (Mix criativo individual sem limites visuais):** Criatividade pura das ruas do bairro de Harajuku, onde o indivíduo inventa sua própria linguagem misturando peças tradicionais e vanguarda.
8. **Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes):** Contraparte masculina do Lolita ("estilo príncipe") com bermudas e calças de alfaiataria até o joelho, camisas de jabô, coletes bordados e cartolas.
9. **Mizuiro (Tons de azul celeste suave com estética doce):** Estética doce centrada na pureza de tons azul-água suave combinados com branco, rendas suaves e acessórios claros.
10. **Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas):** Foco em proporções agradáveis com moletons amplos aconchegantes, golas rolê e saias de corte reto.
11. **K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized):** Streetwear contemporâneo dos estúdios de dança e palcos de K-Pop com calças jeans super amplas, jaquetas bomber volumosas e bonés estruturados.

#### 11. 🐾 Natural / Pelagem (1 opção especial)
1. **Natural / Pelagem (Sem Roupas):** Opção exclusiva para o criador de fursonas e criaturas anatômicas sem vestimentas artificiais, exibindo exclusivamente a pelagem, escamas ou plumagem natural.

---

### 4.2 O Algoritmo de Seleção Estrita (`wardrobeApplySubstyle`)
Quando um sub-estilo é aplicado (seja manualmente pelo usuário ou pelo botão de geração temática), o algoritmo percorre todas as 9 camadas executando o seguinte funil de decisão:

```mermaid
flowchart TD
    Start["Disparar wardrobeApplySubstyle(substyleName)"] --> Clean["Extrai palavra-chave base (ex: 'techwear')"]
    Clean --> Loop["Para cada camada anatômica (headwear, outerwear, bottoms...)"]
    
    Loop --> CheckNivel1{"Nível 1: Existe item com item.styles contendo a palavra-chave?"}
    CheckNivel1 -- "Sim (Direct Match)" --> SelectDirect["Sorteia aleatoriamente entre os Direct Matches"]
    
    CheckNivel1 -- "Não" --> CheckNivel2{"Nível 2: A Macro-Categoria possui afinidade semântica?"}
    CheckNivel2 -- "Sim (Category Match)" --> SelectCategory["Sorteia entre os itens afins da Macro-Categoria"]
    
    CheckNivel2 -- "Não" --> Nullify["Deixa a camada vazia (null)"]
    
    SelectDirect --> SetLayer["CURRENT_WARDROBE.layers[layerKey] = item.name"]
    SelectCategory --> SetLayer
    Nullify --> SetLayer
    
    SetLayer --> NextLayer{"Mais camadas?"}
    NextLayer -- "Sim" --> Loop
    NextLayer -- "Não" --> FinishMaterials["Filtra Tecido & Hardware com compatibleStyles"]
    FinishMaterials --> ReRender["Renderiza Lookbook, Provador e Ficha Técnica"]
```

> [!TIP]
> **Por que deixar camadas vazias em vez de sortear peças aleatórias?**  
> Para manter a integridade visual do estilo. Se o personagem está usando um estilo *Victorian-Inspired*, o sistema não deve forçar um boné de beisebol só para preencher a camada de cabeça se não houver um chapéu vitoriano correspondente.

### 4.3 Os 4 Modos de Geração de Look
Na barra superior do Guarda-Roupa (`.wardrobe-toolbar`), existem 4 botões com responsabilidades distintas:
1. **🎲 Sortear Categoria (`wardrobeRandomizeCategory`):** Sorteia uma das 10 macro-categorias e atualiza o dropdown de sub-estilos.
2. **🎲 Sortear Sub-Estilo (`wardrobeRandomizeSubstyle`):** Sorteia um sub-estilo específico dentro da categoria selecionada.
3. **✨ Gerar Look no Estilo (`wardrobeGenerateThemedLook`):** Executa o algoritmo estrito de compatibilidade, montando o figurino completo com peças, tecidos e ferragens congruentes ao estilo.
4. **🌀 Look Totalmente Livre (`wardrobeGenerateWildLook`):** Modo experimental / caótico que ignora as regras de estilo e sorteia qualquer peça de qualquer camada do catálogo.

---

## 5. Sistema de Visualização Editorial (Lookbook & Provador Virtual)

A visualização do figurino foi inspirada em **moodboards editoriais de alta moda**, colagens de estilo (*outfit grids* populares no Pinterest/TikTok) e apresentações de estúdio.

### 5.1 O Padrão Visual das Imagens (*Ghost Mannequin*)
- **Sem modelos humanos:** As peças são fotografadas ou geradas em manequim invisível (*ghost mannequin*) sobre fundo de estúdio claro/branco.
- **Transparência e Mesclagem com CSS Multiply:**  
  Em vez de exigir recortes manuais em formato PNG com canal alfa (que pesam muito e criam bordas serrilhadas), as imagens são salvas em `.jpg` e renderizadas com:
  ```css
  mix-blend-mode: multiply;
  filter: contrast(1.05) brightness(1.02);
  ```
  Isso faz com que o branco do fundo da imagem original se fundas de forma invisível e perfeita com o fundo branco do canvas da colagem (`#ffffff`), deixando apenas a peça e suas sombras naturais visíveis.

### 5.2 Arquitetura em 3 Colunas do Espaço de Trabalho
A tela do Guarda-Roupa (`.wardrobe-workspace`) organiza as informações em 3 colunas:

```text
┌────────────────────────┬──────────────────────────────────┬────────────────────────┐
│ COLUNA 1 (360px)       │ COLUNA 2 (1fr - Flexível)        │ COLUNA 3 (340px)       │
│ Seletores de Camadas   │ Provador Virtual (Lookbook)      │ Texturas & Ficha       │
├────────────────────────┼──────────────────────────────────┼────────────────────────┤
│ • 9 Dropdowns por      │ • Badge do Estilo & Contador     │ • Quadrados de Textura │
│   camada anatômica     │ • Colagem Editorial em 2 Colunas │   (Tecido e Metais)    │
│ • Botão de sorteio 🎲  │   Esq: Cabeça ➔ Óculos ➔         │   com zoom-in          │
│ • Botão de remover ✕   │        Casaco ➔ Calçado          │ • Ficha Técnica do     │
│ • Seletores de Tecido, │   Dir: Midlayer ➔ Torso ➔        │   Traje (Resumo de     │
│   Hardware e Pátina    │        Luvas ➔ Calça ➔ Bolsa     │   Cortes e Peças)      │
│                        │ • Legenda de Moda ("I wear...")  │                        │
└────────────────────────┴──────────────────────────────────┴────────────────────────┘
```

### 5.3 O Efeito Visual de Colagem Orgânica (`renderCollagePiece`)
Para que o lookbook pareça uma composição de revista ou colagem humana e não uma grade estática de e-commerce:
- Cada peça possui uma leve rotação orgânica fixa pré-definida (ex.: cabeça `-2deg`, casaco `+1.5deg`, calçado `-3deg`, bolsa `+2deg`).
- No `:hover`, a peça se endireita suavemente (`transform: scale(1.05) rotate(0deg)`), ganha sombra suave e eleva seu `z-index`, convidando à inspeção visual.

### 5.4 O Modal de Inspeção Técnica da Peça (`openWardrobeInspector`)
Ao clicar sobre qualquer peça do lookbook, abre-se o modal em alta resolução exibindo:
1. Foto da peça ampliada em destaque.
2. Nome da peça e ícone da camada anatômica.
3. **Corte & Silhueta:** Descrição de caimento e proporções.
4. **Detalhes Construtivos:** Bolsos, costuras, forros e acabamentos.
5. **Materiais Recomendados:** Sugestões têxteis para desenho ou renderização 3D.
6. **Ferragens & Fechamentos:** Tipos de zíperes, fivelas e rebites da peça.
7. **Estilos Associados:** Chips clicáveis de todas as estéticas onde a peça pode ser utilizada.

### 5.5 Integração com o Perfil do OC (`wardrobeApplyToOC`)
Ao clicar no botão **✦ Aplicar ao OC**, a função:
1. Converte o look atual em atributos padronizados para o `STATE.currentOC`.
2. Cria os nós de figurino com `groupId: 'estilo'`.
3. Alimenta automaticamente o gerador de prompts de IA para que as ferramentas como Midjourney, Stable Diffusion e DALL-E recebam a descrição técnica exata do figurino vestido.

---

## 6. Guia Prático para o Desenvolvedor: Como Fazer Alterações

### 6.1 Como Adicionar uma Nova Peça de Roupa
1. Abra o arquivo [`wardrobe-db.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/wardrobe-db.js).
2. Localize a camada correspondente dentro de `WARDROBE_DATABASE.layers` (ex.: `midlayer`).
3. Adicione um novo objeto ao array `items`:
   ```javascript
   {
     name: 'Nome da Nova Peça de Roupa',
     image: 'assets/wardrobe/midlayer/nome_da_imagem.jpg', // ou '' se ainda não tiver imagem
     cut: 'Descrição do corte e silhueta para o desenhista/3D',
     details: 'Costuras, bolsos, golas, punhos e acabamentos',
     recommendedMaterials: ['Nome do Tecido 1', 'Nome do Tecido 2'],
     hardware: ['Tipo de zíper ou botão'],
     styles: ['Nome do Sub-Estilo 1', 'Nome do Sub-Estilo 2']
   },
   ```
4. Salve o arquivo e valide a sintaxe no terminal:
   ```powershell
   node --check wardrobe-db.js
   ```

### 6.2 Como Adicionar uma Nova Imagem
1. Obtenha a foto em estúdio com iluminação neutra e fundo branco/claro uniforme (preferencialmente em manequim invisível).
2. Nomeie o arquivo em minúsculas com sublinhados (ex.: `jaqueta_jeans_vintage.jpg`).
3. Salve na pasta correspondente em `assets/wardrobe/<camada>/`.
4. No [`wardrobe-db.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/wardrobe-db.js), aponte o campo `image:` da respectiva peça para o caminho relativo:
   ```javascript
   image: 'assets/wardrobe/<camada>/jaqueta_jeans_vintage.jpg'
   ```
5. Atualize o documento [`CONTROLE_INVENTARIO_WARDROBE.md`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/CONTROLE_INVENTARIO_WARDROBE.md) alterando o status de `❌ Não` para `✅ Sim` e ajustando os contadores.

### 6.3 Como Adicionar um Novo Sub-Estilo de Moda
1. Se for uma nova variação estética, abra o [`app.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/app.js).
2. Localize a constante `FURRY_CLOTHING_DATABASE`.
3. Adicione o novo estilo no array da macro-categoria desejada:
   ```javascript
   'Moda Urbana & Streetwear': [
     // ...
     'Meu Novo Estilo (Breve descrição explicativa)'
   ]
   ```
4. Em seguida, adicione tags desse novo estilo no array `styles: [...]` das peças correspondentes no [`wardrobe-db.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/wardrobe-db.js) para que o gerador de look possa encontrá-las.

### 6.4 Como Adicionar um Novo Tecido ou Perfil de Ferragem
No [`wardrobe-db.js`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/wardrobe-db.js):
- **Para tecidos:** Insira um objeto em `WARDROBE_DATABASE.materials` contendo `name`, `category`, `image`, `behavior`, `lightResponse` e `compatibleStyles`.
- **Para ferragens:** Insira um objeto em `WARDROBE_DATABASE.hardwareProfiles` contendo `name`, `image`, `closures`, `connectors`, `finish` e `compatibleStyles`.

---

## 7. Checklist de Validação Antes de Commits

Antes de entregar qualquer alteração:
- [ ] Executar `node --check wardrobe-db.js` (Deve retornar sem erros).
- [ ] Executar `node --check app.js` (Deve retornar sem erros).
- [ ] Abrir no navegador via `Abrir_OC_Forge.bat` ou servidor HTTP local.
- [ ] Ir na aba **👗 Guarda-Roupa**:
  - Testar o botão **🎲 Sortear Categoria**.
  - Testar o botão **✨ Gerar Look no Estilo**.
  - Clicar em uma peça da colagem para verificar se o **Modal Inspector** abre com os dados corretos.
  - Clicar em **✦ Aplicar ao OC** e verificar se o traje aparece na aba **🧬 Perfil**.
- [ ] Verificar se os caminhos de imagem não possuem erros 404 no Console do Desenvolvedor (F12).

---

> **Dúvidas ou expansões futuras:** Consulte o arquivo [`CONTROLE_INVENTARIO_WARDROBE.md`](file:///C:/Users/goade/.gemini/antigravity/scratch/oc-roulette/CONTROLE_INVENTARIO_WARDROBE.md) para ver a lista de peças pendentes de imagem e suas referências visuais originais.
