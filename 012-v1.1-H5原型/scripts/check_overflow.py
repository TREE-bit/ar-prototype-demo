# 过长文案自动检查：python3 scripts/check_overflow.py <zh|en|hi>（先把 registry 解析成 /tmp/pages.json，见交接说明第七节），结果写 /tmp/chk_<lang>.json
import sys, json, asyncio
from playwright.async_api import async_playwright
lang = sys.argv[1]
pages = json.load(open('/tmp/pages.json'))
JS = r"""
() => {
  const out = [];
  const W = window.innerWidth;
  const path = (el) => { const p = []; while (el && el !== document.body) { const par = el.parentElement; p.unshift(el.tagName + (par ? [...par.children].indexOf(el) : '')); el = par; } return p.join('>'); };
  for (const el of document.querySelectorAll('body *')) {
    const tn = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!tn.length) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const range = document.createRange(); const tops = new Set();
    for (const n of tn) { range.selectNodeContents(n); for (const q of range.getClientRects()) if (q.width > 1) tops.add(Math.round(q.top / 4)); }
    const trunc = el.scrollWidth > el.clientWidth + 1 && (cs.textOverflow === 'ellipsis' || cs.overflow === 'hidden' || cs.overflowX === 'hidden');
    const off = r.right > W + 1;
    out.push({ p: path(el), t: el.textContent.trim().slice(0, 90), l: tops.size, tr: trunc, off });
  }
  return out;
}
"""
async def main():
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1)
        for e in pages:
            for k in e['keys']:
                url = f"file:///home/claude/proto/dist/index.html?embed=1&lang={lang}#{e['route']}" + (f"?s={k}" if k else '')
                try:
                    await pg.goto('about:blank'); await pg.goto(url); await pg.wait_for_timeout(700)
                    res[f"{e['no']}|{e['route']}|{k}"] = await pg.evaluate(JS)
                except Exception as ex:
                    res[f"{e['no']}|{e['route']}|{k}"] = str(ex)
        await b.close()
    json.dump(res, open(f'/tmp/chk_{lang}.json', 'w'), ensure_ascii=False)
asyncio.run(main())
