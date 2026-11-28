import { computed, reactive } from 'vue'
import { toTree } from '../utils/tree'
// import { data } from './menutest'
import { getMenuList, currentUser  } from '@/api/config/menu'
import { onLoginCacheClear } from './constants'
interface MenuItemSchema {
  id: number
  icon: string
  parentId: number | null
  path:string
  component: string
  sort: number
  name: string
  openMode: number
  visible:number
  isExt: boolean
  children: MenuItemSchema[]
  redirect:string
  listPermission:any[]
}
interface Store {
  menus: MenuItemSchema[]
  menuTree: any[]
}
const store = reactive<Store>({
  menus: [],
  menuTree: [],
})
// 登出时清掉内存里的菜单，换账号登录后守卫会重新拉取，不会沿用上一个账号的菜单和权限
onLoginCacheClear(() => {
  store.menus = []
  store.menuTree = []
})
const toMenus = (data: MenuItemSchema[]) => {
  return data.map(({ icon, id, name,path, parentId, sort }) => ({
    icon,
    label: name,
    title: name,
    key: path.split('/').join('_'),
    parentId,
    sort,
    id,
  }))
}
export function userInfo() {
  const menuList = computed(() => store.menus)
  const dirTree = computed(() => toTree(store.menus))
  const menuTreeList = computed(() => store.menuTree)
  const format = (menus: MenuItemSchema[]) => {
    store.menus = menus
    const menuTrees = toMenus(store.menus)
    store.menuTree = toTree(menuTrees).sort((a, b) => b.sort - a.sort)
  }
  const getToken = () => {
    return localStorage.getItem('token')
  }
  const token = computed(getToken)
  const getMenus = async () => {
    // const { data } = await getMenuList({pageNo:1,pageSize:10000})
    const res = await currentUser()
    const menus = res.data || []
    format(menus)
  }
  return {
    getToken,
    getMenus,
    menuList,
    menuTreeList,
    dirTree,
    token,
  }
}
