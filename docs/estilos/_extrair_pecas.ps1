# Extrai todas as peças do wardrobe.ts (nome, imagem, camada, estilos) para JSON
$content = Get-Content "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\oc-forge\src\data\wardrobe.ts" -Raw

$nameRegex = [regex]"name:\s*'([^']+)'"
$nameMatches = $nameRegex.Matches($content)

$pecas = New-Object System.Collections.ArrayList

for ($i = 0; $i -lt $nameMatches.Count; $i++) {
    $nome = $nameMatches[$i].Groups[1].Value
    $inicio = $nameMatches[$i].Index
    $fim = if ($i + 1 -lt $nameMatches.Count) { $nameMatches[$i + 1].Index } else { $content.Length }
    $bloco = $content.Substring($inicio, $fim - $inicio)

    # Imagem
    $imgMatch = [regex]::Match($bloco, "image:\s*'([^']+)'")
    if (-not $imgMatch.Success) { continue }
    $img = $imgMatch.Groups[1].Value

    # Camada (pasta da imagem)
    $camMatch = [regex]::Match($img, "assets/wardrobe/([^/]+)/")
    if (-not $camMatch.Success) { continue }
    $camada = $camMatch.Groups[1].Value

    # Estilos
    $estilos = New-Object System.Collections.ArrayList
    $stylesMatch = [regex]::Match($bloco, "styles:\s*\[([\s\S]*?)\]")
    if ($stylesMatch.Success) {
        $lista = $stylesMatch.Groups[1].Value
        $styleMatches = [regex]::Matches($lista, "'([^']+)'")
        foreach ($sm in $styleMatches) { [void]$estilos.Add($sm.Groups[1].Value) }
    }

    [void]$pecas.Add([pscustomobject]@{
        nome   = $nome
        imagem = $img
        camada = $camada
        estilos = @($estilos)
    })
}

$pecas | ConvertTo-Json -Depth 5 | Out-File "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\docs\estilos\_auditoria_pecas.json" -Encoding UTF8
Write-Host ("Total de peças extraídas: " + $pecas.Count)
foreach ($cam in ($pecas | Group-Object camada | Sort-Object Name)) {
    Write-Host ("  " + $cam.Name + ": " + $cam.Count)
}
