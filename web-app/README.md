# 知識卡片 Gacha 系統

一個將知識筆記遊戲化的 Web 應用，結合卡片收集（Gacha）機制與知識管理系統。

## 技術堆疊

- **前端框架**: React 19 + TypeScript
- **構建工具**: Vite 7
- **樣式**: Tailwind CSS 4
- **動畫**: Framer Motion
- **狀態管理**: Zustand
- **路由**: React Router v7
- **資料儲存**: LocalStorage (MVP 階段)
- **AI 整合**: Anthropic API (Claude)

## 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

應用將在 `http://localhost:5173` 啟動。

### 構建生產版本

```bash
npm run build
```

## 核心功能

### 已完成 ✅

- ✅ 基礎專案架構（React + TypeScript + Vite）
- ✅ Tailwind CSS 4 配置
- ✅ 完整的類型定義系統
- ✅ LocalStorage 持久化工具
- ✅ Zustand 狀態管理
- ✅ 路由系統
- ✅ Dashboard 頁面

### 進行中 🚧

- 🚧 AI 卡片生成 API 整合
- 🚧 抽卡頁面 + 動畫

### 待開發 📋

- 📋 圖鑑收藏頁面
- 📋 卡片合成功能
- 📋 複習系統
- 📋 成就系統

## 遊戲機制

### 稀有度系統

| 稀有度 | 機率 | 顏色 | 內容類型 |
|--------|------|------|----------|
| N | 50% | 白色 | 基礎定義 |
| R | 30% | 藍色 | 概念連結 |
| SR | 15% | 紫色 | 深層洞察 |
| SSR | 5% | 金色 | 原創框架 |

### 點數系統

- 初始點數: 100
- 每日贈送: 10
- 單次抽卡: -10
- 合成卡片: -50
