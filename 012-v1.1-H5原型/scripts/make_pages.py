"""从 src/proto/registry.ts 解析出全部页面状态，写 /tmp/pages.json，给 check_overflow.py 用。
用法：python3 scripts/make_pages.py（在项目根目录运行）"""
import re, json
s = open('src/proto/registry.ts', encoding='utf-8').read()
out = []
for m in re.finditer(r"no: '([^']+)'[^\n]*?route: '([^']+)'", s):
    nxt = s.find("no: '", m.end()); block = s[m.end(): nxt if nxt > 0 else len(s)]
    st = block.find('states:')
    keys = re.findall(r"\{ key: '([^']+)'", block[st:]) if st >= 0 else []
    out.append({'no': m.group(1), 'route': m.group(2), 'keys': keys or ['']})
json.dump(out, open('/tmp/pages.json', 'w'), ensure_ascii=False)
print(len(out), 'pages,', sum(len(o['keys']) for o in out), 'states')
