// 卖单的两行说明，首页 / 订单 / 卖出页同一套（12-16）。
// 第 1 行：已卖出金额 · 卖出时长（进行中 = 当前时间 − 创建时间；已结束 = 结束时间 − 创建时间）
// 第 2 行：已卖笔数 / 撮合笔数 · 收款账户（撮合笔数 = 全部状态的子单，含超时、取消、失败）
import { t } from './i18n'
import { durKey } from './fmt'
export interface SellInfo { sold: string; mins: number; done: number; subs: number; upi: string }
export const sellLine1 = (o: SellInfo, passed = 0) => t('已卖出 {n} · 时长 {n}', o.sold, t(...durKey(o.mins + passed)))
export const sellLine2 = (o: SellInfo) => t('已卖 {n}/{n} 笔 · {upi}', o.done, o.subs, o.upi)
