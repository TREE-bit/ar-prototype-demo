import { reactive } from 'vue'
import { payAccs } from '@/mock/payAccs'
// 智能抢单 · 原型内跨页保留
// 1) 上次选的收款方式和金额区间（12-16 K1-007：第一次默认 BANK + 一个火爆档，之后记住上次；付款账户不记，每次默认列表第一个）
export const grabPref = reactive({ method: 'BANK', range: 2, min: '1,000', max: '2,000' })
// 2) 正在跑的匹配：离开 /grab 再回来继续显示结果（12-16 K1-307）。t0 = 开始时间，0 = 没有
export type PayCh = 'OTP-UPI' | 'BANK'
// ch 栏目 / acc 选的付款账户 / w 选的其他支付 APP（刚用验证码连上的）
export const grabRun = reactive<{ t0: number; ch: PayCh; acc: string; w: string }>({ t0: 0, ch: 'OTP-UPI', acc: '', w: '' })

// auto = 抢单成功自动进来的（会员没点），浏览器不让自动唤醒 APP，收银台不倒计时（12-17）
// 3) 进哪个收银台（12-16 晚；12-17：从「未完成订单」「进行中订单已到上限」点「去支付」回来的也按这条）：付款账户是 APP 协议 → APP 银行收银台（BANK 单用银行卡那版）；OTP 协议和其他支付 APP → OTP-UPI / BANK 收银台
export const cashierUrl = (ch: PayCh, amt: number, p: { acc?: string; w?: string; auto?: boolean } = {}) => {
  const app = payAccs.find((a) => a.id === p.acc)?.proto === 'APP'
  return `/order/cashier?s=${app ? (ch === 'BANK' ? 'appCard' : 'app') : ch === 'BANK' ? 'bank' : 'otp'}&ch=${ch}&amt=${amt}${p.acc ? `&acc=${p.acc}` : ''}${p.w ? `&w=${p.w}` : ''}${p.auto ? '&auto=1' : ''}`
}
