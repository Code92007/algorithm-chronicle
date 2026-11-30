#!/usr/bin/env python3
"""Create a portable static site; no dependency installation or network needed."""
from pathlib import Path
import json
import shutil

ROOT = Path(__file__).resolve().parents[1]
for path in (ROOT / 'data/pig-names').glob('*.json'):
    record = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(record.get('remark'), str) or len(record['remark'].strip()) > 40:
        raise SystemExit(f'{path.name}: remark 必须是最多 40 字的字符串，空字符串表示使用图名。')
target = ROOT / '_site'
if target.exists():
    shutil.rmtree(target)
target.mkdir()
for folder in ['assets', 'data']:
    shutil.copytree(ROOT / folder, target / folder, dirs_exist_ok=True)
shutil.copy2(ROOT / 'index.html', target / 'index.html')
(target / '.nojekyll').touch()
print(f'Built static site: {target}')
