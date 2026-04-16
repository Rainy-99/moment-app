# Card Diary

這是一個用 Expo + React Native + Expo Router + Zustand 做的卡片日記專題範本。

## 核心功能
- 首頁：今日卡片、同月同日卡片、streak、總卡片數
- 內嵌編輯：新增卡片後直接 inline 編輯
- rich editor：粗體、斜體、底線、undo、redo、圖片、hashtag
- 時間軸：依新增時間排序，支援日期搜尋與跳轉
- 關聯頁：Tag / Map segmented control
- 刪除：左滑後出現刪除，跳出確認視窗
- 狀態管理：Zustand + persist

## 技術選擇
- Expo Go 相容：使用 Expo SDK 54 線
- Expo Router：底部 tab 導覽
- Zustand：全域狀態與持久化
- Material 3 風格：圓角、chip、FAB、elevated card、tonal button
- React Native Paper 未強制使用，避免額外設計負擔；外觀以 Material 3 規則自行實作

## 執行
```bash
npm install
npx expo start
```

## 檔案結構
- `app/_layout.jsx`：根導覽
- `app/index.jsx`：導向首頁
- `app/(tabs)/_layout.jsx`：底部 tab
- `app/(tabs)/home.jsx`：首頁
- `app/(tabs)/timeline.jsx`：時間軸
- `app/(tabs)/relation.jsx`：關聯頁
- `store/useAppStore.js`：Zustand store
- `components/*`：可重複使用元件
- `utils/*`：日期、顏色、樣板資料

## 說明
這份專案是依照「首頁 inline 編輯」、「時間軸排序」、「關聯標籤」、「Zustand 全域狀態」這條邏輯來拆檔。若要再往下擴充，可以再加入：
- 卡片詳細頁
- 真正的地圖頁
- 搜尋全文
- 雲端同步
