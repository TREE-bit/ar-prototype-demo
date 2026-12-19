// 011 站内信示意数据（Figma 011 ⑪c）。reactive：消息中心已读后，首页 / 我的铃铛和「消息中心」角标同步减少
import { computed, reactive } from 'vue'
export type Cat = '交易' | '账户' | '平台'
export interface Msg { id: string; cat: Cat; title: string; time: [string, ...(string | number)[]]; full: string; body: [string, ...(string | number)[]]; read: boolean; no?: string }
export const MSGS = reactive<Msg[]>([
  { id: 'm1', cat: '交易', title: '卖出子单已到账', time: ['16:52'], full: '2026-12-01 16:52:08', body: ['你卖出的 {n} ARB 已到账，子单号 {id}。', '1,000', 'S2026120100812'], no: 'S2026120100812', read: false },
  { id: 'm2', cat: '账户', title: '已开启自动交易', time: ['16:37'], full: '2026-12-01 16:37:41', body: ['你已在客户端手动开启自动交易。系统自动开启时不会发送这条通知。'], read: false },
  { id: 'm3', cat: '账户', title: '平台关联已解除', time: ['15:30'], full: '2026-12-01 15:30:12', body: ['你已取消与该商户的关联。可前往关联平台管理查看当前关联。'], read: false },
  { id: 'm4', cat: '平台', title: '周末充值活动提醒', time: ['10:00'], full: '2026-11-28 10:00:03', body: ['本周日 {n} 前完成充值即可获得周末奖励。充值成功后，奖励会记入账户。同一账户只能领取一次，奖励以平台最终公布为准。', '23:59'], read: false },
  { id: 'm5', cat: '账户', title: '已关闭自动交易', time: ['09:44'], full: '2026-12-01 09:44:20', body: ['你已在客户端手动关闭自动交易。在安全中心关闭时不会发送这条通知。'], read: false },
  { id: 'm6', cat: '交易', title: '买入订单已完成', time: ['昨天 {n}', '18:40'], full: '2026-11-30 18:40:55', body: ['你买入的 {n} ARB 已到账，可在订单页查看详情。', '2,000'], read: true },
  { id: 'm7', cat: '账户', title: '邮箱更换成功', time: ['昨天 {n}', '13:16'], full: '2026-11-30 13:16:02', body: ['邮箱已更换成功。如果不是你本人操作，请尽快检查账户安全。'], read: true },
  { id: 'm8', cat: '平台', title: '节日运营活动', time: ['11-30 08:00'], full: '2026-11-30 08:00:00', body: ['节日活动通知已送达。活动奖励会在消息进入消息中心后记入账户。'], read: false },
])
export const unread = computed(() => MSGS.filter((m) => !m.read).length)
// 新消息（⑪e 顶部横幅）
export const NEW_MSG: Msg = { id: 'm0', cat: '账户', title: '商户通道恢复通知', time: ['现在'], full: '2026-12-01 17:02:30', body: ['你关联商户的支付通道已恢复，可以继续卖出。'], read: false }
