<template>
  <div class="x-home">
    <div class="x-home-balance">
      我的总资产
      <button type="button" class="bell" aria-label="消息中心" @click="enterInbox('home')">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M6.2 9.4a5.8 5.8 0 1 1 11.6 0c0 3.7 1.05 5.15 1.7 5.9H4.5c.65-.75 1.7-2.2 1.7-5.9Z" stroke="#1F262F" stroke-width="1.7" />
          <path d="M10 18.3a2 2 0 0 0 4 0" stroke="#1F262F" stroke-width="1.7" stroke-linecap="round" />
        </svg>
        <i v-if="badgeText()" class="badge">{{ badgeText() }}</i>
      </button>
      <p>{{ account.balance }}<span>ARB</span></p>
    </div>

    <div class="x-banner">
      <div class="x-banner-swipe">
        <div class="banner" :style="{ transform: `translateX(-${bannerIndex * 100}%)` }">
          <button
            v-for="(src, index) in banners"
            :key="src"
            type="button"
            class="item"
            @click="toastLocked('查看详情')"
          >
            <img class="img" :src="src" alt="">
            <span class="detail">查看详情 <i>›</i></span>
            <span v-if="index === bannerIndex" class="slide-no">{{ index + 1 }}</span>
          </button>
        </div>
        <div class="dots">
          <button
            v-for="(_, index) in banners"
            :key="index"
            type="button"
            :class="{ on: index === bannerIndex }"
            :aria-label="`第${index + 1}张`"
            @click="bannerIndex = index"
          />
        </div>
      </div>
      <div class="shortcuts">
        <button v-for="item in shortcuts" :key="item.title" type="button" @click="toastLocked(item.title)">
          <span class="icon"><img :src="item.icon" alt=""></span>
          <p>{{ item.title }}</p>
        </button>
      </div>
    </div>

    <div class="x-home-nav">
      <button type="button" class="item buy" @click="toastLocked('买入')">
        <h5>买入 ARB</h5>
        <p>灵活买入</p>
      </button>
      <button type="button" class="item sell" @click="toastLocked('卖出')">
        <h5>卖出 ARB</h5>
        <p>高效快捷</p>
      </button>
    </div>

    <section class="x-home-order">
      <div class="title">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M7.54386 2C4.48675 2 2 4.48675 2 7.54386C2 10.601 4.48675 13.0877 7.54386 13.0877C10.601 13.0877 13.0877 10.601 13.0877 7.54386C13.0877 4.48675 10.601 2 7.54386 2ZM9.98498 5.10274H8.15984C8.2511 5.21681 8.34236 5.35369 8.38799 5.51339C8.45643 5.65028 8.47924 5.83279 8.50206 6.0153V6.01531H9.98498V6.74536H8.47924C8.4108 7.15602 8.2511 7.47542 8.00014 7.72637C7.74919 7.97733 7.40697 8.15984 7.01913 8.27392C7.01913 8.27392 7.24727 8.4108 7.33853 8.47924C7.42979 8.54769 7.52105 8.63894 7.6123 8.7302C7.67009 8.78798 7.71872 8.85492 7.7698 8.9252L7.76981 8.92522C7.79939 8.96593 7.82979 9.00776 7.86326 9.0496C7.95452 9.16367 8.04577 9.30056 8.13703 9.46026L9.41463 11.4451H8.36517L7.22446 9.59714C7.11039 9.41463 6.99632 9.25493 6.88225 9.11804C6.76818 8.98116 6.6541 8.8899 6.51722 8.79864C6.38034 8.70739 6.24345 8.66176 6.10657 8.61613L6.10656 8.61613C5.94686 8.5705 5.78716 8.54769 5.60465 8.54769H5.14836V7.79482H6.31189C6.47159 7.79482 6.6541 7.772 6.79099 7.72637C6.95069 7.68075 7.08757 7.6123 7.20165 7.52105C7.31572 7.42979 7.42979 7.31572 7.52105 7.20165C7.6123 7.06476 7.65793 6.92788 7.70356 6.76818H5.14836V6.03812H7.72637C7.70356 5.90123 7.65793 5.76435 7.58949 5.65028C7.52105 5.53621 7.4526 5.44495 7.33853 5.35369C7.22446 5.26244 7.11039 5.21681 6.95069 5.17118C6.79099 5.12555 6.63129 5.10274 6.42596 5.10274H5.14836V4.32705H10.0078V5.10274H9.98498ZM15.7872 2.09905L16.5938 2.90566L15.7425 3.75689H17.4909C19.517 3.75689 21.164 5.40392 21.164 7.42999V9.93955H20.0233V7.42999C20.0233 6.03392 18.887 4.8976 17.4909 4.8976H15.742L16.5938 5.74933L15.7872 6.55593L13.5587 4.32749L15.7872 2.09905ZM7.83326 17.5432L10.0617 19.7717L7.83326 22.0001L7.02665 21.1935L7.87738 20.3428H6.12929C4.10322 20.3428 2.4562 18.6958 2.4562 16.6697V14.1601H3.59691V16.6697C3.59691 18.0658 4.73322 19.2021 6.12929 19.2021H7.87888L7.02665 18.3498L7.83326 17.5432Z" fill="#5D6575"/>
          <path d="M16.0536 10.5096C12.9965 10.5096 10.5098 12.9964 10.5098 16.0535C10.5098 19.1106 12.9965 21.5974 16.0536 21.5974C19.1107 21.5974 21.5975 19.1106 21.5975 16.0535C21.5975 12.9964 19.1107 10.5096 16.0536 10.5096ZM17.6963 18.6543L17.24 17.3311H14.7988L14.3426 18.6543H13.43L15.6658 12.5857H16.3958L18.6316 18.6543H17.6963Z" fill="#5D6575"/>
          <path d="M15.0726 16.5098H16.9662L16.008 13.7493L15.0726 16.5098Z" fill="#5D6575"/>
        </svg>
        <p>您有<span>{{ account.order ? 1 : 0 }}</span>个进行中的订单</p>
      </div>
      <button v-if="account.order" type="button" class="item" @click="toast('进行中订单仍在首页处理，本原型不展开订单页')">
        <div class="head">
          <div class="tit" :class="account.order.side === '买入' ? 'type1' : 'type2'">{{ account.order.side }}</div>
          <div class="status" :class="account.order.status === '待支付' ? 'status-3' : 'status-4'">
            <span>{{ account.order.status }}</span>
            <span v-if="account.order.side === '卖出'" class="sub">1 / 1 ›</span>
          </div>
        </div>
        <div class="box">
          <p><span>金额</span><b>{{ account.order.amount }}</b></p>
          <p>
            <span>订单号</span>
            <em>
              {{ account.order.orderNo }}
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-label="复制订单号" @click.stop="copyText(account.order.orderNo, '订单号')">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M2.5 1.375C2.5 0.822715 2.94772 0.375 3.5 0.375H9C9.55228 0.375 10 0.822715 10 1.375V8.125C10 8.67729 9.55228 9.125 9 9.125H8.125V3.75C8.125 2.92157 7.45343 2.25 6.625 2.25H2.5V1.375ZM1 2.875C0.447715 2.875 0 3.32272 0 3.875V10.625C0 11.1773 0.447715 11.625 1 11.625H6.5C7.05228 11.625 7.5 11.1773 7.5 10.625V3.875C7.5 3.32272 7.05228 2.875 6.5 2.875H1Z" fill="#9399A6"/>
              </svg>
            </em>
          </p>
          <p class="tip">{{ orderTip }}</p>
        </div>
      </button>
      <div v-else class="empty">
        <img src="/home/empty.svg" alt="">
        <p>您还没有进行中的订单</p>
      </div>
    </section>

    <section class="x-qestion">
      <div class="title">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M8.05762 18.7666C8.40911 20.6081 10.0279 22 11.9718 22C13.9157 22 15.5346 20.6081 15.8861 18.7666H8.05762Z" fill="#5D6575"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6563 15.5215C18.415 14.1349 19.5439 11.9853 19.5439 9.57202C19.5439 5.39011 16.1538 2 11.9719 2C7.79001 2 4.3999 5.39011 4.3999 9.57202C4.3999 11.9853 5.52888 14.1349 7.2875 15.5215H16.6563Z" fill="#5D6575"/>
          <rect x="6.56348" y="16.0624" width="10.8172" height="2.16343" rx="1" fill="#5D6575"/>
          <path d="M9.34105 9.77208L11.3858 6.22191C11.5391 5.9558 11.9458 6.06455 11.9458 6.37164V8.3289C11.9458 8.49459 12.0801 8.6289 12.2458 8.6289H13.9072C14.1424 8.6289 14.2862 8.88726 14.1621 9.08711L12.0684 12.4605C11.9092 12.717 11.5135 12.6042 11.5135 12.3023L11.5135 10.5218C11.5135 10.3561 11.3792 10.2218 11.2135 10.2218H9.60102C9.37022 10.2218 9.22586 9.97208 9.34105 9.77208Z" fill="white"/>
        </svg>
        Q&A常见问题
      </div>
      <div class="tabs">
        <button type="button" :class="{ on: qaTab === 0 }" @click="qaTab = 0">新手问题</button>
        <button type="button" :class="{ on: qaTab === 1 }" @click="qaTab = 1">交易问题</button>
      </div>
      <div v-for="item in faqs[qaTab]" :key="item.title" class="cell" :class="{ open: opened === item.title }">
        <button type="button" class="head" @click="toggle(item.title)">
          <span>{{ item.title }}</span>
          <i>{{ opened === item.title ? '−' : '+' }}</i>
        </button>
        <div v-if="opened === item.title" class="body">
          <p :class="{ clamp: !full[item.title] }">{{ item.txt }}</p>
          <button type="button" class="look" :class="{ active: !full[item.title] }" @click="full[item.title] = !full[item.title]">
            {{ full[item.title] ? '全部收起' : '查看全文' }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { badgeText, copyText, currentAccount, enterInbox, toast, toastLocked } from '../store'

const account = computed(() => currentAccount())
const banners = ['/prototype/banner-1.jpg', '/prototype/banner-2.jpg', '/prototype/banner-3.jpg']
const shortcuts = [
  { title: '买入规则', icon: '/prototype/icon-1.jpg' },
  { title: '卖出规则', icon: '/prototype/icon-2.jpg' },
  { title: '客服中心', icon: '/prototype/icon-3.jpg' },
  { title: 'USDT充值', icon: '/prototype/icon-4.jpg' },
]
const bannerIndex = ref(0)
let timer = 0

const orderTip = computed(() => {
  const order = account.value.order
  if (!order) return ''
  if (order.side === '卖出' && order.status === '确认中') {
    return '订单确认中，请检查您的收款UPI，在您收到转帐前请不要点击“确认到账”。'
  }
  return order.tip
})

const newbie = [
  { title: '1.如何卖出ARB？', txt: "For a guide on selling ARB, navigate to the 'My' section and select 'Selling Tutorial.' This tutorial provides step-by-step instructions to optimize your ARB selling experience.  While selling ARB in AR wallet, Always check your UPI for received money before clicking confirm receipt." },
  { title: '2.如何提款至银行账户？', txt: "If you're using our AR Wallet C2C payment system, you'll need to sell ARB to a buyer. Through this process, the buyer can transfer funds to your UPI account. It's important to note that we do not currently support direct withdrawals to your bank account. Always remember to check your UPI account for make sure that you received the funds before confirming any transaction to avoid any potential losses!" },
  { title: '3.如何提现ARB到游戏账户？', txt: "To make a recharge from AR wallet to Game platform, please follow these steps :\nIf you don't have enough ARB :\n1. Go to deposit page at the game platform\n2. Choose 'ARPay' option to deposit\n3. Select or Enter the amount that you want to recharge\n4. Click 'Deposit'\n5. Transfer according to the UPI ID account information and amount prompted on the page\n6. Fill the right UTR number and upload the successful receipt payment details\n7. Click 'Payment Completed'\nIf you have enough ARB :\n1. Please go to deposit page at the game platform\n2. Choose 'ARPay' option to deposit\n3. Select or Enter the amount that you want to recharge\n4. Click 'Deposit'\n5. Enter your payment password\n6. Click 'Confirm Payment'\nIf you have any questions or need further assistance, please feel free to contact our customer service team." },
  { title: '4.卖出订单已完成，但UPI账户尚未收到资金', txt: "AR Wallet operates as a customer-to-customer platform. The buyer is also another customer who buy the ARB. We don't have access to the buyer or seller receiving account. The system is introduced to give you more financial independence and provide you with privacy. \nIt is very important to check your bank account to make sure you actually received the funds or not. If you receive the funds, you can click 'Confirm Receip', But if you do not receive the funds, please DO NOT CLICK 'Confirm Receipt'. If you haven't received the funds or you are experiencing any issues, click 'Appeal' for assistance. \nOur dedicated customer service team will promptly review your appeal. If you click 'Confirm Receipt' but you don't receive the money, then we are sorry for your loss. We cannot help you as this can happen by your own fault.\nWe have given warning before and please understand the warning that have been given. Thank you!" },
  { title: '5.如何实名认证?', txt: "To make a real name verification, please follow these steps :\n1. Go to 'My' menu \n2. Click 'Real name' Button\n3. Click 'Upload Image' Button\n4. Upload the clear and correct 'ID Card'\n5. Fill your 'Real Name'\n6. Fill in your 'ID number'\n7. Click 'Next (1/2)' Button\n8. Click 'Upload Image' Button\n9. Upload the clear and correct 'Selfie'\n10. Click 'Submit (2/2)' Button\nPlease keep in mind the following remarks while submitting your documents:\n1. Please use original government-issued documents for the photographs;\n2. Please place the documents on a monochrome background;\n3. When taking photos of documents, please make sure that they are clear and free of obscuration or reflection;\n4. Avoid using black and white photos\nIf you have any questions or need further assistance, please feel free to contact our customer service team." },
  { title: '6.提现什么时候能成功？', txt: "AR wallet is C2C payment system. For the C2C method, \nwe facilitate transactions between sellers and buyers through our matching process in AR Wallet. There is no guaranteed time frame for ARB sales. Keep selling until a potential buyer buys your ARB.\nPlease rest assured that our C2C AR Wallet platform is highly efficient, and transactions rarely fail due to the extensive user base. Matching between users is seamless and straightforward, ensuring smooth transactions." },
  { title: '7.如何停用AR钱包？', txt: "We want to clarify that there's no option to deactivate your AR Wallet account. However, you can choose not to use it if you prefer. Simply refrain from initiating transactions or accessing the wallet features. Your account will remain dormant until you decide to use it again. If you have any further questions or need assistance, please feel free to reach out. Thank you for your understanding. " },
  { title: '8.如何更改电话号码？', txt: "To change your phone number, please follow these steps: \nStep 1: Click on 'Bind phone.' \nStep 2: Click send to send the verification code. \nStep 3: Enter the verification code.\nStep 4: Click 'Next.'\nStep 5: Enter your new phone number. \nStep 6: Click send to the verification code and put your verification code. \nStep 7: Click 'Confirm.'" },
  { title: '9.我忘记了付款密码', txt: "To change your payment password, please follow these steps:\nStep 1: Click on 'Payment Password.'\nStep 2: Select 'Change Password.'\nStep 3: Click send to send the verification code.\nStep 4: Enter the verification code.\nStep 5: Click 'Next.'\nStep 6: Enter your new password.\nStep 7: Confirm your new password.\nStep 8: Provide a password hint.\nStep 9: Click 'Confirm.'" },
  { title: '10.如何添加 UPI ID？', txt: "To add payment UPI ID , please follow these steps:\nSTEP 1: Go to 'My' menu\nSTEP 2: Click 'Collection' Option\nSTEP 3: Click 'Add payment UPI' Button\nSTEP 4: Choose 'Receiving Bank'\nSTEP 5: Fill Correct Phone Number and 'OTP'\nSTEP 6: Click 'Add UPI' Button\nPayment Collection Successfully added and you can start to sell your ARB." },
]
const common = [
  { title: '1.没人买我的 ARB', txt: "AR wallet is C2C payment system. For the C2C method, we facilitate transactions between sellers and buyers through our matching process in AR Wallet.\nPlease rest assured that our C2C AR Wallet platform is highly efficient, and transactions rarely fail due to the extensive user base. Matching between users is seamless and straightforward, ensuring smooth transactions." },
  { title: '2.为何匹配过程需要这么长时间？', txt: "If you're using our AR Wallet C2C payment system, you'll need to sell ARB and wait a potential buyer buy your ARB. There is no guaranteed time frame for ARB sales. :\nIf the matching is 'Timeout', you can either click 'Cancel' to cancel the sell order or click 'Continue' to continue matchin and wait for a potential buyer to purchase your ARB coins." },
  { title: '3.我想取消订单。', txt: "You can't cancel the order if your order is 'Matching' state. You can\n wait till buyer buy your ARB or until the order entered 'Matching Timeout' to cancel by yourself." },
  { title: '4.买家继续发送虚假收据', txt: "We deeply regret, but we are unable to control all the actions of buyers. However, we would like to inform you to always double check whether you have received the funds or not before click 'Confirm Receipt'. AR wallet system runs on customer-to-customer payments, so it's super important to verify whether you receive the funds or not for the smooth transactions." },
  { title: '5.为何我的帐户被禁用？', txt: "If we have identified multiple instances of fraudulent activity, including placing buy orders using fake receipt payment. As a result, your account may be automatically disabled. \nIf you have any questions or need further assistance, please feel free to contact our customer service team." },
  { title: '6.我已经付款了，但还没有收到 ARB', txt: "Before proceeding with any transaction on C2C AR Wallet, we kindly ask you to review our buying and selling policies. Once you have paid funds to the seller, please don't cancel the order and you must confirm payment before the order become 'Timeout'. If the order timed out or cancelled by yourself, ARB will automatically returned to the seller and the other buyers will buy the ARB. Therefore, subsequent problems are not the responsibility of the platform. \nIf you have any questions or need further assistance, please feel free to contact our customer service team." },
  { title: '7.我无意中点击了确认收款，但没有收到资金', txt: "Before proceeding with any transaction on C2C AR Wallet, we kindly ask you to review our buying and selling policies. You should understand this is a customer to customer payment system. The buyer is also another customer like you and we don't have access to the buyers or seller receiving account. The system is introduced to give you more financial independence and provide you with privacy. \nIf you already confirm receipt we are unable to provide further assistance because it is beyond our responsibility. But we will banned the buyer for using fake payment receipts.\nIf you have any questions or need further assistance, please feel free to contact our customer service team." },
  { title: '8. 你们是诈骗公司吗？', txt: "AR wallet is C2C payment system. For the C2C method, \nwe facilitate transactions between sellers and buyers through our matching process in AR Wallet.\nBefore proceeding with any transaction on C2C AR Wallet, we kindly ask you to read our 'Risk Warning' in detail to avoid any potential losses.\nWARNING :\nPlease never share your One Time Password (OTP) with anyone, even if they claim to be from AR Wallet team. And we would like remind all our members that AR Wallet only have one online customer support and will never send a private chat to any users for asking OTP for any reason, and if you receive a suspicious message or call, feel free to contact our 24/7 customer service immediately." },
  { title: '9. AR Wallet 有电话客服吗？', txt: "AR Wallet doesn't have any call service. \nAR Wallet customer service only provides support via online Live chat and never sends any private chats to any users! \nPlease rest assured that our Official AR wallet customer service will never ask for your sensitive information, such as OTP, account number or payment password. Please carefully identify fraudulent behavior to avoid financial losses!\nIf you receive any suspicious messages or calls claiming to be the AR Wallet team, you can report it directly via our AR Wallet customer service Live Chat." },
]
const faqs = [newbie, common]
const qaTab = ref(0)
const opened = ref('')
const full = reactive({})

function toggle(title) {
  opened.value = opened.value === title ? '' : title
}

onMounted(() => {
  timer = window.setInterval(() => {
    bannerIndex.value = (bannerIndex.value + 1) % banners.length
  }, 3000)
})
onUnmounted(() => window.clearInterval(timer))
</script>

<style scoped>
.x-home { padding: 16px 15px 20px; color: #1f262f; }
.x-home-balance {
  position: relative;
  margin-top: 8px;
  color: #7e858e;
  font-weight: 500;
  line-height: 130%;
}
.bell {
  position: absolute;
  top: 0;
  right: 0;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 18px;
  background: #f7f8fc;
  display: grid;
  place-items: center;
}
.x-home-balance > p {
  margin: 3px 0 0;
  color: #1f262f;
  font-family: Roboto, "Helvetica Neue", sans-serif;
  font-size: 20px;
  font-weight: 700;
}
.x-home-balance > p span { padding-left: 5px; font-size: 14px; }

.x-banner-swipe {
  position: relative;
  margin: 10px -12px 0;
  padding: 0 12px;
  overflow: hidden;
}
.banner { display: flex; transition: transform .35s ease; }
.banner .item {
  position: relative;
  flex: 0 0 100%;
  height: 156px;
  padding: 0;
  border: 1px solid #ebebeb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}
.banner .img { width: 100%; height: 156px; object-fit: cover; display: block; }
.detail {
  position: absolute;
  left: 16px;
  bottom: 18px;
  color: #f5ba00;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: -0.32px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.detail i { font-style: normal; }
.slide-no {
  position: absolute;
  top: 8px;
  right: 20px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffc40b;
  color: #1f262f;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  text-align: center;
}
.dots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  display: flex;
  justify-content: center;
  gap: 6px;
}
.dots button {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .7);
}
.dots button.on { background: #fac10c; }
.shortcuts {
  display: flex;
  margin-top: 24px;
}
.shortcuts button {
  width: 25%;
  border: 0;
  background: transparent;
  color: #1f262f;
  padding: 0 2px;
  text-align: center;
}
.shortcuts .icon {
  width: 46px;
  height: 46px;
  margin: 0 auto 4px;
  border-radius: 46px;
  overflow: hidden;
  display: block;
}
.shortcuts img { width: 100%; height: 100%; object-fit: cover; display: block; }
.shortcuts p { margin: 0; height: 20px; line-height: 20px; font-size: 12px; overflow: hidden; }

.x-home-nav { display: flex; gap: 10px; margin: 24px 0; }
.x-home-nav .item {
  width: 50%;
  text-align: left;
  border-radius: 8px;
  padding: 16px 8px;
  border: 2px solid #ffe493;
  background: #fff9e7 url(/home/buy.svg) no-repeat 120px center;
  color: #fac00c;
  font-size: 11px;
}
.x-home-nav h5 { margin: 0; padding: 0 8px; font-size: 16px; font-weight: 600; }
.x-home-nav p { margin: 3px 0 0; padding: 0 8px; max-width: 100px; }
.x-home-nav .sell {
  background: #eaf9ef url(/home/sell.svg) no-repeat 120px center;
  color: #2cc660;
  border: 2px solid #aeedc3;
  font-size: 10px;
}
.x-home-nav .sell h5 { font-size: 16px; }

.x-home-order .title {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 500;
}
.x-home-order .title p { margin: 0; }
.x-home-order > .item {
  width: 100%;
  margin: 0 0 10px;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  color: inherit;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid #dcdde0;
  border-bottom: 0;
  border-radius: 8px 8px 0 0;
  background: #f7f8fc;
}
.tit {
  border-radius: 4px;
  color: #fff;
  padding: 4px 13px;
  font-size: 16px;
}
.tit.type1 { background: #fac10c; }
.tit.type2 { background: #2cc659; }
.status { font-size: 16px; display: flex; align-items: center; }
.status-3 { color: #63a1ff; }
.status-4 { color: #2cc660; }
.sub { padding-left: 4px; }
.box {
  padding: 16px 12px;
  border: 1px solid #dcdde0;
  border-radius: 0 0 8px 8px;
  color: #7e858e;
  font-size: 14px;
}
.box p { display: flex; align-items: center; justify-content: space-between; margin: 0 0 8px; }
.box b { color: #1f262f; font-size: 16px; }
.box em { color: #1f262f; font-style: normal; display: inline-flex; align-items: center; gap: 5px; }
.box .tip { display: block; margin: 0; padding-top: 8px; color: #1f262f; }
.empty { padding: 14px 0 17px; text-align: center; }
.empty img { width: 219px; display: block; margin: 0 auto; }
.empty p { margin: 0; color: #969799; font-size: 14px; }

.x-qestion { margin-top: 24px; }
.x-qestion > .title {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 500;
}
.tabs { display: flex; margin: 20px 0; }
.tabs button {
  min-width: 88px;
  height: 28px;
  margin-right: 15px;
  padding: 0 16px;
  border: 0;
  border-radius: 15px;
  background: transparent;
  color: #a2a7ac;
  font-size: 14px;
}
.tabs button.on { color: #1f262f; background: #ebecf0; }
.cell { margin-bottom: 4px; }
.cell > .head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 0;
  border-radius: 4px;
  background: #f2f3f7;
  color: #1f262f;
  padding: 12px 14px;
  font-size: 16px;
  letter-spacing: -0.32px;
  text-align: left;
}
.cell.open > .head { background: #fac10c; }
.cell > .head span { font-weight: 500; padding-left: 16px; text-indent: -1em; }
.cell > .head i { font-style: normal; font-size: 12px; font-weight: 600; margin-left: 10px; }
.body { background: #f8f8f8; border-radius: 4px; color: #1f262f; padding: 12px; }
.body p { margin: 0; line-height: 1.6; white-space: pre-line; }
.body .clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.look {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: 10px;
  border: 0;
  background: transparent;
  color: #f5ba00;
}
.look::after { content: "▴"; padding-left: 5px; }
.look.active::after { transform: rotate(180deg); padding-right: 5px; padding-left: 0; }
</style>
