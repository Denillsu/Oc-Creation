# ==============================================================================
# SCRIPT DE VERIFICACAO — Imagens vs. wardrobe-db.js
# Verifica se as imagens copiadas correspondem aos nomes esperados no código
# ==============================================================================

$dstRoot = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\assets\wardrobe"
$wardrobeDb = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\wardrobe-db.js"

Write-Host "=== VERIFICACAO DE IMAGENS vs wardrobe-db.js ===" -ForegroundColor Cyan
Write-Host ""

# Extrair nomes de imagem do wardrobe-db.js
$content = Get-Content $wardrobeDb -Raw
$imagePaths = @()

# Regex para encontrar image: 'caminho/arquivo.jpg'
$regex = [regex]"image:\s*'([^']+)'"
$matches = $regex.Matches($content)
foreach ($match in $matches) {
    $path = $match.Groups[1].Value
    $imagePaths += $path
}

$imagePaths = $imagePaths | Sort-Object -Unique
Write-Host ("Imagens referenciadas no wardrobe-db.js: " + $imagePaths.Count) -ForegroundColor Cyan

# Verificar quais existem
$missing = @()
$found = 0

foreach ($imgPath in $imagePaths) {
    $fullPath = Join-Path -Path $dstRoot -ChildPath $imgPath
    if (Test-Path $fullPath) {
        $found++
    } else {
        $missing += $imgPath
    }
}

Write-Host ("Encontradas: " + $found) -ForegroundColor Green
Write-Host ("Faltando: " + $missing.Count) -ForegroundColor Red

if ($missing.Count -gt 0) {
    Write-Host ""
    Write-Host ("Arquivos faltando (primeiros 50):") -ForegroundColor Red
    $missing | Select-Object -First 50 | ForEach-Object { Write-Host ("  - " + $_) -ForegroundColor Red }
}

# Verificar arquivos na pasta que não são referenciados no código
$allFiles = Get-ChildItem $dstRoot -Recurse -File | Select-Object -ExpandProperty Name
$referencedNames = $imagePaths | ForEach-Object { Split-Path $_ -Leaf }
$unreferenced = $allFiles | Where-Object { $referencedNames -notcontains $_ }

Write-Host ""
Write-Host ("Arquivos na pasta NAO referenciados no codigo: " + $unreferenced.Count) -ForegroundColor Yellow
if ($unreferenced.Count -gt 0 -and $unreferenced.Count -le 30) {
    $unreferenced | ForEach-Object { Write-Host ("  - " + $_) -ForegroundColor Yellow }
}
