// 从 Figma 读画面规格的只读脚本（在 Figma MCP 的 use_figma 里运行，不改 Figma）。
// 用法：把 ROOT 换成画面节点 ID（如 '180:1094'），整段贴进 use_figma，返回紧凑的规格文本：
//   F/FR 帧  T 文字  I 组件实例  RE 矩形；
//   x,y 宽x高；AL:V/H gap 间距 p 上,右,下,左 对齐；bg 填充色；bd 描边色/粗细；r 圆角；fxD 阴影 x,y,模糊,颜色@透明度
//   文字："内容" 字体(N=Noto Sans SC, R=Roboto)-字重 字号/行高 颜色
// 弹层画面只看遮罩以上的部分：把「状态栏 / 内容 / NavBar / TabBar」当背景跳过即可。
const ROOT = '180:1094'
const root = await figma.getNodeByIdAsync(ROOT)
let pg = root; while (pg.type !== 'PAGE') pg = pg.parent
await figma.setCurrentPageAsync(pg)
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
const paint = (ps) => { if (!ps || ps === figma.mixed || !ps.length) return ''; return ps.filter((p) => p.visible !== false).map((p) => p.type === 'SOLID' ? hex(p.color) + (p.opacity < 1 ? '@' + Math.round(p.opacity * 100) : '') : p.type).join('+') }
const r = (n) => Math.round(n * 10) / 10
const lines = []
const al = (n) => (!('layoutMode' in n) || n.layoutMode === 'NONE') ? '' : ` AL:${n.layoutMode[0]} gap${n.itemSpacing} p${n.paddingTop},${n.paddingRight},${n.paddingBottom},${n.paddingLeft} ${n.primaryAxisAlignItems[0]}${n.counterAxisAlignItems[0]}`
function deco(n) {
  let s = ''; const f = paint(n.fills); if (f) s += ' bg' + f
  const st = paint(n.strokes); if (st) s += ` bd${st}/${n.strokeWeight === figma.mixed ? 'm' : n.strokeWeight}`
  if ('cornerRadius' in n && n.cornerRadius) s += ' r' + (n.cornerRadius === figma.mixed ? [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join(',') : n.cornerRadius)
  if (n.effects && n.effects.length) s += ' fx' + n.effects.filter((e) => e.visible).map((e) => e.type[0] + `${e.offset ? e.offset.x + ',' + e.offset.y : ''},${e.radius}${e.color ? ',' + hex(e.color) + '@' + Math.round(e.color.a * 100) : ''}`).join(';')
  if (n.opacity < 1) s += ' op' + r(n.opacity)
  return s
}
function txt(n) {
  const segs = n.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'lineHeight'])
  const u = [...new Set(segs.map((g) => `${g.fontName.family.replace('Noto Sans SC', 'N').replace('Roboto', 'R')}-${g.fontName.style} ${g.fontSize}/${g.lineHeight.unit === 'PIXELS' ? g.lineHeight.value : 'a'} ${paint(g.fills)}`))]
  return `"${n.characters.replace(/\n/g, '⏎')}" ${u.join(' | ')}${n.textAlignHorizontal !== 'LEFT' ? ' ' + n.textAlignHorizontal[0] : ''}`
}
function walk(n, d) {
  if (n.visible === false) return
  const ind = ' '.repeat(d); const g = `${r(n.x)},${r(n.y)} ${r(n.width)}x${r(n.height)}`
  if (n.type === 'TEXT') { lines.push(`${ind}T ${g} ${txt(n)}`); return }
  if (n.type === 'INSTANCE') {
    const mc = n.mainComponent
    const nm = mc ? (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name + '[' + mc.name + ']' : mc.name) : '?'
    const texts = n.findAll((x) => x.type === 'TEXT' && x.visible).map((x) => x.characters.replace(/\n/g, '⏎')).slice(0, 14)
    lines.push(`${ind}I ${g} ${nm}${deco(n)} :: ${texts.join(' · ')}`)
    if (n.children && n.height > 60 && !/Icon|Button|Tag|Chip|SegItem|Logo|NavBar|TabBar|NumKeypad|OtpInput/.test(nm)) n.children.forEach((c) => walk(c, d + 1))
    return
  }
  if (['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'LINE', 'ELLIPSE', 'POLYGON'].includes(n.type)) { lines.push(`${ind}${n.type.slice(0, 2)} ${g} ${n.name}${deco(n)}`); return }
  lines.push(`${ind}${n.type.slice(0, 2)} ${g} ${n.name}${al(n)}${deco(n)}`)
  if ('children' in n) n.children.forEach((c) => walk(c, d + 1))
}
walk(root, 0)
return lines.join('\n')
