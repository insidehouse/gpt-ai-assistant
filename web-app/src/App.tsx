import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useCardStore } from './store/cardStore';

// 頁面組件（暫時使用佔位符）
import Dashboard from './pages/Dashboard';
import Gacha from './pages/Gacha';
import Collection from './pages/Collection';
import Fusion from './pages/Fusion';
import Review from './pages/Review';
import Achievements from './pages/Achievements';

// 佈局組件
import Layout from './components/Layout/Layout';

function App() {
  const initialize = useCardStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gacha" element={<Gacha />} />
          <Route path="collection" element={<Collection />} />
          <Route path="fusion" element={<Fusion />} />
          <Route path="review" element={<Review />} />
          <Route path="achievements" element={<Achievements />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
