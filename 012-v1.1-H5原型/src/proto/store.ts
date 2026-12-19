import { reactive, watch } from 'vue'

// 原型全局状态：语言、是否在评审页内嵌（embed）、是否画手机状态栏、Toast
const q = new URLSearchParams(location.search)
const saved = (() => { try { return localStorage.getItem('proto-lang') } catch { return null } })()
const savedEnd = (() => { try { return localStorage.getItem('proto-end') } catch { return null } })()
export const proto = reactive({
  lang: (q.get('lang') || saved || 'zh') as 'zh' | 'en' | 'hi',
  // 12-16：在哪个端看（H5 / APP）。影响扫一扫（APP 打开相机 ⑱-1，H5 打开输入收款地址 ⑱-13）和右上角的刷新 / 关闭（APP 没有）
  end: (q.get('end') || savedEnd || 'h5') as 'h5' | 'app',
  embed: q.get('embed') === '1',
  statusBar: q.get('embed') === '1' || window.innerWidth >= 500,
  toast: { text: '', icon: true, id: 0 },
})
const applyLang = () => {
  document.documentElement.setAttribute('lang', proto.lang)
  try { localStorage.setItem('proto-lang', proto.lang) } catch { /* 无痕模式忽略 */ }
}
applyLang()
watch(() => proto.lang, applyLang)
watch(() => proto.end, (v) => { try { localStorage.setItem('proto-end', v) } catch { /* 无痕模式忽略 */ } })

// 点顶栏扫码：APP → ⑱-1 扫一扫；H5 不能开相机 → ⑱-13 输入收款地址
export const scanTo = () => (proto.end === 'app' ? '/scan' : '/scan/id?s=h5')
// 按顺序打开几页（'A|B'）。12-17：订单列表、首页点操作按钮，先压入订单详情再开操作页，返回时先到详情，再返回才到列表
export const goVia = async (router: { push: (p: string) => Promise<unknown> }, path: string) => { for (const p of path.split('|')) await router.push(p) }

// 这次进页面是不是「返回」来的。返回时不再重新演示地址里 ?s= 指定的弹框（12-17：从卖单详情返回卖出页，又弹了一次「今天收款次数已满」）
export const nav = { back: false }

let timer: number | undefined
export function toast(text: string, icon = true) {
  proto.toast = { text, icon, id: proto.toast.id + 1 }
  clearTimeout(timer)
  timer = window.setTimeout(() => { proto.toast.text = '' }, 2000)
}

// 评审页通过 postMessage 切语言 / 跳状态
window.addEventListener('message', (e) => {
  const d = e.data || {}
  if (d.type === 'proto-lang') proto.lang = d.lang
  if (d.type === 'proto-end') proto.end = d.end
})
