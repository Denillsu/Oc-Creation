# Cruzamento completo - imagens da pasta vs wardrobe.ts (React)
# Usa o arquivo CONTROLE_INVENTARIO_WARDROBE.md para categoria correta

$srcRoot = "C:\Users\goade\Downloads\out. 13 - 19_46"
$wardrobeTs = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\oc-forge\src\data\wardrobe.ts"
$controleMd = "C:\Users\goade\Downloads\out. 13 - 19_46\CONTROLE_INVENTARIO_WARDROBE.md"

Write-Host "=== CRUZAMENTO COMPLETO ===" -ForegroundColor Cyan
Write-Host ""

# 1. Extrair do wardrobe.ts todos os caminhos de imagem referenciados
$content = Get-Content $wardrobeTs -Raw
$regex = [regex]"image:\s*'([^']+)'"
$matches = $regex.Matches($content)
$referencedPaths = @()
foreach ($m in $matches) {
    $referencedPaths += $m.Groups[1].Value
}
$referencedPaths = $referencedPaths | Sort-Object -Unique
Write-Host ("Imagens referenciadas no wardrobe.ts: " + $referencedPaths.Count)

# 2. Extrair do CONTROLE_INVENTARIO_WARDROBE.md o mapeamento arquivo -> categoria
$controleLines = Get-Content $controleMd
$controleMap = @{}
foreach ($line in $controleLines) {
    if ($line -like "*assets/wardrobe/*") {
        $idx = $line.IndexOf("assets/wardrobe/")
        if ($idx -ge 0) {
            $rest = $line.Substring($idx)
            # O caminho termina no primeiro espaco ou pipe
            $endIdx = $rest.IndexOf(" ")
            if ($endIdx -lt 0) { $endIdx = $rest.IndexOf("|") }
            if ($endIdx -lt 0) { $endIdx = $rest.Length }
            $caminhoCompleto = $rest.Substring(0, $endIdx).Trim()
            $parts = $caminhoCompleto.Split("/")
            if ($parts.Length -ge 4) {
                $categoria = $parts[2]
                $nomeArquivo = $parts[-1]
                if (-not $controleMap.ContainsKey($nomeArquivo)) {
                    $controleMap[$nomeArquivo] = $categoria
                }
            }
        }
    }
}
Write-Host ("Entradas no CONTROLE_INVENTARIO: " + $controleMap.Count)

# 3. Listar todos os arquivos de imagem na pasta Downloads
$srcFiles = Get-ChildItem $srcRoot -Filter *.jpg -File
Write-Host ("Arquivos JPG na pasta Downloads: " + $srcFiles.Count)

# 4. Para cada arquivo na pasta, verificar se esta no controle e se esta no wardrobe.ts
$naoCadastrados = New-Object System.Collections.ArrayList
$semCategoria = New-Object System.Collections.ArrayList

foreach ($srcFile in $srcFiles) {
    $nomeArquivo = $srcFile.Name
    if ($controleMap.ContainsKey($nomeArquivo)) {
        $categoria = $controleMap[$nomeArquivo]
        $caminhoEsperado = "assets/wardrobe/" + $categoria + "/" + $nomeArquivo
        if ($referencedPaths -notcontains $caminhoEsperado) {
            $naoCadastrados.Add(@{ arquivo = $nomeArquivo; categoria = $categoria; caminhoEsperado = $caminhoEsperado })
        }
    } else {
        $semCategoria.Add($nomeArquivo)
    }
}

Write-Host ""
Write-Host ("=== RESULTADO ===") -ForegroundColor Cyan
Write-Host ("Pecas no controle mas NAO cadastradas no wardrobe.ts: " + $naoCadastrados.Count) -ForegroundColor Red
Write-Host ("Pecas na pasta mas SEM categoria no controle: " + $semCategoria.Count) -ForegroundColor Yellow
Write-Host ""

# 5. Agrupar nao cadastrados por categoria
$porCategoria = @{}
foreach ($item in $naoCadastrados) {
    $cat = $item.categoria
    if (-not $porCategoria.ContainsKey($cat)) { $porCategoria[$cat] = New-Object System.Collections.ArrayList }
    $porCategoria[$cat].Add($item.arquivo)
}

foreach ($cat in $porCategoria.Keys | Sort-Object) {
    Write-Host ("--- " + $cat + " ---") -ForegroundColor Yellow
    foreach ($arq in $porCategoria[$cat] | Sort-Object) { Write-Host ("  * " + $arq) }
    Write-Host ""
}

if ($semCategoria.Count -gt 0) {
    Write-Host ("--- SEM CATEGORIA (nao estao no CONTROLE_INVENTARIO) ---") -ForegroundColor Red
    foreach ($arq in $semCategoria | Sort-Object) { Write-Host ("  * " + $arq) }
    Write-Host ""
}

$totalNaoCadastrado = $naoCadastrados.Count
Write-Host ("=== TOTAL: " + $totalNaoCadastrado + " pecas nao cadastradas no app React ===") -ForegroundColor Red
