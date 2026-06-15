# Interface

Vue 3 前端專案，提供登入與帳號管理功能。

## 技術棧

- **Vue 3** + **TypeScript** + **Vite**
- **Pinia** — 狀態管理
- **Vue Router** — 路由與 Navigation Guard
- **Element Plus** — UI 元件
- **Tailwind CSS v4** — 樣式
- **Axios** — HTTP 請求（含 request / response 攔截器）
- **unplugin-auto-import** + **unplugin-vue-components** — 自動 import

## 環境變數

在根目錄建立 `.env`：

```bash
VITE_API_BASE_URL=https://api-frontend-interview-server.metcfire.com.tw/
```

## 指令

```bash
npm install       # 安裝依賴
npm run dev       # 開發模式
npm run build     # 編譯
npm run preview   # 預覽編譯結果
```

## 路由

| 路徑 | 頁面 | 需要登入 |
|---|---|---|
| `/` | 登入頁 | 否 |
| `/dashboard` | 帳號管理頁 | 是 |

未登入時直接訪問需要驗證的路由，會自動導回 `/`。

## 專案結構

```
src/
  api/           # HTTP 請求函式（account.api.ts、http.ts）
  components/    # 共用元件（GlobalLoading、AccountFormDialog）
  const/         # 常數與型別定義（as const）
  router/        # 路由設定與 navigation guard
  stores/        # Pinia stores（auth、loading）
  types/         # TypeScript interface 定義
  utils/         # 工具函式（資料正規化等）
  views/         # 頁面元件（HomeView、DashboardView）
```

## 功能說明

- **登入**：Demo 模式，填入任意 email 與密碼即可登入
- **全域 Loading**：所有 API 請求自動觸發全頁遮罩，由 axios 攔截器統一控制
- **401 處理**：token 失效時自動清除並導回登入頁
- **帳號管理**：列表查詢、新增、編輯、刪除
