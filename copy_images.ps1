# ==============================================================================
# SCRIPT DE COPIA DE IMAGENS — OC Forge Wardrobe
# Copia imagens da pasta Downloads para assets/wardrobe/
# ==============================================================================

$srcRoot = "C:\Users\goade\Downloads\out. 13 - 19_46"
$dstRoot = "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\assets\wardrobe"

Write-Host ("=== INICIANDO COPIA DE IMAGENS ===") -ForegroundColor Cyan
Write-Host ("Origem: " + $srcRoot)
Write-Host ("Destino: " + $dstRoot)
Write-Host ""

# Mapeamento de palavras-chave do nome do arquivo -> subpasta destino
$folderMap = @{
    "headwear"  = @("cap", "boné", "hat", "chapéu", "beanie", "boina", "visor", "bowler", "tiara", "headband", "scarf", "lenço", "bandana", "fascinator", "trapper", "aviator", "fisherman", "chef", "bucket", "snapback", "dad cap", "trucker", "beret", "newsboy", "pillbox", "bubble helmet", "trapper");
    "eyewear"   = @("glasses", "óculos", "sunglasses", "goggles", "visor", "shield", "mask", "respirator", "spectacles", "monocle", "smart", "wayfarer", "aviator", "cat-eye");
    "gloves"    = @("glove", "luva", "mitten", "wrist", "arm", "gauntlet", "fishnet", "fingerless", "driving", "kitchen", "nitrile", "ski", "thermal", "faux fur", "studded", "leather", "satin", "lace", "crochet", "fair isle", "arm warmer");
    "bags"      = @("bag", "bolsa", "backpack", "mochila", "satchel", "clutch", "tote", "purse", "pocket", "sling", "pouchete", "doctor", "hobo", "satchel", "rucksack", "knife roll", "yoga mat", "bio-hazard", "coffin", "woven");
    "outerwear" = @("jacket", "jaqueta", "coat", "casaco", "blazer", "trench", "parka", "bomber", "field", "chore", "puffer", "quilted", "fleece", "sherpa", "harrington", "varsity", "duffle", "poncho", "windbreaker", "shell", "slicker", "duster", "gilet", "shearling", "suede", "waxed", "overcoat", "topcoat");
    "midlayer"  = @("shirt", "camisa", "sweater", "suéter", "cardigan", "cardigã", "hoodie", "moletom", "blouse", "blusa", "top", "polo", "jersey", "track", "kimono", "haori", "rash guard", "lab coat", "chef", "flannel", "flanela", "bat", "bata", "peasant", "pinafore", "jumper", "vest");
    "base_layer"= @("tee", "camiseta", "tank", "regata", "corset", "espartilho", "bodysuit", "body", "cami", "camisole", "bralette", "bikini", "slip", "halter", "henley", "turtleneck", "gola alta", "fishnet", "arrastão", "mesh", "nude", "seamless");
    "bottoms"   = @("pants", "calça", "jeans", "skirt", "saia", "shorts", "bermuda", "culotte", "jorts", "legging", "trousers", "breeches", "chaps", "harness", "dungarees", "overalls", "jumpsuit", "salopettes", "capri", "harem", "palazzo", "pencil", "tutu", "prairie", "maxi", "midi", "mini");
    "footwear"  = @("shoe", "sapato", "boot", "bota", "sneaker", "tênis", "sandal", "sandália", "heel", "salto", "loafer", "oxford", "brogue", "clog", "tamanco", "mary jane", "pump", "scarpin", "ballet", "sapatilha", "espadrille", "wellingon", "rain", "flip-flop", "flipflop", "tabi", "creepers", "platform", "go-go", "kitten");
    "materials" = @("swatch", "amostra", "linen", "linho", "tweed", "veludo", "corduroy", "cetim", "satin", "silk", "seda", "nylon", "ripstop", "wool", "lã", "cotton", "algodão", "denim", "jersey", "fleece", "mesh", "organza", "chiffon", "tweed", "batik", "crepe", "rubber", "cork", "jute", "hemp", "sisal", "leather", "couro", "patent", "lamé", "tulle", "qiltd", "quilted");
    "hardware"  = @("zipper", "zíper", "button", "botão", "buckle", "fivela", "ring", "anel", "stud", "tacha", "spike", "rivet", "rebite", "hardware", "ferragem", "clasp", "fecho", "hook", "gancho", "eyelet", "ilhós", "grommet", "d-ring", "press stud", "snap");
}

# Função para determinar a subpasta com base no nome do arquivo
function Get-DestinationFolder {
    param([string]$fileName)
    $lower = $fileName.ToLower()
    
    foreach ($folder in $folderMap.Keys) {
        foreach ($keyword in $folderMap[$folder]) {
            if ($lower -like "*$keyword*") {
                return $folder
            }
        }
    }
    return $null
}

# Contadores
$copied = 0
$skipped = 0
$unmatched = @()

# Obter arquivos já existentes no destino (para não sobrescrever)
$existingFiles = @{}
Get-ChildItem $dstRoot -Recurse -File | ForEach-Object {
    $existingFiles[$_.Name.ToLower()] = $_.FullName
}

# Listar arquivos na origem
$srcFiles = Get-ChildItem $srcRoot -Filter *.jpg -File
Write-Host "Encontrados $($srcFiles.Count) arquivos JPG na origem`n"

foreach ($srcFile in $srcFiles) {
    $srcName = $srcFile.Name
    $dstFolder = Get-DestinationFolder $srcName
    
    if (-not $dstFolder) {
        $unmatched += $srcName
        continue
    }
    
    $dstPath = Join-Path $dstRoot $dstFolder $srcName
    
    # Se já existe, pula (não sobrescreve)
    if (Test-Path $dstPath) {
        $skipped++
        continue
    }
    
    # Copiar arquivo
    try {
        Copy-Item $srcFile.FullName -Destination $dstPath -ErrorAction Stop
        $copied++
        Write-Host ("  [+] " + $dstFolder + "/" + $srcName) -ForegroundColor Green
    } catch {
        $errMsg = $_.Exception.Message
        Write-Host ("  [!] Erro ao copiar " + $srcName + ": " + $errMsg) -ForegroundColor Red
    }
}

Write-Host ""
Write-Host ("=== RESUMO ===") -ForegroundColor Cyan
Write-Host ("Copiados:  " + $copied) -ForegroundColor Green
Write-Host ("Pulados (já existem): " + $skipped) -ForegroundColor Yellow
Write-Host ("Sem correspondência: " + $unmatched.Count) -ForegroundColor Red

if ($unmatched.Count -gt 0) {
    Write-Host ("`nArquivos sem correspondência de pasta:") -ForegroundColor Red
    $unmatched | ForEach-Object { Write-Host ("  - " + $_) -ForegroundColor Red }
}
