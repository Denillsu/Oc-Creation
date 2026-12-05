# ==============================================================================
# SCRIPT DE COPIA DE IMAGENS - PARTE 2
# Arquivos que precisam de mapeamento manual de pasta
# ==============================================================================

$srcRoot = "C:\Users\goade\Downloads\out. 13 - 19_46"
$dstRoot = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\assets\wardrobe"

# Mapeamento manual: nome do arquivo (sem timestamp) -> pasta destino
$manualMap = @{
    # Footwear (meias, meias-calças)
    "Argyle_knee_socks" = "footwear";
    "Iridescent_fish_scale_tights" = "footwear";
    "Seamed_stockings" = "footwear";
    "White_slouch_socks" = "footwear";
    "White_socks_with_pink_bows" = "footwear";
    
    # Accessories
    "Brass_sample_plate" = "accessories";
    "Brooch_pin_back" = "accessories";
    "Crystal_rhinestones_arranged" = "accessories";
    "Eyeglass_chain_loops" = "accessories";
    "Face_gems_and_rhinestone_stickers" = "accessories";
    "Freshwater_pearls_arranged" = "accessories";
    "Glass_seed_beads_pile" = "accessories";
    "Gold_chains_arranged_on_surface" = "accessories";
    "Gold_plated_ear_posts" = "accessories";
    "Hair_ribbon_and_pearls" = "accessories";
    "Phone_strap_lanyard_loop" = "accessories";
    "Rhinestone_cup_chain" = "accessories";
    "Silver_curb_chain_coiled" = "accessories";
    "Silver_plate_on_gray_background" = "accessories";
    "Stainless_chain_and_pendant" = "accessories";
    "Stainless_Cuban_link_chain" = "accessories";
    "Velvet_choker_with_pendant" = "accessories";
    "Victorian_cameo_brooch" = "accessories";
    "Wooden_beads_and_cord_knots" = "accessories";
    
    # Accessories (headwear)
    "Gold_French_barrette_clip" = "accessories";
    
    # Accessories (belts)
    "Elastic_stretch_cord_with_bead" = "accessories";
    "Tactical_webbing_belt" = "accessories";
    
    # Hardware
    "Gold-plated_brass_plate_on_surface" = "hardware";
    "Photographing_polished_stainless" = "hardware";
    
    # Bottoms
    "Floral_sundress" = "bottoms";
    "Canvas_waist_apron_product_photo" = "bottoms";
    "Yellow_biohazard_coverall_jumpsu" = "bottoms";
    
    # Midlayer
    "Frilled_bolero_shrug_product_pho" = "midlayer";
    "Frilled_jabot_blouse_product_pho" = "midlayer";
    "Rash_guard_product_photograph" = "midlayer";
    
    # Materials
    "Iridescent_scale_sequin_fabric_s" = "materials";
    "Raw_amethyst_crystal_on_gray" = "materials";
    
    # Não são imagens de produto (prompts de IA, etc)
    "Create_a_highly_realistic" = $null;
}

$copied = 0
$skipped = 0
$notFound = @()

foreach ($key in $manualMap.Keys) {
    $dstFolder = $manualMap[$key]
    
    if ($dstFolder -eq $null) {
        Write-Host ("  [SKIP] " + $key + " - nao e imagem de produto") -ForegroundColor Yellow
        continue
    }
    
    # Encontrar arquivo na origem que comece com esta chave
    $srcFile = Get-ChildItem $srcRoot -Filter ($key + "*.jpg") -File | Select-Object -First 1
    
    if (-not $srcFile) {
        $notFound += $key
        Write-Host ("  [NOT FOUND] " + $key) -ForegroundColor Red
        continue
    }
    
    $dstPath = Join-Path -Path $dstRoot -ChildPath $dstFolder
    $dstFilePath = Join-Path -Path $dstPath -ChildPath $srcFile.Name
    
    if (Test-Path $dstFilePath) {
        $skipped++
        Write-Host ("  [EXISTS] " + $dstFolder + "/" + $srcFile.Name) -ForegroundColor Yellow
        continue
    }
    
    try {
        Copy-Item $srcFile.FullName -Destination $dstFilePath -ErrorAction Stop
        $copied++
        Write-Host ("  [+] " + $dstFolder + "/" + $srcFile.Name) -ForegroundColor Green
    } catch {
        Write-Host ("  [!] Erro ao copiar " + $srcFile.Name) -ForegroundColor Red
    }
}

Write-Host ""
Write-Host ("=== RESUMO PARTE 2 ===") -ForegroundColor Cyan
Write-Host ("Copiados:  " + $copied) -ForegroundColor Green
Write-Host("Pulados (já existem): " + $skipped) -ForegroundColor Yellow
Write-Host ("Não encontrados na origem: " + $notFound.Count) -ForegroundColor Red

if ($notFound.Count -gt 0) {
    Write-Host ("`nArquivos não encontrados:") -ForegroundColor Red
    $notFound | ForEach-Object { Write-Host ("  - " + $_) -ForegroundColor Red }
}
