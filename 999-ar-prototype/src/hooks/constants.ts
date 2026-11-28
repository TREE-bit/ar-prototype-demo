// 未绑定谷歌时暂存的登录账号密码（存 sessionStorage：同标签页刷新不丢、关闭标签页即清），绑定成功后自动登录用
export const BIND_GOOGLE_ACCOUNT = 'AR_BIND_GOOGLE_ACCOUNT'
// 暂存账号密码的有效期（秒）：登录时写入一次，不续期；过期后绑定成功会提示重新登录
export const BIND_GOOGLE_ACCOUNT_TTL = 30 * 60
// 登录成功后写入 localStorage 的登录态（见 hooks/useLogin.hook.ts；userinfo 见 hooks/useUser.hook.ts），
// 以及按用户保存的导航状态（标签页路由、菜单展开项）；language 等用户偏好不在其中
const LOGIN_CACHE_KEYS = [
  'token', 'refresh_token', 'accessToken', 'loginfo', 'userinfo', 'isBindGoogle', 'timeZone', 'merchantCode', 'superMerchant', 'prototype',
  'AR_ROUTE', 'openKeys', 'selectedKeys',
  // 登录返回弱密码时的改密引导标记（utils/weakPassword 的 WEAK_PASSWORD_STORAGE_KEY；此文件保持无依赖，直接写字面量）
  'isWeakPassword',
]

const clearHandlers: Array<() => void> = []
/** 注册登出时要一并重置的内存状态（菜单、商户信息等模块级单例），由对应 hook 在模块加载时调用 */
export function onLoginCacheClear(handler: () => void) {
  clearHandlers.push(handler)
}

/**
 * 清除全部登录态：主动退出、绑定页退出、401/452 下线、绑定后自动登录失败回登录页都走这里（见 utils/http 的 logoutToLogin），
 * 避免各处各删各的 key；暂存的账号密码和内存里的单例一并清掉
 */
export function clearLoginCache() {
  LOGIN_CACHE_KEYS.forEach((key) => localStorage.removeItem(key))
  sessionStorage.removeItem(BIND_GOOGLE_ACCOUNT)
  clearHandlers.forEach((handler) => handler())
}

/** 读取 localStorage 里 JSON 格式的登录态；不存在、不是对象或内容损坏时返回 null，不抛错 */
export function readLoginCache<T = any>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const value = JSON.parse(raw)
    return value && typeof value === 'object' ? value : null
  } catch {
    return null
  }
}
