import { reactive } from 'vue'
import {
  blankJump,
  clone,
  formalMemberIds,
  MEMBER_LANG,
  membersOfTypes,
  merchantsForMember,
  now,
  pickContent,
} from './lib'
import taskRows from '../本地数据/站内信任务.json'
import templateRows from '../本地数据/站内信推送.json'
import { notifyClient } from './clientLink'

const COPY = {
  topup: {
    zh: {
      title: '周末充值活动提醒',
      body: '本周日 23:59 前完成充值即可获得周末奖励。充值成功后，奖励会记入账户。',
    },
    en: {
      title: 'Weekend top-up reward',
      body: 'Top up before Sunday 23:59 to receive the weekend reward. The reward is added after the top-up succeeds.',
    },
    hi: {
      title: 'सप्ताहांत रिचार्ज इनाम',
      body: 'रविवार 23:59 से पहले रिचार्ज करें और सप्ताहांत इनाम पाएं। रिचार्ज सफल होने के बाद इनाम जोड़ा जाएगा।',
    },
  },
  channel: {
    zh: {
      title: '商户通道恢复通知',
      body: '你关联商户的支付通道已恢复，可以继续卖出。',
    },
    en: {
      title: 'Channel restored',
      body: 'The payment channel for your linked merchant is available again. You can continue to sell.',
    },
    hi: {
      title: 'चैनल बहाल हो गया',
      body: 'आपके जुड़े व्यापारी का भुगतान चैनल फिर से उपलब्ध है। आप बिक्री जारी रख सकते हैं।',
    },
  },
  rule: {
    zh: {
      title: '卖出规则更新',
      body: '卖出规则将在生效期内更新。下单前请先查看最新说明。',
    },
    en: {
      title: 'Selling rules update',
      body: 'The selling rules will be updated during the effective period. Please review the latest instructions before placing a sell order.',
    },
    hi: {
      title: 'बिक्री नियम अपडेट',
      body: 'प्रभावी अवधि में बिक्री नियम अपडेट होंगे। ऑर्डर से पहले नया निर्देश देख लें।',
    },
  },
  riskTask: {
    zh: {
      title: '账户限制说明',
      body: '你的账户限制已经生效。请按客户端中的说明处理。',
    },
    en: {
      title: 'Account restriction notice',
      body: 'A restriction on your account is now in effect. Follow the instructions shown in the app.',
    },
    hi: {
      title: 'खाता प्रतिबंध सूचना',
      body: 'आपके खाते पर प्रतिबंध प्रभावी हो गया है। ऐप में दिए निर्देश का पालन करें।',
    },
  },
  festival: {
    zh: {
      title: '节日运营活动',
      body: '节日活动通知已送达。活动奖励会在消息进入消息中心后记入账户。',
    },
    en: {
      title: 'Festival campaign',
      body: 'The festival campaign is being delivered. Rewards are added after the campaign message arrives in your inbox.',
    },
    hi: {
      title: 'त्योहार अभियान',
      body: 'त्योहार अभियान भेजा जा रहा है। संदेश इनबॉक्स में आने के बाद इनाम जोड़ा जाएगा।',
    },
  },
  buy: {
    en: {
      title: 'Buy order completed',
      body: 'Your buy order has been completed. You can open the order to view the result.',
    },
    hi: { title: 'खरीद ऑर्डर पूरा हुआ', body: 'आपका खरीद ऑर्डर पूरा हो गया है। परिणाम देखने के लिए ऑर्डर खोलें।' },
  },
  buyOld: {
    en: {
      title: 'Your buy order was successful',
      body: 'The buy order succeeded. Open the order detail for the final amount.',
    },
    hi: { title: 'खरीद ऑर्डर सफल रहा', body: 'खरीद ऑर्डर सफल रहा। अंतिम राशि के लिए ऑर्डर विवरण खोलें।' },
  },
  sell: {
    en: {
      title: 'Sell order finished',
      body: 'Your parent sell order has reached a final result: partially filled. The unfinished amount is closed.',
    },
    hi: {
      title: 'बिक्री ऑर्डर समाप्त',
      body: 'आपका मूल बिक्री ऑर्डर आंशिक रूप से पूरा होकर बंद हो गया है।',
    },
  },
  supplement: {
    en: {
      title: 'Top-up completed',
      body: 'The missing amount has been credited after the appeal review.',
    },
    hi: { title: 'जमा पूरा हुआ', body: 'अपील समीक्षा के बाद शेष राशि जमा कर दी गई है।' },
  },
  deduct: {
    en: {
      title: 'Deduction completed',
      body: 'The deduction has been posted to your balance.',
    },
    hi: { title: 'कटौती पूरी हुई', body: 'कटौती आपके बैलेंस में दर्ज कर दी गई है।' },
  },
  kyc: {
    en: {
      title: 'Reconnect required',
      body: 'Your bank connection has stayed disconnected. Reconnect to continue selling.',
    },
    hi: { title: 'फिर से कनेक्ट करें', body: 'आपका बैंक कनेक्शन टूटा हुआ है। बिक्री जारी रखने के लिए फिर कनेक्ट करें।' },
  },
  risk: {
    en: {
      title: 'Receiving address limited',
      body: 'A restriction on the receiving address is now in effect. New collections to this address are paused.',
    },
    hi: { title: 'प्राप्ति पता सीमित', body: 'प्राप्ति पते पर प्रतिबंध प्रभावी है। इस पते पर नया संग्रह रुका हुआ है।' },
  },
  appeal: {
    en: {
      title: 'Appeal approved',
      body: 'Your appeal has been approved. The related order is updated.',
    },
    hi: { title: 'अपील स्वीकृत', body: 'आपकी अपील स्वीकृत हो गई है। संबंधित ऑर्डर अपडेट हो गया है।' },
  },
  freeze: {
    en: {
      title: 'Balance frozen',
      body: 'The freeze on the related balance has succeeded. You can view the fund record.',
    },
    hi: { title: 'बैलेंस फ्रीज', body: 'संबंधित बैलेंस फ्रीज हो गया है। फंड रिकॉर्ड देख सकते हैं।' },
  },
  orderFrozen: {
    en: {
      title: 'Order balance frozen',
      body: 'The balance reserved for your order has been frozen. It stays unavailable until the order is released. This message keeps the result at delivery.',
    },
    hi: {
      title: 'ऑर्डर बैलेंस फ्रीज',
      body: 'आपके ऑर्डर की राशि फ्रीज हो गई है। रिलीज होने तक यह राशि उपलब्ध नहीं है। यह संदेश भेजते समय का परिणाम रखता है।',
    },
  },
  kycDrop: {
    en: {
      title: 'KYC disconnected',
      body: 'Your KYC connection has been disconnected. Related orders cannot be confirmed automatically until you reconnect.',
    },
    hi: {
      title: 'KYC कनेक्शन टूटा',
      body: 'आपका KYC कनेक्शन टूट गया है। फिर से कनेक्ट करने तक संबंधित ऑर्डर अपने आप पुष्ट नहीं हो सकते।',
    },
  },
  orderUnfrozen: {
    en: {
      title: 'Order unfrozen',
      body: 'The frozen amount on your order has been released and returned to the available balance. This message keeps the result at delivery.',
    },
    hi: {
      title: 'ऑर्डर अनफ्रीज सफल',
      body: 'आपके ऑर्डर की फ्रीज राशि जारी होकर उपलब्ध बैलेंस में वापस आ गई है। यह संदेश भेजते समय का परिणाम रखता है।',
    },
  },
  autoCancel: {
    en: {
      title: 'Sell order cancelled',
      body: 'The time to continue matching has ended, and Continue matching was not selected. The sell order is now cancelled.',
    },
    hi: {
      title: 'बिक्री ऑर्डर रद्द',
      body: 'मैचिंग जारी रखने की समय सीमा समाप्त हो गई और जारी रखें नहीं चुना गया। बिक्री ऑर्डर रद्द हो गया है।',
    },
  },
  csComplete: {
    en: {
      title: 'Order completed',
      body: 'Customer service has marked this order as completed.',
    },
    hi: { title: 'ऑर्डर पूरा हुआ', body: 'कस्टमर सर्विस ने इस ऑर्डर को पूरा चिह्नित किया है।' },
  },
  csFail: {
    en: {
      title: 'Order failed',
      body: 'Customer service has marked this unpaid order as failed.',
    },
    hi: { title: 'ऑर्डर विफल', body: 'कस्टमर सर्विस ने इस अवैतनिक ऑर्डर को विफल चिह्नित किया है।' },
  },
  supplementOk: {
    en: {
      title: 'Supplement confirmed',
      body: 'Customer service supplemented a payment-timeout order. The seller available balance covered the deduction.',
    },
    hi: {
      title: 'पूरक पुष्टि',
      body: 'कस्टमर सर्विस ने भुगतान समय-समाप्ति ऑर्डर का पूरक किया। विक्रेता का उपलब्ध बैलेंस कटौती के लिए पर्याप्त था।',
    },
  },
  arrears: {
    en: {
      title: 'Arrears created',
      body: 'Customer service supplemented the order. The seller available balance was not enough, and the shortfall is recorded as arrears.',
    },
    hi: {
      title: 'बकाया उत्पन्न',
      body: 'कस्टमर सर्विस ने ऑर्डर का पूरक किया। विक्रेता का उपलब्ध बैलेंस पर्याप्त नहीं था, और कमी बकाया के रूप में दर्ज हुई।',
    },
  },
  pendingPay: {
    en: {
      title: 'Order awaiting payment',
      body: 'There is an order waiting for payment, and the buyer cashier has reached 80%.',
    },
    hi: {
      title: 'भुगतान लंबित ऑर्डर',
      body: 'एक ऑर्डर भुगतान की प्रतीक्षा में है, और खरीदार का कैशियर 80% तक पहुँच गया है।',
    },
  },
  autoDone: {
    en: {
      title: 'Order completed automatically',
      body: 'The order was paid successfully and completed by the system.',
    },
    hi: { title: 'ऑर्डर अपने आप पूरा', body: 'ऑर्डर का भुगतान सफल हुआ और सिस्टम ने उसे पूरा कर दिया।' },
  },
  autoFail: {
    en: {
      title: 'Order failed automatically',
      body: 'The order was not paid and failed automatically.',
    },
    hi: { title: 'ऑर्डर अपने आप विफल', body: 'ऑर्डर का भुगतान नहीं हुआ और वह अपने आप विफल हो गया।' },
  },
}

const BUTTON_ZH = {
  order: '查看订单',
  parentOrder: '查看母单',
  cashier: '打开收银台',
  home: '前往首页',
  merchantLink: '管理关联',
  fund: '查看记录',
  appeal: '查看申诉',
  kyc: '重新连接',
}

function jump(target, params, en, hi, path = '') {
  return { target, params, path, button: { zh: en ? (BUTTON_ZH[target] || '查看详情') : '', en, hi } }
}

const tasks = clone(taskRows)

function delivery(partial) {
  return {
    business: '',
    event: '',
    taskId: '',
    templateId: '',
    templateVersion: '',
    merchantIds: [],
    lang: 'en',
    status: '成功',
    deliveredAt: '',
    read: false,
    readAt: '',
    failReason: '',
    attempts: [],
    jump: blankJump(),
    ...partial,
  }
}

const deliveries = [
  delivery({
    id: 'D202611280001',
    taskId: 'T20261130001',
    memberId: 'W10021',
    lang: 'en',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:03',
    read: true,
    readAt: '2026-11-28 10:18:22',
    attempts: [{ time: '2026-11-28 10:00:03', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280002',
    taskId: 'T20261130001',
    memberId: 'W10022',
    lang: 'hi',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:04',
    read: true,
    readAt: '2026-11-28 11:02:47',
    attempts: [{ time: '2026-11-28 10:00:04', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280003',
    taskId: 'T20261130001',
    memberId: 'W10033',
    lang: 'en',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:04',
    read: false,
    attempts: [{ time: '2026-11-28 10:00:04', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280004',
    taskId: 'T20261130001',
    memberId: 'W10056',
    lang: 'hi',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:05',
    read: true,
    readAt: '2026-11-28 12:26:03',
    attempts: [{ time: '2026-11-28 10:00:05', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280005',
    taskId: 'T20261130001',
    memberId: 'W10077',
    lang: 'en',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:05',
    read: false,
    attempts: [{ time: '2026-11-28 10:00:05', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280006',
    taskId: 'T20261130001',
    memberId: 'W10102',
    lang: 'en',
    title: COPY.topup.zh.title,
    body: COPY.topup.zh.body,
    status: '成功',
    deliveredAt: '2026-11-28 10:00:06',
    read: false,
    attempts: [{ time: '2026-11-28 10:00:06', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611290001',
    taskId: 'T20261130002',
    memberId: 'W10021',
    merchantIds: ['M10086', 'M10021'],
    lang: 'en',
    title: COPY.channel.zh.title,
    body: COPY.channel.zh.body,
    status: '成功',
    deliveredAt: '2026-11-29 09:00:11',
    read: true,
    readAt: '2026-11-29 09:16:40',
    jump: jump('order', 'orderId=S20261129018', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-29 09:00:11', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611290002',
    taskId: 'T20261130002',
    memberId: 'W10077',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.channel.zh.title,
    body: COPY.channel.zh.body,
    status: '成功',
    deliveredAt: '2026-11-29 09:00:12',
    read: false,
    jump: jump('order', 'orderId=S20261129018', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-29 09:00:12', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611290003',
    taskId: 'T20261130002',
    memberId: 'W10118',
    merchantIds: ['M10021'],
    lang: 'hi',
    title: COPY.channel.zh.title,
    body: COPY.channel.zh.body,
    status: '成功',
    deliveredAt: '2026-11-29 09:00:12',
    read: false,
    jump: jump('order', 'orderId=S20261129018', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-29 09:00:12', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611290004',
    taskId: 'T20261130002',
    memberId: 'W10102',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.channel.zh.title,
    body: COPY.channel.zh.body,
    status: '失败',
    failReason: '收件箱写入超时',
    jump: jump('order', 'orderId=S20261129018', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-29 09:00:13', result: '失败', reason: '收件箱写入超时' }],
  }),
  delivery({
    id: 'D202611270001',
    taskId: 'T20261128003',
    memberId: 'W10301',
    lang: 'en',
    title: COPY.riskTask.zh.title,
    body: COPY.riskTask.zh.body,
    status: '失败',
    failReason: '收件箱写入超时',
    attempts: [{ time: '2026-11-27 12:00:08', result: '失败', reason: '收件箱写入超时' }],
  }),
  delivery({
    id: 'D202611270002',
    taskId: 'T20261128003',
    memberId: 'W10240',
    lang: 'en',
    title: COPY.riskTask.zh.title,
    body: COPY.riskTask.zh.body,
    status: '失败',
    failReason: '会员状态不可投递',
    attempts: [{ time: '2026-11-27 12:00:09', result: '失败', reason: '会员状态不可投递' }],
  }),
  delivery({
    id: 'D202611270003',
    taskId: 'T20261128003',
    memberId: 'W10118',
    lang: 'hi',
    title: COPY.riskTask.zh.title,
    body: COPY.riskTask.zh.body,
    status: '失败',
    failReason: '收件箱写入超时',
    attempts: [{ time: '2026-11-27 12:00:09', result: '失败', reason: '收件箱写入超时' }],
  }),
  delivery({
    id: 'D202611270004',
    taskId: 'T20261128003',
    memberId: 'W10048',
    lang: 'en',
    title: COPY.riskTask.zh.title,
    body: COPY.riskTask.zh.body,
    status: '失败',
    failReason: '会员状态不可投递',
    attempts: [{ time: '2026-11-27 12:00:10', result: '失败', reason: '会员状态不可投递' }],
  }),
  delivery({
    id: 'D202611300001',
    taskId: 'T20261127011',
    memberId: 'W10240',
    merchantIds: ['M10055'],
    lang: 'en',
    title: COPY.festival.zh.title,
    body: COPY.festival.zh.body,
    status: '成功',
    deliveredAt: '2026-11-30 08:00:02',
    read: false,
    attempts: [{ time: '2026-11-30 08:00:02', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611300002',
    taskId: 'T20261127011',
    memberId: 'W10301',
    merchantIds: ['M10055'],
    lang: 'en',
    title: COPY.festival.zh.title,
    body: COPY.festival.zh.body,
    status: '待投递',
    attempts: [{ time: '2026-11-30 08:00:03', result: '待投递', reason: '等待写入收件箱' }],
  }),
  delivery({
    id: 'D202611260011',
    business: '订单',
    event: '买入成功',
    templateId: 'TP2026001',
    templateVersion: 2,
    memberId: 'W10021',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.buyOld.en.title,
    body: COPY.buyOld.en.body,
    status: '成功',
    deliveredAt: '2026-11-26 14:21:08',
    read: true,
    readAt: '2026-11-26 14:22:51',
    jump: jump('order', 'orderId=B20261126077', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-26 14:21:08', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611260021',
    business: '订单',
    event: '卖出母单结果',
    templateId: 'TP2026002',
    templateVersion: 1,
    memberId: 'W10022',
    merchantIds: ['M10021'],
    lang: 'hi',
    title: COPY.sell.hi.title,
    body: COPY.sell.hi.body,
    status: '成功',
    deliveredAt: '2026-11-26 18:03:44',
    read: false,
    jump: jump('order', 'orderId=P20261126012', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-26 18:03:44', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611270021',
    business: '补单与申诉',
    event: '补单完成',
    templateId: 'TP2026003',
    templateVersion: 1,
    memberId: 'W10033',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.supplement.en.title,
    body: COPY.supplement.en.body,
    status: '成功',
    deliveredAt: '2026-11-27 15:11:20',
    read: true,
    readAt: '2026-11-27 15:18:02',
    jump: jump('order', 'orderId=B20261127003', 'View order', 'ऑर्डर देखें'),
    attempts: [{ time: '2026-11-27 15:11:20', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611280021',
    business: '资金',
    event: '扣款成功',
    templateId: 'TP2026004',
    templateVersion: 1,
    memberId: 'W10021',
    lang: 'en',
    title: COPY.deduct.en.title,
    body: COPY.deduct.en.body,
    status: '失败',
    failReason: '会员状态不可投递',
    jump: jump('fund', 'recordId=F20261128009', 'View record', 'रिकॉर्ड देखें'),
    attempts: [{ time: '2026-11-28 19:42:16', result: '失败', reason: '会员状态不可投递' }],
  }),
  delivery({
    id: 'D202611290021',
    business: 'KYC',
    event: '持续断连',
    templateId: 'TP2026005',
    templateVersion: 1,
    memberId: 'W10048',
    lang: 'en',
    title: COPY.kyc.en.title,
    body: COPY.kyc.en.body,
    status: '成功',
    deliveredAt: '2026-11-29 21:06:33',
    read: false,
    jump: jump('kyc', '', 'Reconnect', 'फिर कनेक्ट करें'),
    attempts: [{ time: '2026-11-29 21:06:33', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611290031',
    business: '风控',
    event: '限制生效',
    templateId: 'TP2026006',
    templateVersion: 1,
    memberId: 'W10102',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.risk.en.title,
    body: COPY.risk.en.body,
    status: '成功',
    deliveredAt: '2026-11-29 13:28:55',
    read: false,
    attempts: [{ time: '2026-11-29 13:28:55', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611250011',
    business: '补单与申诉',
    event: '申诉成功',
    templateId: 'TP2026007',
    templateVersion: 1,
    memberId: 'W10077',
    merchantIds: ['M10086'],
    lang: 'en',
    title: COPY.appeal.en.title,
    body: COPY.appeal.en.body,
    status: '成功',
    deliveredAt: '2026-11-25 17:44:12',
    read: true,
    readAt: '2026-11-25 18:01:29',
    jump: jump('appeal', 'appealId=A20261125006', 'View appeal', 'अपील देखें'),
    attempts: [{ time: '2026-11-25 17:44:12', result: '成功', reason: '' }],
  }),
  delivery({
    id: 'D202611240011',
    business: '资金',
    event: '冻结成功',
    templateId: 'TP2026008',
    templateVersion: 1,
    memberId: 'W10118',
    merchantIds: ['M10021'],
    lang: 'hi',
    title: COPY.freeze.hi.title,
    body: COPY.freeze.hi.body,
    status: '成功',
    deliveredAt: '2026-11-24 11:15:47',
    read: true,
    readAt: '2026-11-24 11:20:03',
    jump: jump('fund', 'recordId=F20261124002', 'View record', 'रिकॉर्ड देखें'),
    attempts: [{ time: '2026-11-24 11:15:47', result: '成功', reason: '' }],
  }),
]

const templates = clone(templateRows)

export const state = reactive({ tasks, templates, deliveries })

export function taskById(id) {
  return state.tasks.find((item) => item.id === id) || null
}

export function templateById(id) {
  return state.templates.find((item) => item.id === id) || null
}

export function deliveryById(id) {
  return state.deliveries.find((item) => item.id === id) || null
}

export function taskStats(taskId) {
  const rows = state.deliveries.filter((item) => item.taskId === taskId)
  return {
    success: rows.filter((item) => item.status === '成功').length,
    fail: rows.filter((item) => item.status === '失败').length,
    read: rows.filter((item) => item.status === '成功' && item.read).length,
  }
}

export function refreshProgress(task) {
  task.progress = task.sentAt ? '投递成功' : '草稿'
}

function nextId(prefix) {
  return `${prefix}${now().replace(/\D/g, '')}`
}

export function saveDraft(snapshot) {
  const form = clone(snapshot)
  const time = now()
  const prev = form.id ? taskById(form.id) : null
  if (!prev) {
    form.id = nextId('T')
    form.creator = 'admin'
    form.createdAt = time
    form.sentAt = ''
    form.recipients = []
    form.progress = '草稿'
    form.logs = [{ time, operator: 'admin', action: '创建任务', result: '保存草稿' }]
    state.tasks.unshift(form)
    return form.id
  }
  form.creator = prev.creator
  form.createdAt = prev.createdAt
  form.sentAt = prev.sentAt
  form.recipients = prev.recipients
  form.progress = prev.progress
  form.logs = [
    ...prev.logs,
    { time, operator: 'admin', action: prev.sentAt ? '编辑任务' : '保存草稿', result: prev.sentAt ? '已保存，已投递内容不变' : '保存草稿' },
  ]
  const index = state.tasks.findIndex((item) => item.id === form.id)
  state.tasks[index] = form
  return form.id
}

export function commitSend(snapshot) {
  const form = clone(snapshot)
  const time = now()
  const prev = form.id ? taskById(form.id) : null
  const members = form.scope === 'type' ? membersOfTypes(form.memberTypes) : formalMemberIds(form.importRows)
  if (!prev) {
    form.id = nextId('T')
    form.creator = 'admin'
    form.createdAt = time
    form.logs = []
  } else {
    form.creator = prev.creator
    form.createdAt = prev.createdAt
    form.logs = [...prev.logs]
  }
  form.sentAt = time
  form.recipients = members
  form.logs.push({ time, operator: 'admin', action: '正式发送', result: `成功 ${members.length} 人` })
  members.forEach((memberId, index) => {
    const picked = pickContent(form.content, MEMBER_LANG[memberId] || 'en')
    state.deliveries.unshift({
      id: `D${time.replace(/\D/g, '')}${String(index).padStart(2, '0')}`,
      business: '',
      event: '',
      taskId: form.id,
      templateId: '',
      templateVersion: '',
      memberId,
      merchantIds: merchantsForMember(memberId, form.merchantIds).map((item) => item.id),
      lang: picked.lang,
      title: picked.title,
      body: picked.body,
      category: form.category,
      status: '成功',
      deliveredAt: time,
      read: false,
      readAt: '',
      failReason: '',
      jump: clone(form.jump),
      attempts: [{ time, result: '成功', reason: '' }],
    })
  })
  form.progress = '投递成功'
  if (prev) {
    const index = state.tasks.findIndex((item) => item.id === form.id)
    state.tasks[index] = form
  } else {
    state.tasks.unshift(form)
  }
  publishToClient(form, 'send')
  return form.id
}

export function retryTask(taskId) {
  const task = taskById(taskId)
  if (!task || !task.sentAt) return 0
  const rows = state.deliveries.filter((item) => item.taskId === taskId && item.status === '失败')
  const time = now()
  rows.forEach((row) => {
    row.status = '成功'
    row.deliveredAt = time
    row.read = false
    row.readAt = ''
    row.failReason = ''
    row.attempts.push({ time, result: '成功', reason: '' })
  })
  task.logs.push({ time, operator: 'admin', action: '重试失败', result: `成功 ${rows.length} 人` })
  refreshProgress(task)
  if (rows.length) publishToClient(task, 'retry')
  return rows.length
}

function publishToClient(task, kind) {
  const zh = task.content?.zh || {}
  const button = String(task.jump?.path || '').trim() ? (task.jump?.button?.zh || '') : ''
  notifyClient({
    title: zh.title || '',
    body: zh.body || '',
    category: task.category || '运营',
    button,
    taskId: task.id || '',
    kind,
  })
}

export function eventConflict(form) {
  const event = form.event || form.name
  if (!form.enabled || !event) return null
  return state.templates.find((item) => item.id !== form.id && item.enabled && (item.event || item.name) === event) || null
}

export function saveTemplate(snapshot, { takeover = false } = {}) {
  const form = clone(snapshot)
  if (!form.event) form.event = form.name.trim()
  const hit = eventConflict(form)
  if (hit && !takeover) return { conflict: hit }
  const time = now()
  if (hit && takeover) {
    hit.enabled = false
    hit.operator = 'admin'
    hit.updatedAt = time
  }
  const prev = form.id ? templateById(form.id) : null
  const version = (prev?.version || 0) + 1
  const snap = {
    version,
    operator: 'admin',
    time,
    content: clone(form.content),
    jump: clone(form.jump),
    category: form.category,
  }
  form.version = version
  form.operator = 'admin'
  form.updatedAt = time
  form.channel = '站内信'
  form.versions = [snap, ...(prev?.versions || [])]
  if (prev) {
    const index = state.templates.findIndex((item) => item.id === form.id)
    state.templates[index] = form
  } else {
    form.id = nextId('TP')
    state.templates.unshift(form)
  }
  return { id: form.id }
}

export function setTemplateStatus(id, enabled, takeover = false) {
  const current = templateById(id)
  if (!current) return { ok: false }
  if (enabled) {
    const hit = eventConflict({ ...current, enabled: true })
    if (hit && !takeover) return { conflict: hit }
    if (hit) {
      hit.enabled = false
      hit.operator = 'admin'
      hit.updatedAt = now()
    }
  }
  current.enabled = enabled
  current.operator = 'admin'
  current.updatedAt = now()
  return { ok: true }
}

export function memberOptions() {
  return [...new Set(state.deliveries.map((item) => item.memberId))].sort()
}
