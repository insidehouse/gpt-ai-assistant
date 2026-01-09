import { useCardStore } from '../store/cardStore';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { cards, userStats, dailyMissions } = useCardStore();

  const rarityCount = {
    N: cards.filter((c) => c.rarity === 'N').length,
    R: cards.filter((c) => c.rarity === 'R').length,
    SR: cards.filter((c) => c.rarity === 'SR').length,
    SSR: cards.filter((c) => c.rarity === 'SSR').length,
  };

  return (
    <div className="space-y-8">
      {/* 歡迎標題 */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">歡迎回來！</h1>
        <p className="text-[var(--text-secondary)]">開始你的知識收集之旅</p>
      </div>

      {/* 統計卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
          <div className="text-[var(--text-secondary)] text-sm mb-2">總卡片數</div>
          <div className="text-3xl font-bold">{cards.length}</div>
        </div>

        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-6 border border-blue-700/50">
          <div className="text-[var(--text-secondary)] text-sm mb-2">總複習次數</div>
          <div className="text-3xl font-bold text-blue-400">{userStats.totalReviews}</div>
        </div>

        <div className="bg-gradient-to-br from-orange-900/30 to-orange-800/20 rounded-xl p-6 border border-orange-700/50">
          <div className="text-[var(--text-secondary)] text-sm mb-2">連續登入</div>
          <div className="text-3xl font-bold text-orange-400">{userStats.streak} 天</div>
        </div>

        <div className="bg-gradient-to-br from-cyan-900/30 to-cyan-800/20 rounded-xl p-6 border border-cyan-700/50">
          <div className="text-[var(--text-secondary)] text-sm mb-2">可用點數</div>
          <div className="text-3xl font-bold text-cyan-400">{userStats.credits}</div>
        </div>
      </div>

      {/* 稀有度統計 */}
      <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
        <h2 className="text-xl font-bold mb-4">稀有度分布</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-2xl font-bold" style={{ color: 'var(--card-n)' }}>
              {rarityCount.N}
            </div>
            <div className="text-sm text-[var(--text-secondary)] mt-1">Normal</div>
          </div>
          <div className="text-center p-4 bg-blue-900/20 rounded-lg">
            <div className="text-2xl font-bold" style={{ color: 'var(--card-r)' }}>
              {rarityCount.R}
            </div>
            <div className="text-sm text-[var(--text-secondary)] mt-1">Rare</div>
          </div>
          <div className="text-center p-4 bg-purple-900/20 rounded-lg">
            <div className="text-2xl font-bold" style={{ color: 'var(--card-sr)' }}>
              {rarityCount.SR}
            </div>
            <div className="text-sm text-[var(--text-secondary)] mt-1">Super Rare</div>
          </div>
          <div className="text-center p-4 bg-yellow-900/20 rounded-lg card-ssr-gradient">
            <div className="text-2xl font-bold text-white">
              {rarityCount.SSR}
            </div>
            <div className="text-sm text-white/80 mt-1">Ultra Rare</div>
          </div>
        </div>
      </div>

      {/* 每日任務 */}
      <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
        <h2 className="text-xl font-bold mb-4">每日任務</h2>
        <div className="space-y-3">
          {dailyMissions.map((mission) => (
            <div
              key={mission.id}
              className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg"
            >
              <div>
                <div className="font-medium">{mission.title}</div>
                <div className="text-sm text-[var(--text-secondary)]">{mission.description}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-cyan-400">+{mission.reward} 點數</div>
                <div className="text-sm text-[var(--text-secondary)]">
                  {mission.progress}/{mission.target}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 快速操作 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/gacha"
          className="group bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl p-8 text-center hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="text-5xl mb-3">🎴</div>
          <div className="text-2xl font-bold mb-2">開始抽卡</div>
          <div className="text-cyan-100">將知識轉化為卡片</div>
        </Link>

        <Link
          to="/review"
          className="group bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-center hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="text-5xl mb-3">📝</div>
          <div className="text-2xl font-bold mb-2">開始複習</div>
          <div className="text-purple-100">強化你的記憶</div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
