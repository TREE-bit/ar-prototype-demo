"""把原型用到、文案表里没有的文案补进文案表（插在该页最后一条后面，编号顺延，备注「原型补充」）。
用法：python3 scripts/add_copy.py <文案表.xlsx> <页面编号如 002> <rows.json：[[中, 英, 印地], ...]>"""
import sys, json, copy, re, openpyxl
f, page, rows_file = sys.argv[1], sys.argv[2], sys.argv[3]
rows = json.load(open(rows_file, encoding='utf-8'))
wb = openpyxl.load_workbook(f); ws = wb['文案表']
existing = {r[2].value for r in ws.iter_rows(min_row=2)}
rows = [r for r in rows if r[0] not in existing]
if not rows: print('nothing to add'); sys.exit()
idx = [i for i, r in enumerate(ws.iter_rows(min_row=1), start=1) if r[1].value == page]
last = max(idx) if idx else ws.max_row
nums = [int(re.sub(r'\D', '', str(ws.cell(i, 1).value)[-3:]) or 0) for i in idx] or [0]
ws.insert_rows(last + 1, len(rows))
for k, (zh, en, hi) in enumerate(rows):
    i = last + 1 + k
    vals = [f'p{page}_{max(nums) + 1 + k:03d}', page, zh, en, hi, '机翻初稿', '原型补充（Figma 定稿有 / 原型交互需要，文案表缺）']
    for c, v in enumerate(vals, start=1):
        cell = ws.cell(i, c, v); src = ws.cell(last, c)
        if src.has_style: cell._style = copy.copy(src._style)
wb.save(f); print('added', len(rows))
