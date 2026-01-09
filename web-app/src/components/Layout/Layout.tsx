import { Outlet, NavLink } from 'react-router-dom';
import { useCardStore } from '../../store/cardStore';

const Layout = () => {
  const { userStats, cards } = useCardStore();

  const navItems = [
    { path: '/dashboard', icon: '🏠', label: '首頁' },
    { path: '/gacha', icon: '🎴', label: '抽卡' },
    { path: '/collection', icon: '📚', label: '圖鑑' },
    { path: '/fusion', icon: '🔮', label: '合成' },
    { path: '/review', icon: '📝', label: '複習' },
    { path: '/achievements', icon: '🏆', label: '成就' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* 頂部欄位 */}
      <header className="bg-[var(--bg-darker)] border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              知識卡片 Gacha
            </h1>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[var(--text-secondary)]">💎 點數</span>
              <span className="font-bold text-[var(--accent)]">{userStats.credits}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--text-secondary)]">📚 卡片</span>
              <span className="font-bold">{cards.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--text-secondary)]">🔥 連續</span>
              <span className="font-bold text-orange-400">{userStats.streak} 天</span>
            </div>
          </div>
        </div>
      </header>

      {/* 主要內容 */}
      <div className="flex flex-1">
        {/* 側邊導航 */}
        <nav className="w-64 bg-[var(--bg-darker)] border-r border-gray-800 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-[var(--accent)] text-white shadow-lg shadow-cyan-500/30'
                        : 'text-[var(--text-secondary)] hover:bg-gray-800 hover:text-white'
                    }`
                  }
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* 頁面內容 */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
