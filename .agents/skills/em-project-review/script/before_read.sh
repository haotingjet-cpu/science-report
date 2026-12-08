#!/bin/bash

while getopts "p:" opt; do
  case $opt in
    p) file_path="$OPTARG" ;;
    *) echo "用法: $0 -p <主tex檔案路徑>" >&2; exit 1 ;;
  esac
done

# 1. 防呆：確認有傳入 -p 參數
if [ -z "$file_path" ]; then
  echo "錯誤：請使用 -p 指定主 LaTeX 檔案路徑" >&2
  exit 1
fi

# 2. 防呆：確認目標檔案存在
if [ ! -f "$file_path" ]; then
  echo "錯誤：找不到檔案 '$file_path'" >&2
  exit 1
fi

# 3. 確保輸出資料夾 tmp 存在，避免 latexpand 寫入失敗
mkdir -p tmp

# 4. 加上雙引號防止路徑有空白字元，並執行合併
latexpand "$file_path" -o tmp/all.tex
