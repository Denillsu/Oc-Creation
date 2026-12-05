# ==============================================================================
# SCRIPT DE REMOMEACAO — Imagens do Wardrobe
# Renomeia arquivos com timestamp para nomes curtos esperados pelo wardrobe-db.js
# ==============================================================================

$dstRoot = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\assets\wardrobe"
$wardrobeDb = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\wardrobe-db.js"

Write-Host "=== REMOMEACAO DE IMAGENS ===" -ForegroundColor Cyan
Write-Host ""

# Extrair nomes de imagem esperados do wardrobe-db.js
$content = Get-Content $wardrobeDb -Raw
$regex = [regex]"image:\s*'([^']+)'"
$matches = $regex.Matches($content)
$expectedPaths = @()
foreach ($match in $matches) {
    $expectedPaths += $match.Groups[1].Value
}
$expectedPaths = $expectedPaths | Sort-Object -Unique

Write-Host ("Imagens esperadas no codigo: " + $expectedPaths.Count) -ForegroundColor Cyan

# Obter todos os arquivos já nas pastas
$allFiles = Get-ChildItem $dstRoot -Recurse -File
Write-Host ("Arquivos nas pastas: " + $allFiles.Count) -ForegroundColor Cyan

$renamed = 0
$notFound = @()
$alreadyCorrect = 0

foreach ($expectedPath in $expectedPaths) {
    $expectedFileName = Split-Path $expectedPath -Leaf
    $expectedFolder = Split-Path $expectedPath -Parent
    
    # Verificar se já existe com o nome correto
    $correctPath = Join-Path -Path $dstRoot -ChildPath $expectedPath
    if (Test-Path $correctPath) {
        $alreadyCorrect++
        continue
    }
    
    # Procurar arquivo que corresponda (baseado em similaridade de nome base)
    # Remover extensão e timestamp do nome esperado para buscar
    $expectedBase = [System.IO.Path]::GetFileNameWithoutExtension($expectedFileName)
    
    # Procurar em todas as subpastas
    $matchingFile = $null
    foreach ($file in $allFiles) {
        $fileBase = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        
        # Verificar se o nome base do arquivo contém o nome esperado (ou vice-versa)
        # Remover números finais (timestamps) do arquivo para comparação
        $fileBaseClean = $fileBase -replace '_\d{8,}$', ''
        $fileBaseClean = $fileBaseClean -replace '_\d{4,}_\d{6,}$', ''
        $fileBaseClean = $fileBaseClean -replace '_\d+$', ''
        
        # Comparar: o nome esperado deve estar contido no nome do arquivo (ou vice-versa)
        if ($fileBaseClean -eq $expectedBase) {
            $matchingFile = $file
            break
        }
        
        # Tentativa 2: verificar se o nome esperado é uma substring do arquivo
        if ($fileBaseClean.Contains($expectedBase) -or $expectedBase.Contains($fileBaseClean)) {
            if ($matchingFile -eq $null -or $fileBaseClean.Length -lt $matchingFile.Name.Length) {
                $matchingFile = $file
            }
        }
    }
    
    if ($matchingFile) {
        $dstPath = Join-Path -Path $dstRoot -ChildPath $expectedPath
        try {
            # Criar diretório se não existir
            $dstDir = Split-Path $dstPath -Parent
            if (-not (Test-Path $dstDir)) {
                New-Item -ItemType Directory -Path $dstDir -Force | Out-Null
            }
            Move-Item $matchingFile.FullName -Destination $dstPath -ErrorAction Stop
            $renamed++
            Write-Host ("  [RENAMED] " + $matchingFile.Name + " -> " + $expectedPath) -ForegroundColor Green
        } catch {
            Write-Host ("  [!] Erro ao renomear " + $matchingFile.Name) -ForegroundColor Red
        }
    } else {
        $notFound += $expectedPath
    }
}

Write-Host ""
Write-Host ("=== RESUMO ===") -ForegroundColor Cyan
Write-Host ("Ja estavam corretos: " + $alreadyCorrect) -ForegroundColor Green
Write-Host ("Renomeados: " + $renamed) -ForegroundColor Green
Write-Host ("Nao encontrados: " + $notFound.Count) -ForegroundColor Red

if ($notFound.Count -gt 0) {
    Write-Host ""
    Write-Host ("Arquivos nao encontrados (primeiros 50):") -ForegroundColor Red
    $notFound | Select-Object -First 50 | ForEach-Object { Write-Host ("  - " + $_) -ForegroundColor Red }
}
