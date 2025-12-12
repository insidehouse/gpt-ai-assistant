#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
電子書批次重新命名工具
支援多種重新命名模式和電子書格式
"""

import os
import sys
import re
import argparse
from pathlib import Path
from typing import List, Tuple, Optional


# 支援的電子書格式
EBOOK_EXTENSIONS = {'.pdf', '.epub', '.mobi', '.azw', '.azw3', '.djvu', '.fb2', '.txt', '.doc', '.docx'}


class EbookRenamer:
    """電子書重新命名器"""

    def __init__(self, directory: str, dry_run: bool = True):
        """
        初始化重新命名器

        Args:
            directory: 電子書資料夾路徑
            dry_run: 是否為預覽模式（不實際執行）
        """
        self.directory = Path(directory)
        self.dry_run = dry_run

        if not self.directory.exists():
            raise FileNotFoundError(f"資料夾不存在: {directory}")
        if not self.directory.is_dir():
            raise NotADirectoryError(f"路徑不是資料夾: {directory}")

    def get_ebook_files(self) -> List[Path]:
        """獲取所有電子書檔案"""
        files = []
        for file_path in self.directory.iterdir():
            if file_path.is_file() and file_path.suffix.lower() in EBOOK_EXTENSIONS:
                files.append(file_path)
        return sorted(files)

    def clean_filename(self, filename: str) -> str:
        """
        清理檔案名稱
        - 移除多餘空格
        - 移除特殊字元
        - 統一格式
        """
        # 移除副檔名
        name = Path(filename).stem

        # 移除常見的無用字元和模式
        name = re.sub(r'[\[\](){}]', '', name)  # 移除括號
        name = re.sub(r'[_]+', ' ', name)  # 底線轉空格
        name = re.sub(r'[-]+', '-', name)  # 統一連字號
        name = re.sub(r'\s+', ' ', name)  # 多個空格轉單一空格
        name = name.strip()

        return name

    def remove_duplicates(self, filename: str) -> str:
        """移除重複的字詞"""
        name = Path(filename).stem
        words = name.split()
        seen = set()
        result = []

        for word in words:
            word_lower = word.lower()
            if word_lower not in seen:
                seen.add(word_lower)
                result.append(word)

        return ' '.join(result)

    def add_prefix_suffix(self, filename: str, prefix: str = '', suffix: str = '') -> str:
        """添加前綴或後綴"""
        name = Path(filename).stem

        if prefix:
            name = f"{prefix}{name}"
        if suffix:
            name = f"{name}{suffix}"

        return name

    def number_files(self, files: List[Path], pattern: str = '{num:03d} - {name}',
                    start: int = 1) -> List[Tuple[Path, str]]:
        """
        為檔案添加編號

        Args:
            files: 檔案列表
            pattern: 命名模式，支援 {num} 和 {name} 佔位符
            start: 起始編號

        Returns:
            (原檔案路徑, 新檔案名稱) 的列表
        """
        rename_list = []

        for idx, file_path in enumerate(files, start=start):
            name = file_path.stem
            ext = file_path.suffix

            new_name = pattern.format(num=idx, name=name)
            new_name = f"{new_name}{ext}"

            rename_list.append((file_path, new_name))

        return rename_list

    def replace_text(self, files: List[Path], old_text: str, new_text: str,
                    case_sensitive: bool = True) -> List[Tuple[Path, str]]:
        """
        替換檔案名稱中的文字

        Args:
            files: 檔案列表
            old_text: 要替換的文字
            new_text: 新文字
            case_sensitive: 是否區分大小寫
        """
        rename_list = []

        for file_path in files:
            name = file_path.stem
            ext = file_path.suffix

            if case_sensitive:
                new_name = name.replace(old_text, new_text)
            else:
                # 不區分大小寫的替換
                pattern = re.compile(re.escape(old_text), re.IGNORECASE)
                new_name = pattern.sub(new_text, name)

            if new_name != name:  # 只有當名稱有變化時才加入列表
                new_name = f"{new_name}{ext}"
                rename_list.append((file_path, new_name))

        return rename_list

    def smart_rename(self, files: List[Path]) -> List[Tuple[Path, str]]:
        """
        智慧重新命名
        - 清理檔案名稱
        - 移除重複字詞
        - 標準化格式
        """
        rename_list = []

        for file_path in files:
            ext = file_path.suffix

            # 清理檔案名稱
            cleaned = self.clean_filename(file_path.name)

            # 移除重複
            cleaned = self.remove_duplicates(cleaned + ext)
            cleaned = Path(cleaned).stem

            new_name = f"{cleaned}{ext}"

            if new_name != file_path.name:
                rename_list.append((file_path, new_name))

        return rename_list

    def execute_rename(self, rename_list: List[Tuple[Path, str]]) -> None:
        """
        執行重新命名

        Args:
            rename_list: (原檔案路徑, 新檔案名稱) 的列表
        """
        if not rename_list:
            print("沒有需要重新命名的檔案。")
            return

        print(f"\n{'=' * 80}")
        print(f"{'預覽模式' if self.dry_run else '執行模式'}")
        print(f"{'=' * 80}\n")

        success_count = 0
        error_count = 0

        for old_path, new_name in rename_list:
            new_path = old_path.parent / new_name

            print(f"原檔名: {old_path.name}")
            print(f"新檔名: {new_name}")

            # 檢查新檔案是否已存在
            if new_path.exists() and new_path != old_path:
                print(f"⚠️  警告: 目標檔案已存在，跳過")
                error_count += 1
            else:
                if not self.dry_run:
                    try:
                        old_path.rename(new_path)
                        print("✓ 已重新命名")
                        success_count += 1
                    except Exception as e:
                        print(f"✗ 錯誤: {e}")
                        error_count += 1
                else:
                    print("✓ (預覽)")
                    success_count += 1

            print("-" * 80)

        print(f"\n總計: {len(rename_list)} 個檔案")
        print(f"成功: {success_count} 個")
        if error_count > 0:
            print(f"錯誤/跳過: {error_count} 個")

        if self.dry_run:
            print("\n提示: 這是預覽模式。要實際執行重新命名，請加上 --execute 參數。")


def main():
    """主程式"""
    parser = argparse.ArgumentParser(
        description='電子書批次重新命名工具',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
使用範例:
  # 預覽智慧重新命名
  %(prog)s /path/to/ebooks --smart

  # 實際執行智慧重新命名
  %(prog)s /path/to/ebooks --smart --execute

  # 添加編號
  %(prog)s /path/to/ebooks --number --pattern "{num:03d} - {name}"

  # 替換文字
  %(prog)s /path/to/ebooks --replace "old" "new"

  # 添加前綴
  %(prog)s /path/to/ebooks --prefix "[電子書] "

  # 清理檔案名稱
  %(prog)s /path/to/ebooks --clean
        """
    )

    parser.add_argument('directory', help='電子書資料夾路徑')
    parser.add_argument('--execute', action='store_true',
                       help='實際執行重新命名（預設為預覽模式）')

    # 重新命名模式
    mode_group = parser.add_mutually_exclusive_group(required=True)
    mode_group.add_argument('--smart', action='store_true',
                           help='智慧重新命名（清理 + 移除重複）')
    mode_group.add_argument('--clean', action='store_true',
                           help='清理檔案名稱')
    mode_group.add_argument('--number', action='store_true',
                           help='添加編號')
    mode_group.add_argument('--replace', nargs=2, metavar=('OLD', 'NEW'),
                           help='替換文字')

    # 選項參數
    parser.add_argument('--prefix', default='', help='添加前綴')
    parser.add_argument('--suffix', default='', help='添加後綴')
    parser.add_argument('--pattern', default='{num:03d} - {name}',
                       help='編號模式（僅用於 --number）')
    parser.add_argument('--start', type=int, default=1,
                       help='起始編號（僅用於 --number）')
    parser.add_argument('--case-sensitive', action='store_true',
                       help='區分大小寫（僅用於 --replace）')

    args = parser.parse_args()

    try:
        # 初始化重新命名器
        renamer = EbookRenamer(args.directory, dry_run=not args.execute)

        # 獲取電子書檔案
        files = renamer.get_ebook_files()

        if not files:
            print(f"在 {args.directory} 中找不到電子書檔案。")
            print(f"支援的格式: {', '.join(sorted(EBOOK_EXTENSIONS))}")
            return

        print(f"找到 {len(files)} 個電子書檔案\n")

        # 根據模式生成重新命名列表
        rename_list = []

        if args.smart:
            rename_list = renamer.smart_rename(files)
        elif args.clean:
            for file_path in files:
                ext = file_path.suffix
                cleaned = renamer.clean_filename(file_path.name)
                new_name = f"{cleaned}{ext}"
                if new_name != file_path.name:
                    rename_list.append((file_path, new_name))
        elif args.number:
            rename_list = renamer.number_files(files, args.pattern, args.start)
        elif args.replace:
            old_text, new_text = args.replace
            rename_list = renamer.replace_text(
                files, old_text, new_text, args.case_sensitive
            )

        # 應用前綴/後綴（如果有的話）
        if (args.prefix or args.suffix) and rename_list:
            updated_list = []
            for old_path, new_name in rename_list:
                name = Path(new_name).stem
                ext = Path(new_name).suffix
                name = renamer.add_prefix_suffix(name + ext, args.prefix, args.suffix)
                updated_list.append((old_path, f"{name}{ext}"))
            rename_list = updated_list

        # 執行重新命名
        renamer.execute_rename(rename_list)

    except Exception as e:
        print(f"錯誤: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
