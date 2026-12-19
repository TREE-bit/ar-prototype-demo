// 006 权益 / 任务 / 邀请 的示意数据（升级条件、福利、任务内容都是示意值，见 Figma 设计说明）
import lv0 from '@/assets/level/lv0.webp'
import lv1 from '@/assets/level/lv1.webp'
import lv2 from '@/assets/level/lv2.webp'
import lv3 from '@/assets/level/lv3.webp'
import lv4 from '@/assets/level/lv4.webp'
import lv5 from '@/assets/level/lv5.webp'
import lv6 from '@/assets/level/lv6.webp'
import lv7 from '@/assets/level/lv7.webp'
import lv8 from '@/assets/level/lv8.webp'
import lv9 from '@/assets/level/lv9.webp'
import lv10 from '@/assets/level/lv10.webp'
import bg0 from '@/assets/level/bg0.webp'
import bg1 from '@/assets/level/bg1.webp'
import bg2 from '@/assets/level/bg2.webp'
import bg4 from '@/assets/level/bg4.webp'
import bg6 from '@/assets/level/bg6.webp'
import bg8 from '@/assets/level/bg8.webp'

// 徽章素材里的「LV8」字已抹掉，等级字由页面叠加（Figma 部分变体的字写错了）
export const BADGE = [lv0, lv1, lv2, lv3, lv4, lv5, lv6, lv7, lv8, lv9, lv10]
const BGS = [bg0, bg1, bg2, bg2, bg4, bg4, bg6, bg6, bg8, bg8, bg8]
// 等级主色（LV 大字、路线、进度条）/ 徽章字色
const INK = ['#7A4E00', '#8E3A1C', '#244E86', '#244E86', '#7E4A0C', '#7E4A0C', '#0B6763', '#0B6763', '#4F2FA0', '#4F2FA0', '#4F2FA0']
const BADGE_INK = ['#B97207', '#CD5613', '#3473DE', '#3473DE', '#BD6B34', '#BD6B34', '#0BA79E', '#0BA79E', '#7F40D7', '#7F40D7', '#7F40D7']
export const lvBg = (lv: number) => BGS[lv]
export const lvInk = (lv: number) => INK[lv]
export const lvBadgeInk = (lv: number) => BADGE_INK[lv]

// 升到第 i 级的条件：有效交易额 / 买入成功次数 / 卖出成功次数
export const NEED = [
  [0, 0, 0], [100, 1, 1], [500, 1, 1], [1000, 2, 1], [2000, 3, 1], [5000, 5, 2],
  [10000, 8, 3], [20000, 10, 5], [50000, 15, 8], [100000, 20, 10], [200000, 30, 15],
]
// 单次买入上限（ARB）
export const LIMIT = [10000, 50000, 100000, 500000, 1000000, 2000000, 3000000, 5000000, 8000000, 10000000, 20000000]

export type Task = {
  id: string; name: [string, ...(string | number)[]]; icon: 'rocket' | 'buy' | 'sell' | 'user'; once?: boolean
  reward: number; cur: number; total: number; claimed?: boolean; btn: string; to: string; hint?: string
}
const T = (id: string, name: Task['name'], icon: Task['icon'], reward: number, cur: number, total: number, btn: string, to: string, more: Partial<Task> = {}): Task =>
  ({ id, name, icon, reward, cur, total, btn, to, ...more })

// 任务清单 = 后台「任务管理」里启用、且不是蚂蚁专属的任务（12-17 按后台截图）：现在只有买入引导、卖出引导，各 +1 ARB，一次性。按后台排序从小到大
export const tasksFor = (s: string): Task[] => {
  const buy = T('gbuy', ['买入引导'], 'rocket', 1, 1, 1, '看引导', 'guide', { once: true })
  const sell = T('gsell', ['卖出引导'], 'rocket', 1, 1, 1, '看引导', 'guide', { once: true })
  if (s === 'lv0' || s === 'vipLock') { buy.cur = 0; sell.cur = 0 }
  if (['claimed', 'done', 'isVip', 'quick'].includes(s)) { buy.claimed = true; sell.claimed = true }
  if (s === 'lv8') buy.claimed = true
  return [buy, sell]
}

// 每个场景：等级、三项当前值、实名、VIP 卡状态（12-12 去掉降级提醒：等级只升不降）
export type Scene = { lv: number; val: number[]; warn?: boolean; kyc: boolean; vip: 'lock' | 'apply' | 'vip'; sum: number }
export const sceneFor = (s: string): Scene => {
  if (s === 'lv0' || s === 'vipLock') return { lv: 0, val: [0, 0, 0], kyc: false, vip: 'lock', sum: 0 }
  if (s === 'lv8') return { lv: 8, val: [62500, 16, 9], kyc: true, vip: 'apply', sum: 1 }
  if (s === 'done') return { lv: 3, val: [1800, 3, 1], kyc: true, vip: 'apply', sum: 2 }
  return { lv: 3, val: [1500, 2, 1], kyc: s !== 'noKyc', vip: s === 'isVip' ? 'vip' : 'apply', sum: s === 'isVip' ? 60 : s === 'claimed' || s === 'quick' ? 2 : 0 }
}

// ⑤j VIP 任务 = 后台的蚂蚁专属任务（12-17 按后台截图，启用 7 个）：邀请 N 位新用户，每位完成 500 交易额。进度 = 达标人数，7 个一起累计
export type VipTask = { n: number; need: number; reward: number; claimed?: boolean; lock?: number }
export const VIP_OK = 3 // 已达标的新用户人数（示意）
export const VIP_TASKS: VipTask[] = ([[1, 58], [3, 128], [5, 138], [10, 348], [20, 728], [50, 2238], [100, 3948]] as [number, number][])
  .map(([n, reward]) => ({ n, reward, need: 500, claimed: n === 1 }))

// ⑤k 奖励记录（只算任务奖励）
export const REWARD_LOG = [
  { md: '12-07', label: 'today', rows: [
    { name: ['卖出引导'], icon: 'rocket', kind: '新手任务', at: '16:20', amt: 1 },
    { name: ['买入引导'], icon: 'rocket', kind: '新手任务', at: '15:02', amt: 1 },
  ] },
  { md: '12-06', label: 'yday', rows: [
    { name: ['邀请 {n} 位新用户', 1], icon: 'g-user-plus', kind: 'VIP 任务', at: '20:41', amt: 58 },
  ] },
] as { md: string; label: string; rows: { name: [string, ...(string | number)[]]; icon: string; kind: string; at: string; amt: number }[] }[]
