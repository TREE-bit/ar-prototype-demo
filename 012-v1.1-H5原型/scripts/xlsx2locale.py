"""把 UIUX/000 Claude-Design-System/05-任务/AR-Wallet-v1.1-文案表-机翻初稿.xlsx 转成 src/locales/{en,hi}.json
用法：python3 scripts/xlsx2locale.py <xlsx 路径>
key = 中文原文（含 {n} 等占位符），value = 译文。"""
import json, sys, openpyxl, os
src = sys.argv[1] if len(sys.argv) > 1 else '../000 Claude-Design-System/05-任务/AR-Wallet-v1.1-文案表-机翻初稿.xlsx'
ws = openpyxl.load_workbook(src, read_only=True)['文案表']
en, hi = {}, {}
for i, row in enumerate(ws.iter_rows(values_only=True)):
    if i == 0 or not row[2]:
        continue
    zh = str(row[2]).strip()
    if row[3]: en.setdefault(zh, str(row[3]).strip())
    if row[4]: hi.setdefault(zh, str(row[4]).strip())
out = os.path.join(os.path.dirname(__file__), '..', 'src', 'locales')
for name, d in (('en', en), ('hi', hi)):
    with open(os.path.join(out, name + '.json'), 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=0)
print('en', len(en), 'hi', len(hi))
