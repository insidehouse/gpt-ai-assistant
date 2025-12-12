# 電子書批次重新命名工具

一個功能強大的 Python 腳本，用於批次重新命名電子書檔案。

## 功能特色

- ✨ **智慧重新命名**: 自動清理檔案名稱、移除重複字詞
- 🔢 **添加編號**: 為檔案批次添加序號
- 🔄 **文字替換**: 批次替換檔案名稱中的文字
- 🧹 **清理名稱**: 移除特殊字元、統一格式
- 🎯 **前綴/後綴**: 為所有檔案添加前綴或後綴
- 👀 **安全預覽**: 預設為預覽模式，確認後再執行
- 📚 **多格式支援**: PDF, EPUB, MOBI, AZW3, DJVU, FB2 等

## 支援的電子書格式

- `.pdf` - PDF 文件
- `.epub` - EPUB 電子書
- `.mobi` - Kindle 格式
- `.azw`, `.azw3` - Amazon Kindle 格式
- `.djvu` - DjVu 文件
- `.fb2` - FictionBook 格式
- `.txt` - 純文字檔案
- `.doc`, `.docx` - Word 文件

## 安裝需求

- Python 3.6 或更高版本
- 無需額外安裝套件（僅使用標準庫）

## 使用方法

### 基本語法

```bash
python scripts/rename_ebooks.py <資料夾路徑> [選項]
```

### 使用範例

#### 1. 智慧重新命名（推薦）

自動清理檔案名稱、移除重複字詞和特殊字元：

```bash
# 預覽模式
python scripts/rename_ebooks.py /path/to/ebooks --smart

# 實際執行
python scripts/rename_ebooks.py /path/to/ebooks --smart --execute
```

**範例:**
- `The__Great__Gatsby[2020].pdf` → `The Great Gatsby 2020.pdf`
- `Python_Python_Programming.epub` → `Python Programming.epub`

#### 2. 批次添加編號

為檔案添加序號：

```bash
# 使用預設格式 (001 - filename)
python scripts/rename_ebooks.py /path/to/ebooks --number --execute

# 自訂格式
python scripts/rename_ebooks.py /path/to/ebooks --number --pattern "第{num:02d}章 - {name}" --execute

# 從特定數字開始
python scripts/rename_ebooks.py /path/to/ebooks --number --start 5 --execute
```

**範例:**
- `Introduction.pdf` → `001 - Introduction.pdf`
- `Chapter One.pdf` → `002 - Chapter One.pdf`

#### 3. 文字替換

批次替換檔案名稱中的文字：

```bash
# 基本替換
python scripts/rename_ebooks.py /path/to/ebooks --replace "old" "new" --execute

# 不區分大小寫
python scripts/rename_ebooks.py /path/to/ebooks --replace "python" "Python" --execute
```

**範例:**
- `python basics.pdf` → `Python basics.pdf`
- `Learn python.epub` → `Learn Python.epub`

#### 4. 清理檔案名稱

只進行清理，不移除重複：

```bash
python scripts/rename_ebooks.py /path/to/ebooks --clean --execute
```

#### 5. 添加前綴或後綴

```bash
# 添加前綴
python scripts/rename_ebooks.py /path/to/ebooks --smart --prefix "[已讀] " --execute

# 添加後綴
python scripts/rename_ebooks.py /path/to/ebooks --smart --suffix " - 中文版" --execute

# 同時添加前綴和後綴
python scripts/rename_ebooks.py /path/to/ebooks --number --prefix "Book " --suffix " (2024)" --execute
```

## 參數說明

### 必要參數

- `directory`: 電子書資料夾路徑

### 重新命名模式（必選其一）

- `--smart`: 智慧重新命名（清理 + 移除重複）
- `--clean`: 僅清理檔案名稱
- `--number`: 添加編號
- `--replace OLD NEW`: 替換文字

### 可選參數

- `--execute`: 實際執行重新命名（預設為預覽模式）
- `--prefix TEXT`: 添加前綴
- `--suffix TEXT`: 添加後綴
- `--pattern PATTERN`: 編號模式，僅用於 `--number` 模式
  - 可用佔位符: `{num}` (編號), `{name}` (檔案名稱)
  - 範例: `"{num:03d} - {name}"`, `"Book {num} - {name}"`
- `--start NUM`: 起始編號，僅用於 `--number` 模式（預設為 1）
- `--case-sensitive`: 區分大小寫，僅用於 `--replace` 模式

## 安全機制

1. **預覽模式**: 預設不會實際修改檔案，需要加上 `--execute` 才會執行
2. **衝突檢測**: 如果新檔案名稱已存在，會跳過該檔案
3. **錯誤處理**: 妥善處理各種錯誤情況，不會中斷整個流程

## 工作流程建議

1. **先預覽**: 不加 `--execute`，先查看重新命名結果
2. **確認無誤**: 檢查預覽結果是否符合預期
3. **執行重新命名**: 加上 `--execute` 參數實際執行
4. **備份重要檔案**: 建議先備份重要的電子書檔案

## 常見問題

### Q: 如何復原重新命名？

A: 腳本本身不提供復原功能，建議執行前先備份資料夾，或使用 git 等版本控制工具。

### Q: 可以處理子資料夾嗎？

A: 目前版本只處理指定資料夾中的檔案，不包含子資料夾。

### Q: 檔案名稱有中文會有問題嗎？

A: 完全支援中文及其他 Unicode 字元。

### Q: 如何一次處理多個資料夾？

A: 可以使用 shell script 或迴圈：

```bash
for dir in /path/to/ebooks/*; do
    python scripts/rename_ebooks.py "$dir" --smart --execute
done
```

## 授權

本腳本為開源工具，可自由使用和修改。
