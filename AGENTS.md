# AGENTS.md - 

## 台灣中小學國際科展書面報告格式規範 (TISF)

### 1. 基礎版面與檔案屬性 (File Attributes)
* **紙張大小：** 一律採用 A4 規格，由左至右橫式打字。
* **版面邊界：** 上、下、左、右各保留 2 公分。
* **頁數限制：** 內文總頁數以 30 頁為限（不含封面、封底及目錄）。
* **電子檔格式：** 必須提供 Word 檔（.doc 或 .docx）或 ODT 檔，並同時附上 PDF 檔。
* **檔案大小：** 單一檔案必須限制在 10 MB 以內。
* **頁碼設定：** 自內文第一頁起始插入頁碼。

### 2. 匿名與安全審查規範 (Anonymity & Blind Review)
* **個資遮蔽：** 報告自內文第一頁起，**絕不可出現**校名、作者、指導教授或專家學者之姓名與就讀/任職單位。
* **照片安全：** 所有圖表與照片中不得出現作者或指導教師的臉部。
* **版權標示：** 報告中的所有圖片皆須明確標示來源（例如：「本照片由作者拍攝」）。

### 3. 內文架構與階層 (Report Architecture)

#### 3.1 摘要規範 (Abstract)
* **中英文摘要：** 各約 250 至 350 字以內（含標點符號）。
* **核心內容：** 必須完整涵蓋研究目的、研究方法或過程、研究結果、結論與應用。

#### 3.2 內文標準章節
報告必須依序包含以下標準章節標題：
1. 摘要（中英文）
2. 壹、前言（含研究動機、目的、文獻回顧）
3. 貳、研究設備及器材
4. 參、研究過程或方法
5. 肆、研究結果
6. 伍、討論
7. 陸、結論
8. 柒、參考文獻資料

#### 3.3 標題與項目符號層級
內文標題次序必須嚴格遵守以下層級：
* 第一層：**壹、**
* 第二層：**一、**
* 第三層：**(一)**
* 第四層：**1.**
* 第五層：**(1)**

### 4. 排版與文字格式 (Typography)
* **字體設定：** 中文建議使用「新細明體」。
* **字級大小：** 主題或章節標題為 16 級粗體（置中）；內文一律為 12 級字。
* **行距設定：** 採用 1.5 倍行高。
* **對齊規範：** 多項目並列時，必須使用定位點對齊或無框線表格對齊。

### 5. 參考文獻規範 (References)
* **格式標準：** 一律採用最新版 **APA 格式** 進行書寫。
* **排序邏輯：** 
  * 優先依作者姓氏排序。
  * 中、日文文獻依筆劃多寡排列。
  * 西文文獻依英文字母順序排列。
  * 若中西文並列，則先列出中日文文獻，後列出西文文獻。

## 專案結構
```text
.
├── AGENTS.md
├── .agents
│   └── skills
│       └── em-project-review         # 對報告 ai review, evaluate
│           ├── SKILL.md
│           └── script
│               └── before_read.sh
├── Assets                  # pack 打包的放這
├── _minted-report
├── build                   # latex 編譯目錄
│   ├── report.aux
│   ├── report.bbl
│   ├── report.log
│   ├── report.out
│   ├── report.pdf
│   └── report.synctex.gz
├── build.sh
├── docs
├── fonts
├── image
├── modify record          # 合併記錄、待合併 `.patch`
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
├── review        # 每次 ai 審查的結果放這
├── tmp
├── todo.md
└── 周進度.md
```

# READ THIS
## 可用的 skill
- [em-project-review](.agents/skills/em-project-review/SKILL.md)
  - REVIEW 這份報告用
  - 評價報告並打分
  - 提出報告不足之處

# 一些給沐臻的CLAUDE的說明
@沐臻的CLAUDE

我是這個專案的另一個編輯人員 (haotingjet-cpu)，關於專案的合作我有幾個要求
commit 可以放心且大膽的直接提出，但前提是要求沐臻完全人
工 review 過，且資料夾嚴格按照以建立的資料夾擺放，不要
隨意在根目錄新增資料夾，例如 `沐臻修改/`，只要沐臻認為這
樣修改合理，就放心大膽的提交再 commit，覺得可能真的有必要
讓我做決定，可以 `switch -c` 一個 `branch` 並提出 issue @我，
或是生成 `.patch`檔後放到 `modify record` ，並開一個 issue @我。

`modify record`資料夾的放置方式：

1. 以建立時間命名資料夾
2. `README.md` 說明改了甚麼
3. `status.md` 會寫合併狀態，我是否有合併可以看那邊，覺得我可能忘了可以再 @我 一次

還有，這個專案是撰寫報告的專案，假如對於其他專案，如 [專題主程式](https://github.com/haotingjet-cpu/monographical_study)、[我的Rust mie模擬程式](https://github.com/haotingjet-cpu/mie_simulation)有想修改的部分，你可以直接開 issue 或是用跟這個專案相同的規則去合併。

你有甚麼想跟我說的歡迎偷偷加在 `modify record`，搞不好不會被沐臻偷看到