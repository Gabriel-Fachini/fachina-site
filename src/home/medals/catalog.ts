// The five streak medals, in the same order as Achievement.Tier on iOS.
export const medals = [
  { id: 'faisca', pt: 'Faísca', en: 'Spark', days: 3, finish: ['Bronze', 'Bronze'] },
  { id: 'chama', pt: 'Chama', en: 'Flame', days: 7, finish: ['Prata', 'Silver'] },
  { id: 'labareda', pt: 'Labareda', en: 'Blaze', days: 14, finish: ['Ouro', 'Gold'] },
  { id: 'sol', pt: 'Sol', en: 'Sun', days: 30, finish: ['Diamante', 'Diamond'] },
  { id: 'fenix', pt: 'Fênix', en: 'Phoenix', days: 100, finish: ['Holográfico', 'Holographic'] },
].map((medal, tier) => ({ ...medal, tier, family: 2 }))

export type Medal = (typeof medals)[number]
