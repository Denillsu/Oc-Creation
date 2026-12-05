/* ╔══════════════════════════════════════════════════════════════════════╗
   ║  OC Forge — Wardrobe & Fashion Technical Database Module            ║
   ║  Base Enciclopédica de Peças, Imagens, Materiais, Ferragens        ║
   ╚══════════════════════════════════════════════════════════════════════╝ */

'use strict';

import type { WardrobeLayer, MaterialSample, HardwareProfile } from '../types';

export const WARDROBE_DATABASE: {
  layers: Record<string, WardrobeLayer>;
  materials: MaterialSample[];
  hardwareProfiles: HardwareProfile[];
  conditions: Array<{ id: string; label: string; desc: string; narrative: string }>;
} = {
  // ── 1. PEÇAS POR CAMADA (COM IMAGENS REAIS DE ESTÚDIO) ──
  // ── 1. PEÇAS POR CAMADA ANATÔMICA (COM CATALOGAÇÃO DE CHARACTER DESIGN) ──
  layers: {
    // Grupo 1: Acessórios de Cabeça
    headwear: {
      id: 'headwear',
      label: 'Cabeça & Chapéus',
      icon: '🧢',
      order: 1,
      desc: 'Silhueta da cabeça, enquadramento facial e identidade estética principal.',
      items: [
        {
          name: 'Boné Dad Cap Desestruturado',
          image: 'assets/wardrobe/headwear/bone_dad_cap.jpg',
          cut: 'Copa baixa e macia de 6 painéis, aba pré-curvada com costuras paralelas',
          details: 'Ilhós bordados de ventilação em cada gomo, fivela traseira de metal com fita de ajuste',
          recommendedMaterials: ['Cotton Twill', 'Medium-Wash Denim'],
          hardware: ['Pin Buckle and Strap Keeper', 'Metal Eyelets and Laces'],
          styles: ['Normcore (Básico, neutro & despretensioso)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Blokecore', 'Scumbro']
        },
        {
          name: 'Boné Snapback de Aba Reta',
          image: 'assets/wardrobe/headwear/bone_snapback.jpg',
          cut: 'Copa alta estruturada com painel frontal rígido e aba plana ampla',
          details: 'Bordado em alto relevo frontal, etiqueta de autenticidade na aba, 6 ilhós',
          recommendedMaterials: ['Wool-Blend Suiting', 'Heavy Canvas'],
          hardware: ['Snapback Plastic Strap'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Normcore (Básico, neutro & despretensioso)', 'Skate Punk']
        },
        {
          name: 'Chapéu Bucket Hat / Pescador',
          image: 'assets/wardrobe/headwear/chapeu_bucket_hat.jpg',
          cut: 'Copa cilíndrica baixa com aba contínua inclinada para baixo em toda a volta',
          details: 'Costuras circulares paralelas na aba, ilhós respiráveis e cordão de queixo ajustável',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Cotton Twill', 'Waxed Cotton / Oilskin'],
          hardware: ['Plastic Cord Lock / Tanka Stopper', 'Metal Eyelets and Laces'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Y2K (Futurismo pop anos 2000)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Skater (Largo, confortável & streetwear)', 'Normcore (Básico, neutro & despretensioso)', 'Streetwear Japonês']
        },
        {
          name: 'Boné de Patrulha Militar / Field Cap',
          image: 'assets/wardrobe/headwear/bone_patrulha_militar.jpg',
          cut: 'Copa plana cilíndrica com aba frontal curta e rígida',
          details: 'Costuras de reforço em painéis circulares, pequenos ilhós de latão nas laterais',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Cotton Twill'],
          hardware: ['Hook-and-Loop Fastener Tape', 'Metal Eyelets and Laces'],
          styles: ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Techwear (Funcionalidade urbana futurista)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion']
        },
        {
          name: 'Boina Clássica Basca',
          image: 'assets/wardrobe/headwear/boina_classica.jpg',
          cut: 'Copa circular ampla e achatada sem aba com pequeno rabicho central (pétitot)',
          details: 'Borda interna de couro ou malha elástica que se ajusta à testa, usada inclinada lateralmente',
          recommendedMaterials: ['Molded Wool Felt', 'Smooth Leather'],
          hardware: [],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Sloane Ranger']
        },
        {
          name: 'Boina Newsboy / Flat Cap Vintage',
          image: 'assets/wardrobe/headwear/boina_newsboy.jpg',
          cut: 'Copa volumosa dividida em 8 gomos com botão superior e aba frontal curta costurada',
          details: 'Forro acetinado interno, botão forrado central, silhueta clássica dos anos 1920',
          recommendedMaterials: ['Donegal Tweed', 'Tartan Wool', 'Wide-Wale Corduroy'],
          hardware: ['Cloth-Covered Knot Buttons'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)']
        },
        {
          name: 'Gorro Beanie de Malha Canelada',
          image: 'assets/wardrobe/headwear/gorro_beanie.jpg',
          cut: 'Copa flexível anatômica ajustada ao crânio com dobra larga na barra',
          details: 'Trama canelada 2x2 com elasticidade alta, etiqueta minimalista tecida na dobra',
          recommendedMaterials: ['Fine Merino Knit', 'Fine-Gauge Rib Knit'],
          hardware: [],
          styles: ['Skater (Largo, confortável & streetwear)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Normcore (Básico, neutro & despretensioso)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Blokecore', 'Scumbro', 'Streetwear Japonês']
        },
        {
          name: 'Balaclava Técnica Tática',
          image: 'assets/wardrobe/headwear/balaclava_tatica.jpg',
          cut: 'Cobre toda a cabeça, mandíbula e pescoço, deixando apenas abertura para os olhos',
          details: 'Painéis anatômicos costurados em flatlock para não irritar a pele, tecido respirável na boca',
          recommendedMaterials: ['Fine Merino Knit', 'Nylon-Elastane Stretch'],
          hardware: [],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Industrial Fashion']
        },
        {
          name: 'Chapéu de Fantasia Dramático (Aba Larga / Bruxa / Cartola)',
          image: 'assets/wardrobe/headwear/chapeu_bruxa_fantasia.jpg',
          cut: 'Silhueta cônica pontiaguda ou cartola cilíndrica com aba circular larga rígida',
          details: 'Faixa externa com fivela, acabamento estruturado e borda aramada',
          recommendedMaterials: ['Molded Wool Felt', 'Smooth Leather', 'Cotton Velvet'],
          hardware: ['Pin Buckle and Strap Keeper', 'Grosgrain Hatband Ribbon'],
          styles: ['Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)']
        },
      { name: 'Oversized Satin Hair Bow', image: 'assets/wardrobe/headwear/oversized_satin_hair_bow.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Cotton Satin'], hardware: ['French Barrette Clip', 'Satin Ribbon Ties'], styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Blokette (Camisa esportiva com toques delicados)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Dollette (Estilo boneca com acabamento polido)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Larme Kei (Doçura moderna e melancólica)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)'] },
      { name: 'Crochet Bucket Hat', image: 'assets/wardrobe/headwear/crochet_bucket_hat.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Crochet Granny Squares', 'Open-Weave Cotton Crochet'], hardware: [], styles: ['Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)'] },
      { name: 'Wide-Brim Straw Sun Hat', image: 'assets/wardrobe/headwear/wide_brim_straw_sun_hat.jpg', cut: '', details: '', recommendedMaterials: ['Woven Straw / Raffia'], hardware: ['Grosgrain Hatband Ribbon', 'Satin Ribbon Ties'], styles: ['Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Cottage Lolita'] },
      { name: 'Rhinestone Tiara & Crown', image: 'assets/wardrobe/headwear/rhinestone_tiara_crown.jpg', cut: '', details: '', recommendedMaterials: ['Sterling Silver', 'Crystal Rhinestones'], hardware: ['Rhinestone Cup Chain'], styles: ['Princesscore (Mangas bufantes, corpetes & realeza)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Dollette (Estilo boneca com acabamento polido)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)'] },
      { name: 'Animal-Ear Knit Beanie', image: 'assets/wardrobe/headwear/animal_ear_knit_beanie.jpg', cut: '', details: '', recommendedMaterials: ['Fine Merino Knit', 'Wool-Blend Cable Knit', 'Brushed Mohair-Blend Knit'], hardware: [], styles: ['Yume Kawaii (Fofura onírica com toques etéreos)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Larme Kei (Doçura moderna e melancólica)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Lovecore (Corações, tons de rosa/vermelho & romance)'] },
      { name: 'Flower Crown', image: 'assets/wardrobe/headwear/flower_crown.jpg', cut: '', details: '', recommendedMaterials: ['Artificial Silk Flowers & Foliage', 'Braided Hemp Cord'], hardware: ['Satin Ribbon Ties'], styles: ['Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Cottage Lolita'] },
      { name: 'Lace Bonnet with Ribbon Ties', image: 'assets/wardrobe/headwear/lace_bonnet_with_ribbon_ties.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Floral Lace', 'Cotton Poplin', 'Cotton Voile'], hardware: ['Satin Ribbon Ties'], styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Dollette (Estilo boneca com acabamento polido)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)'] },
      { name: 'Padded Alice Headband', image: 'assets/wardrobe/headwear/padded_alice_headband.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Cotton Velvet'], hardware: ['Padded Alice Headband Core'], styles: ['Sloane Ranger (Aristocracia clássica inglesa)', 'Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Blokette (Camisa esportiva com toques delicados)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Business Casual (Chinos, blazers & formal despojado)'] },
      { name: 'Cat-Ear Headphones', image: 'assets/wardrobe/headwear/cat_ear_headphones.jpg', cut: '', details: '', recommendedMaterials: ['Matte ABS / Tech Plastic', 'Faux Leather', 'Medical-Grade Silicone & Rubber Seal'], hardware: [], styles: ['Yume Kawaii (Fofura onírica com toques etéreos)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Y2K (Futurismo pop anos 2000)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)'] },
      { name: 'Double Ribbon Pigtail Bows', image: 'assets/wardrobe/headwear/double_ribbon_pigtail_bows.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Cotton Satin'], hardware: ['Satin Ribbon Ties', 'French Barrette Clip'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Larme Kei (Doçura moderna e melancólica)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)'] },
      { name: 'Halo Headband with Feather Wings', image: 'assets/wardrobe/headwear/halo_headband_with_feather_wings.jpg', cut: '', details: '', recommendedMaterials: ['Craft Feathers', 'Gold-Plated Brass'], hardware: ['Padded Alice Headband Core'], styles: ['Angelcore (Branco, asas, pérolas & estética celestial)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)'] },
      { name: 'Pillbox Hat with Netted Veil', image: 'assets/wardrobe/headwear/pillbox_hat_with_netted_veil.jpg', cut: '', details: '', recommendedMaterials: ['Molded Wool Felt', 'Layered Tulle', 'Silk Satin'], hardware: ['French Barrette Clip'], styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)'] },
      { name: 'Silk Head Scarf', image: 'assets/wardrobe/headwear/silk_head_scarf.jpg', cut: '', details: '', recommendedMaterials: ['Silk Twill', 'Silk Charmeuse', 'Silk Satin'], hardware: [], styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)'] },
      { name: 'Tortoiseshell Claw Clip', image: 'assets/wardrobe/headwear/tortoiseshell_claw_clip.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Polished Resin'], hardware: ['Claw Clip Metal Spring & Pin'], styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Normcore (Básico, neutro & despretensioso)', 'Business Casual (Chinos, blazers & formal despojado)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Monochrome (Look inteiro em um único tom com variação de texturas)'] },
      { name: 'Chrome Visor Cap', image: 'assets/wardrobe/headwear/chrome_visor_cap.jpg', cut: '', details: '', recommendedMaterials: ['Metallic-Coated Stretch', 'Clear & Molded Polycarbonate / Acrylic', 'Patent Leather'], hardware: ['Hook-and-Loop Fastener Tape'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)'] },
      { name: 'Floppy Felt Wide-Brim Hat', image: 'assets/wardrobe/headwear/floppy_felt_wide_brim_hat.jpg', cut: '', details: '', recommendedMaterials: ['Molded Wool Felt'], hardware: ['Grosgrain Hatband Ribbon'], styles: ['70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)'] },
      { name: 'Pearl Hair Pins', image: 'assets/wardrobe/headwear/pearl_hair_pins.jpg', cut: '', details: '', recommendedMaterials: ['Freshwater Pearls', 'Gold-Plated Brass'], hardware: ['French Barrette Clip'], styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Coquette (Laços, rendas & romantismo delicado)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)'] },
      { name: 'Structured Curved-Brim Ball Cap', image: 'assets/wardrobe/headwear/structured_curved_brim_ball_cap.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Stretch Cotton Twill'], hardware: ['Pin Buckle and Strap Keeper', 'Metal Eyelets and Laces'], styles: ['K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Hypebeast (Marcas urbanas de luxo & sneakers)'] },
      { name: 'Felt Cowboy Hat', image: 'assets/wardrobe/headwear/felt_cowboy_hat.jpg', cut: '', details: '', recommendedMaterials: ['Molded Wool Felt', 'Smooth Leather'], hardware: ['Western Oval Belt Buckle', 'Pin Buckle and Strap Keeper'], styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Farmcore (Macacões, jeans rústico & utilitário rural)'] },
      { name: 'Folded Bandana Head Wrap', image: 'assets/wardrobe/headwear/folded_bandana_head_wrap.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Poplin', 'Printed Rayon'], hardware: [], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)'] },
      { name: 'Pom-Pom Knit Beanie', image: 'assets/wardrobe/headwear/pom_pom_knit_beanie.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit', 'Faux Fur / Plush'], hardware: [], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Preppy (Universitário clássico & esportivo)'] },
      { name: 'Rhinestone Trucker Cap', image: 'assets/wardrobe/headwear/rhinestone_trucker_cap.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Athletic Mesh', 'Crystal Rhinestones'], hardware: ['Snapback Plastic Strap', 'Rhinestone Cup Chain'], styles: ['McBling (Veludo, strass & logos 2000s)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)'] },
      { name: 'Space Age Bubble Helmet Hat', image: 'assets/wardrobe/headwear/space_age_bubble_helmet_hat.jpg', cut: '', details: '', recommendedMaterials: ['Clear & Molded Polycarbonate / Acrylic', 'Smooth White Leather', 'Matte ABS / Tech Plastic'], hardware: ['Nickel Press Studs'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)'] },
      { name: 'Straw Boater Hat', image: 'assets/wardrobe/headwear/straw_boater_hat.jpg', cut: '', details: '', recommendedMaterials: ['Woven Straw / Raffia'], hardware: ['Grosgrain Hatband Ribbon'], styles: ['Preppy (Universitário clássico & esportivo)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Cottage Lolita'] },
      { name: 'Faux Fur Trapper Hat', image: 'assets/wardrobe/headwear/faux_fur_trapper_hat.jpg', cut: '', details: '', recommendedMaterials: ['Faux Fur / Plush', 'Waterproof Ripstop Nylon'], hardware: ['Quick-Release Buckle', 'Nickel Press Studs'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)'] },
      { name: 'Studded Leather Biker Cap', image: 'assets/wardrobe/headwear/studded_leather_biker_cap.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Faux Leather'], hardware: ['Pyramid Studs', 'Silver Curb Chain', 'Pin Buckle and Strap Keeper'], styles: ['Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)'] },
      { name: 'Leather Aviator Flight Cap', image: 'assets/wardrobe/headwear/leather_aviator_flight_cap.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Shearling'], hardware: ['D-Ring and Roller Buckle', 'Nickel Press Studs'], styles: ['Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)'] },
      { name: 'Mini Top Hat with Lace & Roses', image: 'assets/wardrobe/headwear/mini_top_hat_with_lace_roses.jpg', cut: '', details: '', recommendedMaterials: ['Molded Wool Felt', 'Stretch Floral Lace', 'Artificial Silk Flowers & Foliage'], hardware: ['French Barrette Clip', 'Satin Ribbon Ties'], styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)'] },
      { name: 'Terry Cloth Headband', image: 'assets/wardrobe/headwear/terry_cloth_headband.jpg', cut: '', details: '', recommendedMaterials: ['Terry Cloth'], hardware: ['Woven Elastic Band'], styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Preppy (Universitário clássico & esportivo)'] },
      { name: 'Greek Fisherman Cap', image: 'assets/wardrobe/headwear/greek_fisherman_cap.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Suiting', 'Cotton Twill', 'Smooth Leather'], hardware: ['Antique Brass Buttons', 'Wooden Beads and Cord Knots'], styles: ['Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)'] },
      { name: 'Classic Chef Toque', image: 'assets/wardrobe/headwear/classic_chef_toque.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Poplin', 'Cotton Twill'], hardware: ['Hook-and-Loop Fastener Tape'], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
        {
          name: 'Boné Aba Levantada (Flipped-Brim Cap)',
          image: 'assets/wardrobe/headwear/flipped_brim_cotton_twill_cap.jpg',
          cut: 'Copa desestruturada de 6 gomos com aba frontal dobrada para cima',
          details: 'Sarja de algodão verde-musgo e creme com costura contrastante',
          recommendedMaterials: ['Cotton Twill'],
          hardware: ['Fabric Strap Buckle'],
          styles: ['Skate Punk', 'Skater']
        },
        {
          name: 'Headdress Retangular Lolita de Renda',
          image: 'assets/wardrobe/headwear/rectangular_lolita_lace_headdress.jpg',
          cut: 'Retangular clássico para topo da cabeça',
          details: 'Renda torchon preta e marfim engomada com fitas de cetim laterais',
          recommendedMaterials: ['Stiffened Cotton Lace', 'Satin Ribbon'],
          hardware: [],
          styles: ['Gothic Lolita', 'Cottage Lolita', 'Larme Kei']
        },
        {
          name: 'Avalanche de Presilhas Coloridas Decora (Hair Clips Pack)',
          image: 'assets/wardrobe/headwear/decora_colorful_hair_clips_set.jpg',
          cut: 'Conjunto múltiplo de presilhas para franja',
          details: 'Acrílico brilhante pastel e neon em formatos de estrelas, laços e corações',
          recommendedMaterials: ['Glossy Acrylic', 'Metal Snap Clips'],
          hardware: [],
          styles: ['Decora Kei', 'Fairy Kei', 'Candycore']
        },
        {
          name: 'Presilha Flor de Hibisco / Piranha Plumeria Y2K',
          image: 'assets/wardrobe/headwear/tropical_hibiscus_flower_claw_clip.jpg',
          cut: 'Piranha em formato de flor tropical',
          details: 'Acrílico brilhante degradê coral e amarelo com mola dourada',
          recommendedMaterials: ['Glossy Acrylic'],
          hardware: ['Gold Spring Mechanism'],
          styles: ['Coconut Girl', 'Beachcore', 'Bloomcore']
        },
        {
          name: 'Cyberlox & Dreadfalls Neon',
          image: 'assets/wardrobe/headwear/cyber_goth_neon_cyberlox_falls.jpg',
          cut: 'Par volumoso de apliques tubulares corrugados',
          details: 'Crinolina tubular preta e verde-neon reativa UV com tiras de espuma',
          recommendedMaterials: ['Tubular Crinoline', 'UV Foam'],
          hardware: [],
          styles: ['Cyber Goth']
        },
    ]
    },

    // Grupo 2: Óculos, Proteção & Visores
    eyewear: {
      id: 'eyewear',
      label: 'Óculos & Visores',
      icon: '👓',
      order: 2,
      desc: 'Foco na expressão ocular, proteção técnica, correção visual e interface.',
      items: [
        {
          name: 'Óculos com Armação Metálica Redonda Vintage',
          image: 'assets/wardrobe/headwear/oculos_redondo.jpg',
          cut: 'Aros circulares finos de diâmetro médio, ponte nasal curva com plaquetas de silicone',
          details: 'Hastes metálicas com gravações delicadas e ponteiras de acetato suave',
          recommendedMaterials: ['Gold-Plated Brass', 'Polished Stainless Steel', 'Clear Optical Glass / Anti-Reflective Lens'],
          hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Óculos Retangulares Estruturados (Office Siren)',
          image: 'assets/wardrobe/eyewear/oculos_retangulares_office.jpg',
          cut: 'Armação horizontal estreita e angular de perfil fino a médio',
          details: 'Lentes transparentes anti-reflexo com chanfro limpo, hastes retas com reforço interno',
          recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Matte Titanium / Brushed Alloy', 'Clear Optical Glass / Anti-Reflective Lens'],
          hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)']
        },
        {
          name: 'Óculos Cat-Eye Glamour Vintage',
          image: 'assets/wardrobe/eyewear/oculos_cat_eye.jpg',
          cut: 'Cantos externos superiores pontiagudos e ascendentes criando silhueta dramática',
          details: 'Aros espessos chanfrados em relevo, curvatura sutil sobre as maçãs do rosto',
          recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Mirrored / Tinted Polycarbonate Lens'],
          hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'],
          styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Coquette (Laços, rendas & romantismo delicado)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)']
        },
        {
          name: 'Óculos Aviador Clássico com Ponte Dupla',
          image: 'assets/wardrobe/eyewear/oculos_aviador.jpg',
          cut: 'Lentes amplas em gota descendente, ponte dupla superior horizontal',
          details: 'Aros finíssimos de metal com plaquetas nasais ajustáveis e lentes degradê ou escuras',
          recommendedMaterials: ['Gold-Plated Brass', 'Polished Stainless Steel', 'Mirrored / Tinted Polycarbonate Lens'],
          hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'],
          styles: ['Americana (Denim clássico, jaquetas bomber & camisas western)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)']
        },
        {
          name: 'Óculos Esportivos Envolventes (Wraparound)',
          image: 'assets/wardrobe/eyewear/oculos_esportivos_wraparound.jpg',
          cut: 'Lente aerodinâmica curva que contorna as têmporas e a lateral do rosto',
          details: 'Hastes com inserções de borracha aderente antideslizante, microaberturas de ventilação',
          recommendedMaterials: ['Matte ABS / Tech Plastic', 'Mirrored / Tinted Polycarbonate Lens', 'Medical-Grade Silicone & Rubber Seal'],
          hardware: [],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Blokecore (Camisas retrô & casual britânico)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Y2K (Futurismo pop anos 2000)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)']
        },
        {
          name: 'Goggles de Proteção Industrial / Aventura',
          image: 'assets/wardrobe/eyewear/goggles_industriais.jpg',
          cut: 'Moldura espessa circular com acolchoamento de borracha vedada e tira elástica',
          details: 'Válvulas laterais de ventilação indireta contra poeira, lentes transparentes grossas',
          recommendedMaterials: ['Medical-Grade Silicone & Rubber Seal', 'Clear & Molded Polycarbonate / Acrylic', 'Nylon Webbing'],
          hardware: ['D-Ring and Roller Buckle', 'Woven Elastic Band', 'Respirator Filter Cartridge & Valve'],
          styles: ['Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Techwear (Funcionalidade urbana futurista)', 'Cyber Goth']
        },
        {
          name: 'Visor Shield Monobloco Cyberpunk',
          image: 'assets/wardrobe/headwear/visor_shield.jpg',
          cut: 'Lente única contínua e aerodinâmica que envolve todo o campo de visão dos olhos',
          details: 'Sem aro inferior, hastes largas anatômicas com acabamento fosco e detalhes em relevo',
          recommendedMaterials: ['Mirrored / Tinted Polycarbonate Lens', 'Clear & Molded Polycarbonate / Acrylic', 'Matte ABS / Tech Plastic'],
          hardware: [],
          styles: ['Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Techwear (Funcionalidade urbana futurista)']
        },
        {
          name: 'Óculos Inteligentes / AR Smart Glasses',
          image: 'assets/wardrobe/eyewear/oculos_inteligentes_ar.jpg',
          cut: 'Design minimalista moderno com módulos eletrônicos e sensores integrados nas hastes',
          details: 'Micro-display óptico transparente próximo à borda, pequenas câmeras e leds discretos',
          recommendedMaterials: ['Matte Titanium / Brushed Alloy', 'Matte ABS / Tech Plastic', 'Clear Optical Glass / Anti-Reflective Lens'],
          hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'],
          styles: ['Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Techwear (Funcionalidade urbana futurista)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)']
        },
      { name: 'Round Tinted Hippie Sunglasses', image: 'assets/wardrobe/eyewear/round_tinted_hippie_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Gold-Plated Brass', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)'] },
      { name: 'Face Gems & Rhinestone Stickers', image: 'assets/wardrobe/eyewear/face_gems_rhinestone_stickers.jpg', cut: '', details: '', recommendedMaterials: ['Crystal Rhinestones', 'Freshwater Pearls'], hardware: [], styles: ['Hime Gyaru (Princesa exagerada com babados e laços)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Y2K (Futurismo pop anos 2000)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'McBling (Veludo, strass & logos 2000s)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)'] },
      { name: 'Classic Wayfarer Sunglasses', image: 'assets/wardrobe/eyewear/classic_wayfarer_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Skater (Largo, confortável & streetwear)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)'] },
      { name: 'Rimless Tinted Sunglasses', image: 'assets/wardrobe/eyewear/rimless_tinted_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Mirrored / Tinted Polycarbonate Lens', 'Polished Stainless Steel'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'McBling (Veludo, strass & logos 2000s)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)'] },
      { name: 'Heart-Shaped Sunglasses', image: 'assets/wardrobe/eyewear/heart_shaped_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Lovecore (Corações, tons de rosa/vermelho & romance)', 'Y2K (Futurismo pop anos 2000)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Dollette (Estilo boneca com acabamento polido)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Hime Gyaru (Princesa exagerada com babados e laços)'] },
      { name: 'Oversized Round Pastel Glasses', image: 'assets/wardrobe/eyewear/oversized_round_pastel_glasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Polished Stainless Steel', 'Clear Optical Glass / Anti-Reflective Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Decora Kei (Maximalismo de presilhas, laços & cor)'] },
      { name: 'Retro Surf Sunglasses', image: 'assets/wardrobe/eyewear/retro_surf_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)'] },
      { name: 'Pastel Surgical Face Mask', image: 'assets/wardrobe/eyewear/pastel_surgical_face_mask.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Poplin', 'Cotton Jersey'], hardware: ['Woven Elastic Band'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Cybercore (Aparência androide com detalhes translúcidos)'] },
      { name: 'Tiny Rectangular 90s Sunglasses', image: 'assets/wardrobe/eyewear/tiny_rectangular_90s_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Polished Stainless Steel', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Y2K (Futurismo pop anos 2000)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Monochrome (Look inteiro em um único tom com variação de texturas)'] },
      { name: 'Oversized Square Sunglasses', image: 'assets/wardrobe/eyewear/oversized_square_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'McBling'] },
      { name: 'Tortoiseshell Round Glasses', image: 'assets/wardrobe/eyewear/tortoiseshell_round_glasses.jpg', cut: '', details: '', recommendedMaterials: ['Tortoiseshell / Polished Acetate', 'Clear Optical Glass / Anti-Reflective Lens'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Preppy (Universitário clássico & esportivo)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
      { name: 'Slim Futuristic Shield Sunglasses', image: 'assets/wardrobe/eyewear/slim_futuristic_shield_sunglasses.jpg', cut: '', details: '', recommendedMaterials: ['Mirrored / Tinted Polycarbonate Lens', 'Matte Titanium / Brushed Alloy', 'Clear & Molded Polycarbonate / Acrylic'], hardware: ['Eyeglass 5-Barrel Hinges & Nose Pads'], styles: ['Y2K (Futurismo pop anos 2000)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Techwear (Funcionalidade urbana futurista)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'McBling (Veludo, strass & logos 2000s)'] },
      { name: 'Brass Steampunk Goggles with Loupes', image: 'assets/wardrobe/eyewear/brass_steampunk_goggles_with_loupes.jpg', cut: '', details: '', recommendedMaterials: ['Antique Brass', 'Smooth Leather', 'Mirrored / Tinted Polycarbonate Lens'], hardware: ['Pin Buckle and Strap Keeper', 'Copper Rivets and Burrs'], styles: ['Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)'] },
      { name: 'Half-Face Filter Respirator', image: 'assets/wardrobe/eyewear/half_face_filter_respirator.jpg', cut: '', details: '', recommendedMaterials: ['Medical-Grade Silicone & Rubber Seal', 'Matte ABS / Tech Plastic', 'Nylon Webbing'], hardware: ['Respirator Filter Cartridge & Valve', 'Side-Release Buckle and Tri-Glide'], styles: ['Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Techwear (Funcionalidade urbana futurista)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Cyber Goth'] },
      { name: 'Mirrored Ski Goggles', image: 'assets/wardrobe/eyewear/mirrored_ski_goggles.jpg', cut: '', details: '', recommendedMaterials: ['Mirrored / Tinted Polycarbonate Lens', 'Medical-Grade Silicone & Rubber Seal', 'Nylon Webbing'], hardware: ['Side-Release Buckle and Tri-Glide', 'Woven Elastic Band'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Techwear (Funcionalidade urbana futurista)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)'] },
        {
          name: 'Óculos Bug-Eye Sem Aro / Hastes Cravejadas',
          image: 'assets/wardrobe/eyewear/rimless_bugeye_rhinestone_sunglasses.jpg',
          cut: 'Lentes ovais grandes envolventes sem aro',
          details: 'Lentes degradê rosa-âmbar com ponte prateada e hastes com strass',
          recommendedMaterials: ['Tinted Polycarbonate', 'Silver Metal'],
          hardware: ['Micro-Rhinestones'],
          styles: ['McBling', 'Y2K', 'Gyaru']
        },
        {
          name: 'Óculos Bayonetta Sem Aro / Metal Ultrafino',
          image: 'assets/wardrobe/eyewear/rimless_bayonetta_slim_glasses.jpg',
          cut: 'Armação oval estreita sem aro',
          details: 'Lentes transparentes com ponte e hastes ultrafinas de metal prateado',
          recommendedMaterials: ['Brushed Silver Metal', 'Clear Optical Lens'],
          hardware: ['Nose Pads'],
          styles: ['Office Siren', '90s Minimalism']
        },
        {
          name: 'Band-Aid Decorado & Adesivo Estrela/Coração',
          image: 'assets/wardrobe/eyewear/cute_pastel_nose_bandage_stickers.jpg',
          cut: 'Tira adesiva nasal ladeada por micro-adesivos',
          details: 'Tecido rosa pastel estampado e adesivos brilhantes de estrela e coração',
          recommendedMaterials: ['Patterned Fabric', 'Glossy Vinyl Decals'],
          hardware: [],
          styles: ['Decora Kei', 'Yume Kawaii', 'Soft Girl', 'Larme Kei']
        },
        {
          name: 'Óculos Redondos Ovais Brancos (Estilo Kurt Cobain)',
          image: 'assets/wardrobe/eyewear/white_90s_thick_oval_sunglasses.jpg',
          cut: 'Armação oval espessa anos 90',
          details: 'Acetato branco brilhante com lentes escuras carvão',
          recommendedMaterials: ['Glossy Acetate'],
          hardware: ['Metal Hinges'],
          styles: ['Grunge', 'Indie Sleaze']
        },
        {
          name: 'Óculos Tartaruga Clássicos (Tortoiseshell Wayfarer/Round)',
          image: 'assets/wardrobe/eyewear/tortoiseshell_classic_wayfarer_glasses.jpg',
          cut: 'Armação clássica wayfarer estruturada',
          details: 'Acetato casco de tartaruga âmbar com lentes marrons suaves',
          recommendedMaterials: ['Tortoiseshell Acetate'],
          hardware: ['Metal Corner Pins'],
          styles: ['Coastal Grandmother', 'Farmcore', 'Cabincore', 'Old Money']
        },
        {
          name: 'Óculos Clássicos de Clube / Tartaruga Esportivos',
          image: 'assets/wardrobe/eyewear/country_club_tortoise_sport_sunglasses.jpg',
          cut: 'Armação clássica clubmaster de aro superior',
          details: 'Acetato tartaruga com ponte dourada e lentes verdes clássicas',
          recommendedMaterials: ['Tortoiseshell Acetate', 'Gold Metal'],
          hardware: ['Metal Hinges'],
          styles: ['Tenniscore', 'Equestrian', 'Old Money']
        },
    ]
    },

    // Grupo 3: Luvas & Braços
    gloves: {
      id: 'gloves',
      label: 'Luvas & Braços',
      icon: '🧤',
      order: 3,
      desc: 'Extensão das mãos, texturas táteis, postura corporal e especialização profissional.',
      items: [
        {
          name: 'Luvas de Couro Social Completas',
          image: 'assets/wardrobe/gloves/luvas_couro_social.jpg',
          cut: 'Anatômica com costuras externas finas contornando todos os dedos até o punho',
          details: 'Fenda sutil na parte interna do punho com forro fino de seda ou caxemira',
          recommendedMaterials: ['Smooth Leather', 'Silk Satin'],
          hardware: ['Nickel Press Studs'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Luvas Sem Dedos com Reforço Tático',
          image: 'assets/wardrobe/gloves/luvas_sem_dedos_taticas.jpg',
          cut: 'Cobre a palma e as falanges proximais dos dedos, deixando as pontas expostas para precisão',
          details: 'Almofada de amortecimento na palma, proteção rígida nos nós dos dedos, fecho de velcro no punho',
          recommendedMaterials: ['Smooth Leather', 'Neoprene & Ballistic Nylon / Kevlar', 'Nylon-Elastane Stretch'],
          hardware: ['Molded Knuckle Guard Armor', 'Hook-and-Loop Fastener Tape'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)']
        },
        {
          name: 'Luvas de Gala / Opera Gloves Longas',
          image: 'assets/wardrobe/gloves/luvas_gala_opera.jpg',
          cut: 'Comprimento ultrapassando o cotovelo ajustado ao braço',
          details: 'Costuras artesanais invisíveis, acabamento acetinado com elastano para caimento impecável',
          recommendedMaterials: ['Silk Satin', 'Cotton Velvet', 'Stretch Floral Lace'],
          hardware: ['Cloth-Covered Knot Buttons'],
          styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Coquette (Laços, rendas & romantismo delicado)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Regencycore']
        },
        {
          name: 'Aquecedores de Braço / Arm Warmers de Malha',
          image: 'assets/wardrobe/gloves/aquecedores_braco_arm_warmers.jpg',
          cut: 'Tubulares de malha que cobrem do dorso da mão com abertura para o polegar até o antebraço',
          details: 'Trama canelada desfiada ou com detalhes de amarrações e fivelas laterais',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Fine Merino Knit', 'Open-Diamond Fishnet Mesh'],
          hardware: ['Metal Eyelets and Laces', 'Pin Buckle and Strap Keeper'],
          styles: ['Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)']
        },
        {
          name: 'Luvas Táticas de Alto Impacto (Full Glove)',
          image: 'assets/wardrobe/gloves/luvas_taticas_full.jpg',
          cut: 'Palma acolchoada em multicamadas, dedos pré-curvados com reforços antiderrapantes',
          details: 'Proteção termoformada nos nós dos dedos, tecido respirável no dorso e punho ajustável',
          recommendedMaterials: ['Neoprene & Ballistic Nylon / Kevlar', 'Faux Leather'],
          hardware: ['Molded Knuckle Guard Armor', 'Hook-and-Loop Fastener Tape'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)']
        },
        {
          name: 'Luvas de Condução com Dorso Aberto (Driving Gloves)',
          image: 'assets/wardrobe/gloves/luvas_conducao_driving.jpg',
          cut: 'Dorso vazado em círculo com pequenas perfurações de ventilação ao longo dos dedos',
          details: 'Punho curto com botão de pressão e recorte em meia-lua',
          recommendedMaterials: ['Smooth Leather'],
          hardware: ['Nickel Press Studs'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Americana', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)']
        },
      { name: 'Crochet Fingerless Gloves', image: 'assets/wardrobe/gloves/crochet_fingerless_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Open-Weave Cotton Crochet', 'Cotton Crochet Granny Squares'], hardware: [], styles: ['Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)'] },
      { name: 'Short Lace Gloves', image: 'assets/wardrobe/gloves/short_lace_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Floral Lace'], hardware: ['Satin Ribbon Ties'], styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Dollette (Estilo boneca com acabamento polido)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)'] },
      { name: 'Short White Cotton Gloves', image: 'assets/wardrobe/gloves/short_white_cotton_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Jersey', 'Cotton Poplin'], hardware: ['Pearl-Effect Buttons'], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Preppy (Universitário clássico & esportivo)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)'] },
      { name: 'Metallic Wet-Look Gloves', image: 'assets/wardrobe/gloves/metallic_wet_look_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Metallic-Coated Stretch', 'Shiny Spandex', 'Patent Leather'], hardware: [], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)'] },
      { name: 'Satin Wrist Gloves with Bow', image: 'assets/wardrobe/gloves/satin_wrist_gloves_with_bow.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Cotton Satin'], hardware: ['Satin Ribbon Ties'], styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Larme Kei (Doçura moderna e melancólica)', 'Dollette (Estilo boneca com acabamento polido)', 'Angelcore (Branco, asas, pérolas & estética celestial)'] },
      { name: 'Detached Ruffle Sleeves', image: 'assets/wardrobe/gloves/detached_ruffle_sleeves.jpg', cut: '', details: '', recommendedMaterials: ['Chiffon', 'Cotton Voile', 'Stretch Floral Lace'], hardware: ['Woven Elastic Band', 'Satin Ribbon Ties'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Larme Kei (Doçura moderna e melancólica)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Hime Gyaru (Princesa exagerada com babados e laços)'] },
      { name: 'Fair Isle Wool Mittens', image: 'assets/wardrobe/gloves/fair_isle_wool_mittens.jpg', cut: '', details: '', recommendedMaterials: ['Merino Intarsia Knit', 'Fine Merino Knit', 'Wool-Blend Cable Knit'], hardware: [], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Sloane Ranger (Aristocracia clássica inglesa)'] },
      { name: 'Leather Riding & Work Gloves', image: 'assets/wardrobe/gloves/leather_riding_work_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Nubuck Leather'], hardware: ['Pin Buckle and Strap Keeper', 'Nickel Press Studs'], styles: ['Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Sloane Ranger (Aristocracia clássica inglesa)'] },
      { name: 'Fingerless Fishnet Gloves', image: 'assets/wardrobe/gloves/fingerless_fishnet_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Open-Diamond Fishnet Mesh', 'Black Stretch Power-Mesh'], hardware: [], styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)'] },
      { name: 'Insulated Ski Gloves', image: 'assets/wardrobe/gloves/insulated_ski_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Waterproof Ripstop Nylon', 'Padded Quilted Nylon', 'Neoprene & Ballistic Nylon / Kevlar'], hardware: ['Side-Release Buckle and Tri-Glide', 'Hook-and-Loop Fastener Tape', 'Plastic Cord Lock / Tanka Stopper'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)'] },
      { name: 'Terry Wristbands', image: 'assets/wardrobe/gloves/terry_wristbands.jpg', cut: '', details: '', recommendedMaterials: ['Terry Cloth'], hardware: ['Woven Elastic Band'], styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)'] },
      { name: 'Faux Fur Cuff Gloves', image: 'assets/wardrobe/gloves/faux_fur_cuff_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Faux Fur / Plush', 'Smooth Leather'], hardware: [], styles: ['Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)'] },
      { name: 'Studded Leather Fingerless Gloves', image: 'assets/wardrobe/gloves/studded_leather_fingerless_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather'], hardware: ['Pyramid Studs', 'Nickel Press Studs'], styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)'] },
      { name: 'Leather Motorcycle Gauntlets', image: 'assets/wardrobe/gloves/leather_motorcycle_gauntlets.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather'], hardware: ['Pin Buckle and Strap Keeper', 'Heavy-Duty M8 Metal Zipper', 'Nickel Press Studs'], styles: ['Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)'] },
      { name: 'Nitrile Laboratory Gloves', image: 'assets/wardrobe/gloves/nitrile_laboratory_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Nitrile / Heat-Resistant Silicone'], hardware: [], styles: ['Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)'] },
      { name: 'Heat-Resistant Kitchen Gloves', image: 'assets/wardrobe/gloves/heat_resistant_kitchen_gloves.jpg', cut: '', details: '', recommendedMaterials: ['Nitrile / Heat-Resistant Silicone', 'Heavy Canvas'], hardware: [], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
        {
          name: 'Luvas de Couro Sem Dedos com Latão / Engrenagens',
          image: 'assets/wardrobe/gloves/steampunk_brass_fingerless_leather_gloves.jpg',
          cut: 'Luvas curtas sem dedos com tira de punho',
          details: 'Couro conhaque desgastado com fivelas de latão e rebites nos nós',
          recommendedMaterials: ['Distressed Leather'],
          hardware: ['Antique Brass Buckles', 'Copper Rivets'],
          styles: ['Steampunk', 'Dieselpunk', 'Post-Apocalyptic']
        },
        {
          name: 'Luvas Curtas de Couro Colorido / Vinil',
          image: 'assets/wardrobe/gloves/hot_pink_glossy_vinyl_driving_gloves.jpg',
          cut: 'Luvas curtas de condução sem dedos com recorte nos nós',
          details: 'Couro verniz rosa-choque brilhante com tira de pressão prateada no pulso',
          recommendedMaterials: ['Glossy Patent Leather'],
          hardware: ['Silver Snap Strap'],
          styles: ['Barbiecore', 'Brat', 'Color Blocking', 'Dopamine Dressing']
        },
    ]
    },

    // Grupo 4: Bolsas, Mochilas & Porte
    bags: {
      id: 'bags',
      label: 'Bolsas & Mochilas',
      icon: '🎒',
      order: 4,
      desc: 'Capacidade de carga, volume na silhueta do corpo e utilitarismo do personagem.',
      items: [
        {
          name: 'Shoulder Bag / Bolsa de Ombro Compacta',
          image: 'assets/wardrobe/bags/shoulder_bag_couro.jpg',
          cut: 'Retangular ou meia-lua compacta com alça de comprimento médio para apoio no ombro',
          details: 'Compartimento central com zíper de metal, forro estruturado e puxador elegante',
          recommendedMaterials: ['Smooth Leather', 'Suede', 'Waterproof Ripstop Nylon'],
          hardware: ['Gold-Tone Metal Zipper', 'Chrome Metal Zipper', 'D-Ring and Roller Buckle'],
          styles: ['Normcore (Básico, neutro & despretensioso)', 'Office Siren (Corporativo sensual & estruturado)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Y2K (Futurismo pop anos 2000)', 'Old Money (Clássico aristocrático & tecidos nobres)']
        },
        {
          name: 'Bolsa Crossbody / Messenger Bag de Carteiro',
          image: 'assets/wardrobe/bags/bolsa_crossbody_messenger.jpg',
          cut: 'Aba frontal ampla cobrindo o corpo da bolsa, alça longa transversal regulável',
          details: 'Múltiplos bolsos organizadores internos e externos sob a aba, base reforçada',
          recommendedMaterials: ['Heavy Canvas', 'Smooth Leather', 'Waxed Cotton / Oilskin'],
          hardware: ['D-Ring and Roller Buckle', 'Strap Slides and Rings', 'Pin Buckle and Strap Keeper'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Skater (Largo, confortável & streetwear)', 'Streetwear Japonês']
        },
        {
          name: 'Bolsa Estruturada de Mão (Top-Handle)',
          image: 'assets/wardrobe/bags/bolsa_top_handle_estruturada.jpg',
          cut: 'Corpo trapezoidal rígido com alça curta fixa superior e pés metálicos na base',
          details: 'Fecho frontal de torniquete ou trava de pressão, divisórias sanfonadas internas',
          recommendedMaterials: ['Saffiano / Pebbled Textured Leather', 'Smooth Leather'],
          hardware: ['Turn-Lock & Kiss-Lock Bag Clasp', 'Gold-Tone Metal Zipper'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Coquette (Laços, rendas & romantismo delicado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Sling Bag Transversal Modular Techwear',
          image: 'assets/wardrobe/bags/sling_bag_techwear.jpg',
          cut: 'Silhueta aerodinâmica triangular com alça única larga acolchoada para uso cruzado no peito',
          details: 'Compartimento principal impermeável, tiras modulares para prender acessórios externos e presilhas rápidas',
          recommendedMaterials: ['Neoprene & Ballistic Nylon / Kevlar', 'Waterproof Ripstop Nylon'],
          hardware: ['Tactical Cobra Quick-Release Buckle', 'Aquaguard Waterproof Sealed Zipper', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Hypebeast', 'Street Goth', 'Streetwear Japonês']
        },
        {
          name: 'Pochete Tática / Belt Bag Utilitária',
          image: 'assets/wardrobe/bags/pochete_tatica_belt_bag.jpg',
          cut: 'Corpo curvo compacto usado ajustado à cintura ou transversalmente ao peito',
          details: 'Dois compartimentos com zíperes frontais, fita de webbing de 38mm com regulador',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Heavy Canvas', 'Nylon Webbing'],
          hardware: ['Quick-Release Buckle', 'Nylon Coil Zipper', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Y2K (Futurismo pop anos 2000)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Skater (Largo, confortável & streetwear)', 'Normcore (Básico, neutro & despretensioso)', 'Hypebeast']
        },
        {
          name: 'Mochila Clássica com Bolso Frontal',
          image: 'assets/wardrobe/bags/mochila_classica.jpg',
          cut: 'Corpo arredondado com alças duplas acolchoadas ajustáveis e painel traseiro macio',
          details: 'Bolso frontal retangular com aba protetora sobre o zíper, alça de mão superior',
          recommendedMaterials: ['Heavy Canvas', 'Medium-Wash Denim'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Strap Slides and Rings', 'Drawstring Cord with Metal Aglets'],
          styles: ['Skater (Largo, confortável & streetwear)', 'Normcore (Básico, neutro & despretensioso)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)']
        },
        {
          name: 'Mochila Tática Militar MOLLE Assault Pack',
          image: 'assets/wardrobe/bags/mochila_tatica_molle.jpg',
          cut: 'Estrutura multicamada com fitas horizontais modulares MOLLE em todo o dorso e laterais',
          details: 'Fitas de compressão laterais com fivelas, barrigueira acolchoada removível e tira peitoral',
          recommendedMaterials: ['Neoprene & Ballistic Nylon / Kevlar', 'Nylon Webbing'],
          hardware: ['Side-Release Buckle and Tri-Glide', 'Quick-Release Buckle', 'Aquaguard Waterproof Sealed Zipper'],
          styles: ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Techwear (Funcionalidade urbana futurista)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Gorpcore (Outdoor técnico no cotidiano)']
        },
        {
          name: 'Mochila de Trekking / Outdoor de Expedição',
          image: 'assets/wardrobe/bags/mochila_trekking_outdoor.jpg',
          cut: 'Silhueta vertical alongada com armação interna de sustentação e tampa superior ajustável',
          details: 'Barrigueira ergonômica espessa, bolsos laterais para garrafas com elástico e porta-bastões',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Nylon Webbing'],
          hardware: ['Side-Release Buckle and Tri-Glide', 'Plastic Cord Lock / Tanka Stopper', 'Nylon Coil Zipper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)']
        },
      { name: 'Straw Basket Tote', image: 'assets/wardrobe/bags/straw_basket_tote.jpg', cut: '', details: '', recommendedMaterials: ['Woven Straw / Raffia', 'Smooth Leather'], hardware: [], styles: ['Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Cottage Lolita'] },
      { name: 'Coffin-Shaped Chain Bag', image: 'assets/wardrobe/bags/coffin_shaped_chain_bag.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Faux Leather', 'Cotton Velvet'], hardware: ['Silver Curb Chain', 'Chrome Metal Zipper', 'Lobster Clasp and Extender Chain'], styles: ['Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Gothic Lolita'] },
      { name: 'Charm-Covered Tote Bag', image: 'assets/wardrobe/bags/charm_covered_tote_bag.jpg', cut: '', details: '', recommendedMaterials: ['Heavy Canvas', 'Medium-Wash Denim'], hardware: ['Phone Strap Lanyard Loop', 'Lobster Clasp and Extender Chain', 'Nickel Press Studs'], styles: ['Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)'] },
      { name: 'Kawaii Mini Backpack with Charms', image: 'assets/wardrobe/bags/kawaii_mini_backpack_with_charms.jpg', cut: '', details: '', recommendedMaterials: ['Faux Leather', 'Stretch Velour'], hardware: ['Gold-Tone Metal Zipper', 'Phone Strap Lanyard Loop', 'Strap Slides and Rings'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Larme Kei (Doçura moderna e melancólica)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Mizuiro (Tons de azul celeste suave com estética doce)'] },
      { name: 'Mini Heart-Shaped Bag', image: 'assets/wardrobe/bags/mini_heart_shaped_bag.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Faux Leather'], hardware: ['Silver Heart-Shaped Buckle', 'Gold Chains', 'Gold-Tone Metal Zipper'], styles: ['Lovecore (Corações, tons de rosa/vermelho & romance)', 'Y2K (Futurismo pop anos 2000)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Dollette (Estilo boneca com acabamento polido)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Larme Kei (Doçura moderna e melancólica)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'McBling', 'Gothic Lolita'] },
      { name: 'Recycled Patchwork Tote', image: 'assets/wardrobe/bags/recycled_patchwork_tote.jpg', cut: '', details: '', recommendedMaterials: ['Patchwork Cotton', 'Medium-Wash Denim', 'Heavy Canvas'], hardware: [], styles: ['Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Cabincore'] },
      { name: 'Beaded Evening Clutch', image: 'assets/wardrobe/bags/beaded_evening_clutch.jpg', cut: '', details: '', recommendedMaterials: ['Glass Seed Beads', 'Silk Satin', 'Crystal Rhinestones'], hardware: ['Turn-Lock & Kiss-Lock Bag Clasp', 'Gold Chains'], styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)'] },
      { name: 'Fringed Suede Saddle Bag', image: 'assets/wardrobe/bags/fringed_suede_saddle_bag.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Tooled Leather'], hardware: ['Pin Buckle and Strap Keeper', 'Antique Brass Buttons'], styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Forestcore (Tons de musgo, casacos quentes & exploração)'] },
      { name: 'Holographic Mini Bag', image: 'assets/wardrobe/bags/holographic_mini_bag.jpg', cut: '', details: '', recommendedMaterials: ['Holographic / Iridescent PVC Vinyl', 'Metallic-Coated Stretch'], hardware: ['Chrome Metal Zipper', 'Silver Curb Chain', 'Strap Slides and Rings'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)'] },
      { name: 'Structured Leather Doctor Bag', image: 'assets/wardrobe/bags/structured_leather_doctor_bag.jpg', cut: '', details: '', recommendedMaterials: ['Saffiano / Pebbled Textured Leather', 'Smooth Leather'], hardware: ['Turn-Lock & Kiss-Lock Bag Clasp', 'Pin Buckle and Strap Keeper'], styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Business Casual (Chinos, blazers & formal despojado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)'] },
      { name: 'Bow-Trimmed Mini Shoulder Bag', image: 'assets/wardrobe/bags/bow_trimmed_mini_shoulder_bag.jpg', cut: '', details: '', recommendedMaterials: ['Faux Leather', 'Silk Satin'], hardware: ['Satin Ribbon Ties', 'Gold-Tone Metal Zipper'], styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Blokette (Camisa esportiva com toques delicados)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Mizuiro (Tons de azul celeste suave com estética doce)'] },
      { name: 'Charm-Decorated School Satchel', image: 'assets/wardrobe/bags/charm_decorated_school_satchel.jpg', cut: '', details: '', recommendedMaterials: ['Faux Leather', 'Smooth Leather'], hardware: ['Pin Buckle and Strap Keeper', 'Phone Strap Lanyard Loop', 'D-Ring and Roller Buckle'], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Preppy (Universitário clássico & esportivo)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Blokette (Camisa esportiva com toques delicados)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)'] },
      { name: 'Leather Satchel Briefcase', image: 'assets/wardrobe/bags/leather_satchel_briefcase.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Saffiano / Pebbled Textured Leather'], hardware: ['Pin Buckle and Strap Keeper', 'D-Ring and Roller Buckle'], styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Preppy (Universitário clássico & esportivo)', 'Business Casual (Chinos, blazers & formal despojado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)'] },
      { name: 'Slouchy Hobo Bag', image: 'assets/wardrobe/bags/slouchy_hobo_bag.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Smooth Leather'], hardware: ['Chrome Metal Zipper', 'Strap Slides and Rings'], styles: ['Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scumbro (Mix irreverente de estampas e streetwear)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Normcore (Básico, neutro & despretensioso)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)'] },
      { name: 'Woven Raffia Bucket Bag', image: 'assets/wardrobe/bags/woven_raffia_bucket_bag.jpg', cut: '', details: '', recommendedMaterials: ['Woven Straw / Raffia', 'Smooth Leather'], hardware: ['Drawstring Cord with Metal Aglets'], styles: ['Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)'] },
      { name: 'Nylon Baguette Shoulder Bag', image: 'assets/wardrobe/bags/nylon_baguette_shoulder_bag.jpg', cut: '', details: '', recommendedMaterials: ['Waterproof Ripstop Nylon', 'Quick-Dry Polyester'], hardware: ['Chrome Metal Zipper', 'Strap Slides and Rings'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Y2K (Futurismo pop anos 2000)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'McBling (Veludo, strass & logos 2000s)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)'] },
      { name: 'Quilted Chain-Strap Bag', image: 'assets/wardrobe/bags/quilted_chain_strap_bag.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Faux Leather'], hardware: ['Gold Chains', 'Turn-Lock & Kiss-Lock Bag Clasp'], styles: ['Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Office Siren (Corporativo sensual & estruturado)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'McBling'] },
      { name: 'Quilted Puffer Belt Bag', image: 'assets/wardrobe/bags/quilted_puffer_belt_bag.jpg', cut: '', details: '', recommendedMaterials: ['Padded Quilted Nylon', 'Waterproof Ripstop Nylon'], hardware: ['Quick-Release Buckle', 'Nylon Coil Zipper'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Techwear (Funcionalidade urbana futurista)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Blokecore (Camisas retrô & casual britânico)'] },
      { name: 'Waterproof Dry Bag', image: 'assets/wardrobe/bags/waterproof_dry_bag.jpg', cut: '', details: '', recommendedMaterials: ['Coated Polyethylene', 'Waterproof Ripstop Nylon'], hardware: ['Side-Release Buckle and Tri-Glide', 'Quick-Release Buckle'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)'] },
      { name: 'Bio-Hazard Utility Pouch', image: 'assets/wardrobe/bags/bio_hazard_utility_pouch.jpg', cut: '', details: '', recommendedMaterials: ['Coated Polyethylene', 'Nylon Webbing', 'Waterproof Ripstop Nylon'], hardware: ['Quick-Release Buckle', 'Nylon Coil Zipper', 'Hook-and-Loop Fastener Tape'], styles: ['Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)'] },
      { name: 'Canvas Knife Roll Bag', image: 'assets/wardrobe/bags/canvas_knife_roll_bag.jpg', cut: '', details: '', recommendedMaterials: ['Heavy Canvas', 'Smooth Leather'], hardware: ['Pin Buckle and Strap Keeper', 'Copper Rivets and Burrs'], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
      { name: 'Yoga Mat Carrier Tote', image: 'assets/wardrobe/bags/yoga_mat_carrier_tote.jpg', cut: '', details: '', recommendedMaterials: ['Heavy Canvas', 'Nylon Webbing'], hardware: ['Strap Slides and Rings', 'Nylon Coil Zipper'], styles: ['Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)'] },
        {
          name: 'Bolsa Tote Estruturada de Couro Minimalista (Work Tote)',
          image: 'assets/wardrobe/bags/minimalist_structured_leather_work_tote.jpg',
          cut: 'Retangular estruturada com alças longas de ombro',
          details: 'Couro liso fosco marrom-café sem logotipos com zíper superior discreto',
          recommendedMaterials: ['Matte Calfskin Leather'],
          hardware: ['Concealed Top Zipper'],
          styles: ['Quiet Luxury', 'Corporate Chic', 'Clean Girl', 'Business Casual']
        },
        {
          name: 'Bolsa Carteiro de Couro Envelhecido / Lona Encerada',
          image: 'assets/wardrobe/bags/waxed_canvas_leather_satchel_bag.jpg',
          cut: 'Tiracolo retangular rústica com aba frontal',
          details: 'Lona encerada oliva e couro envelhecido com fivelas de latão antigo',
          recommendedMaterials: ['Waxed Canvas', 'Distressed Leather'],
          hardware: ['Antique Brass Buckles'],
          styles: ['Mori Kei', 'Cabincore', 'Forestcore', 'Goblincore']
        },
        {
          name: 'Bolsa Rígida Baú / Geométrica Anos 60',
          image: 'assets/wardrobe/bags/mod_60s_white_patent_box_handbag.jpg',
          cut: 'Pequena estruturada com alça única arqueada',
          details: 'Couro verniz branco brilhante com fecho prateado geométrico',
          recommendedMaterials: ['White Patent Leather'],
          hardware: ['Silver Clasp'],
          styles: ['Mod 60s', 'Space Age', 'Pin-Up']
        },
        {
          name: 'Bolsa Estruturada de Couro Liso (Equestrian Saddle)',
          image: 'assets/wardrobe/bags/equestrian_cognac_smooth_saddle_bag.jpg',
          cut: 'Tiracolo de sela arredondada estruturada sem franjas',
          details: 'Couro liso conhaque polido com fivela dourada estilo estribo',
          recommendedMaterials: ['Polished Calfskin Leather'],
          hardware: ['Gold Stirrup Buckle'],
          styles: ['Equestrian', 'Old Money', 'Quiet Luxury']
        },
        {
          name: 'Bolsa / Acessório de Confeito & Doces (Candycore)',
          image: 'assets/wardrobe/bags/candycore_pastel_lollipop_crossbody_bag.jpg',
          cut: 'Redonda temática em formato de bala/pirulito',
          details: 'Verniz pastel rosa e menta em espiral com alça de corrente prateada',
          recommendedMaterials: ['Glossy Faux Patent'],
          hardware: ['Silver Chain Strap', 'Top Zipper'],
          styles: ['Candycore', 'Decora Kei']
        },
    ]
    },

    outerwear: {
      id: 'outerwear',
      label: 'Casacos & Jaquetas (Outerwear)',
      icon: '🧥',
      order: 5,
      desc: 'Camada de proteção externa que define a silhueta principal e o volume.',
      items: [

        // ── FAMILY A: Casuais e Urbanas ─────────────────────────────────────

        // == BOMBERS ==
        {
          name: 'Bomber MA-1 Militar Clássico',
          image: 'assets/wardrobe/outerwear/bomber_ma1_militar.jpg',
          cut: 'Tronco reto e volumoso, comprimento curto na cintura, ombros arredondados',
          details: 'Gola, punhos e barra em malha canelada (rib knit), zíper metálico central reforçado, bolso utilitário com zíper na manga esquerda, bolsos frontais com botão de pressão',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Fine-Gauge Rib Knit'],
          hardware: ['Heavy-Duty M8 Metal Zipper', 'Nickel Press Studs'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Skater (Largo, confortável & streetwear)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)']
        },
        {
          name: 'Bomber Satin Acetinado Y2K',
          image: 'assets/wardrobe/outerwear/bomber_satin_y2k.jpg',
          cut: 'Caimento leve e maleável, volume moderado, comprimento na cintura',
          details: 'Ribana contrastante com tiras ou listras, zíper metálico fino, bordados nas costas ou peito',
          recommendedMaterials: ['Silk Satin', 'Cotton Satin', 'Fine-Gauge Rib Knit'],
          hardware: ['Chrome Metal Zipper', 'Nylon Coil Zipper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Skater (Largo, confortável & streetwear)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)']
        },
        {
          name: 'Bomber Oversized Streetwear',
          image: 'assets/wardrobe/outerwear/bomber_oversized_streetwear.jpg',
          cut: 'Amplo oversized com ombros drop shoulder, mangas volumosas, comprimento ligeiramente alongado',
          details: 'Ribana larga e reforçada, puxadores de zíper exagerados, bolsos cargo ou utilitários extra, franzidos acentuados nas costuras das mangas',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Heavy Canvas', 'Fine-Gauge Rib Knit'],
          hardware: ['Heavy-Duty M8 Metal Zipper', 'Hook-and-Loop Fastener Tape'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Normcore (Básico, neutro & despretensioso)']
        },
        {
          name: 'Bomber de Couro Elegante (Leather Bomber)',
          image: 'assets/wardrobe/outerwear/bomber_couro_elegante.jpg',
          cut: 'Volume moderado a levemente solto, caimento pesado e estruturado',
          details: 'Gola e barra de ribana em couro ou malha elástica encorpada, zíper metálico escovado, bolsos laterais embutidos (welt pockets)',
          recommendedMaterials: ['Smooth Leather', 'Suede', 'Faux Leather'],
          hardware: ['Chrome Metal Zipper'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)']
        },

        // == DENIM / TRUCKER ==
        {
          name: 'Jaqueta Jeans Trucker Clássica (Classic Trucker)',
          image: 'assets/wardrobe/outerwear/jeans_trucker_classica.jpg',
          cut: 'Reta regular fit, comprimento na linha do quadril/cintura, caimento firme',
          details: 'Bolsos de peito com lapela e botão, recortes verticais frontais, pespontos aparentes em linha ocre, ajustadores com botão na barra traseira',
          recommendedMaterials: ['Dark-Wash Denim', 'Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Americana (Denim clássico, jaquetas bomber & camisas western)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Normcore (Básico, neutro & despretensioso)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Bloomcore']
        },
        {
          name: 'Jaqueta Jeans Cropped Y2K (Cropped Trucker)',
          image: 'assets/wardrobe/outerwear/jeans_cropped_y2k.jpg',
          cut: 'Curta cropped terminando acima ou na linha do umbigo, caimento boxy ou ajustado',
          details: 'Barra desfiada ou crua, lapelas de bolso reduzidas, botões metálicos menores',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'McBling']
        },
        {
          name: 'Jaqueta Jeans Oversized Grunge',
          image: 'assets/wardrobe/outerwear/jeans_oversized_grunge.jpg',
          cut: 'Ampla oversized com ombros caídos, mangas largas e compridas, cava profunda',
          details: 'Costuras duplas bem demarcadas, bolsos utilitários frontais ampliados, caimento reto e rígido nas costas',
          recommendedMaterials: ['Medium-Wash Denim', 'Dark-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Normcore (Básico, neutro & despretensioso)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Indie Sleaze', 'Skater']
        },
        {
          name: 'Jaqueta Jeans Distressed Punk (Acid Wash)',
          image: 'assets/wardrobe/outerwear/jeans_distressed_punk.jpg',
          cut: 'Reta ou oversized com caimento desgastado',
          details: 'Bordas desfiadas na gola e punhos, rasgos expostos com ou sem forro interno, manchas de tinta ou lavagem ácida bleached',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Silver Curb Chain', 'Steel Safety Pins'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Skate Punk']
        },
        {
          name: 'Jaqueta Jeans Customizada com Patches (Embellished Denim)',
          image: 'assets/wardrobe/outerwear/jeans_customizada_patches.jpg',
          cut: 'Reta ou oversized funcionando como tela para personalizações',
          details: 'Aplicação de patches bordados, tachas metálicas (studs), pins, correntes, bordados florais ou pinturas manuais nas costas',
          recommendedMaterials: ['Medium-Wash Denim', 'Dark-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Pyramid Studs', 'Silver Curb Chain', 'Chenille Patches & Enamel Pins'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Skate Punk', 'Cluttercore']
        },

        // == BIKER / PERFECTO ==
        {
          name: 'Jaqueta Biker Perfecto Clássica',
          image: 'assets/wardrobe/outerwear/biker_perfecto_classica.jpg',
          cut: 'Curta e ajustada ao tronco (fitted), caimento pesado e estruturado',
          details: 'Fechamento frontal por zíper diagonal assimétrico, lapelas largas com botões de pressão metálicos, cinto integrado na barra inferior com fivela, ombreiras com dragonas, zíperes funcionais nos punhos',
          recommendedMaterials: ['Smooth Leather'],
          hardware: ['Heavy-Duty M8 Metal Zipper', 'Nickel Press Studs', 'D-Ring and Roller Buckle'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Indie Sleaze', 'Texture Mixing', 'Brat']
        },
        {
          name: 'Jaqueta Biker Minimalista (Minimal Biker)',
          image: 'assets/wardrobe/outerwear/biker_minimalista.jpg',
          cut: 'Ajustada a reta com linhas limpas sem excesso de volume',
          details: 'Zíper assimétrico discreto, gola limpa ou lapelas pequenas sem botões de pressão, ausência de cinto e tachas, bolsos embutidos',
          recommendedMaterials: ['Smooth Leather', 'Suede'],
          hardware: ['Chrome Metal Zipper'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)']
        },
        {
          name: 'Jaqueta Biker Cropped Envernizada Y2K',
          image: 'assets/wardrobe/outerwear/biker_cropped_envernizada.jpg',
          cut: 'Extremamente curta (abaixo do peito ou na cintura alta), mangas bem ajustadas',
          details: 'Cinto curto ou fivelas laterais ornamentais, hardware metálico reluzente, zíperes de destaque',
          recommendedMaterials: ['Patent Leather', 'Metallic-Coated Stretch'],
          hardware: ['Chrome Metal Zipper', 'Pin Buckle and Strap Keeper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'McBling']
        },
        {
          name: 'Jaqueta Biker Oversized Dark (Distressed Leather)',
          image: 'assets/wardrobe/outerwear/biker_oversized_dark.jpg',
          cut: 'Ombreiras exageradas, corte amplo, tronco e mangas volumosos',
          details: 'Lapelas oversized caindo sobre os ombros, zíperes grossos estilo industrial, tiras e fivelas largas',
          recommendedMaterials: ['Smooth Leather', 'Faux Leather'],
          hardware: ['Heavy-Duty M8 Metal Zipper', 'D-Ring and Roller Buckle', 'Pin Buckle and Strap Keeper'],
          styles: ['Street Goth (Sobreposição escura & botas pesadas)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },

        // == VARSITY ==
        {
          name: 'Jaqueta Varsity / Letterman Tradicional',
          image: 'assets/wardrobe/outerwear/varsity_tradicional.jpg',
          cut: 'Tronco reto, comprimento na cintura, mangas arredondadas de caimento firme',
          details: 'Fechamento por botões de pressão metálicos, ribana listrada na gola/punhos/barra, grandes letras felpudas em ponto chenille aplicadas no peito, números nas mangas',
          recommendedMaterials: ['Molded Wool Felt', 'Smooth Leather', 'Fine-Gauge Rib Knit'],
          hardware: ['Nickel Press Studs', 'Chenille Patches & Enamel Pins'],
          styles: ['Preppy (Universitário clássico & esportivo)', 'Americana (Denim clássico, jaquetas bomber & camisas western)']
        },
        {
          name: 'Jaqueta Varsity Monocromática Streetwear',
          image: 'assets/wardrobe/outerwear/varsity_monocromatica.jpg',
          cut: 'Reta ou ligeiramente boxy, proporções equilibradas',
          details: 'Ribana lisa sem listras, botões na mesma cor do tecido, sem letras ou símbolos chamativos — apenas bordados tom sobre tom discretos',
          recommendedMaterials: ['Wool-Blend Suiting', 'Cotton Twill', 'Fine-Gauge Rib Knit'],
          hardware: ['Nickel Press Studs'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)']
        },
        {
          name: 'Jaqueta Varsity Oversized Hip-Hop',
          image: 'assets/wardrobe/outerwear/varsity_oversized_hiphop.jpg',
          cut: 'Ampla com ombros bem caídos, mangas extra longas e volumosas',
          details: 'Patches de grande escala cobrindo frente, costas e mangas, ribanas grossas e elásticas',
          recommendedMaterials: ['Faux Leather', 'Molded Wool Felt', 'Fine-Gauge Rib Knit'],
          hardware: ['Nickel Press Studs', 'Chenille Patches & Enamel Pins'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'K-Fashion Streetwear']
        },
        {
          name: 'Jaqueta Varsity Kawaii Decorada',
          image: 'assets/wardrobe/outerwear/varsity_kawaii_decorada.jpg',
          cut: 'Varia entre cropped e oversized com proporções lúdicas',
          details: 'Patches de personagens e mascotes, elementos florais, frases bordadas, ribana colorida, máximo de personalização visual',
          recommendedMaterials: ['Silk Satin', 'Fine-Gauge Rib Knit', 'Cotton Satin'],
          hardware: ['Nickel Press Studs', 'Chenille Patches & Enamel Pins'],
          styles: ['Harajuku Street (Mix criativo individual sem limites visuais)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Decora Kei']
        },

        // == HARRINGTON ==
        {
          name: 'Harrington Clássica Mod',
          image: 'assets/wardrobe/outerwear/harrington_classica_mod.jpg',
          cut: 'Comprimento na cintura, corte reto ajustado nas extremidades',
          details: 'Gola em pé ajustável por dois botões, fecho por zíper central, bolsos laterais inclinados com lapela, pala traseira umbrella back yoke, forro interno em xadrez tartan',
          recommendedMaterials: ['Water-Resistant Cotton Gabardine', 'Tartan Wool'],
          hardware: ['Chrome Metal Zipper', 'Nickel Press Studs'],
          styles: ['Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Blokecore']
        },
        {
          name: 'Harrington Boxy Minimalista Streetwear',
          image: 'assets/wardrobe/outerwear/harrington_boxy_minimalista.jpg',
          cut: 'Curta e quadrada (boxy), largura ampla no peito, ombros caídos drop shoulder',
          details: 'Linhas puras, zíper metálico aparente, gola simplificada, punhos elásticos mínimos',
          recommendedMaterials: ['Cotton Twill', 'Tropical Wool (Super 120s)'],
          hardware: ['Chrome Metal Zipper', 'Metal Eyelets and Laces'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Streetwear Japonês']
        },
        {
          name: 'Harrington Color-block Retrô Sportswear',
          image: 'assets/wardrobe/outerwear/harrington_colorblock_retro.jpg',
          cut: 'Reta com caimento esportivo leve',
          details: 'Divisão de recortes geométricos no tronco e mangas em cores contrastantes, zíper de plástico contrastante, forro de rede (mesh)',
          recommendedMaterials: ['Crinkle / Tactel Nylon', 'Athletic Mesh'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Color Blocking']
        },

        // ── FAMILY B: Utilitárias, Militares e Funcionais ───────────────────

        // == FIELD JACKET ==
        {
          name: 'Field Jacket Militar M-65 Clássica',
          image: 'assets/wardrobe/outerwear/field_m65_militar.jpg',
          cut: 'Comprimento até a coxa/quadril, corte reto, ajustável no quadril e cintura por cordões internos',
          details: '4 bolsos frontais de fole grandes com lapela e botão de pressão, gola alta com capuz retrátil oculto, carcela cobrindo o zíper central, dragonas nos ombros, ajustes de velcro nos punhos',
          recommendedMaterials: ['Cotton Twill', 'Heavy Canvas'],
          hardware: ['Nickel Press Studs', 'Hook-and-Loop Fastener Tape', 'Chrome Metal Zipper'],
          styles: ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Streetwear Japonês']
        },
        {
          name: 'Field Jacket Gorpcore Técnica',
          image: 'assets/wardrobe/outerwear/field_gorpcore_tecnica.jpg',
          cut: 'Reta com espaço para articulação dos braços e sobreposição de camadas',
          details: 'Zíperes selados/estanques, bolsos corte laser com fole expansível, cordões elásticos externos com puxadores técnicos, gola anatômica',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Black Technical Ripstop 3L'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Plastic Cord Lock / Tanka Stopper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)']
        },
        {
          name: 'Field Jacket Techwear Angular',
          image: 'assets/wardrobe/outerwear/field_techwear_angular.jpg',
          cut: 'Corte geométrico com silhueta modular e angular',
          details: 'Bolsos modulares removíveis (sistema MOLLE/PALS), tiras táticas ajustáveis, fechos magnéticos Fidlock, bolsos ocultos com zíper invisível',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Black Technical Ripstop 3L'],
          hardware: ['Magnetic Fidlock Snap Buckle', 'Concealed Invisible Zipper', 'Quick-Release Buckle'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },
        {
          name: 'Field Jacket Soft Workwear Heritage',
          image: 'assets/wardrobe/outerwear/field_soft_workwear.jpg',
          cut: 'Relaxada e amaciada pelo uso frequente',
          details: 'Bolsos frontais sem fole exagerado, botões de massa ou madeira, sem dragonas nos ombros, aspecto lavado e envelhecido',
          recommendedMaterials: ['Heavy Canvas', 'Cotton Twill'],
          hardware: ['Matte Horn & Resin Suit Buttons', 'Natural Wooden Buttons'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)']
        },

        // == CHORE JACKET ==
        {
          name: 'Chore Jacket Workwear Clássica (French Workwear)',
          image: 'assets/wardrobe/outerwear/chore_workwear_classica.jpg',
          cut: 'Completamente reta sem cintura marcada, caimento estruturado e seco',
          details: '3 a 4 bolsos aplicados (patch pockets) retos sem aba, gola de camisa simples, fechamento por botões de massa duros, costuras duplas reforçadas',
          recommendedMaterials: ['Heavy Canvas', 'Dark-Wash Denim', 'Cotton Twill'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Skater']
        },
        {
          name: 'Chore Jacket Japanese Workwear (Sashiko)',
          image: 'assets/wardrobe/outerwear/chore_japanese_sashiko.jpg',
          cut: 'Ligeiramente ampla com caimento fluido e artesanal',
          details: 'Técnica Sashiko (algodão acolchoado com bordado estrutural), técnica Boro (remendos visíveis de tecidos vintage), costuras manuais em linha branca contrastante, sem metal',
          recommendedMaterials: ['Sashiko Quilted Indigo Cotton', 'Indigo Shibori Cotton'],
          hardware: ['Natural Wooden Buttons'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Streetwear Japonês']
        },
        {
          name: 'Chore Jacket Gorpcore Híbrida',
          image: 'assets/wardrobe/outerwear/chore_gorpcore_hibrida.jpg',
          cut: 'Reta com corte anatômico nos ombros',
          details: 'Bolsos aplicados com fechamento por zíperes selados ou velcro tático, argolas em D-rings para prender utensílios',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Cotton Twill'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Hook-and-Loop Fastener Tape', 'D-Ring and Roller Buckle'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)']
        },
        {
          name: 'Chore Jacket Minimalista Contemporânea',
          image: 'assets/wardrobe/outerwear/chore_minimalista.jpg',
          cut: 'Linhas retas puras com caimento perfeito e estruturado',
          details: 'Bolsos embutidos ou de corte invisível, botões ocultos por carcela limpa, acabamento editorial',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Wool-Blend Crepe', 'Washed Linen'],
          hardware: ['Hidden Magnetic Snap Closures'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Dark Academia (Acadêmico vintage & sombrio)']
        },

        // == PARKA ==
        {
          name: 'Parka Military Fishtail (M-51 Mod)',
          image: 'assets/wardrobe/outerwear/parka_fishtail_m51.jpg',
          cut: 'Longa até a metade da coxa ou joelho, silhueta ampla tipo envelope',
          details: 'Barra traseira bipartida alongada com cordão (fishtail), capuz amplo integrado, cordão ajustável na cintura e barra, bolsos frontais inclinados com lapela',
          recommendedMaterials: ['Cotton Poplin', 'Cotton Twill'],
          hardware: ['Nickel Press Studs', 'Chrome Metal Zipper', 'Drawstring Cord with Metal Aglets'],
          styles: ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Blokecore', 'Streetwear Japonês']
        },
        {
          name: 'Parka de Expedição Polar (Expedition Parka)',
          image: 'assets/wardrobe/outerwear/parka_expedicao_polar.jpg',
          cut: 'Volumosa, longa e robusta, projetada para cobrir múltiplas camadas térmicas',
          details: 'Gola alta integrada a capuz técnico com borda de pelúcia sintética, bolsos aquecedores de mão no peito, bolsos cargo inferiores, detalhes refletivos',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Faux Fur / Plush', 'Padded Quilted Nylon'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Quick-Release Buckle', 'Plastic Cord Lock / Tanka Stopper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)']
        },
        {
          name: 'Parka Minimalista Urbana (Quiet Luxury)',
          image: 'assets/wardrobe/outerwear/parka_minimalista_urbana.jpg',
          cut: 'Longa e reta com caimento fluido e elegante',
          details: 'Ausência de costuras externas visíveis, zíper e cordões completamente ocultos por carcela contínua, gola alta estruturada com capuz embutido',
          recommendedMaterials: ['Peach-Skin Matte Microfiber'],
          hardware: ['Hidden Magnetic Snap Closures', 'Concealed Invisible Zipper'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Business Casual (Chinos, blazers & formal despojado)', 'Clean Girl']
        },
        {
          name: 'Parka Fashion Oversized Experimental',
          image: 'assets/wardrobe/outerwear/parka_fashion_experimental.jpg',
          cut: 'Silhueta exagerada super oversized ou com formas assimétricas',
          details: 'Zíperes gigantes decorativos, tiras suspensas, fivelas de plástico colorido, capuzes removíveis desproporcionais',
          recommendedMaterials: ['Holographic / Iridescent PVC Vinyl', 'Iridescent Organza', 'Waterproof Ripstop Nylon'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)']
        },

        // == SHELL / WINDBREAKER ==
        {
          name: 'Corta-Vento Retrô Colorblock 80s/90s',
          image: 'assets/wardrobe/outerwear/cortavento_retro_colorblock.jpg',
          cut: 'Leve e levemente volumoso no tronco com barra elástica na cintura',
          details: 'Recortes em formato de V ou faixas diagonais, zíper frontal meio-corpo (anorak) ou completo, forro de tela (mesh), punhos e barra com elástico apertado',
          recommendedMaterials: ['Crinkle / Tactel Nylon', 'Athletic Mesh'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Plastic Cord Lock / Tanka Stopper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Fairy Kei', 'Color Blocking']
        },
        {
          name: 'Shell Técnica Gorpcore 3L (Hardshell)',
          image: 'assets/wardrobe/outerwear/shell_gorpcore_3l.jpg',
          cut: 'Corte ergonômico articulado com mangas pré-curvadas para movimento',
          details: 'Capuz ajustável com viseira rígida, zíperes de ventilação sob as axilas (pit zips), costuras 100% seladas por fita térmica, cordões de ajuste com freios de plástico',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Black Technical Ripstop 3L'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Plastic Cord Lock / Tanka Stopper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Gymcore (Moletons oversized, faixas e roupas de treino)']
        },
        {
          name: 'Shell Techwear Assimétrica (Ninja Shell)',
          image: 'assets/wardrobe/outerwear/shell_techwear_assimetrica.jpg',
          cut: 'Assimétrica e angular com caimento ajustado ao corpo tático',
          details: 'Fechamento por zíper duplo assimétrico, gola ninja/máscara integrada à gola alta, tiras externas de transporte quando aberta',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Black Technical Ripstop 3L'],
          hardware: ['Magnetic Fidlock Snap Buckle', 'Aquaguard Waterproof Sealed Zipper', 'D-Ring and Roller Buckle'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },
        {
          name: 'Shell Técnica Minimalista Athleisure',
          image: 'assets/wardrobe/outerwear/shell_tecnica_minimalista.jpg',
          cut: 'Clean e ajustada com leveza máxima',
          details: 'Bolsos corte a laser sem costura visível, zíperes invisíveis, ausência total de logotipos ou detalhes chamativos',
          recommendedMaterials: ['Nylon-Elastane Stretch', '3L Waterproof Hardshell (Gore-Tex)'],
          hardware: ['Concealed Invisible Zipper'],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)']
        },

        // ── FAMILY C: Acolchoadas, Macias e de Proteção Térmica ─────────────

        // == PUFFER JACKET ==
        {
          name: 'Puffer Curta Y2K (Short Puffer)',
          image: 'assets/wardrobe/outerwear/puffer_curta_y2k.jpg',
          cut: 'Curta na altura da cintura natural ou acima, gomos bem bufantes horizontais',
          details: 'Gomos horizontais largos, gola alta bem acolchoada sem capuz, barra com elástico ajustável',
          recommendedMaterials: ['Padded Quilted Nylon', 'Shiny Spandex'],
          hardware: ['Chrome Metal Zipper', 'Nickel Press Studs'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)']
        },
        {
          name: 'Puffer Oversized Streetwear (Edredom)',
          image: 'assets/wardrobe/outerwear/puffer_oversized_edredom.jpg',
          cut: 'Proporções extremas com silhueta edredom/casulo, mangas cobrindo as mãos',
          details: 'Gomos gigantescos, fecho por botões de pressão de grande escala além do zíper, bolsos internos profundos',
          recommendedMaterials: ['Padded Quilted Nylon', 'Coated Polyethylene'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Nickel Press Studs'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'K-Fashion Streetwear']
        },
        {
          name: 'Puffer Metalizada Futurista (Metallic Puffer)',
          image: 'assets/wardrobe/outerwear/puffer_metalizada_futurista.jpg',
          cut: 'Varia de cropped a reta com gomos médios',
          details: 'Zíperes contrastantes pretos, gola alta volumosa, forro interno preto, superfície altamente refletiva',
          recommendedMaterials: ['Metallic Foil-Coated Fabric', 'Holographic / Iridescent PVC Vinyl', 'Padded Quilted Nylon'],
          hardware: ['Heavy-Duty M8 Metal Zipper'],
          styles: ['Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)']
        },
        {
          name: 'Puffer Técnica de Expedição',
          image: 'assets/wardrobe/outerwear/puffer_tecnica_expedicao.jpg',
          cut: 'Reta cobrindo o quadril para retenção térmica máxima',
          details: 'Capuz acolchoado anatômico com ajuste facial, reforços de tecido áspero nos ombros contra desgaste de mochilas, bolsos térmicos',
          recommendedMaterials: ['Padded Quilted Nylon', 'Waterproof Ripstop Nylon'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Plastic Cord Lock / Tanka Stopper', 'Hook-and-Loop Fastener Tape'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)']
        },
        {
          name: 'Puffer Minimalista Escandinava',
          image: 'assets/wardrobe/outerwear/puffer_minimalista_escandinava.jpg',
          cut: 'Reta com caimento limpo e volume controlado',
          details: 'Gomos ocultos com acolchoamento interno sem pespontos externos visíveis, bolsos nas costuras laterais',
          recommendedMaterials: ['Peach-Skin Matte Microfiber', 'Padded Quilted Nylon'],
          hardware: ['Hidden Magnetic Snap Closures', 'Concealed Invisible Zipper'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Clean Girl']
        },

        // == QUILTED / MATELASSÊ ==
        {
          name: 'Jaqueta Matelassada Diamond Quilt Country',
          image: 'assets/wardrobe/outerwear/quilted_diamond_country.jpg',
          cut: 'Reta ou levemente acinturada, comprimento no quadril',
          details: 'Pespontos formando padrão de losangos regulares (diamonds), gola e vivos em veludo cotelê contrastante, fechamento por botões de pressão metálicos, bolsos aplicados frontais',
          recommendedMaterials: ['Padded Quilted Nylon', 'Wide-Wale Corduroy'],
          hardware: ['Nickel Press Studs'],
          styles: ['Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger']
        },
        {
          name: 'Sobretudo Matelassado Oversized (Quilted Coat)',
          image: 'assets/wardrobe/outerwear/quilted_oversized_coat.jpg',
          cut: 'Longa estilo sobretudo, ampla e fluida',
          details: 'Pespontos em grande escala (quadrados grandes ou ondas), fecho por amarrações ou botões ocultos, sem gola estruturada (gola V ou redonda)',
          recommendedMaterials: ['Padded Quilted Nylon', 'Washed Linen'],
          hardware: ['Drawstring Cord with Metal Aglets', 'Hidden Magnetic Snap Closures'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Dark Academia (Acadêmico vintage & sombrio)']
        },
        {
          name: 'Jaqueta Matelassada Cetim Y2K Boudoir',
          image: 'assets/wardrobe/outerwear/quilted_cetim_boudoir.jpg',
          cut: 'Curta e justa com gomos definidos',
          details: 'Costuras acolchoadas em padrões curvos ou corações, acentuando o brilho nas dobras do tecido, acabamento em debrum de cetim',
          recommendedMaterials: ['Silk Satin', 'Cotton Satin'],
          hardware: ['Chrome Metal Zipper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Coquette (Laços, rendas & romantismo delicado)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Princesscore']
        },
        {
          name: 'Jaqueta Matelassada Patchwork Boho',
          image: 'assets/wardrobe/outerwear/quilted_patchwork_boho.jpg',
          cut: 'Relaxada com caimento acolhedor e aconchegante',
          details: 'Retalhos de tecidos de algodão combinados em patchwork, pespontos manuais em ponto alinhavo, bordas rematadas com viés colorido, botões de madeira',
          recommendedMaterials: ['Quilted Patchwork', 'Patchwork Cotton'],
          hardware: ['Natural Wooden Buttons'],
          styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Mori Kei Romântico']
        },

        // == FLEECE / SHERPA ==
        {
          name: 'Fleece Técnico Gorpcore (Polartec)',
          image: 'assets/wardrobe/outerwear/fleece_tecnico_gorpcore.jpg',
          cut: 'Reta adaptada para ser usada como camada intermediária (mid-layer)',
          details: 'Painéis de nylon no peito e cotovelos para evitar abrasão, gola alta justa, zíper frontal com puxador de cordão, bolso de peito com zíper',
          recommendedMaterials: ['Grid Fleece', 'Waterproof Ripstop Nylon'],
          hardware: ['Nylon Coil Zipper', 'Drawstring Cord with Metal Aglets'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)']
        },
        {
          name: 'Sherpa Creme Cottagecore (Sherpa Jacket)',
          image: 'assets/wardrobe/outerwear/sherpa_creme_cottagecore.jpg',
          cut: 'Relaxada, fofinha e aconchegante com volume uniforme',
          details: 'Gola ampla dobrável ou gola alta macia, bolsos laterais quentes, forro em malha macia para conforto',
          recommendedMaterials: ['Sherpa Curly Fleece'],
          hardware: ['Natural Wooden Buttons', 'Nickel Press Studs'],
          styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Mori Kei Romântico']
        },
        {
          name: 'Fleece Colorido Estampado Y2K',
          image: 'assets/wardrobe/outerwear/fleece_colorido_y2k.jpg',
          cut: 'Oversized ou reta esportiva com volume uniforme',
          details: 'Vivo colorido ao redor da barra e zíper, gola alta marcante, fleece felpudo com estampa ou blocos de cor vibrantes',
          recommendedMaterials: ['Grid Fleece'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Decora Kei', 'Fairy Kei']
        },
        {
          name: 'Sherpa com Painéis de Sarja Workwear',
          image: 'assets/wardrobe/outerwear/sherpa_paineis_sarja.jpg',
          cut: 'Estruturada com corte utilitário e contraste de materiais',
          details: 'Corpo em Sherpa encaracolado pesado, gola, bolsos e palas em sarja de algodão rígida ou canvas, contraste marcante de texturas',
          recommendedMaterials: ['Sherpa Curly Fleece', 'Cotton Twill', 'Heavy Canvas'],
          hardware: ['Nickel Press Studs', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Farmcore (Macacões, jeans rústico & utilitário rural)']
        },

        // ── FAMILY D: Alfaiataria e Casacos Clássicos ───────────────────────

        // == BLAZER ==
        {
          name: 'Blazer de Alfaiataria Estruturado (Tailored Blazer)',
          image: 'assets/wardrobe/outerwear/blazer_alfaiataria_estruturado.jpg',
          cut: 'Estruturada e cintada (fitted waist) com ombros marcados por ombreiras',
          details: 'Lapela entalhada (notch) ou pontuda (peak), fecho por 1 ou 2 botões na cintura, bolsos embutidos com lapela, fenda traseira simples',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Water-Resistant Cotton Gabardine', 'Wool-Blend Crepe'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Clean Girl', 'Preppy']
        },
        {
          name: 'Blazer Oversized Andrógino',
          image: 'assets/wardrobe/outerwear/blazer_oversized_androgino.jpg',
          cut: 'Proporções masculinas exageradas com ombros largos caídos, comprimento cobrindo os quadris',
          details: 'Abotoamento simples, mangas largas permitindo dobras, estrutura interna leve para caimento desestruturado mas volumoso',
          recommendedMaterials: ['Donegal Tweed', 'Wool-Blend Suiting', 'Wool Houndstooth'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic', 'K-Fashion Streetwear']
        },
        {
          name: 'Blazer Cropped Contemporâneo',
          image: 'assets/wardrobe/outerwear/blazer_cropped_contemporaneo.jpg',
          cut: 'Barra cortada na linha da cintura ou abaixo do peito com ombros definidos',
          details: 'Corte reto na barra, lapelas bem delineadas, 1 botão único central',
          recommendedMaterials: ['Wool-Blend Suiting', 'Washed Linen', 'Wool-Blend Crepe'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Office Siren (Corporativo sensual & estruturado)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)']
        },
        {
          name: 'Blazer Double-Breasted de Poder',
          image: 'assets/wardrobe/outerwear/blazer_double_breasted_poder.jpg',
          cut: 'Estruturada com frente trespassada e grande presença no peito',
          details: 'Duas fileiras paralelas de botões (4 a 6 botões), lapelas pontudas (peak lapels) largas voltadas para cima, ombros bem estruturados',
          recommendedMaterials: ['Wool-Blend Suiting', 'Cotton Velvet'],
          hardware: ['Antique Brass Buttons', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Corporate Chic (Alfaiataria moderna & ternos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Office Siren (Corporativo sensual & estruturado)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)']
        },
        {
          name: 'Blazer Soft Desestruturado (Soft Blazer)',
          image: 'assets/wardrobe/outerwear/blazer_soft_desestruturado.jpg',
          cut: 'Desestruturado sem ombreiras nem entretela, caimento suave sobre o corpo',
          details: 'Bolsos aplicados simples, mangas fáceis de dobrar, sem forro interno, visual relaxado e intelectual',
          recommendedMaterials: ['Washed Linen', 'Cotton Twill'],
          hardware: ['Cloth-Covered Knot Buttons', 'Natural Wooden Buttons'],
          styles: ['Light Academia (Camisas claras, linho & tons suaves)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Business Casual (Chinos, blazers & formal despojado)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Clean Girl', 'Librarian Chic', '90s Minimalism', 'Monochrome']
        },

        // == TRENCH COAT ==
        {
          name: 'Trench Coat Clássico Bege (Gabardine Tradicional)',
          image: 'assets/wardrobe/outerwear/trench_classico_bege.jpg',
          cut: 'Alongado abaixo do joelho, corte reto acinturado por cinto do próprio tecido',
          details: 'Fechamento trespassado (double-breasted), lapelas largas, dragonas nos ombros, pala anti-chuva no peito e costas (storm flap), cinto com fivela em D-ring, tiras de ajuste nos punhos, forro xadrez',
          recommendedMaterials: ['Water-Resistant Cotton Gabardine', 'Waxed Cotton / Oilskin'],
          hardware: ['Matte Horn & Resin Suit Buttons', 'D-Ring and Roller Buckle'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Clean Girl', 'Librarian Chic', 'Sloane Ranger', '90s Minimalism', 'Monochrome']
        },
        {
          name: 'Trench Coat Oversized Fluido (Dramático)',
          image: 'assets/wardrobe/outerwear/trench_oversized_fluido.jpg',
          cut: 'Extremamente amplo, comprimento até o tornozelo, ombros caídos',
          details: 'Detalhes tradicionais ampliados (lapelas e palas gigantes), cinto extra longo para amarrações em nós soltos, silhueta dramática em movimento',
          recommendedMaterials: ['Water-Resistant Cotton Gabardine', 'Wool-Blend Crepe'],
          hardware: ['D-Ring and Roller Buckle', 'Nickel Press Studs'],
          styles: ['Street Goth (Sobreposição escura & botas pesadas)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Dark Academia (Acadêmico vintage & sombrio)']
        },
        {
          name: 'Trench Coat de Couro Dark (Leather Trench)',
          image: 'assets/wardrobe/outerwear/trench_couro_dark.jpg',
          cut: 'Longo, reto e estruturado com linhas rígidas dramáticas',
          details: 'Linhas rígidas, botões grandes cobertos de couro ou metálicos, reflexo forte à luz, visual icônico de poder',
          recommendedMaterials: ['Smooth Leather', 'Patent Leather', 'Faux Leather'],
          hardware: ['Black Jet Buttons', 'D-Ring and Roller Buckle'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Mob Wife']
        },
        {
          name: 'Trench Coat Cropped Urbano',
          image: 'assets/wardrobe/outerwear/trench_cropped_urbano.jpg',
          cut: 'Cortado na altura do quadril ou cintura mantendo os detalhes clássicos',
          details: 'Mantém as dragonas, lapelas e pala de chuva reduzidas ao formato compacto',
          recommendedMaterials: ['Water-Resistant Cotton Gabardine', 'Washed Linen'],
          hardware: ['Matte Horn & Resin Suit Buttons', 'D-Ring and Roller Buckle'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Office Siren (Corporativo sensual & estruturado)']
        },
        {
          name: 'Tech Trench Futurista Impermeável',
          image: 'assets/wardrobe/outerwear/trench_tech_impermeavel.jpg',
          cut: 'Reta, aerodinâmica e longa com silhueta minimalista funcional',
          details: 'Fivelas magnéticas no cinto e punhos, zíperes invisíveis e selados substituindo botões tradicionais, cortes a laser sem costuras',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Peach-Skin Matte Microfiber'],
          hardware: ['Magnetic Fidlock Snap Buckle', 'Aquaguard Waterproof Sealed Zipper'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)']
        },

        // == OVERCOAT / SOBRETUDO ==
        {
          name: 'Sobretudo de Alfaiataria Clássico (Tailored Overcoat)',
          image: 'assets/wardrobe/outerwear/sobretudo_alfaiataria_classico.jpg',
          cut: 'Corte preciso de alfaiataria, ajustado ao tronco, comprimento no joelho ou abaixo',
          details: 'Lapelas estruturadas, bolsos embutidos com aba, fenda central alta nas costas, fechamento por 3 botões',
          recommendedMaterials: ['Heavy Melton / Duffle Wool', 'Camel Wool Flannel'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Mob Wife']
        },
        {
          name: 'Sobretudo de Lã Oversized (Wool Coat)',
          image: 'assets/wardrobe/outerwear/sobretudo_la_oversized.jpg',
          cut: 'Amplo com ombros macios caídos e comprimento longo',
          details: 'Lapelas grandes, cavas profundas permitindo blusas grossas por baixo, botões grandes de osso ou madeira',
          recommendedMaterials: ['Donegal Tweed', 'Heavy Melton / Duffle Wool'],
          hardware: ['Matte Horn & Resin Suit Buttons', 'Natural Wooden Buttons'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Light Academia (Camisas claras, linho & tons suaves)']
        },
        {
          name: 'Wrap Coat Elegante (Casaco Robe Wrap)',
          image: 'assets/wardrobe/outerwear/wrap_coat_elegante.jpg',
          cut: 'Envolvente estilo roupão, sem abotoamento estruturado, ajustado apenas por cinto',
          details: 'Gola ampla fluida que se dobra suavemente sobre os ombros, cinto do próprio tecido para amarrar na cintura, caimento completamente fluido',
          recommendedMaterials: ['Camel Wool Flannel', 'Heavy Melton / Duffle Wool'],
          hardware: ['Pin Buckle and Strap Keeper'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Coquette (Laços, rendas & romantismo delicado)', 'Clean Girl', 'Balletcore', 'Gothic Lolita']
        },
        {
          name: 'Sobretudo Double-Breasted Militar (Peacoat)',
          image: 'assets/wardrobe/outerwear/sobretudo_peacoat_militar.jpg',
          cut: 'Reta e imponente com ombros bem marcados, comprimento até o joelho',
          details: 'Duas fileiras de botões metálicos ou encorpados, lapelas pontudas largas, abas de bolso estruturadas',
          recommendedMaterials: ['Heavy Melton / Duffle Wool'],
          hardware: ['Antique Brass Buttons', 'Black Jet Buttons'],
          styles: ['Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Corporate Chic (Alfaiataria moderna & ternos)']
        },
        {
          name: 'Cocoon Coat Esculpido Avant-Garde',
          image: 'assets/wardrobe/outerwear/cocoon_coat_esculpido.jpg',
          cut: 'Formato casulo (arredondado no tronco/quadril e afunilado na barra e ombros)',
          details: 'Costuras ovais e curvas tridimensionais, fecho oculto por carcela, gola limpa estruturada que mantém a forma',
          recommendedMaterials: ['Heavy Melton / Duffle Wool', 'Wool-Blend Crepe'],
          hardware: ['Hidden Magnetic Snap Closures'],
          styles: ['Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },

        // == DUFFLE COAT ==
        {
          name: 'Duffle Coat Tradicional Britânico',
          image: 'assets/wardrobe/outerwear/duffle_tradicional_britanico.jpg',
          cut: 'Comprimento médio coxa, corte reto e amplo',
          details: 'Fechos tipo alavanca (toggles) de madeira ou osso presos por alças de couro ou cordão, capuz amplo com ajuste de botão, pala reforçada nos ombros, dois grandes bolsos aplicados frontais',
          recommendedMaterials: ['Heavy Melton / Duffle Wool', 'Smooth Leather'],
          hardware: ['Duffle Coat Toggles & Leather Loops'],
          styles: ['Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Librarian Chic', 'Sloane Ranger']
        },
        {
          name: 'Duffle Coat Minimalista Contemporâneo',
          image: 'assets/wardrobe/outerwear/duffle_minimalista_contemporaneo.jpg',
          cut: 'Reta com linhas limpas e volume controlado',
          details: 'Toggles no mesmo tom do tecido com design simplificado, bolsos embutidos, sem capuz estruturado',
          recommendedMaterials: ['Heavy Melton / Duffle Wool'],
          hardware: ['Duffle Coat Toggles & Leather Loops'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)']
        },
        {
          name: 'Duffle Coat Kawaii Curto e Amplo',
          image: 'assets/wardrobe/outerwear/duffle_kawaii_curto.jpg',
          cut: 'Comprimento na cintura, corte bem amplo e solto com mangas largas',
          details: 'Toggles grandes em formato arredondado, mangas bem largas, capuz suave com enchimento leve',
          recommendedMaterials: ['Heavy Melton / Duffle Wool', 'Brushed Mohair-Blend Knit'],
          hardware: ['Duffle Coat Toggles & Leather Loops'],
          styles: ['Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei Romântico', 'Dollette', 'Shoujo Kei']
        },
        {
          name: 'Duffle Coat Oversized Dark Academia',
          image: 'assets/wardrobe/outerwear/duffle_oversized_dark_academia.jpg',
          cut: 'Comprimento longo até o joelho, tronco e capuz oversized',
          details: 'Capuz profundo cobrindo o rosto, toggles metálicos ou táticos industriais, lã fosca e densa',
          recommendedMaterials: ['Heavy Melton / Duffle Wool', 'Donegal Tweed'],
          hardware: ['Duffle Coat Toggles & Leather Loops'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Street Goth (Sobreposição escura & botas pesadas)']
        },
      { name: 'Sheer Organza Overcoat', image: 'assets/wardrobe/outerwear/sheer_organza_overcoat.jpg', cut: '', details: '', recommendedMaterials: ['Iridescent Organza', 'Chiffon'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Princesscore'] },
      { name: 'Faux Fur Chubby Coat', image: 'assets/wardrobe/outerwear/faux_fur_chubby_coat.jpg', cut: '', details: '', recommendedMaterials: ['Faux Fur / Plush'], hardware: ['Hook-and-Eye Closures'], styles: ['Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Indie Sleaze', 'McBling'] },
      { name: 'Pastel Quilted Cropped Coat', image: 'assets/wardrobe/outerwear/pastel_quilted_cropped_coat.jpg', cut: '', details: '', recommendedMaterials: ['Padded Quilted Nylon', 'Cotton Satin'], hardware: ['Pearl-Effect Buttons', 'Satin Ribbon Ties'], styles: ['Mizuiro (Tons de azul celeste suave com estética doce)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Larme Kei (Doçura moderna e melancólica)', 'Balletcore', 'Dollette', 'Decora Kei'] },
      { name: 'Holographic Windbreaker', image: 'assets/wardrobe/outerwear/holographic_windbreaker.jpg', cut: '', details: '', recommendedMaterials: ['Holographic / Iridescent PVC Vinyl', 'Coated Polyethylene'], hardware: ['Chrome Metal Zipper', 'Plastic Cord Lock / Tanka Stopper'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)'] },
      { name: 'Knitted Poncho Cape', image: 'assets/wardrobe/outerwear/knitted_poncho_cape.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit'], hardware: ['Natural Wooden Buttons'], styles: ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)'] },
      { name: 'Retro Insulated Ski Jacket', image: 'assets/wardrobe/outerwear/retro_insulated_ski_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Padded Quilted Nylon', 'Waterproof Ripstop Nylon'], hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Nickel Press Studs', 'Plastic Cord Lock / Tanka Stopper'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Y2K (Futurismo pop anos 2000)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)'] },
      { name: 'Yellow Oilskin Slicker', image: 'assets/wardrobe/outerwear/yellow_oilskin_slicker.jpg', cut: '', details: '', recommendedMaterials: ['Waxed Cotton / Oilskin', 'Coated Polyethylene'], hardware: ['Nickel Press Studs', 'Nylon Coil Zipper'], styles: ['Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'] },
      { name: 'Cropped Wool Peacoat Jacket', image: 'assets/wardrobe/outerwear/cropped_wool_peacoat_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Heavy Melton / Duffle Wool'], hardware: ['Antique Brass Buttons', 'Matte Horn & Resin Suit Buttons'], styles: ['Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Shoujo Kei'] },
      { name: 'Long Black Leather Duster', image: 'assets/wardrobe/outerwear/long_black_leather_duster.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Faux Leather'], hardware: ['Nickel Press Studs', 'Pin Buckle and Strap Keeper'], styles: ['Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Gothic Lolita'] },
      { name: 'Quilted Gilet Vest', image: 'assets/wardrobe/outerwear/quilted_gilet_vest.jpg', cut: '', details: '', recommendedMaterials: ['Padded Quilted Nylon', 'Waterproof Ripstop Nylon'], hardware: ['Nickel Press Studs', 'Nylon Coil Zipper'], styles: ['Sloane Ranger (Aristocracia clássica inglesa)', 'Preppy (Universitário clássico & esportivo)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Normcore (Básico, neutro & despretensioso)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Blokecore (Camisas retrô & casual britânico)'] },
      { name: 'Shearling Aviator Jacket', image: 'assets/wardrobe/outerwear/shearling_aviator_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Shearling', 'Smooth Leather'], hardware: ['Heavy-Duty M8 Metal Zipper', 'Pin Buckle and Strap Keeper'], styles: ['Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)'] },
      { name: 'Suede Fringe Jacket', image: 'assets/wardrobe/outerwear/suede_fringe_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Suede'], hardware: ['Nickel Press Studs'], styles: ['70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)'] },
      { name: 'Bouclé Tweed Jacket', image: 'assets/wardrobe/outerwear/boucle_tweed_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Bouclé Textured Tweed', 'Donegal Tweed'], hardware: ['Pearl-Effect Buttons', 'Antique Brass Buttons'], styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Light Academia (Camisas claras, linho & tons suaves)'] },
      { name: 'Waxed Cotton Barn Jacket', image: 'assets/wardrobe/outerwear/waxed_cotton_barn_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Waxed Cotton / Oilskin', 'Wide-Wale Corduroy'], hardware: ['Nickel Press Studs', 'Antique Brass Buttons'], styles: ['Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'] },
        {
          name: 'Colete Jeans Sem Mangas com Patches',
          image: 'assets/wardrobe/outerwear/patched_denim_cutoff_vest.jpg',
          cut: 'Corte reto sem mangas com cavas desfiadas à mão',
          details: 'Denim lavado com bolsos peitorais, botões metálicos, patches e pins',
          recommendedMaterials: ['Washed Denim'],
          hardware: ['Metal Shank Buttons', 'Enamel Pins'],
          styles: ['Skate Punk', 'Punk', 'Grunge']
        },
        {
          name: 'Jaqueta Full-Zip Camo / Hoodie Zíper Total',
          image: 'assets/wardrobe/outerwear/full_zip_camo_heavyweight_hoodie.jpg',
          cut: 'Moletom pesado estruturado com capuz integral',
          details: 'Algodão camuflado oliva com zíper duplo contínuo até o topo do capuz',
          recommendedMaterials: ['Heavyweight Loopback Fleece'],
          hardware: ['Two-Way Metal Zipper'],
          styles: ['Streetwear Japonês', 'Hypebeast', 'Streetwear']
        },
        {
          name: 'Casaco Animal Print (Leopardo / Onça)',
          image: 'assets/wardrobe/outerwear/leopard_print_faux_fur_coat.jpg',
          cut: 'Comprimento médio com lapela larga',
          details: 'Pele sintética densa estampada de leopardo com fecho oculto e forro acetinado',
          recommendedMaterials: ['Plush Faux Fur'],
          hardware: ['Concealed Hook-and-Eye'],
          styles: ['Mob Wife', 'Indie Sleaze', '80s Glam']
        },
        {
          name: 'Fraque Aristocrático / Tailcoat Gótico',
          image: 'assets/wardrobe/outerwear/gothic_velvet_aristocrat_tailcoat.jpg',
          cut: 'Acinturado curto na frente com caudas longas atrás',
          details: 'Veludo preto estruturado com lapelas pontudas e botões de filigrana',
          recommendedMaterials: ['Cotton Velvet'],
          hardware: ['Silver Filigree Buttons'],
          styles: ['Visual Kei', 'Romantic Goth', 'Ouji Fashion', 'Steampunk']
        },
        {
          name: 'Kimono / Caftan Leve de Crochê ou Gaze de Praia',
          image: 'assets/wardrobe/outerwear/boho_cream_crochet_beach_kimono.jpg',
          cut: 'Aberto fluido de mangas largas com franjas na barra',
          details: 'Crochê artesanal de algodão creme vazado com nós de franja',
          recommendedMaterials: ['Cotton Crochet'],
          hardware: [],
          styles: ['Beachcore', 'Coconut Girl', 'Coastal Cowgirl', 'Boho Chic']
        },
        {
          name: 'Suéter de Tricô Náutico Leve nos Ombros',
          image: 'assets/wardrobe/outerwear/coastal_cream_shoulder_drape_sweater.jpg',
          cut: 'Malha leve preparada com mangas dobradas nos ombros',
          details: 'Algodão e cashmere creme off-white de trama fina',
          recommendedMaterials: ['Cotton-Cashmere Knit'],
          hardware: [],
          styles: ['Coastal Grandmother', 'Preppy']
        },
        {
          name: 'Sobretudo Vitoriano / Capa Steampunk de Lã & Couro',
          image: 'assets/wardrobe/outerwear/steampunk_wool_leather_long_coat.jpg',
          cut: 'Sobretudo longo com pequena capa de ombro e cintura marcada',
          details: 'Lã pesada café e detalhes em couro com botões de latão envelhecido',
          recommendedMaterials: ['Heavy Wool', 'Leather Trim'],
          hardware: ['Antique Brass Gear Buttons'],
          styles: ['Steampunk', 'Romantic Goth', 'Visual Kei']
        },
        {
          name: 'Vestido / Casaco Trapézio Vinil Branco (Courrèges 60s)',
          image: 'assets/wardrobe/outerwear/space_age_white_vinyl_trapeze_coat.jpg',
          cut: 'Silhueta trapézio em A geométrica com recortes circulares',
          details: 'Vinil branco óptico brilhante com zíper frontal de argola O-ring',
          recommendedMaterials: ['Glossy Patent Vinyl'],
          hardware: ['Silver O-Ring Zipper'],
          styles: ['Space Age', 'Atompunk', 'Mod 60s']
        },
        {
          name: 'Jaqueta Bomber Retrô-Espacial (Turquesa/Prata 50s)',
          image: 'assets/wardrobe/outerwear/atompunk_turquoise_silver_bomber_jacket.jpg',
          cut: 'Bomber curta aerodinâmica de gola alta canelada',
          details: 'Vinil acetinado turquesa atômico e prata metálico com zíperes angulares',
          recommendedMaterials: ['Glossy Satin-Vinyl'],
          hardware: ['Silver Zippers'],
          styles: ['Atompunk', 'Vaporwave', 'Space Age']
        },
        {
          name: 'Casaco Spencer Curto / Pelisse Império',
          image: 'assets/wardrobe/outerwear/regency_velvet_spencer_cropped_jacket.jpg',
          cut: 'Jaquetinha curta terminando logo abaixo do busto',
          details: 'Veludo de algodão verde-esmeralda com gola alta e fechos alamares',
          recommendedMaterials: ['Cotton Velvet'],
          hardware: ['Frog-Button Closures'],
          styles: ['Regencycore', 'Edwardian']
        },
        {
          name: 'Blazer Reto Masculino / Trench Minimalista Anos 90',
          image: 'assets/wardrobe/outerwear/90s_minimal_straight_black_wool_blazer.jpg',
          cut: 'Corte reto masculino sem ombreiras exageradas',
          details: 'Lã fria preta com lapela clássica limpa e bolsos embutidos',
          recommendedMaterials: ['Cool Wool'],
          hardware: ['Tonal Buttons'],
          styles: ['90s Minimalism', 'Quiet Luxury', 'Corporate Chic']
        },
        {
          name: 'Blazer de Montaria Acinturado / Tweed Equestre',
          image: 'assets/wardrobe/outerwear/equestrian_tailored_tweed_riding_blazer.jpg',
          cut: 'Acinturado com fendas duplas traseiras de montaria',
          details: 'Tweed espinha-de-peixe marrom com cotoveleiras de camurça e botões de latão',
          recommendedMaterials: ['Herringbone Wool Tweed', 'Suede Patches'],
          hardware: ['Brass Buttons'],
          styles: ['Equestrian', 'Old Money', 'Preppy']
        },
        {
          name: 'Jaqueta Cropped / Puffer Pastel de Estúdio',
          image: 'assets/wardrobe/outerwear/pilates_cream_cropped_studio_puffer.jpg',
          cut: 'Curta acolchoada com gola alta tipo funil',
          details: 'Nylon fosco creme-marfim com zíper oculto e punhos elásticos',
          recommendedMaterials: ['Matte Peach-Skin Nylon'],
          hardware: ['Concealed Zipper'],
          styles: ['Pilates Princess', 'Athleisure', 'Soft Girl']
        },
        {
          name: 'Blazer / Sobretudo Tonal Estruturado (Monochrome)',
          image: 'assets/wardrobe/outerwear/monochrome_camel_long_tailored_overcoat.jpg',
          cut: 'Sobretudo longo reto de alfaiataria monocromática',
          details: 'Lã camelo estruturada com lapela nítida e botões tonais de chifre',
          recommendedMaterials: ['Structured Wool'],
          hardware: ['Tonal Horn Buttons'],
          styles: ['Monochrome', 'Dark Luxury', '90s Minimalism']
        },
        {
          name: 'Casaco Curto Jirai Kei / Hime (Gola Pele & Laços)',
          image: 'assets/wardrobe/outerwear/jirai_kei_black_fur_collar_short_coat.jpg',
          cut: 'Curto acinturado com barra evasê escalopada',
          details: 'Lã preta com gola e punhos de pele falsa fofa e laços de veludo',
          recommendedMaterials: ['Wool Blend', 'Faux Fur', 'Velvet'],
          hardware: ['Hidden Buttons'],
          styles: ['Jirai Kei', 'Hime Gyaru', 'Gothic Lolita']
        },
        {
          name: 'Capa Curta / Fraque Príncipe (Ouji Capelet & Tailcoat)',
          image: 'assets/wardrobe/outerwear/ouji_navy_gold_prince_capelet_coat.jpg',
          cut: 'Jaqueta curta principesca com capa removível nos ombros',
          details: 'Lã melton azul-marinho com galão dourado e botões de brasão antigo',
          recommendedMaterials: ['Heavy Wool Melton'],
          hardware: ['Antique Brass Crest Buttons'],
          styles: ['Ouji Fashion', 'Visual Kei', 'Steampunk']
        },
        {
          name: 'Casaco / Colete de Veludo Negro (Dark Luxury)',
          image: 'assets/wardrobe/outerwear/dark_luxury_black_silk_velvet_coat.jpg',
          cut: 'Sobretudo médio acinturado de alta-costura noturna',
          details: 'Veludo de seda preto profundo com lapelas acetinadas e botões dourados',
          recommendedMaterials: ['Black Silk Velvet', 'Satin Lapels'],
          hardware: ['Gold-Trimmed Buttons'],
          styles: ['Dark Luxury', 'Romantic Goth']
        },
        {
          name: 'Casaco Princess Coat Acinturado (Renda/Pelo)',
          image: 'assets/wardrobe/outerwear/fitted_princess_coat_faux_fur_trim.jpg',
          cut: 'Cintura bem marcada abrindo em saia evasê rodada',
          details: 'Lã rosa-antigo com gola e punhos de pele falsa creme e botões de pérola',
          recommendedMaterials: ['Wool Blend', 'Faux Fur'],
          hardware: ['Pearl Buttons', 'Satin Back Bow'],
          styles: ['Gothic Lolita', 'Cottage Lolita', 'Princesscore', 'Hime Gyaru', 'Larme Kei', 'Dollette']
        },
    ]
    },

    midlayer: {
      id: 'midlayer',
      label: 'Camisas & Camadas Médias (Midlayer)',
      icon: '👔',
      order: 3,
      desc: 'Peças intermediárias: abertas, fechadas, amarradas ou por dentro.',
      items: [
        // Peças Base Originais com Imagens Preservadas
        {
          name: 'Camisa de Flanela Xadrez Pesada',
          image: 'assets/wardrobe/midlayer/camisa_flanela.jpg',
          cut: 'Oversized descontraído, ombros levemente caídos',
          details: 'Colarinho macio sem entretela, dois bolsos de peito com lapela, barra suavemente curva',
          recommendedMaterials: ['Brushed Plaid Cotton Flannel'],
          hardware: ['Pearl Snaps', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Skater']
        },
        {
          name: 'Camisa Social de Alfaiataria (Dress Shirt)',
          image: 'assets/wardrobe/midlayer/camisa_social.jpg',
          cut: 'Slim-fit ou Classic-fit com pences nas costas',
          details: 'Colarinho francês estruturado com entretela, carcela limpa, punhos chanfrados com botões duplos',
          recommendedMaterials: ['Cotton Poplin', 'Silk Satin'],
          hardware: ['Mother-of-Pearl Buttons', 'Hook-and-Eye Closures'],
          styles: ['Corporate Chic (Alfaiataria moderna & ternos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Office Siren (Corporativo sensual & estruturado)']
        },
        {
          name: 'Moletom Canguru Boxy (Heavyweight Hoodie)',
          image: 'assets/wardrobe/midlayer/hoodie_boxy.jpg',
          cut: 'Corte boxy amplo, cava caída, capuz duplo estruturado sem cordão ou com ilhós metálicos',
          details: 'Bolso canguru frontal contínuo com travetes de reforço nas bordas, malha pesada 450-500g',
          recommendedMaterials: ['Heavyweight French Terry Fleece', 'Cotton Jersey'],
          hardware: ['Drawstring Cord with Metal Aglets', 'Metal Eyelets and Laces'],
          styles: ['Skater (Largo, confortável & streetwear)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Normcore (Básico, neutro & despretensioso)', 'Scumbro', 'Streetwear Japonês', 'Ulzzang', 'K-Fashion Streetwear']
        },
        {
          name: 'Cardigã de Tricô Trançado (Cable Knit)',
          image: 'assets/wardrobe/midlayer/cardiga_trico_trancado.jpg',
          cut: 'Folgado com decote V profundo, fechamento frontal de 4 a 5 botões',
          details: 'Trama em relevo de tranças e nós de marinheiro, punhos e barra canelados elásticos',
          recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit', 'Brushed Mohair-Blend Knit'],
          hardware: ['Natural Wooden Buttons', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Light Academia (Camisas claras, linho & tons suaves)', 'Preppy (Universitário clássico & esportivo)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic', 'Coastal Grandmother']
        },
        {
          name: 'Camisa Poeta Romântica com Babados',
          image: 'assets/wardrobe/midlayer/camisa_poeta_romantica.jpg',
          cut: 'Amplo e bufante com ombros franzidos e mangas bispo volumosas',
          details: 'Carcela frontal adornada com jabot de babados, punhos longos fechados por múltiplos botões',
          recommendedMaterials: ['Chiffon', 'Cotton Voile'],
          hardware: ['Cloth-Covered Knot Buttons', 'Hook-and-Eye Closures'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)']
        },

        // == 1. CAMISA SOCIAL DE ALFAIATARIA (DRESS SHIRT) ==
        {
          name: 'Camisa Social Office Siren (Slim Fitted)',
          image: 'assets/wardrobe/midlayer/camisa_social_office_siren.jpg',
          cut: 'Slim fit acinturada (fitted) acompanhando rigorosamente as curvas do tronco',
          details: 'Gola rígida estruturada (point collar ou spread), punhos barrel cuff limpos, botões discretos; mangas comumente dobradas até o cotovelo',
          recommendedMaterials: ['Cotton Poplin'],
          hardware: ['Mother-of-Pearl Buttons', 'Pearl-Effect Buttons'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)']
        },
        {
          name: 'Camisa Social Dark Academia (Oxford Button-Down)',
          image: 'assets/wardrobe/midlayer/camisa_social_dark_academia.jpg',
          cut: 'Regular fit ou reta, confortável para sobreposição sob malhas e suéteres',
          details: 'Gola abotoada (button-down collar) ou pontuda tradicional, estritamente abotoada até o topo; ideal com gravatas de seda ou lã',
          recommendedMaterials: ['Cotton Poplin', 'Cotton Twill'],
          hardware: ['Pearl-Effect Buttons', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic']
        },
        {
          name: 'Camisa Social Minimalista (Carcela Oculta)',
          image: 'assets/wardrobe/midlayer/camisa_social_minimalista.jpg',
          cut: 'Oversized limpa ou regular fit com proporções perfeitamente equilibradas e arquitetônicas',
          details: 'Carcela escondida (hidden placket) ocultando todos os botões, sem bolsos frontais, gola estruturada simples e costuras embutidas',
          recommendedMaterials: ['Cotton Poplin'],
          hardware: ['Hidden Magnetic Snap Closures', 'Mother-of-Pearl Buttons'],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Normcore (Básico, neutro & despretensioso)']
        },
        {
          name: 'Camisa Social Punk Desconstruída (Alfinetes & Rasgos)',
          image: 'assets/wardrobe/midlayer/camisa_social_punk.jpg',
          cut: 'Ajustada ou deliberadamente desconstruída oversized com caimento desleixado rebelde',
          details: 'Gola aberta desestruturada, alfinetes de segurança metálicos aplicados no colarinho, mangas puídas ou rasgadas, barra irregular',
          recommendedMaterials: ['Cotton Poplin'],
          hardware: ['Steel Safety Pins', 'Nickel Press Studs'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)']
        },

        // == 2. CAMISA DE FLANELA XADREZ PESADA (HEAVY FLANNEL) ==
        {
          name: 'Camisa de Flanela Grunge (Buffalo Check)',
          image: 'assets/wardrobe/midlayer/camisa_flanela_grunge.jpg',
          cut: 'Oversized ou lumberjack fit bem amplo com ombros caídos expressivos',
          details: 'Padrão Buffalo check (vermelho/preto ou verde/preto), bolsos duplos no peito, botões de plástico fosco, aspecto estonado pelo tempo',
          recommendedMaterials: ['Brushed Plaid Cotton Flannel'],
          hardware: ['Matte Horn & Resin Suit Buttons'],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Indie Sleaze (Cena indie anos 2000 & vintage)']
        },
        {
          name: 'Camisa de Flanela Workwear Reforçada',
          image: 'assets/wardrobe/midlayer/camisa_flanela_workwear.jpg',
          cut: 'Reta e resistente, modelagem clássica com folga para trabalho braçal',
          details: 'Bolsos frontais com lapela e botão, gola reforçada, carcela resistente, pesponto triplo nos ombros e mangas',
          recommendedMaterials: ['Brushed Plaid Cotton Flannel', 'Heavy Canvas'],
          hardware: ['Nickel Press Studs', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)']
        },
        {
          name: 'Camisa de Flanela Técnica Gorpcore',
          image: 'assets/wardrobe/midlayer/camisa_flanela_gorpcore.jpg',
          cut: 'Reta com costuras articuladas para sobreposição sob jaquetas impermeáveis e coletes',
          details: 'Xadrez discreto em tons terrosos ou de alta visibilidade, propriedades térmicas com secagem rápida, bolsos com zíperes discretos',
          recommendedMaterials: ['Brushed Plaid Cotton Flannel', 'Quick-Dry Polyester'],
          hardware: ['Nickel Press Studs', 'Nylon Coil Zipper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)']
        },
        {
          name: 'Camisa de Flanela Macia Cottagecore (Gingham / Tartan Suave)',
          image: 'assets/wardrobe/midlayer/camisa_flanela_cottagecore.jpg',
          cut: 'Relaxada, confortável e de caimento fluido e aconchegante',
          details: 'Xadrez miúdo tipo Gingham ou Tartan suave em verde sálvia, mostarda ou terra; botões de madeira rústicos',
          recommendedMaterials: ['Brushed Plaid Cotton Flannel', 'Cotton Gingham', 'Peach-Skin Matte Microfiber'],
          hardware: ['Natural Wooden Buttons'],
          styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)']
        },

        // == 3. CAMISA DE FUTEBOL RETRÔ (RETRO FOOTBALL JERSEY) ==
        {
          name: 'Camisa de Futebol Retrô Blokecore (Classic Jersey)',
          image: 'assets/wardrobe/midlayer/camisa_futebol_blokecore.jpg',
          cut: 'Replica fit ou oversized casual e descontraído',
          details: 'Escudo bordado tradicional, gola canelada em V ou polo clássica com listras contrastantes, patrocinador retrô estampado no peito',
          recommendedMaterials: ['Athletic Mesh', 'Quick-Dry Polyester'],
          hardware: [],
          styles: ['Blokecore (Camisas retrô & casual britânico)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Normcore (Básico, neutro & despretensioso)', 'Blokette']
        },
        {
          name: 'Camisa de Futebol Retrô Y2K (Jacquard Geométrico)',
          image: 'assets/wardrobe/midlayer/camisa_futebol_y2k.jpg',
          cut: 'Oversized boxy ampla com mangas largas que descem quase ao cotovelo',
          details: 'Padronagens em jacquard embutidas no tecido, geometrias marcantes em blocos de cores contrastantes dos anos 90/2000, número grande nas costas',
          recommendedMaterials: ['Quick-Dry Polyester', 'Athletic Mesh'],
          hardware: [],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Skater (Largo, confortável & streetwear)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Harajuku Street (Mix criativo individual sem limites visuais)']
        },

        // == 4. JAQUETA DE AGASALHO VINTAGE (TRACK JACKET) ==
        {
          name: 'Jaqueta Track Jacket Retro Sportswear (Faixas Laterais)',
          image: 'assets/wardrobe/midlayer/track_jacket_retro_sportswear.jpg',
          cut: 'Regular fit estruturado com tronco reto e gola alta esportiva',
          details: 'Gola alta dobrável, zíper central completo, faixas laterais contrastantes (piping/taping) ao longo das mangas, punhos e barra de malha canelada, logo bordado no peito',
          recommendedMaterials: ['Polyester Sport Tricot', 'Stretch Velour'],
          hardware: ['Heavy-Duty Plastic Tractor Zipper', 'Chrome Metal Zipper'],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Blokecore (Camisas retrô & casual britânico)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Blokette', 'Color Blocking']
        },
        {
          name: 'Track Jacket Color-Block Streetwear Y2K',
          image: 'assets/wardrobe/midlayer/track_jacket_colorblock_y2k.jpg',
          cut: 'Retro oversized com ombros caídos ou versão cropped quadrada',
          details: 'Recortes geométricos color-block vibrantes em nylon, zíperes metálicos aparentes nos bolsos e centro, forro em tela mesh respirável',
          recommendedMaterials: ['Crinkle / Tactel Nylon', 'Athletic Mesh'],
          hardware: ['Chrome Metal Zipper', 'Plastic Cord Lock / Tanka Stopper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Hypebeast (Marcas urbanas de luxo & sneakers)']
        },

        // == 5. CARDIGÃ DE TRICÔ TRANSPASSADO (WRAP CARDIGAN) ==
        {
          name: 'Cardigã Transpassado Balletcore (Ballet Wrap Cardigan)',
          image: 'assets/wardrobe/midlayer/cardiga_wrap_balletcore.jpg',
          cut: 'Cropped e ajustado ao tronco, cobrindo até a cintura alta',
          details: 'Painéis frontais transpassados em decote V, faixas longas do próprio tecido amarradas na lateral ou nas costas em laço, punhos canelados justos',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Fine Merino Knit'],
          hardware: ['Satin Ribbon Ties'],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Coquette (Laços, rendas & romantismo delicado)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)']
        },
        {
          name: 'Cardigã Transpassado Dark Academia (Lã Merino)',
          image: 'assets/wardrobe/midlayer/cardiga_wrap_dark_academia.jpg',
          cut: 'Modelagem relaxada ou de sobreposição ampla, perfeita sobre camisas e gravatas',
          details: 'Lã merino fina em tons profundos (marrom café, vinho, verde-floresta), faixas de transpasse estruturadas, decote em V clássico',
          recommendedMaterials: ['Fine Merino Knit', 'Fine-Gauge Rib Knit'],
          hardware: ['Cloth-Covered Knot Buttons'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Preppy (Universitário clássico & esportivo)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Librarian Chic']
        },

        // == 6. BATA BOÊMIA FLUIDA (BOHO BLOUSE) ==
        {
          name: 'Bata Boêmia com Bordados e Tassels (Festival Peasant Blouse)',
          image: 'assets/wardrobe/midlayer/bata_boemia_festival.jpg',
          cut: 'Peasant tunic ampla com caimento extremamente fluido e mangas morcego ou bispo',
          details: 'Decote franzido com cordões trançados e pingentes tassels nas pontas, abundantes bordados florais ou geométricos multicoloridos no peito e mangas',
          recommendedMaterials: ['Cotton Voile', 'Washed Linen', 'Georgette'],
          hardware: ['Cotton Tassels & Braided Cords', 'Wooden Beads and Cord Knots'],
          styles: ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)']
        },
        {
          name: 'Bata Boêmia Gótica (Chiffon Preto & Renda)',
          image: 'assets/wardrobe/midlayer/bata_boemia_gotica.jpg',
          cut: 'Ampla e fluida com linhas longas e mangas bispo dramáticas',
          details: 'Chiffon preto transparente com bordados tonais preto sobre preto, entremeios de renda escura delicada, cordões com pingentes de metal escurecido',
          recommendedMaterials: ['Chiffon', 'Stretch Floral Lace'],
          hardware: ['Cotton Tassels & Braided Cords', 'Silver Curb Chain'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)']
        },

        // == 7. SUÉTER TRANÇADO DE PONTO GROSSO (CHUNKY CABLE-KNIT) ==
        {
          name: 'Suéter Trançado Fisherman Tradicional (Náutico / Costeiro)',
          image: 'assets/wardrobe/midlayer/sueter_fisherman_tradicional.jpg',
          cut: 'Classic fit estruturado e encorpado com ombros bem definidos',
          details: 'Padrão de tranças clássicas de marinheiro (cable stitch) no peito e braços, gola careca canelada grossa, cores cru, marinho ou cinza mescla',
          recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit'],
          hardware: [],
          styles: ['Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Normcore (Básico, neutro & despretensioso)', 'Coastal Grandmother', 'Fisherman Aesthetic']
        },
        {
          name: 'Suéter Trançado Oversized Dark Academia (Cable-Knit Preppy)',
          image: 'assets/wardrobe/midlayer/sueter_oversized_dark_academia.jpg',
          cut: 'Boxy ou oversized aconchegante, modelagem ampla para sobreposição com camisa social',
          details: 'Tranças elaboradas em relevo profundo, gola V ou careca revelando o colarinho e gravata, punhos e barra reforçados em ribana de lã grossa',
          recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit'],
          hardware: [],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)']
        },
      { name: 'Mesh Long-Sleeve Layering Top', image: 'assets/wardrobe/midlayer/mesh_long_sleeve_layering_top.jpg', cut: '', details: '', recommendedMaterials: ['Black Stretch Power-Mesh', 'Nylon-Elastane Stretch', 'Seamless Stretch Knit'], hardware: [], styles: ['Cyber Goth (PVC, plataformas industriais & neon)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Techwear (Funcionalidade urbana futurista)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Cyberpunk'] },
      { name: 'Fluffy Mohair Cardigan', image: 'assets/wardrobe/midlayer/fluffy_mohair_cardigan.jpg', cut: '', details: '', recommendedMaterials: ['Brushed Mohair-Blend Knit', 'Fine-Gauge Rib Knit', 'Fine Merino Knit'], hardware: ['Pearl-Effect Buttons'], styles: ['Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Dollette (Estilo boneca com acabamento polido)'] },
      { name: 'Puff-Sleeve Ribbon Blouse', image: 'assets/wardrobe/midlayer/puff_sleeve_ribbon_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Voile', 'Cotton-Silk Blend', 'Georgette'], hardware: ['Satin Ribbon Ties', 'Woven Elastic Band'], styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Dollette (Estilo boneca com acabamento polido)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Larme Kei (Doçura moderna e melancólica)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Cottage Lolita', 'Lovecore'] },
      { name: 'Peter Pan Collar Blouse', image: 'assets/wardrobe/midlayer/peter_pan_collar_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Poplin', 'Cotton Satin', 'Cotton Voile'], hardware: ['Pearl-Effect Buttons'], styles: ['Princesscore (Mangas bufantes, corpetes & realeza)', 'Dollette (Estilo boneca com acabamento polido)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Larme Kei (Doçura moderna e melancólica)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Coquette (Laços, rendas & romantismo delicado)'] },
      { name: 'Sailor Collar Seifuku Blouse', image: 'assets/wardrobe/midlayer/sailor_collar_seifuku_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Cotton Poplin'], hardware: ['Satin Ribbon Ties', 'Concealed Invisible Zipper'], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Larme Kei (Doçura moderna e melancólica)', 'Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)'] },
      { name: 'Sheer Organza Blouse', image: 'assets/wardrobe/midlayer/sheer_organza_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Iridescent Organza', 'Georgette', 'Cotton Voile'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Angelcore (Branco, asas, pérolas & estética celestial)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Texture Mixing'] },
      { name: 'Brocade Waistcoat', image: 'assets/wardrobe/midlayer/brocade_waistcoat.jpg', cut: '', details: '', recommendedMaterials: ['Jacquard Brocade', 'Silk Satin'], hardware: ['Antique Brass Buttons'], styles: ['Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Dark Academia (Acadêmico vintage & sombrio)'] },
      { name: 'Printed Camp Collar Shirt', image: 'assets/wardrobe/midlayer/printed_camp_collar_shirt.jpg', cut: '', details: '', recommendedMaterials: ['Printed Rayon', 'Washed Linen', 'Cotton Poplin'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Indie Sleaze (Cena indie anos 2000 & vintage)'] },
      { name: 'Technical Lab Coat', image: 'assets/wardrobe/midlayer/technical_lab_coat.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Cotton Poplin'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)'] },
      { name: 'Frilled Bolero Shrug', image: 'assets/wardrobe/midlayer/frilled_bolero_shrug.jpg', cut: '', details: '', recommendedMaterials: ['Georgette', 'Chiffon', 'Cotton-Silk Blend'], hardware: [], styles: ['Hime Gyaru (Princesa exagerada com babados e laços)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Larme Kei (Doçura moderna e melancólica)', 'Dollette (Estilo boneca com acabamento polido)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)'] },
      { name: 'Intarsia Color-Block Knit Sweater', image: 'assets/wardrobe/midlayer/intarsia_color_block_knit_sweater.jpg', cut: '', details: '', recommendedMaterials: ['Merino Intarsia Knit', 'Fine Merino Knit', 'Wool-Blend Cable Knit'], hardware: [], styles: ['Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Preppy (Universitário clássico & esportivo)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)'] },
      { name: 'Crochet Granny Cardigan', image: 'assets/wardrobe/midlayer/crochet_granny_cardigan.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Crochet Granny Squares', 'Fine Merino Knit'], hardware: ['Natural Wooden Buttons'], styles: ['Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)'] },
      { name: 'Oversized Linen Button-Up Shirt', image: 'assets/wardrobe/midlayer/oversized_linen_button_up_shirt.jpg', cut: '', details: '', recommendedMaterials: ['Washed Linen', 'Cotton Poplin', 'Cotton Voile'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Streetwear Japonês'] },
      { name: 'Frilled Jabot Blouse', image: 'assets/wardrobe/midlayer/frilled_jabot_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Satin', 'Cotton Voile', 'Silk Satin'], hardware: ['Pearl-Effect Buttons', 'Hook-and-Eye Closures'], styles: ['Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)'] },
      { name: 'Knit Sweater Vest', image: 'assets/wardrobe/midlayer/knit_sweater_vest.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit', 'Fine-Gauge Rib Knit'], hardware: [], styles: ['Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Business Casual (Chinos, blazers & formal despojado)'] },
      { name: 'Patchwork Quilted Overshirt', image: 'assets/wardrobe/midlayer/patchwork_quilted_overshirt.jpg', cut: '', details: '', recommendedMaterials: ['Quilted Patchwork', 'Cotton Twill', 'Indigo Chambray'], hardware: ['Natural Wooden Buttons'], styles: ['Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)'] },
      { name: 'Velour Zip Tracksuit Top', image: 'assets/wardrobe/midlayer/velour_zip_tracksuit_top.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Velour', 'Cotton Jersey'], hardware: ['Gold-Tone Metal Zipper'], styles: ['McBling (Veludo, strass & logos 2000s)', 'Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)'] },
      { name: 'Haori Open-Front Kimono Jacket', image: 'assets/wardrobe/midlayer/haori_open_front_kimono_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Indigo Shibori Cotton', 'Washed Linen', 'Matte Silk-Blend'], hardware: [], styles: ['Streetwear Japonês (Harajuku urbano & oversized)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)'] },
      { name: 'Long-Sleeve Rash Guard', image: 'assets/wardrobe/midlayer/long_sleeve_rash_guard.jpg', cut: '', details: '', recommendedMaterials: ['Nylon-Elastane Stretch', 'Ribbed Swim Fabric'], hardware: [], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)'] },
      { name: 'Shoulder-Pad Power Blouse', image: 'assets/wardrobe/midlayer/shoulder_pad_power_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Silk Charmeuse', 'Silk Crepe'], hardware: ['Mother-of-Pearl Buttons'], styles: ['80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Office Siren (Corporativo sensual & estruturado)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Business Casual (Chinos, blazers & formal despojado)'] },
      { name: 'Western Pearl-Snap Shirt', image: 'assets/wardrobe/midlayer/western_pearl_snap_shirt.jpg', cut: '', details: '', recommendedMaterials: ['Indigo Chambray', 'Cotton Twill', 'Cotton Poplin'], hardware: ['Pearl Snaps'], styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)'] },
      { name: 'Cropped Pearl-Button Cardigan', image: 'assets/wardrobe/midlayer/cropped_pearl_button_cardigan.jpg', cut: '', details: '', recommendedMaterials: ['Fine-Gauge Rib Knit', 'Fine Merino Knit', 'Brushed Mohair-Blend Knit'], hardware: ['Pearl-Effect Buttons'], styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Y2K (Futurismo pop anos 2000)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Cottage Lolita', 'Lovecore'] },
      { name: 'Draped Silk Cowl Blouse', image: 'assets/wardrobe/midlayer/draped_silk_cowl_blouse.jpg', cut: '', details: '', recommendedMaterials: ['Silk Charmeuse', 'Silk Satin', 'Silk Crepe'], hardware: [], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Mob Wife'] },
      { name: 'Modern Hanbok Jeogori Top', image: 'assets/wardrobe/midlayer/modern_hanbok_jeogori_top.jpg', cut: '', details: '', recommendedMaterials: ['Matte Silk-Blend', 'Silk Charmeuse', 'Cotton-Silk Blend'], hardware: ['Satin Ribbon Ties'], styles: ['K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)'] },
      { name: 'Varsity Cardigan with Letter Patch', image: 'assets/wardrobe/midlayer/varsity_cardigan_with_letter_patch.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine Merino Knit', 'Fine-Gauge Rib Knit'], hardware: ['Antique Brass Buttons'], styles: ['Preppy (Universitário clássico & esportivo)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Blokette (Camisa esportiva com toques delicados)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)'] },
      { name: 'Classic Piqué Polo', image: 'assets/wardrobe/midlayer/classic_pique_polo.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Piqué', 'Cotton Jersey', 'Fine Merino Knit'], hardware: ['Mother-of-Pearl Buttons'], styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Preppy (Universitário clássico & esportivo)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Business Casual (Chinos, blazers & formal despojado)', 'Blokecore (Camisas retrô & casual britânico)', 'Normcore (Básico, neutro & despretensioso)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Equestrian'] },
      { name: 'Thermal Quarter-Zip Fleece', image: 'assets/wardrobe/midlayer/thermal_quarter_zip_fleece.jpg', cut: '', details: '', recommendedMaterials: ['Grid Fleece', 'Cotton Jersey'], hardware: ['Nylon Coil Zipper'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Preppy (Universitário clássico & esportivo)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Normcore (Básico, neutro & despretensioso)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)'] },
      { name: 'Tonal Monochrome Knit Polo', image: 'assets/wardrobe/midlayer/tonal_monochrome_knit_polo.jpg', cut: '', details: '', recommendedMaterials: ['Fine Merino Knit', 'Fine-Gauge Rib Knit', 'Cotton Piqué'], hardware: ['Natural Wooden Buttons'], styles: ['Monochrome (Look inteiro em um único tom com variação de texturas)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Business Casual (Chinos, blazers & formal despojado)', 'Corporate Chic (Alfaiataria moderna & ternos)'] },
      { name: 'Double-Breasted Chef Jacket', image: 'assets/wardrobe/midlayer/double_breasted_chef_jacket.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Cotton Poplin'], hardware: ['Cloth-Covered Knot Buttons'], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
        {
          name: 'Colete de Alfaiataria Slim (Tailored Suit Vest)',
          image: 'assets/wardrobe/midlayer/tailored_pinstripe_suit_vest.jpg',
          cut: 'Corte slim ajustado com decote em V e barra pontuda',
          details: 'Lã fria chumbo com 4 botões de chifre e fivela traseira',
          recommendedMaterials: ['Tropical Cool Wool'],
          hardware: ['Horn Buttons', 'Back Cinch Buckle'],
          styles: ['Corporate Chic', 'Office Siren', 'Dark Academia', 'Business Casual', 'Quiet Luxury']
        },
        {
          name: 'Suéter / Cardigã Oversized Chunky de Lã Vintage',
          image: 'assets/wardrobe/midlayer/chunky_vintage_wool_cardigan.jpg',
          cut: 'Amplo com ombros caídos e bolsos chapados frontais',
          details: 'Tricô grosso de lã mescla aveia com botões de chifre naturais',
          recommendedMaterials: ['Chunky Wool Knit'],
          hardware: ['Natural Horn Buttons'],
          styles: ['Librarian Chic', 'Dark Academia', 'Light Academia', 'Sloane Ranger']
        },
        {
          name: 'Camisa Social Listrada (Pinstripe / Bengal Stripe)',
          image: 'assets/wardrobe/midlayer/bengal_stripe_poplin_dress_shirt.jpg',
          cut: 'Alfaiataria slim com colarinho estruturado e punhos duplos',
          details: 'Tricoline de algodão com listras verticais azul-celeste e branco',
          recommendedMaterials: ['Crisp Cotton Poplin'],
          hardware: ['Mother-of-Pearl Buttons'],
          styles: ['Office Siren', 'Corporate Chic', 'Old Money', 'Preppy']
        },
        {
          name: 'Suéter Cricket Gola V Listrado',
          image: 'assets/wardrobe/midlayer/cream_cricket_cable_knit_sweater.jpg',
          cut: 'Clássico decote em V com tranças verticais',
          details: 'Tricô creme com listras contrastantes marinho e vinho na gola e punhos',
          recommendedMaterials: ['Cable-Knit Cotton'],
          hardware: [],
          styles: ['Preppy', 'Old Money', 'Tenniscore']
        },
        {
          name: 'Suéter Intarsia Divertido Britânico (Motivo Ovelha/Campo)',
          image: 'assets/wardrobe/midlayer/british_intarsia_sheep_wool_sweater.jpg',
          cut: 'Gola careca clássica de corte reto',
          details: 'Lã vermelha com estampa intarsia de ovelhas brancas e uma ovelha negra',
          recommendedMaterials: ['Worsted Wool Knit'],
          hardware: [],
          styles: ['Sloane Ranger', 'Preppy']
        },
        {
          name: 'Moletom / Suéter Vintage Pastel Anos 80',
          image: 'assets/wardrobe/midlayer/vintage_80s_pastel_fairy_kei_sweater.jpg',
          cut: 'Oversized relaxado anos 80 com punhos brancos',
          details: 'Moletom lavanda pastel com motivos doces de nuvens e estrelas retrô',
          recommendedMaterials: ['Cotton Fleece'],
          hardware: [],
          styles: ['Fairy Kei', 'Yume Kawaii', 'Soft Girl', 'Decora Kei']
        },
        {
          name: 'Suéter / Moletom Pastel Goth (Estampa Caveira/Ossos)',
          image: 'assets/wardrobe/midlayer/pastel_goth_lavender_ribcage_sweater.jpg',
          cut: 'Oversized confortável com punhos desgastados',
          details: 'Tricô lavanda e carvão com motivo creepy-cute de caixa torácica e morcego',
          recommendedMaterials: ['Acrylic-Cotton Knit'],
          hardware: [],
          styles: ['Pastel Goth', 'Yume Kawaii']
        },
        {
          name: 'Cardigã Oversized Puído de Brechó (Estilo Cobain)',
          image: 'assets/wardrobe/midlayer/grunge_distressed_mohair_cardigan.jpg',
          cut: 'Largo e caído com aparência vintage de brechó',
          details: 'Tricô felpudo de mohair oliva-carvão com fios soltos e botões tartaruga',
          recommendedMaterials: ['Brushed Mohair Knit'],
          hardware: ['Tortoiseshell Buttons'],
          styles: ['Grunge', 'Fairy Grunge', 'Indie Sleaze']
        },
        {
          name: 'Moletom / Baby Tee All-Over Print Cartoon (Scene)',
          image: 'assets/wardrobe/midlayer/scene_allover_cartoon_zip_hoodie.jpg',
          cut: 'Moletom com capuz e zíper frontal reto',
          details: 'Algodão estampado all-over neon magenta e ciano com monstros e diamantes',
          recommendedMaterials: ['Cotton Fleece'],
          hardware: ['Front Zipper'],
          styles: ['Scene', 'Mall Goth', 'Decora Kei']
        },
        {
          name: 'Colete Modular / Hoodie Técnico Cyberpunk',
          image: 'assets/wardrobe/midlayer/cyberpunk_modular_tactical_vest_hoodie.jpg',
          cut: 'Camada dupla com colete angular sobre hoodie de gola alta',
          details: 'Neoprene técnico e nylon preto com fivelas Fidlock de saque rápido',
          recommendedMaterials: ['Technical Neoprene', 'Ripstop Nylon'],
          hardware: ['Fidlock Buckles'],
          styles: ['Cyberpunk', 'Techwear', 'Industrial Fashion']
        },
        {
          name: 'Camisa Militar / Mecânico Anos 1930–40',
          image: 'assets/wardrobe/midlayer/dieselpunk_1940s_khaki_mechanic_shirt.jpg',
          cut: 'Corte reto entre-guerras com dois bolsos frontais de lapela',
          details: 'Sarja espinha-de-peixe cáqui-oliva pesada com reforços nos cotovelos',
          recommendedMaterials: ['Herringbone Cotton Twill'],
          hardware: ['Utilitarian Buttons'],
          styles: ['Dieselpunk', 'Workwear']
        },
        {
          name: 'Cardigã Cropped Anos 50 / Bolero Vintage',
          image: 'assets/wardrobe/midlayer/vintage_50s_cherry_cropped_cardigan.jpg',
          cut: 'Curto na altura da cintura natural com manga 3/4',
          details: 'Tricô fino vermelho-cereja com botões perolados pequenos',
          recommendedMaterials: ['Fine Cotton Knit'],
          hardware: ['Pearlized Buttons'],
          styles: ['Pin-Up', 'Rockabilly', 'Coquette']
        },
        {
          name: 'Suéter Comando Militar Canelado (Reforços Ombro/Cotovelo)',
          image: 'assets/wardrobe/midlayer/military_olive_commando_ribbed_sweater.jpg',
          cut: 'Gola careca canelada ajustada nos punhos',
          details: 'Lã grossa verde-oliva com reforços de sarja nos ombros e cotovelos',
          recommendedMaterials: ['Heavy Ribbed Wool', 'Cotton Twill Patches'],
          hardware: [],
          styles: ['Militarycore', 'Fisherman Aesthetic', 'Workwear']
        },
        {
          name: 'Moletom / Agasalho Jersey Azul-Celeste & Branco (Mizuiro)',
          image: 'assets/wardrobe/midlayer/mizuiro_sky_blue_oversized_track_jacket.jpg',
          cut: 'Agasalho oversized com gola funil e mangas amplas',
          details: 'Jersey esportivo azul-celeste e branco puro com listras duplas nas mangas',
          recommendedMaterials: ['Sport Poly-Jersey'],
          hardware: ['White Front Zipper'],
          styles: ['Mizuiro', 'Ulzzang', 'K-Fashion Streetwear']
        },
    ]
    },

    baseLayer: {
      id: 'baseLayer',
      label: 'Camada de Base & Torso (Base Layer)',
      icon: '👕',
      order: 4,
      desc: 'Peças em contato direto com a pele; definem a proporção do tronco.',
      items: [
        {
          name: 'Baby Tee Canelada Y2K',
          image: 'assets/wardrobe/base_layer/baby_tee.jpg',
          cut: 'Cropped e ajustada ao tronco, mangas curtas baby cap sleeve',
          details: 'Gola redonda com debrum fino, estampa gráfica frontal nostálgica ou acabamento liso micro-rib',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Cotton Jersey'],
          hardware: [],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Coquette (Laços, rendas & romantismo delicado)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Indie Sleaze (Cena indie anos 2000 & vintage)']
        },
        {
          name: 'Corset Estruturado / Espartilho Desossado',
          image: 'assets/wardrobe/base_layer/corset_estruturado.jpg',
          cut: 'Modelagem anatômica que contorna a caixa torácica e afunila a cintura',
          details: 'Canaletas com barbatanas de aço espiralado, decote coração, amarração cruzada traseira por ilhoses',
          recommendedMaterials: ['Silk Satin', 'Jacquard Brocade', 'Smooth Leather'],
          hardware: ['Corset Steel Busk & Spiral Boning', 'Metal Eyelets and Laces', 'Satin Ribbon Ties'],
          styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Coquette (Laços, rendas & romantismo delicado)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)']
        },
        {
          name: 'Regata Canelada Clássica (Ribbed Tank Top)',
          image: 'assets/wardrobe/base_layer/regata_canelada.jpg',
          cut: 'Ajustada ao corpo com cavas profundas e decote U ou nadador',
          details: 'Gola e cavas finalizadas com debrum do próprio tecido em canelado elástico',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Cotton Jersey'],
          hardware: [],
          styles: ['Normcore (Básico, neutro & despretensioso)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Militarycore']
        },
        {
          name: 'Blusa de Gola Alta Ajustada (Turtleneck)',
          image: 'assets/wardrobe/base_layer/blusa_gola_alta_ajustada.jpg',
          cut: 'Segunda pele justa com mangas longas cobrindo os pulsos',
          details: 'Gola alta dobrável que abraça o pescoço, toque elástico contínuo sem costuras laterais',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Fine Merino Knit', 'Seamless Stretch Knit'],
          hardware: [],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Office Siren (Corporativo sensual & estruturado)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Techwear (Funcionalidade urbana futurista)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Street Goth', 'Librarian Chic', 'Equestrian', 'Ski Bunny']
        },
        {
          name: 'Top de Rede / Manga Longa Fishnet',
          image: 'assets/wardrobe/base_layer/top_rede_fishnet_manga_longa.jpg',
          cut: 'Transparente e elástico que abraça o tronco e os braços',
          details: 'Malha de trama aberta em padrão de losangos, ideal para sobreposição sob regatas ou corsets',
          recommendedMaterials: ['Open-Diamond Fishnet Mesh', 'Black Stretch Power-Mesh'],
          hardware: [],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)']
        },

        // == BABY TEE VARIANTES ==
        {
          name: 'Baby Tee Pop Y2K (Borboleta & Strass)',
          image: 'assets/wardrobe/base_layer/baby_tee_pop_y2k.jpg',
          cut: 'Extremamente curta e ajustada, caimento seco ao corpo, mangas curtas cap sleeve',
          details: 'Estampas de borboletas, strass aplicado, logotipos metálicos no peito; gola ringer bicolor contrastante',
          recommendedMaterials: ['Cotton Jersey', 'Rhinestone-Covered Stretch Fabric'],
          hardware: ['Rhinestone Cup Chain'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'McBling (Veludo, strass & logos 2000s)']
        },
        {
          name: 'Baby Tee Grunge Desgastada (Garment-Dyed)',
          image: 'assets/wardrobe/base_layer/baby_tee_grunge.jpg',
          cut: 'Ajustada ou levemente relaxada, comprimento na cintura',
          details: 'Malha com lavagem estonada garment-dyed dando aspecto vintage desbotado; bordas irregulares/desfiadas em preto desbotado, cinza e vinho',
          recommendedMaterials: ['Cotton Jersey'],
          hardware: [],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Indie Sleaze (Cena indie anos 2000 & vintage)']
        },
        {
          name: 'Baby Tee Kawaii J-Fashion',
          image: 'assets/wardrobe/base_layer/baby_tee_kawaii.jpg',
          cut: 'Compacta e curta com mangas curtas delicadas',
          details: 'Personagens ou símbolos fofos impressos; cores pastel; golas contrastantes com pequenos laços ou franzidos decorativos',
          recommendedMaterials: ['Cotton Jersey'],
          hardware: ['Satin Ribbon Ties', 'Pearl-Effect Buttons'],
          styles: ['Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)']
        },
        {
          name: 'Baby Tee Minimalista Lisa',
          image: 'assets/wardrobe/base_layer/baby_tee_minimalista.jpg',
          cut: 'Ajuste preciso ao corpo com linhas totalmente limpas',
          details: 'Cor sólida total, gola simples com ribana discreta, ausência de estampas ou ornamentos de qualquer tipo',
          recommendedMaterials: ['Cotton Jersey'],
          hardware: [],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Normcore (Básico, neutro & despretensioso)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },

        // == CORSET VARIANTES ==
        {
          name: 'Corset Gothic Victorian (Overbust Brocado)',
          image: 'assets/wardrobe/base_layer/corset_overbust_brocado.jpg',
          cut: 'Overbust ou longline com cintura fortemente marcada e estrutura dramática',
          details: 'Barbatanas estruturais de aço espiralado, amarração traseira por ilhoses, decote coração; tons de preto e vinho',
          recommendedMaterials: ['Jacquard Brocade', 'Cotton Velvet', 'Stretch Floral Lace'],
          hardware: ['Corset Steel Busk & Spiral Boning', 'Metal Eyelets and Laces'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)']
        },
        {
          name: 'Corset Punk com Tachas e Ilhoses',
          image: 'assets/wardrobe/base_layer/corset_punk_tachas.jpg',
          cut: 'Estruturado com foco em recortes angulares ou assimétricos',
          details: 'Ilhoses metálicos pesados nas laterais, tachas decorativas no peito e barra, tiras cruzadas; couro ou sintético fosco ou brilhante',
          recommendedMaterials: ['Smooth Leather', 'Patent Leather', 'Faux Leather'],
          hardware: ['Pyramid Studs', 'Metal Eyelets and Laces', 'D-Ring and Roller Buckle'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)']
        },
        {
          name: 'Corset Romântico Rococó (Cetim & Laços)',
          image: 'assets/wardrobe/base_layer/corset_romantico_rococo.jpg',
          cut: 'Corset top estruturado com curvas suaves e silhueta acinturada delicada',
          details: 'Tons claros pastel, laços decorativos de fita de cetim, bordados florais e tecidos ornamentados por toda a superfície',
          recommendedMaterials: ['Silk Satin', 'Jacquard Brocade', 'Layered Tulle'],
          hardware: ['Satin Ribbon Ties', 'Hook-and-Eye Closures', 'Corset Steel Busk & Spiral Boning'],
          styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Hime Gyaru (Vestidos aristocráticos cheios de babados e tiara)']
        },
        {
          name: 'Corset Y2K Metálico (Waist Cincher Futurista)',
          image: 'assets/wardrobe/base_layer/corset_y2k_metalico.jpg',
          cut: 'Versões curtas waist cincher ou tops estruturados leves na cintura',
          details: 'Recortes geométricos modernos, zíperes aparentes na frente, cores vivas ou metálicas; acabamento brilhante',
          recommendedMaterials: ['Metallic-Coated Stretch', 'Patent Leather', 'Silk Satin'],
          hardware: ['Chrome Metal Zipper', 'Metal Eyelets and Laces'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'McBling (Veludo, strass & logos 2000s)']
        },
        {
          name: 'Corset Tático Techwear (Painéis Geométricos)',
          image: 'assets/wardrobe/base_layer/corset_tatico_techwear.jpg',
          cut: 'Estrutura geométrica funcional ou decorativa sobreposta ao torso',
          details: 'Painéis geométricos de nylon reforçado, tiras ajustáveis, fivelas de engate rápido (quick-release); visual de colete tático',
          recommendedMaterials: ['Neoprene & Ballistic Nylon / Kevlar', 'Waterproof Ripstop Nylon'],
          hardware: ['Quick-Release Buckle', 'D-Ring and Roller Buckle', 'Hook-and-Loop Fastener Tape'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },
        {
          name: 'Corset Dark Academia (Brocado Sobre Camisa)',
          image: 'assets/wardrobe/base_layer/corset_dark_academia.jpg',
          cut: 'Estrutura clássica de sobreposição com silhueta acinturada discreta',
          details: 'Usado sobre camisas de gola alta ou vitoriana; tons de marrom, castanho e preto escuro; brocado texturizado ou veludo cotelê',
          recommendedMaterials: ['Jacquard Brocade', 'Wide-Wale Corduroy', 'Wool-Blend Suiting'],
          hardware: ['Natural Wooden Buttons', 'Hook-and-Eye Closures'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)']
        },

        // == REGATA CANELADA VARIANTES ==
        {
          name: 'Regata Canelada Y2K Colorida (Cropped Ringer)',
          image: 'assets/wardrobe/base_layer/regata_y2k_ringer.jpg',
          cut: 'Curta cropped e justa ao corpo',
          details: 'Cores vivas, pequenos bordados no peito, logotipos impressos e acabamentos contrastantes na gola e cava (estilo ringer)',
          recommendedMaterials: ['Fine-Gauge Rib Knit'],
          hardware: [],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)']
        },
        {
          name: 'Regata Canelada Minimalista (Essential Tank)',
          image: 'assets/wardrobe/base_layer/regata_minimalista.jpg',
          cut: 'Reta ou slim fit, comprimento clássico na linha do quadril',
          details: 'Cores neutras sólidas (branco, preto, cinza, creme), acabamentos limpos sem nenhum ornamento; canelado compacto e opaco',
          recommendedMaterials: ['Fine-Gauge Rib Knit'],
          hardware: [],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Normcore (Básico, neutro & despretensioso)']
        },
        {
          name: 'Regata Gorpcore Racerback Técnica',
          image: 'assets/wardrobe/base_layer/regata_gorpcore_racerback.jpg',
          cut: 'Estilo regata nadador (racerback) com corte ergonômico de costas abertas',
          details: 'Costuras planas antifricção, cores outdoor (oliva, cinza, azul intenso); projetada para uso sob camadas funcionais',
          recommendedMaterials: ['Quick-Dry Polyester', 'Nylon-Elastane Stretch'],
          hardware: [],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)']
        },
        {
          name: 'Regata Canelada Office Siren (Decote Quadrado)',
          image: 'assets/wardrobe/base_layer/regata_office_siren.jpg',
          cut: 'Ajustada com decote quadrado ou gola mock neck adaptada',
          details: 'Cores sóbrias (preto, vinho, cinza chumbo), malha densa de toque encorpado; projetada para uso sob blazers estruturados',
          recommendedMaterials: ['Fine-Gauge Rib Knit'],
          hardware: [],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Mob Wife']
        },
        {
          name: 'Regata Canelada Soft Girl (Alças Delicadas)',
          image: 'assets/wardrobe/base_layer/regata_soft_girl_pink.jpg',
          cut: 'Alças delicadas finas, caimento suave e feminino',
          details: 'Detalhes de renda nas bordas das cavas e barra, pequenos laços de fita de cetim aplicados no decote; tons pastéis suaves',
          recommendedMaterials: ['Fine-Gauge Rib Knit', 'Stretch Floral Lace'],
          hardware: ['Satin Ribbon Ties'],
          styles: ['Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Coquette (Laços, rendas & romantismo delicado)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Lovecore (Corações, tons de rosa/vermelho & romance)']
        },

        // == BLUSA VITORIANA ==
        {
          name: 'Blusa Vitoriana Clássica (Victorian Revival)',
          image: 'assets/wardrobe/base_layer/blusa_vitoriana_classica.jpg',
          cut: 'Corpo levemente solto com mangas bispo volumosas franzidas no punho',
          details: 'Gola alta franzida, jabot frontal com múltiplos babados de cambraia, punhos fechados com pequenos botões de madrepérola',
          recommendedMaterials: ['Cotton Voile', 'Cotton Poplin', 'Chiffon'],
          hardware: ['Mother-of-Pearl Buttons', 'Hook-and-Eye Closures'],
          styles: ['Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Mori Kei Romântico']
        },
        {
          name: 'Blusa Vitoriana Gótica (Renda Preta)',
          image: 'assets/wardrobe/base_layer/blusa_vitoriana_gotica.jpg',
          cut: 'Estruturada e dramática com volume nas mangas e babados em camadas',
          details: 'Babados em camadas de renda preta, laços escuros de veludo, detalhes metálicos nos fechos; organza preta transparente',
          recommendedMaterials: ['Stretch Floral Lace', 'Iridescent Organza', 'Cotton Velvet'],
          hardware: ['Black Jet Buttons', 'Hook-and-Eye Closures'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Jirai Kei (Laços pretos/rosa, babados e plataformas)']
        },
        {
          name: 'Blusa Vitoriana Steampunk (Manga Bispo & Engrenagens)',
          image: 'assets/wardrobe/base_layer/blusa_vitoriana_steampunk.jpg',
          cut: 'Mangas bufantes ou bispo combinadas com recortes de colete integrado ou sobreposto',
          details: 'Gola alta com babados combinada a acessórios mecânicos, botões envelhecidos de metal ou couro costurado; aspecto rústico e funcional',
          recommendedMaterials: ['Cotton Poplin', 'Washed Linen'],
          hardware: ['Antique Brass Buttons', 'Copper Rivets and Burrs', 'Gold Chains'],
          styles: ['Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)']
        },
        {
          name: 'Blusa Vitoriana Jirai Kei (Gola em Camadas & Laço)',
          image: 'assets/wardrobe/base_layer/blusa_vitoriana_jirai_kei.jpg',
          cut: 'Corpo curto e acinturado com gola muito elaborada em múltiplas camadas',
          details: 'Grandes laços de fita no pescoço como destaque principal, gola em camadas de babados franzidos, punhos de renda; contraste preto e branco ou rosa escuro',
          recommendedMaterials: ['Chiffon', 'Cotton Poplin', 'Stretch Floral Lace'],
          hardware: ['Satin Ribbon Ties', 'Mother-of-Pearl Buttons'],
          styles: ['Jirai Kei (Laços pretos/rosa, babados e plataformas)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Larme Kei (Doçura moderna e melancólica)']
        },

        // == GOLA ALTA VARIANTES ==
        {
          name: 'Gola Alta Slim Fit Office (Mock Neck / Turtleneck)',
          image: 'assets/wardrobe/base_layer/gola_alta_slim_office.jpg',
          cut: 'Slim fit com ajuste preciso ao pescoço e tronco, mangas longas',
          details: 'Gola dobrada clássica (turtleneck) ou gola curta (mock neck), cores sólidas neutras: preto, cinza, marinho; base para alfaiataria',
          recommendedMaterials: ['Fine Merino Knit', 'Fine-Gauge Rib Knit', 'Nylon-Elastane Stretch'],
          hardware: [],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Mob Wife']
        },
        {
          name: 'Gola Alta Dark Academia (Tricô Terroso)',
          image: 'assets/wardrobe/base_layer/gola_alta_dark_academia.jpg',
          cut: 'Reta ou ajustada, ideal para sobreposição sob casacos e blazers',
          details: 'Cores terrosas e profundas: marrom café, creme, vinho, verde-escuro; tricô fino de lã ou malha canelada compacta aconchegante',
          recommendedMaterials: ['Fine Merino Knit', 'Fine-Gauge Rib Knit'],
          hardware: [],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic']
        },
        {
          name: 'Gola Alta Mesh Transparente Goth (Second Skin)',
          image: 'assets/wardrobe/base_layer/gola_alta_mesh_goth.jpg',
          cut: 'Segunda pele totalmente justa e transparente da nuca aos pulsos',
          details: 'Tule elástico (mesh) translúcido ou renda preta que revela a silhueta ou camadas internas subjacentes; sem opacidade',
          recommendedMaterials: ['Black Stretch Power-Mesh', 'Stretch Floral Lace'],
          hardware: [],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)']
        },

        // == CAMISETA DE BANDA VINTAGE ==
        {
          name: 'Camiseta de Banda Vintage Grunge (Band Tee)',
          image: 'assets/wardrobe/base_layer/band_tee_grunge_vintage.jpg',
          cut: 'Classic fit ou oversized relaxado com ombros caídos',
          details: 'Estampa central com efeito rachado (cracked print), gola e barras com fio desfiado (raw frayed hem); aspecto desbotado e envelhecido uniformemente',
          recommendedMaterials: ['Cotton Jersey'],
          hardware: [],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)']
        },
        {
          name: 'Camiseta de Banda Oversized Streetwear (Heavyweight)',
          image: 'assets/wardrobe/base_layer/band_tee_oversized_streetwear.jpg',
          cut: 'Oversized amplo com ombros caídos e mangas largas que chegam ao cotovelo',
          details: 'Estampas gráficas de grande escala cobrindo o peito ou as costas inteiras; tipografia pesada de turnê vintage com degradê ou distress',
          recommendedMaterials: ['Cotton Jersey'],
          hardware: [],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Skater (Largo, confortável & streetwear)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Street Goth']
        },
        {
          name: 'Baby Band Tee Y2K Cropped (Logotipo com Strass)',
          image: 'assets/wardrobe/base_layer/baby_band_tee_y2k.jpg',
          cut: 'Curta (cropped) e ajustada ao corpo, mangas curtas leves',
          details: 'Estampas reduzidas com logotipos de bandas estilizados com strass aplicado ou cores vibrantes; versão pop e festiva da band tee clássica',
          recommendedMaterials: ['Cotton Jersey', 'Rhinestone-Covered Stretch Fabric'],
          hardware: ['Rhinestone Cup Chain'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'McBling (Veludo, strass & logos 2000s)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)']
        },

        // == TOP ASSIMÉTRICO ==
        {
          name: 'Top Assimétrico Techwear (Alça Única Diagonal)',
          image: 'assets/wardrobe/base_layer/top_assimetrico_techwear.jpg',
          cut: 'Linhas angulares e recortes geométricos planejados; alça única diagonal no ombro',
          details: 'Alça única diagonal no ombro, fivelas de ajuste, tiras industriais e argolas metálicas ao longo das costuras',
          recommendedMaterials: ['Nylon-Elastane Stretch', 'Faux Leather'],
          hardware: ['D-Ring and Roller Buckle', 'Quick-Release Buckle'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },
        {
          name: 'Top Assimétrico Avant-Garde Escultural',
          image: 'assets/wardrobe/base_layer/top_assimetrico_avantgarde.jpg',
          cut: 'Formas exageradas e barras com recortes esculturais em alturas desiguais',
          details: 'Decotes de ombro único dramáticos, sobreposições de painéis em alturas diferentes; silhueta arquitetônica tridimensional',
          recommendedMaterials: ['Wool-Blend Crepe', 'Matte Silk-Blend'],
          hardware: [],
          styles: ['Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)']
        },
        {
          name: 'Top Assimétrico Clubwear Y2K (Cutouts & Lurex)',
          image: 'assets/wardrobe/base_layer/top_assimetrico_clubwear_y2k.jpg',
          cut: 'Ajustado ao corpo com recortes estratégicos (cutouts) nas costelas ou ombros',
          details: 'Aberturas diagonais nas costelas ou ombros, tiras finas decorativas cruzadas; tecidos brilhantes ou metalizados',
          recommendedMaterials: ['Silver Lamé Stretch', 'Metallic-Coated Stretch'],
          hardware: ['Strap Slides and Rings'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)']
        },

        // == BODY / COLLANT DE MANGA LONGA ==
        {
          name: 'Body de Manga Longa Minimalista',
          image: 'assets/wardrobe/base_layer/body_manga_longa_minimalista.jpg',
          cut: 'Slim fit ajustado, gola redonda básica ou decote quadrado limpo',
          details: 'Costuras planas embutidas flatlock para evitar volume sob outras roupas; cores neutras sólidas (preto, branco, nude)',
          recommendedMaterials: ['Opaque Matte Polyamide (80D)', 'Nylon-Elastane Stretch'],
          hardware: ['Nickel Press Studs'],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Office Siren (Corporativo sensual & estruturado)', 'Normcore (Básico, neutro & despretensioso)', 'Mob Wife']
        },
        {
          name: 'Body Balletcore de Manga Longa',
          image: 'assets/wardrobe/base_layer/body_balletcore_manga_longa.jpg',
          cut: 'Linhas limpas e delicadas com cava anatômica de dança, mangas longas justas',
          details: 'Decote arredondado suave, mangas longas justas de malha macia; cores em tons pastel: rosa claro, lavanda, creme',
          recommendedMaterials: ['Nylon-Elastane Stretch', 'Seamless Stretch Knit'],
          hardware: ['Nickel Press Studs'],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Coquette (Laços, rendas & romantismo delicado)']
        },
        {
          name: 'Body Mesh / Arrastão Goth (Transparente)',
          image: 'assets/wardrobe/base_layer/body_mesh_goth.jpg',
          cut: 'Segunda pele transparente de manga longa com fechamento na entreperna',
          details: 'Mangas longas totalmente translúcidas em malha arrastão; corpo opaco ou totalmente em rede para camadas complexas',
          recommendedMaterials: ['Black Stretch Power-Mesh', 'Open-Diamond Fishnet Mesh', 'Stretch Floral Lace'],
          hardware: ['Nickel Press Studs'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)']
        },

        // == FISHNET / REDE TÉCNICA VARIANTES ==
        {
          name: 'Malha Arrastão Fishnet Punk/Grunge (Losangos Largos)',
          image: 'assets/wardrobe/base_layer/malha_arrastao_fishnet_punk.jpg',
          cut: 'Mangas longas amplas ou tops curtos com aberturas largas e irregulares',
          details: 'Fios grossos de nylon formando losangos evidentes de abertura larga; fios desfiados nas extremidades; cores preto ou vermelho escuro',
          recommendedMaterials: ['Open-Diamond Fishnet Mesh'],
          hardware: [],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)']
        },
        {
          name: 'Rede Técnica Geométrica Techwear (Spacer Mesh)',
          image: 'assets/wardrobe/base_layer/rede_tecnica_spacer_mesh.jpg',
          cut: 'Painéis geométricos localizados em áreas estratégicas do tronco e braços',
          details: 'Rede técnica tridimensional (spacer mesh) ou perfurada a laser em padrões angulares; contraste marcante entre áreas opacas táticas e faixas de rede ventiladas',
          recommendedMaterials: ['3D Technical Spacer Mesh', 'Athletic Mesh'],
          hardware: [],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },
      { name: 'Crochet Halter Top', image: 'assets/wardrobe/base_layer/crochet_halter_top.jpg', cut: '', details: '', recommendedMaterials: ['Open-Weave Cotton Crochet', 'Cotton-Silk Blend'], hardware: ['Satin Ribbon Ties'], styles: ['Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)'] },
      { name: 'Waffle Henley Long-Sleeve', image: 'assets/wardrobe/base_layer/waffle_henley_long_sleeve.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Waffle Knit', 'Cotton Jersey'], hardware: ['Natural Wooden Buttons'], styles: ['Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)', 'Normcore (Básico, neutro & despretensioso)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Militarycore'] },
      { name: 'Boxy Slogan Graphic Tee', image: 'assets/wardrobe/base_layer/boxy_slogan_graphic_tee.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Jersey', 'Fine-Gauge Rib Knit'], hardware: [], styles: ['Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Y2K (Futurismo pop anos 2000)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Skater (Largo, confortável & streetwear)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Blokecore (Camisas retrô & casual britânico)'] },
      { name: 'Breton Stripe Top', image: 'assets/wardrobe/base_layer/breton_stripe_top.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Jersey', 'Fine-Gauge Rib Knit'], hardware: [], styles: ['Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Preppy (Universitário clássico & esportivo)', 'Normcore (Básico, neutro & despretensioso)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)'] },
      { name: 'Gingham Tie-Front Crop Top', image: 'assets/wardrobe/base_layer/gingham_tie_front_crop_top.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Gingham', 'Cotton Poplin', 'Cotton Voile'], hardware: [], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Farmcore (Macacões, jeans rústico & utilitário rural)'] },
      { name: 'Iridescent Scale Crop Top', image: 'assets/wardrobe/base_layer/iridescent_scale_crop_top.jpg', cut: '', details: '', recommendedMaterials: ['Iridescent Scale Sequin Fabric', 'Silver Lamé Stretch', 'Seamless Stretch Knit'], hardware: ['Strap Slides and Rings'], styles: ['Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Biopunk (Elementos orgânicos modificados & exoesqueletos)'] },
      { name: 'Pastel Ruffle Camisole', image: 'assets/wardrobe/base_layer/pastel_ruffle_camisole.jpg', cut: '', details: '', recommendedMaterials: ['Cotton-Silk Blend', 'Georgette', 'Silk Satin'], hardware: ['Strap Slides and Rings'], styles: ['Princesscore (Mangas bufantes, corpetes & realeza)', 'Dollette (Estilo boneca com acabamento polido)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Larme Kei (Doçura moderna e melancólica)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Coquette (Laços, rendas & romantismo delicado)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Mizuiro (Tons de azul celeste suave com estética doce)'] },
      { name: 'Distressed Lace Camisole', image: 'assets/wardrobe/base_layer/distressed_lace_camisole.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Floral Lace', 'Black Stretch Power-Mesh'], hardware: ['Strap Slides and Rings'], styles: ['Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Indie Sleaze (Cena indie anos 2000 & vintage)'] },
      { name: 'Triangle Bikini Top', image: 'assets/wardrobe/base_layer/triangle_bikini_top.jpg', cut: '', details: '', recommendedMaterials: ['Ribbed Swim Fabric', 'Nylon-Elastane Stretch'], hardware: ['Strap Slides and Rings'], styles: ['Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Y2K (Futurismo pop anos 2000)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)'] },
      { name: 'Rainbow Stripe Crop Tee', image: 'assets/wardrobe/base_layer/rainbow_stripe_crop_tee.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Jersey', 'Fine-Gauge Rib Knit'], hardware: [], styles: ['Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)'] },
      { name: 'Sailor Seifuku Camisole', image: 'assets/wardrobe/base_layer/sailor_seifuku_camisole.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Cotton Poplin'], hardware: ['Satin Ribbon Ties', 'Concealed Invisible Zipper'], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Blokette (Camisa esportiva com toques delicados)'] },
      { name: 'Satin Halter Top', image: 'assets/wardrobe/base_layer/satin_halter_top.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Silk Charmeuse'], hardware: ['Hook-and-Eye Closures'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'McBling (Veludo, strass & logos 2000s)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Texture Mixing'] },
      { name: 'Seashell Bra Top', image: 'assets/wardrobe/base_layer/seashell_bra_top.jpg', cut: '', details: '', recommendedMaterials: ['Natural Scallop Shell', 'Braided Hemp Cord'], hardware: ['Wooden Beads and Cord Knots'], styles: ['Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)'] },
      { name: 'Silver Lamé Bodysuit', image: 'assets/wardrobe/base_layer/silver_lame_bodysuit.jpg', cut: '', details: '', recommendedMaterials: ['Silver Lamé Stretch', 'Nylon-Elastane Stretch'], hardware: ['Nickel Press Studs'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)'] },
      { name: 'Lace-Trim Silk Camisole', image: 'assets/wardrobe/base_layer/lace_trim_silk_camisole.jpg', cut: '', details: '', recommendedMaterials: ['Silk Charmeuse', 'Silk Satin', 'Stretch Floral Lace'], hardware: ['Strap Slides and Rings'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Office Siren (Corporativo sensual & estruturado)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Business Casual (Chinos, blazers & formal despojado)', 'Mob Wife', 'Texture Mixing'] },
      { name: 'Tonal Silk Shell Top', image: 'assets/wardrobe/base_layer/tonal_silk_shell_top.jpg', cut: '', details: '', recommendedMaterials: ['Silk Crepe', 'Silk Charmeuse'], hardware: [], styles: ['Monochrome (Look inteiro em um único tom com variação de texturas)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Corporate Chic (Alfaiataria moderna & ternos)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)'] },
      { name: 'Fine-Gauge Knit Tank', image: 'assets/wardrobe/base_layer/fine_gauge_knit_tank.jpg', cut: '', details: '', recommendedMaterials: ['Fine-Gauge Rib Knit', 'Fine Merino Knit'], hardware: [], styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Business Casual (Chinos, blazers & formal despojado)', 'Sloane Ranger (Aristocracia clássica inglesa)'] },
      { name: 'Retro Tennis Tank', image: 'assets/wardrobe/base_layer/retro_tennis_tank.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Piqué', 'Cotton Jersey'], hardware: [], styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Preppy (Universitário clássico & esportivo)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)'] },
      { name: 'Seamless Sports Bra Top', image: 'assets/wardrobe/base_layer/seamless_sports_bra_top.jpg', cut: '', details: '', recommendedMaterials: ['Seamless Stretch Knit', 'Nylon-Elastane Stretch'], hardware: ['Woven Elastic Band'], styles: ['Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)'] },
      { name: 'Rhinestone Tube Top', image: 'assets/wardrobe/base_layer/rhinestone_tube_top.jpg', cut: '', details: '', recommendedMaterials: ['Rhinestone-Covered Stretch Fabric', 'Silver Lamé Stretch'], hardware: ['Hook-and-Eye Closures'], styles: ['McBling (Veludo, strass & logos 2000s)', 'Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)'] },
        {
          name: 'Camiseta Tie-Dye Oversized',
          image: 'assets/wardrobe/base_layer/oversized_tie_dye_spiral_tee.jpg',
          cut: 'Boxy oversized de ombros caídos',
          details: 'Algodão lavado com estampa espiral tie-dye psicodélica desbotada',
          recommendedMaterials: ['Washed Cotton Jersey'],
          hardware: [],
          styles: ['Scumbro', 'Skater', '70s Hippie']
        },
        {
          name: 'Camiseta Boxy Lisa Pesada (Heavyweight Blank)',
          image: 'assets/wardrobe/base_layer/heavyweight_boxy_blank_tee.jpg',
          cut: 'Boxy reta com ombros caídos e mangas amplas',
          details: 'Algodão 300gsm encorpado off-white com gola canelada alta e firme',
          recommendedMaterials: ['300gsm Combed Cotton'],
          hardware: [],
          styles: ['Streetwear', 'Streetwear Japonês', 'Normcore', 'Hypebeast']
        },
        {
          name: 'Camiseta Cut-Off Regata Cavada de Banda',
          image: 'assets/wardrobe/base_layer/vintage_cutoff_muscle_tank.jpg',
          cut: 'Regata ampla com cavas profundas sem bainha',
          details: 'Malha carvão lavada vintage com estampa gráfica abstrata desgastada',
          recommendedMaterials: ['Washed Cotton Jersey'],
          hardware: [],
          styles: ['Skate Punk', 'Indie Sleaze', 'Grunge']
        },
        {
          name: 'Camiseta Manga Longa Listrada P&B / Vermelho',
          image: 'assets/wardrobe/base_layer/striped_emo_long_sleeve_layering_tee.jpg',
          cut: 'Justa de manga longa para sobreposição por baixo de tees',
          details: 'Malha de algodão listrada horizontalmente em preto e vermelho-sangue',
          recommendedMaterials: ['Combed Cotton Jersey'],
          hardware: [],
          styles: ['Emo', 'Mall Goth', 'Scene', 'Grunge']
        },
        {
          name: 'Malha / Henley Desfiada Wasteland (Pois/Trapos)',
          image: 'assets/wardrobe/base_layer/wasteland_shredded_sand_henley_top.jpg',
          cut: 'Corte irregular desfiado com decote de botões',
          details: 'Gaze de algodão areia manchada e rasgada com botões metálicos gastos',
          recommendedMaterials: ['Shredded Cotton Gauze'],
          hardware: ['Distressed Metal Snaps'],
          styles: ['Post-Apocalyptic', 'Biopunk', 'Fairy Grunge']
        },
        {
          name: 'Segunda Pele Térmica Merino / Half-Zip Esqui',
          image: 'assets/wardrobe/base_layer/ski_merino_cream_half_zip_base_layer.jpg',
          cut: 'Justa térmica de gola alta com abertura nos polegares',
          details: 'Lã merino creme com meio-zíper frontal prateado escovado',
          recommendedMaterials: ['Merino Wool'],
          hardware: ['Half-Zip Closure'],
          styles: ['Ski Bunny', 'Climbercore', 'Granola']
        },
        {
          name: 'Baby Tee / Regata Verde-Limão "Brat"',
          image: 'assets/wardrobe/base_layer/brat_acid_lime_fitted_baby_tee.jpg',
          cut: 'Curta e justa ao corpo de manga curta',
          details: 'Malha fina verde-limão ácido (#8ACE00) com gola redonda limpa',
          recommendedMaterials: ['Stretch Cotton Jersey'],
          hardware: [],
          styles: ['Brat', 'Y2K', 'Dopamine Dressing']
        },
        {
          name: 'Camiseta Longline Preta (Barra Longa)',
          image: 'assets/wardrobe/base_layer/black_longline_curved_hem_tee.jpg',
          cut: 'Caimento relaxado com barra alongada e arredondada abaixo do quadril',
          details: 'Malha penteada preta macia com gola careca canelada fina',
          recommendedMaterials: ['Combed Cotton Jersey'],
          hardware: [],
          styles: ['Street Goth', 'Hypebeast', 'Streetwear']
        },
    ]
    },

    bottoms: {
      id: 'bottoms',
      label: 'Calças, Saias & Pernas (Bottoms)',
      icon: '👖',
      order: 5,
      desc: 'Peças inferiores que definem a linha das pernas e o movimento.',
      items: [
        // Peças Base Originais com Imagens Preservadas
        {
          name: 'Calça Cargo Balão / Parachute Pants',
          image: 'assets/wardrobe/bottoms/calca_cargo_balao.jpg',
          cut: 'Volume amplo nas coxas com afunilamento ajustável na barra por elásticos com stoppers',
          details: 'Grandes bolsos de fole laterais com abas, pregas nos joelhos para articulação anatômica',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Cotton Twill'],
          hardware: ['Plastic Cord Lock / Tanka Stopper', 'Nylon Coil Zipper', 'Quick-Release Buckle'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Techwear (Funcionalidade urbana futurista)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Y2K (Futurismo pop anos 2000)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Hypebeast', 'Streetwear Japonês', 'Harajuku Street', 'K-Fashion Streetwear']
        },
        {
          name: 'Calça de Alfaiataria com Pregas Duplas',
          image: 'assets/wardrobe/bottoms/calca_alfaiataria.jpg',
          cut: 'Cintura alta bem marcada, pernas retas ou afuniladas com vinco permanente na frente',
          details: 'Duas pregas voltadas para o centro, bolsos laterais faca, passadores largos para cinto',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Water-Resistant Cotton Gabardine', 'Wool-Blend Crepe'],
          hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper', 'Matte Horn & Resin Suit Buttons'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Office Siren (Corporativo sensual & estruturado)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Corporate Chic (Alfaiataria moderna & ternos)']
        },
        {
          name: 'Minissaia Plissada Colegial (Pleated Tennis Skirt)',
          image: 'assets/wardrobe/bottoms/minissaia_plissada_navy.jpg',
          cut: 'Cintura alta marcada abrindo em pregas faca (knife pleats) regulares e simétricas',
          details: 'Cós estruturado plano, pregas prensadas a ferro térmico, comprimento acima do meio da coxa',
          recommendedMaterials: ['Tartan Wool', 'Water-Resistant Cotton Gabardine'],
          hardware: ['Concealed Invisible Zipper'],
          styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Preppy (Universitário clássico & esportivo)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Coquette (Laços, rendas & romantismo delicado)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Blokette', 'Kogal', 'Mizuiro', 'Ulzzang']
        },
        {
          name: 'Baggy Jorts (Bermuda Jeans Larga)',
          image: 'assets/wardrobe/bottoms/baggy_jorts.jpg',
          cut: 'Pernas largas e compridas terminando logo abaixo dos joelhos',
          details: 'Bainha cortada a fio com desfiados naturais ou barra dobrada, modelagem folgada no quadril',
          recommendedMaterials: ['Medium-Wash Denim', 'Dark-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Y2K (Futurismo pop anos 2000)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Blokecore', 'Skate Punk']
        },
        {
          name: 'Slip Dress de Cetim com Corte em Viés',
          image: 'assets/wardrobe/bottoms/slip_dress_cetim_vies.jpg',
          cut: 'Fluido cortado a 45 graus (viés), contornando naturalmente a silhueta com caimento líquido',
          details: 'Alças espaguete finíssimas ajustáveis, decote degagê ou reto com acabamento em renda chantilly',
          recommendedMaterials: ['Silk Charmeuse', 'Silk Satin', 'Stretch Floral Lace'],
          hardware: ['Strap Slides and Rings'],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Office Siren (Corporativo sensual & estruturado)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Mob Wife']
        },
        {
          name: 'Arnês de Coxa e Suspensórios (Thigh Garter Harness)',
          image: 'assets/wardrobe/bottoms/arnes_coxa_suspensorios.jpg',
          cut: 'Tiras de couro ou fita webbing que envolvem a coxa e conectam-se verticalmente ao cinto',
          details: 'Argolas O-ring nas junções das tiras, reguladores de comprimento para tensão ideal sobre as pernas',
          recommendedMaterials: ['Smooth Leather', 'Nylon Webbing'],
          hardware: ['Welded Metal O-Rings & Carabiners', 'D-Ring and Roller Buckle', 'Pin Buckle and Strap Keeper', 'Copper Rivets and Burrs'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Cyber Goth (PVC, plataformas industriais & neon)']
        },

        // == 1. CALÇA CARGO / BALÃO / PARACHUTE ==
        {
          name: 'Calça Cargo Utilitária Gorpcore (Joelhos Articulados)',
          image: 'assets/wardrobe/bottoms/calca_cargo_utilitaria_gorpcore.jpg',
          cut: 'Volumosa e larga nos quadris e coxas, com regulagens e joelhos anatômicos articulados',
          details: 'Bolsos cargo laterais com fole expansível, cordões e reguladores elásticos na barra, costuras reforçadas',
          recommendedMaterials: ['Black Technical Ripstop 3L', 'Waterproof Ripstop Nylon', 'Stretch Cotton Twill'],
          hardware: ['Plastic Cord Lock / Tanka Stopper', 'Nylon Coil Zipper', 'Hook-and-Loop Fastener Tape'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Rivethead']
        },
        {
          name: 'Calça Parachute Y2K Techwear (Nylon Leve Franzido)',
          image: 'assets/wardrobe/bottoms/calca_parachute_y2k.jpg',
          cut: 'Ampla e fluida com volume arredondado tipo balão e franzidos acentuados',
          details: 'Múltiplos painéis geométricos, tiras ajustáveis, elásticos reguláveis nos tornozelos, bolsos utilitários assimétricos',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Quick-Dry Polyester'],
          hardware: ['Plastic Cord Lock / Tanka Stopper', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Techwear (Funcionalidade urbana futurista)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)']
        },

        // == 2. JEANS FLARE / BOCA DE SINO ==
        {
          name: 'Calça Jeans Flare Retrô Anos 70 (Boca de Sino Disco)',
          image: 'assets/wardrobe/bottoms/calca_jeans_flare_retro.jpg',
          cut: 'Ajustada nas coxas e joelhos, abrindo progressivamente em boca de sino ampla e dramática',
          details: 'Cintura alta marcada, 5 bolsos tradicionais, pespontos contrastantes em ocre/amarelo, barra longa cobrindo o calçado',
          recommendedMaterials: ['Dark-Wash Denim', 'Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Chrome Metal Zipper'],
          styles: ['70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)']
        },
        {
          name: 'Calça Jeans Flare Y2K Cintura Baixa (Kick Flare Desfiada)',
          image: 'assets/wardrobe/bottoms/calca_jeans_flare_y2k.jpg',
          cut: 'Cintura super baixa, ajustada ao quadril com flare moderada nas panturrilhas (kick flare)',
          details: 'Cós baixo sem passadores ou com passadores finos, bolsos traseiros decorados com bordados ou strass, barra com desfiado natural',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Nickel Press Studs', 'Jeans Tack Button and Copper Rivets'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'McBling (Veludo, strass & logos 2000s)']
        },

        // == 3. CALÇA DE ALFAIATARIA COM PREGAS DUPLAS ==
        {
          name: 'Calça Alfaiataria Office Siren (Cintura Alta & Pregas Duplas)',
          image: 'assets/wardrobe/bottoms/calca_alfaiataria_office_siren.jpg',
          cut: 'Cintura alta bem definida, volume controlado no quadril e pernas retas ou levemente afuniladas',
          details: 'Duas pregas frontais viradas para fora, cós estruturado com passantes, vinco frontal marcado a ferro, bolsos laterais faca',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Water-Resistant Cotton Gabardine', 'Wool-Blend Crepe'],
          hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Calça Alfaiataria Wide-Leg Dark Academia (Barra Italiana)',
          image: 'assets/wardrobe/bottoms/calca_alfaiataria_wideleg.jpg',
          cut: 'Wide-leg de alfaiataria ampla com pernas largas e caimento fluido imponente',
          details: 'Pregas profundas na cintura, cinto de couro fino integrado, barra italiana com dobra encorpada de 4cm',
          recommendedMaterials: ['Wool-Blend Suiting', 'Camel Wool Flannel', 'Wool Houndstooth'],
          hardware: ['Antique Brass Buttons', 'Matte Horn & Resin Suit Buttons', 'Pin Buckle and Strap Keeper'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)']
        },

        // == 4. JEANS RETA CLÁSSICA DOS ANOS 90 (90S STRAIGHT JEANS) ==
        {
          name: 'Calça Jeans Reta Normcore Anos 90 (Straight Leg Clássica)',
          image: 'assets/wardrobe/bottoms/calca_jeans_reta_normcore.jpg',
          cut: 'Perna reta e uniforme do joelho até a barra, folga moderada atemporal e confortável',
          details: 'Construção clássica de 5 bolsos, braguilha com zíper metálico, rebites discretos e pespontos limpos',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Chrome Metal Zipper'],
          styles: ['Normcore (Básico, neutro & despretensioso)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Blokecore']
        },
        {
          name: 'Calça Jeans Reta Grunge Desgastada (Rasgos & Puídos)',
          image: 'assets/wardrobe/bottoms/calca_jeans_reta_grunge.jpg',
          cut: 'Relaxed straight ligeiramente ampla, caimento solto e desabado sobre os calçados',
          details: 'Bainha puída e desfiada, manchas e desgastes autênticos, rasgos localizados nos joelhos',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)']
        },

        // == 5. CALÇA DE COURO JUSTA / SINTÉTICA ENCERADA ==
        {
          name: 'Calça de Couro Justa Punk/Rock (Zíperes & Painéis)',
          image: 'assets/wardrobe/bottoms/calca_couro_justa_punk.jpg',
          cut: 'Skinny ou slim extremamente justa ao corpo, contornando rigorosamente coxas e pernas',
          details: 'Painéis anatômicos costurados nos joelhos, zíperes metálicos aparentes nos tornozelos, ilhoses decorativos',
          recommendedMaterials: ['Smooth Leather', 'Faux Leather'],
          hardware: ['Chrome Metal Zipper', 'Nickel Press Studs', 'Metal Eyelets and Laces'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Mob Wife']
        },
        {
          name: 'Calça Encerada Cyberpunk Industrial (Coated Denim & Tiras)',
          image: 'assets/wardrobe/bottoms/calca_encerada_cyberpunk.jpg',
          cut: 'Ajustada com recortes geométricos angulares e joelhos articulados para mobilidade tática',
          details: 'Superfície com aspecto encerado líquido ou vinil texturizado, tiras modulares removíveis, fivelas metálicas industriais',
          recommendedMaterials: ['Coated Black Denim', 'Faux Leather'],
          hardware: ['Quick-Release Buckle', 'D-Ring and Roller Buckle', 'Heavy-Duty Plastic Tractor Zipper'],
          styles: ['Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Techwear (Funcionalidade urbana futurista)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Street Goth']
        },

        // == 6. CALÇA DE MOLETOM OVERSIZED (SWEATPANTS / JOGGER) ==
        {
          name: 'Calça de Moletom Jogger Athleisure (French Terry)',
          image: 'assets/wardrobe/bottoms/calca_moletom_jogger.jpg',
          cut: 'Ampla e confortável no quadril, afunilando suavemente em direção aos tornozelos com punho canelado',
          details: 'Cós elástico encorpado com cordão de ajuste interno, punhos canelados grossos na barra, bolsos embutidos laterais',
          recommendedMaterials: ['Heavyweight French Terry Fleece', 'Cotton Jersey'],
          hardware: ['Drawstring Cord with Metal Aglets', 'Metal Eyelets and Laces'],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Normcore (Básico, neutro & despretensioso)']
        },
        {
          name: 'Calça de Moletom Baggy Streetwear Y2K (Open-Hem)',
          image: 'assets/wardrobe/bottoms/calca_moletom_baggy.jpg',
          cut: 'Super ampla e larga com caimento pesado desabando sobre os tênis (barra aberta sem elástico)',
          details: 'Costuras externas aparentes, bolsos cargo laterais de moletom aplicados, caimento volumoso solto',
          recommendedMaterials: ['Heavyweight French Terry Fleece'],
          hardware: ['Drawstring Cord with Metal Aglets', 'Metal Eyelets and Laces'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Y2K (Futurismo pop anos 2000)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Scumbro (Mix irreverente de estampas e streetwear)']
        },

        // == 7. CALÇA TÉCNICA DE TREKKING DESTACÁVEL ==
        {
          name: 'Calça Técnica Destacável Outdoor Gorpcore (Convertible Pants)',
          image: 'assets/wardrobe/bottoms/calca_tecnica_destacavel.jpg',
          cut: 'Reta ergonômica com foco em mobilidade máxima e transição rápida para bermuda',
          details: 'Zíperes circunferenciais ocultos acima dos joelhos (destacáveis tornando-se bermuda), joelhos articulados com pences, bolsos utilitários com zíper',
          recommendedMaterials: ['Black Technical Ripstop 3L', 'Waterproof Ripstop Nylon'],
          hardware: ['Nylon Coil Zipper', 'Magnetic Fidlock Snap Buckle', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)']
        },

        // == 8. CALÇA SARUEL / HAREM ==
        {
          name: 'Calça Saruel Fluida Harem Boho (Artwear)',
          image: 'assets/wardrobe/bottoms/calca_saruel_harem.jpg',
          cut: 'Gancho baixo acentuado com volume generoso de tecido no quadril e pernas afuniladas na panturrilha',
          details: 'Cós elástico franzido confortável, pregas suaves na cintura, punhos justos em malha ou tecido leve no tornozelo',
          recommendedMaterials: ['Washed Linen', 'Cotton Voile', 'Georgette'],
          hardware: ['Wooden Beads and Cord Knots', 'Woven Elastic Band'],
          styles: ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)']
        },

        // == 9. CALÇA PANTALONA (PALAZZO) ==
        {
          name: 'Calça Pantalona Palazzo Fluida Elegante',
          image: 'assets/wardrobe/bottoms/calca_pantalona_palazzo.jpg',
          cut: 'Perna extremamente ampla desde o topo do quadril, caimento longo vertical e fluido',
          details: 'Cós alto estruturado, pregas frontais sutis, bolsos faca discretos, barra longa que cobre os sapatos',
          recommendedMaterials: ['Wool-Blend Crepe', 'Silk Crepe', 'Washed Linen'],
          hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'],
          styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Mob Wife']
        },

        // == 10. OUTRAS CALÇAS ESSENCIAIS ==
        {
          name: 'Calça Chino de Sarja Clássica (Preppy & Smart Casual)',
          image: 'assets/wardrobe/bottoms/calca_chino_sarja.jpg',
          cut: 'Corte reto ou slim limpo, caimento seco e impecável da cintura à barra',
          details: 'Bolsos faca frontais e bolsos embutidos traseiros com botão, cós limpo com passantes finos',
          recommendedMaterials: ['Stretch Cotton Twill', 'Cotton Twill'],
          hardware: ['Matte Horn & Resin Suit Buttons', 'Chrome Metal Zipper'],
          styles: ['Preppy (Universitário clássico & esportivo)', 'Business Casual (Chinos, blazers & formal despojado)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Sloane Ranger']
        },
        {
          name: 'Calça de Carpinteiro Carpenter Pants (Workwear / Canvas)',
          image: 'assets/wardrobe/bottoms/calca_carpinteiro_workwear.jpg',
          cut: 'Reta e ampla com espaço para ferramentas e liberdade de movimento no trabalho',
          details: 'Presilha lateral para martelo (hammer loop), bolsos duplos para réguas e ferramentas na perna direita, costura tripla reforçada',
          recommendedMaterials: ['Heavy Canvas', 'Cotton Twill'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Copper Rivets and Burrs'],
          styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Skater (Largo, confortável & streetwear)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast', 'Skate Punk', 'Streetwear Japonês']
        },
        {
          name: 'Calça Escolar de Alfaiataria Plissada (Dark Academia Uniform)',
          image: 'assets/wardrobe/bottoms/calca_escolar_plissada.jpg',
          cut: 'Cintura média ou alta com pernas retas estruturadas e pregas frontais marcadas',
          details: 'Pregas frontais prensadas a ferro contínuas até a barra, bolsos embutidos, tecido encorpado de uniforme tradicional',
          recommendedMaterials: ['Wool-Blend Suiting', 'Water-Resistant Cotton Gabardine'],
          hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Preppy (Universitário clássico & esportivo)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)']
        },

        // == 11. JORTS (BERMUDA JEANS) ==
        {
          name: 'Jorts Jeans Baggy Y2K / Skate (Cut-Off Long)',
          image: 'assets/wardrobe/bottoms/jorts_jeans_baggy_skate.jpg',
          cut: 'Baggy jorts ou long jorts com pernas muito amplas, comprimento até o joelho ou panturrilha',
          details: 'Construção clássica de 5 bolsos, braguilha com zíper, rebites metálicos, pespontos aparentes, barra desfiada cut-off larga',
          recommendedMaterials: ['Medium-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets'],
          styles: ['Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Skater (Largo, confortável & streetwear)', 'Y2K (Futurismo pop anos 2000)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scumbro (Mix irreverente de estampas e streetwear)']
        },
        {
          name: 'Jorts Jeans de Alfaiataria Moderna (Raw Denim)',
          image: 'assets/wardrobe/bottoms/jorts_jeans_alfaiataria.jpg',
          cut: 'Corte reto e estruturado, comprimento próximo ao joelho com caimento limpo e refinado',
          details: 'Denim escuro bruto (raw denim) com pespontos discretos da mesma cor do tecido, acabamento refinado na barra e vincos opcionais',
          recommendedMaterials: ['Dark-Wash Denim'],
          hardware: ['Jeans Tack Button and Copper Rivets', 'Chrome Metal Zipper'],
          styles: ['Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Normcore (Básico, neutro & despretensioso)']
        },

        // == 12. BERMUDA DE ALFAIATARIA (TAILORED BERMUDA) ==
        {
          name: 'Bermuda de Alfaiataria com Pregas (Tailored Long Bermuda)',
          image: 'assets/wardrobe/bottoms/bermuda_alfaiataria_pregas.jpg',
          cut: 'Cós bem definido, pregas frontais bem vincadas, pernas retas ou amplas até o joelho',
          details: 'Braguilha entretelada com passantes, bolsos laterais faca, bolsos traseiros embutidos, vinco frontal marcado a ferro, barra italiana com dobra',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Water-Resistant Cotton Gabardine', 'Washed Linen'],
          hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Preppy (Universitário clássico & esportivo)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Light Academia']
        },

        // == 13. BERMUDA CARGO ==
        {
          name: 'Bermuda Cargo Gorpcore Utilitária',
          image: 'assets/wardrobe/bottoms/bermuda_cargo_gorpcore.jpg',
          cut: 'Reta ou ampla até o joelho, projetada para máximo conforto e mobilidade ao ar livre',
          details: 'Bolsos laterais com fole expansível e abas com fechamento por velcro ou botão de pressão, costuras duplas reforçadas, ajustes de cintura',
          recommendedMaterials: ['Waterproof Ripstop Nylon', 'Heavy Canvas'],
          hardware: ['Nickel Press Studs', 'Hook-and-Loop Fastener Tape', 'Side-Release Buckle and Tri-Glide'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)']
        },
        {
          name: 'Bermuda Cargo Techwear Balão (Balloon Modular)',
          image: 'assets/wardrobe/bottoms/bermuda_cargo_techwear.jpg',
          cut: 'Estruturada com volume localizado balão e recortes assimétricos futuristas',
          details: 'Zíperes selados estanques, tiras ajustáveis de nylon, fivelas de engate rápido, bolsos modulares táticos assimétricos',
          recommendedMaterials: ['3L Waterproof Hardshell (Gore-Tex)', 'Waterproof Ripstop Nylon'],
          hardware: ['Aquaguard Waterproof Sealed Zipper', 'Magnetic Fidlock Snap Buckle', 'D-Ring and Roller Buckle'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)']
        },

        // == 14. CULOTTE & SKORT (SAIA-CALÇA) ==
        {
          name: 'Culotte Fluida Ampla (Saia-Calça Minimalista)',
          image: 'assets/wardrobe/bottoms/culotte_fluida_ampla.jpg',
          cut: 'Pernas muito amplas com divisão central fluida que simula o visual de uma saia midi em repouso',
          details: 'Cós estruturado plano, pregas suaves na cintura com movimento acentuado e drapeado generoso',
          recommendedMaterials: ['Wool-Blend Crepe', 'Washed Linen', 'Silk Crepe'],
          hardware: ['Concealed Invisible Zipper'],
          styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Skort Plissada Tenniscore (Saia-Shorts Híbrida)',
          image: 'assets/wardrobe/bottoms/skort_plissada_tenniscore.jpg',
          cut: 'Peça híbrida com painel frontal de saia plissada cobrindo shorts internos justos anatômicos',
          details: 'Pregas clássicas de tênis na frente, cós elástico ou estruturado, short interno acoplado permitindo total movimento',
          recommendedMaterials: ['Water-Resistant Cotton Gabardine', 'Nylon-Elastane Stretch'],
          hardware: ['Concealed Invisible Zipper', 'Woven Elastic Band'],
          styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Preppy (Universitário clássico & esportivo)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Coquette (Laços, rendas & romantismo delicado)', 'Blokette']
        },

        // == 15. BIKER SHORTS & SHORTS ESPORTIVOS ==
        {
          name: 'Biker Shorts de Compressão Athleisure (Bermuda Ciclista)',
          image: 'assets/wardrobe/bottoms/biker_shorts_compressao.jpg',
          cut: 'Modelagem justa anatômica e altamente elástica, comprimento no meio da coxa ou acima do joelho',
          details: 'Cintura alta de compressão, costuras planas ergonômicas flatlock antifricção, ausência de acolchoamento',
          recommendedMaterials: ['Nylon-Elastane Stretch', 'Opaque Matte Polyamide (80D)'],
          hardware: ['Woven Elastic Band'],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Y2K (Futurismo pop anos 2000)']
        },
        {
          name: 'Shorts Esportivo Retro Running (Split Shorts)',
          image: 'assets/wardrobe/bottoms/shorts_esportivo_retro_running.jpg',
          cut: 'Modelagem curta e ultra leve com abertura lateral curva profunda (split sides)',
          details: 'Cós elástico com cordão interno, debrum contrastante nas bordas e laterais, forro interno em rede mesh',
          recommendedMaterials: ['Quick-Dry Polyester', 'Athletic Mesh'],
          hardware: ['Woven Elastic Band', 'Drawstring Cord with Metal Aglets'],
          styles: ['Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Blokecore (Camisas retrô & casual britânico)', 'Scumbro']
        },

        // == 16. CHAPS & ARNESES DE QUADRIL ==
        {
          name: 'Chaps de Couro Biker / Western (Perneiras Abertas)',
          image: 'assets/wardrobe/bottoms/chaps_couro_biker.jpg',
          cut: 'Perneiras de cobertura frontal e lateral abertas no assento e virilha, usadas sobre calças jeans ou shorts',
          details: 'Painéis independentes para cada perna, tiras de fixação na cintura com cinto integrado, zíperes metálicos longos externos, fivelas laterais',
          recommendedMaterials: ['Smooth Leather', 'Suede', 'Faux Leather'],
          hardware: ['D-Ring and Roller Buckle', 'Heavy-Duty M8 Metal Zipper', 'Copper Rivets and Burrs'],
          styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)']
        },
        {
          name: 'Arnês e Painel de Quadril Cyberpunk (Hip Drape Harness)',
          image: 'assets/wardrobe/bottoms/arnes_quadril_cyberpunk.jpg',
          cut: 'Camadas pendentes assimétricas e tiras estruturais ao redor da cintura, quadril e coxas',
          details: 'Fixação por cinto ou arnês tático, tiras verticais de sustentação, painéis modulares com botões de pressão ou fechos rápidos',
          recommendedMaterials: ['Neoprene & Ballistic Nylon / Kevlar', 'Nylon Webbing', 'Faux Leather'],
          hardware: ['Welded Metal O-Rings & Carabiners', 'Quick-Release Buckle', 'Nickel Press Studs'],
          styles: ['Techwear (Funcionalidade urbana futurista)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Cyber Goth (PVC, plataformas industriais & neon)']
        },

        // == 17. PEÇAS HISTÓRICAS & FANTASIA ==
        {
          name: 'Bloomers Românticos Franzidos (Balletcore / Cottagecore)',
          image: 'assets/wardrobe/bottoms/bloomers_balletcore.jpg',
          cut: 'Shorts volumosos bufantes, franzidos por elástico na cintura e nas aberturas das pernas',
          details: 'Elásticos franzidos criando volume bufante fofo característico, acabamento delicado em renda inglesa ou babadinhos na barra',
          recommendedMaterials: ['Cotton Voile', 'Washed Linen'],
          hardware: ['Woven Elastic Band', 'Satin Ribbon Ties'],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Coquette (Laços, rendas & romantismo delicado)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)']
        },
        {
          name: 'Tanga de Painéis e Tassetas de Armadura (Loincloth / RPG)',
          image: 'assets/wardrobe/bottoms/tanga_paineis_tassetas.jpg',
          cut: 'Painéis pendentes frontais/traseiros ou placas segmentadas protetoras cobrindo o quadril e coxas',
          details: 'Cinto de sustentação central de couro grosso, abas segmentadas sobrepostas (tassetas), rebites e placas articuladas',
          recommendedMaterials: ['Smooth Leather', 'Heavy Canvas', 'Antique Brass'],
          hardware: ['Pin Buckle and Strap Keeper', 'Copper Rivets and Burrs', 'Welded Metal O-Rings & Carabiners'],
          styles: []
        },

        // == 18. SAIAS: MINISSAIA PLISSADA COLEGIAL ==
        {
          name: 'Minissaia Plissada Punk Tartan (Alfinetes & Fivelas)',
          image: 'assets/wardrobe/bottoms/minissaia_plissada_punk_tartan.jpg',
          cut: 'Curta e estruturada, caimento firme sobre os quadris com pregas faca',
          details: 'Tecido xadrez Tartan clássico com alfinetes de segurança aparentes, correntes presas ao cós e fivelas ajustáveis nas laterais',
          recommendedMaterials: ['Tartan Wool', 'Wool-Blend Suiting'],
          hardware: ['Steel Safety Pins', 'Silver Curb Chain', 'Pin Buckle and Strap Keeper'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Grunge (Flanela desgastada, jeans rasgado & botas)']
        },
        {
          name: 'Minissaia Plissada Y2K Low-Rise (Box Pleats)',
          image: 'assets/wardrobe/bottoms/minissaia_plissada_y2k_lowrise.jpg',
          cut: 'Curtíssima, posicionada estritamente na cintura baixa (low-rise)',
          details: 'Cós largo de cintura baixa, pregas caixa (box pleats) mais largas e geométricas, acabamento acetinado ou denim leve',
          recommendedMaterials: ['Medium-Wash Denim', 'Cotton Satin'],
          hardware: ['Chrome Metal Zipper'],
          styles: ['Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'McBling (Veludo, strass & logos 2000s)', 'Pastel Goth', 'Harajuku Street', 'Kogal']
        },

        // == 19. SAIA LÁPIS (PENCIL SKIRT) ==
        {
          name: 'Saia Lápis Office Siren (Midi Alfaiataria)',
          image: 'assets/wardrobe/bottoms/saia_lapis_office_siren.jpg',
          cut: 'Estreita, rigorosamente ajustada aos quadris e coxas, comprimento midi logo abaixo do joelho',
          details: 'Pences de modelagem anatômica, recortes verticais limpos, fenda traseira central estruturada para o passo, zíper invisível',
          recommendedMaterials: ['Tropical Wool (Super 120s)', 'Water-Resistant Cotton Gabardine', 'Wool-Blend Crepe'],
          hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Mob Wife']
        },
        {
          name: 'Saia Lápis de Couro Punk/Rock (Fenda Frontal & Zíperes)',
          image: 'assets/wardrobe/bottoms/saia_lapis_couro_punk.jpg',
          cut: 'Justa ao corpo em modelagem slim/skinny na parte inferior',
          details: 'Zíperes metálicos expostos nas laterais ou na fenda, costuras pespontadas aparentes, fenda frontal ousada',
          recommendedMaterials: ['Smooth Leather', 'Faux Leather'],
          hardware: ['Chrome Metal Zipper', 'Nickel Press Studs'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)']
        },

        // == 20. SAIA DE TULE VOLUMOSA ==
        {
          name: 'Saia de Tule Lolita Bell-Shaped (Armada com Petticoat)',
          image: 'assets/wardrobe/bottoms/saia_tule_lolita_bell.jpg',
          cut: 'Armada e volumosa em formato de sino arredondado perfeito',
          details: 'Múltiplas camadas de tule estruturado sobrepostas a forro opaco, franzidos densos no cós, anágua rígida (petticoat) interna, bordas com renda',
          recommendedMaterials: ['Layered Tulle', 'Iridescent Organza', 'Stretch Floral Lace'],
          hardware: ['Concealed Invisible Zipper', 'Woven Elastic Band'],
          styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Coquette (Laços, rendas & romantismo delicado)', 'Hime Gyaru (Vestidos aristocráticos cheios de babados e tiara)', 'Cottage Lolita']
        },
        {
          name: 'Saia de Tule Balletcore / Fairy Kei (Camadas Suaves Pastel)',
          image: 'assets/wardrobe/bottoms/saia_tule_balletcore.jpg',
          cut: 'Volumosa e etérea, leve com caimento em camadas fluidas suaves',
          details: 'Tule leve e translúcido em camadas de comprimentos assimétricos criando profundidade visual e leveza, cós elástico confortável',
          recommendedMaterials: ['Layered Tulle', 'Chiffon'],
          hardware: ['Woven Elastic Band'],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)']
        },

        // == 21. SAIA CARGO UTILITÁRIA ==
        {
          name: 'Saia Cargo Utilitária Gorpcore / Techwear',
          image: 'assets/wardrobe/bottoms/saia_cargo_utilitaria.jpg',
          cut: 'Reta ou evasê estruturada midi/curta com elementos volumosos utilitários aplicados',
          details: 'Bolsos cargo laterais com fole e abas, cordões elásticos ajustáveis com stoppers (bungee cords), zíperes estanques, presilhas utilitárias',
          recommendedMaterials: ['Black Technical Ripstop 3L', 'Waterproof Ripstop Nylon', 'Heavy Canvas'],
          hardware: ['Plastic Cord Lock / Tanka Stopper', 'Aquaguard Waterproof Sealed Zipper', 'D-Ring and Roller Buckle'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Techwear (Funcionalidade urbana futurista)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)']
        },

        // == 22. SAIA MIDI FLUIDA EVASÊ ==
        {
          name: 'Saia Midi Fluida Evasê Old Money (Seda Bias-Cut)',
          image: 'assets/wardrobe/bottoms/saia_midi_fluida_evase.jpg',
          cut: 'Controlada na cintura e abrindo suavemente em formato A-line cortada no viés (bias-cut)',
          details: 'Cós limpo sem excessos, zíper lateral invisível, caimento que acompanha o movimento natural do corpo com brilho acetinado suave',
          recommendedMaterials: ['Silk Charmeuse', 'Silk Satin', 'Silk Crepe'],
          hardware: ['Concealed Invisible Zipper'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Sloane Ranger']
        },

        // == 23. VESTIDOS: SLIP DRESS & ROMÂNTICO ==
        {
          name: 'Mini Slip Dress Coquette Y2K (Renda & Lacinhos)',
          image: 'assets/wardrobe/bottoms/mini_slip_dress_coquette.jpg',
          cut: 'Versão curta mini slip dress com ajuste suave ao corpo',
          details: 'Acabamento em renda fina ao redor do decote e da barra, laços pequenos de fita de cetim aplicados nas alças espaguete',
          recommendedMaterials: ['Silk Satin', 'Silk Charmeuse', 'Stretch Floral Lace'],
          hardware: ['Satin Ribbon Ties', 'Strap Slides and Rings'],
          styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Y2K (Futurismo pop anos 2000)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)']
        },
        {
          name: 'Vestido Romântico Campestre Milkmaid (Cottagecore / Prairie)',
          image: 'assets/wardrobe/bottoms/vestido_milkmaid_cottagecore.jpg',
          cut: 'Corpete ajustado com lastex, cintura marcada e saia rodada franzida em camadas',
          details: 'Corpete com lastex (smocked bodice), mangas bufantes com franzidos nos punhos e ombros, decote quadrado ou coração, saia tiered em camadas',
          recommendedMaterials: ['Floral Print Cotton', 'Cotton Voile', 'Washed Linen'],
          hardware: ['Woven Elastic Band'],
          styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Forestcore (Tons de musgo, casacos quentes & exploração)']
        },

        // == 24. VESTIDO VITORIANO / GÓTICO ==
        {
          name: 'Vestido Vitoriano Gótico Aristocrata (Veludo & Gola Alta)',
          image: 'assets/wardrobe/bottoms/vestido_vitoriano_gotico.jpg',
          cut: 'Longa e estruturada, gola alta rígida com saia ampla em camadas pesadas',
          details: 'Gola alta com acabamento em renda, mangas compridas com punhos em sino (bell cuffs), corpete com botões forrados encfileirados, caimento pesado e dramático',
          recommendedMaterials: ['Cotton Velvet', 'Stretch Floral Lace', 'Silk Taffeta'],
          hardware: ['Cloth-Covered Knot Buttons', 'Hook-and-Eye Closures'],
          styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)']
        },

        // == 25. VESTIDO JUSTO (BODYCON) & VESTIDO DE BAILE ==
        {
          name: 'Vestido Justo Bodycon Minimalista (Gola Alta Midi)',
          image: 'assets/wardrobe/bottoms/vestido_bodycon_minimalista.jpg',
          cut: 'Altamente justa acompanhando rigorosamente as curvas da silhueta corporal em comprimento midi',
          details: 'Construção minimalista de poucas costuras, gola alta fechada, mangas longas ajustadas, fenda discreta na barra',
          recommendedMaterials: ['Opaque Matte Polyamide (80D)', 'Seamless Stretch Knit'],
          hardware: [],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },
        {
          name: 'Vestido de Baile Dramático de Alta-Costura (Ball Gown)',
          image: 'assets/wardrobe/bottoms/vestido_baile_dramatico.jpg',
          cut: 'Corpete extremamente estruturado com cintura marcada e saia volumosa de proporções régias dramáticas',
          details: 'Corpete interno reforçado com barbatanas (boning), saia sustentada por anáguas rígidas volumosas, cauda sutil e decote ombro-a-ombro',
          recommendedMaterials: ['Silk Taffeta', 'Jacquard Brocade', 'Iridescent Organza'],
          hardware: ['Corset Steel Busk & Spiral Boning', 'Metal Eyelets and Laces', 'Concealed Invisible Zipper'],
          styles: ['Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)']
        },
      { name: 'Layered Pastel Tutu Mini Skirt', image: 'assets/wardrobe/bottoms/layered_pastel_tutu_mini_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Layered Tulle', 'Chiffon'], hardware: ['Woven Elastic Band'], styles: ['Princesscore (Mangas bufantes, corpetes & realeza)', 'Dollette (Estilo boneca com acabamento polido)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Angelcore (Branco, asas, pérolas & estética celestial)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Harajuku Street'] },
      { name: 'Floral Sundress', image: 'assets/wardrobe/bottoms/floral_sundress.jpg', cut: '', details: '', recommendedMaterials: ['Floral Print Cotton', 'Cotton-Silk Blend', 'Cotton Voile'], hardware: ['Concealed Invisible Zipper'], styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Cottage Lolita'] },
      { name: 'Metallic Foil Pleated Skirt', image: 'assets/wardrobe/bottoms/metallic_foil_pleated_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Metallic Foil-Coated Fabric', 'Silver Lamé Stretch', 'Metallic-Coated Stretch'], hardware: ['Concealed Invisible Zipper'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)'] },
      { name: 'Color-Block Wide-Leg Trousers', image: 'assets/wardrobe/bottoms/color_block_wide_leg_trousers.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Crepe', 'Cotton Twill'], hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper'], styles: ['Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)'] },
      { name: 'Faux Leather Mini Skirt', image: 'assets/wardrobe/bottoms/faux_leather_mini_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Faux Leather', 'Smooth Leather'], hardware: ['Concealed Invisible Zipper'], styles: ['Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Y2K (Futurismo pop anos 2000)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Pastel Goth', 'Texture Mixing'] },
      { name: 'High-Waist Bikini Bottom', image: 'assets/wardrobe/bottoms/high_waist_bikini_bottom.jpg', cut: '', details: '', recommendedMaterials: ['Ribbed Swim Fabric', 'Nylon-Elastane Stretch'], hardware: ['Satin Ribbon Ties'], styles: ['Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Y2K (Futurismo pop anos 2000)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)'] },
      { name: 'Patchwork Maxi Skirt', image: 'assets/wardrobe/bottoms/patchwork_maxi_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Patchwork Cotton', 'Floral Print Cotton'], hardware: ['Woven Elastic Band'], styles: ['Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Harajuku Street'] },
      { name: 'Chiffon Slip Gown', image: 'assets/wardrobe/bottoms/chiffon_slip_gown.jpg', cut: '', details: '', recommendedMaterials: ['Chiffon', 'Silk Charmeuse', 'Silk Satin'], hardware: ['Strap Slides and Rings'], styles: ['Angelcore (Branco, asas, pérolas & estética celestial)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)'] },
      { name: 'Pinafore Jumper Dress', image: 'assets/wardrobe/bottoms/pinafore_jumper_dress.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Suiting', 'Cotton Twill', 'Cotton Velvet'], hardware: ['Antique Brass Buttons', 'Concealed Invisible Zipper'], styles: ['Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Dollette (Estilo boneca com acabamento polido)', 'Preppy (Universitário clássico & esportivo)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)'] },
      { name: 'Ribbon-Trim Tiered Mini Dress', image: 'assets/wardrobe/bottoms/ribbon_trim_tiered_mini_dress.jpg', cut: '', details: '', recommendedMaterials: ['Black Cotton Sateen', 'Cotton Poplin'], hardware: ['Satin Ribbon Ties', 'Concealed Invisible Zipper'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Larme Kei (Doçura moderna e melancólica)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Dollette (Estilo boneca com acabamento polido)', 'Coquette (Laços, rendas & romantismo delicado)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Yume Kawaii (Fofura onírica com toques etéreos)'] },
      { name: 'Batik Sarong Wrap Skirt', image: 'assets/wardrobe/bottoms/batik_sarong_wrap_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Batik Cotton', 'Washed Linen', 'Cotton-Silk Blend'], hardware: [], styles: ['Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)'] },
      { name: 'Flowy Linen Wide-Leg Pants', image: 'assets/wardrobe/bottoms/flowy_linen_wide_leg_pants.jpg', cut: '', details: '', recommendedMaterials: ['Washed Linen', 'Natural Hemp', 'Cotton Poplin'], hardware: ['Drawstring Cord with Metal Aglets'], styles: ['Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)'] },
      { name: 'Linen Drawstring Shorts', image: 'assets/wardrobe/bottoms/linen_drawstring_shorts.jpg', cut: '', details: '', recommendedMaterials: ['Washed Linen', 'Natural Hemp'], hardware: ['Drawstring Cord with Metal Aglets'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Normcore (Básico, neutro & despretensioso)'] },
      { name: 'Metallic Zip Space Jumpsuit', image: 'assets/wardrobe/bottoms/metallic_zip_space_jumpsuit.jpg', cut: '', details: '', recommendedMaterials: ['Metallic-Coated Stretch', 'Silver Lamé Stretch', 'Nylon-Elastane Stretch'], hardware: ['Chrome Metal Zipper'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)'] },
      { name: 'Neon Spandex Leggings', image: 'assets/wardrobe/bottoms/neon_spandex_leggings.jpg', cut: '', details: '', recommendedMaterials: ['Shiny Spandex', 'Nylon-Elastane Stretch'], hardware: ['Woven Elastic Band'], styles: ['80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)'] },
      { name: 'Biohazard Coverall Jumpsuit', image: 'assets/wardrobe/bottoms/biohazard_coverall_jumpsuit.jpg', cut: '', details: '', recommendedMaterials: ['Coated Polyethylene', 'Waterproof Ripstop Nylon'], hardware: ['Nylon Coil Zipper', 'Woven Elastic Band'], styles: ['Biopunk (Elementos orgânicos modificados & exoesqueletos)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)'] },
      { name: 'Board Shorts', image: 'assets/wardrobe/bottoms/board_shorts.jpg', cut: '', details: '', recommendedMaterials: ['Quick-Dry Polyester', 'Waterproof Ripstop Nylon'], hardware: ['Hook-and-Loop Fastener Tape', 'Drawstring Cord with Metal Aglets'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Skater (Largo, confortável & streetwear)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Normcore (Básico, neutro & despretensioso)'] },
      { name: 'Denim Dungarees', image: 'assets/wardrobe/bottoms/denim_dungarees.jpg', cut: '', details: '', recommendedMaterials: ['Medium-Wash Denim', 'Cotton Twill'], hardware: ['Dungaree Strap Buckles', 'Jeans Tack Button and Copper Rivets'], styles: ['Farmcore (Macacões, jeans rústico & utilitário rural)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Skater (Largo, confortável & streetwear)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)', 'Y2K (Futurismo pop anos 2000)'] },
      { name: 'Fishtail Sequin Maxi Skirt', image: 'assets/wardrobe/bottoms/fishtail_sequin_maxi_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Ombré Sequin Fabric', 'Iridescent Scale Sequin Fabric'], hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'], styles: ['Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)'] },
      { name: 'High-Waist Capri Pants', image: 'assets/wardrobe/bottoms/high_waist_capri_pants.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Cotton Twill', 'Medium-Wash Denim'], hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)'] },
      { name: 'High-Waist Pleated Aviator Trousers', image: 'assets/wardrobe/bottoms/high_waist_pleated_aviator_trousers.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Twill', 'Washed Linen'], hardware: ['Antique Brass Buttons', 'Hook-and-Eye Closures'], styles: ['Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)'] },
      { name: 'Super Wide-Leg Jeans', image: 'assets/wardrobe/bottoms/super_wide_leg_jeans.jpg', cut: '', details: '', recommendedMaterials: ['Medium-Wash Denim', 'Dark-Wash Denim'], hardware: ['Jeans Tack Button and Copper Rivets'], styles: ['K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Normcore (Básico, neutro & despretensioso)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Skater (Largo, confortável & streetwear)', 'Harajuku Street'] },
      { name: 'Swing Circle Skirt', image: 'assets/wardrobe/bottoms/swing_circle_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Polka Dot Cotton', 'Floral Print Cotton', 'Cotton Poplin'], hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'], styles: ['Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Blokette (Camisa esportiva com toques delicados)'] },
      { name: 'Tiered Prairie Maxi Skirt', image: 'assets/wardrobe/bottoms/tiered_prairie_maxi_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Floral Print Cotton', 'Cotton Voile', 'Washed Linen'], hardware: ['Woven Elastic Band'], styles: ['Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Mori Kei Romântico (Camadas rústicas com rendas)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'] },
      { name: 'Hemp Drawstring Trousers', image: 'assets/wardrobe/bottoms/hemp_drawstring_trousers.jpg', cut: '', details: '', recommendedMaterials: ['Natural Hemp', 'Washed Linen'], hardware: ['Drawstring Cord with Metal Aglets'], styles: ['Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)'] },
      { name: 'Jodhpur Riding Breeches', image: 'assets/wardrobe/bottoms/jodhpur_riding_breeches.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Cotton Twill', 'Suede', 'Cotton Twill'], hardware: ['Nickel Press Studs'], styles: ['Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Preppy (Universitário clássico & esportivo)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)'] },
      { name: 'Tonal Wool Trousers', image: 'assets/wardrobe/bottoms/tonal_wool_trousers.jpg', cut: '', details: '', recommendedMaterials: ['Camel Wool Flannel', 'Wool Houndstooth', 'Cotton Twill'], hardware: ['Hook-and-Eye Closures', 'Concealed Invisible Zipper'], styles: ['Monochrome (Look inteiro em um único tom com variação de texturas)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Clean Girl (Cortes retos, minimalista & neutro)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)'] },
      { name: 'Insulated Ski Salopettes', image: 'assets/wardrobe/bottoms/insulated_ski_salopettes.jpg', cut: '', details: '', recommendedMaterials: ['Waterproof Ripstop Nylon', 'Padded Quilted Nylon'], hardware: ['Side-Release Buckle and Tri-Glide', 'Nylon Coil Zipper'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'] },
      { name: 'Low-Rise Bootcut Jeans', image: 'assets/wardrobe/bottoms/low_rise_bootcut_jeans.jpg', cut: '', details: '', recommendedMaterials: ['Dark-Wash Denim', 'Medium-Wash Denim'], hardware: ['Jeans Tack Button and Copper Rivets'], styles: ['Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Y2K (Futurismo pop anos 2000)', 'McBling (Veludo, strass & logos 2000s)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Blokecore'] },
      { name: 'Pumpkin Knee Breeches', image: 'assets/wardrobe/bottoms/pumpkin_knee_breeches.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Velvet', 'Jacquard Brocade', 'Silk Satin'], hardware: ['Antique Brass Buttons'], styles: ['Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)'] },
      { name: 'Retro Surf Cutoff Shorts', image: 'assets/wardrobe/bottoms/retro_surf_cutoff_shorts.jpg', cut: '', details: '', recommendedMaterials: ['Medium-Wash Denim', 'Dark-Wash Denim'], hardware: ['Jeans Tack Button and Copper Rivets'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Skater (Largo, confortável & streetwear)', 'Scumbro (Mix irreverente de estampas e streetwear)'] },
      { name: 'Velour Low-Rise Track Pants', image: 'assets/wardrobe/bottoms/velour_low_rise_track_pants.jpg', cut: '', details: '', recommendedMaterials: ['Stretch Velour', 'Cotton Jersey'], hardware: ['Drawstring Cord with Metal Aglets', 'Woven Elastic Band'], styles: ['McBling (Veludo, strass & logos 2000s)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)'] },
      { name: 'Wool Houndstooth Midi Skirt', image: 'assets/wardrobe/bottoms/wool_houndstooth_midi_skirt.jpg', cut: '', details: '', recommendedMaterials: ['Wool Houndstooth', 'Camel Wool Flannel', 'Wool-Blend Suiting'], hardware: ['Concealed Invisible Zipper', 'Hook-and-Eye Closures'], styles: ['Sloane Ranger (Aristocracia clássica inglesa)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Preppy (Universitário clássico & esportivo)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Business Casual (Chinos, blazers & formal despojado)'] },
      { name: 'Checkered Chef Pants', image: 'assets/wardrobe/bottoms/checkered_chef_pants.jpg', cut: '', details: '', recommendedMaterials: ['Check Cotton Twill', 'Cotton Twill', 'Cotton Poplin'], hardware: ['Drawstring Cord with Metal Aglets', 'Woven Elastic Band'], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
        {
          name: 'Disco Pants / Legging Brilhante',
          image: 'assets/wardrobe/bottoms/shiny_high_waist_disco_pants.jpg',
          cut: 'Modelagem justa second-skin de cintura alta até o tornozelo',
          details: 'Elastano/nylon brilhante com zíper traseiro e bolsos chapados',
          recommendedMaterials: ['Shiny Nylon-Spandex'],
          hardware: ['Metal Rear Zipper'],
          styles: ['Indie Sleaze', 'Y2K']
        },
        {
          name: 'Calça Drop-Crotch (Pods / Avant-Garde)',
          image: 'assets/wardrobe/bottoms/avant_garde_drop_crotch_pants.jpg',
          cut: 'Gancho anatômico bem rebaixado com panturrilhas afuniladas',
          details: 'Sarja pesada preta com cordão longo creme na cintura elástica',
          recommendedMaterials: ['Heavyweight Cotton Twill'],
          hardware: ['Extra-Long Drawstring'],
          styles: ['Street Goth', 'Techwear']
        },
        {
          name: 'Shorts Jeans Curto Desfiado (Distressed)',
          image: 'assets/wardrobe/bottoms/distressed_frayed_denim_short_shorts.jpg',
          cut: 'Cintura média curta acima do meio da coxa',
          details: 'Jeans claro lavado com cinco bolsos, rebites e barra desfiada',
          recommendedMaterials: ['Washed Cotton Denim'],
          hardware: ['Metal Zipper', 'Copper Rivets'],
          styles: ['Indie Sleaze', 'McBling', 'Y2K', 'Rockabilly']
        },
        {
          name: 'Calça Track Pant Esportiva Larga',
          image: 'assets/wardrobe/bottoms/wide_sport_track_pants_stripes.jpg',
          cut: 'Perna reta ampla esportiva retrô com cós elástico',
          details: 'Poli-tricot marinho com três listras brancas laterais e pregas frontais',
          recommendedMaterials: ['Poly-Tricot Knit'],
          hardware: ['Elastic Drawstring'],
          styles: ['Blokecore', 'Streetwear', 'Scumbro', 'Streetwear Japonês']
        },
        {
          name: 'Micro-Minissaia Jeans Cintura Baixa',
          image: 'assets/wardrobe/bottoms/low_rise_y2k_denim_micro_skirt.jpg',
          cut: 'Cintura baixa Y2K bem curta',
          details: 'Denim estonado com pespontos aparentes, bolsos traseiros e barra desfiada',
          recommendedMaterials: ['Stonewashed Denim'],
          hardware: ['Metal Zipper', 'Button Closure'],
          styles: ['McBling', 'Y2K', 'Brat']
        },
        {
          name: 'Calça / Legging de Couro Preta Elegante',
          image: 'assets/wardrobe/bottoms/sleek_black_tailored_leather_pants.jpg',
          cut: 'Corte slim-reto de cintura alta limpa',
          details: 'Couro liso macio preto sem tachas com zíper lateral oculto',
          recommendedMaterials: ['Smooth Lambskin Leather'],
          hardware: ['Concealed Side Zipper'],
          styles: ['Mob Wife', 'Office Siren', 'Dark Luxury']
        },
        {
          name: 'Saia Midi Plissada Fluida de Alfaiataria / Crepe',
          image: 'assets/wardrobe/bottoms/fluid_pleated_crepe_midi_skirt.jpg',
          cut: 'Midi na altura da canela com pregas finas e caimento fluido',
          details: 'Crepe de seda fosco taupe com cós limpo e zíper lateral oculto',
          recommendedMaterials: ['Matte Silk Crepe'],
          hardware: ['Concealed Side Zipper'],
          styles: ['Librarian Chic', 'Light Academia', 'Corporate Chic', 'Business Casual']
        },
        {
          name: 'Vestido / JSK Estampado Campestre (Gingham / Morangos)',
          image: 'assets/wardrobe/bottoms/country_gingham_strawberry_jsk_dress.jpg',
          cut: 'Sem mangas com lastex no busto e saia rodada na altura do joelho',
          details: 'Algodão vichy rosa e creme com estampa de morangos e barra em laise',
          recommendedMaterials: ['Gingham Cotton', 'Eyelet Lace'],
          hardware: ['Back Waist Ties'],
          styles: ['Cottage Lolita', 'Dollette', 'Lovecore', 'Shoujo Kei']
        },
        {
          name: 'Vestido Minissaia com Rosas e Babados (Hime/Agejo)',
          image: 'assets/wardrobe/bottoms/hime_gyaru_rose_ruffle_mini_dress.jpg',
          cut: 'Curto acinturado com decote coração e saia de babados em camadas',
          details: 'Chiffon rosa pastel com estampa de rosas grandes, renda e laço central',
          recommendedMaterials: ['Chiffon', 'Floral Lace', 'Satin'],
          hardware: ['Concealed Back Zipper'],
          styles: ['Hime Gyaru', 'Larme Kei', 'Lovecore']
        },
        {
          name: 'Saia / Vestido Solto de Gaze e Renda Rústica (Mori)',
          image: 'assets/wardrobe/bottoms/mori_kei_gauze_layered_smock_dress.jpg',
          cut: 'Corte amplo em A sem marcar a cintura',
          details: 'Gaze dupla de algodão bege cru com camadas irregulares de renda vintage',
          recommendedMaterials: ['Double Cotton Gauze', 'Antique Lace'],
          hardware: [],
          styles: ['Mori Kei Romântico', 'Mori Kei', 'Cottagecore']
        },
        {
          name: 'Calça Skinny Preta / Colorida Rasgada (Drainpipe)',
          image: 'assets/wardrobe/bottoms/black_distressed_skinny_drainpipe_jeans.jpg',
          cut: 'Modelagem bem justa ao corpo até o tornozelo',
          details: 'Denim stretch preto com rasgos nos joelhos e cinco bolsos',
          recommendedMaterials: ['Stretch Black Denim'],
          hardware: ['Metal Zipper', 'Rivets'],
          styles: ['Emo', 'Scene', 'Punk', 'Deathrock', 'Indie Sleaze', 'Pastel Goth']
        },
        {
          name: 'Calça Bondage Tripp NYC (Baggy com Correntes & Zíperes)',
          image: 'assets/wardrobe/bottoms/black_baggy_bondage_pants_chains.jpg',
          cut: 'Ultra-larga com bolsos cargo e tiras cruzadas',
          details: 'Sarja pesada preta com correntes metálicas, argolas D-ring e zíperes',
          recommendedMaterials: ['Heavy Cotton Twill'],
          hardware: ['Silver Chains', 'D-Rings', 'Metal Zippers'],
          styles: ['Mall Goth', 'Cyber Goth', 'Rivethead', 'Punk']
        },
        {
          name: 'Minissaia / Calça Pastel Goth (Tule Preto / Ossos)',
          image: 'assets/wardrobe/bottoms/pastel_goth_black_tulle_strapped_skirt.jpg',
          cut: 'Minissaia plissada com camada de tule e tiras pendentes',
          details: 'Sarja preta e tule com cinto de ilhoses lilás e argolas D-ring',
          recommendedMaterials: ['Black Twill', 'Sheer Tulle'],
          hardware: ['Silver D-Rings', 'Grommet Belt'],
          styles: ['Pastel Goth']
        },
        {
          name: 'Saia Assimétrica Renda/Chiffon Desfiada (Hanky Hem)',
          image: 'assets/wardrobe/bottoms/whimsigoth_asymmetrical_hanky_hem_skirt.jpg',
          cut: 'Midi/longa assimétrica com barra em pontas irregulares',
          details: 'Chiffon roxo-ameixa e renda preta desfiada em camadas fluidas',
          recommendedMaterials: ['Sheer Chiffon', 'Distressed Lace'],
          hardware: ['Side Zipper'],
          styles: ['Whimsigoth', 'Fairy Grunge', 'Romantic Goth']
        },
        {
          name: 'Vestido Smock Amplo em Gaze (Sem Cintura)',
          image: 'assets/wardrobe/bottoms/mori_kei_gauze_tent_smock_dress.jpg',
          cut: 'Silhueta trapézio ampla sem marcação de cintura',
          details: 'Gaze dupla de algodão sálvia-aveia com botões de madeira frontais',
          recommendedMaterials: ['Double Cotton Gauze'],
          hardware: ['Wooden Buttons'],
          styles: ['Mori Kei', 'Cottagecore', 'Forestcore']
        },
        {
          name: 'Saia Assimétrica em Pontas (Handkerchief Hem) / Renda Costeira',
          image: 'assets/wardrobe/bottoms/sea_witch_tattered_lace_hanky_skirt.jpg',
          cut: 'Longa assimétrica com pontas irregulares esfarrapadas',
          details: 'Chiffon azul-abissal e renda de rede desfiada',
          recommendedMaterials: ['Frayed Chiffon', 'Netted Lace'],
          hardware: ['Elasticated Waist'],
          styles: ['Fairycore', 'Sea Witch', 'Boho Chic', 'Whimsigoth']
        },
        {
          name: 'Calça / Jardineira de Veludo Cotelê Terroso',
          image: 'assets/wardrobe/bottoms/moss_green_corduroy_bib_overalls.jpg',
          cut: 'Macacão amplo reto com bolso frontal no peito',
          details: 'Veludo cotelê grosso verde-musgo com fivelas de latão envelhecido',
          recommendedMaterials: ['Wide-Wale Corduroy'],
          hardware: ['Antique Brass Hardware'],
          styles: ['Goblincore', 'Cabincore', 'Forestcore']
        },
        {
          name: 'Calça Cargo Desgastada / Remendada de Deserto',
          image: 'assets/wardrobe/bottoms/wasteland_patched_desert_cargo_pants.jpg',
          cut: 'Reta utilitária com bolsos foleados e remendos visíveis',
          details: 'Sarja cáqui desgastada com joelheiras de couro gasto e costura aparente',
          recommendedMaterials: ['Weathered Twill', 'Distressed Leather'],
          hardware: ['Heavy Whipstitching'],
          styles: ['Post-Apocalyptic', 'Dieselpunk']
        },
        {
          name: 'Macacão Utilitário Solar Limpo (Linho/Algodão Oliva & Dourado)',
          image: 'assets/wardrobe/bottoms/solarpunk_clean_olive_gold_jumpsuit.jpg',
          cut: 'Macacão funcional limpo de gola assimétrica',
          details: 'Linho e algodão orgânico oliva-sálvia com botões dourados escovados',
          recommendedMaterials: ['Organic Linen-Cotton'],
          hardware: ['Brushed Brass Snaps'],
          styles: ['Solarpunk', 'Farmcore']
        },
        {
          name: 'Vestido Cintura Império em Musselina / Seda (Regency)',
          image: 'assets/wardrobe/bottoms/regencycore_empire_waist_muslin_gown.jpg',
          cut: 'Cintura marcada logo abaixo do busto caindo reta até os pés',
          details: 'Musselina azul-pó sobre seda com decote quadrado e mangas bufantes',
          recommendedMaterials: ['Cotton Muslin', 'Silk Lining'],
          hardware: ['Satin Underbust Ribbon'],
          styles: ['Regencycore', 'Cottagecore', 'Princesscore']
        },
        {
          name: 'Saia Longa / Vestido Edwardiano de Renda Branca',
          image: 'assets/wardrobe/bottoms/edwardian_white_valenciennes_lace_skirt.jpg',
          cut: 'Corte sino até os tornozelos',
          details: 'Algodão batista marfim com nervuras verticais e faixas de renda Valenciennes',
          recommendedMaterials: ['Cotton Batiste', 'Valenciennes Lace'],
          hardware: ['Concealed Closure'],
          styles: ['Edwardian', 'Cottagecore', 'Victorian-Inspired']
        },
        {
          name: 'Calça Jeans Clássica Reta / Bootcut (Selvedge 501 / Wrangler)',
          image: 'assets/wardrobe/bottoms/classic_indigo_selvedge_straight_jeans.jpg',
          cut: 'Corte reto clássico tradicional com barra dobrada larga',
          details: 'Denim selvedge índigo escuro com rebites de cobre e pesponto caramelo',
          recommendedMaterials: ['Raw Selvedge Denim'],
          hardware: ['Copper Rivets', 'Metal Button Fly'],
          styles: ['Americana', 'Westerncore', 'Rockabilly', 'Vintage Workwear']
        },
        {
          name: 'Vestido Trapézio / Shift Dress Geométrico Anos 60',
          image: 'assets/wardrobe/bottoms/mod_60s_colorblock_trapeze_shift_dress.jpg',
          cut: 'Sem mangas em linha A reta acima do joelho',
          details: 'Gabardine estruturada em blocos geométricos preto, branco e mostarda',
          recommendedMaterials: ['Structured Gabardine'],
          hardware: ['Concealed Back Zipper'],
          styles: ['Mod 60s', 'Space Age']
        },
        {
          name: 'Saia Volumosa Rococó / Anágua Pastel (Pannier Skirt)',
          image: 'assets/wardrobe/bottoms/rococore_pastel_pannier_taffeta_skirt.jpg',
          cut: 'Volume lateral amplo estilo século XVIII',
          details: 'Tafetá de seda rosa-macaron com drapeados, renda chantilly e laços',
          recommendedMaterials: ['Silk Taffeta', 'Chantilly Lace'],
          hardware: ['Satin Ribbon Bows'],
          styles: ['Rococore', 'Gothic Lolita', 'Princesscore']
        },
        {
          name: 'Calça Cargo Militar Camuflada / Sarja Oliva',
          image: 'assets/wardrobe/bottoms/military_olive_twill_cargo_pants.jpg',
          cut: 'Reta utilitária com bolsos foleados laterais',
          details: 'Ripstop verde-oliva fosco com tiras de cintura e cordão na barra',
          recommendedMaterials: ['Matte Military Ripstop'],
          hardware: ['Buttoned Flaps', 'Drawstring Cuffs'],
          styles: ['Militarycore', 'Workwear', 'Grunge']
        },
        {
          name: 'Legging Cintura Alta Pastel / Neutra (Butter-Soft)',
          image: 'assets/wardrobe/bottoms/pilates_blush_butter_soft_leggings.jpg',
          cut: 'Cintura alta modeladora até o tornozelo',
          details: 'Poliamida fosca ultra-macia rosa-blush com cós anatômico sem costura',
          recommendedMaterials: ['Butter-Soft Polyamide'],
          hardware: [],
          styles: ['Pilates Princess', 'Athleisure', 'Gymcore']
        },
        {
          name: 'Calça Reta de Lona Marítima / Sarja Encerada',
          image: 'assets/wardrobe/bottoms/fisherman_waxed_navy_canvas_trousers.jpg',
          cut: 'Perna reta ampla resistente à água',
          details: 'Lona de algodão encerada azul-marinho com costuras duplas reforçadas',
          recommendedMaterials: ['Waxed Cotton Canvas'],
          hardware: ['Button Closure'],
          styles: ['Fisherman Aesthetic', 'Workwear', 'Cabincore']
        },
        {
          name: 'Saia Curta com Suspensórios & Laços (Jirai Kei)',
          image: 'assets/wardrobe/bottoms/jirai_kei_black_suspender_mini_skirt.jpg',
          cut: 'Minissaia plissada cintura alta com alças removíveis de babado',
          details: 'Sarja preta com botões prateados de coração e lacinhos de cetim',
          recommendedMaterials: ['Black Twill', 'Satin Ribbon'],
          hardware: ['Heart Buttons'],
          styles: ['Jirai Kei', 'Kogal']
        },
        {
          name: 'Bermuda de Alfaiataria Ouji (Prince Shorts)',
          image: 'assets/wardrobe/bottoms/ouji_black_tailored_prince_shorts.jpg',
          cut: 'Bermuda estruturada até o joelho com pregas frontais',
          details: 'Alfaiataria preta com cós alto, abas laterais abotoadas e barra dobrada',
          recommendedMaterials: ['Tailored Wool Blend'],
          hardware: ['Silver Side Buttons'],
          styles: ['Ouji Fashion', 'Dark Academia']
        },
        {
          name: 'Saia Longa Vitoriana de Lã / Veludo (Sem Engrenagens)',
          image: 'assets/wardrobe/bottoms/victorian_burgundy_velvet_walking_skirt.jpg',
          cut: 'Cintura alta ajustada caindo até os tornozelos com pregas atrás',
          details: 'Lã e veludo vinho-borgonha com fileira frontal de botões forrados',
          recommendedMaterials: ['Wool & Velvet'],
          hardware: ['Fabric-Covered Buttons'],
          styles: ['Victorian-Inspired', 'Romantic Goth', 'Dark Academia']
        },
    ]
    },

    footwearAndHosiery: {
      id: 'footwearAndHosiery',
      label: 'Calçados & Pés (Footwear)',
      icon: '👢',
      order: 6,
      desc: 'Extensão da base do corpo; define o peso visual, estatura e marcha.',
      items: [
        // Bases Originais com Imagens Preservadas
        {
          name: 'Coturno Militar de Combate 14 Ilhoses',
          image: 'assets/wardrobe/footwear/coturno_militar.jpg',
          cut: 'Cano alto até a panturrilha com biqueira reforçada e contraforte firme',
          details: 'Cadarços longos passados por 14 pares de ilhoses metálicos, zíper lateral para calce rápido, solado tratorado lug sole',
          recommendedMaterials: ['Smooth Leather', 'Tread Rubber'],
          hardware: ['Metal Eyelets and Laces', 'Chrome Metal Zipper'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Indie Sleaze', 'Street Goth', 'Skate Punk', 'Emo', 'Cyberpunk', 'Dieselpunk']
        },
        {
          name: 'Tênis Chunky Skate Anos 2000',
          image: 'assets/wardrobe/footwear/tenis_skate_chunky.jpg',
          cut: 'Língua ultra-acolchoada volumosa, cano baixo arredondado e cadarços largos de 2cm',
          details: 'Painéis sobrepostos de camurça com pespontos duplos, perfurações de respirabilidade na biqueira, solado vulcanizado',
          recommendedMaterials: ['Suede', 'Heavy Canvas', 'Tread Rubber'],
          hardware: ['Metal Eyelets and Laces'],
          styles: ['Skater (Largo, confortável & streetwear)', 'Y2K (Futurismo pop anos 2000)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Skate Punk', 'Acubi Style']
        },
        {
          name: 'Sapato Mary Jane com Salto Bloco e Plataforma',
          image: 'assets/wardrobe/footwear/sapato_mary_jane.jpg',
          cut: 'Bico redondo espaçoso, decote cavado e tira única ou dupla no peito do pé com fivela',
          details: 'Salto bloco grosso de 7cm combinado com meia-pata frontal de 3cm para conforto',
          recommendedMaterials: ['Patent Leather', 'Smooth Leather', 'Cotton Velvet'],
          hardware: ['Pin Buckle and Strap Keeper'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Coquette (Laços, rendas & romantismo delicado)', 'Jirai Kei (Laços pretos/rosa, babados e plataformas)', 'Preppy (Universitário clássico & esportivo)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)']
        },
        {
          name: 'Sapato Loafer de Alfaiataria com Sola Tratorada',
          image: 'assets/wardrobe/footwear/loafer_tratorado.jpg',
          cut: 'Mocassim clássico de calce slip-on com recorte gravata no peito do pé ou bridão metálico',
          details: 'Costura manual em relevo no contorno da pala superior, vira saliente pespontada, solado tratorado',
          recommendedMaterials: ['Smooth Leather', 'Suede', 'Tread Rubber'],
          hardware: ['Horsebit Metal Bridle'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Preppy (Universitário clássico & esportivo)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Office Siren (Corporativo sensual & estruturado)']
        },
        {
          name: 'Polainas / Aquecedores de Perna (Leg Warmers)',
          image: 'assets/wardrobe/footwear/polainas_leg_warmers.jpg',
          cut: 'Tubulares folgados que cobrem da panturrilha até repousar em dobras sobre os calçados',
          details: 'Tricô canelado solto volumoso que cria dobras empilhadas horizontais',
          recommendedMaterials: ['Wool-Blend Cable Knit', 'Fine-Gauge Rib Knit', 'Faux Fur / Plush'],
          hardware: [],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Y2K (Futurismo pop anos 2000)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Gymcore (Moletons oversized, faixas e roupas de treino)']
        },

        // == 1. BOTAS MILITARES & ALTERNATIVAS ==
        {
          name: 'Coturno Punk / Grunge Industrial (Tratorado com Ganchos)',
          image: 'assets/wardrobe/footwear/coturno_punk_grunge_tratorado.jpg',
          cut: 'Robusta e fechada com peso visual elevado e sola de alto relevo',
          details: 'Cano médio na altura do tornozelo/canela, solado espesso com ressaltos profundos (lug sole), biqueira reforçada, cadarços longos cruzados por ilhoses e ganchos metálicos',
          recommendedMaterials: ['Smooth Leather', 'Heavy Canvas', 'Tread Rubber'],
          hardware: ['Boot Speed Hooks and D-Rings', 'Metal Eyelets and Laces'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Fairy Grunge', 'Rivethead']
        },
        {
          name: 'Botas de Plataforma Góticas (Demonia / New Rock)',
          image: 'assets/wardrobe/footwear/botas_plataforma_goticas.jpg',
          cut: 'Exagerada, pesada e de forte presença arquitetônica dramática',
          details: 'Plataforma espessa sob o antepé combinada com salto bloco alto, múltiplas fivelas prateadas, tiras cruzadas, ilhoses proeminentes e biqueira quadrada ou angular',
          recommendedMaterials: ['Patent Leather', 'Faux Leather', 'Tread Rubber'],
          hardware: ['Pin Buckle and Strap Keeper', 'Metal Eyelets and Laces', 'D-Ring and Roller Buckle'],
          styles: ['Cyber Goth (PVC, plataformas industriais & neon)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Street Goth']
        },

        // == 2. TÊNIS DE TRILHA TÉCNICA (TRAIL RUNNERS) ==
        {
          name: 'Tênis de Trilha Técnica Gorpcore (Salomon Quicklace)',
          image: 'assets/wardrobe/footwear/tenis_trilha_gorpcore.jpg',
          cut: 'Esportiva, aerodinâmica e estruturada para alta performance outdoor',
          details: 'Cabedal anatômico respirável, biqueira protegida em borracha, solado técnico com cravos profundos para aderência, sistema de cadarço rápido Quicklace e fitas refletivas',
          recommendedMaterials: ['Athletic Mesh', 'Tread Rubber', 'Neoprene & Ballistic Nylon / Kevlar'],
          hardware: ['Quicklace Kevlar Cord & Stopper'],
          styles: ['Gorpcore (Outdoor técnico no cotidiano)', 'Techwear (Funcionalidade urbana futurista)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)']
        },

        // == 3. SAPATOS MARY JANE VARIANTES ==
        {
          name: 'Sapato Mary Jane Delicado (Preppy / Lolita / Coquette)',
          image: 'assets/wardrobe/footwear/sapato_mary_jane_delicado.jpg',
          cut: 'Arredondada ou quadrada delicada com decote baixo expondo o peito do pé',
          details: 'Sola fina ou salto bloco moderado, uma ou duas tiras horizontais com fivelas delicadas sobre o peito do pé, acabamento polido ou em verniz brilhante',
          recommendedMaterials: ['Smooth Leather', 'Patent Leather', 'Silk Satin'],
          hardware: ['Pin Buckle and Strap Keeper'],
          styles: ['Preppy (Universitário clássico & esportivo)', 'Coquette (Laços, rendas & romantismo delicado)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Jirai Kei (Laços pretos/rosa, babados e plataformas)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Blokette', 'Librarian Chic', 'Cottage Lolita']
        },
        {
          name: 'Sapato Mary Jane Tratorado Gothic / Dark Academia',
          image: 'assets/wardrobe/footwear/sapato_mary_jane_tratorado.jpg',
          cut: 'Pesada e imponente, combinando a delicadeza do cabedal com solado tratorado robusto',
          details: 'Solado tratorado espesso ou plataforma baixa, bico quadrado ou arredondado largo, fivelas metálicas robustas, tiras duplas e pespontos aparentes',
          recommendedMaterials: ['Smooth Leather', 'Patent Leather', 'Tread Rubber'],
          hardware: ['Pin Buckle and Strap Keeper', 'Metal Eyelets and Laces'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Jirai Kei (Laços pretos/rosa, babados e plataformas)', 'Grunge (Flanela desgastada, jeans rasgado & botas)']
        },

        // == 4. SAPATOS OXFORD E BROGUES ==
        {
          name: 'Sapato Oxford Brogue Clássico (Alfaiataria & Dark Academia)',
          image: 'assets/wardrobe/footwear/sapato_oxford_brogue.jpg',
          cut: 'Estruturada, formal e simétrica com amarração fechada (closed lacing)',
          details: 'Abas integradas ao cabedal, biqueira clássica cap-toe, salto baixo de madeira/couro, perfurações decorativas brogueing na biqueira e costuras laterais, cadarços finos encerados',
          recommendedMaterials: ['Smooth Leather', 'Tread Rubber'],
          hardware: ['Metal Eyelets and Laces'],
          styles: ['Dark Academia (Acadêmico vintage & sombrio)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Librarian Chic']
        },

        // == 5. LOAFERS / MOCASSINS ==
        {
          name: 'Loafer Penny / Horsebit Clássico (Old Money & Office Siren)',
          image: 'assets/wardrobe/footwear/loafer_penny_horsebit.jpg',
          cut: 'Sapato baixo sem cadarços de entrada aberta slip-on e linhas limpas impecáveis',
          details: 'Cabedal cobrindo o peito do pé com tira frontal vazada (penny loafer) ou bridão metálico dourado (horsebit), sola de couro fina ou salto bloco baixo discreto',
          recommendedMaterials: ['Smooth Leather', 'Suede'],
          hardware: ['Horsebit Metal Bridle'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Office Siren (Corporativo sensual & estruturado)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Preppy (Universitário clássico & esportivo)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Librarian Chic', 'Sloane Ranger', 'Light Academia']
        },

        // == 6. TÊNIS RETRÔ DE SKATE & RUNNER ==
        {
          name: 'Tênis Retrô de Skate Vulcanizado (Vans / Converse Style)',
          image: 'assets/wardrobe/footwear/tenis_skate_vulcanizado.jpg',
          cut: 'Baixa e resistente de perfil plano com solado vulcanizado de borracha envolvente',
          details: 'Lona de algodão pesada combinada com painéis de camurça no bico e calcanhar, vira de borracha lateral com friso colorido, cadarços de algodão planos',
          recommendedMaterials: ['Heavy Canvas', 'Suede', 'Gum Rubber'],
          hardware: ['Metal Eyelets and Laces'],
          styles: ['Skater (Largo, confortável & streetwear)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Normcore (Básico, neutro & despretensioso)', 'Streetwear Japonês', 'Emo']
        },
        {
          name: 'Tênis Retrô de Corrida Runner (Vintage Esportivo Anos 80/90)',
          image: 'assets/wardrobe/footwear/tenis_retro_running.jpg',
          cut: 'Aerodinâmica clássica com bico ligeiramente erguido e solado de espuma moldada amortecida',
          details: 'Sobreposição de painéis em malha mesh respirável, camurça felpuda e acabamentos sintéticos coloridos em blocos de cor nostálgicos',
          recommendedMaterials: ['Athletic Mesh', 'Suede', 'EVA Foam'],
          hardware: ['Metal Eyelets and Laces'],
          styles: ['Normcore (Básico, neutro & despretensioso)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Y2K (Futurismo pop anos 2000)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)']
        },

        // == 7. BOTAS WESTERN / COWBOY ==
        {
          name: 'Botas Western Cowboy Tradicionais (Bico Fino & Bordados)',
          image: 'assets/wardrobe/footwear/botas_western_cowboy.jpg',
          cut: 'Cano médio ou alto estruturado, bico afilado fino e salto inclinado cubano marcante',
          details: 'Ausência de cadarços com puxadores internos nas laterais do cano, costuras decorativas em relevo no cano e peito do pé com motivos florais ou geométricos',
          recommendedMaterials: ['Tooled Leather', 'Smooth Leather', 'Suede'],
          hardware: [],
          styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Coastal Cowgirl']
        },

        // == 8. SAPATILHAS DE BALÉ (BALLET FLATS) ==
        {
          name: 'Sapatilhas de Balé Delicadas (Balletcore / Coquette)',
          image: 'assets/wardrobe/footwear/sapatilhas_bale_delicadas.jpg',
          cut: 'Baixa e levíssima, extremamente próxima à anatomia natural do pé com decote arredondado cavado',
          details: 'Sola ultrafina de couro ou borracha, pequeno laço frontal de fita de cetim, fita elástica no peito do pé ou tiras longas de amarração no tornozelo',
          recommendedMaterials: ['Silk Satin', 'Smooth Leather'],
          hardware: ['Satin Ribbon Ties', 'Woven Elastic Band'],
          styles: ['Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Coquette (Laços, rendas & romantismo delicado)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Blokette', 'Angelcore', 'Lovecore']
        },

        // == 9. BOTAS DE MONTARIA (RIDING BOOTS) ==
        {
          name: 'Botas de Montaria Equestres (Equestrian Riding Boots)',
          image: 'assets/wardrobe/footwear/botas_montaria_equestres.jpg',
          cut: 'Cano longo e reto próximo ao joelho com linhas limpas, sóbrias e estruturadas',
          details: 'Salto baixo largo de madeira/couro, biqueira arredondada suave, zíper lateral discreto ou puxadores de calce, sem ornamentos exagerados',
          recommendedMaterials: ['Smooth Leather'],
          hardware: ['Chrome Metal Zipper', 'Pin Buckle and Strap Keeper'],
          styles: ['Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Preppy (Universitário clássico & esportivo)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Sloane Ranger']
        },

        // == 10. BOTAS CHELSEA ==
        {
          name: 'Botas Chelsea Clássicas (Painel Elástico Lateral)',
          image: 'assets/wardrobe/footwear/botas_chelsea_classicas.jpg',
          cut: 'Cano curto no tornozelo, bico arredondado ou levemente quadrado com linhas limpas e práticas',
          details: 'Painéis elásticos laterais verticais facilitando o calce slip-on, puxador de fita de tecido na parte traseira do cano, sola de couro ou borracha tratorada discreta',
          recommendedMaterials: ['Smooth Leather', 'Suede', 'Tread Rubber'],
          hardware: ['Woven Elastic Band'],
          styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Business Casual (Chinos, blazers & formal despojado)', 'Normcore (Básico, neutro & despretensioso)', 'Indie Sleaze', 'Sloane Ranger']
        },

        // == 11. SCARPINS (PUMPS) ==
        {
          name: 'Scarpin de Salto Fino e Bico Fino (Office Siren Pumps)',
          image: 'assets/wardrobe/footwear/scarpin_salto_fino_bico_fino.jpg',
          cut: 'Fechado com silhueta esguia, bico pontudo afiado e salto fino alto',
          details: 'Decote profundo no peito do pé que alonga a perna, solado fino elegante, acabamento polido ou em verniz brilhante',
          recommendedMaterials: ['Smooth Leather', 'Patent Leather'],
          hardware: ['Heel Tip & Metal Heel Cap'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Quiet Luxury (Luxo minimalista sem logotipos)']
        },

        // == 12. CLOGS E TAMANCOS ==
        {
          name: 'Clogs de Madeira com Tachas Laterais (Tamancos Boho)',
          image: 'assets/wardrobe/footwear/clogs_madeira_tachas.jpg',
          cut: 'Volumosa e rústica com solado anatômico esculpido em bloco de madeira e calcanhar aberto',
          details: 'Solado de madeira esculpida com salto grosso, cabedal de couro encorpado fixado por tachas metálicas nas laterais, bico arredondado amplo',
          recommendedMaterials: ['Smooth Leather', 'Carved Natural Wood'],
          hardware: ['Copper Rivets and Burrs', 'Pyramid Studs'],
          styles: ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Mori Kei Romântico']
        },

        // == 13. MEIAS & HOSIERY ESPECIALIZADAS ==
        {
          name: 'Meias 3/4 Brancas Colegiais (Knee-High Socks)',
          image: 'assets/wardrobe/footwear/meias_3_4_brancas_colegiais.jpg',
          cut: 'Tubulares ajustadas com punho elástico canelado terminando logo abaixo do joelho',
          details: 'Malha de algodão canelada branca opaca; acentua a divisão visual da perna, estética delicada e nostálgica',
          recommendedMaterials: ['Cotton Rib Sock Knit'],
          hardware: ['Woven Elastic Band'],
          styles: ['Preppy (Universitário clássico & esportivo)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Coquette (Laços, rendas & romantismo delicado)', 'Cottage Lolita', 'Mizuiro']
        },
        {
          name: 'Meia-Calça Preta Opaca 80 Denier (Tights)',
          image: 'assets/wardrobe/footwear/meia_calca_preta_opaca_80d.jpg',
          cut: 'Segunda pele de compressão uniforme da ponta dos pés até a cintura',
          details: 'Cobertura fosca 80 Denier profunda sem transparência; cria linha visual contínua, alongada, elegante e sofisticada',
          recommendedMaterials: ['Opaque Matte Polyamide (80D)'],
          hardware: ['Woven Elastic Band'],
          styles: ['Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Librarian Chic']
        },
        {
          name: 'Meias com Borda de Renda Coquette / Rococó (Lace Trim Socks)',
          image: 'assets/wardrobe/footwear/meias_borda_renda_coquette.jpg',
          cut: 'Cano curto na altura do tornozelo com babados ornamentais de renda estruturada',
          details: 'Borda superior debruada com babados de renda chantilly ou laise e pequeno laço de fita de cetim; estética romântica e ricamente detalhada',
          recommendedMaterials: ['Cotton Rib Sock Knit', 'Stretch Floral Lace'],
          hardware: ['Satin Ribbon Ties'],
          styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Jirai Kei (Laços pretos/rosa, babados e plataformas)', 'Blokette', 'Angelcore', 'Cottage Lolita']
        },
        {
          name: 'Meia-Calça Arrastão Fishnet (Losangos Médios/Largos)',
          image: 'assets/wardrobe/footwear/meia_calca_arrastao_fishnet.jpg',
          cut: 'Trama de rede elástica em padrão geométrico de losangos por toda a extensão das pernas',
          details: 'Losangos pretos bem marcados que criam contraste agressivo de texturas sobre a pele; peso visual marcante alternativo',
          recommendedMaterials: ['Open-Diamond Fishnet Mesh', 'Sheer Nylon'],
          hardware: ['Woven Elastic Band'],
          styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Indie Sleaze (Cena indie anos 2000 & vintage)']
        },
        {
          name: 'Sapato de Salto Kitten Heel / Luís XV Rococó',
          image: 'assets/wardrobe/footwear/sapato_salto_kitten_heel.jpg',
          cut: 'Decote baixo refinado com salto carretel clássico baixo curvado (Kitten ou Luís XV)',
          details: 'Salto esculpido curvado gracioso de 3 a 5cm, bico fino ou arredondado com fivela de pedraria ou lacinho no peito do pé',
          recommendedMaterials: ['Silk Satin', 'Cotton Velvet', 'Smooth Leather'],
          hardware: ['Rhinestone Cup Chain', 'Heel Tip & Metal Heel Cap'],
          styles: ['Coquette (Laços, rendas & romantismo delicado)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Office Siren (Corporativo sensual & estruturado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Old Money (Clássico aristocrático & tecidos nobres)']
        },
      { name: 'Rainbow Striped Knee Socks', image: 'assets/wardrobe/footwear/rainbow_striped_knee_socks.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Rib Sock Knit', 'Wool-Blend Terry Knit'], hardware: [], styles: ['Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)'] },
      { name: 'Chunky Platform Sandals', image: 'assets/wardrobe/footwear/chunky_platform_sandals.jpg', cut: '', details: '', recommendedMaterials: ['Smooth White Leather', 'Smooth Leather', 'Patent Leather'], hardware: ['Pin Buckle and Strap Keeper'], styles: ['Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Y2K (Futurismo pop anos 2000)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'McBling (Veludo, strass & logos 2000s)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)'] },
      { name: 'Iridescent Fish-Scale Tights', image: 'assets/wardrobe/footwear/iridescent_fish_scale_tights.jpg', cut: '', details: '', recommendedMaterials: ['Iridescent Fish-Scale Sheer', 'Sheer Nylon'], hardware: [], styles: ['Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)'] },
      { name: 'Bow Over-the-Knee Socks', image: 'assets/wardrobe/footwear/bow_over_the_knee_socks.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Rib Sock Knit'], hardware: ['Satin Ribbon Ties'], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Coquette (Laços, rendas & romantismo delicado)', 'Blokette (Camisa esportiva com toques delicados)', 'Dollette (Estilo boneca com acabamento polido)', 'Yume Kawaii (Fofura onírica com toques etéreos)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Larme Kei (Doçura moderna e melancólica)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Lovecore'] },
      { name: 'Espadrille Wedge Sandals', image: 'assets/wardrobe/footwear/espadrille_wedge_sandals.jpg', cut: '', details: '', recommendedMaterials: ['Natural Jute', 'Heavy Canvas', 'Glossy Rubber'], hardware: ['Satin Ribbon Ties'], styles: ['Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Bloomcore (Estampas botânicas vibrantes & flores)'] },
      { name: 'Metallic Platform Boots', image: 'assets/wardrobe/footwear/metallic_platform_boots.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Faux Leather'], hardware: ['Chrome Metal Zipper'], styles: ['Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'McBling (Veludo, strass & logos 2000s)'] },
      { name: 'Pastel Platform Sneakers', image: 'assets/wardrobe/footwear/pastel_platform_sneakers.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Smooth White Leather', 'Tread Rubber'], hardware: ['Metal Eyelets and Laces'], styles: ['Yume Kawaii (Fofura onírica com toques etéreos)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Rainbowcore', 'Cluttercore', 'Color Blocking'] },
      { name: 'Rocking Horse Platform Shoes', image: 'assets/wardrobe/footwear/rocking_horse_platform_shoes.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Smooth Leather', 'Tread Rubber'], hardware: ['Pin Buckle and Strap Keeper'], styles: ['Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Cottage Lolita (Silhueta Lolita em estampas campestres)', 'Dollette (Estilo boneca com acabamento polido)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Larme Kei (Doçura moderna e melancólica)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Lovecore (Corações, tons de rosa/vermelho & romance)'] },
      { name: 'Rubber Wellington Boots', image: 'assets/wardrobe/footwear/rubber_wellington_boots.jpg', cut: '', details: '', recommendedMaterials: ['Glossy Rubber'], hardware: [], styles: ['Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Biopunk (Elementos orgânicos modificados & exoesqueletos)'] },
      { name: 'Heart-Buckle Platform Mary Janes', image: 'assets/wardrobe/footwear/heart_buckle_platform_mary_janes.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Smooth Leather'], hardware: ['Silver Heart-Shaped Buckle'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Larme Kei (Doçura moderna e melancólica)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Dollette (Estilo boneca com acabamento polido)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)'] },
      { name: 'Victorian Button Ankle Boots', image: 'assets/wardrobe/footwear/victorian_button_ankle_boots.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Suede'], hardware: ['Black Jet Buttons'], styles: ['Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)'] },
      { name: 'White Go-Go Boots', image: 'assets/wardrobe/footwear/white_go_go_boots.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Smooth White Leather'], hardware: ['Chrome Metal Zipper'], styles: ['Space Age (Geométrico retrô anos 60 & capacetes estilosos)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)'] },
      { name: 'Chunky Dad Sneakers', image: 'assets/wardrobe/footwear/chunky_dad_sneakers.jpg', cut: '', details: '', recommendedMaterials: ['Athletic Mesh', 'Smooth Leather', 'Tread Rubber'], hardware: ['Metal Eyelets and Laces'], styles: ['Normcore (Básico, neutro & despretensioso)', 'Blokecore (Camisas retrô & casual britânico)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Gymcore (Moletons oversized, faixas e roupas de treino)', 'Streetwear Japonês', 'Acubi Style'] },
      { name: 'Kitten Heel Slingbacks', image: 'assets/wardrobe/footwear/kitten_heel_slingbacks.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Patent Leather', 'Suede'], hardware: ['Pin Buckle and Strap Keeper'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Monochrome (Look inteiro em um único tom com variação de texturas)'] },
      { name: 'Knee-High Stiletto Boots', image: 'assets/wardrobe/footwear/knee_high_stiletto_boots.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Faux Leather', 'Patent Leather'], hardware: ['Chrome Metal Zipper'], styles: ['80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Office Siren (Corporativo sensual & estruturado)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)'] },
      { name: 'Rubber Flip-Flops', image: 'assets/wardrobe/footwear/rubber_flip_flops.jpg', cut: '', details: '', recommendedMaterials: ['Glossy Rubber', 'EVA Foam'], hardware: [], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)'] },
      { name: 'Split-Toe Tabi Boots', image: 'assets/wardrobe/footwear/split_toe_tabi_boots.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Suede'], hardware: ['Chrome Metal Zipper'], styles: ['Streetwear Japonês (Harajuku urbano & oversized)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Techwear (Funcionalidade urbana futurista)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)'] },
      { name: 'Strappy Minimalist Sandals', image: 'assets/wardrobe/footwear/strappy_minimalist_sandals.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Suede'], hardware: ['Pin Buckle and Strap Keeper'], styles: ['90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Business Casual (Chinos, blazers & formal despojado)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Angelcore'] },
      { name: 'Brothel Creepers', image: 'assets/wardrobe/footwear/brothel_creepers.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Crepe Rubber', 'Smooth Leather'], hardware: ['Metal Eyelets and Laces'], styles: ['Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Fairy Grunge (Sobreposições escuras com elementos da floresta)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)'] },
      { name: 'Minimal White Court Sneakers', image: 'assets/wardrobe/footwear/minimal_white_court_sneakers.jpg', cut: '', details: '', recommendedMaterials: ['Smooth White Leather', 'Smooth Leather', 'Gum Rubber'], hardware: ['Metal Eyelets and Laces'], styles: ['Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Preppy (Universitário clássico & esportivo)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Business Casual (Chinos, blazers & formal despojado)', 'Normcore (Básico, neutro & despretensioso)', 'Mizuiro (Tons de azul celeste suave com estética doce)', 'Ulzzang (Proporções harmoniosas, moletons e silhuetas delicadas)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Color Blocking'] },
      { name: 'Seamed Back-Line Stockings', image: 'assets/wardrobe/footwear/seamed_back_line_stockings.jpg', cut: '', details: '', recommendedMaterials: ['Sheer Nylon'], hardware: [], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Hime Gyaru (Princesa exagerada com babados e laços)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)'] },
      { name: 'Suede Cork-Sole Clogs', image: 'assets/wardrobe/footwear/suede_cork_sole_clogs.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Cork', 'Smooth Leather'], hardware: ['Copper Rivets and Burrs'], styles: ['Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Normcore (Básico, neutro & despretensioso)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Mori Kei Romântico'] },
      { name: 'Suede Fringe Moccasin Boots', image: 'assets/wardrobe/footwear/suede_fringe_moccasin_boots.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Smooth Leather'], hardware: [], styles: ['70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Mori Kei Romântico (Camadas rústicas com rendas)'] },
      { name: 'T-Strap Mary Jane Heels', image: 'assets/wardrobe/footwear/t_strap_mary_jane_heels.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Smooth Leather'], hardware: ['Pin Buckle and Strap Keeper'], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)'] },
      { name: 'Wheat Nubuck Work Boots', image: 'assets/wardrobe/footwear/wheat_nubuck_work_boots.jpg', cut: '', details: '', recommendedMaterials: ['Nubuck Leather', 'Smooth Leather', 'Tread Rubber'], hardware: ['Boot Speed Hooks and D-Rings', 'Metal Eyelets and Laces'], styles: ['Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)'] },
      { name: 'Argyle Knee Socks', image: 'assets/wardrobe/footwear/argyle_knee_socks.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Rib Sock Knit', 'Wool-Blend Terry Knit'], hardware: [], styles: ['Preppy (Universitário clássico & esportivo)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)'] },
      { name: 'Gum-Sole Terrace Trainers', image: 'assets/wardrobe/footwear/gum_sole_terrace_trainers.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Gum Rubber', 'Heavy Canvas'], hardware: ['Metal Eyelets and Laces'], styles: ['Blokecore (Camisas retrô & casual britânico)', 'Blokette (Camisa esportiva com toques delicados)', 'Scumbro (Mix irreverente de estampas e streetwear)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Skater (Largo, confortável & streetwear)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)'] },
      { name: 'Shearling Mini Boots', image: 'assets/wardrobe/footwear/shearling_mini_boots.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Shearling'], hardware: [], styles: ['Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Athleisure (Leggings premium, tops esportivos & corta-ventos)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'McBling (Veludo, strass & logos 2000s)'] },
      { name: 'Slouch Loose Socks', image: 'assets/wardrobe/footwear/slouch_loose_socks.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Rib Sock Knit'], hardware: [], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)'] },
      { name: 'Wool-Blend Ski Socks', image: 'assets/wardrobe/footwear/wool_blend_ski_socks.jpg', cut: '', details: '', recommendedMaterials: ['Wool-Blend Terry Knit'], hardware: [], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)'] },
      { name: 'Moon Boots / Snow Boots', image: 'assets/wardrobe/footwear/moon_boots_snow_boots.jpg', cut: '', details: '', recommendedMaterials: ['Padded Quilted Nylon', 'Tread Rubber'], hardware: ['Drawstring Cord with Metal Aglets'], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)'] },
      { name: 'Sheer Seamless Tights', image: 'assets/wardrobe/footwear/sheer_seamless_tights.jpg', cut: '', details: '', recommendedMaterials: ['Sheer Nylon'], hardware: [], styles: ['Corporate Chic (Alfaiataria moderna & ternos)', 'Office Siren (Corporativo sensual & estruturado)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Business Casual (Chinos, blazers & formal despojado)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)'] },
      { name: 'Slip-Resistant Kitchen Clogs', image: 'assets/wardrobe/footwear/slip_resistant_kitchen_clogs.jpg', cut: '', details: '', recommendedMaterials: ['Faux Leather', 'Tread Rubber'], hardware: [], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)'] },
      { name: 'Two-Tone Saddle Oxfords', image: 'assets/wardrobe/footwear/two_tone_saddle_oxfords.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Smooth White Leather'], hardware: ['Metal Eyelets and Laces'], styles: ['Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Preppy (Universitário clássico & esportivo)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)'] },
      { name: 'Approach Climbing Shoes', image: 'assets/wardrobe/footwear/approach_climbing_shoes.jpg', cut: '', details: '', recommendedMaterials: ['Suede', 'Tread Rubber', 'Athletic Mesh'], hardware: ['Metal Eyelets and Laces'], styles: ['Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)'] },
        {
          name: 'Tênis High-Top Basquete Retrô / Avant-Garde',
          image: 'assets/wardrobe/footwear/high_top_retro_basketball_sneakers.jpg',
          cut: 'Cano alto acolchoado estilo basquete retrô com língua estruturada',
          details: 'Couro liso e camurça com cadarços largos planos e solado cupsole creme',
          recommendedMaterials: ['Full-Grain Leather', 'Suede'],
          hardware: ['Flat Cotton Laces', 'Metal Eyelets'],
          styles: ['Streetwear', 'Hypebeast', 'Street Goth', 'Skater']
        },
        {
          name: 'Chinelo Slide Esportivo com Meia',
          image: 'assets/wardrobe/footwear/sport_eva_slides_with_socks.jpg',
          cut: 'Tira larga anatômica combinada com meias cano médio caneladas',
          details: 'EVA fosco preto com solado texturizado e meias de algodão brancas',
          recommendedMaterials: ['EVA Foam', 'Ribbed Cotton'],
          hardware: [],
          styles: ['Scumbro', 'Streetwear', 'Gymcore', 'Athleisure']
        },
        {
          name: 'Sneaker Tech Runner Prata Metálico',
          image: 'assets/wardrobe/footwear/metallic_silver_y2k_tech_runner.jpg',
          cut: 'Silhueta esportiva anos 2000 de perfil aerodinâmico',
          details: 'Mesh respirável branco com painéis curvos prata metalizado e solado esculpido',
          recommendedMaterials: ['Open Mesh', 'Metallic Synthetic'],
          hardware: ['Flat Athletic Laces'],
          styles: ['Y2K', 'Y3K', 'Chromecore']
        },
        {
          name: 'Bota Tática Preta High-Top com Zíper',
          image: 'assets/wardrobe/footwear/black_tactical_zip_high_top_boot.jpg',
          cut: 'Cano alto tático estruturado monocromático preto',
          details: 'Nylon balístico e couro com zíper lateral de saque rápido e sola tratorada',
          recommendedMaterials: ['Ballistic Nylon', 'Full-Grain Leather'],
          hardware: ['Side Quick-Release Zipper', 'Speed-Lace Hooks'],
          styles: ['Techwear', 'Street Goth', 'Cyberpunk']
        },
        {
          name: 'Bota Lita / Ankle Boot Plataforma Gasta',
          image: 'assets/wardrobe/footwear/distressed_wooden_platform_lita_boot.jpg',
          cut: 'Cano curto com salto bloco grosso de madeira e meia-pata',
          details: 'Camurça taupe desgastada com cadarços e ilhós de latão envelhecido',
          recommendedMaterials: ['Distressed Suede', 'Stacked Wood'],
          hardware: ['Antique Brass Eyelets'],
          styles: ['Indie Sleaze', 'Grunge']
        },
        {
          name: 'Mule / Loafer Minimalista de Couro Macio',
          image: 'assets/wardrobe/footwear/minimalist_soft_suede_loafer_mule.jpg',
          cut: 'Bico amendoado baixo sem ferragens pesadas',
          details: 'Camurça macia areia sem forro rígido com costura manual discreta',
          recommendedMaterials: ['Soft Suede', 'Natural Leather'],
          hardware: [],
          styles: ['Quiet Luxury', 'Clean Girl', 'Business Casual', 'Old Money']
        },
        {
          name: 'Sapatilha de Cetim com Fitas de Tornozelo (Ribbon Pointe)',
          image: 'assets/wardrobe/footwear/satin_ribbon_wrap_ballet_flats.jpg',
          cut: 'Bico arredondado com amarração alta de fitas',
          details: 'Cetim rosa-blush com lacinho frontal e fitas longas cruzadas',
          recommendedMaterials: ['Silk Satin', 'Leather Sole'],
          hardware: ['Satin Ankle Ribbons'],
          styles: ['Balletcore', 'Coquette', 'Angelcore']
        },
        {
          name: 'Sapatos Winklepickers (Bico Fino Gótico 80s)',
          image: 'assets/wardrobe/footwear/gothic_80s_winklepicker_buckle_boots.jpg',
          cut: 'Bico extremamente longo e afiado com salto cubano baixo',
          details: 'Couro preto polido com três fivelas laterais prateadas',
          recommendedMaterials: ['Polished Leather'],
          hardware: ['Silver Side Buckles'],
          styles: ['Deathrock', 'Romantic Goth', 'Punk', 'Visual Kei']
        },
        {
          name: 'Sandália Outdoor de Tiras de Nylon (Estilo Teva / Chaco)',
          image: 'assets/wardrobe/footwear/granola_outdoor_webbing_sport_sandals.jpg',
          cut: 'Sandália esportiva anatômica aberta com tiras ajustáveis',
          details: 'Fitas de nylon webbing terracota e oliva com solado tratorado EVA',
          recommendedMaterials: ['Nylon Webbing', 'Contoured EVA'],
          hardware: ['Hook-and-Loop Straps'],
          styles: ['Granola', 'Beachcore', 'Gorpcore']
        },
        {
          name: 'Sapatilha / Sandália Etérea de Amarração (Ribbon Wrap)',
          image: 'assets/wardrobe/footwear/fairycore_ribbon_wrap_ethereal_flats.jpg',
          cut: 'Bico fino delicado com fitas cruzadas no tornozelo',
          details: 'Camurça menta-sálvia macia com fitas de organza e cetim',
          recommendedMaterials: ['Soft Suede', 'Sheer Organza'],
          hardware: ['Wrap Ribbons'],
          styles: ['Fairycore', 'Bloomcore', 'Balletcore', 'Cottagecore']
        },
        {
          name: 'Bota de Couro Gasta Costeira / Chelsea Rústica Preta',
          image: 'assets/wardrobe/footwear/weathered_black_coastal_chelsea_boots.jpg',
          cut: 'Cano curto Chelsea com elásticos laterais desgastados',
          details: 'Couro engraxado preto fosco rústico com solado de borracha firme',
          recommendedMaterials: ['Weathered Oiled Leather', 'Rubber'],
          hardware: ['Elastic Gussets'],
          styles: ['Sea Witch', 'Forestcore', 'Goblincore']
        },
        {
          name: 'Tênis Plataforma / Chunky Multicolorido (Color-Block)',
          image: 'assets/wardrobe/footwear/colorblock_primary_chunky_platform_sneakers.jpg',
          cut: 'Chunky plataforma de solado alto esculpido',
          details: 'Couro liso em blocos geométricos azul-cobalto, amarelo, vermelho e branco',
          recommendedMaterials: ['Smooth Leather', 'Rubber Platform'],
          hardware: ['White Flat Laces'],
          styles: ['Color Blocking', 'Rainbowcore', 'Dopamine Dressing', 'Cluttercore']
        },
    ]
    },
  
    accessories: {
      id: 'accessories',
      label: 'Joias & Acessórios',
      icon: '💍',
      order: 10,
      desc: 'Joias, cintos, lenços, gravatas e detalhes que fecham o figurino.',
      items: [
      { name: 'Beaded Charm Bracelet Stack', image: 'assets/wardrobe/accessories/beaded_charm_bracelet_stack.jpg', cut: '', details: '', recommendedMaterials: ['Glass Seed Beads'], hardware: ['Elastic Stretch Cord'], styles: ['Y2K (Futurismo pop anos 2000)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Rainbowcore (Multicolorido, arco-íris & meias listradas)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)', 'Larme Kei (Doçura moderna e melancólica)'] },
      { name: 'Chunky Stainless Chain & Pendant', image: 'assets/wardrobe/accessories/chunky_stainless_chain_pendant.jpg', cut: '', details: '', recommendedMaterials: ['Polished Stainless Steel'], hardware: ['Stainless Cuban Link Chain', 'Lobster Clasp and Extender Chain'], styles: ['Hypebeast (Marcas urbanas de luxo & sneakers)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Streetwear Japonês (Harajuku urbano & oversized)', 'Skater (Largo, confortável & streetwear)', 'Acubi Style (Tops justos, calças baggy cargo & minimalismo Y2K asiático)', 'Y3K (Hiper-futurismo espacial & tecidos inteligentes)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'K-Fashion Streetwear (Jeans wide leg, bonés e jaquetas oversized)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Scumbro'] },
      { name: 'Pearl Strand Necklace', image: 'assets/wardrobe/accessories/pearl_strand_necklace.jpg', cut: '', details: '', recommendedMaterials: ['Freshwater Pearls'], hardware: ['Pearl Strand Clasp'], styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Coquette (Laços, rendas & romantismo delicado)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Preppy (Universitário clássico & esportivo)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Balletcore (Tule, collants, cardigãs & sapatilhas)', 'Blokette', 'Angelcore'] },
      { name: 'Minimal Dial Wristwatch', image: 'assets/wardrobe/accessories/minimal_dial_wristwatch.jpg', cut: '', details: '', recommendedMaterials: ['Polished Stainless Steel', 'Smooth Leather'], hardware: ['Watch Pin Buckle and Crown'], styles: ['Quiet Luxury (Luxo minimalista sem logotipos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Normcore (Básico, neutro & despretensioso)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Monochrome (Look inteiro em um único tom com variação de texturas)', 'Tenniscore (Polos, saias plissadas brancas & cardigãs nos ombros)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Office Siren (Corporativo sensual & estruturado)', 'Preppy (Universitário clássico & esportivo)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Dark Academia', 'Athleisure', 'Gymcore'] },
      { name: 'Skinny Silk Necktie', image: 'assets/wardrobe/accessories/skinny_silk_necktie.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Silk Twill'], hardware: [], styles: ['Preppy (Universitário clássico & esportivo)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Office Siren (Corporativo sensual & estruturado)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)'] },
      { name: 'Velvet Choker with Pendant', image: 'assets/wardrobe/accessories/velvet_choker_with_pendant.jpg', cut: '', details: '', recommendedMaterials: ['Cotton Velvet', 'Sterling Silver'], hardware: ['Lobster Clasp and Extender Chain'], styles: ['Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Gothic Lolita (Vestidos vitorianos escuros estruturados)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Pastel Goth (Preto contrastando com mechas e tons pastel)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Street Goth (Sobreposição escura & botas pesadas)'] },
      { name: 'Crystal Pendant Necklace', image: 'assets/wardrobe/accessories/crystal_pendant_necklace.jpg', cut: '', details: '', recommendedMaterials: ['Raw Amethyst Crystal', 'Sterling Silver'], hardware: ['Lobster Clasp and Extender Chain'], styles: ['Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)', 'Fairycore (Mangas transparentes, elementos botânicos & fluidez)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Mori Kei (Estilo menina da floresta, camadas & gaze)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Forestcore (Tons de musgo, casacos quentes & exploração)', 'Solarpunk (Fibras ecológicas, macacões solares & verde com dourado)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Bloomcore (Estampas botânicas vibrantes & flores)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)'] },
      { name: 'Leather Belt with Statement Buckle', image: 'assets/wardrobe/accessories/leather_belt_with_statement_buckle.jpg', cut: '', details: '', recommendedMaterials: ['Tooled Leather', 'Smooth Leather'], hardware: ['Western Oval Belt Buckle'], styles: ['Westerncore (Botas de cowboy, camisas com pala & fivelas grandes)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Normcore (Básico, neutro & despretensioso)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Business Casual (Chinos, blazers & formal despojado)'] },
      { name: 'Studded & Chained Belt', image: 'assets/wardrobe/accessories/studded_chained_belt.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather'], hardware: ['Pyramid Studs', 'Silver Curb Chain', 'Pin Buckle and Strap Keeper'], styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Y2K (Futurismo pop anos 2000)'] },
      { name: 'Layered Gold Chain Necklaces', image: 'assets/wardrobe/accessories/layered_gold_chain_necklaces.jpg', cut: '', details: '', recommendedMaterials: ['Gold-Plated Brass'], hardware: ['Gold Chains', 'Lobster Clasp and Extender Chain'], styles: ['Clean Girl (Cortes retos, minimalista & neutro)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Y2K (Futurismo pop anos 2000)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Korean Minimalist (Blazers oversized, alfaiataria fluida & tons neutros)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Pilates Princess (Tons pastel, meias caneladas & bodies ajustados)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Scumbro'] },
      { name: 'Leather Wrist Cuff', image: 'assets/wardrobe/accessories/leather_wrist_cuff.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather'], hardware: ['Pyramid Studs', 'Pin Buckle and Strap Keeper'], styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Grunge (Flanela desgastada, jeans rasgado & botas)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)'] },
      { name: 'Long Plaid Wool Scarf', image: 'assets/wardrobe/accessories/long_plaid_wool_scarf.jpg', cut: '', details: '', recommendedMaterials: ['Tartan Wool'], hardware: [], styles: ['Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Preppy (Universitário clássico & esportivo)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Normcore (Básico, neutro & despretensioso)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Blokecore (Camisas retrô & casual britânico)'] },
      { name: 'Ribbon Bow Tie', image: 'assets/wardrobe/accessories/ribbon_bow_tie.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Cotton Satin'], hardware: ['Hook-and-Eye Closures'], styles: ['Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Ouji Fashion (Príncipe vitoriano com bermudas de alfaiataria e coletes)', 'Coquette (Laços, rendas & romantismo delicado)', 'Blokette (Camisa esportiva com toques delicados)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Preppy (Universitário clássico & esportivo)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Dollette (Estilo boneca com acabamento polido)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Cottage Lolita'] },
      { name: 'Silk Neck Scarf', image: 'assets/wardrobe/accessories/silk_neck_scarf.jpg', cut: '', details: '', recommendedMaterials: ['Silk Twill', 'Silk Charmeuse'], hardware: [], styles: ['Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Office Siren (Corporativo sensual & estruturado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Mod 60s (Vestidos trapézio gráficos e botas brancas)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Business Casual (Chinos, blazers & formal despojado)', 'Equestrian (Blazers de montaria, calças justas & botas de cano alto)'] },
      { name: 'Stacked Statement Rings', image: 'assets/wardrobe/accessories/stacked_statement_rings.jpg', cut: '', details: '', recommendedMaterials: ['Gold-Plated Brass', 'Crystal Rhinestones'], hardware: [], styles: ['Y2K (Futurismo pop anos 2000)', 'Indie Sleaze (Cena indie anos 2000 & vintage)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Lovecore (Corações, tons de rosa/vermelho & romance)', 'Coquette (Laços, rendas & romantismo delicado)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)'] },
      { name: 'Pearl Drop Earrings', image: 'assets/wardrobe/accessories/pearl_drop_earrings.jpg', cut: '', details: '', recommendedMaterials: ['Freshwater Pearls', 'Gold-Plated Brass'], hardware: ['Gold-Plated Ear Posts'], styles: ['Old Money (Clássico aristocrático & tecidos nobres)', 'Quiet Luxury (Luxo minimalista sem logotipos)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', 'Coquette (Laços, rendas & romantismo delicado)', 'Corporate Chic (Alfaiataria moderna & ternos)', 'Business Casual (Chinos, blazers & formal despojado)', 'Sloane Ranger (Aristocracia clássica inglesa)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Clean Girl (Cortes retos, minimalista & neutro)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Angelcore'] },
      { name: 'Spiked Studded Collar Choker', image: 'assets/wardrobe/accessories/spiked_studded_collar_choker.jpg', cut: '', details: '', recommendedMaterials: ['Smooth Leather', 'Sterling Silver'], hardware: ['Conical Spikes', 'Pyramid Studs', 'D-Ring and Roller Buckle'], styles: ['Punk (Jaqueta de couro, tachas, patches & xadrez)', 'Rivethead (Industrial pesado, calças utilitárias & coturnos)', 'Cyber Goth (PVC, plataformas industriais & neon)', 'Deathrock (Morcegos, meia arrastão & jaquetas customizadas)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Emo (Jeans skinny, franja, camisetas de banda & ilhoses)', 'Mall Goth (Visual alternativo anos 2000, correntes & spikes)', 'Skate Punk (Jeans rasgado, flanela & lona)', 'Bikercore (Jaquetas de motociclista pesadas & couro com zíperes)', 'Street Goth (Sobreposição escura & botas pesadas)', 'Visual Kei (Alfaiataria dramática teatral & rock japonês)'] },
      { name: 'Statement Gold Hoop Earrings', image: 'assets/wardrobe/accessories/statement_gold_hoop_earrings.jpg', cut: '', details: '', recommendedMaterials: ['Gold-Plated Brass'], hardware: ['Hinged Hoop Closure'], styles: ['Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Y2K (Futurismo pop anos 2000)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', '90s Minimalism (Slip dress, vestidos retos & alfaiataria clean)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)'] },
      { name: 'Tactical Webbing Belt', image: 'assets/wardrobe/accessories/tactical_webbing_belt.jpg', cut: '', details: '', recommendedMaterials: ['Nylon Webbing'], hardware: ['Quick-Release Buckle'], styles: ['Techwear (Funcionalidade urbana futurista)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)', 'Cyberpunk (Jaquetas assimétricas, vinil, leds & recortes)', 'Streetwear (Cultura urbana clássica, hoodies & baggy denim)', 'Hypebeast (Marcas urbanas de luxo & sneakers)', 'Industrial Fashion (Fitas de segurança, tiras de nylon & hardware)', 'Cybercore (Aparência androide com detalhes translúcidos)', 'Biopunk (Elementos orgânicos modificados & exoesqueletos)'] },
      { name: 'Chunky Statement Earrings & Cuffs', image: 'assets/wardrobe/accessories/chunky_statement_earrings_cuffs.jpg', cut: '', details: '', recommendedMaterials: ['Polished Resin', 'Gold-Plated Brass'], hardware: ['Gold-Plated Ear Posts'], styles: ['Maximalism (Mistura destemida de estampas, texturas & joias pesadas)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Texture Mixing (Contraste tátil de couro, tricô, cetim e renda)', 'Color Blocking (Blocos geométricos de cores contrastantes puras)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)', 'Dark Luxury (Veludo negro, seda profunda & joias extravagantes)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', '70s Hippie (Calça boca de sino, camurça, psicodélico & franjas)'] },
      { name: 'Heart Locket Necklace', image: 'assets/wardrobe/accessories/heart_locket_necklace.jpg', cut: '', details: '', recommendedMaterials: ['Gold-Plated Brass'], hardware: ['Locket Hinge and Bail', 'Lobster Clasp and Extender Chain'], styles: ['Lovecore (Corações, tons de rosa/vermelho & romance)', 'Coquette (Laços, rendas & romantismo delicado)', 'Dollette (Estilo boneca com acabamento polido)', 'Princesscore (Mangas bufantes, corpetes & realeza)', 'Larme Kei (Doçura moderna e melancólica)', 'Soft Girl (Tons pastel, cardigãs & visual meigo)', 'Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Cottage Lolita'] },
      { name: 'Phone Charm Strap', image: 'assets/wardrobe/accessories/phone_charm_strap.jpg', cut: '', details: '', recommendedMaterials: ['Freshwater Pearls', 'Glass Seed Beads'], hardware: ['Phone Strap Lanyard Loop'], styles: ['Jirai Kei (Tons rosa/preto, laços grandes & sapatos Mary Jane)', 'Decora Kei (Maximalismo de presilhas, laços & cor)', 'Harajuku Street (Mix criativo individual sem limites visuais)', 'Scene (Cores elétricas, estampas ousadas & maximalismo)', 'Y2K (Futurismo pop anos 2000)', 'Kogal (Uniforme colegial estilizado com meias soltas soltas)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Cluttercore (Muitos broches, chaveiros, patches e penduricalhos)', 'Candycore (Cores açucaradas, acessórios de confeito & alegria lúdica)', 'Larme Kei (Doçura moderna e melancólica)'] },
      { name: 'Wide Cinch Waist Belt', image: 'assets/wardrobe/accessories/wide_cinch_waist_belt.jpg', cut: '', details: '', recommendedMaterials: ['Patent Leather', 'Smooth Leather'], hardware: ['Double-Ring Gold Buckle'], styles: ['Pin-Up (Modelagens acinturadas clássicas & estampas de bolinha)', 'Rockabilly (Jaqueta de couro, jeans de dobra & anos 50)', 'Old Hollywood Glamour (Vestidos de seda, estolas & joias teatrais)', '80s Glam (Ombreiras marcadas, lamê brilhante & extravagância)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Mob Wife (Casacos volumosos, couro & joias marcantes)'] },
      { name: 'Antique Pocket Watch & Chain', image: 'assets/wardrobe/accessories/antique_pocket_watch_chain.jpg', cut: '', details: '', recommendedMaterials: ['Antique Brass'], hardware: ['Pocket Watch Chain'], styles: ['Steampunk (Engrenagens, latão, espartilhos & retrofuturismo a vapor)', 'Dieselpunk (Estética mecânica e pesada dos anos 1930-40)', 'Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Heritage Style (Tweed britânico, xadrez & botas de couro)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Americana (Denim clássico, jaquetas bomber & camisas western)', 'Atompunk (Retrofuturismo nuclear dos anos 1950)'] },
      { name: 'Cameo Brooch', image: 'assets/wardrobe/accessories/cameo_brooch.jpg', cut: '', details: '', recommendedMaterials: ['Carved Shell Cameo', 'Gold-Plated Brass'], hardware: ['Brooch Pin Back'], styles: ['Victorian-Inspired (Golas altas, camafeus, espartilhos & brocado)', 'Edwardian (Rendas delicadas, camisas brancas e saias longas)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Romantic Goth (Veludo, rendas, corpetes & vampírico)', 'Whimsigoth (Místico, veludo, luas & inspiração 90s)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)'] },
      { name: 'Fleece Neck Gaiter', image: 'assets/wardrobe/accessories/fleece_neck_gaiter.jpg', cut: '', details: '', recommendedMaterials: ['Grid Fleece', 'Cotton Jersey'], hardware: [], styles: ['Ski Bunny (Doudounes acolchoados, óculos de neve & pele sintética)', 'Gorpcore (Outdoor técnico no cotidiano)', 'Climbercore (Bermudas de escalada, mosquetões & calçados aderentes)', 'Techwear (Funcionalidade urbana futurista)', 'Fisherman Aesthetic (Gorro curto enrolado, capa de chuva & botas de borracha)', 'Cabincore (Xadrez lenhador, lã grossa & botas pesadas)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Militarycore (Camuflagem, calças cargo, parkas & sarja oliva)', 'Post-Apocalyptic (Roupas desgastadas pelo deserto, poeira & sucata)'] },
      { name: 'Rhinestone Body Chain', image: 'assets/wardrobe/accessories/rhinestone_body_chain.jpg', cut: '', details: '', recommendedMaterials: ['Crystal Rhinestones', 'Sterling Silver'], hardware: ['Rhinestone Cup Chain', 'Lobster Clasp and Extender Chain'], styles: ['Y2K (Futurismo pop anos 2000)', 'McBling (Veludo, strass & logos 2000s)', 'Gyaru (Minissaia, botas plataforma & visual bronzeado/marcante)', 'Hime Gyaru (Princesa exagerada com babados e laços)', 'Brat (Verde-limão, camisetas justas e atitude clubber rebelde)', 'Barbiecore (Rosa vibrante integral, vinil & glamour pop)', 'Dopamine Dressing (Cores ultraluminosas e estampas que trazem euforia)', 'Chromecore (Superfícies metálicas espelhadas & prata líquida)', 'Vaporwave (Gradientes neon, jaquetas retrô & estética 90s)'] },
      { name: 'Shell & Puka Necklace', image: 'assets/wardrobe/accessories/shell_puka_necklace.jpg', cut: '', details: '', recommendedMaterials: ['Puka Shells and Cowrie', 'Braided Hemp Cord'], hardware: ['Wooden Beads and Cord Knots'], styles: ['Surfcore (Bermudas de surf, camisetas soltas & tie-dye)', 'Coconut Girl (Visual tropical 2000s, miçangas & praia)', 'Beachcore (Camisas soltas de algodão, shorts & clima solar)', 'Mermaidcore (Iridescente, redes, pérolas & tons oceânicos)', 'Sea Witch (Tons escuros marinhos, tecidos esfarrapados & conchas)', 'Coastal Cowgirl (Botas de cowboy com vestidos e linho praiano)', 'Boho Chic (Franjas, batas, crochê & tecidos fluidos)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)'] },
      { name: 'Tulle Fairy Wings', image: 'assets/wardrobe/accessories/tulle_fairy_wings.jpg', cut: '', details: '', recommendedMaterials: ['Iridescent Wired Tulle'], hardware: ['Woven Elastic Band'], styles: ['Yume Kawaii (Fofura onírica com toques etéreos)', 'Fairy Kei (Pastel nostálgico 80s/90s & fofura)'] },
      { name: 'Canvas Waist Apron', image: 'assets/wardrobe/accessories/canvas_waist_apron.jpg', cut: '', details: '', recommendedMaterials: ['Heavy Canvas', 'Cotton Twill'], hardware: ['Copper Rivets and Burrs', 'Drawstring Cord with Metal Aglets'], styles: ['Chefcore (Calças xadrez soltas, aventais elegantes & tamancos de trabalho)', 'Workwear (Jaquetas Carhartt, calças de carpinteiro & lona)', 'Vintage Workwear (Lona resistente dos anos 30 & macacões clássicos)', 'Farmcore (Macacões, jeans rústico & utilitário rural)', 'Cottagecore (Vestidos florais, aventais & vida bucólica)', 'Granola (Fleece, sandálias outdoor & tecidos ecológicos)', 'Goblincore (Tons terrosos, remendos & clima de bosque rústico)', 'Cottage Lolita'] },
      { name: 'Pearl Glasses Chain', image: 'assets/wardrobe/accessories/pearl_glasses_chain.jpg', cut: '', details: '', recommendedMaterials: ['Freshwater Pearls', 'Gold-Plated Brass'], hardware: ['Eyeglass Chain Loops'], styles: ['Librarian Chic (Cardigãs, saias midi & sapatos vintage)', 'Light Academia (Camisas claras, linho & tons suaves)', 'Old Money (Clássico aristocrático & tecidos nobres)', 'Coquette (Laços, rendas & romantismo delicado)', 'Dark Academia (Acadêmico vintage & sombrio)', 'Coastal Grandmother (Linho fresco, tricô & elegância praiana)', 'Sloane Ranger (Aristocracia clássica inglesa)'] },
      { name: 'Hair Ribbon Streamers & Pearls', image: 'assets/wardrobe/accessories/hair_ribbon_streamers_pearls.jpg', cut: '', details: '', recommendedMaterials: ['Silk Satin', 'Freshwater Pearls'], hardware: ['French Barrette Clip'], styles: ['Hime Gyaru (Princesa exagerada com babados e laços)', 'Larme Kei (Doçura moderna e melancólica)', 'Shoujo Kei (Inspirado em heroínas clássicas de anime)', 'Rococore (Pastéis luxuosos, laçarotes & corte cortesão)', 'Regencycore (Corte império, luvas compridas & vestidos fluidos)', 'Princesscore (Mangas bufantes, corpetes & realeza)'] },
        {
          name: 'Cinto de Cadarço / Chaveiro Mosquetão',
          image: 'assets/wardrobe/accessories/shoelace_belt_carabiner_keychain.jpg',
          cut: 'Cordão grosso trançado com mosquetão metálico lateral',
          details: 'Cadarço de algodão off-white e mosquetão de alumínio com chaves',
          recommendedMaterials: ['Woven Cotton', 'Anodized Aluminum'],
          hardware: ['Carabiner Clip'],
          styles: ['Skater', 'Skate Punk', 'Gorpcore']
        },
        {
          name: 'Relógio Clássico Retangular Couro / Ouro',
          image: 'assets/wardrobe/accessories/rectangular_gold_tank_leather_watch.jpg',
          cut: 'Caixa retangular fina estilo clássico',
          details: 'Metal dourado escovado com mostrador creme e pulseira de couro marrom',
          recommendedMaterials: ['Brushed Gold Metal', 'Embossed Leather'],
          hardware: ['Pin Buckle Clasp'],
          styles: ['Old Money', 'Quiet Luxury', 'Dark Academia', 'Mob Wife']
        },
        {
          name: 'Asas de Pena Angelicais (Delicadas)',
          image: 'assets/wardrobe/accessories/delicate_white_feather_angel_wings.jpg',
          cut: 'Par médio curvado para as costas',
          details: 'Penas brancas macias em camadas com alças finas de cetim',
          recommendedMaterials: ['Natural-Look Feathers', 'Satin Ribbon'],
          hardware: [],
          styles: ['Angelcore']
        },
        {
          name: 'Avental Rendado Removível de Campo',
          image: 'assets/wardrobe/accessories/removable_white_lace_cottage_apron.jpg',
          cut: 'Avental de cintura franzido com faixas largas para laço',
          details: 'Algodão batista branco com babados de laise inglesa recortada',
          recommendedMaterials: ['Cotton Batiste', 'Eyelet Lace'],
          hardware: [],
          styles: ['Cottage Lolita', 'Cottagecore', 'Dollette']
        },
        {
          name: 'Sombrinha Rendada (Lolita Parasol)',
          image: 'assets/wardrobe/accessories/ivory_lace_trimmed_lolita_parasol.jpg',
          cut: 'Cúpula curvada romântica com cabo J de madeira',
          details: 'Algodão marfim com borda de renda franzida e varetas metálicas finas',
          recommendedMaterials: ['Cotton Canopy', 'Ruffled Lace', 'Polished Wood'],
          hardware: ['Metal Ribs'],
          styles: ['Gothic Lolita', 'Cottage Lolita', 'Princesscore', 'Romantic Goth']
        },
        {
          name: 'Choker Cruz Ankh / Rosário Gótico',
          image: 'assets/wardrobe/accessories/gothic_silver_ankh_rosary_necklace.jpg',
          cut: 'Colar estilo rosário com pingente alongado',
          details: 'Contas pretas de vidro e prata oxidada com cruz egípcia Ankh',
          recommendedMaterials: ['Glass Beads', 'Oxidized Silver'],
          hardware: ['Lobster Clasp'],
          styles: ['Deathrock', 'Romantic Goth', 'Whimsigoth']
        },
        {
          name: 'Pulseiras Kandi (Pilha Neon Pony Beads)',
          image: 'assets/wardrobe/accessories/neon_kandi_pony_bead_bracelet_stack.jpg',
          cut: 'Pilha cilíndrica cobrindo o antebraço',
          details: 'Miçangas plásticas neon arco-íris e pretas em elástico resistente',
          recommendedMaterials: ['Plastic Pony Beads'],
          hardware: [],
          styles: ['Scene', 'Decora Kei']
        },
        {
          name: 'Colar de Vidro do Mar (Sea Glass) & Prata Oxidada',
          image: 'assets/wardrobe/accessories/sea_glass_oxidized_silver_pendant.jpg',
          cut: 'Pingente irregular em corrente fina escurecida',
          details: 'Vidro do mar verde-espuma fosco envolvido em prata oxidada',
          recommendedMaterials: ['Frosted Sea Glass', 'Oxidized Silver'],
          hardware: ['Spring Ring Clasp'],
          styles: ['Sea Witch', 'Mermaidcore', 'Beachcore']
        },
        {
          name: 'Brincos Geométricos Disco & Cinto Largo de Vinil',
          image: 'assets/wardrobe/accessories/space_age_orbit_earrings_vinyl_belt.jpg',
          cut: 'Conjunto geométrico espacial branco e prata',
          details: 'Acrílico em discos concêntricos e cinto largo de vinil branco',
          recommendedMaterials: ['Glossy Acrylic', 'White Patent Vinyl'],
          hardware: ['Round Silver Buckle'],
          styles: ['Space Age', 'Atompunk', 'Mod 60s']
        },
        {
          name: 'Arnês / Exoesqueleto Orgânico 3D Translúcido',
          image: 'assets/wardrobe/accessories/biopunk_translucent_3d_bone_harness.jpg',
          cut: 'Estrutura corporal orgânica escultural',
          details: 'Resina 3D translúcida branco-pérola imitando costelas e raízes',
          recommendedMaterials: ['Translucent 3D Resin'],
          hardware: [],
          styles: ['Biopunk', 'Y3K', 'Chromecore']
        },
        {
          name: 'Bolo Tie Western (Gravata de Cordão & Turquesa)',
          image: 'assets/wardrobe/accessories/western_silver_turquoise_bolo_tie.jpg',
          cut: 'Cordão trançado com broche central deslizante',
          details: 'Couro preto trançado com prata antiga e pedra natural turquesa',
          recommendedMaterials: ['Braided Leather', 'Turquoise Stone'],
          hardware: ['Antique Silver Slide'],
          styles: ['Westerncore', 'Americana', 'Coastal Cowgirl']
        },
        {
          name: 'Smartwatch / Relógio Cronógrafo Esportivo',
          image: 'assets/wardrobe/accessories/matte_black_sport_chronograph_watch.jpg',
          cut: 'Caixa redonda esportiva minimalista',
          details: 'Aço preto fosco e pulseira de silicone esportivo sem texto',
          recommendedMaterials: ['Matte Stainless Steel', 'Fluoroelastomer'],
          hardware: ['Pin Buckle'],
          styles: ['Athleisure', 'Gymcore', 'Climbercore', 'Tenniscore']
        },
        {
          name: 'Broches, Pins Esmaltados & Chaveiros de Mochila (Pin Pack)',
          image: 'assets/wardrobe/accessories/cluttercore_enamel_pins_bag_charms_pack.jpg',
          cut: 'Conjunto múltiplo colecionável de pins e pingentes',
          details: 'Metal esmaltado brilhante e acrílico colorido em formatos lúdicos',
          recommendedMaterials: ['Enamel Metal', 'Glossy Acrylic'],
          hardware: ['Clutch Pin Backs', 'Keyrings'],
          styles: ['Cluttercore', 'Maximalism', 'Decora Kei']
        },
        {
          name: 'Presilhas & Máscara Azul-Celeste/Asas (Tenshi Kaiwai)',
          image: 'assets/wardrobe/accessories/tenshi_kaiwai_angel_wing_clips_mask.jpg',
          cut: 'Conjunto coordenado branco e azul-bebê',
          details: 'Presilhas brilhantes de asas de anjo e máscara plissada azul-celeste',
          recommendedMaterials: ['Glossy Acrylic', 'Soft Cotton'],
          hardware: ['Metal Clips'],
          styles: ['Mizuiro', 'Harajuku Street']
        },
      ]
    },
  },

  // ── 2. MATRIZ DE MATERIAIS & TECIDOS COM IMAGEM MACRO ──
  materials: [
    {
      name: 'Linho Cru / Washed Linen',
      image: 'assets/wardrobe/materials/tecido_linho.jpg',
      category: 'Naturais & Rústicos',
      behavior: 'Vincos nítidos, drapeado seco e estruturado, toque poroso e textura com nós naturais visíveis',
      lightResponse: 'Ultra-fosco, absorve iluminação direta sem reflexos',
      compatibleStyles: ['Cottagecore', 'Natural, Campestre & Boêmia', 'Desert Punk', 'Quiet Luxury', 'Coastal Grandmother', 'Mori Kei', 'Mori Kei Romântico', 'Solarpunk', 'Beachcore', 'Korean Minimalist', 'Light Academia', 'Boho Chic']
    },
    {
      name: 'Lã Batida & Tweed Donegal',
      image: 'assets/wardrobe/materials/tecido_tweed.jpg',
      category: 'Naturais & Rústicos',
      behavior: 'Pesado, encorpado, sustenta linhas de ombro e cortes retos sem amassar, toque fibroso espesso',
      lightResponse: 'Fosco profundo com pequenos pontilhados de cor contrastantes na trama',
      compatibleStyles: ['Dark Academia', 'Heritage Style', 'Elegante & Sofisticada', 'Preppy', 'Librarian Chic', 'Sloane Ranger', 'Equestrian', 'Cabincore', 'Victorian-Inspired', 'Steampunk', 'Ouji Fashion']
    },
    {
      name: 'Verniz Preto Líquido (Patent Leather)',
      image: 'assets/wardrobe/materials/tecido_couro_verniz.jpg',
      category: 'Couros & Peles',
      behavior: 'Película sintética impermeável rígida sobre o couro, dobra em vincos plásticos nítidos',
      lightResponse: 'Espelhado reflexivo total tipo vidro, reflete fontes de luz pontuais com bordas duras',
      compatibleStyles: ['Cyber Goth', 'Punk', 'Fetish Fashion', 'Mod 60s', 'Y2K', 'Barbiecore', 'Brat', 'Space Age', 'Dark Luxury', 'Visual Kei', 'Jirai Kei', 'Street Goth', 'Bikercore']
    },
    {
      name: 'Nylon Ripstop 3L com Membrana Impermeável',
      image: 'assets/wardrobe/materials/tecido_ripstop.jpg',
      category: 'Técnicos & Sintéticos',
      behavior: 'Micrograde quadriculada anti-rasgo em relevo sutil, textura firme com estalido característico',
      lightResponse: 'Acabamento semibrilhante técnico com vincos limpos e geométricos',
      compatibleStyles: ['Techwear', 'Gorpcore', 'Futurista & Tecnológica', 'Cyberpunk', 'Streetwear', 'Hypebeast', 'Militarycore', 'Climbercore', 'Granola', 'Athleisure', 'Acubi Style', 'K-Fashion Streetwear']
    },
    {
      name: 'Veludo Cotelê (Wide-Wale Corduroy)',
      image: 'assets/wardrobe/materials/veludo_cotele.jpg',
      category: 'Naturais & Rústicos',
      behavior: 'Canaletas em relevo verticais marcadas, caimento macio porém pesado e estruturado',
      lightResponse: 'Brilho acetinado sutil ao longo das canaletas quando exposto à luz angular',
      compatibleStyles: ['70s Hippie', 'Skater', 'Indie Sleaze', 'Vintage Workwear', 'Workwear', 'Goblincore', 'Dark Academia', 'Librarian Chic', 'Forestcore', 'Maximalism']
    },
    {
      name: 'Lã Fria Tropical (Super 120s)',
      image: 'assets/wardrobe/materials/la_fria_tropical.jpg',
      category: 'Alfaiataria Nobre',
      behavior: 'Caimento vertical fluido impecável, resistente a amassados, linha de vinco reto sustentada',
      lightResponse: 'Brilho sedoso e discreto de alta elegância sob luz suave',
      compatibleStyles: ['Corporate Chic', 'Old Money', 'Office Siren', 'Elegante & Sofisticada', 'Quiet Luxury', 'Business Casual', 'Korean Minimalist', 'Monochrome', '90s Minimalism']
    },
    {
      name: 'Cetim Charmeuse de Seda',
      image: 'assets/wardrobe/materials/cetim_charmeuse.jpg',
      category: 'Fluidos & Acetinados',
      behavior: 'Drapeado líquido escorrido que adere à musculatura e às curvas durante o movimento corporal',
      lightResponse: 'Realces especulares intensos e contínuos de luz, contraste alto de luz e sombra',
      compatibleStyles: ['90s Minimalism', 'Coquette', 'Romântica, Delicada & Fofa', 'Old Hollywood Glamour', 'Princesscore', 'Balletcore', 'Rococore', 'Regencycore', 'Dark Luxury', 'Barbiecore', 'Hime Gyaru', 'Dollette', 'Lovecore', 'Clean Girl']
    }
  ],

  // ── 3. HARDWARE & FERRAGENS COM IMAGEM MACRO ──
  hardwareProfiles: [
    {
      name: 'Punk, Biker & Industrial Pesado',
      image: 'assets/wardrobe/hardware/hardware_ziper_m8.jpg',
      closures: 'Zíperes metálicos M8 pesados expostos de dentes grossos, botões jeans de haste rebitados e fivelas de rolete',
      connectors: 'Grandes O-rings soldados centrais, elos de corrente pendentes, mosquetões de ferro e alfinetes de fralda gigantes',
      reinforcements: 'Tachas piramidais, spikes cônicos de metal, rebites de cobre e travetes de reforço em zigue-zague',
      finish: 'Prata polida cromada com áreas oxidadas ou metal níquel escovado',
      compatibleStyles: ['Punk', 'Gótica, Punk & Alternativa', 'Bikercore', 'Grunge', 'Mall Goth', 'Skate Punk', 'Street Goth', 'Indie Sleaze', 'Deathrock', 'Rivethead', 'Cyber Goth', 'Visual Kei', 'Post-Apocalyptic']
    },
    {
      name: 'Tático & Futurista (Fidlock / Quick-Release)',
      image: 'assets/wardrobe/hardware/hardware_fivela_cobra.jpg',
      closures: 'Fivelas táticas de liberação rápida de alumínio (estilo Cobra), fechos magnéticos Fidlock e zíperes selados PU',
      connectors: 'D-rings de acetal fosco, mosquetões de gatilho giratório, fitas de webbing militar de 25mm e passadores Molle',
      adjusters: 'Cord locks (stoppers) plásticos cilíndricos com mola, fivelas de escada dentadas (ladder locks)',
      finish: 'Preto fosco anodizado antirreflexo',
      compatibleStyles: ['Techwear', 'Cyberpunk', 'Gorpcore', 'Futurista & Tecnológica', 'Industrial Fashion', 'Streetwear', 'Hypebeast', 'Streetwear Japonês', 'Climbercore', 'Militarycore', 'Cybercore', 'Y3K', 'Chromecore', 'Acubi Style']
    },
    {
      name: 'Rebites, Tachas & Spikes Rebitados',
      image: 'assets/wardrobe/hardware/hardware_tachas_spikes.jpg',
      closures: 'Aplicações metálicas piramidais e cônicas rebitadas sob substrato de couro pesado',
      connectors: 'Rebites de pressão reforçados contra desgaste mecânico',
      finish: 'Metal níquel polido e latão envelhecido',
      compatibleStyles: ['Punk', 'Gothic', 'Mall Goth', 'Bikercore', 'Deathrock', 'Rivethead', 'Visual Kei', 'Street Goth', 'Westerncore', 'Workwear']
    },
    {
      name: 'Alfaiataria Nobre, Vintage & Discreta',
      image: 'assets/wardrobe/hardware/alfaiataria_nobre_hardware.jpg',
      closures: 'Botões de chifre natural de 4 furos, botões de madrepérola iridescente e colchetes embutidos de gancho e barra',
      connectors: 'Bridões metálicos dourados discretos, fivelas finas revestidas com o mesmo couro do cinto',
      finish: 'Latão escovado discreto, madrepérola ou revestimento do próprio tecido',
      compatibleStyles: ['Old Money', 'Dark Academia', 'Elegante & Sofisticada', 'Quiet Luxury', 'Preppy', 'Office Siren', 'Corporate Chic', 'Light Academia', 'Clean Girl', 'Librarian Chic', 'Business Casual', 'Heritage Style', 'Sloane Ranger', 'Korean Minimalist', '90s Minimalism', 'Monochrome', 'Coquette', 'Cottage Lolita', 'Dollette', 'Victorian-Inspired', 'Regencycore', 'Rococore', 'Edwardian', 'Old Hollywood Glamour', 'Equestrian', 'Tenniscore']
    }
  ],

  // ── 4. NÍVEIS DE PÁTINA, CONSERVAÇÃO & DESGASTE ──
  conditions: [
    {
      id: 'factory_new',
      label: 'Impecável / Recém-Confeccionado',
      desc: 'Tecidos engomados e limpos sem vincos residuais, costuras retas sem fios soltos, ferragens sem arranhões e couros perfeitamente uniformes.',
      narrative: 'Comunica alta classe, formalidade, riqueza, disciplina militar ou precisão cirúrgica.'
    },
    {
      id: 'broken_in',
      label: 'Amaciado pelo Uso (Broken-In)',
      desc: 'Couro maleável que se adaptou às articulações do corpo, denim confortável com vincos suaves atrás do joelho e tecido amaciado pelas lavagens caseiras.',
      narrative: 'Comunica a roupa do cotidiano, apego afetivo, conforto e personalidade vivida.'
    },
    {
      id: 'vintage_patina',
      label: 'Pátina Vintage / Estonado',
      desc: 'Cores clareadas nas áreas de maior atrito e costuras, couro com nuances douradas/escuras naturais e metais com oxidação suave que revela a idade da peça.',
      narrative: 'Comunica nostalgia, sobrevivência urbana, herança familiar e elegância rústica.'
    },
    {
      id: 'battle_distressed',
      label: 'Desgaste Severo / Reparado (Battle Distressed)',
      desc: 'Barras desfiadas, remendos manuais com pesponto grosso contrastante (sashiko ou zigue-zague), furos com trama exposta, rebites arranhados e marcas de poeira ou atrito.',
      narrative: 'Comunica combate, rebeldia punk, pós-apocalipse, resistência física ou trabalho braçal extremo.'
    }
  ]
};

// Export para Node

