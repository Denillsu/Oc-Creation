/**
 * OC Forge — Criador de Fursona / Antro (Wizard de 7 Etapas)
 *
 * Taxonomia em árvore com profundidade variável, herança automática de traços,
 * pesos de raridade, filtro por bioma e modo híbrido.
 */

import { useState, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dices,
  Eye,
  GitMerge,
  PawPrint,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  DEFAULT_FURRY_TRAITS,
  DEFAULT_FURRY_STYLES,
  DEFAULT_FURRY_PALETTES,
  findTraitOption,
  findStyleById,
  findPaletteById,
  pickInheritedDefaults,
  EMPTY_LINEAGE,
  DEFAULT_FURRY_WIZARD,
  FURRY_STEP_LABELS,
  type FurryLineageSelection,
  type FurryTraitOption,
  type FurryWizardState,
} from '../data/furry';
import {
  getRootClasses,
  getTaxonById,
  getTaxonChildren,
  getTaxonAncestors,
  getFamiliesForClass,
  getSelectableSpeciesAndVariants,
  nodeMatchesBiome,
  pickWeightedNode,
  resolveEffectiveRarity,
  resolveInheritedTraits,
  mergeHybridTraits,
} from '../data/taxonomy';
import {
  BIOME_OPTIONS,
  RARITY_LABELS,
  RANK_LABELS,
  VARIANT_TYPE_LABELS,
  type BiomeTag,
} from '../types/taxonomy';

interface FurryWizardProps {
  onFinalize?: (attributes: Record<string, { category: string; icon: string; groupId: string; value: string; color: string }>) => void;
}

const STEP_COUNT = 7;

function lineageFromLeaf(nodeId: string): FurryLineageSelection {
  const ancestors = getTaxonAncestors(nodeId);
  const out: FurryLineageSelection = { ...EMPTY_LINEAGE };
  for (const n of ancestors) {
    if (n.rank === 'class') out.classId = n.id;
    else if (n.rank === 'family') out.familyId = n.id;
    else if (n.rank === 'group') out.groupId = n.id;
    else if (n.rank === 'species') out.speciesId = n.id;
    else if (n.rank === 'variant') out.variantId = n.id;
  }
  return out;
}

function leafIdOfLineage(lin: FurryLineageSelection | null | undefined): string | null {
  if (!lin) return null;
  return lin.variantId || lin.speciesId || lin.groupId || lin.familyId || lin.classId;
}

function lineageLabel(lin: FurryLineageSelection | null | undefined): string {
  const leafId = leafIdOfLineage(lin);
  const node = getTaxonById(leafId);
  if (!node) return '';
  if (node.rank === 'variant') {
    const sp = getTaxonById(lin?.speciesId);
    return sp ? `${sp.name} (${node.name})` : node.name;
  }
  return node.name;
}

function buildInheritedState(
  primaryLeafId: string | null,
  hybridMode: boolean,
  secondaryLeafId: string | null
) {
  if (!primaryLeafId) {
    return { traits: {}, inheritedTraitKeys: [] as string[], styleId: null, paletteId: null };
  }
  const inherited =
    hybridMode && secondaryLeafId
      ? mergeHybridTraits(primaryLeafId, secondaryLeafId)
      : resolveInheritedTraits(primaryLeafId);
  const { traits, inheritedKeys, styleId, paletteId } = pickInheritedDefaults(inherited);
  return { traits, inheritedTraitKeys: inheritedKeys, styleId, paletteId };
}

export default function FurryWizard({ onFinalize }: FurryWizardProps) {
  const [wizard, setWizard] = useState<FurryWizardState>({ ...DEFAULT_FURRY_WIZARD });
  const [randomizing, setRandomizing] = useState(false);
  const [taxonSearch, setTaxonSearch] = useState('');
  const [morphologySexFilter, setMorphologySexFilter] = useState<'all' | 'F' | 'M'>('all');
  const [morphologyIdxByOption, setMorphologyIdxByOption] = useState<Record<string, number>>({});
  const [inspectMorphology, setInspectMorphology] = useState<FurryTraitOption | null>(null);

  // ════════════════════════════════════════════════════════════════════════════════
  // DERIVADOS DA TAXONOMIA
  // ════════════════════════════════════════════════════════════════════════════════

  const currentClass = useMemo(() => getTaxonById(wizard.classId), [wizard.classId]);
  const currentFamily = useMemo(() => getTaxonById(wizard.familyId), [wizard.familyId]);
  const currentGroup = useMemo(() => getTaxonById(wizard.groupId), [wizard.groupId]);
  const currentSpecies = useMemo(() => getTaxonById(wizard.speciesId), [wizard.speciesId]);
  const currentVariant = useMemo(() => getTaxonById(wizard.variantId), [wizard.variantId]);
  const currentStyle = useMemo(() => (wizard.styleId ? findStyleById(wizard.styleId) : undefined), [wizard.styleId]);
  const currentPalette = useMemo(() => (wizard.paletteId ? findPaletteById(wizard.paletteId) : undefined), [wizard.paletteId]);

  const primaryLeafId = leafIdOfLineage(wizard);
  const secondaryLeafId = leafIdOfLineage(wizard.secondaryLineage);

  const effectiveInherited = useMemo(() => {
    if (!primaryLeafId) return {};
    if (wizard.hybridMode && secondaryLeafId) {
      return mergeHybridTraits(primaryLeafId, secondaryLeafId);
    }
    return resolveInheritedTraits(primaryLeafId);
  }, [primaryLeafId, wizard.hybridMode, secondaryLeafId]);

  const availableClasses = useMemo(() => {
    return getRootClasses().filter(c => nodeMatchesBiome(c.id, wizard.biomeFilter));
  }, [wizard.biomeFilter]);

  const availableFamilySections = useMemo(() => {
    if (!wizard.classId) return [];
    return getFamiliesForClass(wizard.classId)
      .map(sec => ({
        ...sec,
        families: sec.families.filter(f => nodeMatchesBiome(f.id, wizard.biomeFilter)),
      }))
      .filter(sec => sec.families.length > 0);
  }, [wizard.classId, wizard.biomeFilter]);

  const availableGroups = useMemo(() => {
    if (!wizard.familyId) return [];
    return getTaxonChildren(wizard.familyId).filter(g => nodeMatchesBiome(g.id, wizard.biomeFilter));
  }, [wizard.familyId, wizard.biomeFilter]);

  const availableSpecies = useMemo(() => {
    if (!wizard.groupId) return [];
    return getTaxonChildren(wizard.groupId).filter(s => nodeMatchesBiome(s.id, wizard.biomeFilter));
  }, [wizard.groupId, wizard.biomeFilter]);

  const availableVariants = useMemo(() => {
    if (!wizard.speciesId) return [];
    return getTaxonChildren(wizard.speciesId).filter(v => nodeMatchesBiome(v.id, wizard.biomeFilter));
  }, [wizard.speciesId, wizard.biomeFilter]);

  const normalizedSearch = taxonSearch.trim().toLowerCase();
  const matchesSearch = useCallback(
    (node: { name: string; scientificName?: string }) => {
      if (!normalizedSearch) return true;
      return (
        node.name.toLowerCase().includes(normalizedSearch) ||
        (node.scientificName?.toLowerCase().includes(normalizedSearch) ?? false)
      );
    },
    [normalizedSearch]
  );

  const totalAvailableFamilies = useMemo(
    () => availableFamilySections.reduce((acc, s) => acc + s.families.length, 0),
    [availableFamilySections]
  );

  const filteredFamilySections = useMemo(() => {
    if (!normalizedSearch) return availableFamilySections;
    return availableFamilySections
      .map(sec => ({
        ...sec,
        families: sec.families.filter(f => {
          if (matchesSearch(f)) return true;
          if (sec.sectionNode && matchesSearch(sec.sectionNode)) return true;
          return false;
        }),
      }))
      .filter(sec => sec.families.length > 0);
  }, [availableFamilySections, matchesSearch, normalizedSearch]);

  const filteredGroups = useMemo(
    () => availableGroups.filter(matchesSearch),
    [availableGroups, matchesSearch]
  );

  const filteredSpecies = useMemo(
    () => availableSpecies.filter(matchesSearch),
    [availableSpecies, matchesSearch]
  );

  const filteredVariants = useMemo(
    () => availableVariants.filter(matchesSearch),
    [availableVariants, matchesSearch]
  );

  const allBiomeSelectable = useMemo(() => {
    return getSelectableSpeciesAndVariants(wizard.biomeFilter);
  }, [wizard.biomeFilter]);

  const traitCategories = DEFAULT_FURRY_TRAITS;

  // ════════════════════════════════════════════════════════════════════════════════
  // AÇÕES E HERANÇA
  // ════════════════════════════════════════════════════════════════════════════════

  const applyTaxonInheritance = useCallback(
    (
      nextLineage: FurryLineageSelection,
      nextStep: number,
      hybridOverride?: { hybridMode?: boolean; secondaryLineage?: FurryLineageSelection | null }
    ) => {
      setWizard(prev => {
        const hybridMode = hybridOverride?.hybridMode ?? prev.hybridMode;
        const secondaryLineage =
          hybridOverride?.secondaryLineage !== undefined
            ? hybridOverride.secondaryLineage
            : prev.secondaryLineage;
        const pLeaf = leafIdOfLineage(nextLineage);
        const sLeaf = leafIdOfLineage(secondaryLineage);
        const inherited = buildInheritedState(pLeaf, hybridMode, sLeaf);
        return {
          ...prev,
          ...nextLineage,
          hybridMode,
          secondaryLineage,
          step: nextStep,
          traits: inherited.traits,
          inheritedTraitKeys: inherited.inheritedTraitKeys,
          styleId: inherited.styleId ?? prev.styleId,
          paletteId: inherited.paletteId ?? prev.paletteId,
        };
      });
    },
    []
  );

  const nextStep = () => {
    if (wizard.step < STEP_COUNT) setWizard(prev => ({ ...prev, step: prev.step + 1 }));
  };

  const prevStep = () => {
    if (wizard.step > 1) setWizard(prev => ({ ...prev, step: prev.step - 1 }));
  };

  const goToStep = (step: number) => {
    setTaxonSearch('');
    setWizard(prev => ({ ...prev, step: Math.max(1, Math.min(STEP_COUNT, step)) }));
  };

  const selectClass = (id: string) => {
    setTaxonSearch('');
    applyTaxonInheritance(
      { classId: id, familyId: null, groupId: null, speciesId: null, variantId: null },
      Math.max(wizard.step, 2)
    );
  };

  const selectFamily = (id: string) => {
    setTaxonSearch('');
    applyTaxonInheritance(
      { classId: wizard.classId, familyId: id, groupId: null, speciesId: null, variantId: null },
      Math.max(wizard.step, 3)
    );
  };

  const selectGroup = (id: string) => {
    setTaxonSearch('');
    applyTaxonInheritance(
      { classId: wizard.classId, familyId: wizard.familyId, groupId: id, speciesId: null, variantId: null },
      Math.max(wizard.step, 4)
    );
  };

  const selectSpecies = (id: string) => {
    setTaxonSearch('');
    const variants = getTaxonChildren(id).filter(v => nodeMatchesBiome(v.id, wizard.biomeFilter));
    const nextStepVal = variants.length > 0 ? Math.max(wizard.step, 5) : Math.max(wizard.step, 6);
    applyTaxonInheritance(
      {
        classId: wizard.classId,
        familyId: wizard.familyId,
        groupId: wizard.groupId,
        speciesId: id,
        variantId: null,
      },
      nextStepVal
    );
  };

  const selectVariant = (id: string | null) => {
    setTaxonSearch('');
    applyTaxonInheritance(
      {
        classId: wizard.classId,
        familyId: wizard.familyId,
        groupId: wizard.groupId,
        speciesId: wizard.speciesId,
        variantId: id,
      },
      Math.max(wizard.step, 6)
    );
  };

  const selectTrait = (categoryId: string, optionId: string | null) => {
    setWizard(prev => ({
      ...prev,
      traits: { ...prev.traits, [categoryId]: optionId },
      inheritedTraitKeys: prev.inheritedTraitKeys.filter(k => k !== categoryId),
    }));
  };

  const selectStyle = (id: string | null) => {
    setWizard(prev => ({ ...prev, styleId: id, step: Math.max(prev.step, 7) }));
  };

  const selectPalette = (id: string | null) => {
    setWizard(prev => ({ ...prev, paletteId: id }));
  };

  const handleReapplyInheritance = () => {
    if (!primaryLeafId) return;
    const inherited = buildInheritedState(primaryLeafId, wizard.hybridMode, secondaryLeafId);
    setWizard(prev => ({
      ...prev,
      traits: inherited.traits,
      inheritedTraitKeys: inherited.inheritedTraitKeys,
      styleId: inherited.styleId ?? prev.styleId,
      paletteId: inherited.paletteId ?? prev.paletteId,
    }));
  };

  const handleToggleHybrid = () => {
    setWizard(prev => {
      const nextHybrid = !prev.hybridMode;
      let nextSecondary = prev.secondaryLineage;
      if (nextHybrid && !nextSecondary) {
        const pool = allBiomeSelectable.filter(n => n.id !== leafIdOfLineage(prev));
        const pick = pickWeightedNode(pool);
        if (pick) nextSecondary = lineageFromLeaf(pick.id);
      }
      const pLeaf = leafIdOfLineage(prev);
      const sLeaf = leafIdOfLineage(nextSecondary);
      const inherited = buildInheritedState(pLeaf, nextHybrid, sLeaf);
      return {
        ...prev,
        hybridMode: nextHybrid,
        secondaryLineage: nextSecondary,
        traits: pLeaf ? inherited.traits : prev.traits,
        inheritedTraitKeys: pLeaf ? inherited.inheritedTraitKeys : prev.inheritedTraitKeys,
        styleId: inherited.styleId ?? prev.styleId,
        paletteId: inherited.paletteId ?? prev.paletteId,
      };
    });
  };

  const handleSelectSecondaryLeaf = (leafId: string) => {
    const secLineage = lineageFromLeaf(leafId);
    applyTaxonInheritance(
      {
        classId: wizard.classId,
        familyId: wizard.familyId,
        groupId: wizard.groupId,
        speciesId: wizard.speciesId,
        variantId: wizard.variantId,
      },
      wizard.step,
      { hybridMode: true, secondaryLineage: secLineage }
    );
  };

  const handleRollSecondary = () => {
    const pool = allBiomeSelectable.filter(n => n.id !== primaryLeafId);
    const pick = pickWeightedNode(pool.length > 0 ? pool : allBiomeSelectable);
    if (pick) handleSelectSecondaryLeaf(pick.id);
  };

  const resetWizard = () => {
    setWizard({ ...DEFAULT_FURRY_WIZARD });
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // SORTEIO PONDERADO POR RARIDADE & BIOMA
  // ════════════════════════════════════════════════════════════════════════════════

  const randomizeAll = useCallback(() => {
    setRandomizing(true);
    setTimeout(() => {
      const pool = allBiomeSelectable.length > 0 ? allBiomeSelectable : getSelectableSpeciesAndVariants('all');
      const pick = pickWeightedNode(pool);
      if (!pick) {
        setRandomizing(false);
        return;
      }

      const primaryLin = lineageFromLeaf(pick.id);
      let secondaryLin = wizard.secondaryLineage;
      if (wizard.hybridMode) {
        const secPool = pool.filter(n => n.id !== pick.id);
        const secPick = pickWeightedNode(secPool.length > 0 ? secPool : pool);
        secondaryLin = secPick ? lineageFromLeaf(secPick.id) : null;
      }

      const pLeaf = leafIdOfLineage(primaryLin);
      const sLeaf = leafIdOfLineage(secondaryLin);
      const inherited = buildInheritedState(pLeaf, wizard.hybridMode, sLeaf);

      // Completa os traços não definidos pela herança
      const completedTraits: Record<string, string | null> = { ...inherited.traits };
      DEFAULT_FURRY_TRAITS.forEach(cat => {
        if (completedTraits[cat.id]) return;
        if (cat.optional && Math.random() < 0.35) {
          completedTraits[cat.id] = null;
        } else {
          const opt = cat.options[Math.floor(Math.random() * cat.options.length)];
          completedTraits[cat.id] = opt.id;
        }
      });

      const randomStyle =
        inherited.styleId ||
        DEFAULT_FURRY_STYLES[Math.floor(Math.random() * DEFAULT_FURRY_STYLES.length)].id;
      const randomPalette =
        inherited.paletteId ||
        DEFAULT_FURRY_PALETTES[Math.floor(Math.random() * DEFAULT_FURRY_PALETTES.length)].id;

      setWizard(prev => ({
        ...prev,
        step: 7,
        ...primaryLin,
        secondaryLineage: secondaryLin,
        traits: completedTraits,
        inheritedTraitKeys: inherited.inheritedTraitKeys,
        styleId: randomStyle,
        paletteId: randomPalette,
      }));
      setRandomizing(false);
    }, 450);
  }, [allBiomeSelectable, wizard.hybridMode, wizard.secondaryLineage]);

  // Sorteios por etapa (ponderados)
  const randomizeClass = () => {
    const pick = pickWeightedNode(availableClasses);
    if (pick) selectClass(pick.id);
  };

  const randomizeFamily = () => {
    const allFams = availableFamilySections.flatMap(s => s.families);
    const pick = pickWeightedNode(allFams);
    if (pick) selectFamily(pick.id);
  };

  const randomizeGroup = () => {
    const pick = pickWeightedNode(availableGroups);
    if (pick) selectGroup(pick.id);
  };

  const randomizeSpecies = () => {
    const pick = pickWeightedNode(availableSpecies);
    if (pick) selectSpecies(pick.id);
  };

  const randomizeVariant = () => {
    if (availableVariants.length === 0) {
      selectVariant(null);
      return;
    }
    const pick = pickWeightedNode(availableVariants);
    if (pick) selectVariant(pick.id);
  };

  const randomizeTraits = () => {
    const traits: Record<string, string | null> = {};
    DEFAULT_FURRY_TRAITS.forEach(cat => {
      if (cat.optional && Math.random() < 0.3) {
        traits[cat.id] = null;
      } else {
        const opt = cat.options[Math.floor(Math.random() * cat.options.length)];
        traits[cat.id] = opt.id;
      }
    });
    setWizard(prev => ({ ...prev, traits, inheritedTraitKeys: [], step: Math.max(prev.step, 6) }));
  };

  const randomizeStylePalette = () => {
    const randomStyle = DEFAULT_FURRY_STYLES[Math.floor(Math.random() * DEFAULT_FURRY_STYLES.length)];
    const randomPalette = DEFAULT_FURRY_PALETTES[Math.floor(Math.random() * DEFAULT_FURRY_PALETTES.length)];
    setWizard(prev => ({
      ...prev,
      styleId: randomStyle.id,
      paletteId: randomPalette.id,
      step: Math.max(prev.step, 7),
    }));
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // FINALIZAÇÃO — gera atributos com prefixo 'furry-'
  // ════════════════════════════════════════════════════════════════════════════════

  const handleFinalize = () => {
    if (!onFinalize) return;

    const attributes: Record<string, { category: string; icon: string; groupId: string; value: string; color: string }> = {};
    const secSpecies = getTaxonById(wizard.secondaryLineage?.speciesId);
    const secLabel = lineageLabel(wizard.secondaryLineage);

    if (currentClass) {
      attributes['furry-class'] = {
        category: 'Classe',
        icon: currentClass.icon,
        groupId: 'furry',
        value: currentClass.name,
        color: currentClass.color,
      };
    }
    if (currentFamily) {
      const parentOrder = currentFamily.parent ? getTaxonById(currentFamily.parent) : undefined;
      const orderStr =
        parentOrder && (parentOrder.rank === 'order' || parentOrder.rank === 'suborder')
          ? `${parentOrder.name} → `
          : '';
      attributes['furry-family'] = {
        category: 'Família',
        icon: currentFamily.icon,
        groupId: 'furry',
        value: `${orderStr}${currentFamily.name}`,
        color: currentFamily.color,
      };
    }
    if (currentGroup) {
      attributes['furry-group'] = {
        category: 'Grupo',
        icon: currentGroup.icon,
        groupId: 'furry',
        value: currentGroup.name,
        color: currentGroup.color,
      };
    }
    if (currentSpecies) {
      attributes['furry-species'] = {
        category: wizard.hybridMode && secSpecies ? 'Espécie (Híbrido)' : 'Espécie',
        icon: currentSpecies.icon,
        groupId: 'furry',
        value:
          wizard.hybridMode && secLabel
            ? `${currentSpecies.name} + ${secLabel}`
            : currentSpecies.name,
        color: currentSpecies.color,
      };
    }
    if (currentVariant) {
      const vType = currentVariant.variantType
        ? VARIANT_TYPE_LABELS[currentVariant.variantType]
        : 'Variante';
      attributes['furry-subspecies'] = {
        category: vType,
        icon: currentVariant.icon,
        groupId: 'furry',
        value: currentVariant.name,
        color: currentVariant.color,
      };
    }
    DEFAULT_FURRY_TRAITS.forEach(cat => {
      const optionId = wizard.traits[cat.id];
      if (!optionId) return;
      const option = findTraitOption(cat.id, optionId);
      if (!option) return;
      attributes[`furry-trait-${cat.id}`] = {
        category: cat.name,
        icon: cat.icon,
        groupId: 'furry',
        value: option.text,
        color: option.color,
      };
    });
    if (currentStyle) {
      attributes['furry-style'] = {
        category: 'Estilo Visual',
        icon: '🎨',
        groupId: 'furry',
        value: currentStyle.name,
        color: currentStyle.color,
      };
    }
    if (currentPalette) {
      attributes['furry-palette'] = {
        category: 'Paleta de Cor',
        icon: '🌈',
        groupId: 'furry',
        value: currentPalette.name,
        color: currentPalette.colors[0] || '#a078ff',
      };
    }

    onFinalize(attributes);
  };

  // ════════════════════════════════════════════════════════════════════════════════
  // RESUMO PARA EXIBIÇÃO
  // ════════════════════════════════════════════════════════════════════════════════

  const summaryEntries = useMemo(() => {
    const entries: { label: string; value: string; icon: string; color: string; image?: string }[] = [];
    if (currentClass) entries.push({ label: 'Classe', value: currentClass.name, icon: currentClass.icon, color: currentClass.color });
    if (currentFamily) entries.push({ label: 'Família', value: currentFamily.name, icon: currentFamily.icon, color: currentFamily.color });
    if (currentGroup) entries.push({ label: 'Grupo', value: currentGroup.name, icon: currentGroup.icon, color: currentGroup.color });
    if (currentSpecies) {
      const secLabel = lineageLabel(wizard.secondaryLineage);
      entries.push({
        label: wizard.hybridMode && secLabel ? 'Híbrido' : 'Espécie',
        value: wizard.hybridMode && secLabel ? `${currentSpecies.name} + ${secLabel}` : currentSpecies.name,
        icon: currentSpecies.icon,
        color: currentSpecies.color,
        image: currentSpecies.image,
      });
    }
    if (currentVariant) {
      entries.push({
        label: currentVariant.variantType ? VARIANT_TYPE_LABELS[currentVariant.variantType] : 'Variante',
        value: currentVariant.name,
        icon: currentVariant.icon,
        color: currentVariant.color,
        image: currentVariant.image ?? currentSpecies?.image,
      });
    }
    DEFAULT_FURRY_TRAITS.forEach(cat => {
      const optionId = wizard.traits[cat.id];
      if (!optionId) return;
      const option = findTraitOption(cat.id, optionId);
      if (!option) return;
      entries.push({ label: cat.name, value: option.text, icon: cat.icon, color: option.color });
    });
    if (currentStyle) entries.push({ label: 'Estilo Visual', value: currentStyle.name, icon: '🎨', color: currentStyle.color });
    if (currentPalette) entries.push({ label: 'Paleta de Cor', value: currentPalette.name, icon: '🌈', color: currentPalette.colors[0] || '#a078ff' });
    return entries;
  }, [wizard, currentClass, currentFamily, currentGroup, currentSpecies, currentVariant, currentStyle, currentPalette]);

  const isComplete = wizard.step === 7 && !!currentClass && !!currentFamily && !!currentGroup && !!currentSpecies;

  const canGoNext =
    (wizard.step === 1 && !!wizard.classId) ||
    (wizard.step === 2 && !!wizard.familyId) ||
    (wizard.step === 3 && !!wizard.groupId) ||
    (wizard.step === 4 && !!wizard.speciesId) ||
    (wizard.step === 5 && !!wizard.speciesId) ||
    (wizard.step === 6 && !!wizard.speciesId);

  // ════════════════════════════════════════════════════════════════════════════════
  // RENDER
  // ════════════════════════════════════════════════════════════════════════════════

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      {/* Header do Wizard */}
      <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <PawPrint className="w-6 h-6 text-forge-orange" />
            <div>
              <h2 className="font-display font-bold text-lg text-neutral-100">Criador de Fursona</h2>
              <p className="text-[11px] text-neutral-500">
                Árvore taxonômica ({allBiomeSelectable.length} opções no filtro) com herança automática de traços.
              </p>
            </div>
          </div>

          {/* Controles globais: Bioma + Modo Híbrido */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-studio-850 border border-studio-border rounded-xl px-2.5 py-1.5">
              <Compass className="w-3.5 h-3.5 text-forge-teal" />
              <select
                value={wizard.biomeFilter}
                onChange={(e) => {
                  const nextBiome = e.target.value as BiomeTag | 'all';
                  setWizard(prev => {
                    const keepPrimary =
                      prev.classId && nodeMatchesBiome(prev.classId, nextBiome);
                    return keepPrimary
                      ? { ...prev, biomeFilter: nextBiome }
                      : { ...prev, ...EMPTY_LINEAGE, step: 1, biomeFilter: nextBiome };
                  });
                }}
                className="bg-transparent text-xs text-neutral-200 focus:outline-none cursor-pointer"
                aria-label="Filtrar por bioma ou tema"
              >
                <option value="all" className="bg-studio-900">Todos os Biomas</option>
                {BIOME_OPTIONS.map(b => (
                  <option key={b.id} value={b.id} className="bg-studio-900">
                    {b.icon} {b.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleToggleHybrid}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                wizard.hybridMode
                  ? 'bg-forge-violet/20 text-forge-violet border-forge-violet/50 shadow-[0_0_14px_rgba(160,120,255,0.25)]'
                  : 'bg-studio-850 text-neutral-400 border-studio-border hover:text-neutral-200'
              }`}
              title="Mistura traços herdados de duas espécies diferentes"
            >
              <GitMerge className="w-3.5 h-3.5" />
              Modo Híbrido {wizard.hybridMode ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Painel de Linhagem Secundária quando Modo Híbrido ativo */}
        {wizard.hybridMode && (
          <div className="mb-4 p-3 rounded-xl bg-forge-violet/10 border border-forge-violet/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <GitMerge className="w-4 h-4 text-forge-violet shrink-0" />
              <span className="font-semibold text-neutral-200">
                Híbrido:
              </span>
              <span className="text-forge-orange font-bold">
                {lineageLabel(wizard) || 'Escolha a 1ª espécie'}
              </span>
              <span className="text-neutral-500">+</span>
              <select
                value={secondaryLeafId || ''}
                onChange={(e) => e.target.value && handleSelectSecondaryLeaf(e.target.value)}
                className="bg-studio-900 border border-studio-border rounded-lg px-2.5 py-1 text-xs text-neutral-200 max-w-[230px]"
              >
                <option value="">Escolha a 2ª espécie...</option>
                {allBiomeSelectable.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.icon} {item.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleRollSecondary}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-studio-900 border border-forge-violet/40 text-forge-violet hover:bg-forge-violet/20"
            >
              <Dices className="w-3.5 h-3.5" />
              Sortear 2ª Linhagem
            </button>
          </div>
        )}

        {/* Barra de progresso */}
        <div className="flex items-center gap-2">
          {[...Array(STEP_COUNT)].map((_, i) => {
            const stepNum = i + 1;
            const isActive = wizard.step === stepNum;
            const isCompleted = wizard.step > stepNum;
            return (
              <div
                key={stepNum}
                className="flex flex-col items-center gap-1.5 flex-1"
              >
                <button
                  onClick={() => goToStep(stepNum)}
                  disabled={!isCompleted && !isActive && stepNum > wizard.step}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-forge-orange text-white shadow-[0_0_15px_rgba(255,138,92,0.4)]'
                      : isCompleted
                        ? 'bg-forge-teal text-white'
                        : 'bg-studio-850 border border-studio-border text-neutral-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : stepNum}
                </button>
                <span className="text-[10px] text-center leading-tight">
                  {FURRY_STEP_LABELS[stepNum]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══ ETAPA 1: CLASSE ═══ */}
      {wizard.step === 1 && (
        <FurryStep
          title="Escolha a Classe"
          subtitle="Defina a grande linhagem biológica, mítica ou pré-histórica."
          icon="🧬"
          randomize={randomizeClass}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {availableClasses.map(cls => {
              const famCount = getFamiliesForClass(cls.id).reduce((acc, s) => acc + s.families.length, 0);
              return (
                <button
                  key={cls.id}
                  onClick={() => selectClass(cls.id)}
                  className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border transition-all ${
                    wizard.classId === cls.id
                      ? 'bg-forge-orange/10 border-forge-orange text-forge-orange shadow-[0_0_15px_rgba(255,138,92,0.3)]'
                      : 'bg-studio-850 border-studio-border text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'
                  }`}
                >
                  <span className="text-2xl">{cls.icon}</span>
                  <span className="text-sm font-semibold text-neutral-200">{cls.name}</span>
                  {cls.scientificName && (
                    <span className="text-[10px] italic text-neutral-500">{cls.scientificName}</span>
                  )}
                  <span className="text-[10px] text-neutral-500">{famCount} famílias</span>
                </button>
              );
            })}
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 2: ORDEM & FAMÍLIA ═══ */}
      {wizard.step === 2 && currentClass && (
        <FurryStep
          title="Escolha a Família"
          subtitle={`Ordens, subordens e famílias em ${currentClass.name}`}
          icon="🌿"
          randomize={randomizeFamily}
          disabled={!currentClass}
        >
          {totalAvailableFamilies >= 6 && (
            <TaxonSearchBar
              value={taxonSearch}
              onChange={setTaxonSearch}
              placeholder={`Filtrar ${totalAvailableFamilies} famílias ou ordens...`}
            />
          )}
          <div className="space-y-5">
            {filteredFamilySections.length > 0 ? (
              filteredFamilySections.map((sec, idx) => (
                <div key={sec.sectionLabel || `direct-${idx}`} className="space-y-2.5">
                  {sec.sectionNode && (
                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-300 border-b border-studio-border/60 pb-1.5">
                      <span>{sec.sectionNode.icon}</span>
                      <span>{sec.sectionNode.name}</span>
                      <span className="px-1.5 py-0.5 rounded bg-studio-800 text-[10px] text-neutral-400 font-semibold">
                        {RANK_LABELS[sec.sectionNode.rank]}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {sec.families.map(fam => {
                      const grpCount = getTaxonChildren(fam.id).filter(g => nodeMatchesBiome(g.id, wizard.biomeFilter)).length;
                      return (
                        <button
                          key={fam.id}
                          onClick={() => selectFamily(fam.id)}
                          className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border transition-all ${
                            wizard.familyId === fam.id
                              ? 'bg-forge-orange/10 border-forge-orange text-forge-orange shadow-[0_0_15px_rgba(255,138,92,0.3)]'
                              : 'bg-studio-850 border-studio-border text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'
                          }`}
                        >
                          <span className="text-2xl">{fam.icon}</span>
                          <span className="text-sm font-semibold text-neutral-200 text-center">{fam.name}</span>
                          {fam.scientificName && (
                            <span className="text-[10px] italic text-neutral-500">{fam.scientificName}</span>
                          )}
                          <span className="text-[10px] text-neutral-500">{grpCount} grupos</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-studio-850 border border-studio-border rounded-xl p-6 text-center text-xs text-neutral-500">
                Nenhuma família encontrada para &quot;{taxonSearch}&quot;.
              </div>
            )}
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 3: GRUPO ═══ */}
      {wizard.step === 3 && currentFamily && (
        <FurryStep
          title="Escolha o Grupo"
          subtitle={`Grupos dentro de ${currentFamily.name}`}
          icon="👥"
          randomize={randomizeGroup}
          disabled={!currentFamily}
        >
          {availableGroups.length >= 6 && (
            <TaxonSearchBar
              value={taxonSearch}
              onChange={setTaxonSearch}
              placeholder={`Filtrar ${availableGroups.length} grupos...`}
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredGroups.length > 0 ? (
              filteredGroups.map(grp => {
                const spCount = getTaxonChildren(grp.id).filter(s => nodeMatchesBiome(s.id, wizard.biomeFilter)).length;
                const rarity = resolveEffectiveRarity(grp.id);
                const rInfo = RARITY_LABELS[rarity];
                return (
                  <button
                    key={grp.id}
                    onClick={() => selectGroup(grp.id)}
                    className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border transition-all ${
                      wizard.groupId === grp.id
                        ? 'bg-forge-orange/10 border-forge-orange text-forge-orange shadow-[0_0_15px_rgba(255,138,92,0.3)]'
                        : 'bg-studio-850 border-studio-border text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'
                    }`}
                  >
                    <span className="text-2xl">{grp.icon}</span>
                    <span className="text-sm font-semibold text-neutral-200">{grp.name}</span>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-neutral-500">{spCount} espécies</span>
                      <span style={{ color: rInfo.color }} className="font-semibold">
                        • {rInfo.label}
                      </span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="col-span-full bg-studio-850 border border-studio-border rounded-xl p-6 text-center text-xs text-neutral-500">
                Nenhum grupo encontrado para &quot;{taxonSearch}&quot;.
              </div>
            )}
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 4: ESPÉCIE ═══ */}
      {wizard.step === 4 && currentGroup && (
        <FurryStep
          title="Escolha a Espécie"
          subtitle={`Espécies dentro de ${currentGroup.name}`}
          icon="🦊"
          randomize={randomizeSpecies}
          disabled={!currentGroup}
        >
          {availableSpecies.length >= 6 && (
            <TaxonSearchBar
              value={taxonSearch}
              onChange={setTaxonSearch}
              placeholder={`Filtrar ${availableSpecies.length} espécies...`}
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredSpecies.length > 0 ? (
              filteredSpecies.map(sp => {
                const varCount = getTaxonChildren(sp.id).filter(v => nodeMatchesBiome(v.id, wizard.biomeFilter)).length;
                const rarity = resolveEffectiveRarity(sp.id);
                const rInfo = RARITY_LABELS[rarity];
                const inherited = resolveInheritedTraits(sp.id);
                return (
                  <button
                    key={sp.id}
                    onClick={() => selectSpecies(sp.id)}
                    className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border transition-all ${
                      wizard.speciesId === sp.id
                        ? 'bg-forge-orange/10 border-forge-orange text-forge-orange shadow-[0_0_15px_rgba(255,138,92,0.3)]'
                        : 'bg-studio-850 border-studio-border text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'
                    }`}
                  >
                    {sp.image ? (
                      <img
                        src={`/${sp.image}`}
                        alt={sp.name}
                        loading="lazy"
                        className="w-20 h-20 rounded-xl object-cover border border-white/10"
                      />
                    ) : (
                      <span className="text-2xl">{sp.icon}</span>
                    )}
                    <span className="text-sm font-semibold text-neutral-200 text-center">{sp.name}</span>
                    {sp.scientificName && (
                      <span className="text-[10px] italic text-neutral-500 text-center">{sp.scientificName}</span>
                    )}
                    <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px]">
                      <span style={{ color: rInfo.color }} className="font-semibold">
                        {rInfo.label}
                      </span>
                      {varCount > 0 && <span className="text-neutral-500">• {varCount} var.</span>}
                    </div>
                    {inherited.habitats && inherited.habitats.length > 0 && (
                      <span className="text-[10px] text-neutral-500">
                        {inherited.habitats.slice(0, 2).join(' · ')}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="col-span-full bg-studio-850 border border-studio-border rounded-xl p-6 text-center text-xs text-neutral-500">
                Nenhuma espécie encontrada para &quot;{taxonSearch}&quot;.
              </div>
            )}
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 5: VARIANTE (opcional) ═══ */}
      {wizard.step === 5 && currentSpecies && (
        <FurryStep
          title="Escolha a Variante (opcional)"
          subtitle={`Subespécies, raças ou morfos de cor de ${currentSpecies.name}`}
          icon="🔬"
          randomize={randomizeVariant}
          disabled={!currentSpecies}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Pular esta etapa para usar a forma padrão da espécie
            </span>
            {availableVariants.length > 0 && (
              <span className="text-[10px] text-neutral-500">
                {availableVariants.length} {availableVariants.length === 1 ? 'variante' : 'variantes'}
              </span>
            )}
          </div>
          {availableVariants.length >= 6 && (
            <TaxonSearchBar
              value={taxonSearch}
              onChange={setTaxonSearch}
              placeholder={`Filtrar ${availableVariants.length} variantes / raças...`}
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredVariants.length > 0 ? (
              filteredVariants.map(variant => (
                <button
                  key={variant.id}
                  onClick={() => selectVariant(variant.id)}
                  className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border transition-all ${
                    wizard.variantId === variant.id
                      ? 'bg-forge-orange/10 border-forge-orange text-forge-orange shadow-[0_0_15px_rgba(255,138,92,0.3)]'
                      : 'bg-studio-850 border-studio-border text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'
                  }`}
                >
                  {(() => {
                    const variantImage = variant.image ?? currentSpecies?.image;
                    return variantImage ? (
                      <img
                        src={`/${variantImage}`}
                        alt={variant.name}
                        loading="lazy"
                        className="w-20 h-20 rounded-xl object-cover border border-white/10"
                      />
                    ) : (
                      <span className="text-2xl">{variant.icon}</span>
                    );
                  })()}
                  <span className="text-sm font-semibold text-neutral-200 text-center">{variant.name}</span>
                  {variant.scientificName && (
                    <span className="text-[10px] italic text-neutral-500 text-center">{variant.scientificName}</span>
                  )}
                  {variant.variantType && (
                    <span className="px-2 py-0.5 rounded-full bg-studio-900 border border-studio-border text-[10px] text-forge-teal font-semibold">
                      {VARIANT_TYPE_LABELS[variant.variantType]}
                    </span>
                  )}
                </button>
              ))
            ) : (
              <div className="col-span-full bg-studio-850 border border-studio-border rounded-xl p-6 text-center">
                <span className="text-neutral-500 text-xs italic">
                  {availableVariants.length > 0
                    ? `Nenhuma variante encontrada para "${taxonSearch}".`
                    : 'Esta espécie não possui variantes cadastradas.'}
                </span>
              </div>
            )}
            <button
              onClick={() => selectVariant(null)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-studio-border text-neutral-400 hover:text-neutral-200 hover:bg-studio-800 transition-colors"
            >
              <X className="w-4 h-4" /> Usar forma padrão / Pular
            </button>
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 6: CARACTERÍSTICAS FÍSICAS ═══ */}
      {wizard.step === 6 && (
        <FurryStep
          title="Características Físicas"
          subtitle="Traços sugeridos automaticamente pela taxonomia (editáveis livremente)."
          icon="🐾"
          randomize={randomizeTraits}
        >
          {primaryLeafId && (
            <div className="mb-4 p-3 rounded-xl bg-forge-teal/10 border border-forge-teal/30 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-neutral-200">
                <Sparkles className="w-4 h-4 text-forge-teal shrink-0" />
                <span>
                  Herança ativa de{' '}
                  <strong className="text-forge-teal">
                    {wizard.hybridMode && secondaryLeafId
                      ? `${lineageLabel(wizard)} + ${lineageLabel(wizard.secondaryLineage)}`
                      : lineageLabel(wizard)}
                  </strong>
                  {' '}({wizard.inheritedTraitKeys.length} traços pré-preenchidos)
                </span>
              </div>
              <button
                onClick={handleReapplyInheritance}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-studio-900 border border-forge-teal/40 text-forge-teal hover:bg-forge-teal/20"
              >
                <RotateCcw className="w-3 h-3" />
                Reaplicar Herança
              </button>
            </div>
          )}

          <div className="space-y-5">
            {traitCategories.map(cat => {
              const selectedOptionId = wizard.traits[cat.id];
              const selectedOption = selectedOptionId ? findTraitOption(cat.id, selectedOptionId) : undefined;
              const isInherited = wizard.inheritedTraitKeys.includes(cat.id);

              if (cat.id === 'morphology') {
                return (
                  <div key={cat.id} className="border border-studio-border rounded-2xl p-4 bg-studio-850/60">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{cat.icon}</span>
                          <span className="text-sm font-bold text-neutral-100">{cat.name} (Tipos Corporais)</span>
                          <span className="text-[10px] text-forge-teal bg-forge-teal/10 border border-forge-teal/30 px-2 py-0.5 rounded-full font-semibold">
                            9 biotipos · 56 referências
                          </span>
                          {isInherited && (
                            <span className="text-[10px] text-forge-gold bg-forge-gold/10 border border-forge-gold/30 px-2 py-0.5 rounded-full font-semibold">
                              ✨ Herdado
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          Escolha o porte físico do personagem ou clique em um card para comparar atletas F/M.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center bg-studio-900 border border-studio-border rounded-lg p-0.5 text-[11px] font-semibold">
                          {(['all', 'F', 'M'] as const).map(mode => (
                            <button
                              key={mode}
                              onClick={() => {
                                setMorphologySexFilter(mode);
                                setMorphologyIdxByOption({});
                              }}
                              className={`px-2.5 py-1 rounded-md transition-colors ${
                                morphologySexFilter === mode
                                  ? 'bg-forge-orange/20 text-forge-orange'
                                  : 'text-neutral-400 hover:text-neutral-200'
                              }`}
                            >
                              {mode === 'all' ? 'Todos' : mode === 'F' ? 'Feminino (F)' : 'Masculino (M)'}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => {
                            const pick = cat.options[Math.floor(Math.random() * cat.options.length)];
                            selectTrait(cat.id, pick.id);
                          }}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-studio-900 border border-forge-orange/30 text-forge-orange hover:bg-forge-orange/10 transition-colors"
                          title="Sortear apenas morfologia"
                        >
                          <Dices className="w-3.5 h-3.5" />
                          Sortear
                        </button>

                        {selectedOption && (
                          <button
                            onClick={() => selectTrait(cat.id, null)}
                            className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                            title="Limpar seleção"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {cat.options.map(opt => {
                        const isSelected = selectedOptionId === opt.id;
                        const allAthletes = opt.athletes || [];
                        const filteredAthletes =
                          morphologySexFilter === 'all'
                            ? allAthletes
                            : allAthletes.filter(a => a.sex === morphologySexFilter);
                        const pool = filteredAthletes.length > 0 ? filteredAthletes : allAthletes;
                        const curIdx = (morphologyIdxByOption[opt.id] || 0) % Math.max(1, pool.length);
                        const activeAthlete = pool[curIdx];

                        return (
                          <div
                            key={opt.id}
                            onClick={() => selectTrait(cat.id, opt.id)}
                            className={`group cursor-pointer rounded-xl border p-3 flex flex-col gap-2.5 transition-all ${
                              isSelected
                                ? 'bg-forge-teal/10 border-forge-teal ring-1 ring-forge-teal/40 shadow-[0_0_20px_rgba(63,242,200,0.12)]'
                                : 'bg-studio-900/80 border-studio-border hover:border-neutral-500'
                            }`}
                          >
                            {activeAthlete && (
                              <div className="relative h-56 rounded-lg overflow-hidden bg-black border border-white/5 flex items-center justify-center">
                                <img
                                  src={`/${activeAthlete.image}`}
                                  alt={`${opt.text} — ${activeAthlete.name}`}
                                  loading="lazy"
                                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                                />

                                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/75 border border-white/10 text-neutral-200">
                                  {activeAthlete.sex} · {activeAthlete.name}
                                </span>

                                {opt.isNew && (
                                  <span className="absolute top-2 right-2 flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-forge-gold/20 text-forge-gold border border-forge-gold/40">
                                    <Sparkles className="w-2.5 h-2.5" />
                                    Nova
                                  </span>
                                )}

                                {pool.length > 1 && (
                                  <div className="absolute bottom-2 inset-x-2 flex items-center justify-between pointer-events-none">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setMorphologyIdxByOption(prev => ({
                                          ...prev,
                                          [opt.id]: (curIdx - 1 + pool.length) % pool.length,
                                        }));
                                      }}
                                      className="pointer-events-auto p-1 rounded-full bg-black/80 border border-white/15 text-neutral-200 hover:bg-studio-800"
                                      title="Atleta anterior"
                                    >
                                      <ChevronLeft className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="px-2 py-0.5 rounded-full bg-black/75 text-[10px] text-neutral-300 border border-white/10">
                                      {curIdx + 1}/{pool.length}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setMorphologyIdxByOption(prev => ({
                                          ...prev,
                                          [opt.id]: (curIdx + 1) % pool.length,
                                        }));
                                      }}
                                      className="pointer-events-auto p-1 rounded-full bg-black/80 border border-white/15 text-neutral-200 hover:bg-studio-800"
                                      title="Próximo atleta"
                                    >
                                      <ChevronRight className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-3 h-3 rounded-full shrink-0 border border-white/20"
                                  style={{ backgroundColor: opt.color }}
                                />
                                <span className={`text-sm font-bold ${isSelected ? 'text-forge-teal' : 'text-neutral-100'}`}>
                                  {opt.isNew ? `★ ${opt.text}` : opt.text}
                                </span>
                              </div>
                              {isSelected && <Check className="w-4 h-4 text-forge-teal shrink-0" />}
                            </div>

                            {opt.description && (
                              <p className="text-[11px] text-neutral-400 leading-relaxed flex-1">
                                {opt.description}
                              </p>
                            )}

                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-studio-border/50 text-[10px] text-neutral-400">
                              <span className="truncate">
                                {activeAthlete ? `${activeAthlete.sport} · ${activeAthlete.stats}` : ''}
                              </span>
                              {allAthletes.length > 0 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setInspectMorphology(opt);
                                  }}
                                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-studio-800 hover:bg-studio-700 text-neutral-200 font-semibold shrink-0 transition-colors"
                                >
                                  <Eye className="w-3 h-3 text-forge-orange" />
                                  Ver ({allAthletes.length})
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <div key={cat.id} className="border border-studio-border rounded-xl p-3 bg-studio-850/50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-sm font-semibold text-neutral-200">{cat.name}</span>
                      {cat.optional && (
                        <span className="text-[10px] text-neutral-500 bg-studio-800 px-2 py-0.5 rounded">opcional</span>
                      )}
                      {isInherited && (
                        <span className="text-[10px] text-forge-teal bg-forge-teal/10 border border-forge-teal/30 px-2 py-0.5 rounded font-semibold">
                          ✨ Herdado
                        </span>
                      )}
                    </div>
                    {selectedOption && (
                      <button
                        onClick={() => selectTrait(cat.id, null)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                        title="Limpar seleção"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {cat.options.map(opt => {
                      const isSelected = selectedOptionId === opt.id;
                      const isRecommended = ((effectiveInherited as Record<string, string[] | undefined>)[cat.id] || []).includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => selectTrait(cat.id, opt.id)}
                          className={`flex items-center justify-between gap-2 p-2 rounded-lg border transition-all ${
                            isSelected
                              ? 'bg-forge-teal/10 border-forge-teal text-forge-teal'
                              : isRecommended
                                ? 'bg-studio-800 border-forge-teal/30 text-neutral-200 hover:border-forge-teal'
                                : 'bg-studio-800 border-studio-border/50 text-neutral-400 hover:text-neutral-200 hover:border-neutral-500'
                          }`}
                        >
                          <span className="text-sm text-left">{opt.text}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isRecommended && !isSelected && (
                              <span className="text-[9px] text-forge-teal/80 font-semibold">sugerido</span>
                            )}
                            <span
                              className={`w-3 h-3 rounded-full border ${isSelected ? 'border-white' : 'border-transparent'}`}
                              style={{ backgroundColor: opt.color }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </FurryStep>
      )}

      {/* ═══ ETAPA 7: ESTILO & COR ═══ */}
      {wizard.step === 7 && (
        <FurryStep
          title="Estilo & Cor"
          subtitle="Defina o visual final e a paleta de cores (com sugestões herdadas da espécie)."
          icon="🎨"
          randomize={randomizeStylePalette}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider">Estilo Visual</h3>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_FURRY_STYLES.map(style => {
                  const suggested = effectiveInherited.styles?.includes(style.id);
                  return (
                    <button
                      key={style.id}
                      onClick={() => selectStyle(style.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                        wizard.styleId === style.id
                          ? 'bg-forge-orange/10 border-forge-orange text-forge-orange'
                          : suggested
                            ? 'bg-studio-850 border-forge-teal/40 text-neutral-200 hover:border-forge-teal'
                            : 'bg-studio-850 border-studio-border text-neutral-400 hover:text-neutral-200 hover:border-neutral-500'
                      }`}
                    >
                      {style.name} {suggested && '✨'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider">Paleta de Cor</h3>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_FURRY_PALETTES.map(palette => {
                  const suggested = effectiveInherited.colors?.includes(palette.id);
                  return (
                    <button
                      key={palette.id}
                      onClick={() => selectPalette(palette.id)}
                      className={`w-10 h-10 rounded-lg border transition-all relative ${
                        wizard.paletteId === palette.id
                          ? 'ring-2 ring-forge-orange ring-offset-2 ring-offset-studio-900'
                          : suggested
                            ? 'ring-1 ring-forge-teal/60 border-forge-teal'
                            : 'border-studio-border hover:border-neutral-500'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${palette.colors.join(', ')})`,
                      }}
                      title={`${palette.name}${suggested ? ' (Sugerida pela espécie)' : ''}`}
                    >
                      {suggested && (
                        <span className="absolute -top-1.5 -right-1.5 text-[10px]">✨</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {currentPalette && (
                <div className="flex items-center gap-2 text-xs">
                  {currentPalette.colors.map(c => (
                    <span
                      key={c}
                      className="w-3.5 h-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <span className="ml-1 text-neutral-300 font-medium">{currentPalette.name}</span>
                </div>
              )}
            </div>
          </div>
        </FurryStep>
      )}

      {/* ═══ NAVEGAÇÃO E AÇÕES ═══ */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-studio-border/50">
        <div className="flex items-center gap-3">
          <button
            onClick={prevStep}
            disabled={wizard.step === 1}
            className="flex items-center px-4 py-2 rounded-lg bg-studio-800 border border-studio-border text-neutral-400 text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Anterior
          </button>
          <button
            onClick={nextStep}
            disabled={wizard.step === STEP_COUNT || !canGoNext}
            className="flex items-center px-4 py-2 rounded-lg bg-forge-orange text-white text-xs font-bold shadow-[0_0_15px_rgba(255,138,92,0.3)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-forge-orange/90 transition-colors"
          >
            Próximo <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {randomizing ? (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-studio-800 text-neutral-500 text-xs font-bold">
              <Dices className="w-4 h-4 text-forge-orange animate-spin" /> Sorteando...
            </div>
          ) : (
            <>
              <button
                onClick={randomizeAll}
                className="flex items-center px-4 py-2 rounded-lg bg-studio-850 border border-studio-border text-neutral-300 text-xs font-bold hover:bg-studio-800 transition-colors"
                title="Sorteio ponderado por raridade e bioma"
              >
                <Dices className="w-3.5 h-3.5 mr-1.5 text-forge-gold" /> Sortear Tudo
              </button>
              <button
                onClick={resetWizard}
                className="flex items-center px-4 py-2 rounded-lg bg-studio-800 border border-studio-border text-neutral-400 text-xs font-bold hover:bg-studio-700 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Reiniciar
              </button>
              <button
                onClick={handleFinalize}
                disabled={!isComplete}
                className="flex items-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-forge-orange via-forge-pink to-forge-violet text-white text-xs font-bold shadow-[0_0_20px_rgba(255,138,92,0.4)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Check className="w-3.5 h-3.5 mr-1.5" /> Finalizar Fursona
              </button>
            </>
          )}
        </div>
      </div>

      {/* ═══ RESUMO RÁPIDO (quando completo) ═══ */}
      {isComplete && summaryEntries.length > 0 && (
        <div className="mt-2 bg-studio-900/40 border border-studio-border/50 rounded-2xl p-4">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-3">Resumo da Fursona</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {summaryEntries.map((entry, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2 rounded-lg bg-studio-850/50 border border-studio-border/30"
              >
                {entry.image ? (
                  <img
                    src={`/${entry.image}`}
                    alt={entry.value}
                    loading="lazy"
                    className="w-8 h-8 rounded-lg object-cover shrink-0 border border-white/10"
                  />
                ) : (
                  <span className="text-xs">{entry.icon}</span>
                )}
                <span className="text-[11px] font-medium text-neutral-200 truncate">
                  <span className="text-neutral-500">{entry.label}:</span> {entry.value}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal de Referências da Morfologia */}
      {inspectMorphology && (
        <div
          onClick={() => setInspectMorphology(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-studio-900 border border-studio-border rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-studio-border flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: inspectMorphology.color }}
                  />
                  <h3 className="font-display font-bold text-lg text-neutral-100">
                    {inspectMorphology.isNew ? `★ ${inspectMorphology.text}` : inspectMorphology.text}
                  </h3>
                  <span className="text-xs text-neutral-400">
                    ({inspectMorphology.athletes?.length || 0} referências)
                  </span>
                </div>
                {inspectMorphology.description && (
                  <p className="text-xs text-neutral-400 mt-1">{inspectMorphology.description}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    selectTrait('morphology', inspectMorphology.id);
                    setInspectMorphology(null);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-forge-teal/20 text-forge-teal border border-forge-teal/40 hover:bg-forge-teal/30"
                >
                  <Check className="w-3.5 h-3.5" />
                  Selecionar este tipo
                </button>
                <button
                  onClick={() => setInspectMorphology(null)}
                  className="p-2 rounded-lg bg-studio-800 text-neutral-300 hover:text-white"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {(inspectMorphology.athletes || []).map((ath) => (
                <div
                  key={`${ath.name}-${ath.image}`}
                  className="bg-studio-950 border border-studio-border rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="h-56 bg-black flex items-center justify-center p-1">
                    <img
                      src={`/${ath.image}`}
                      alt={ath.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="p-2.5 flex flex-col gap-0.5 text-[11px]">
                    <div className="font-bold text-neutral-100 truncate">
                      {ath.name} <span className="text-forge-orange">({ath.sex})</span>
                    </div>
                    <div className="text-neutral-400 truncate">{ath.sport}</div>
                    <div className="text-neutral-500 font-medium">{ath.stats}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Barra de busca rápida para listas longas de taxonomia */
function TaxonSearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative mb-4">
      <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-8 py-2 rounded-xl bg-studio-850 border border-studio-border text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-forge-orange/60"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpar busca"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-200"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

/** Componente wrapper para cada etapa do wizard */
function FurryStep({
  children,
  title,
  subtitle,
  icon,
  randomize,
  disabled,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  icon: string;
  randomize?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="bg-studio-900/60 border border-studio-border rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-display font-bold text-base text-neutral-100">{title}</h3>
            <p className="text-[11px] text-neutral-500">{subtitle}</p>
          </div>
        </div>
        {randomize && (
          <button
            onClick={randomize}
            disabled={disabled}
            className={`p-2 rounded-lg text-xs font-bold border transition-all ${
              disabled
                ? 'bg-studio-800 border-studio-border text-neutral-500 cursor-not-allowed'
                : 'bg-studio-850 border-forge-orange/30 text-forge-orange hover:bg-forge-orange/10 hover:border-forge-orange'
            }`}
            title="Sortear esta etapa"
          >
            <Dices className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
