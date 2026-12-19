"""改文案表里已有条目的英文 / 印地语译文（收尾：缩短过长译文）。
用法：python3 scripts/update_copy.py <文案表.xlsx> <fix.json：{"中文原文": ["英文或 null", "印地语或 null"], ...}>
null = 这一列不改。改过的行备注后面加「· 12-10 收尾缩短译文」。"""
import sys, json, openpyxl
f, fix_file = sys.argv[1], sys.argv[2]
fix = json.load(open(fix_file, encoding='utf-8'))
wb = openpyxl.load_workbook(f); ws = wb['文案表']
done = set()
for r in ws.iter_rows(min_row=2):
    zh = r[2].value
    if zh in fix:
        en, hi = fix[zh]
        if en is not None: r[3].value = en
        if hi is not None: r[4].value = hi
        note = r[6].value or ''
        if '12-10 收尾缩短译文' not in note: r[6].value = (note + ' · ' if note else '') + '12-10 收尾缩短译文'
        done.add(zh)
wb.save(f)
miss = [k for k in fix if k not in done]
print('updated', len(done), 'missing', miss)
