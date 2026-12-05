import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const taxonomyDir = path.join(rootDir, 'src', 'data', 'taxonomy');
const furryTsPath = path.join(rootDir, 'src', 'data', 'furry.ts');

const RANK_ORDER = {
  class: 0,
  order: 1,
  suborder: 2,
  family: 3,
  group: 4,
  species: 5,
  variant: 6,
};

const VALID_VARIANT_TYPES = new Set(['subspecies', 'breed', 'color-morph', 'regional']);
const VALID_RARITIES = new Set(['comum', 'incomum', 'raro', 'mitico']);
const VALID_BIOMES = new Set([
  'floresta',
  'artico',
  'savana',
  'mar',
  'agua-doce',
  'deserto',
  'montanha',
  'noturno',
  'urbano',
  'fantasia',
  'pre-historico',
]);

// Parse valid trait IDs & option IDs from furry.ts so the validator checks cross-references too
const furrySource = fs.readFileSync(furryTsPath, 'utf-8');
const validPaletteIds = new Set([...furrySource.matchAll(/\{\s*id:\s*'([^']+)'[^}]*colors:\s*\[/g)].map(m => m[1]));
const validStyleIds = new Set(
  [...furrySource.match(/DEFAULT_FURRY_STYLES[\s\S]*?\];/)[0].matchAll(/id:\s*'([^']+)'/g)].map(m => m[1])
);
const traitsSection = furrySource.match(/export const DEFAULT_FURRY_TRAITS[\s\S]*?export const DEFAULT_FURRY_STYLES/)[0];
const validTraitIds = new Set(
  [...traitsSection.matchAll(/\{\s*id:\s*'([^']+)',\s*name:/g)].map(m => m[1])
);
const validOptionIds = new Set(
  [...traitsSection.matchAll(/id:\s*'([^']+)',\s*text:/g)].map(m => m[1])
);

const jsonFiles = fs.readdirSync(taxonomyDir).filter(f => f.endsWith('.json')).sort();
const allNodes = [];
const errors = [];

for (const file of jsonFiles) {
  const fullPath = path.join(taxonomyDir, file);
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  } catch (e) {
    errors.push(`${file}: JSON inválido (${e.message})`);
    continue;
  }
  if (!Array.isArray(parsed)) {
    errors.push(`${file}: raiz deve ser um array`);
    continue;
  }
  for (const node of parsed) {
    allNodes.push({ ...node, __file: file });
  }
}

const byId = new Map();
const childrenCount = new Map();

// 1. Checar IDs duplicados e campos obrigatórios
for (const node of allNodes) {
  if (!node.id || !node.name || !node.rank) {
    errors.push(`${node.__file}: nó sem id/name/rank (${JSON.stringify(node)})`);
    continue;
  }
  if (!(node.rank in RANK_ORDER)) {
    errors.push(`${node.__file}: rank inválido "${node.rank}" em "${node.id}"`);
  }
  if (byId.has(node.id)) {
    const prev = byId.get(node.id);
    errors.push(`ID duplicado "${node.id}" em ${prev.__file} e ${node.__file}`);
  } else {
    byId.set(node.id, node);
  }
  if (node.parent) {
    childrenCount.set(node.parent, (childrenCount.get(node.parent) || 0) + 1);
  }
}

// 2. Checar parent, hierarquia de ranks, ciclos, variantType, raridade e traits
for (const node of allNodes) {
  if (node.rank === 'class') {
    if (node.parent !== null) {
      errors.push(`${node.__file}: classe "${node.id}" deve ter parent null`);
    }
  } else {
    if (!node.parent) {
      errors.push(`${node.__file}: nó "${node.id}" (${node.rank}) não tem parent`);
    } else if (!byId.has(node.parent)) {
      errors.push(`${node.__file}: parent "${node.parent}" de "${node.id}" não existe`);
    } else {
      const parent = byId.get(node.parent);
      if (RANK_ORDER[parent.rank] >= RANK_ORDER[node.rank]) {
        errors.push(
          `${node.__file}: hierarquia inválida: "${node.id}" (${node.rank}) não pode ser filho de "${parent.id}" (${parent.rank})`
        );
      }
    }
  }

  // Checar nós não-folha vazios
  if (node.rank !== 'species' && node.rank !== 'variant') {
    if (!childrenCount.get(node.id)) {
      errors.push(`${node.__file}: nó "${node.id}" (${node.rank}) está vazio (sem filhos)`);
    }
  }

  // Checar variantType
  if (node.rank === 'variant') {
    if (!node.variantType || !VALID_VARIANT_TYPES.has(node.variantType)) {
      errors.push(`${node.__file}: variante "${node.id}" sem variantType válido (${node.variantType})`);
    }
  }

  // Checar raridade
  if (node.rarity && !VALID_RARITIES.has(node.rarity)) {
    errors.push(`${node.__file}: raridade inválida "${node.rarity}" em "${node.id}"`);
  }

  // Checar ciclos
  const seen = new Set();
  let cur = node;
  while (cur && cur.parent) {
    if (seen.has(cur.id)) {
      errors.push(`${node.__file}: ciclo detectado envolvendo "${cur.id}"`);
      break;
    }
    seen.add(cur.id);
    cur = byId.get(cur.parent);
  }

  // Checar traits
  if (node.traits) {
    for (const [key, vals] of Object.entries(node.traits)) {
      if (!Array.isArray(vals)) {
        errors.push(`${node.__file}: trait "${key}" em "${node.id}" deve ser um array`);
        continue;
      }
      if (key === 'habitats') {
        for (const h of vals) {
          if (!VALID_BIOMES.has(h)) {
            errors.push(`${node.__file}: bioma desconhecido "${h}" em "${node.id}"`);
          }
        }
      } else if (key === 'colors') {
        for (const c of vals) {
          if (!validPaletteIds.has(c)) {
            errors.push(`${node.__file}: paleta desconhecida "${c}" em "${node.id}"`);
          }
        }
      } else if (key === 'styles') {
        for (const s of vals) {
          if (!validStyleIds.has(s)) {
            errors.push(`${node.__file}: estilo desconhecido "${s}" em "${node.id}"`);
          }
        }
      } else {
        if (!validTraitIds.has(key)) {
          errors.push(`${node.__file}: categoria de trait desconhecida "${key}" em "${node.id}"`);
        }
        for (const opt of vals) {
          if (!validOptionIds.has(opt)) {
            errors.push(`${node.__file}: opção "${opt}" de "${key}" desconhecida em "${node.id}"`);
          }
        }
      }
    }
  }
}

const rankCounts = {};
for (const n of allNodes) {
  rankCounts[n.rank] = (rankCounts[n.rank] || 0) + 1;
}

if (errors.length > 0) {
  console.error(`Falha na validação da taxonomia (${errors.length} erros):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
} else {
  console.log(`Taxonomia válida! ${jsonFiles.length} arquivos, ${allNodes.length} nós:`, rankCounts);
}
