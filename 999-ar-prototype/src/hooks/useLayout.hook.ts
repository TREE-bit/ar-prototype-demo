import {
  ref,
  provide,
  inject,
  Ref,
  PropType,
  ExtractPropTypes,
  ComputedRef,
  computed,
  reactive,
  nextTick,
} from 'vue'
import { RouteLocation, useRoute, useRouter } from 'vue-router'
import { notification } from 'ant-design-vue'

const layout_provide = Symbol('LAYOUT_PROVIDE')

export const PropsBase = {
  menus: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  blackList: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
}

type RouteItem = Required<Omit<RouteLocation, 'matched' | 'redirectedFrom'>>

export interface ConfigLayout {
  collapsed: Ref<boolean>
  onSwitch: () => void
  goMenu: (item: any) => void
  menus: ComputedRef<any[]>
  tabsList: ComputedRef<RouteItem[]>
  getCurrentTab: ComputedRef<RouteItem>
  onTabAction: (targetKey: string, action: string) => void
}

interface Store {
  tabsList: RouteItem[]
}

const store = reactive<Store>({
  tabsList: [],
})
const STORE_ROUTE = 'AR_ROUTE'

export function useLayout(prop: ExtractPropTypes<typeof PropsBase>) {
  const router = useRouter()
  const route = useRoute()
  const { blackList } = prop
  const collapsed = ref<boolean>(false)
  const siderWidth = ref<number>(232)
  const onSwitch = () => {
    collapsed.value = !collapsed.value
  }
  const menus = computed(() => prop.menus || [])
  const getCurrentTab = computed(() => {
    const current = store.tabsList.find((item) => {
      return !item.meta?.hideInTabs && item.fullPath === route.fullPath
    })
    return current || {}
  })
  const tabsList = computed(() => store.tabsList)
  const goMenu = async (data: Record<any, any>) => {
    if (data.key.startsWith('http')) return window.open(data.key)
    const name = data.key.split('/').join('_')
    // console.log('name', name)
    // console.log('route', route)
    if (!router.hasRoute(name)) {
      return notification.error({
        message: '路由提醒',
        description: `${data.item.title} 不存在该路由:${data.key} `,
        placement: 'bottomLeft',
      })
    }
      // console.log('data.key',data.key)
    await router.push({ name: data.key })
  }
  const getSimpleRoute = (route:RouteLocation): RouteItem => {
    const { fullPath, hash, meta, name, params, path, query } = route
    return { fullPath, hash, meta, name, params, path, query }
  }

  const addTabs = (route: RouteItem) => {
    if (blackList.includes(route.name as string)) return false
    const isExists = store.tabsList.some((item) => item.fullPath == route.fullPath)
    if (!isExists) {
      store.tabsList.push(route)
    }
    return true
  }
  const setLocal = () => {
    localStorage.setItem(STORE_ROUTE, JSON.stringify(store.tabsList))
  }
  const intLocal = () => {
    const str = localStorage.getItem(STORE_ROUTE)
    try {
      if (!str) return
      store.tabsList = JSON.parse(str)
    } catch (_e) {}
  }
  const closeCurrentTab = async (route: RouteItem) => {
    const index = store.tabsList.findIndex((item) => item.fullPath === route.fullPath)
    const isDelCurrentTab = Object.is(getCurrentTab.value, store.tabsList[index])
    store.tabsList.splice(index, 1)
    await nextTick()
    if (isDelCurrentTab) {
      const currentRoute = store.tabsList[Math.max(0, store.tabsList.length - 1)]
      await router.push(currentRoute)
    }
    setLocal()
  }
  const onTabAction = async (targetKey: string, action: string) => {
    if (action !== 'remove') return
    if (tabsList.value.length === 1) return
    const route = tabsList.value.find((item) => item.fullPath == targetKey)
    if (!route) return
    await closeCurrentTab(route)
  }
  const useProvide = () => {
    provide(layout_provide, {
      collapsed,
      onSwitch,
      goMenu,
      onTabAction,
      menus,
      tabsList,
      getCurrentTab,
    })
  }

  return {
    collapsed,
    menus,
    siderWidth,
    route,
    setLocal,
    intLocal,
    addTabs,
    closeCurrentTab,
    onSwitch,
    useProvide,
    goMenu,
    getSimpleRoute,
  }
}

export function useLayoutCtx() {
  return inject<ConfigLayout>(layout_provide, {} as ConfigLayout)
}
