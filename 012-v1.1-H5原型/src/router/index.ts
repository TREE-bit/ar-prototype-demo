import { createRouter, createWebHashHistory } from 'vue-router'
import { PAGES } from '@/proto/registry'
import { nav } from '@/proto/store'

// 路由名对齐线上 ar_wallet（/home、/sell、/main/...）。还没做的页先挂占位页。
const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', component: () => import('@/views/app/home.vue'), meta: { no: '001' } },
  { path: '/sell', component: () => import('@/views/app/sell.vue'), meta: { no: '003' } },
  { path: '/sell/details', component: () => import('@/views/sell/details.vue'), meta: { no: '003-1' } },
  { path: '/sell/cancel', component: () => import('@/views/sell/details.vue'), meta: { no: '003-1b' } },
  { path: '/order', component: () => import('@/views/order/index.vue'), meta: { no: '005' } },
  { path: '/order/detail', component: () => import('@/views/order/detail.vue'), meta: { no: '005-1' } },
  { path: '/order/sub', component: () => import('@/views/order/detail.vue'), meta: { no: '005-2' } },
  { path: '/order/appeal', component: () => import('@/views/order/appeal.vue'), meta: { no: '005-1b' } },
  // 线上老地址，合并到统一申诉页
  { path: '/order/kycAppeal', redirect: '/order/appeal' },
  { path: '/order/cashier', component: () => import('@/views/order/cashier.vue'), meta: { no: '021' } },
  { path: '/grab', component: () => import('@/views/grab/index.vue'), meta: { no: '022' } },
  { path: '/main', component: () => import('@/views/main/index.vue'), meta: { no: '004' } },
  { path: '/main/invite', component: () => import('@/views/main/invite.vue'), meta: { no: '004-2' } },
  { path: '/main/securityCenter', component: () => import('@/views/main/security.vue'), meta: { no: '008' } },
  { path: '/main/resetPwd', component: () => import('@/views/main/resetPwd.vue'), meta: { no: '008-2' } },
  { path: '/main/paymentPwd', component: () => import('@/views/main/paymentPwd.vue'), meta: { no: '009' } },
  { path: '/main/verified', component: () => import('@/views/main/verified.vue'), meta: { no: '007' } },
  { path: '/main/bindemail', component: () => import('@/views/main/bindemail.vue'), meta: { no: '013' } },
  { path: '/main/download', component: () => import('@/views/main/download.vue'), meta: { no: '020' } },
  { path: '/helpCenter', component: () => import('@/views/main/helpCenter.vue'), meta: { no: '019' } },
  { path: '/main/message', component: () => import('@/views/main/notice.vue'), meta: { no: '011' } },
  { path: '/main/announcement', component: () => import('@/views/main/announcement.vue'), meta: { no: '018' } },
  { path: '/main/rewardsCardPage', component: () => import('@/views/main/rewardCard.vue'), meta: { no: '017' } },
  { path: '/main/appeal', component: () => import('@/views/main/appeal.vue'), meta: { no: '015' } },
  { path: '/main/appeal/detail', component: () => import('@/views/main/appealDetail.vue'), meta: { no: '015-2' } },
  { path: '/main/transaction', component: () => import('@/views/main/transaction.vue'), meta: { no: '014' } },
  { path: '/main/team', component: () => import('@/views/main/team.vue'), meta: { no: '010' } },
  { path: '/main/collection', component: () => import('@/views/main/collection.vue'), meta: { no: '012' } },
  { path: '/main/collection/add', component: () => import('@/views/main/collectionAdd.vue'), meta: { no: '012-2' } },
  { path: '/task', component: () => import('@/views/task/index.vue'), meta: { no: '006' } },
  { path: '/task/rule', component: () => import('@/views/task/rule.vue'), meta: { no: '006-5' } },
  { path: '/task/level', component: () => import('@/views/task/level.vue'), meta: { no: '006-2' } },
  { path: '/task/vipZone', redirect: '/task?s=isVip' }, // 12-17 VIP 专区页并进权益页 VIP 栏目
  { path: '/task/rewards', component: () => import('@/views/task/rewards.vue'), meta: { no: '006-4' } },
  { path: '/usdt/recharge', component: () => import('@/views/usdt/recharge.vue'), meta: { no: '023' } },
  { path: '/usdt/record', component: () => import('@/views/usdt/record.vue'), meta: { no: '023-2' } },
  { path: '/usdt/recharge/success', component: () => import('@/views/usdt/success.vue'), meta: { no: '023-4' } },
  { path: '/usdt/detail', component: () => import('@/views/order/detail.vue'), meta: { no: '023-3' } },
  { path: '/scan', component: () => import('@/views/pay/scan.vue'), meta: { no: '024' } },
  { path: '/scan/transfer', component: () => import('@/views/pay/transfer.vue'), meta: { no: '024-2' } },
  { path: '/scan/result', component: () => import('@/views/pay/result.vue'), meta: { no: '024-3' } },
  { path: '/scan/id', component: () => import('@/views/pay/id.vue'), meta: { no: '024-4' } },
  { path: '/login', component: () => import('@/views/login/index.vue'), meta: { no: '025' } },
  { path: '/register', component: () => import('@/views/login/index.vue'), meta: { no: '025-2' } },
  { path: '/forgot', redirect: '/login/forgot' },
  { path: '/login/forgot', component: () => import('@/views/login/forgot.vue'), meta: { no: '025-3' } },
  { path: '/main/linkedPlatform', component: () => import('@/views/main/linked.vue'), meta: { no: '016' } },
  { path: '/home/buy', component: () => import('@/views/home/buy.vue'), meta: { no: '002' } },
  // 12-11 补
  { path: '/sell/upiBan', component: () => import('@/views/sell/upiBan.vue'), meta: { no: '003-2' } },
  { path: '/main/guide', component: () => import('@/views/help/guide.vue'), meta: { no: '004-3' } },
  // 12-22：/main/notice 仍是用户须知（同线上），站内信用 /main/message（#1118）
  { path: '/main/notice', component: () => import('@/views/help/userNotice.vue'), meta: { no: '004-4' } },
  { path: '/main/userNotice', redirect: '/main/notice' },
  ...PAGES.filter((p) => !p.done).map((p) => ({ path: p.route, component: () => import('@/views/Placeholder.vue'), meta: { no: p.no } })),
  { path: '/:pathMatch(.*)*', component: () => import('@/views/Placeholder.vue'), meta: { no: '' } },
]
const history = createWebHashHistory()
let popBack = false
history.listen((_to, _from, info) => { popBack = info.delta < 0 })
const router = createRouter({ history, routes, scrollBehavior: () => ({ top: 0 }) })
router.beforeEach(() => {
  nav.back = popBack; popBack = false
})
router.afterEach((to) => { window.parent !== window && window.parent.postMessage({ type: 'proto-route', path: to.path, s: to.query.s || '' }, '*') })
export default router
