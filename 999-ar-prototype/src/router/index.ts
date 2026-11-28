import { h, ref ,nextTick} from 'vue';
import { userInfo } from "@/hooks/userInfo.hook";
import { onLoginCacheClear } from "@/hooks/constants";
import { data } from '../hooks/menutest'
import { PieChartOutlined ,
    SplitCellsOutlined, 
    NodeCollapseOutlined ,
    AccountBookOutlined,
    FundProjectionScreenOutlined ,
    FileMarkdownOutlined ,
    NodeExpandOutlined,
    BankOutlined, 
    UsergroupDeleteOutlined
} from '@ant-design/icons-vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import { Modal, Input } from 'ant-design-vue';
// const Layout = () => import("../layout/index.vue");
// const Login = () => import("../views/login/index.vue");
import Layout from "@/components/Layout/index.vue";
const user = userInfo();

const routemap:any={
  "/dashboard/index": ()=> import('@/views/dashboard/index.vue'), // 仪表盘

  "/order/collectOf": ()=> import('@/views/order/collectOf.vue'), // 代收订单
  "/order/collectPay": ()=> import('@/views/order/collectPay.vue'), // 代付订单

  "/report/moonOf": ()=> import('@/views/report/moonOf.vue'), // 代收报表
  "/report/moonPay": ()=> import('@/views/report/moonPay.vue'), // 代付报表

  "/member/list": ()=> import('@/views/member/list.vue'), // 会员信息

  "/shop/index": ()=> import('@/views/shop/index.vue'), // 商户详情
  "/shop/collectRecords": ()=> import('@/views/shop/collectRecords.vue'), // 账变记录

  "/admin/role": ()=> import('@/views/admin/role.vue'), // 角色管理
  "/admin/user": ()=> import('@/views/admin/user.vue'), // 用户管理
  "/admin/export": ()=> import('@/views/admin/export.vue'), // 导出列表
  
}
export const constRoutes = [
    {
      path: "/login",
      name: "login",
      component: () => import("../views/login/index.vue"),
      meta: { title: "menu.login", hidden: true },
    },
    {
      path: '/googleVerification',
      name: 'googleV',
      component: () => import('@/views/google/index.vue'),
      meta: { title: "menu.googleV", hidden: true },
    },
    {
      path: "/404",
      name: "404",
      component: () => import("../views/result/404.vue"),
      meta: { title: "404", hidden: true },
    },
    {
      id: "C01",
      path: "/",
      name: "dashboard",
      component: Layout,
      redirect: "/dashboard",
      meta: { title: "menuHome", icon: () => h(PieChartOutlined),requiresAuth:true },
      children: [
        {
          id: "R010",
          path: "dashboard",
          name: "dashboard",
          meta: { title: "menuHome", icon: () => h(PieChartOutlined),requiresAuth:true },
          component: () => import("../views/dashboard/index.vue"),
        },
      ],
    },
  ];
  
// 动态路由表：根据权限加载
// export const dynamicRoutes = [ 
//     {
//         id: "C02",
//         path: "/order",
//         name: "order",
//         component: Layout,
//         meta: { title: "menuO1", icon: () => h(SplitCellsOutlined), role: ["admin"],requiresAuth:true },
//         children: [
//             {
//                 id: "R020",
//                 path: "collect",
//                 name: "collect",
//                 meta: { title: "menuO2", keepAlive: false, icon: () => h(NodeCollapseOutlined), role: ["admin"],requiresAuth:true }, 
//                 component: () => import("../views/order/collectOf.vue"),
//             },
//             {
//                 id: "R021",
//                 path: "payment",
//                 name: "payment",
//                 meta: { title: "menuO3", keepAlive: false, icon: () => h(NodeExpandOutlined), role: ["admin"],requiresAuth:true },
//                 component: () => import("../views/order/collectPay.vue"),
//             },
//             {
//                 id: "R022",
//                 path: "records",
//                 name: "records",
//                 meta: { title: "menuO4", keepAlive: false, icon: () => h(AccountBookOutlined), role: ["admin"],requiresAuth:true },
//                 component: () => import("../views/order/collectRecords.vue"),
//             }
//         ],
//     },
//     {
//         id: "C02",
//         path: "/report",
//         name: "report",
//         component: Layout,
//         meta: { title: "menuR", icon: () => h(FundProjectionScreenOutlined), role: ["admin"],requiresAuth:true },
//         children: [
//             {
//                 id: "R020",
//                 path: "collectMoon",
//                 name: "collectMoon",
//                 meta: { title: "menuR1", icon: () => h(FileMarkdownOutlined), role: ["admin"],requiresAuth:true }, 
//                 component: () => import("../views/report/moonOf.vue"),
//             },
//             {
//                 id: "R021",
//                 path: "paymentMoon",
//                 name: "paymentMoon",
//                 meta: { title: "menuR2", icon: () => h(FileMarkdownOutlined), role: ["admin"],requiresAuth:true }, 
//                 component: () => import("../views/report/moonPay.vue"),
//             }
//         ],
//     },
//     // {
//     //     id: "C02",
//     //     path: "/member",
//     //     name: "member",
//     //     component: Layout,
//     //     redirect: "/member/list",
//     //     meta: { title: "menuMG", icon: () => h(UsergroupDeleteOutlined), role: ["admin"],requiresAuth:true },
//     //     children: [
//     //         {
//     //             id: "R020",
//     //             path: "/member/list",
//     //             name: "memberList",
//     //             meta: { title: "menuMG1", icon: () => h(FileMarkdownOutlined), role: ["admin"],requiresAuth:true }, 
//     //             component: () => import("../views/member/list.vue"),
//     //         },
//     //     ],
//     // },
//     {
//       path: "/shop",
//       name: "shop",
//       component: Layout,
//       redirect: "/shop/info",
//       meta: { title: "menuM", icon: () => h(BankOutlined), role: ["admin", "root"],requiresAuth:true },
//       children: [
//         {
//           path: "/shop/info",
//           component: () => import("../views/shop/index.vue"),
//           name: "shopInfo",
//           meta: { title: "menuM", role: ["admin", "root"],requiresAuth:true },
//         },
//       ],
//     },
//     // 一定要放在最后，且在动态路由中添加，避免所有页面都被拦截到404
//     { path: "/:pathMatch(.*)*", redirect: "/404", meta: { hidden: true } },
//   ];
const routers: any[] = [];
const router = createRouter({
  history: createWebHashHistory(),
  routes:routers.concat(constRoutes),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // 通过前进后台时才触发
        return savedPosition
    } else {
        // 滚动到顶部
        return { top: 0, behavior: "smooth" }
    }
  },
})
export default router

// 路由守卫，进行菜单和权限的处理

const inputPass = ref('');
router.beforeEach((to, from, next) => {
  if(inputPass.value == '88886666'){
    next();
    return;
  }
  if (to.path === '/shop/index1') {
    Modal.confirm({
      title: 'Please enter the password',
      content: () => h('div', [
        h(Input.Password, {
          value: inputPass.value,
          'onUpdate:value': (value: any) => inputPass.value = value
        })
      ]),
      onOk() {
        if(inputPass.value === '88886666'){
          next();
        }else{
          Modal.error({
            title: 'Error',
            content: 'Wrong password',
          });
          inputPass.value = '';
          if(from.path == '/' ){
            next({path:'/'});
          }else{
            next(false);
          }
        }
      },
      onCancel() {
        inputPass.value = '';
      },
    });
  } else {
    next();
  }
});

const whiteRouters = ['/login','/upload']
router.beforeEach(async (to, from, next) => {
    const { getToken, getMenus, menuList } = userInfo()
    const isBindGoogle = localStorage.getItem('isBindGoogle');
    // 未绑定谷歌只能停留在绑定页；绑定页不依赖菜单，直接放行，不走下面的菜单加载（isBindGoogle 由登录流程归一化写入 "0"/"1"）
    if(getToken() && isBindGoogle == "0"){
      if (to.path === '/googleVerification') return next();
      if (from.path === '/googleVerification') return next(false);
      return next({path: '/googleVerification'});
    }
    if (getToken()) {
      // 已登录不再进入登录页；已绑定谷歌也不再进入绑定页（页面会显示空密钥，再点绑定会被登出）
      // 统一跳静态路由 /dashboard：/dashboard/index 来自菜单接口，菜单为空时会无限重定向
      if (to.path === '/login' || to.path === '/googleVerification') {
        return next('/dashboard')
      }
      if(!menuList.value.length) await getMenus();
      addRouters(menuList.value.filter((item) => !item.isExt));
      const routes = router.getRoutes(); // 获取所有路由
      const pathExists = routes.some(route => route.path === to.path);//判断路由是否在路由表中，不在则返回首页（静态路由，菜单为空也不会循环）
      if (!pathExists) {
        return next('/dashboard')
      }
      if (router.hasRoute(to.name as string)) {
        next()
        return
      }
      if (to.name === '404') {
        return  next({ path: to.fullPath, replace: true, query: to.query });
      } else {
        const redirect = decodeURIComponent((from.query.redirect || to.path) as string);
        next(to.path === redirect ? { ...to, replace: true } : { path: redirect });
        return;
      }
      //
    } else {
      if (whiteRouters.includes(to.path)) {
        next()
      } else {
        next({
          path: '/login',
          query: { redirect: encodeURIComponent(to.fullPath) },
        })
      }
    }
});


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
 interface MenusSchema {
    menus: MenuItemSchema[]
  }function toTree<T extends Record<string, any>>(data: T[] = []) {
    const treeMap: { [key: number | string]: T } = {} // 哈希表用于快速查找节点
    const tree: T[] = []
  
    // 将数据存入哈希表
    data.forEach((node) => {
      treeMap[node.id] = { ...node, children: [] }
    })
  
    // 构建树形结构
    data.forEach((node) => {
      if (node.parentId !== null && treeMap[node.parentId]) {
        treeMap[node.parentId].children.push(treeMap[node.id])
      } else {
        tree.push(treeMap[node.id]) // 根节点没有父节点，直接加入树
      }
    })
    return tree
  }
  const asyncImportRoute = (data: MenuItemSchema[] = []) => {
    return data.map((item) => {
      const meta = {
        title: item.name,
      }
      const name = item.path.split('/').join('_')
      const routeItem: any = {
        name: name,
        component: item.component === '/Layout' ? Layout : routemap[item.component],
        path: item.path.startsWith('/') ? item.path : `/${item.path}`,
        meta,
      }
      // console.log(item)
      const children = item.children || []
      if (children.length) routeItem.children = asyncImportRoute(item.children)
      if (routeItem.children && routeItem.children.length) {
        routeItem.redirect = routeItem.children[0].path
      }
      return routeItem
    })
  }
// 按菜单注册过的动态路由名，登出时整体移除，换账号登录不会沿用上一个账号的路由
const dynamicRouteNames = new Set<string>()
const addRouters = (data: MenuItemSchema[]) => {
    const pages = data.filter((item) => item.component !== '')
    const parentIds = pages.map((item) => item.parentId).filter((id)=>id!==-1)
    const parent = data.filter((item) => parentIds.includes(item.id)&&item.parentId!==-1)
    const routeList = asyncImportRoute(toTree([...parent, ...pages]))
    routeList.forEach((item) => {
      if (router.hasRoute(item.name)) router.removeRoute(item.name)
      router.addRoute(item)
      dynamicRouteNames.add(item.name)
    })
  }
onLoginCacheClear(() => {
  dynamicRouteNames.forEach((name) => { if (router.hasRoute(name)) router.removeRoute(name) })
  dynamicRouteNames.clear()
})

