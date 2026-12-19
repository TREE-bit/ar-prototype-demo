import json,re,openpyxl
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
proto=json.load(open('proto.json'))
F=json.load(open('fig/figma.json')); frames={f['id']:f for f in F['frames']}; names=F['names']
reg=open('/home/claude/p17/src/proto/registry.ts',encoding='utf-8').read()
# figma frame name: registry label of first state pointing to it, else names
lab={}
for x in proto:
    if x['figma'] and x['figma'] not in lab: lab[x['figma']]=x['label']
def fname(fid): return names.get(fid) or lab.get(fid,'')
N=lambda s:re.sub(r'[\s⏎·,，。:：、（）()「」\'"’‘“”]','',s.replace('▣','')).lower()
CHROME=None
# chrome strings: appear in >40% of proto states
from collections import Counter
cnt=Counter(t for x in proto for t in set(x['texts']))
chrome={t for t,c in cnt.items() if c>len(proto)*0.4}
def cmp(ptexts,pbtn,ftexts):
    pj=N(''.join(ptexts)); fj=N(''.join(ftexts))
    only_f=[t for t in ftexts if N(t) and N(t) not in pj]
    only_p=[t for t in ptexts if N(t) and t not in chrome and N(t) not in fj]
    fb={t[1:] for t in ftexts if t.startswith('▣')}
    pb=set(pbtn)
    bf=[b for b in fb if N(b) and not any(N(b)==N(x) or N(b) in N(x) for x in pb)]
    bp=[b for b in pb if b in only_p]  # 整行可点的卡片不算按钮差异
    tot=len([t for t in ftexts if N(t)]) or 1
    return only_p,only_f,bp,bf,round(100*(1-len(only_f)/tot))
hdr=Font(bold=True,color='FFFFFF'); fill=PatternFill('solid',fgColor='1F2633'); wrap=Alignment(wrap_text=True,vertical='top')
def sheet(ws,head,rows,widths):
    ws.append(head)
    for c in ws[1]: c.font=hdr; c.fill=fill; c.alignment=Alignment(vertical='center',wrap_text=True)
    for r in rows: ws.append(r)
    for i,w in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment=wrap
    ws.freeze_panes='A2'; ws.auto_filter.ref=ws.dimensions
J=lambda l:' | '.join(l)
pnames={x['no'][:3]:x['page'] for x in proto if len(x['no'])==3}
used={x['figma'] for x in proto if x['figma']}
# 3 对照表
pairs=[];nofig=[];badfig=[]
for x in proto:
    if not x['figma']:
        if x['state']: nofig.append(x)
        continue
    f=frames.get(x['figma'])
    if not f: badfig.append(x);continue
    op,of,bp,bf,sim=cmp(x['texts'],x['buttons'],f['texts'])
    pairs.append([x['no'],x['page'],x['state'],x['label'],x['figma'],fname(x['figma']) if x['figma'] in names else '',sim,len(op)+len(of),J(op),J([t.lstrip('▣') for t in of]),J(bp),J(bf)])
pairs.sort(key=lambda r:(r[0],-r[7]))
orph=[f for f in F['frames'] if f['id'] not in used]
summary=[]
for no in sorted({x['no'][:3] for x in proto}):
    ps=[p for p in pairs if p[0][:3]==no]
    summary.append([no,pnames.get(no,''),sum(1 for x in proto if x['no'][:3]==no and x['state']),sum(1 for f in F['frames'] if f['page'][:3]==no),len(ps),sum(1 for p in ps if p[7]==0),sum(1 for p in ps if p[7]>0),sum(1 for x in nofig if x['no'][:3]==no),sum(1 for f in orph if f['page'][:3]==no)])
# ---- 差异类型（12-17 加）：去掉数字、标点后再比中文，分出哪些真的要看
M=lambda s:re.sub(r'[\d\s⏎·,，。.:：、（）()「」\'"’‘“”*₹+\-–—…▾▴›%/#]','',s.replace('▣','')).lower()
zh=lambda t:len(re.findall(r'[\u4e00-\u9fff]',t))>=2
# 要看的差异：人工逐条核对过（12-17）。[编号, 谁改, 页面, 状态 key 列表, 差在哪, 建议, 程度]
LOOK=[
 ['Figma','012',['reOtp','reOtpPass','reOtpErr','reOtpExp','reOtpSendFail','reOtpVerFail','reApp','reAppNo','reAppFail','reAppInstall'],'⑤-16 重连弹框 10 张，弹框背后画的是首页；这些弹框是在收款账户页点出来的','背景换成收款账户页（OTP 栏 / APP 栏）','中'],
 ['Figma','005-2',['h9'],'④h-9 卖出子单支付超时：Figma 进度是 4 步（停在「买家付款」），原型是 2 步（已匹配 → 支付超时）','改成 2 步，跟买入订单 ④g-8 支付超时的画法一致','中'],
 ['Figma','009',['locked'],'③-8 密码已锁定：弹框背后还写着「支付密码错误，还可以输入 2 次」，和弹框说的「不能再输」矛盾','去掉背景里这句红字','中'],
 ['Figma','002',['upi','upiInput','upiLow'],'UPI 栏目列表：原型有「只能整单买入」的挂单，Figma 全部画框都没画过','在 ②h 补一条「只能整单买入」的挂单','中'],
 ['Figma','001 / 002 / 005-1b',['grabPay','buyPay','payOff','payIphone','payOtpLimit','payNoApp','connect'],'选付款账户列表底部：原型写「展开全部（还有 22 项）」，Figma 多数画框只写「展开全部」，只有 1110:7817 写了数量','Figma 统一成带数量的写法','低'],
 ['Figma','005-1b',['full','connect','connectOtp','connectOther','connectOtherOk'],'④i-3、④i-5～④i-8：背景是「重新提交材料」页，原型演示的是第一次「发起申诉」','首次申诉用「发起申诉 / 提交申诉」做背景，或另外注明这是补材料','低'],
 ['Figma','007',['confirm','kycTomorrow'],'①-5、①-11 弹框背后还是没拍完的步骤（自拍、录制中）；能点「提交认证」时应该已经录好视频','背景换成「已录好人脸视频」','低'],
 ['Figma','014',['all','type','date'],'⑦-1～⑦-3 列表：原型有一条带「复核中 · 系统正在复核，请稍等」的账变，Figma 只在 884:25250 画了','可以不补；要补就在 ⑦-1 加一条','低'],
 ['Figma','025',['lang'],'⑲-6 切换语言：背景登录页少了底部「遇到问题？客服中心」，其他登录页画框有','背景补上这一行','低'],
 ['原型','009',['set','mismatch','change','smsErr','forgot'],'数字键盘弹起时，原型把「确认设置 / 确认修改 / 确认重设」按钮藏了，Figma 一直显示','跟 Figma：键盘弹起时按钮也显示（没填完置灰）','中'],
 ['原型','012-2',['pin'],'⑤-12a 先输支付密码：密码还没输，背景就写「已验证支付密码 · 填完验证码即可添加」，还露出了验证码格','跟 Figma：验证前背景只有手机号，底部写「验证支付密码后填手机号和短信验证码」','中'],
 ['原型','005-2',['h6'],'④h-6 申诉中：已经有「联系客服」大按钮，下面又有一行「遇到问题？联系客服」，重复','跟 Figma：去掉下面那行','中'],
 ['原型','013',['changeOld','changeOldErr'],'③-1、③-2 更换邮箱第 1 步：多了「更换成功后，新旧邮箱都会收到…」（Figma 只在第 2 步写）；③-1 键盘弹起时「下一步」按钮被藏了','跟 Figma：第 1 步去掉这句，「下一步」一直显示','低'],
 ['原型','012-2',['smsPass'],'⑤-12c Money View / Slice：提示里少了「Money View / Slice 还要填 Passcode。」','跟 Figma 补上这句','低'],
 ['定一个','015',['reOtp','reOtpErr','reOtpExp','reOtpSendFail','reOtpVerFail'],'⑨-13 重连 OTP 说明：原型比 Figma 多「验证码已发送到 +91 …，填满 6 位自动重连」；短信发送失败时两边整句都不一样','建议用原型的写法（说清了发到哪、填满自动连），Figma 跟着改','低'],
]
look={}
for i,l in enumerate(LOOK,1):
    for no in l[1].split(' / '):
        for k in l[2]: look.setdefault((no,k),[]).append(i)
usedby={}
for x in proto:
    if x['figma'] in frames: usedby.setdefault(x['figma'],[]).append(x)
best={}
for p in pairs:
    b=best.get(p[4])
    if b is None or p[7]<b[7]: best[p[4]]=p
kinds=Counter(); hit=set()
for p in pairs:
    x=next(q for q in usedby[p[4]] if q['no']==p[0] and q['state']==p[2]); f=frames[p[4]]
    pj=M(''.join(x['texts']));fj=M(''.join(f['texts']))
    real=[t for t in f['texts'] if zh(t) and M(t) and M(t) not in pj]+[t for t in x['texts'] if zh(t) and M(t) and M(t) not in fj]
    ids=look.get((p[0],p[2]))
    if ids: k='要看 · 第 '+'、'.join(map(str,ids))+' 条'; hit.add((p[0],p[2]))
    elif p[7]==0: k='一致'
    elif not real: k='只有示例数据不同'
    elif best[p[4]] is not p or f['page'][:3]!=p[0][:3]: k='借用画框'
    else: k='背景或示例内容不同'
    kinds[k[:2] if k.startswith('要看') else k]+=1; p.insert(8,k)
assert set(look)-{k for k in look if k not in {(x['no'],x['state']) for x in proto}}<=hit,set(look)-hit
print(dict(kinds))
wb=openpyxl.Workbook(); ws=wb.active; ws.title='总览'
sheet(ws,['页面','名称','原型状态数','Figma 画框数','已配对','两边文字一致','有差异','原型有、没对应画框','Figma 有、原型没用到'],summary,[8,16,10,10,8,10,8,14,14])
ws=wb.create_sheet('要看的差异')
P2={(x['no'],x['state']):x for x in proto}
rows=[]
for i,l in enumerate(LOOK,1):
    st=[P2[(no,k)] for k in l[2] for no in l[1].split(' / ') if (no,k) in P2]
    rows.append([i,l[0],l[5],l[1],l[3],l[4],'、'.join(dict.fromkeys(x['state'] for x in st)),'、'.join(dict.fromkeys(x['figma'] for x in st)),''])
sheet(ws,['序号','改哪边','重要程度','页面编号','差在哪','建议','原型状态 key','Figma 画框 id','你的决定'],rows,[6,9,9,12,60,48,30,30,18])
ws=wb.create_sheet('逐个状态对比')
sheet(ws,['页面编号','页面','状态 key','状态名','Figma 画框 id','Figma 画框名（原型没登记名时）','文字吻合度 %','差异条数','差异类型','只在原型里的文字','只在 Figma 里的文字','只在原型里的按钮','只在 Figma 里的按钮'],pairs,[8,12,12,34,12,20,8,8,20,50,50,26,26])
for row in ws.iter_rows(min_row=2):
    if str(row[8].value).startswith('要看'): row[7].fill=row[8].fill=PatternFill('solid',fgColor='FFF2CC')
ws=wb.create_sheet('原型有、Figma没有')
sheet(ws,['页面编号','页面','状态 key','状态名','情况'],[[x['no'],x['page'],x['state'],x['label'],'原型没登记 Figma id'] for x in nofig]+[[x['no'],x['page'],x['state'],x['label'],f"登记的 Figma id {x['figma']} 在 Figma 里找不到"] for x in badfig],[8,14,14,50,40])
ws=wb.create_sheet('Figma有、原型没用到')
sheet(ws,['页面编号','画框 id','画框名','文字条数','画框里的文字（前 200 字）'],[[f['page'],f['id'],fname(f['id']),len(f['texts']),J(f['texts'])[:200]] for f in orph],[8,12,44,8,100])
ws=wb.create_sheet('说明')
for l in ['原型 vs Figma 对照表 · 2026-12-17 22:10 更新（上一版 2026-12-16）',f'配对规则：原型 registry.ts 里每个状态登记了 Figma 画框 id，按 id 配对；共 {len(pairs)} 对。总览按 3 位编号合计：003-1 算在 003，005-1、005-2 算在 005，012-1 算在 012。','「只在原型里的文字」：原型页面上有、Figma 画框里找不到的文字（已去掉每页都有的底部导航等通用文字）。','「只在 Figma 里的文字」：Figma 画框里有、原型页面上找不到的文字。','弹框里的文字也算在内（12-15 修好，之前漏读弹框）。判断时忽略空格和标点，一段文字被拆成几段显示也算找得到（按整页文字拼起来比）。','吻合度 = Figma 画框里能在原型找到的文字占比。差异条数为 0 = 两边文字一致。','注意：示例数据（金额、单号、时间、手机号）两边常常故意不同，这类差异多数不用改；重点看说明文案、按钮文字、提示语。','差异条数只数文字，不重复数按钮；按钮列只认 Figma 里用 v11/Button 组件做的按钮，仅作参考。','差异类型（12-17 加）：「一致」两边文字一样；「只有示例数据不同」只差金额、单号、占位字；「借用画框」几个状态共用一张画框（样式相同，文字本来就不同）；「背景或示例内容不同」弹框背后的页面或列表示例不一样，逐条看过，不用改；「要看」见「要看的差异」表的对应序号。','12-17 修了原型快照脚本的 2 处误差：① 每个状态都从干净环境打开（原来会带上前一个状态的 APP 端设置，15 个状态漏了「还没装？去下载」）；② 输入框填了内容就不再记占位字。','重新生成：原型用 snap/proto_snap.py 逐状态打开记录；Figma 用 use_figma 脚本导出文字哈希，脚本和步骤见 001 v1.1 H5原型Demo/scripts/snapshot。']: ws.append([l])
ws.column_dimensions['A'].width=130
wb.save('out/原型与Figma对照表.xlsx')
print(len(pairs),len(nofig),len(badfig),len(orph))
print(sum(1 for p in pairs if p[7]==0))

json.dump(dict(pairs=pairs,nofig=[(x['no'],x['state'],x['label']) for x in nofig],orph=[(f['page'],f['id'],fname(f['id'])) for f in orph],summary=summary),open('cmp.json','w'),ensure_ascii=False)
