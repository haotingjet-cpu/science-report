param(
    [Alias('p')]
    [string]$FilePath
)

$scriptName = [System.IO.Path]::GetFileName($MyInvocation.MyCommand.Path)

# 1. 防呆：確認有傳入 -p (或 -FilePath) 參數
if ([string]::IsNullOrWhiteSpace($FilePath)) {
    [Console]::Error.WriteLine("用法: .\$scriptName -p <主tex檔案路徑>")
    [Console]::Error.WriteLine("錯誤：請使用 -p 指定主 LaTeX 檔案路徑")
    exit 1
}

# 2. 防呆：確認目標檔案存在（且不是資料夾）
if (-not (Test-Path -LiteralPath $FilePath -PathType Leaf)) {
    [Console]::Error.WriteLine("錯誤：找不到檔案 '$FilePath'")
    exit 1
}

# 3. 確保輸出資料夾 tmp 存在，避免 latexpand 寫入失敗
if (-not (Test-Path -LiteralPath "tmp" -PathType Container)) {
    New-Item -ItemType Directory -Path "tmp" -Force | Out-Null
}

# 4. 加上雙引號防止路徑有空白字元，並執行合併
& latexpand "$FilePath" -o "tmp/all.tex"
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
