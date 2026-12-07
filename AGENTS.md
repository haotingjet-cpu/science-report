# AGENTS.md - 台灣中小學國際科展書面報告格式規範 (TISF)

## 1. 基礎版面與檔案屬性 (File Attributes)
* **紙張大小：** 一律採用 A4 規格，由左至右橫式打字。
* **版面邊界：** 上、下、左、右各保留 2 公分。
* **頁數限制：** 內文總頁數以 30 頁為限（不含封面、封底及目錄）。
* **電子檔格式：** 必須提供 Word 檔（.doc 或 .docx）或 ODT 檔，並同時附上 PDF 檔。
* **檔案大小：** 單一檔案必須限制在 10 MB 以內。
* **頁碼設定：** 自內文第一頁起始插入頁碼。

## 2. 匿名與安全審查規範 (Anonymity & Blind Review)
* **個資遮蔽：** 報告自內文第一頁起，**絕不可出現**校名、作者、指導教授或專家學者之姓名與就讀/任職單位。
* **照片安全：** 所有圖表與照片中不得出現作者或指導教師的臉部。
* **版權標示：** 報告中的所有圖片皆須明確標示來源（例如：「本照片由作者拍攝」）。

## 3. 內文架構與階層 (Report Architecture)

### 3.1 摘要規範 (Abstract)
* **中英文摘要：** 各約 250 至 350 字以內（含標點符號）。
* **核心內容：** 必須完整涵蓋研究目的、研究方法或過程、研究結果、結論與應用。

### 3.2 內文標準章節
報告必須依序包含以下標準章節標題：
1. 摘要（中英文）
2. 壹、前言（含研究動機、目的、文獻回顧）
3. 貳、研究設備及器材
4. 參、研究過程或方法
5. 肆、研究結果
6. 伍、討論
7. 陸、結論
8. 柒、參考文獻資料

### 3.3 標題與項目符號層級
內文標題次序必須嚴格遵守以下層級：
* 第一層：**壹、**
* 第二層：**一、**
* 第三層：**(一)**
* 第四層：**1.**
* 第五層：**(1)**

## 4. 排版與文字格式 (Typography)
* **字體設定：** 中文建議使用「新細明體」。
* **字級大小：** 主題或章節標題為 16 級粗體（置中）；內文一律為 12 級字。
* **行距設定：** 採用 1.5 倍行高。
* **對齊規範：** 多項目並列時，必須使用定位點對齊或無框線表格對齊。

## 5. 參考文獻規範 (References)
* **格式標準：** 一律採用最新版 **APA 格式** 進行書寫。
* **排序邏輯：** 
  * 優先依作者姓氏排序。
  * 中、日文文獻依筆劃多寡排列。
  * 西文文獻依英文字母順序排列。
  * 若中西文並列，則先列出中日文文獻，後列出西文文獻。

## 6. 專案結構
```
.
├──  modify record
│   ├── 2026-11-26
│   └── 2026-12-3
├── AGENTS.md
├── Assets
├── _minted-report
├── build
│   ├── report.aux
│   ├── report.bbl
│   ├── report.bcf
│   ├── report.blg
│   ├── report.fdb_latexmk
│   ├── report.fls
│   ├── report.log
│   ├── report.out
│   ├── report.pdf
│   ├── report.pyg
│   ├── report.run.xml
│   └── report.synctex.gz
├── build.sh
├── docs
├── fonts
├── image
├── pack.sh
├── pages
│   ├── abstract.tex
│   ├── appendix
│   │   ├── mie_scatter.tex
│   │   ├── mie_scatter_ai.tex
│   │   └── muller.tex
│   ├── appendix.tex
│   ├── conclusion_ai.tex
│   ├── discussion_ai.tex
│   ├── equipments.tex
│   ├── method
│   │   ├── calibration.tex
│   │   ├── mie_measure.tex
│   │   └── monte_carlo.tex
│   ├── preface.tex
│   ├── references_ai.tex
│   ├── results_ai.tex
│   ├── theory
│   │   └── free_path.tex
│   ├── theory.tex
│   └── title_page.tex
├── references.bib
├── report.tex
├── tmp
├── todo.md
├── 周進度.md
└── 沐臻修改
    ├── README.md
    ├── mie_simulation_對齊實驗_20261207.patch
    └── science-report_程式驗證與AI聲明_20261207.patch
```