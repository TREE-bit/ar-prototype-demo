// 支付密码输错次数（12-17 定）：要输支付密码的地方共用一套计数（添加 / 删除收款账户、付款、修改支付密码）。
// 次数用完 → 当天不能再输入支付密码，只弹提示，不引导短信重设；第二天恢复。次数后台配置，原型按 3 次演示（0000 = 输错）
import { reactive } from 'vue'
export const pinLock = reactive({ n: 0, on: false, show: false })
/** 输错一次，返回还可以输几次；0 = 锁定并弹提示 */
export const pinFail = () => { const left = Math.max(0, 3 - ++pinLock.n); if (!left) Object.assign(pinLock, { on: true, show: true }); return left }
/** 打开输入支付密码之前先问：已锁定就直接弹提示，不弹输入框 */
export const pinBlocked = () => { if (pinLock.on) pinLock.show = true; return pinLock.on }
export const pinClear = () => Object.assign(pinLock, { n: 0, on: false, show: false })
