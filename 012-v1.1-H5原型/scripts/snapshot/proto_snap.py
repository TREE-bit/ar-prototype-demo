import re, json, asyncio
from playwright.async_api import async_playwright
src=open('/home/claude/p17/src/proto/registry.ts').read()
items=[]
import sys
ONLY=sys.argv[1:]  # 只跑这几页时传页面编号
for m in re.finditer(r"no: '([^']+)', name: '([^']*)', route: '([^']+)'(.*?)(?=\n  \{\s*no: |\Z)", src, re.S):
    no,name,route,body=m.groups()
    items.append(dict(no=no,page=name,route=route,state='',label='默认',figma=''))
    for k,l,rest in re.findall(r"\{ key: '([^']+)', label: '([^']*)'([^}]*)\}", body):
        f=re.search(r"figma: '([^']+)'",rest)
        items.append(dict(no=no,page=name,route=route,state=k,label=l,figma=f.group(1).replace('-',':') if f else ''))
JS='''() => {
 const vis=e=>{const r=e.getBoundingClientRect(); const s=getComputedStyle(e); return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.opacity!=='0'};
 const root=document.body; // 弹框用 teleport 挂在 body 下，不能只读 #app
 const texts=[]; const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n; while(n=w.nextNode()){const t=n.textContent.replace(/\\s+/g,' ').trim(); if(!t) continue; const p=n.parentElement; if(!p||['SCRIPT','STYLE','NOSCRIPT'].includes(p.tagName)||!vis(p)) continue; if(texts[texts.length-1]!==t) texts.push(t);}
 for(const e of root.querySelectorAll('input,textarea')){ if(!vis(e)) continue; for(const v of [e.value||e.placeholder]){const t=(v||'').replace(/\\s+/g,' ').trim(); if(t&&!texts.includes(t)) texts.push(t);} }
 const btn=[]; for(const e of root.querySelectorAll('*')){ if(!vis(e)) continue; const tag=e.tagName; const cp=getComputedStyle(e).cursor==='pointer'; if(!(tag==='BUTTON'||tag==='A'||e.getAttribute('role')==='button'||cp)) continue; if(e.parentElement&&e.parentElement.closest('button,a,[role=button]')&&tag!=='BUTTON') continue; const t=(e.innerText||e.getAttribute('aria-label')||'').replace(/\\s+/g,' ').trim(); if(t&&t.length<40&&!btn.includes(t)) btn.push(t);}
 return {texts,btn};
}'''
if ONLY: items=[i for i in items if i['no'] in ONLY]
N=3
async def one(b,its,res):
    pg=await b.new_page()
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:80]))
    for i,it in its:
        r=it['route']+(('?s='+it['state']) if it['state'] else '')
        # 每个状态都从干净环境打开：清掉上一个状态留下的端、语言（12-17 改，原来会串）
        await pg.goto('file:///home/claude/p17/dist/index.html?embed=1&lang=zh&end=h5#'+r); await pg.evaluate('localStorage.clear();sessionStorage.clear()'); await pg.reload(); await pg.wait_for_timeout(700)
        d=await pg.evaluate(JS)
        it2=dict(it); it2['texts']=[t for t in d['texts'] if t not in ('9:41',)]; it2['buttons']=d['btn']; it2['errors']=errs[:]; errs.clear()
        res[i]=it2
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); res={}; L=list(enumerate(items))
        ctx=[await b.new_context(viewport={'width':390,'height':844}) for _ in range(N)]
        await asyncio.gather(*[one(c,L[k::N],res) for k,c in enumerate(ctx)])
        out=[res[i] for i in range(len(items))]
        json.dump(out,open('/home/claude/snap/proto2.json','w'),ensure_ascii=False,indent=1)
        print(len(out), sum(len(x['texts']) for x in out))
        await b.close()
asyncio.run(main())
