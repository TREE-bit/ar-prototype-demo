/** 本地原型：账号密码 prototype，不请求线上接口 */

export const PROTOTYPE_ACCOUNT = "prototype";
export const PROTOTYPE_FLAG = "prototype";

export function isPrototypeAccount(username?: string, password?: string) {
  return username?.trim() === PROTOTYPE_ACCOUNT && password === PROTOTYPE_ACCOUNT;
}

export function isPrototypeMode() {
  // 公网 Pages 构建会把这个变量打成 true：GitHub Pages 不接受 POST，任何真实请求都会 405
  return import.meta.env.VITE_FORCE_PROTOTYPE === "true" || localStorage.getItem(PROTOTYPE_FLAG) === "1";
}

export function applyPrototypeSession() {
  const accessToken = {
    username: PROTOTYPE_ACCOUNT,
    access_token: "prototype-access-token",
    refresh_token: "prototype-refresh-token",
    timeZone: "Asia/Kolkata",
    merchantCode: "M10086",
    superMerchant: true,
    lastLoginTime: "2026-11-28 09:41:18",
    lastLoginIp: "103.86.18.24",
  };
  localStorage.setItem(PROTOTYPE_FLAG, "1");
  localStorage.setItem("loginfo", JSON.stringify({ username: PROTOTYPE_ACCOUNT }));
  localStorage.setItem("token", accessToken.access_token);
  localStorage.setItem("refresh_token", accessToken.refresh_token);
  localStorage.setItem("isBindGoogle", "1");
  localStorage.setItem("timeZone", accessToken.timeZone);
  localStorage.setItem("merchantCode", accessToken.merchantCode);
  localStorage.setItem("superMerchant", "true");
  localStorage.setItem("accessToken", JSON.stringify(accessToken));
  localStorage.removeItem("isWeakPassword");
}

type Perm = {
  id: number;
  name: string;
  menuId: number;
  btnSign: string;
  urlPerm: string;
  roles: null;
  menuIdStr: string;
};

function perm(id: number, btnSign: string, menuId: number, name: string): Perm {
  return { id, name, menuId, btnSign, urlPerm: "", roles: null, menuIdStr: String(menuId) };
}

function menu(partial: Record<string, any>) {
  return {
    createTime: "2024-06-18 10:24:00",
    updateTime: "2026-11-20 11:08:00",
    createBy: "prototype",
    updateBy: "prototype",
    visible: 1,
    isExt: false,
    openMode: 0,
    redirect: partial.path,
    listPermission: [],
    ...partial,
  };
}

const dashboardPerms = [
  perm(9001, "dashboardIndex.homePageB1", 1, "homePageB1"),
  perm(9002, "dashboardIndex.userBalance", 1, "userBalance"),
  perm(9003, "dashboardIndex.m158", 1, "m158"),
];
const collectPerms = [perm(9004, "collectOf.m23", 3, "m23")];
const payPerms = [perm(9005, "collectPay.m23", 4, "m23")];
const collectReportPerms = [perm(9006, "moonOf.m23", 6, "m23")];
const payReportPerms = [perm(9007, "moonPay.m23", 7, "m23")];
const shopPerms = [
  perm(9008, "shopIndex.m68", 11, "m68"),
  perm(9009, "shopIndex.userBtn2", 11, "userBtn2"),
  perm(9010, "shopIndex.userBtn3", 11, "userBtn3"),
  perm(9011, "shopIndex.m178", 11, "m178"),
  perm(9012, "shopIndex.userM176", 11, "userM176"),
];
const recordsPerms = [perm(9013, "collectRecords.m23", 12, "m23")];
const userPerms = [
  perm(9014, "adminUser.m112", 15, "m112"),
  perm(9015, "adminUser.m138", 15, "m138"),
  perm(9016, "adminUser.userResetPwd", 15, "userResetPwd"),
  perm(9017, "adminUser.m110", 15, "m110"),
  perm(9018, "adminUser.m144", 15, "m144"),
];
const rolePerms = [
  perm(9019, "adminRole.m112", 16, "m112"),
  perm(9020, "adminRole.m131", 16, "m131"),
  perm(9021, "adminRole.m111", 16, "m111"),
  perm(9022, "adminRole.m110", 16, "m110"),
];
const exportPerms = [perm(9023, "adminExport:m189", 17, "m189")];

const flatMenus = [
  menu({ id: 1, name: "menuHome", parentId: -1, path: "dashboard", component: "", icon: "PieChartOutlined", sort: 1, listPermission: dashboardPerms }),
  menu({ id: 2, name: "menuO1", parentId: -1, path: "/order", component: "/Layout", icon: "AccountBookOutlined", sort: 2 }),
  menu({ id: 3, name: "menuO2", parentId: 2, path: "/order/collectOf", component: "/order/collectOf", icon: "FileTextOutlined", sort: 1, listPermission: collectPerms }),
  menu({ id: 4, name: "menuO3", parentId: 2, path: "/order/collectPay", component: "/order/collectPay", icon: "SwapOutlined", sort: 2, listPermission: payPerms }),
  menu({ id: 5, name: "menuR", parentId: -1, path: "/report", component: "/Layout", icon: "BarChartOutlined", sort: 3 }),
  menu({ id: 6, name: "menuR1", parentId: 5, path: "/report/moonOf", component: "/report/moonOf", icon: "LineChartOutlined", sort: 1, listPermission: collectReportPerms }),
  menu({ id: 7, name: "menuR2", parentId: 5, path: "/report/moonPay", component: "/report/moonPay", icon: "FundOutlined", sort: 2, listPermission: payReportPerms }),
  menu({ id: 8, name: "menuMG", parentId: -1, path: "/member", component: "/Layout", icon: "TeamOutlined", sort: 4 }),
  menu({ id: 9, name: "menuMG1", parentId: 8, path: "/member/list", component: "/member/list", icon: "UserOutlined", sort: 1 }),
  menu({ id: 10, name: "menuM", parentId: -1, path: "/shop", component: "/Layout", icon: "ShopOutlined", sort: 5 }),
  menu({ id: 11, name: "menuM", parentId: 10, path: "/shop/index", component: "/shop/index", icon: "IdcardOutlined", sort: 1, listPermission: shopPerms }),
  menu({ id: 12, name: "menuO4", parentId: 10, path: "/shop/collectRecords", component: "/shop/collectRecords", icon: "ProfileOutlined", sort: 2, listPermission: recordsPerms }),
  menu({ id: 13, name: "m40", parentId: -1, path: "/admin", component: "/Layout", icon: "SettingOutlined", sort: 6 }),
  menu({ id: 15, name: "m41", parentId: 13, path: "/admin/user", component: "/admin/user", icon: "UserOutlined", sort: 1, listPermission: userPerms }),
  menu({ id: 16, name: "m42", parentId: 13, path: "/admin/role", component: "/admin/role", icon: "SafetyOutlined", sort: 2, listPermission: rolePerms }),
  menu({ id: 17, name: "m188", parentId: 13, path: "/admin/export", component: "/admin/export", icon: "ExportOutlined", sort: 3, listPermission: exportPerms }),
];

function leaf(id: number, name: string, perms: Perm[]) {
  return { id, name, children: [], listPermission: perms };
}

const menuTree = [
  { id: 1, name: "menuHome", children: [], listPermission: dashboardPerms },
  {
    id: 2,
    name: "menuO1",
    listPermission: [],
    children: [leaf(3, "menuO2", collectPerms), leaf(4, "menuO3", payPerms)],
  },
  {
    id: 5,
    name: "menuR",
    listPermission: [],
    children: [leaf(6, "menuR1", collectReportPerms), leaf(7, "menuR2", payReportPerms)],
  },
  { id: 8, name: "menuMG", listPermission: [], children: [leaf(9, "menuMG1", [])] },
  {
    id: 10,
    name: "menuM",
    listPermission: [],
    children: [leaf(11, "menuM", shopPerms), leaf(12, "menuO4", recordsPerms)],
  },
  {
    id: 13,
    name: "m40",
    listPermission: [],
    children: [leaf(15, "m41", userPerms), leaf(16, "m42", rolePerms), leaf(17, "m188", exportPerms)],
  },
];

const merchant = {
  username: "prototype",
  country: "印度",
  website: "https://shop.prototype-merchant.com",
  createTime: "2024-06-18 10:24:00",
  code: "M10086",
  currency: "INR",
  status: "1",
  balance: 186420.55,
  pendingBalance: 12880,
  usdtBalance: 15240.8,
  trxBalance: 860.25,
  usdtAddress: "TPrototype9xK2mQ7nR4wL8cH3vB6sD1aF",
  payRate: "1.20",
  transferRate: "1.50",
  logins: 328,
  icon: "",
  platformPublicKey: "PROTOTYPE-PLATFORM-PUBLIC-KEY",
  merchantPublicKey: "PROTOTYPE-MERCHANT-PUBLIC-KEY",
};

const home = {
  payAndWithdrawSuccessTotalNum: 1843,
  payFinishTotalAmount: 4286510.75,
  payFinishTotalNum: 1102,
  payNotNotifyTotalNum: 3,
  payNotifyFailedTotalNum: 2,
  payTotalCommission: 42865.11,
  payTotalNum: 1286,
  remainingBalance: 186420.55,
  todayPayAmount: 86420.5,
  todayPayCommission: 864.2,
  todayPayFinishNum: 96,
  todayWithdrawAmount: 41280,
  todayWithdrawCommission: 412.8,
  todayWithdrawFinishNum: 41,
  transferDownAmount: 520000,
  transferDownCount: 36,
  transferUpAmount: 760000,
  transferUpCount: 18,
  withdrawFinishTotalAmount: 2154300.2,
  withdrawFinishTotalNum: 741,
  withdrawNotNotifyTotalNum: 2,
  withdrawNotifyFailedTotalNum: 1,
  withdrawTotalCommission: 21543,
  withdrawTotalNum: 864,
};

const orderStatus = {
  1: "待支付",
  2: "支付中",
  3: "支付成功",
  4: "支付失败",
  7: "已完成",
  8: "已关闭",
};

const callbackStatus = {
  1: "未回调",
  2: "回调中",
  3: "回调失败",
  4: "回调成功",
  5: "无需回调",
};

const members = [
  { id: "W10086001", memberId: "MCH88421001", memberAccount: "rahul.sharma", realName: "Rahul Sharma", rechargeNum: 18, rechargeTotalAmount: 24600, withdrawNum: 6, withdrawTotalAmount: 9800, status: 1, buyStatus: 1, sellStatus: 1 },
  { id: "W10086002", memberId: "MCH88421002", memberAccount: "priya.nair", realName: "Priya Nair", rechargeNum: 9, rechargeTotalAmount: 15320, withdrawNum: 4, withdrawTotalAmount: 6200, status: 1, buyStatus: 1, sellStatus: 0 },
  { id: "W10086003", memberId: "MCH88421003", memberAccount: "amit.patel", realName: "Amit Patel", rechargeNum: 27, rechargeTotalAmount: 58440, withdrawNum: 11, withdrawTotalAmount: 22150, status: 1, buyStatus: 1, sellStatus: 1 },
  { id: "W10086004", memberId: "MCH88421004", memberAccount: "neha.gupta", realName: "Neha Gupta", rechargeNum: 3, rechargeTotalAmount: 2400, withdrawNum: 1, withdrawTotalAmount: 800, status: 0, buyStatus: 0, sellStatus: 0 },
  { id: "W10086005", memberId: "MCH88421005", memberAccount: "vikram.singh", realName: "Vikram Singh", rechargeNum: 14, rechargeTotalAmount: 31280, withdrawNum: 7, withdrawTotalAmount: 14600, status: 1, buyStatus: 0, sellStatus: 1 },
  { id: "W10086006", memberId: "MCH88421006", memberAccount: "ananya.iyer", realName: "Ananya Iyer", rechargeNum: 6, rechargeTotalAmount: 8900, withdrawNum: 2, withdrawTotalAmount: 2100, status: 1, buyStatus: 1, sellStatus: 1 },
  { id: "W10086007", memberId: "MCH88421007", memberAccount: "rohan.mehta", realName: "Rohan Mehta", rechargeNum: 21, rechargeTotalAmount: 47650, withdrawNum: 9, withdrawTotalAmount: 18920, status: 1, buyStatus: 1, sellStatus: 1 },
  { id: "W10086008", memberId: "MCH88421008", memberAccount: "kavya.reddy", realName: "", rechargeNum: 1, rechargeTotalAmount: 500, withdrawNum: 0, withdrawTotalAmount: 0, status: 1, buyStatus: 1, sellStatus: 0 },
];

function order(partial: Record<string, any>) {
  return {
    sourceType: 2,
    payType: 1,
    cost: 0,
    completionTime: "",
    tradeCallbackTime: "",
    ...partial,
  };
}

const collectOrders = [
  order({ id: 101, createTime: "2026-11-28 09:12:06", merchantOrder: "MO202611280018", externalMemberId: "MCH88421003", platformOrder: "PC202611280018", sourceType: 2, amount: 2500, cost: 30, completionTime: "2026-11-28 09:12:41", tradeCallbackTime: "2026-11-28 09:12:43", orderStatus: "7", tradeCallbackStatus: "4" }),
  order({ id: 102, createTime: "2026-11-28 08:46:19", merchantOrder: "MO202611280014", externalMemberId: "MCH88421001", platformOrder: "PC202611280014", sourceType: 1, amount: 800, cost: 9.6, completionTime: "2026-11-28 08:47:02", tradeCallbackTime: "", orderStatus: "7", tradeCallbackStatus: "1" }),
  order({ id: 103, createTime: "2026-11-28 08:21:33", merchantOrder: "MO202611280011", externalMemberId: "MCH88421007", platformOrder: "PC202611280011", sourceType: 2, amount: 5600, cost: 67.2, completionTime: "2026-11-28 08:22:10", tradeCallbackTime: "2026-11-28 08:22:28", orderStatus: "7", tradeCallbackStatus: "3" }),
  order({ id: 104, createTime: "2026-11-28 07:58:44", merchantOrder: "MO202611280009", externalMemberId: "MCH88421006", platformOrder: "PC202611280009", sourceType: 1, amount: 1200, cost: 14.4, completionTime: "", tradeCallbackTime: "", orderStatus: "2", tradeCallbackStatus: "1" }),
  order({ id: 105, createTime: "2026-11-27 22:16:08", merchantOrder: "MO202611270086", externalMemberId: "MCH88421005", platformOrder: "PC202611270086", sourceType: 2, amount: 9800, cost: 117.6, completionTime: "2026-11-27 22:16:40", tradeCallbackTime: "2026-11-27 22:17:02", orderStatus: "7", tradeCallbackStatus: "4" }),
  order({ id: 106, createTime: "2026-11-27 19:04:51", merchantOrder: "MO202611270071", externalMemberId: "MCH88421002", platformOrder: "PC202611270071", sourceType: 2, amount: 430, cost: 5.16, completionTime: "", tradeCallbackTime: "2026-11-27 19:10:12", orderStatus: "4", tradeCallbackStatus: "3" }),
  order({ id: 107, createTime: "2026-11-27 16:33:27", merchantOrder: "MO202611270054", externalMemberId: "MCH88421001", platformOrder: "PC202611270054", sourceType: 1, amount: 15000, cost: 180, completionTime: "2026-11-27 16:34:01", tradeCallbackTime: "2026-11-27 16:34:06", orderStatus: "7", tradeCallbackStatus: "4" }),
  order({ id: 108, createTime: "2026-11-27 11:12:40", merchantOrder: "MO202611270022", externalMemberId: "MCH88421008", platformOrder: "PC202611270022", sourceType: 2, amount: 500, cost: 6, completionTime: "", tradeCallbackTime: "", orderStatus: "1", tradeCallbackStatus: "5" }),
];

const payOrders = [
  order({ id: 201, createTime: "2026-11-28 10:02:14", merchantOrder: "MW202611280007", externalMemberId: "MCH88421003", platformOrder: "PW202611280007", sourceType: 2, amount: 3200, cost: 48, completionTime: "2026-11-28 10:04:22", tradeCallbackTime: "2026-11-28 10:04:25", orderStatus: "7", tradeCallbackStatus: "4" }),
  order({ id: 202, createTime: "2026-11-28 09:28:36", merchantOrder: "MW202611280005", externalMemberId: "MCH88421005", platformOrder: "PW202611280005", sourceType: 1, amount: 1800, cost: 27, completionTime: "2026-11-28 09:31:02", tradeCallbackTime: "", orderStatus: "7", tradeCallbackStatus: "1" }),
  order({ id: 203, createTime: "2026-11-28 08:11:09", merchantOrder: "MW202611280003", externalMemberId: "MCH88421007", platformOrder: "PW202611280003", sourceType: 2, amount: 7600, cost: 114, completionTime: "2026-11-28 08:14:48", tradeCallbackTime: "2026-11-28 08:15:03", orderStatus: "7", tradeCallbackStatus: "3" }),
  order({ id: 204, createTime: "2026-11-27 21:47:55", merchantOrder: "MW202611270041", externalMemberId: "MCH88421001", platformOrder: "PW202611270041", sourceType: 2, amount: 540, cost: 8.1, completionTime: "", tradeCallbackTime: "", orderStatus: "2", tradeCallbackStatus: "1" }),
  order({ id: 205, createTime: "2026-11-27 18:22:13", merchantOrder: "MW202611270033", externalMemberId: "MCH88421002", platformOrder: "PW202611270033", sourceType: 1, amount: 2100, cost: 31.5, completionTime: "", tradeCallbackTime: "2026-11-27 18:30:41", orderStatus: "4", tradeCallbackStatus: "4" }),
  order({ id: 206, createTime: "2026-11-27 15:09:28", merchantOrder: "MW202611270019", externalMemberId: "MCH88421006", platformOrder: "PW202611270019", sourceType: 2, amount: 4500, cost: 67.5, completionTime: "2026-11-27 15:12:06", tradeCallbackTime: "2026-11-27 15:12:11", orderStatus: "7", tradeCallbackStatus: "4" }),
  order({ id: 207, createTime: "2026-11-26 20:36:44", merchantOrder: "MW202611260028", externalMemberId: "MCH88421003", platformOrder: "PW202611260028", sourceType: 1, amount: 990, cost: 14.85, completionTime: "2026-11-26 20:39:17", tradeCallbackTime: "2026-11-26 20:39:20", orderStatus: "8", tradeCallbackStatus: "5" }),
];

const accountChanges = [
  { id: 1, merchantOrder: "MO202611280018", orderNo: "PC202611280018", createTime: "2026-11-28 09:12:43", changeType: "1", beforeChange: 183950.55, amountChange: 2470, afterChange: 186420.55, remark: "ARPAY 代收入账" },
  { id: 2, merchantOrder: "MO202611280018", orderNo: "PC202611280018", createTime: "2026-11-28 09:12:43", changeType: "5", beforeChange: 186420.55, amountChange: -30, afterChange: 186390.55, remark: "ARPAY 代收手续费" },
  { id: 3, merchantOrder: "MW202611280007", orderNo: "PW202611280007", createTime: "2026-11-28 10:04:22", changeType: "2", beforeChange: 189668.55, amountChange: -3200, afterChange: 186468.55, remark: "ARPAY 代付扣款" },
  { id: 4, merchantOrder: "MW202611280007", orderNo: "PW202611280007", createTime: "2026-11-28 10:04:22", changeType: "6", beforeChange: 186468.55, amountChange: -48, afterChange: 186420.55, remark: "ARPAY 代付手续费" },
  { id: 5, merchantOrder: "UP202611270016", orderNo: "UP202611270016", createTime: "2026-11-27 17:20:11", changeType: "4", beforeChange: 139668.55, amountChange: 50000, afterChange: 189668.55, remark: "财务上分 INR" },
  { id: 6, merchantOrder: "DN202611260004", orderNo: "DN202611260004", createTime: "2026-11-26 12:08:36", changeType: "3", beforeChange: 189668.55, amountChange: -50000, afterChange: 139668.55, remark: "下发至结算账户" },
  { id: 7, merchantOrder: "MO202611270054", orderNo: "PC202611270054", createTime: "2026-11-27 16:34:06", changeType: "24", beforeChange: 124848.55, amountChange: 14820, afterChange: 139668.55, remark: "ARUPI 代收入账" },
  { id: 8, merchantOrder: "MW202611270033", orderNo: "PW202611270033", createTime: "2026-11-27 18:30:41", changeType: "20", beforeChange: 187578.55, amountChange: 2100, afterChange: 189678.55, remark: "代付失败，金额退回" },
  { id: 9, merchantOrder: "MW202611270033", orderNo: "PW202611270033", createTime: "2026-11-27 18:30:41", changeType: "21", beforeChange: 189678.55, amountChange: 31.5, afterChange: 189710.05, remark: "代付手续费退回" },
  { id: 10, merchantOrder: "BN202611250002", orderNo: "BN202611250002", createTime: "2026-11-25 14:16:09", changeType: "18", beforeChange: 124348.55, amountChange: 500, afterChange: 124848.55, remark: "补单上分" },
];

const roles = [
  { id: 1, roleName: "超级管理员", remark: "商户全部菜单、资金下发与账号管理", enableFlag: 0 },
  { id: 2, roleName: "运营", remark: "订单、会员与报表查询", enableFlag: 0 },
  { id: 3, roleName: "财务", remark: "账变、报表导出与额度查看", enableFlag: 0 },
];

const users = [
  { id: 1, name: "prototype", mroleId: 1, enableFlag: 1, updateTime: "2026-11-28 09:41:18", createTime: "2024-06-18 10:24:00" },
  { id: 2, name: "cashier", mroleId: 2, enableFlag: 1, updateTime: "2026-11-26 16:12:40", createTime: "2025-03-02 09:18:00" },
  { id: 3, name: "finance", mroleId: 3, enableFlag: 1, updateTime: "2026-11-20 11:05:33", createTime: "2025-08-14 14:22:00" },
  { id: 4, name: "auditor", mroleId: 2, enableFlag: 0, updateTime: "2026-10-30 08:18:09", createTime: "2026-01-09 10:00:00" },
];

const exports = [
  { id: 11, exportType: 29, exportName: "代收订单_20261127", exportStatus: 1, exportUser: "prototype", exportTime: "2026-11-27 18:06:12", exportFinishTime: "2026-11-27 18:06:20" },
  { id: 12, exportType: 28, exportName: "代付订单_20261128", exportStatus: 0, exportUser: "finance", exportTime: "2026-11-28 10:16:44", exportFinishTime: "" },
  { id: 13, exportType: 30, exportName: "账变记录_20261126", exportStatus: 2, exportUser: "cashier", exportTime: "2026-11-26 19:42:03", exportFinishTime: "2026-11-26 19:42:09" },
  { id: 14, exportType: 29, exportName: "代收订单_20261120", exportStatus: 1, exportUser: "prototype", exportTime: "2026-11-20 09:11:28", exportFinishTime: "2026-11-20 09:11:36" },
];

const collectDaily = [
  { dateTime: "2026-11-22", money: 64210.4, orderNum: 148, successOrderNum: 129, totalFee: 770.52 },
  { dateTime: "2026-11-23", money: 71880, orderNum: 166, successOrderNum: 141, totalFee: 862.56 },
  { dateTime: "2026-11-24", money: 59340.25, orderNum: 132, successOrderNum: 110, totalFee: 712.08 },
  { dateTime: "2026-11-25", money: 80415.6, orderNum: 181, successOrderNum: 158, totalFee: 964.99 },
  { dateTime: "2026-11-26", money: 75620, orderNum: 170, successOrderNum: 149, totalFee: 907.44 },
  { dateTime: "2026-11-27", money: 92150.75, orderNum: 198, successOrderNum: 176, totalFee: 1105.81 },
  { dateTime: "2026-11-28", money: 86420.5, orderNum: 112, successOrderNum: 96, totalFee: 864.2 },
];

const payDaily = [
  { dateTime: "2026-11-22", money: 28640, orderNum: 62, successOrderNum: 54, totalFee: 429.6 },
  { dateTime: "2026-11-23", money: 34120.5, orderNum: 71, successOrderNum: 63, totalFee: 511.81 },
  { dateTime: "2026-11-24", money: 22480, orderNum: 48, successOrderNum: 41, totalFee: 337.2 },
  { dateTime: "2026-11-25", money: 39860, orderNum: 77, successOrderNum: 69, totalFee: 597.9 },
  { dateTime: "2026-11-26", money: 31240.75, orderNum: 66, successOrderNum: 58, totalFee: 468.61 },
  { dateTime: "2026-11-27", money: 45610, orderNum: 84, successOrderNum: 73, totalFee: 684.15 },
  { dateTime: "2026-11-28", money: 41280, orderNum: 49, successOrderNum: 41, totalFee: 412.8 },
];

const collectMonth = [
  { dateTime: "2026-06", money: 1684200, orderNum: 3920, successOrderNum: 3410, totalFee: 20210.4 },
  { dateTime: "2026-07", money: 1812360.5, orderNum: 4188, successOrderNum: 3662, totalFee: 21748.33 },
  { dateTime: "2026-08", money: 1748800, orderNum: 4012, successOrderNum: 3490, totalFee: 20985.6 },
  { dateTime: "2026-09", money: 1925400.25, orderNum: 4460, successOrderNum: 3904, totalFee: 23104.8 },
  { dateTime: "2026-10", money: 2056120, orderNum: 4726, successOrderNum: 4188, totalFee: 24673.44 },
  { dateTime: "2026-11", money: 1865420.5, orderNum: 4288, successOrderNum: 3764, totalFee: 22385.05 },
];

const payMonth = [
  { dateTime: "2026-06", money: 842600, orderNum: 1860, successOrderNum: 1612, totalFee: 12639 },
  { dateTime: "2026-07", money: 910240, orderNum: 2014, successOrderNum: 1748, totalFee: 13653.6 },
  { dateTime: "2026-08", money: 876110.5, orderNum: 1942, successOrderNum: 1680, totalFee: 13141.66 },
  { dateTime: "2026-09", money: 968400, orderNum: 2144, successOrderNum: 1866, totalFee: 14526 },
  { dateTime: "2026-10", money: 1022880, orderNum: 2268, successOrderNum: 1984, totalFee: 15343.2 },
  { dateTime: "2026-11", money: 894320.75, orderNum: 1986, successOrderNum: 1722, totalFee: 13414.81 },
];

function ok(data: any, total?: number) {
  return {
    code: "1",
    msg: "success",
    data,
    total: total ?? (Array.isArray(data) ? data.length : 0),
  };
}

function readBody(config: any) {
  const data = config?.data;
  if (!data) return {};
  if (typeof data === "string") {
    const text = data.trim();
    if (text.startsWith("{") || text.startsWith("[")) {
      try {
        return JSON.parse(text);
      } catch {
        return {};
      }
    }
    try {
      return Object.fromEntries(new URLSearchParams(text));
    } catch {
      return {};
    }
  }
  return typeof data === "object" ? data : {};
}

function filled(value: any) {
  return value !== undefined && value !== null && value !== "";
}

function includesText(value: any, keyword: any) {
  if (!filled(keyword)) return true;
  return String(value ?? "").toLowerCase().includes(String(keyword).trim().toLowerCase());
}

function same(value: any, query: any) {
  if (!filled(query)) return true;
  return String(value) === String(query);
}

function scaleReports(rows: any[], dateType: any) {
  const factor = String(dateType) === "2" ? 0.72 : String(dateType) === "3" ? 0.28 : 1;
  if (factor === 1) return rows;
  return rows.map((row) => ({
    ...row,
    money: Number((row.money * factor).toFixed(2)),
    orderNum: Math.round(row.orderNum * factor),
    successOrderNum: Math.round(row.successOrderNum * factor),
    totalFee: Number((row.totalFee * factor).toFixed(2)),
  }));
}

function filterOrders(list: any[], body: any) {
  return list.filter((row) => {
    return (
      same(row.tradeCallbackStatus, body.callbackStatus) &&
      same(row.orderStatus, body.orderStatus) &&
      same(row.sourceType, body.sourceType) &&
      includesText(row.merchantOrder, body.merchantOrder) &&
      includesText(row.platformOrder, body.platformOrder) &&
      includesText(row.externalMemberId, body.externalMemberId)
    );
  });
}

export function mockPayload(url = "", body: any = {}) {
  if (url.includes("/merchant/menu/currentUser") || url.includes("/merchant/menu/menuList")) return ok(flatMenus);
  if (url.includes("/merchant/menu/menuTree")) return ok(JSON.parse(JSON.stringify(menuTree)));
  if (url.includes("/merchant/role/selectPermission")) return ok(JSON.parse(JSON.stringify(menuTree)));
  if (url.includes("/merchantInfo/homePage")) return ok(home);
  if (url.includes("/merchantInfo/merchantInfo")) return ok(merchant);
  if (url.includes("/common/orderCallbackStatus")) return ok(callbackStatus);
  if (url.includes("/common/paymentOrderStatus")) return ok(orderStatus);
  if (url.includes("/collectionOrder/export")) return ok("代收订单_20261128");
  if (url.includes("/paymentOrder/export")) return ok("代付订单_20261128");
  if (url.includes("/merchantAccountChange/export")) return ok("账变记录_20261128");
  if (url.includes("/collectionOrder/query")) {
    const list = filterOrders(collectOrders, body);
    return ok(list, list.length);
  }
  if (url.includes("/paymentOrder/query")) {
    const list = filterOrders(payOrders, body);
    return ok(list, list.length);
  }
  if (url.includes("/merchantAccountChange/query")) {
    const list = accountChanges.filter((row) => same(row.changeType, body.changeType) && includesText(row.merchantOrder, body.merchantOrder) && includesText(row.orderNo, body.orderNo) && includesText(row.remark, body.remark));
    return ok(list, list.length);
  }
  if (url.includes("/merchantMember/listPage")) {
    const list = members.filter((row) => includesText(row.id, body.memberId) && includesText(row.memberId, body.externalMemberId) && includesText(row.memberAccount, body.memberAccount) && same(row.status, body.status) && same(row.buyStatus, body.buyStatus) && same(row.sellStatus, body.sellStatus));
    return ok(list, list.length);
  }
  if (url.includes("/merchant/role/listPage")) {
    const list = roles.filter((row) => includesText(row.roleName, body.roleName));
    return ok(list, list.length);
  }
  if (url.includes("/merchant/manager/getPage")) {
    const list = users.filter((row) => includesText(row.name, body.name) && same(row.mroleId, body.mroleId));
    return ok(list, list.length);
  }
  if (url.includes("/excelExportLog/listPage")) {
    const list = exports.filter((row) => includesText(row.exportName, body.exportName) && same(row.exportStatus, body.exportStatus));
    return ok(list, list.length);
  }
  if (url.includes("/excelExportLog/getExportUrl")) {
    return ok("data:text/plain;charset=utf-8," + encodeURIComponent("prototype export\n"));
  }
  return ok(true);
}

/** 代收、代付报表走不同路径，月报同样分开 */
export function mockPayloadByUrl(url = "", body: any = {}) {
  const payout = String(body.reportType) === "2";
  if (url.includes("/merchantDailyReport/query")) {
    const rows = scaleReports(payout ? payDaily : collectDaily, body.dateType);
    return ok(rows, rows.length);
  }
  if (url.includes("/merchantMonthReport/query")) {
    const rows = scaleReports(payout ? payMonth : collectMonth, body.dateType);
    return ok(rows, rows.length);
  }
  return mockPayload(url, body);
}

export function mockAxiosResponse(config: any) {
  const body = readBody(config);
  return {
    data: mockPayloadByUrl(config?.url || "", body),
    status: 200,
    statusText: "OK",
    headers: {},
    config,
  };
}

export function mockBlobResponse(config: any) {
  const url = config?.url || "";
  const title = url.includes("Month") ? "month" : "day";
  const kind = url.includes("Payment") || url.includes("payment") ? "payout" : "collection";
  const csv = `date,amount,successCount,fee\n2026-11-28,86420.50,96,864.20\n`;
  return {
    data: new Blob([csv], { type: "text/csv;charset=utf-8" }),
    status: 200,
    statusText: "OK",
    headers: { "content-disposition": `attachment; filename=prototype-${kind}-${title}.csv` },
    config,
  };
}
