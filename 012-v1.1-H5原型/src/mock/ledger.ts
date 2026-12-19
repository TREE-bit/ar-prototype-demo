// 014 账变记录：线上 20 种 + 12-15 新增 3 种（人工冻结、解冻、任务奖励）= 23 种，名称照线上客户端文案 + 示意数据（Figma 014 ⑦-1）
// tone = 图标配色（方案 B 按业务着色）；dir = 收支归类（12-15 按「账变收支枚举」表）：
//   in 收入（深金 +）/ out 支出（墨色 −）/ freeze 冻结（灰色，计入支出）/ none 不计入（灰色，筛「收入」「支出」时不出现）
// 13 金额错误退回同线上并入「退回」；4 人工上分、7 人工下分、23 欠费下分、26/27 奖励卡冻结 / 解冻、28 欠费下分退回同线上不展示
export type Tone = 'buy' | 'sell' | 'reward' | 'ink' | 'gray'
export type Dir = 'in' | 'out' | 'freeze' | 'none'
export const TYPES: Record<string, { icon: string; tone: Tone; dir: Dir }> = {
  '买入': { icon: 'ledger-buy-in', tone: 'buy', dir: 'in' },
  '卖出': { icon: 'ledger-sell-out', tone: 'sell', dir: 'out' },
  'USDT 买入': { icon: 'ledger-usdt', tone: 'ink', dir: 'in' },
  '买入奖励': { icon: 'ledger-buy-reward', tone: 'buy', dir: 'in' },
  '卖出奖励': { icon: 'ledger-sell-reward', tone: 'sell', dir: 'in' },
  '退回': { icon: 'ledger-sell-refund', tone: 'sell', dir: 'in' },
  '支付': { icon: 'ledger-scan-out', tone: 'ink', dir: 'out' },
  '到账': { icon: 'ledger-scan-in', tone: 'ink', dir: 'in' },
  '余额退回': { icon: 'ledger-sell-refund', tone: 'gray', dir: 'out' }, // 12-15 更正：会员余额退回给商户，算支出
  '买入返佣': { icon: 'ledger-rebate', tone: 'reward', dir: 'in' },
  '卖出返佣': { icon: 'ledger-rebate', tone: 'reward', dir: 'in' },
  '提现成功': { icon: 'ledger-scan-out', tone: 'ink', dir: 'out' },
  '提现退回': { icon: 'ledger-sell-refund', tone: 'ink', dir: 'in' },
  'USDT 充值奖励': { icon: 'ledger-task-reward', tone: 'reward', dir: 'in' },
  '奖励卡卖出': { icon: 'ledger-sell-out', tone: 'sell', dir: 'none' }, // 12-15：不动钱包余额，不计入收支
  '奖励卡退回': { icon: 'ledger-sell-refund', tone: 'sell', dir: 'none' },
  '冻结': { icon: 'ledger-freeze', tone: 'gray', dir: 'freeze' },
  '额外奖励': { icon: 'ledger-task-reward', tone: 'reward', dir: 'in' },
  '单笔买入固定奖励': { icon: 'ledger-buy-reward', tone: 'buy', dir: 'in' },
  '单笔卖出固定奖励': { icon: 'ledger-sell-reward', tone: 'sell', dir: 'in' },
  // 12-15 新增展示（线上交易记录查不到）
  '人工冻结': { icon: 'ledger-freeze', tone: 'gray', dir: 'freeze' },
  '解冻': { icon: 'ledger-unfreeze', tone: 'gray', dir: 'in' },
  '任务奖励': { icon: 'ledger-task-reward', tone: 'reward', dir: 'in' },
}
export const TYPE_NAMES = Object.keys(TYPES)

// sub：统一「单号 · 时间」（12-16 K2-317：成员 UID、任务名、网络、转给谁都不显示）
// fr = 冻结记录的处理结果（12-11 I #31，线上 frozenOrderStatus 1–4）：1 复核中 / 2 已扣除 / 3 处理失败 / 4 已解冻；没有 = 未发起解冻，不显示
export interface Entry { type: string; amt: number; sub: [string, ...(string | number)[]]; fr?: 1 | 2 | 3 | 4 }
export const FROZEN_RESULT: Record<number, [string, string, string]> = {
  1: ['info', '复核中', '系统正在复核，请稍等'],
  2: ['neutral', '已扣除', '系统复核到你已收到这笔钱，资金已扣除'],
  3: ['danger', '处理失败', 'OTP 协议断连导致处理失败，请联系客服'],
  4: ['success', '已解冻', '资金已解冻，回到可用余额'],
}
export interface Day { md: string; label?: 'today' | 'yday'; rows: Entry[] }
const O = '2026120100231', S = 'S20261201088'
// frozen ⑦-6：4 种处理结果放在一起看
export const FROZEN_ROWS: Entry[] = ([[1, 8000, 1, '11:20'], [2, 5000, 2, '12:20'], [3, 2000, 3, '13:20'], [4, 500, 4, '14:20']] as const).map(([i, n, fr, at]) => ({ type: '冻结', amt: -n, sub: ['{id} · {n}', 'S2026120108' + i, at], fr }))
export const DEC: Day[] = [
  { md: '12-01', label: 'today', rows: [
    { type: '买入', amt: 16000, sub: ['{id} · {n}', O, '14:32'] },
    { type: '买入奖励', amt: 480, sub: ['{id} · {n}', O, '14:32'] },
    { type: '卖出', amt: -36200, sub: ['{id} · {n}', S, '11:05'] },
    { type: '冻结', amt: -500, sub: ['{id} · {n}', S, '10:20'], fr: 1 },
    { type: '买入返佣', amt: 52.3, sub: ['{id} · {n}', 'T20260331', '09:12'] },
    { type: 'USDT 买入', amt: 9100, sub: ['{id} · {n}', 'T20260332', '08:40'] },
  ] },
  { md: '11-30', label: 'yday', rows: [
    { type: '退回', amt: 2000, sub: ['{id} · {n}', 'T20260333', '22:18'] },
    { type: '余额退回', amt: -500, sub: ['{id} · {n}', 'S20261128032', '21:00'] },
    { type: '支付', amt: -1000, sub: ['{id} · {n}', 'T20260334', '16:45'] },
    { type: '额外奖励', amt: 20, sub: ['{id} · {n}', 'T20260335', '10:02'] },
    { type: '任务奖励', amt: 30, sub: ['{id} · {n}', 'T20260336', '09:58'] },
    { type: '解冻', amt: 200, sub: ['{id} · {n}', 'T20260337', '09:40'] },
    { type: '人工冻结', amt: -200, sub: ['{id} · {n}', 'T20260338', '08:15'] },
  ] },
  { md: '11-29', rows: [
    { type: '卖出奖励', amt: 120, sub: ['{id} · {n}', 'S20261129017', '21:40'] },
    { type: '卖出', amt: -12000, sub: ['{id} · {n}', 'S20261129017', '21:38'] },
    { type: '单笔卖出固定奖励', amt: 15, sub: ['{id} · {n}', 'S20261129017', '21:38'] },
    { type: '到账', amt: 3000, sub: ['{id} · {n}', 'T20260339', '19:05'] },
    { type: '买入奖励', amt: 60, sub: ['{id} · {n}', '2026112900188', '17:22'] },
    { type: '买入', amt: 6000, sub: ['{id} · {n}', '2026112900188', '17:22'] },
    { type: '单笔买入固定奖励', amt: 10, sub: ['{id} · {n}', '2026112900188', '17:22'] },
    { type: '卖出返佣', amt: 18.6, sub: ['{id} · {n}', 'T20260340', '15:10'] },
    { type: '奖励卡卖出', amt: -500, sub: ['{id} · {n}', 'S20261129009', '13:02'] },
    { type: '奖励卡退回', amt: 500, sub: ['{id} · {n}', 'S20261129009', '12:40'] },
    { type: 'USDT 充值奖励', amt: 45.5, sub: ['{id} · {n}', 'T20260341', '10:16'] },
    { type: '额外奖励', amt: 10, sub: ['{id} · {n}', 'T20260342', '09:30'] },
  ] },
  { md: '11-28', rows: [
    { type: '买入', amt: 8000, sub: ['{id} · {n}', '2026112800342', '22:05'] },
    { type: '卖出', amt: -5000, sub: ['{id} · {n}', 'S20261128032', '20:48'] },
    { type: '冻结', amt: -300, sub: ['{id} · {n}', 'S20261128032', '18:30'], fr: 4 },
    { type: '支付', amt: -800, sub: ['{id} · {n}', 'T20260343', '16:02'] },
    { type: '到账', amt: 1200, sub: ['{id} · {n}', 'T20260344', '14:21'] },
    { type: '买入返佣', amt: 12.4, sub: ['{id} · {n}', 'T20260345', '12:44'] },
    { type: '提现退回', amt: 2000, sub: ['{id} · {n}', 'T20260346', '10:17'] },
    { type: '提现成功', amt: -2000, sub: ['{id} · {n}', 'T20260347', '09:55'] },
  ] },
]
// 上滑加载出来的更早记录
export const MORE: Day[] = [
  { md: '11-27', rows: [
    { type: '买入', amt: 3000, sub: ['{id} · {n}', '2026112700871', '20:11'] },
    { type: '买入奖励', amt: 30, sub: ['{id} · {n}', '2026112700871', '20:11'] },
    { type: '卖出', amt: -4000, sub: ['{id} · {n}', 'S20261127044', '15:36'] },
    { type: '卖出奖励', amt: 40, sub: ['{id} · {n}', 'S20261127044', '15:36'] },
  ] },
]
