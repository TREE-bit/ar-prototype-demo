// 023 USDT 买入示意数据（单笔上限 10,000、各网络汇率都是示意值，以后台配置为准）
export const MIN = 100 // 各网络最低额里最小的那个，后台下发（12-22 P1-R24），100 是示意
export const MAX = 10000
export const NETS = [
  { k: 'TRC20', name: 'USDT-TRC20', chain: 'Tron 网络', rate: 91, icon: 'trx', min: 100 },
  { k: 'BEP20', name: 'USDT-BEP20', chain: 'BNB Smart Chain', rate: 89, icon: 'bnb', min: 100 },
]
// 12-22：默认选上次成功用的网络（后端返回），没有就选第一个可用的
export const LAST_NET = 'TRC20'
// 12-25（同线上 #1116）：快捷数量、奖励都由后台配，没配就不显示；这里是示意
export const QUICK = [100, 500, 1000, 5000]
export const REWARD = 1 // %
export const TOP_RATE = Math.max(...NETS.map((n) => n.rate))
// 状态 → 颜色 / 详情状态（线上「支付过期」v1.1 统一叫「支付超时」）
export const ST: Record<string, { tone: string; to: string }> = {
  等待转账: { tone: 'pending', to: '/order/cashier?s=usdt' },
  确认中: { tone: 'info', to: '/usdt/detail?s=u4' },
  人工审核: { tone: 'pending', to: '/usdt/detail?s=u9' },
  已完成: { tone: 'success', to: '/usdt/detail?s=u5' },
  支付超时: { tone: 'gray', to: '/usdt/detail?s=u8' },
  购买失败: { tone: 'danger', to: '/usdt/detail?s=u6' },
}
export type Rec = { usdt: number; net: string; st: string; at: string; no: string }
const R = (usdt: number, net: string, st: string, at: string, no: string): Rec => ({ usdt, net, st, at, no })
export const RECORDS: { md: string; label?: string; rows: Rec[] }[] = [
  { md: '12-08', label: 'today', rows: [R(100, 'TRC20', '等待转账', '2026-12-08 21:10', 'MR32324848484'), R(100, 'TRC20', '确认中', '2026-12-08 20:45', 'MR32324848479')] },
  { md: '12-05', rows: [R(100, 'TRC20', '已完成', '2026-12-05 14:32', 'MR32324848460'), R(100, 'BEP20', '支付超时', '2026-12-05 10:05', 'MR32324848452')] },
  { md: '12-03', rows: [R(100, 'TRC20', '购买失败', '2026-12-03 11:20', 'MR32324848431')] },
  { md: '12-01', rows: [R(500, 'TRC20', '已完成', '2026-12-01 18:12', 'MR32324848420'), R(200, 'BEP20', '已完成', '2026-12-01 15:40', 'MR32324848416'), R(100, 'TRC20', '人工审核', '2026-12-01 12:03', 'MR32324848411'), R(300, 'TRC20', '已完成', '2026-12-01 09:31', 'MR32324848405'), R(100, 'TRC20', '支付超时', '2026-12-01 08:10', 'MR32324848401')] },
  { md: '11-28', rows: [R(250, 'TRC20', '已完成', '2026-11-28 20:02', 'MR32324848388'), R(100, 'BEP20', '已完成', '2026-11-28 16:22', 'MR32324848380'), R(1000, 'TRC20', '已完成', '2026-11-28 11:05', 'MR32324848372')] },
]
// 买入页「最近 2 条」
export const RECENT: Rec[] = [R(100, 'TRC20', '等待转账', '2026-12-03 11:20', 'MR32324848484'), R(250, 'TRC20', '已完成', '2026-12-03 11:20', 'MR32324848471')]
