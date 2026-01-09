import type { Card, UserStats, Achievement, DailyMission } from '../types/card';
import { STORAGE_KEYS, INITIAL_CREDITS } from '../constants/game';

/**
 * 泛型 LocalStorage 工具函數
 */
class Storage {
  /**
   * 保存資料到 LocalStorage
   */
  static set<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.error(`Error saving to localStorage (${key}):`, error);
    }
  }

  /**
   * 從 LocalStorage 讀取資料
   */
  static get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      if (!item) {
        return defaultValue;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error reading from localStorage (${key}):`, error);
      return defaultValue;
    }
  }

  /**
   * 從 LocalStorage 刪除資料
   */
  static remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error);
    }
  }

  /**
   * 清空所有遊戲資料
   */
  static clear(): void {
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
}

/**
 * 卡片資料操作
 */
export const CardStorage = {
  /**
   * 獲取所有卡片
   */
  getAll(): Card[] {
    const cards = Storage.get<Card[]>(STORAGE_KEYS.CARDS, []);
    // 將日期字串轉換回 Date 物件
    return cards.map((card) => ({
      ...card,
      createdAt: new Date(card.createdAt),
      lastReviewed: card.lastReviewed ? new Date(card.lastReviewed) : null,
    }));
  },

  /**
   * 保存所有卡片
   */
  setAll(cards: Card[]): void {
    Storage.set(STORAGE_KEYS.CARDS, cards);
  },

  /**
   * 新增單張卡片
   */
  add(card: Card): void {
    const cards = this.getAll();
    cards.push(card);
    this.setAll(cards);
  },

  /**
   * 根據 ID 獲取卡片
   */
  getById(id: string): Card | undefined {
    const cards = this.getAll();
    return cards.find((card) => card.id === id);
  },

  /**
   * 更新卡片
   */
  update(id: string, updates: Partial<Card>): void {
    const cards = this.getAll();
    const index = cards.findIndex((card) => card.id === id);
    if (index !== -1) {
      cards[index] = { ...cards[index], ...updates };
      this.setAll(cards);
    }
  },

  /**
   * 刪除卡片
   */
  remove(id: string): void {
    const cards = this.getAll();
    const filtered = cards.filter((card) => card.id !== id);
    this.setAll(filtered);
  },

  /**
   * 批量刪除卡片
   */
  removeMany(ids: string[]): void {
    const cards = this.getAll();
    const filtered = cards.filter((card) => !ids.includes(card.id));
    this.setAll(filtered);
  },
};

/**
 * 使用者統計資料操作
 */
export const UserStatsStorage = {
  /**
   * 獲取使用者統計
   */
  get(): UserStats {
    const stats = Storage.get<UserStats>(STORAGE_KEYS.USER_STATS, {
      totalCards: 0,
      totalReviews: 0,
      streak: 0,
      credits: INITIAL_CREDITS,
      lastLoginDate: null,
    });

    return {
      ...stats,
      lastLoginDate: stats.lastLoginDate ? new Date(stats.lastLoginDate) : null,
    };
  },

  /**
   * 保存使用者統計
   */
  set(stats: UserStats): void {
    Storage.set(STORAGE_KEYS.USER_STATS, stats);
  },

  /**
   * 更新使用者統計
   */
  update(updates: Partial<UserStats>): void {
    const current = this.get();
    this.set({ ...current, ...updates });
  },

  /**
   * 增加點數
   */
  addCredits(amount: number): void {
    const stats = this.get();
    stats.credits += amount;
    this.set(stats);
  },

  /**
   * 減少點數
   */
  removeCredits(amount: number): boolean {
    const stats = this.get();
    if (stats.credits >= amount) {
      stats.credits -= amount;
      this.set(stats);
      return true;
    }
    return false;
  },
};

/**
 * 成就資料操作
 */
export const AchievementStorage = {
  /**
   * 獲取所有成就
   */
  getAll(): Achievement[] {
    const achievements = Storage.get<Achievement[]>(STORAGE_KEYS.ACHIEVEMENTS, []);
    return achievements.map((achievement) => ({
      ...achievement,
      unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : null,
    }));
  },

  /**
   * 保存所有成就
   */
  setAll(achievements: Achievement[]): void {
    Storage.set(STORAGE_KEYS.ACHIEVEMENTS, achievements);
  },

  /**
   * 解鎖成就
   */
  unlock(id: string): void {
    const achievements = this.getAll();
    const achievement = achievements.find((a) => a.id === id);
    if (achievement && !achievement.unlockedAt) {
      achievement.unlockedAt = new Date();
      this.setAll(achievements);
    }
  },
};

/**
 * 每日任務資料操作
 */
export const DailyMissionStorage = {
  /**
   * 獲取所有每日任務
   */
  getAll(): DailyMission[] {
    return Storage.get<DailyMission[]>(STORAGE_KEYS.DAILY_MISSIONS, []);
  },

  /**
   * 保存所有每日任務
   */
  setAll(missions: DailyMission[]): void {
    Storage.set(STORAGE_KEYS.DAILY_MISSIONS, missions);
  },

  /**
   * 更新任務進度
   */
  updateProgress(id: string, progress: number): void {
    const missions = this.getAll();
    const mission = missions.find((m) => m.id === id);
    if (mission) {
      mission.progress = Math.min(progress, mission.target);
      mission.completed = mission.progress >= mission.target;
      this.setAll(missions);
    }
  },

  /**
   * 重置每日任務
   */
  reset(newMissions: DailyMission[]): void {
    this.setAll(newMissions);
  },
};

/**
 * 每日重置檢查
 */
export const checkDailyReset = (): boolean => {
  const lastReset = Storage.get<string | null>(STORAGE_KEYS.LAST_DAILY_RESET, null);
  const today = new Date().toDateString();

  if (!lastReset || lastReset !== today) {
    Storage.set(STORAGE_KEYS.LAST_DAILY_RESET, today);
    return true; // 需要重置
  }

  return false; // 不需要重置
};

export default Storage;
