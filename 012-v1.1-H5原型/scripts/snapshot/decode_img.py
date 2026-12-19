# 把 figma_export_img.js 出的图片还原成文字：python3 decode_img.py <图片路径> → fig/F_new.json
import sys,json
from PIL import Image
b=Image.open(sys.argv[1]).convert('RGB').tobytes();nb=[x>>4 for x in b]
by=bytes((nb[i]<<4)|nb[i+1] for i in range(0,len(nb)-1,2));n=int.from_bytes(by[:4],'big');F={}
for l in by[4:4+n].decode('utf-8').split('\n'):
    p,i,nm,bt,al=l.split('\t');F[i]=dict(page=p,id=i,name=nm,btn=bt,all=al)
json.dump(F,open('fig/F_new.json','w'),ensure_ascii=False);print(len(F))
