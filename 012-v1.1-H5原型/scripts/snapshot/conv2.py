# 把一次性导出的全文（fig/F_new.json）转成 build3 用的 figma.json
import json
F=json.load(open('fig/F_new.json'))
proto=json.load(open('proto.json'));lab={x['figma'] for x in proto if x['figma']}
fr=[];names={}
for k,v in sorted(F.items(),key=lambda kv:kv[1]['page']):
    b=v['btn'].split(' | ') if v['btn'] else [];ts=[]
    for t in (v['all'].split(' | ') if v['all'] else []):
        if t in b: b.remove(t);ts.append('▣'+t)
        else: ts.append(t)
    fr.append(dict(page=v['page'],id=k,texts=ts))
    if k not in lab: names[k]=v['name']
json.dump(dict(frames=fr,names=names),open('fig/figma.json','w'),ensure_ascii=False,indent=1)
