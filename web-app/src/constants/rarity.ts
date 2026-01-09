import type { Rarity, RarityConfig } from '../types/card';

/**
 * 稀有度配置表
 */
export const RARITY_CONFIG: Record<Rarity, RarityConfig> = {
  N: {
    rarity: 'N',
    probability: 0.5,
    color: 'var(--card-n)',
    glowClass: 'glow-n',
    label: 'Normal',
    description: '基礎定義、單一事實',
  },
  R: {
    rarity: 'R',
    probability: 0.3,
    color: 'var(--card-r)',
    glowClass: 'glow-r',
    label: 'Rare',
    description: '概念連結、應用場景',
  },
  SR: {
    rarity: 'SR',
    probability: 0.15,
    color: 'var(--card-sr)',
    glowClass: 'glow-sr',
    label: 'Super Rare',
    description: '深層洞察、跨領域連結',
  },
  SSR: {
    rarity: 'SSR',
    probability: 0.05,
    color: 'var(--card-ssr-start)',
    glowClass: 'glow-ssr',
    label: 'Ultra Rare',
    description: '原創框架、反直覺洞見',
  },
};

/**
 * 根據機率隨機抽取稀有度
 */
export const getRandomRarity = (): Rarity => {
  const random = Math.random();
  let cumulative = 0;

  const rarities: Rarity[] = ['SSR', 'SR', 'R', 'N'];

  for (const rarity of rarities) {
    cumulative += RARITY_CONFIG[rarity].probability;
    if (random <= cumulative) {
      return rarity;
    }
  }

  return 'N'; // 默認返回 N
};

/**
 * 稀有度升級映射（用於合成）
 */
export const RARITY_UPGRADE: Record<Rarity, Rarity | null> = {
  N: 'R',
  R: 'SR',
  SR: 'SSR',
  SSR: null, // SSR 無法再升級
};

/**
 * 稀有度數值（用於排序和比較）
 */
export const RARITY_VALUE: Record<Rarity, number> = {
  N: 1,
  R: 2,
  SR: 3,
  SSR: 4,
};
