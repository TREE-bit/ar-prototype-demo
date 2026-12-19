// 012 收款账户共用：最近使用文案、按银行替换文案里的示例银行名
import { t } from '@/proto/i18n'
import type { Used } from '@/mock/collection'

export function usedText(u: Used) {
  if (u.k === 'today') return t('最近使用 今天 {n}', u.v!)
  if (u.k === 'yday') return t('最近使用 昨天 {n}', u.v!)
  if (u.k === 'date') { const [m, d] = u.d!.split('-'); return t('最近使用 {n}-{n} {n}', m, d, u.v!) }
  if (u.k === 'just') return t('刚刚添加')
  return t('还没有使用过')
}
// 文案表里的示例银行名（PhonePe / Jio / MobiKwik）换成实际银行
export function bt(key: string, bank: string, ...args: (string | number)[]) {
  return t(key, ...args).replace(/PhonePe|MobiKwik|\bJio\b/g, bank)
}
// +91 98765 43210 → 前 2 位 / 后 4 位（用于 {n}****{n}）
export function maskParts(phone: string): [string, string] {
  const d = phone.replace(/\D/g, '').slice(-10)
  return [d.slice(0, 2), d.slice(-4)]
}
export function fmtPhone(raw: string) {
  const d = raw.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').slice(0, 10)
  return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : ''
}
