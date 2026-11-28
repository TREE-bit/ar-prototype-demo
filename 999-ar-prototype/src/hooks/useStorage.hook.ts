/**
 * 带过期时间的缓存，写法与 ar_admin 的 @ar/shared useStorage 一致
 * expires 单位秒，-1 为永不过期；读取时已过期则删除并返回 null
 * 目前只用 sessionStorage（仅当前标签页，关闭即清）；需要 localStorage 版本时用 createStore(window.localStorage) 即可
 */
function createStore(storage: Storage) {
  const store = {
    set(key: string, value: any, expires = -1) {
      if (expires !== -1) {
        expires = Date.now() + expires * 1000
      }
      storage.setItem(key, JSON.stringify({ value, expires }))
    },
    get<T = string>(key: string): T | null {
      const result = storage.getItem(key)
      if (!result) return null
      try {
        const cache = JSON.parse(result)
        if (!cache || typeof cache !== 'object' || !('expires' in cache)) {
          store.remove(key)
          return null
        }
        if (cache.expires !== -1 && cache.expires < Date.now()) {
          store.remove(key)
          return null
        }
        return cache.value
      } catch {
        store.remove(key)
        return null
      }
    },
    remove(key: string) {
      storage.removeItem(key)
    },
  }
  return store
}
export function useStorage() {
  return { sessionStore: createStore(window.sessionStorage) }
}
