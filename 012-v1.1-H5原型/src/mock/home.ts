// 001 首页示意数据（与 Figma 001 画面一致；后台下发的值见 06-开发资源/v1.1-后台下发与示意值清单.md）
export const asset = { total: '25,163,581.21', rate: 91, available: 36224.26 }

export const phone = '+91 98****3210'

import type { SellInfo } from '@/proto/sellLine'
import { BUY_TODO, type Tx } from './orders'
type Tone = 'pending' | 'info' | 'danger' | 'neutral'
export interface BuyOrder { id: string; amount: string; sub: Tx; tag: [Tone, string]; countdown?: number; action?: ['primary' | 'secondary' | 'soft', string, string]; open?: boolean }
// 12-22（P1-R11）：和订单页「需要你处理」同一份数据（线上也是同一个接口），首页笔数、订单页笔数、底部角标才对得上
// sub = [文案 key, 参数…]；action = [按钮样式, 文案, 去向，「A|B」= 先进 A 再进 B]；open = 默认展开（12-16：只有「去支付」「OTP 确认到账」展开，其他收起）；没有 action = 只需等待
const TONE: Record<string, Tone> = { 待支付: 'pending', 申诉中: 'pending', 确认超时: 'danger', 确认中: 'info' }
export const buyOrders: BuyOrder[] = BUY_TODO.map((o, i) => ({ id: 'b' + i, amount: o.amt, sub: o.sub, tag: [TONE[o.tag], o.tag], countdown: o.cd, action: o.act && [o.act[1] as 'primary' | 'secondary', o.act[0], o.act[2]], open: !!o.act && ['去支付', 'OTP 确认到账'].includes(o.act[0]) }))

// resell = 匹配超时（收款账户一定是断连的），按钮是「重新卖出」，点了先重连
export interface SellOrder extends SellInfo { id: string; amount: string; proto: 'APP' | 'OTP'; disconnected: boolean; appeal?: boolean; frozen?: boolean; resell?: boolean; tag: [Tone, string] }
// sold = 已卖出数量；mins = 打开页面时离创建过了多少分钟（示意，按 11-29 15:10 算）；done / subs = 已卖笔数 / 撮合笔数（全部状态）
// 12-12（K 复核 D01）：首页「待你处理 · 卖出」改按母单（跟线上和订单页「我卖出的」一致）；只放进行中的母单
// 12-16：首页的卡只能展开 / 收起操作按钮，不进卖出详情
const P = '98****1234@paytm'
export const sellOrders: SellOrder[] = [
  { id: 's1', amount: '12,000', proto: 'OTP', disconnected: true, sold: '3,000', mins: 125, done: 1, subs: 3, upi: P, tag: ['info', '匹配中'] },
  { id: 's2', amount: '36,200', proto: 'OTP', disconnected: false, appeal: true, frozen: true, sold: '0', mins: 18, done: 0, subs: 7, upi: P, tag: ['info', '匹配中'] },
  { id: 's3', amount: '5,000', proto: 'OTP', disconnected: true, resell: true, sold: '0', mins: 100, done: 0, subs: 0, upi: '9812****56@ybl', tag: ['neutral', '匹配超时'] },
  { id: 's4', amount: '20,000', proto: 'APP', disconnected: false, sold: '14,000', mins: 350, done: 4, subs: 5, upi: P, tag: ['pending', '超时待完结'] },
  { id: 's5', amount: '9,900', proto: 'APP', disconnected: true, sold: '2,000', mins: 309, done: 1, subs: 2, upi: 'rahul.k@ybl', tag: ['info', '匹配中'] },
]

// 智能抢单金额档（后台下发 5–10 档，hot = 火爆）
export const grabRanges = [
  { min: 100, max: 500 }, { min: 500, max: 1000 }, { min: 1000, max: 2000, hot: true }, { min: 2000, max: 5000, hot: true },
  { min: 5000, max: 10000 }, { min: 10000, max: 20000 }, { min: 20000, max: 30000 }, { min: 30000, max: 50000 },
]
