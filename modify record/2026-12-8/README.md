# 沐臻修改（2026-12-07）

兩個 patch，請用 `git apply` 套用（套用前可先 `git apply --check` 檢查）。

## 1. `science-report_程式驗證與AI聲明_20261207.patch`（本 repo，基準 99abea0）
在 science-report 根目錄執行：`git apply 沐臻修改/science-report_程式驗證與AI聲明_20261207.patch`

| 檔案 | 原文 | 改成 |
|---|---|---|
| `pages/method/monte_carlo.tex` (五) | 若光子存活則將權重乘以 $1/m$ 繼續模擬 | 若光子存活則將權重乘以 $10$ 繼續模擬（與流程圖一致；1/m＝1000 會使權重期望值偏大 100 倍） |
| `pages/method/monte_carlo.tex` (六) 第一句 | 本研究採用 Python 蒙地卡羅程式進行垂直偏振模擬。 | 上述步驟以 Rust 程式實作；另以 Python 程式獨立實作同一模型（散射方位角改以拒絕抽樣取代權重修正），兩套程式互相比對以驗證程式實作的正確性：本研究 12 個條件下的 $C$ 相差介於 $-0.8\%$ 至 $+1.6\%$，均在統計誤差範圍內。表一與各圖採用 Python 程式的結果，（後接原句「每一條件以 6 組亂數種子…」） |
| `pages/equipments.tex` | Python 蒙地卡羅程式：模擬垂直偏振光的米氏多重散射。 | Rust 與 Python 蒙地卡羅程式：模擬垂直偏振光的米氏多重散射，兩者互相驗證。 |
| `pages/appendix.tex` 三、AI 聲明 | 本研究的垂直偏振蒙地卡羅模擬使用 Python 程式執行，模擬程式由 Claude 協助產生並於 2026 年 11 月 28 日執行；… | 本研究使用生成式 AI（Claude，Anthropic）輔助撰寫程式，包括蒙地卡羅模擬程式與數據處理程式；程式設定與輸出結果均由作者檢查。 |

套用後 PDF 26 頁，編譯無錯誤；改動在第 5、14、26 頁。

## 2. `mie_simulation_對齊實驗_20261207.patch`（給 mie_simulation repo，基準 85b99d9）
在 mie_simulation 根目錄執行：`git apply <路徑>/mie_simulation_對齊實驗_20261207.patch`

讓 Rust MC 與方法章描述、報告用的 Python MC 同一個模型（光束 0.5 mm、垂直偏振、PMMA 管壁 s/p、110 mm 轉臂與 15.3° 收光、PS 0.492/2.16 µm 多分散、τ 輸入、輪盤 0.1／×10、CSV 輸出）。散射核心 `collision.rs` 沒改。詳細對照表在 patch 內新增的 `docs/align-experiment.md`。

- 用法：`cargo run -p simulation --release -- --size 2.16 --tau 1 --photons 3e8 --seed 11 --out result.csv`
- 畫圖＋hdf5：加 `--features plot`（`run.ps1` 已改好）
- 驗證：單元測試 22 個全過；與 Python 比，12 條件 C 差 −0.8%～+1.6%（統計誤差內），分段強度比 0.998–1.007。
