// 在 Figma MCP 的 use_figma 里运行。把 001–025 每个顶层画框的可见文字编进一张临时图片再截图，图片存到本地后用 decode_img.py 还原。
// 比 figma_export.js（传哈希）省很多量，一次就能导全文。临时矩形最后会删掉，不留在文件里。
const L=[];for(const p of figma.root.children){const mm=p.name.match(/^(0\d\d(?:-\d)?)\s/);if(!mm)continue;await p.loadAsync();const frs=p.children.filter(k=>(k.type==='FRAME'||k.type==='GROUP')&&!/^(设计说明|作废)/.test(k.name));
for(const f of frs)for(const t of f.findAll(n=>n.type==='TEXT'))t.characters; // 预热
for(const f of frs){const ts=f.findAll(n=>n.type==='TEXT').filter(t=>{let q=t;while(q&&q!==f){if(q.visible===false||q.name==='状态栏')return false;q=q.parent;}return true;});
ts.sort((a,b)=>(a.absoluteBoundingBox.y-b.absoluteBoundingBox.y)||(a.absoluteBoundingBox.x-b.absoluteBoundingBox.x));const all=[],bt=[],seen=new Set();
for(const t of ts){const s=t.characters.replace(/[\n\u2028]/g,'⏎').replace(/\t/g,' ').trim();if(!s||s==='9:41')continue;let q=t.parent,b=false;while(q&&q!==f){if(q.type==='INSTANCE'){const mc=await q.getMainComponentAsync();if(mc&&mc.parent&&mc.parent.id==='174:593'){b=true;break}}q=q.parent}const k=(b?'1':'0')+s;if(seen.has(k))continue;seen.add(k);all.push(s);if(b)bt.push(s)}
L.push([mm[1],f.id,f.name,bt.join(' | '),all.join(' | ')].join('\t'))}}
const s=L.join('\n');const by=[];for(const ch of s){const c=ch.codePointAt(0);if(c<128)by.push(c);else if(c<2048)by.push(192|c>>6,128|c&63);else if(c<65536)by.push(224|c>>12,128|c>>6&63,128|c&63);else by.push(240|c>>18,128|c>>12&63,128|c>>6&63,128|c&63)}
const u32=v=>[v>>>24&255,v>>>16&255,v>>>8&255,v&255];const n=by.length;const nib=[];for(const x of u32(n))nib.push(x>>4,x&15);for(const x of by)nib.push(x>>4,x&15);while(nib.length%3)nib.push(0);
const W=1000,Hh=Math.ceil(nib.length/3/W);const raw=new Uint8Array(Hh*(W*3+1));let o=0,i=0;for(let y=0;y<Hh;y++){raw[o++]=0;for(let x=0;x<W*3;x++)raw[o++]=(i<nib.length?nib[i++]:0)*16+8}
const crcT=[];for(let k=0;k<256;k++){let c=k;for(let j=0;j<8;j++)c=c&1?0xEDB88320^(c>>>1):c>>>1;crcT[k]=c>>>0}
const crc=a=>{let c=0xFFFFFFFF;for(const b of a)c=crcT[(c^b)&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
let a1=1,b1=0;for(const b of raw){a1=(a1+b)%65521;b1=(b1+a1)%65521}
const z=[0x78,1];for(let q=0;q<raw.length;q+=65535){const l=Math.min(65535,raw.length-q);z.push(q+l>=raw.length?1:0,l&255,l>>8,(~l)&255,(~l>>8)&255);for(let r=0;r<l;r++)z.push(raw[q+r])}z.push(...u32(((b1<<16)>>>0)+a1>>>0));
const ck=(t,d)=>{const b=[...t].map(c=>c.charCodeAt(0)).concat(d);return u32(d.length).concat(b,u32(crc(b)))};
const png=[137,80,78,71,13,10,26,10].concat(ck('IHDR',[...u32(W),...u32(Hh),8,2,0,0,0]),ck('IDAT',z),ck('IEND',[]));
const img=figma.createImage(new Uint8Array(png));const r=figma.createRectangle();figma.currentPage.appendChild(r);r.name='TMP-export';r.resize(W,Hh);r.x=-9000;r.y=-9000;r.fills=[{type:'IMAGE',scaleMode:'FILL',imageHash:img.hash}];
await r.screenshot({scale:1});r.remove();return {frames:L.length,bytes:n}
