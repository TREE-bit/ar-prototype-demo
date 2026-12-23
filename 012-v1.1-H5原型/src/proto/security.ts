// 账户安全进度（支付密码 → 实名 → 邮箱），流程里真的会往前走：
// 设好支付密码回到「我的」→ 1/3 自动收起；实名后 2/3；绑好邮箱 3/3 → 整个模块隐藏，入口挪到「更多」第一行
import { reactive } from 'vue'
// 12-22（H5-R2-10）：3 项不分先后，按实际完成的算；下一步 = 第一个没完成的
export const sec = reactive({ have: [] as number[], from: '', on: false }) // have = 完成了哪几项（1 支付密码 / 2 实名 / 3 邮箱）；on = 走过流程；from = 从哪个状态开始走的
export const secSet = (n: number, from = '') => { sec.have = [1, 2, 3].slice(0, n); sec.from = from; sec.on = true }
export const secHas = (i: number) => sec.have.includes(i)
// 完成第 i 项；没走过流程（直接打开某个画面）时，前面几项按已完成演示
export const secStep = (i: number) => { if (!sec.on) secSet(i); else if (!secHas(i)) sec.have = [...sec.have, i].sort() }
export const secNext = () => [1, 2, 3].find((i) => !secHas(i)) || 0

// 账户安全顺序：设置支付密码 → 实名认证 → 绑定邮箱，一次只提示下一项（12-11 去掉重置密码）
export const SEC = [
  { chip: '支付密码', title: '设置支付密码', desc: '添加收款账户、付款时需要输入', btn: '去设置', next: '下一步：设置支付密码', to: '/main/paymentPwd' },
  { chip: '实名认证', title: '实名认证', desc: '实名后满 LV3 可申请 VIP', btn: '去实名', next: '下一步：实名认证', to: '/main/verified' },
  { chip: '绑定邮箱', title: '绑定邮箱', desc: '用于找回账户和接收通知', btn: '去绑定', next: '下一步：绑定邮箱', to: '/main/bindemail' },
]

// 头像和昵称（12-17）：008 改了，004「我的」主卡跟着变。没设昵称时主卡显示手机号
export const profile = reactive({ nick: '', avatar: 1 })
export const AVATARS = Object.values(import.meta.glob('@/assets/avatar/*.png', { eager: true, import: 'default' })) as string[]
