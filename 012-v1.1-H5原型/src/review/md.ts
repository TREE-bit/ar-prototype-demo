// PRD 用的 Markdown 只有：front matter、# / ## / ### 标题、表格、- / 1. 列表（可缩进）、> 引用、---、**粗体**、~~删除线~~、`代码`、[链接](url)。
// 不引第三方库，按段落切成「## 一节一块」，评审页按节折叠。
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export function inline(s: string) {
  const codes: string[] = []
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`)
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/~~([^~]+)~~/g, '<s>$1</s>')
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`)
}
const cells = (l: string) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, '|')))

function block(lines: string[]) {
  const out: string[] = []; let i = 0
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    if (/^###\s/.test(l)) { out.push(`<h3>${inline(l.replace(/^###\s+/, ''))}</h3>`); i++; continue }
    if (/^####\s/.test(l)) { out.push(`<h4>${inline(l.replace(/^####\s+/, ''))}</h4>`); i++; continue }
    if (/^---+\s*$/.test(l)) { out.push('<hr>'); i++; continue }
    if (/^\s*\|/.test(l)) {
      const t: string[] = []; while (i < lines.length && /^\s*\|/.test(lines[i])) t.push(lines[i++])
      const head = cells(t[0]); const body = t.slice(/^\s*\|[\s:|-]+\|?\s*$/.test(t[1] || '') ? 2 : 1)
      out.push(`<div class="md-tw"><table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    if (/^>\s?/.test(l)) { const q: string[] = []; while (i < lines.length && /^>\s?/.test(lines[i])) q.push(inline(lines[i++].replace(/^>\s?/, ''))); out.push(`<blockquote>${q.join('<br>')}</blockquote>`); continue }
    if (/^\s*([-*]|\d+\.)\s/.test(l)) {
      const items: string[] = []
      while (i < lines.length && /^\s*([-*]|\d+\.)\s/.test(lines[i])) { const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/)!; items.push(`<li class="${m[1].length >= 2 ? 'sub' : ''}${/\d/.test(m[2]) ? ' ol' : ''}"${/\d/.test(m[2]) ? ` data-n="${m[2]}"` : ''}>${inline(m[3])}</li>`); i++ }
      out.push(`<ul>${items.join('')}</ul>`); continue
    }
    const p: string[] = []; while (i < lines.length && lines[i].trim() && !/^(#{3,4}\s|>|\s*\||---+\s*$|\s*([-*]|\d+\.)\s)/.test(lines[i])) p.push(inline(lines[i++]))
    out.push(`<p>${p.join('<br>')}</p>`)
  }
  return out.join('')
}

export interface PrdDoc { meta: Record<string, string>; title: string; intro: string; sections: { h: string; html: string }[] }
export function parsePrd(md: string): PrdDoc {
  let lines = md.replace(/\r/g, '').split('\n'); const meta: Record<string, string> = {}
  if (lines[0]?.trim() === '---') { const e = lines.indexOf('---', 1); for (const l of lines.slice(1, e)) { const m = l.match(/^([^:]+):\s*(.*)$/); if (m) meta[m[1].trim()] = m[2] } lines = lines.slice(e + 1) }
  let title = ''; const pre: string[] = []; const sections: { h: string; body: string[] }[] = []
  for (const l of lines) {
    if (/^#\s/.test(l)) { title = l.replace(/^#\s+/, ''); continue }
    if (/^##\s/.test(l)) { sections.push({ h: l.replace(/^##\s+/, ''), body: [] }); continue }
    if (sections.length) sections[sections.length - 1].body.push(l); else pre.push(l)
  }
  return { meta, title, intro: block(pre), sections: sections.map((s) => ({ h: s.h, html: block(s.body) })) }
}
