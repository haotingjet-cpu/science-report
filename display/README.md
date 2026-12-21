# 科展展板 PDF 顯示器

使用 Bun 將四頁展板 PDF 一次排在同一畫面：左側、第 2 頁標題置於中間上方、第 3 頁置於中間、右側。視窗或網頁縮放時會重新依裝置像素比例繪製頁面，減少放大後的模糊。

```powershell
cd display
bun install
bun run display -p "..\build\exhibition_board.pdf"
```

PDF 必須剛好有 4 頁；否則程式會在啟動伺服器前報錯。成功啟動後，在瀏覽器開啟終端機顯示的網址（預設 `http://127.0.0.1:4173`）。按 `Ctrl+C` 停止。
