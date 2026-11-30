# KYC待拉取队列 / KYC交易流水：统一页面代码

依据：`KYC待拉取队列-页面统一方案-v0.3.xlsx`、`KYC交易流水-页面统一方案-v0.2.xlsx`。
写法参照 `AR-Admin-Panel-main/apps/admin` 现有 KYC 页面：Vue 3 `<script setup>` + Ant Design Vue，查询区 `.search` + `a-table bordered`，复用 `useTableData`、`timeRange`、`memberDetail`、`kycWaitRecWithUpi`、`SummaryBottom`、`$copyId`、`v-permission`。**项目代码没有改动。**

## 文件

| 文件（放到 `apps/admin/` 下同路径） | 作用 |
|---|---|
| `src/views/kyc/kycPendingQueue.vue` | KYC待拉取队列页面 |
| `src/views/kyc/kycTransFlow.vue` | KYC交易流水页面 |
| `src/views/kyc/kycUnified.data.ts` | 两页共用：业务场景、交易方向枚举，列适用范围（不适用显示「-」），补单 waterType |
| `src/api/kycUnified.api.ts` | 两个统一接口（路径为建议值） |
| `src/prototype/fixtures/kycUnified.ts` | 原型假数据，覆盖每个场景 |
| `src/i18n/kycUnified.i18n.ts` | 新增文案 zh / en（24 个键，其余全部复用已有键） |

## 接入步骤（原型环境）

1. 复制上面 6 个文件到 `apps/admin/` 对应位置。
2. 文案：把 `kycUnified.i18n.ts` 里 `zh`、`en` 两段分别追加到 `src/i18n/locales/zh.ts`、`en.ts`。
3. 假数据：在 `src/prototype/mock.ts` 顶部 import `resolveKycUnified`，并在 `resolveKycMenu` 调用前加：
   ```ts
   const kycUnifiedBody = resolveKycUnified(url, config.data)
   if (kycUnifiedBody) return kycUnifiedBody
   ```
4. 菜单：在 `src/prototype/routeCatalog.json` 的 KYC 段加两条，标题用新文案键：
   ```json
   { "path": "/kyc/kycPendingQueue", "title": "kycu_pendingTitle" },
   { "path": "/kyc/kycTransFlow", "title": "kycu_flowTitle" }
   ```
   下线旧菜单按已确认的方案处理（见两份方案表的确认记录）。

## 已实现的交互

**待拉取队列**
- 业务场景多选（空 = 全部）、交易方向、会员ID、KYC ID、银行编码、UPI ID、手机号码、关联订单号、UTR、调用方名称/编码、连接状态、添加时间、最后拉取时间；搜索、重置。
- 场景标签；不适用该场景的列显示「-」；自动交易按方向区分 UPI ID（卖出）和关联订单号（买入）。
- 会员ID 点击打开会员详情、可复制；卖出快捷多个会员ID逐行显示。
- UPI ID（内部卖出、卖出快捷）点击打开 UPI 关联订单弹框（复用 `kycWaitRecWithUpi`）。
- 买入方向关联订单号点击进入撮合，带入订单号（沿用 `waitRecBuy.vue`）。
- 连接状态绿/红点；次数类空值显示 0；Token 截断、悬停滚动看全文。
- 普通分页，显示总条数。

**交易流水**
- 常用条件一行，其余条件「展开 / 收起」；时间类型（交易时间 / 拉取时间）+ 区间，默认交易时间当天。
- 场景、方向标签；不适用列显示「-」；买入 / 卖出会员ID 两列，多值显示前两个 + 「...」。
- 申诉ID 跳申诉订单（无权限不跳）；UTR 下方灰色附注 `payeeFlag`；TID 以 DEFAULT 开头不可复制。
- 匹配状态、成功标识、PhonePe 唤醒、是否有收款信息、UTR 填错系列、补单标识按现有样式显示。
- 未匹配行「补单」：买入方向记买入订单号、卖出方向记卖出订单号，`waterType` 沿用现有页面取值；延迟上分、暂时禁买的校验与现有页面一致。
- 表底「本页合计」「总计」（`SummaryBottom`）。
- 游标分页（沿用现有流水页）。
- 兼容外部跳入：`?buyAutoAppealPhone=`（申诉订单列表 → 原买入申诉流水）、`?sellKycId=`。

## 验证情况

- 用项目自带的 `vue-tsc` 对新增文件做了类型检查：新文件 0 报错（项目其余文件原本就有 1300 多条类型报错，与本次无关）。
- 没有在浏览器里跑过；`vite` 依赖的 esbuild 是 macOS 版本，检查环境里起不来。接入后请在本地 `pnpm dev` 打开两个页面核对。
- 假数据时间固定为 2026-11-30；交易流水默认查当天，换日期后需要清空时间条件才能看到数据。
