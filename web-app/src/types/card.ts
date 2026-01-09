/**
 * 卡片稀有度類型
 */
export type Rarity = 'N' | 'R' | 'SR' | 'SSR';

/**
 * 卡片分類類型
 */
export type CardCategory =
  | 'programming'
  | 'design'
  | 'business'
  | 'science'
  | 'philosophy'
  | 'psychology'
  | 'history'
  | 'art'
  | 'other';

/**
 * 知識卡片介面
 */
export interface Card {
  id: string;
  title: string;
  content: string;
  rarity: Rarity;
  category: CardCategory;
  tags: string[];
  connections: string[]; // 可連結的概念
  createdAt: Date;
  reviewCount: number;
  lastReviewed: Date | null;
  isFavorite: boolean;
  memoryStrength: number; // 記憶強度 (0-100)
}

/**
 * 收藏圖鑑統計
 */
export interface Collection {
  totalCards: number;
  byRarity: Record<Rarity, number>;
  byCategory: Record<CardCategory, Card[]>;
  completionRate: number; // 圖鑑完成度 (0-100)
}

/**
 * 稀有度配置
 */
export interface RarityConfig {
  rarity: Rarity;
  probability: number;
  color: string;
  glowClass: string;
  label: string;
  description: string;
}

/**
 * AI 生成卡片的請求參數
 */
export interface GenerateCardRequest {
  userContent: string;
  rarity?: Rarity; // 可選：指定稀有度
  category?: CardCategory; // 可選：指定分類
}

/**
 * AI 生成卡片的回應
 */
export interface GenerateCardResponse {
  title: string;
  content: string;
  tags: string[];
  connections: string[];
  rarity: Rarity;
  category: CardCategory;
}

/**
 * 卡片合成請求
 */
export interface FusionRequest {
  cardIds: [string, string, string]; // 必須是三張卡片
}

/**
 * 卡片合成回應
 */
export interface FusionResponse {
  newCard: Card;
  consumedCardIds: string[];
}

/**
 * 使用者狀態
 */
export interface UserStats {
  totalCards: number;
  totalReviews: number;
  streak: number; // 連續登入天數
  credits: number; // 抽卡點數
  lastLoginDate: Date | null;
}

/**
 * 每日任務
 */
export interface DailyMission {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number; // 獎勵點數
  completed: boolean;
}

/**
 * 成就
 */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date | null;
  requirement: {
    type: 'cards' | 'reviews' | 'fusion' | 'streak' | 'rarity';
    target: number;
    rarity?: Rarity;
  };
}
