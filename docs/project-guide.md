# 專案文件說明

## 目錄設計
這份專案採用 `app` 路由資料夾 + `components` 元件資料夾 + `store` 狀態資料夾 + `utils` 工具資料夾的結構。

### app/
- `_layout.jsx`：全域 root layout，包 `GestureHandlerRootView` 與 `SafeAreaProvider`
- `index.jsx`：進站後直接導向 `/(tabs)/home`
- `(tabs)/_layout.jsx`：底部導覽列，包含首頁、時間軸、關聯

### components/
- `AppHeader.jsx`：上方日期與統計區
- `SectionTitle.jsx`：每個區塊標題
- `PrimaryButton.jsx`：主要按鈕
- `Chip.jsx`：標籤膠囊
- `SearchBar.jsx`：搜尋列
- `SegmentedControl.jsx`：Tag / Map 切換
- `ConfirmSheet.jsx`：刪除確認底部窗
- `TagPickerModal.jsx`：hashtag 多選 / 新增 / 搜尋
- `RichCardEditor.jsx`：inline rich editor
- `CardItem.jsx`：卡片顯示與展開
- `SwipeDeleteRow.jsx`：左滑刪除
- `Screen.jsx`：一致的背景與 safe area

### store/
- `useAppStore.js`：Zustand 全域狀態與 persist

### utils/
- `colors.js`：主題色
- `dates.js`：日期格式、群組、streak、文字處理
- `seed.js`：初始假資料

## 設計邏輯
- 卡片資料存在 Zustand 裡，讓首頁、時間軸、關聯頁同步更新
- 編輯時直接更新 store，符合 auto-save
- Inline editor 只在首頁與時間軸卡片內出現
- 標籤是從所有卡片反推，避免重複資料
- 時間軸使用 SectionList 分日期群組，符合「同一天只顯示一次日期」
