import en from '@/locales/en.json'
import hi from '@/locales/hi.json'
import extra from '@/locales/extra.json'
import { proto } from './store'

// 文案 key = 中文原文（含 {n}/{upi}/{phone} 等占位符），与「文案表」一致；
// 英文 / 印地语来自文案表机翻初稿（scripts/xlsx2locale.py 生成）。找不到译文时显示中文。
const DICT: Record<string, Record<string, string>> = { en: { ...extra.en, ...en }, hi: { ...extra.hi, ...hi } }
export function t(key: string, ...args: (string | number)[]): string {
  const lang = proto.lang
  // key 里「##」后面是用途（同一句中文要两种译法时拆 key），不显示出来
  const base = key.split('##')[0]
  let s = lang === 'zh' ? base : (DICT[lang][key] ?? DICT[lang][base] ?? base)
  if (lang !== 'zh' && s === '—' && key !== '—') return '' // 文案表里「—」= 该语言不需要这个词（如量词「个」「张」）
  // 参数按中文原文里占位符出现的顺序给；译文语序不同时，按占位符名字对号入座（同名的按先后）
  const RX = /\{(n|upi|phone|id|name|code|hint|platform|app|addr)\}/g
  const q: Record<string, (string | number)[]> = {}
  let i = 0
  for (const m of key.matchAll(RX)) { if (i < args.length) (q[m[1]] ||= []).push(args[i++]) }
  return s.replace(RX, (m, nm: string) => (q[nm]?.length ? String(q[nm].shift()) : m))
}
