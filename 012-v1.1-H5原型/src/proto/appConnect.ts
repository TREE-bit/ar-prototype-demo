// 银行 APP 连接（12-17 19:02 用户定）。所有地方共用 components/v11/AppConnectSheet.vue，只有「收款 / 付款」两个字不同。
//   login 去银行 APP 登录（钱包 APP + H5）   notLogged 没检测到登录（钱包 APP + H5）   install 没装我们提供的银行 APP（只有钱包 APP，含装了正版）
//   fail 唤醒失败 / web 聊天软件里打不开（只有 H5，WakeFailSheet.vue）   下载弹框两个端都有（AppDownloadSheet.vue）
//   「登录的不是这个账户」去掉：钱包 APP 换号登录会自动换绑，H5 查不到登录的是谁，统一提示没检测到登录
// 状态地址（?s=）以 AppNo / LoginNo、Install、Fail、Web 结尾时，弹框自动进入对应样子
export type AppStep = 'login' | 'notLogged' | 'install' | 'fail' | 'web'
export const stepOf = (s: unknown): AppStep => {
  const k = String(s ?? '')
  if (/(App|AppBuy|Login|Grant)No$/.test(k) || /^addAppUsed$/.test(k)) return 'notLogged'
  if (/Install$/.test(k)) return 'install'
  if (/(App|Login|Wake)Fail$/.test(k)) return 'fail'
  if (/(App|Login|Wake)Web$/.test(k)) return 'web'
  return 'login'
}
/** 只有钱包 APP 才有的状态：H5 查不到手机装没装 */
export const appOnly = (s: unknown) => stepOf(s) === 'install' || /^(download|addApp)/.test(String(s ?? ''))
/** 只有 H5 才有的状态：唤醒失败、聊天软件里打开、iPhone；012 APP 方式先填手机号、激活（12-17） */
export const h5Only = (s: unknown) => ['fail', 'web'].includes(stepOf(s)) || isIphone(s) || /^(appPhone|appGo|offExpired|pwa)/.test(String(s ?? ''))
/** iPhone 打开的画面（状态名以 Iphone 结尾）。线上 H5 按浏览器识别，APP 方式都要拦 */
export const isIphone = (s: unknown) => /Iphone$/.test(String(s ?? ''))
/** 只有一个端有的扫码画面：⑱-1 / ⑱-6 扫一扫只有 APP；⑱-13 输入收款地址（从扫码进来）、020 下载 App 只有 H5 */
export const scanEnd = (no: string, s: string) => (no === '024' ? 'app' : no === '024-4' && s.startsWith('h5') ? 'h5' : no === '020' ? 'h5' : '')
