<template>
  <div class="x-main">
    <div class="x-main-head">
      <div class="row middle">
        <button type="button" class="x-main-avatar" @click="toastLocked('个人资料')">
          <img class="img" src="/mine/avatar/0.jpg" alt="">
        </button>
        <div class="row between flex middle" @click="toastLocked('个人资料')">
          <div>
            <h5 class="name">{{ account.nickname || '暂无昵称' }}</h5>
            <p class="id row middle" @click.stop="copyText(account.uid, ' UID')">
              UID:{{ account.uid }}
              <svg class="ml5" width="10" height="12" viewBox="0 0 10 12" fill="none">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M2.5 1.375C2.5 0.822715 2.94772 0.375 3.5 0.375H9C9.55228 0.375 10 0.822715 10 1.375V8.125C10 8.67729 9.55228 9.125 9 9.125H8.125V3.75C8.125 2.92157 7.45343 2.25 6.625 2.25H2.5V1.375ZM1 2.875C0.447715 2.875 0 3.32272 0 3.875V10.625C0 11.1773 0.447715 11.625 1 11.625H6.5C7.05228 11.625 7.5 11.1773 7.5 10.625V3.875C7.5 3.32272 7.05228 2.875 6.5 2.875H1Z" fill="#B6BAC5" />
              </svg>
            </p>
          </div>
          <button type="button" class="seting" aria-label="设置" @click.stop="toastLocked('设置')">
            <svg width="9" height="12" viewBox="0 0 9 12" fill="none">
              <path d="M1.5 1.5L6.00008 6.00008L1.5 10.5002" stroke="#C9CCD3" stroke-width="3" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="x-main-wallet">
      <div class="x-main-card">
        <button type="button" class="bell" aria-label="消息中心" @click="enterInbox('mine')">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
            <path d="M6.2 9.4a5.8 5.8 0 1 1 11.6 0c0 3.7 1.05 5.15 1.7 5.9H4.5c.65-.75 1.7-2.2 1.7-5.9Z" stroke="#1F262F" stroke-width="1.7" />
            <path d="M10 18.3a2 2 0 0 0 4 0" stroke="#1F262F" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <i v-if="badgeText()" class="badge">{{ badgeText() }}</i>
        </button>
        <div class="row middle info">
          <div v-if="account.verified" class="card-name active row middle">
            <span>欢迎</span>
            <strong>{{ account.realName }}</strong>
            <svg width="20" height="13" viewBox="0 0 20 13" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M2 0.5C0.895431 0.5 0 1.39543 0 2.5V10.5C0 11.6046 0.89543 12.5 2 12.5H17.5C18.6046 12.5 19.5 11.6046 19.5 10.5V2.5C19.5 1.39543 18.6046 0.5 17.5 0.5H2ZM6.77642 6.82131C7.37062 6.47978 7.77077 5.83871 7.77077 5.10417C7.77077 4.0111 6.88467 3.125 5.79161 3.125C4.69854 3.125 3.81244 4.0111 3.81244 5.10417C3.81244 5.83872 4.21261 6.47981 4.80683 6.82133C3.54011 7.17629 2.625 8.19744 2.625 9.40179H8.95833C8.95833 8.19741 8.04319 7.17625 6.77642 6.82131ZM17.0042 3.3823C17.4525 3.70493 17.5543 4.32985 17.2317 4.7781L14.3537 8.77675C14.0311 9.225 13.4062 9.32684 12.9579 9.00421L10.9517 7.56028C10.5035 7.23765 10.4016 6.61273 10.7243 6.16448C11.0469 5.71623 11.6718 5.61439 12.1201 5.93701L13.3146 6.79678L15.6084 3.60977C15.9311 3.16151 16.556 3.05967 17.0042 3.3823Z" fill="#71D26F" />
            </svg>
          </div>
          <div v-else class="card-name row middle">
            暂未实名 <div class="bar">|</div> <button type="button" @click="toastLocked('实名认证')">去实名</button>
          </div>
          <div class="userLevel row">
            <img class="img" src="/mine/userLevel.svg" alt="">
            {{ account.level }}
          </div>
        </div>

        <div>
          <h3>总资产估值</h3>
          <div class="balance row middle">
            <div class="row">
              {{ actionTxt === 'ARB' ? account.balance : account.inrBalance }}
              <span class="pl5">
                <span class="currency">
                  <button type="button" @click.stop="showPopover = !showPopover">
                    {{ actionTxt }}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M10.292 5.6001H5.70803C5.02976 5.6001 4.65924 6.39118 5.09346 6.91225L7.38542 9.66261C7.70526 10.0464 8.29474 10.0464 8.61458 9.66261L10.9065 6.91225C11.3408 6.39118 10.9702 5.6001 10.292 5.6001Z" fill="#FFCE34" />
                    </svg>
                  </button>
                  <div v-if="showPopover" class="pop">
                    <button type="button" @click="pickCurrency('ARB')">ARB</button>
                    <button type="button" @click="pickCurrency('INR')">INR</button>
                  </div>
                </span>
              </span>
            </div>
          </div>
          <div class="overlist row middle">
            <div class="row middle">
              <svg class="mr6" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M11.6853 5.29113C12.2376 5.06704 12.6867 4.79897 13 4.50049V5.49978C13 5.64921 12.9712 5.79558 12.9159 5.9378C12.5411 5.66834 12.1276 5.44946 11.6853 5.29113ZM7.01075 5.99158C4.76247 5.91598 2.86423 5.32396 2 4.50049V5.49978C2 6.55889 3.44892 7.46418 5.49491 7.82844C5.84641 7.10057 6.36911 6.47086 7.01075 5.99158ZM5.14508 8.79938C3.74059 8.54941 2.61148 8.08264 2 7.5V8.49929C2 9.48064 3.24397 10.3299 5.05425 10.7391C5.01852 10.4979 5 10.2511 5 10C5 9.58612 5.05029 9.18399 5.14508 8.79938ZM5.34686 11.8335C3.84892 11.5935 2.64049 11.1103 2 10.5V11.4993C2 12.8009 4.18849 13.8702 6.98419 13.9884C6.25779 13.4383 5.68634 12.6943 5.34686 11.8335Z" fill="#95A4B1" />
                <ellipse cx="7.5" cy="2.5" rx="5.5" ry="2.5" fill="#95A4B1" />
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12.8 10C12.8 11.5464 11.5464 12.8 10 12.8C9.44396 12.8 8.92577 12.6379 8.49011 12.3584L12.3584 8.49011C12.6379 8.92577 12.8 9.44396 12.8 10ZM7.64158 11.5099L11.5099 7.64158C11.0742 7.36208 10.556 7.2 10 7.2C8.4536 7.2 7.2 8.4536 7.2 10C7.2 10.556 7.36208 11.0742 7.64158 11.5099ZM14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" fill="#95A4B1" />
              </svg>
              {{ account.arbFrozen }}
            </div>
            <div class="ml20 row middle">
              <svg class="mr6" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="7" r="7" fill="#95A4B1" />
                <path d="M4.5 5.5H11.5" stroke="#051528" stroke-width="1.2" stroke-linecap="round" />
                <path d="M11.5 5.5L9.5 3.5" stroke="#051528" stroke-width="1.2" stroke-linecap="round" />
                <path d="M11.5 8.5H4.5" stroke="#051528" stroke-width="1.2" stroke-linecap="round" />
                <path d="M4.5 8.5L6.5 10.5" stroke="#051528" stroke-width="1.2" stroke-linecap="round" />
              </svg>
              {{ account.inrFrozen }}
            </div>
          </div>
        </div>
        <button type="button" class="addres row between middle" @click="copyText(account.address, '钱包地址')">
          <p>钱包地址: <span>{{ account.address }}</span></p>
          <svg class="ml5" width="10" height="12" viewBox="0 0 10 12" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M2.5 1.375C2.5 0.822715 2.94772 0.375 3.5 0.375H9C9.55228 0.375 10 0.822715 10 1.375V8.125C10 8.67729 9.55228 9.125 9 9.125H8.125V3.75C8.125 2.92157 7.45343 2.25 6.625 2.25H2.5V1.375ZM1 2.875C0.447715 2.875 0 3.32272 0 3.875V10.625C0 11.1773 0.447715 11.625 1 11.625H6.5C7.05228 11.625 7.5 11.1773 7.5 10.625V3.875C7.5 3.32272 7.05228 2.875 6.5 2.875H1Z" fill="#B6BAC5" />
          </svg>
        </button>
      </div>
    </div>

    <div class="row between x-main-entry">
      <button type="button" class="entry-btn mr8" @click="toastLocked('奖励卡')">
        <img src="/mine/award.svg" alt="">
        <span>奖励卡</span>
      </button>
      <button type="button" class="entry-btn ml8" @click="toastLocked('团队中心')">
        <img src="/mine/team.svg" alt="">
        <span>团队中心</span>
      </button>
    </div>

    <div class="x-main-action">
      <button v-for="item in grid" :key="item.title" type="button" @click="toastLocked(item.title)">
        <img :src="item.icon" alt="">
        <span>{{ item.title }}</span>
      </button>
    </div>

    <div class="x-main-menu">
      <button type="button" class="cell" @click="enterInbox('mine')">
        <span class="cell-title row middle">
          <img src="/mine/inbox.svg" class="icon" alt="">
          消息中心
        </span>
        <span class="cell-side row middle">
          <em v-if="badgeText()" class="count">{{ badgeText() }}</em>
          <svg width="9" height="12" viewBox="0 0 9 12" fill="none">
            <path d="M1.49994 1.5L6.00002 6.00008L1.49994 10.5002" stroke="#C9CCD3" stroke-width="3" />
          </svg>
        </span>
      </button>
      <button v-for="item in menu" :key="item.title" type="button" class="cell" @click="toastLocked(item.title)">
        <span class="cell-title row middle">
          <img :src="item.icon" class="icon" alt="">
          {{ item.title }}
        </span>
        <span class="cell-side row middle">
          <svg width="9" height="12" viewBox="0 0 9 12" fill="none">
            <path d="M1.49994 1.5L6.00002 6.00008L1.49994 10.5002" stroke="#C9CCD3" stroke-width="3" />
          </svg>
        </span>
      </button>
    </div>

    <div class="logout-wrap">
      <button type="button" class="x-btn" @click="logoutOpen = true">退出</button>
    </div>

    <Teleport to=".phone">
    <div v-if="logoutOpen" class="logout-mask">
      <div class="logout-dialog" role="dialog">
        <h3>提示</h3>
        <p>是否确定要退出?</p>
        <div>
          <button type="button" @click="logoutOpen = false">取消</button>
          <button type="button" class="ok" @click="confirmLogout">确认</button>
        </div>
      </div>
    </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { badgeText, copyText, currentAccount, enterInbox, toastLocked } from '../store'

const account = computed(() => currentAccount())
const actionTxt = ref('ARB')
const showPopover = ref(false)
const logoutOpen = ref(false)

const grid = [
  { title: '实名认证', icon: '/mine/realName.svg' },
  { title: '收款信息', icon: '/mine/collection.svg' },
  { title: '支付密码', icon: '/mine/payment.svg' },
  { title: '我的申诉', icon: '/mine/explain.svg' },
  { title: '交易记录', icon: '/mine/record.svg' },
  { title: '用户须知', icon: '/mine/notice.svg' },
  { title: '买入教程', icon: '/mine/buy.svg' },
  { title: '卖出教程', icon: '/mine/sell.svg' },
  { title: '设置', icon: '/mine/setup.svg' },
]

const menu = [
  { title: '平台公告', icon: '/mine/gc.svg' },
  { title: '安全中心', icon: '/mine/securityCenter.svg' },
  { title: '客服中心', icon: '/mine/server.svg' },
  { title: '语言切换', icon: '/mine/lang.svg' },
  { title: '下载官方App', icon: '/mine/downloadAPP.svg' },
  { title: '活动', icon: '/mine/activity.svg' },
]

function pickCurrency(text) {
  actionTxt.value = text
  showPopover.value = false
}

function confirmLogout() {
  logoutOpen.value = false
  toastLocked('退出')
}
</script>

<style scoped>
.x-main { padding-bottom: 40px; color: #1f262f; }
.row { display: flex; }
.middle { align-items: center; }
.between { justify-content: space-between; }
.flex { flex: 1; min-width: 0; }
.ml5 { margin-left: 5px; }
.ml20 { margin-left: 20px; }
.mr6 { margin-right: 6px; }
.mr8 { margin-right: 8px; }
.pl5 { padding-left: 5px; }

.x-main-head { height: 105px; padding: 16px 15px 24px; }
.x-main-avatar {
  margin-right: 12px;
  padding: 0;
  border: 0;
  background: transparent;
  flex: none;
}
.x-main-avatar .img { height: 62px; width: 62px; border-radius: 62px; display: block; object-fit: cover; }
.name { margin: 0 0 8px; font-size: 20px; font-weight: 600; }
.id { margin: 0; color: #a2a7ac; font-size: 16px; }
.seting {
  height: 40px;
  width: 40px;
  border: 0;
  background: transparent;
  text-align: right;
  flex: none;
}

.x-main-wallet { position: relative; padding: 0 15px; margin-bottom: 24px; }
.x-main-card {
  position: relative;
  background: #041427;
  box-shadow: 0 4px 10px -2px rgba(19, 47, 80, 0.56);
  border-radius: 10px;
  min-height: 120px;
  padding: 16px;
}
.bell {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 18px;
  background: #f7f8fc;
  display: grid;
  place-items: center;
  z-index: 2;
}
.info { height: 18px; padding-right: 48px; }
.card-name { color: #9daebd; font-size: 12px; letter-spacing: -0.32px; font-weight: 500; }
.card-name.active, .card-name button { color: #ffce34; }
.card-name button { border: 0; background: transparent; padding: 0; font-size: 12px; font-weight: 500; }
.card-name svg { width: 20px; height: 18px; margin-left: 5px; }
.card-name strong { margin: 0 5px; }
.bar { margin: 0 5px; }
.userLevel {
  margin-left: 15px;
  background: linear-gradient(90deg, #446a80 9.68%, #345770 100%);
  font-size: 10px;
  font-weight: 500;
  font-family: Roboto, "Helvetica Neue", sans-serif;
  color: #ffcf6c;
  border-radius: 0 15px 15px 0;
  height: 13px;
  line-height: 13px;
  padding-right: 8px;
}
.userLevel .img { width: 18px; height: 18px; display: block; margin-left: -8px; margin-top: -3px; }
.x-main-card h3 { margin: 5px 0 0; color: #9daebd; font-weight: 400; font-size: 12px; }
.balance { color: #ffce34; font-size: 24px; margin: 4px 0 0; }
.balance > div { font-weight: 700; }
.balance span { font-size: 12px; font-weight: 400; }
.currency { position: relative; display: inline-flex; height: 16px; line-height: 16px; }
.currency > button {
  display: flex;
  align-items: center;
  height: 16px;
  border: 0;
  background: transparent;
  color: #ffce34;
  font-size: 12px;
  padding: 0;
}
.pop {
  position: absolute;
  top: 20px;
  left: 0;
  width: 39px;
  background: #fff;
  border-radius: 4px;
  z-index: 3;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
.pop button {
  display: block;
  width: 100%;
  height: 24px;
  border: 0;
  background: #fff;
  color: #a2a7ac;
  font-size: 12px;
  padding: 0;
}
.overlist { color: #95a4b1; font-size: 12px; margin-top: 4px; }
.addres {
  width: 100%;
  margin-top: 8px;
  padding: 5px 0 0;
  border: 0;
  border-top: 1px solid #0f2441;
  background: transparent;
  text-align: left;
  line-height: 20px;
  font-size: 12px;
  color: #95a4b1;
}
.addres p { margin: 0; display: flex; flex-direction: column; min-width: 0; }
.addres span { word-break: break-all; }

.x-main-entry { margin-bottom: 32px; padding: 0 15px; }
.entry-btn {
  flex: 1;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f8fc;
  border: 1px solid #f7f8fc;
  color: #1f262f;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
}
.entry-btn img { height: 20px; width: 20px; margin-right: 5px; }

.x-main-action { display: grid; grid-template-columns: repeat(3, 1fr); padding: 0 15px; }
.x-main-action button {
  border: 0;
  background: transparent;
  color: #1f262f;
  padding: 0;
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 13px;
}
.x-main-action img { width: 28px; height: 28px; display: block; margin-bottom: 5px; }

.x-main-menu { border-radius: 8px; overflow: hidden; margin: 0 15px; }
.cell {
  width: 100%;
  border: 0;
  border-bottom: 1px solid #fff;
  background: #f7f8fc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  color: #1f262f;
  font-size: 14px;
  letter-spacing: -0.32px;
  text-align: left;
}
.cell-title { min-width: 0; }
.icon { height: 28px; width: 28px; display: block; margin-right: 10px; }
.cell-side { margin-left: 10px; flex: none; }
.count { margin-right: 5px; }

.logout-wrap { padding: 0 15px; }
.x-btn {
  width: 100%;
  margin-top: 30px;
  height: 40px;
  border: 1px solid #fac10c;
  border-radius: 4px;
  background: #fac10c;
  color: #222;
  font-size: 16px;
  font-weight: 600;
}
.logout-mask {
  position: absolute;
  inset: 0;
  z-index: 6;
  background: rgba(0, 0, 0, 0.45);
  display: grid;
  place-items: center;
  padding: 36px;
}
.logout-dialog {
  width: 100%;
  background: #fff;
  border-radius: 12px;
  padding: 22px 18px 16px;
  text-align: center;
}
.logout-dialog h3 { margin: 0 0 10px; font-size: 16px; }
.logout-dialog p { margin: 0 0 18px; color: #5d6575; }
.logout-dialog div { display: flex; gap: 12px; }
.logout-dialog button {
  flex: 1;
  height: 40px;
  border: 0;
  border-radius: 8px;
  background: #f5f6fa;
  color: #1f262f;
  font-weight: 600;
}
.logout-dialog .ok { background: #fac10c; }
</style>
