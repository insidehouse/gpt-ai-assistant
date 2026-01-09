import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type {
  Card,
  UserStats,
  Achievement,
  DailyMission,
  Rarity,
  CardCategory,
} from '../types/card';
import {
  CardStorage,
  UserStatsStorage,
  AchievementStorage,
  DailyMissionStorage,
  checkDailyReset,
} from '../utils/storage';
import {
  INITIAL_MEMORY_STRENGTH,
  DAILY_CREDITS,
  GACHA_COST,
  FUSION_COST,
  FUSION_CARD_COUNT,
  DAILY_MISSIONS,
  ACHIEVEMENTS,
  REVIEW_MEMORY_GAIN,
} from '../constants/game';
import { getRandomRarity, RARITY_UPGRADE } from '../constants/rarity';

interface CardStore {
  // 狀態
  cards: Card[];
  userStats: UserStats;
  achievements: Achievement[];
  dailyMissions: DailyMission[];
  isLoading: boolean;

  // 初始化
  initialize: () => void;

  // 卡片操作
  addCard: (card: Omit<Card, 'id' | 'createdAt' | 'reviewCount' | 'lastReviewed' | 'isFavorite' | 'memoryStrength'>) => Card;
  removeCard: (id: string) => void;
  toggleFavorite: (id: string) => void;
  reviewCard: (id: string) => void;

  // Gacha 系統
  drawCard: (userContent: string, forceRarity?: Rarity) => Card | null;

  // 合成系統
  fuseCards: (cardIds: [string, string, string]) => Card | null;

  // 使用者統計
  updateUserStats: (updates: Partial<UserStats>) => void;
  addCredits: (amount: number) => void;
  checkDailyLogin: () => void;

  // 任務系統
  updateMissionProgress: (missionId: string, progress: number) => void;
  completeMission: (missionId: string) => void;

  // 成就系統
  checkAchievements: () => void;
  unlockAchievement: (id: string) => void;

  // 記憶衰減
  updateMemoryStrength: () => void;

  // 工具方法
  getCardsByRarity: (rarity: Rarity) => Card[];
  getCardsByCategory: (category: CardCategory) => Card[];
  getWeakMemoryCards: (threshold: number) => Card[];
}

export const useCardStore = create<CardStore>((set, get) => ({
  // 初始狀態
  cards: [],
  userStats: UserStatsStorage.get(),
  achievements: [],
  dailyMissions: [],
  isLoading: false,

  // 初始化
  initialize: () => {
    set({ isLoading: true });

    // 載入卡片
    const cards = CardStorage.getAll();

    // 載入使用者統計
    const userStats = UserStatsStorage.get();

    // 載入成就（初始化）
    let achievements = AchievementStorage.getAll();
    if (achievements.length === 0) {
      achievements = ACHIEVEMENTS.map((a) => ({ ...a, unlockedAt: null }));
      AchievementStorage.setAll(achievements);
    }

    // 載入每日任務（檢查是否需要重置）
    let dailyMissions = DailyMissionStorage.getAll();
    if (checkDailyReset() || dailyMissions.length === 0) {
      dailyMissions = DAILY_MISSIONS.map((m) => ({
        ...m,
        progress: 0,
        completed: false,
      }));
      DailyMissionStorage.setAll(dailyMissions);
    }

    set({
      cards,
      userStats,
      achievements,
      dailyMissions,
      isLoading: false,
    });

    // 檢查每日登入
    get().checkDailyLogin();
  },

  // 新增卡片
  addCard: (cardData) => {
    const newCard: Card = {
      ...cardData,
      id: uuidv4(),
      createdAt: new Date(),
      reviewCount: 0,
      lastReviewed: null,
      isFavorite: false,
      memoryStrength: INITIAL_MEMORY_STRENGTH,
    };

    CardStorage.add(newCard);

    set((state) => ({
      cards: [...state.cards, newCard],
      userStats: {
        ...state.userStats,
        totalCards: state.userStats.totalCards + 1,
      },
    }));

    // 更新統計
    UserStatsStorage.update({
      totalCards: get().userStats.totalCards,
    });

    // 檢查成就
    get().checkAchievements();

    return newCard;
  },

  // 刪除卡片
  removeCard: (id) => {
    CardStorage.remove(id);
    set((state) => ({
      cards: state.cards.filter((card) => card.id !== id),
    }));
  },

  // 切換收藏
  toggleFavorite: (id) => {
    CardStorage.update(id, {
      isFavorite: !get().cards.find((c) => c.id === id)?.isFavorite,
    });

    set((state) => ({
      cards: state.cards.map((card) =>
        card.id === id ? { ...card, isFavorite: !card.isFavorite } : card
      ),
    }));
  },

  // 複習卡片
  reviewCard: (id) => {
    const card = get().cards.find((c) => c.id === id);
    if (!card) return;

    const newMemoryStrength = Math.min(100, card.memoryStrength + REVIEW_MEMORY_GAIN);
    const newReviewCount = card.reviewCount + 1;

    CardStorage.update(id, {
      reviewCount: newReviewCount,
      lastReviewed: new Date(),
      memoryStrength: newMemoryStrength,
    });

    set((state) => ({
      cards: state.cards.map((c) =>
        c.id === id
          ? {
              ...c,
              reviewCount: newReviewCount,
              lastReviewed: new Date(),
              memoryStrength: newMemoryStrength,
            }
          : c
      ),
      userStats: {
        ...state.userStats,
        totalReviews: state.userStats.totalReviews + 1,
      },
    }));

    UserStatsStorage.update({
      totalReviews: get().userStats.totalReviews,
    });

    // 更新任務進度
    get().updateMissionProgress('review-5', get().userStats.totalReviews);
    get().checkAchievements();
  },

  // 抽卡（暫時使用 mock 資料，後續整合 AI）
  drawCard: (userContent, forceRarity) => {
    const { userStats } = get();

    // 檢查點數
    if (userStats.credits < GACHA_COST) {
      console.warn('點數不足');
      return null;
    }

    // 扣除點數
    UserStatsStorage.removeCredits(GACHA_COST);
    set((state) => ({
      userStats: {
        ...state.userStats,
        credits: state.userStats.credits - GACHA_COST,
      },
    }));

    // 決定稀有度
    const rarity = forceRarity || getRandomRarity();

    // Mock 卡片資料（後續會替換為 AI 生成）
    const mockCard = get().addCard({
      title: `${userContent.slice(0, 20)}...`,
      content: `這是關於「${userContent}」的知識卡片。`,
      rarity,
      category: 'other',
      tags: ['學習', '知識'],
      connections: [],
    });

    // 更新任務進度
    const currentGachaProgress = get().dailyMissions.find((m) => m.id === 'gacha-3')?.progress || 0;
    get().updateMissionProgress('gacha-3', currentGachaProgress + 1);

    return mockCard;
  },

  // 合成卡片
  fuseCards: (cardIds) => {
    const { cards, userStats } = get();

    // 檢查點數
    if (userStats.credits < FUSION_COST) {
      console.warn('點數不足');
      return null;
    }

    // 檢查卡片是否存在
    const cardsToFuse = cardIds.map((id) => cards.find((c) => c.id === id)).filter(Boolean) as Card[];

    if (cardsToFuse.length !== FUSION_CARD_COUNT) {
      console.warn('卡片數量不足');
      return null;
    }

    // 檢查稀有度是否相同
    const firstRarity = cardsToFuse[0].rarity;
    if (!cardsToFuse.every((c) => c.rarity === firstRarity)) {
      console.warn('卡片稀有度必須相同');
      return null;
    }

    // 檢查是否可以升級
    const newRarity = RARITY_UPGRADE[firstRarity];
    if (!newRarity) {
      console.warn('此稀有度無法升級');
      return null;
    }

    // 扣除點數
    UserStatsStorage.removeCredits(FUSION_COST);

    // 刪除舊卡片
    CardStorage.removeMany(cardIds);

    // 創建新卡片（暫時使用 mock，後續整合 AI）
    const newCard = get().addCard({
      title: `合成：${cardsToFuse[0].title}`,
      content: `這是由三張 ${firstRarity} 卡片合成的 ${newRarity} 卡片。`,
      rarity: newRarity,
      category: cardsToFuse[0].category,
      tags: [...new Set(cardsToFuse.flatMap((c) => c.tags))],
      connections: [...new Set(cardsToFuse.flatMap((c) => c.connections))],
    });

    set((state) => ({
      cards: state.cards.filter((c) => !cardIds.includes(c.id)),
      userStats: {
        ...state.userStats,
        credits: state.userStats.credits - FUSION_COST,
      },
    }));

    // 更新任務進度
    const currentFusionProgress = get().dailyMissions.find((m) => m.id === 'fusion-1')?.progress || 0;
    get().updateMissionProgress('fusion-1', currentFusionProgress + 1);

    return newCard;
  },

  // 更新使用者統計
  updateUserStats: (updates) => {
    UserStatsStorage.update(updates);
    set((state) => ({
      userStats: { ...state.userStats, ...updates },
    }));
  },

  // 增加點數
  addCredits: (amount) => {
    UserStatsStorage.addCredits(amount);
    set((state) => ({
      userStats: {
        ...state.userStats,
        credits: state.userStats.credits + amount,
      },
    }));
  },

  // 檢查每日登入
  checkDailyLogin: () => {
    const { userStats } = get();
    const today = new Date().toDateString();
    const lastLogin = userStats.lastLoginDate?.toDateString();

    if (lastLogin !== today) {
      // 計算連續登入天數
      let newStreak = 1;
      if (lastLogin) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastLogin === yesterday.toDateString()) {
          newStreak = userStats.streak + 1;
        }
      }

      // 發放每日獎勵
      get().addCredits(DAILY_CREDITS);

      // 更新統計
      get().updateUserStats({
        lastLoginDate: new Date(),
        streak: newStreak,
      });

      get().checkAchievements();
    }
  },

  // 更新任務進度
  updateMissionProgress: (missionId, progress) => {
    DailyMissionStorage.updateProgress(missionId, progress);

    set((state) => ({
      dailyMissions: state.dailyMissions.map((m) =>
        m.id === missionId
          ? {
              ...m,
              progress: Math.min(progress, m.target),
              completed: progress >= m.target,
            }
          : m
      ),
    }));
  },

  // 完成任務
  completeMission: (missionId) => {
    const mission = get().dailyMissions.find((m) => m.id === missionId);
    if (mission && mission.completed) {
      get().addCredits(mission.reward);
      // 這裡可以添加動畫效果
    }
  },

  // 檢查成就
  checkAchievements: () => {
    const { cards, userStats, achievements } = get();

    achievements.forEach((achievement) => {
      if (achievement.unlockedAt) return; // 已解鎖

      const { requirement } = achievement;
      let shouldUnlock = false;

      switch (requirement.type) {
        case 'cards':
          shouldUnlock = cards.length >= requirement.target;
          break;
        case 'reviews':
          shouldUnlock = userStats.totalReviews >= requirement.target;
          break;
        case 'streak':
          shouldUnlock = userStats.streak >= requirement.target;
          break;
        case 'rarity':
          if (requirement.rarity) {
            const rarityCards = cards.filter((c) => c.rarity === requirement.rarity);
            shouldUnlock = rarityCards.length >= requirement.target;
          }
          break;
      }

      if (shouldUnlock) {
        get().unlockAchievement(achievement.id);
      }
    });
  },

  // 解鎖成就
  unlockAchievement: (id) => {
    AchievementStorage.unlock(id);

    set((state) => ({
      achievements: state.achievements.map((a) =>
        a.id === id ? { ...a, unlockedAt: new Date() } : a
      ),
    }));

    // 這裡可以添加解鎖動畫和音效
  },

  // 更新記憶強度（每日衰減）
  updateMemoryStrength: () => {
    // TODO: 實現記憶衰減邏輯
  },

  // 根據稀有度獲取卡片
  getCardsByRarity: (rarity) => {
    return get().cards.filter((card) => card.rarity === rarity);
  },

  // 根據分類獲取卡片
  getCardsByCategory: (category) => {
    return get().cards.filter((card) => card.category === category);
  },

  // 獲取記憶強度低的卡片
  getWeakMemoryCards: (threshold) => {
    return get().cards.filter((card) => card.memoryStrength < threshold);
  },
}));
