import json,openpyxl,re
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
B='/home/claude/n17/UIUX/002 v1.1 开发前影响评估/'
P=json.load(open('proto.json'));F=json.load(open('fig/F_new.json'))
reg=json.load(open('/tmp/reg.json'))
assert len(P)==sum(len(p['states'])+1 for p in reg),(len(P),sum(len(p['states'])+1 for p in reg))
bad=re.compile(r'[\x00-\x08\x0b\x0c\x0e-\x1f]');J=lambda l:bad.sub('',' | '.join(l))
hdr=Font(bold=True,color='FFFFFF');fill=PatternFill('solid',fgColor='1F2633');wrap=Alignment(wrap_text=True,vertical='top')
def book(title,head,rows,widths,notes,out):
    wb=openpyxl.Workbook();ws=wb.active;ws.title=title;ws.append(head)
    for c in ws[1]: c.font=hdr;c.fill=fill;c.alignment=Alignment(vertical='center',wrap_text=True)
    for r in rows:
        ws.append(r)
        for c in ws[ws.max_row]:
            c.alignment=wrap
            if isinstance(c.value,str):
                assert len(c.value)<32767
                if c.value[:1]=='=': c.data_type='s'
    for i,w in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=w
    ws.freeze_panes='A2';ws.auto_filter.ref=ws.dimensions
    n=wb.create_sheet('说明')
    for l in notes: n.append([l])
    n.column_dimensions['A'].width=120
    for r in n.iter_rows():
        for c in r: c.alignment=wrap
    wb.save('out/'+out)
old=[r for r in openpyxl.load_workbook(B+'原型快照.xlsx')['原型状态'].iter_rows(values_only=True,min_row=2)]
ok={(r[2],r[3]) for r in old};nk={(x['route'],x['state'] or '（默认）') for x in P}
err=sum(1 for x in P if x['errors'])
book('原型状态',['页面编号','页面','路由','状态 key','状态名','对应 Figma 画框 id','文字条数','可点的按钮 / 链接','页面上看到的全部文字（按出现顺序）'],
 [[x['no'],x['page'],x['route'],x['state'] or '（默认）',x['label'],x['figma'],len(x['texts']),J(x['buttons']),J(x['texts'])] for x in P],[8,14,18,14,36,13,8,40,120],
 ['原型快照 · 2026-12-17 22:10 更新（上一版 2026-12-16）','来源：UIUX/001 v1.1 H5原型Demo（12-17 21:08 版，APP 收银台去掉更换账户之后），用脚本把 registry.ts 里每个页面的每个状态逐个打开，记录屏幕上实际显示的文字和可点元素。',f'共 {len(P)} 个状态（含每页默认状态），打开时报错 {err} 个。',f'比 12-16 版：新增 {len(nk-ok)} 个状态，去掉 {len(ok-nk)} 个。','「可点的按钮 / 链接」= 按钮、链接和鼠标手型的元素，长于 40 字的不记。','重新生成：在云端环境跑 proto_snap.py，步骤见 001 v1.1 H5原型Demo/scripts/snapshot/README.md。'],'原型快照.xlsx')
lab={};used=set()
for x in P:
    if x['figma']: used.add(x['figma']);lab.setdefault(x['figma'],x['label'])
pn={p['no'][:3]:p['name'] for p in reg if len(p['no'])==3};pn.update({'000':'开发入口','003-1':'卖出母单详情','005-1':'买入订单详情、申诉材料','005-2':'卖出子单详情','012-1':'UPI 自助解禁'})
fo={r[2] for r in openpyxl.load_workbook(B+'Figma快照.xlsx')['Figma画框'].iter_rows(values_only=True,min_row=2)}
R=[]
for k,v in sorted(F.items(),key=lambda kv:kv[1]['page']):
    a=v['all'].split(' | ') if v['all'] else []
    R.append([v['page'],pn.get(v['page'],''),k,lab.get(k) or v['name'],'是' if k in used else '否',len(a),bad.sub('',v['btn']),bad.sub('',v['all'])])
miss=[x for x in P if x['figma'] and x['figma'] not in F]
book('Figma画框',['页面编号','页面','画框 id','画框名','原型有对应状态','文字条数','按钮（Button 组件）','画框里的全部文字（从上到下，同一画框内去重）'],R,[8,14,13,40,10,8,36,120],
 ['Figma 快照 · 2026-12-17 22:10 更新（上一版 2026-12-16）','来源：Figma ARWallet-gold-ui，001–025 每页顶层画框，这次加上了分出来的 003-1、005-1、005-2、012-1 四页（不含「设计说明」、归档区和标「作废」的画框），只记可见文字图层，隐藏图层和状态栏 9:41 不算。',f'共 {len(F)} 个画框。',f'比 12-16 版：新增 {len(set(F)-fo)} 个画框，去掉 {len(fo-set(F))} 个（删除、归档，或换成了新画框）。','画框名：原型登记表里有对应状态的，用原型的状态名；没有对应的，用 Figma 里的画框名。','按钮 = 用 v11/Button 组件做的按钮；自己画的按钮不会标出来。']+([f"原型登记的画框在 Figma 里找不到：{'；'.join(x['no']+' '+x['label']+'（'+x['figma']+'）' for x in miss)}。"] if miss else []),'Figma快照.xlsx')
print(len(P),err,'新增',len(nk-ok),'去掉',len(ok-nk),sorted(ok-nk)); print(len(F),len(set(F)-fo),len(fo-set(F)),[ (x['no'],x['state'],x['figma']) for x in miss])
print('空文字的状态',[(x['no'],x['state']) for x in P if len(x['texts'])<3]); print([r[2:4] for r in R if r[4]=='否'])
for r in (x for x in P if x['no']=='021' and x['state'] in('app','appPay','')): print(r['state'],r['buttons'])
print('含更换的APP收银台', [x['state'] for x in P if x['no']=='021' and x['state'].startswith('app') and '更换' in x['buttons']], '⑮-32' in str(P), '⑮-32' in str(F))
