# Auditoria de moda: cruza pecas do acervo com os 4 sub-estilos pesquisados
$pecas = Get-Content "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\docs\estilos\_auditoria_pecas.json" -Raw | ConvertFrom-Json

# Estilos em foco
$estilosFoco = @("Streetwear", "Y2K", "Gorpcore", "Techwear")

# Pecas essenciais definidas nas fichas (Camada 2) por estilo e camada
$essenciais = @{
  "Streetwear" = @("Parte de cima: camiseta grafica/logo", "Acessorio: bone", "Calcado: tenis de skate", "Parte de cima: hoodie", "Parte de baixo: calca baggy/cargo")
  "Y2K" = @("Parte de cima: baby tee cropped", "Parte de baixo: calca low-rise/bootcut", "Corpo inteiro: velour tracksuit", "Acessorio: it bag pequena", "Acessorio: oculos estreitos")
  "Gorpcore" = @("Camada externa: shell 3L", "Calcado: tenis de trail", "Camada intermediaria: fleece", "Acessorio: mochila/sling tecnica", "Parte de baixo: calca cargo/parachute tecnica")
  "Techwear" = @("Camada externa: shell modular", "Parte de baixo: calca tecnica", "Calcado: tenis tecnico", "Acessorio: sling bag modular", "Acessorio: balaclava")
}

# Mapeamento de camadas do acervo para os grupos funcionais
$mapaCamadas = @{
  "Parte de cima" = @("base_layer","midlayer")
  "Acessorio" = @("accessories","headwear","eyewear","gloves","bags")
  "Calcado" = @("footwear")
  "Parte de baixo" = @("bottoms")
  "Camada externa" = @("outerwear")
  "Camada intermediaria" = @("midlayer")
  "Corpo inteiro" = @("bottoms","base_layer")
}

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "AUDITORIA DE MODA - 4 SUB-ESTILOS" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

foreach ($estilo in $estilosFoco) {
  Write-Host ("### " + $estilo) -ForegroundColor Yellow

  # Pecas com este estilo
  $pecasEstilo = @()
  foreach ($p in $pecas) {
    foreach ($e in $p.estilos) {
      if ($e -match $estilo) { $pecasEstilo += $p; break }
    }
  }

  Write-Host ("  Pecas no acervo com o estilo: " + $pecasEstilo.Count)
  foreach ($cam in ($pecasEstilo | Group-Object camada | Sort-Object Name)) {
    Write-Host ("    " + $cam.Name + ": " + $cam.Count)
  }

  # Verificar essenciais
  Write-Host "  Cobertura de pecas essenciais:"
  foreach ($ess in $essenciais[$estilo]) {
    $partes = $ess -split ":"
    $funcao = $partes[0].Trim()
    $desc = $partes[1].Trim()
    $camadasPermitidas = $mapaCamadas[$funcao]
    $encontradas = @()
    foreach ($p in $pecasEstilo) {
      if ($camadasPermitidas -contains $p.camada) { $encontradas += $p.nome }
    }
    $status = if ($encontradas.Count -gt 0) { "OK (" + $encontradas.Count + " pecas)" } else { "FALTANDO" }
    Write-Host ("    [" + $status + "] " + $desc)
    foreach ($e in ($encontradas | Select-Object -First 4)) { Write-Host ("        - " + $e) }
  }
  Write-Host ""
}
