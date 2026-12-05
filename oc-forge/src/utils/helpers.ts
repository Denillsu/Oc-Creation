/**
 * Helpers compartilhados do OC Forge (React).
 */

/**
 * Retorna true se a faixa etária for menor de idade (crianca ou adolescente).
 * Usar sempre esta função em vez de comparar diretamente com 'crianca',
 * para garantir que conteúdo de intimidade/anatomia seja bloqueado
 * também para adolescentes.
 */
export function isMinorAgeGroup(group: string | undefined | null): boolean {
  return group === 'crianca' || group === 'adolescente';
}

/**
 * Chaves de localStorage usadas para persistência do estado da sessão.
 */
export const LS_KEYS = {
  attributes: 'ocforge_react_attributes',
  ageGroup: 'ocforge_react_ageGroup',
  anatomy: 'ocforge_react_anatomy',
} as const;
