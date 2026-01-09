/**
 * 遊戲常量配置
 */

/**
 * 初始遊戲狀態
 */
export const INITIAL_CREDITS = 100; // 初始抽卡點數
export const DAILY_CREDITS = 10; // 每日贈送點數
export const GACHA_COST = 10; // 單次抽卡消耗點數

/**
 * 記憶系統
 */
export const INITIAL_MEMORY_STRENGTH = 100; // 新卡片初始記憶強度
export const MEMORY_DECAY_RATE = 5; // 每日記憶衰減率 (%)
export const REVIEW_MEMORY_GAIN = 20; // 複習記憶增益
export const MEMORY_WARNING_THRESHOLD = 30; // 記憶警告閾值

/**
 * 卡片合成
 */
export const FUSION_CARD_COUNT = 3; // 合成所需卡片數量
export const FUSION_COST = 50; // 合成消耗點數

/**
 * 每日任務
 */
export const DAILY_MISSIONS = [
  {
    id: 'review-5',
    title: '複習大師',
    description: '複習 5 張即將遺忘的卡片',
    target: 5,
    reward: 20,
  },
  {
    id: 'gacha-3',
    title: '求知者',
    description: '抽取 3 張新卡片',
    target: 3,
    reward: 15,
  },
  {
    id: 'fusion-1',
    title: '煉金術士',
    description: '成功合成 1 張卡片',
    target: 1,
    reward: 30,
  },
];

/**
 * 連續登入獎勵
 */
export const STREAK_REWARDS = [
  { day: 1, credits: 10 },
  { day: 2, credits: 15 },
  { day: 3, credits: 20 },
  { day: 5, credits: 30 },
  { day: 7, credits: 100, guaranteed: 'SSR' }, // 保底 SSR
];

/**
 * 成就定義
 */
export const ACHIEVEMENTS = [
  {
    id: 'first-card',
    title: '初次收藏',
    description: '獲得第一張卡片',
    icon: '🎴',
    requirement: { type: 'cards', target: 1 },
  },
  {
    id: 'collector-10',
    title: '收藏家',
    description: '收集 10 張卡片',
    icon: '📚',
    requirement: { type: 'cards', target: 10 },
  },
  {
    id: 'collector-50',
    title: '圖鑑專家',
    description: '收集 50 張卡片',
    icon: '📖',
    requirement: { type: 'cards', target: 50 },
  },
  {
    id: 'first-ssr',
    title: '傳說降臨',
    description: '獲得第一張 SSR 卡片',
    icon: '⭐',
    requirement: { type: 'rarity', target: 1, rarity: 'SSR' },
  },
  {
    id: 'review-100',
    title: '勤奮學者',
    description: '累計複習 100 次',
    icon: '📝',
    requirement: { type: 'reviews', target: 100 },
  },
  {
    id: 'fusion-10',
    title: '合成大師',
    description: '成功合成 10 張卡片',
    icon: '🔮',
    requirement: { type: 'fusion', target: 10 },
  },
  {
    id: 'streak-7',
    title: '堅持不懈',
    description: '連續登入 7 天',
    icon: '🔥',
    requirement: { type: 'streak', target: 7 },
  },
  {
    id: 'streak-30',
    title: '習慣養成',
    description: '連續登入 30 天',
    icon: '💎',
    requirement: { type: 'streak', target: 30 },
  },
] as const;

/**
 * LocalStorage 鍵名
 */
export const STORAGE_KEYS = {
  CARDS: 'gacha_cards',
  USER_STATS: 'gacha_user_stats',
  ACHIEVEMENTS: 'gacha_achievements',
  DAILY_MISSIONS: 'gacha_daily_missions',
  LAST_DAILY_RESET: 'gacha_last_daily_reset',
} as const;
