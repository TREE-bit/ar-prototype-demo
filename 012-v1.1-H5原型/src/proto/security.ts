// 账户安全进度（支付密码 → 实名 → 邮箱），流程里真的会往前走：
// 设好支付密码回到「我的」→ 1/3 自动收起；实名后 2/3；绑好邮箱 3/3 → 整个模块隐藏，入口挪到「更多」第一行
import { reactive } from 'vue'
export const sec = reactive({ n: -1, from: '' }) // n = 已完成几项，-1 还没走过流程（按页面默认样子）；from = 从哪个状态开始走的
export const secStep = (n: number) => { if (n > sec.n) sec.n = n }

// 账户安全顺序：设置支付密码 → 实名认证 → 绑定邮箱，一次只提示下一项（12-11 去掉重置密码）
export const SEC = [
  { chip: '支付密码', title: '设置支付密码', desc: '添加收款账户、转账时需要输入', btn: '去设置', next: '', to: '/main/paymentPwd' },
  { chip: '实名认证', title: '实名认证', desc: '实名后满 LV3 可申请 VIP', btn: '去实名', next: '下一步：实名认证', to: '/main/verified' },
  { chip: '绑定邮箱', title: '绑定邮箱', desc: '用于找回账户和接收通知', btn: '去绑定', next: '下一步：绑定邮箱', to: '/main/bindemail' },
]

// 头像和昵称（12-17）：008 改了，004「我的」主卡跟着变。没设昵称时主卡显示手机号
export const profile = reactive({ nick: '', avatar: 1 })
export const AVATARS = Object.values(import.meta.glob('@/assets/avatar/*.png', { eager: true, import: 'default' })) as string[]
