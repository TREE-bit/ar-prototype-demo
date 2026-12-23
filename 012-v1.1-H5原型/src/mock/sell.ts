// 003 卖出示意数据（同 Figma 003 画面）
export const available = 36224.26
export const MAX_ONE = 50000 // 单笔上限（后台配置）

export interface Acc { id: string; upi: string; bank: string; proto: 'APP' | 'OTP'; ok: boolean; phone?: string }
export const accTotal = 32
export const accs: Acc[] = [
  { id: 'a1', upi: 'rahul.k@ybl', bank: 'phonepe', proto: 'APP', ok: true },
  { id: 'a2', upi: 'rahul.k@ybl', bank: 'phonepe', proto: 'OTP', ok: true },
  { id: 'a3', upi: '98****1234@paytm', bank: 'paytm', proto: 'OTP', ok: false, phone: '98****1234' },
  { id: 'a8', upi: 'priya.s@ybl', bank: 'phonepe', proto: 'APP', ok: false }, // 断连的 APP 账户（12-17），确认卖出时先去银行 APP 登录
  { id: 'a4', upi: 'amit88@jio', bank: 'jio', proto: 'APP', ok: true },
  { id: 'a5', upi: 'rahul.k@navi', bank: 'navi', proto: 'OTP', ok: true },
  { id: 'a6', upi: '9812****56@ybl', bank: 'phonepe', proto: 'OTP', ok: true },
  { id: 'a7', upi: '98****7788@jio', bank: 'jio', proto: 'OTP', ok: true },
  { id: 'a9', upi: '77****0451@paytm', bank: 'paytm', proto: 'OTP', ok: true },
  { id: 'a10', upi: 'karan.v@jio', bank: 'jio', proto: 'OTP', ok: true },
  // 12-12：MoneyView 账户（断连），演示 ③e-6 连接时多填 4 位 PIN
  { id: 'a11', upi: '98****5521@mvw', bank: 'moneyview', proto: 'OTP', ok: false, phone: '98****5521' },
]

import type { SellInfo } from '@/proto/sellLine'
export interface SellMom extends SellInfo { id: string; amount: string; tone: 'info' | 'neutral' | 'pending' | 'success'; status: string; appeal?: boolean; frozen?: boolean; off?: 'OTP' | 'APP'; detail: string }
// off = 收款账户断连（按协议）。12-16 23:10 定：匹配超时都是因为收款账户断连，按钮是「重新卖出」，点了先重连流水协议（OTP 填验证码 / APP 去银行 APP 登录），连上直接重新匹配；
// 匹配中的断连卖单是「重连 OTP / 重连 APP」。首页、订单、卖出页、详情共用
export type SellAct = 'reOtp' | 'reApp' | 'resell'
export const sellAct = (o: SellMom): SellAct | undefined => (o.status === '匹配超时' ? 'resell' : o.off ? (o.off === 'OTP' ? 'reOtp' : 'reApp') : undefined)
// detail = 卖出详情页的状态 key（003 ③g–③j-4）。和首页「卖出订单 5 笔」同一份数据
const P = '98****1234@paytm'
export const sellOrders: SellMom[] = [
  { id: 'o1', amount: '36,200', tone: 'info', status: '匹配中', appeal: true, frozen: true, sold: '0', mins: 18, done: 0, subs: 7, upi: P, detail: 'matching' },
  { id: 'o2', amount: '12,000', tone: 'info', status: '匹配中', sold: '3,000', mins: 125, done: 1, subs: 3, upi: P, off: 'OTP', detail: 'matching' },
  { id: 'o3', amount: '5,000', tone: 'neutral', status: '匹配超时', sold: '0', mins: 100, done: 0, subs: 0, upi: '9812****56@ybl', off: 'OTP', detail: 'timeoutOtp' },
  { id: 'o4', amount: '20,000', tone: 'pending', status: '超时待完结', sold: '14,000', mins: 350, done: 4, subs: 5, upi: P, detail: 'timeoutEnd' },
  { id: 'o5', amount: '9,900', tone: 'info', status: '匹配中', sold: '2,000', mins: 309, done: 1, subs: 2, upi: 'rahul.k@ybl', off: 'APP', detail: 'matching' },
]
// timeoutApp：匹配超时那笔换成 APP 协议的收款账户（演示「重新卖出」去银行 APP 登录）
export const sellRows = (timeoutApp = false): SellMom[] => sellOrders.map((o) => (timeoutApp && o.status === '匹配超时' ? { ...o, upi: 'rahul.k@ybl', off: 'APP', detail: 'timeout' } : { ...o }))
// 重连成功：匹配超时的直接重新匹配（还是这笔卖单），其他只是恢复连接。返回 Toast 文案
export const reconnected = (o?: SellMom) => { if (!o) return '连接成功'; o.off = undefined; if (o.status !== '匹配超时') return '连接成功'; o.status = '匹配中'; o.tone = 'info'; if (o.detail.startsWith('timeout')) o.detail = 'matching'; return '已重新卖出，正在匹配买家' }
// 12-22 R03：重连成功后，同一收款账户下能恢复的匹配超时卖单一起重新匹配。left = 还没卖出的数量（进行中的子单不演示）
const num = (v: string) => Number(v.replace(/,/g, ''))
export const resumable = (rows: SellMom[], upi?: string) => rows.filter((o) => o.upi === upi && o.status === '匹配超时')
export const leftOf = (rows: { amount: string; sold: string }[]) => rows.reduce((a, o) => a + num(o.amount) - num(o.sold), 0)
export const reconnectAll = (rows: SellMom[], o?: SellMom): [string, ...number[]] => {
  const n = o ? resumable(rows, o.upi).length : 0
  if (o) rows.filter((x) => x.upi === o.upi && x.off).forEach(reconnected)
  return n > 1 ? ['{n} 笔卖单已重新卖出，正在匹配买家', n] : [n ? '已重新卖出，正在匹配买家' : '连接成功']
}
// 进页自动弹重连（?s=autoRe）的示意：同一个账户有 2 笔匹配超时
export const autoReRows = (): SellMom[] => sellRows().map((o) => (o.id === 'o2' || o.id === 'o3' ? { ...o, upi: P, off: 'OTP', status: '匹配超时', tone: 'neutral', detail: 'timeoutOtp' } : o))
// 点「重新卖出」弹出的说明（APP 协议）
export const isResell = (o?: SellMom) => o?.status === '匹配超时'
// 我卖出的 · 历史母单。12-16：已完成 / 部分成功 / 失败都能进详情（里面可能有冻结的子单）
export const sellHistory: SellMom[] = [
  { id: 'h1', amount: '36,000', tone: 'success', status: '已完成', sold: '36,000', mins: 192, done: 4, subs: 4, upi: P, detail: 'endedDone' },
  { id: 'h2', amount: '20,000', tone: 'pending', status: '部分成功', frozen: true, sold: '14,000', mins: 380, done: 4, subs: 6, upi: P, detail: 'endedFrozen' },
  { id: 'h3', amount: '8,000', tone: 'neutral', status: '失败', sold: '0', mins: 120, done: 0, subs: 0, upi: P, detail: 'endedFail' },
]

// 12-16 16:55：往前几天的历史母单（上滑到底加载；?s=sellMore 直接显示）。只有今天写「今天 · 」
export const sellHistoryMore: { key: string; label: [string, ...(string | number)[]]; rows: SellMom[] }[] = [
  { key: '11-28', label: ['{n}-{n} 周六', 11, 28], rows: [
    { id: 'h4', amount: '15,000', tone: 'success', status: '已完成', sold: '15,000', mins: 106, done: 3, subs: 3, upi: P, detail: 'endedDone' },
    { id: 'h5', amount: '6,000', tone: 'neutral', status: '失败', sold: '0', mins: 90, done: 0, subs: 1, upi: P, detail: 'endedFail' },
  ] },
  { key: '11-27', label: ['{n}-{n} 周五', 11, 27], rows: [
    { id: 'h6', amount: '30,000', tone: 'success', status: '已完成', sold: '30,000', mins: 248, done: 5, subs: 6, upi: P, detail: 'endedDone' },
    { id: 'h7', amount: '10,000', tone: 'pending', status: '部分成功', frozen: true, sold: '4,000', mins: 320, done: 2, subs: 4, upi: P, detail: 'endedFrozen' },
    { id: 'h8', amount: '8,000', tone: 'success', status: '已完成', sold: '8,000', mins: 125, done: 2, subs: 2, upi: 'rahul.k@ybl', detail: 'endedDone' },
  ] },
  { key: '11-26', label: ['{n}-{n} 周四', 11, 26], rows: [
    { id: 'h9', amount: '12,000', tone: 'success', status: '已完成', sold: '12,000', mins: 210, done: 3, subs: 4, upi: P, detail: 'endedDone' },
  ] },
]

export const notices = ['必须保证 OTP / APP 正常连接才可以卖出', 'PhonePe 和 Paytm 可能因为您在其他账号登录而导致 AR Wallet 断连', '若 OTP / APP 协议断连，请务必返回重连并操作「重新卖出」']
export const splits = [
  { k: 'fast', name: '快速到账方案', rec: true, n: '1–2 笔', time: '5–10 分钟', gain: '100 ARB' },
  { k: 'max', name: '收益最大化方案', n: '5–8 笔', time: '10–15 分钟', gain: '200–400 ARB' },
]
