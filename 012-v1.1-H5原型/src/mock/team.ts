// 010 团队中心示意数据（Figma 010 ④-1 / ④-2，数值为示意，后台下发）
export interface Member { uid: string; real: boolean; date: string; sub?: number; up?: string; amt: number; isNew?: boolean }

export const TEAM = {
  code: 'ARBN1JU', total: 1284.5, today: 36.2,
  days: ['12-01', '12-02', '12-03', '12-04', '12-05', '12-06'], bars: [30, 35, 27, 45, 42, 47, 52], sum7: 182.6, avg7: 26.09,
  parts: [{ k: '返佣奖励', v: 388.79, p: 30, c: '#FFC40B' }, { k: '买入奖励', v: 512.3, p: 40, c: '#2F78E8' }, { k: '卖出奖励', v: 383.41, p: 30, c: '#17A05A' }],
  members: 42, todayNew: 2, verified: 28, monthRebate: 216.4,
}

const L1_FIG: Member[] = [
  { uid: '381207', real: true, date: '2026-12-01', sub: 0, amt: 0, isNew: true },
  { uid: '380955', real: false, date: '2026-11-30', sub: 0, amt: 0, isNew: true },
  { uid: '374632', real: true, date: '2026-11-21', sub: 3, amt: 16.5 },
  { uid: '371018', real: true, date: '2026-11-12', sub: 8, amt: 128.4 },
  { uid: '366420', real: false, date: '2026-11-02', sub: 1, amt: 2.3 },
]
// 其余 7 个 1 级成员（上滑加载出来）
const L1_MORE: Member[] = [
  ['362118', true, '2026-10-28', 4, 36.8], ['358804', true, '2026-10-19', 6, 52.1], ['355230', false, '2026-10-11', 0, 0.6],
  ['351967', true, '2026-10-03', 2, 21.45], ['348402', true, '2026-09-24', 5, 44.9], ['344751', false, '2026-09-15', 1, 1.2],
  ['340096', true, '2026-09-02', 1, 8.3],
].map(([uid, real, date, sub, amt]) => ({ uid, real, date, sub, amt }) as Member)
export const L1: Member[] = [...L1_FIG, ...L1_MORE]

const L2_FIG: Member[] = [
  { uid: '352211', real: true, date: '2026-11-18', up: '371018', amt: 42.6 },
  { uid: '359870', real: false, date: '2026-11-25', up: '374632', amt: 18.2 },
  { uid: '360144', real: true, date: '2026-11-26', up: '371018', amt: 9.75 },
  { uid: '361502', real: true, date: '2026-11-27', up: '374632', amt: 3.1 },
]
// 其余 26 个 2 级成员（确定性生成，带来返佣都小于 3.10）
const UPS = ['371018', '374632', '362118', '358804', '348402', '366420']
const L2_MORE: Member[] = Array.from({ length: 26 }, (_, i) => ({
  uid: String(363000 + i * 731), real: i % 3 !== 1, date: `2026-${i < 14 ? 11 : 10}-${String(28 - (i % 14) * 2).padStart(2, '0')}`,
  up: UPS[i % UPS.length], amt: Math.round((3 - i * 0.11) * 100) / 100,
}))
export const L2: Member[] = [...L2_FIG, ...L2_MORE]
