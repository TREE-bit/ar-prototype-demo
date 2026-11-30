<script setup>
import { computed, h, provide, reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import { message } from 'ant-design-vue'
import {
  DeleteOutlined,
  DownOutlined,
  MailTwoTone,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons-vue'
import menus from './menus.json'
import logoUrl from './logo.svg'
import TaskList from './views/TaskList.vue'
import TaskForm from './views/TaskForm.vue'
import TaskDetail from './views/TaskDetail.vue'
import TemplateList from './views/TemplateList.vue'
import TemplateForm from './views/TemplateForm.vue'
import DeliveryList from './views/DeliveryList.vue'
import MemberInbox from './views/MemberInbox.vue'

const views = {
  'task-list': TaskList,
  'task-form': TaskForm,
  'task-detail': TaskDetail,
  'template-list': TemplateList,
  'template-form': TemplateForm,
  'delivery-list': DeliveryList,
  'member-inbox': MemberInbox,
}

const collapsed = ref(false)
const openKeys = ref(['emailManager'])
const nowText = ref('')
let timer = 0

function tick() {
  nowText.value = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

onMounted(() => {
  tick()
  timer = window.setInterval(tick, 30000)
})
onBeforeUnmount(() => window.clearInterval(timer))

const hiddenOrderMenus = new Set(['退款订单', 'USDT提现订单'])
const prototypeGroups = new Set(['member', 'emailManager'])

function prototypeLabel(text) {
  return h('span', { class: 'menu-proto-label' }, [
    text,
    h('i', { class: 'proto-mark' }, '原型'),
  ])
}

const menuItems = computed(() =>
  menus.map((group) => {
    const children = group.children
      .filter((page) => !(group.key === 'order' && hiddenOrderMenus.has(page.label)))
      .map((page) => ({ key: page.key, label: page.label }))
    if (group.key === 'emailManager') {
      const index = children.findIndex((item) => item.key === '/emailManager/pushTemp')
      children.splice(index + 1, 0, { key: 'inbox-task', label: '站内信任务' })
    }
    if (group.key === 'member') {
      const index = children.findIndex((item) => item.key === '/member/list')
      children.splice(index + 1, 0, { key: 'member-inbox', label: '会员详情' })
    }
    return {
      key: group.key,
      label: prototypeGroups.has(group.key) ? prototypeLabel(group.label) : group.label,
      children,
    }
  }),
)

const tabs = ref([{ key: 'task-list', title: '站内信任务', page: 'task-list', payload: {} }])
const activeTab = ref('task-list')
const shell = reactive({
  page: 'task-list',
  payload: {},
})

function openTab(key, title, page, payload = {}) {
  const found = tabs.value.find((item) => item.key === key)
  if (found) {
    found.title = title
    found.page = page
    found.payload = payload
  } else {
    tabs.value.push({ key, title, page, payload })
  }
  activeTab.value = key
  shell.page = page
  shell.payload = payload
  openKeys.value = [page === 'member-inbox' ? 'member' : 'emailManager']
}

shell.openTaskList = () => openTab('task-list', '站内信任务', 'task-list', {})
shell.createTask = () => openTab('task-form', '新建站内信任务', 'task-form', { taskId: '' })
shell.editTask = (taskId) => openTab('task-form', '编辑站内信任务', 'task-form', { taskId })
shell.openTaskDetail = (taskId, anchor = '') => openTab('task-detail', '站内信任务详情', 'task-detail', { taskId, anchor })
shell.openTemplateList = () => openTab('template-list', '站内信推送', 'template-list', {})
shell.createTemplate = () => openTab('template-form', '新建站内信推送', 'template-form', { templateId: '' })
shell.editTemplate = (templateId) => openTab('template-form', '编辑站内信推送', 'template-form', { templateId })
shell.openDelivery = (seed = {}) => openTab('delivery-list', '站内信投递记录', 'delivery-list', { seed, nonce: Date.now() })
shell.openMember = (memberId, deliveryId = '') => openTab('member-inbox', '会员详情', 'member-inbox', { memberId, deliveryId, nonce: Date.now() })

provide('nav', shell)

const viewKey = computed(() => {
  const payload = shell.payload || {}
  return [shell.page, payload.taskId, payload.templateId, payload.memberId, payload.deliveryId, payload.nonce, payload.anchor].join('|')
})

const selectedKeys = computed(() => {
  if (shell.page.startsWith('task')) return ['inbox-task']
  if (shell.page.startsWith('template')) return ['/emailManager/pushTemp']
  if (shell.page === 'member-inbox') return ['member-inbox']
  return []
})

const scrollPage = computed(() => ['task-form', 'task-detail', 'template-form'].includes(shell.page))

function onOpenChange(keys) {
  const latest = keys.find((key) => !openKeys.value.includes(key))
  openKeys.value = latest ? [latest] : []
}

function onMenuClick({ key }) {
  if (key === 'inbox-task') shell.openTaskList()
  else if (key === '/emailManager/pushTemp') shell.openTemplateList()
  else if (key === 'member-inbox') shell.openMember(shell.payload.memberId || 'W10021')
  else message.info('当前原型仅开放站内信相关页面')
}

function syncTab(key) {
  const tab = tabs.value.find((item) => item.key === key)
  if (!tab) return
  shell.page = tab.page
  shell.payload = tab.payload
  openKeys.value = [tab.page === 'member-inbox' ? 'member' : 'emailManager']
}

function onEdit(key, action) {
  if (action !== 'remove' || tabs.value.length === 1) return
  const index = tabs.value.findIndex((item) => item.key === key)
  const current = activeTab.value === key
  tabs.value.splice(index, 1)
  if (current) {
    const next = tabs.value[Math.max(0, index - 1)]
    activeTab.value = next.key
    syncTab(next.key)
  }
}

function closeOthers() {
  const current = tabs.value.find((item) => item.key === activeTab.value)
  if (current) tabs.value = [current]
}
</script>

<template>
  <a-config-provider
    :locale="zhCN"
    :theme="{ token: { colorPrimary: '#1677ff', fontSize: 12, fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif' } }"
  >
    <div class="shell">
      <aside class="sider" :class="{ collapsed }">
        <div class="logo">
          <img v-if="!collapsed" :src="logoUrl" alt="AR" />
          <svg v-else class="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M24 26H28L20 8H15L8 26H18.5L20 23.2L18.2 19.6L16.6 22.2H12.2L16.4 13L24 26Z" fill="#FFC40B" />
          </svg>
        </div>
        <a-menu
          class="sider-menu"
          mode="inline"
          :inline-collapsed="collapsed"
          :items="menuItems"
          :open-keys="collapsed ? [] : openKeys"
          :selected-keys="selectedKeys"
          @openChange="onOpenChange"
          @click="onMenuClick"
        />
      </aside>

      <section class="main">
        <header class="topbar">
          <a-button type="text" @click="collapsed = !collapsed">
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </a-button>
          <div class="topbar-side">
            <span>{{ nowText }}</span>
            <span>在线人数：<span class="online-count">128</span></span>
            <a-dropdown>
              <a-button type="text">中文 <DownOutlined /></a-button>
              <template #overlay>
                <a-menu>
                  <a-menu-item key="zh">中文</a-menu-item>
                  <a-menu-item key="en">English</a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
            <a-badge :count="3">
              <MailTwoTone style="font-size: 22px" />
            </a-badge>
            <a-dropdown>
              <a-button type="text">admin <DownOutlined /></a-button>
              <template #overlay>
                <a-menu>
                  <a-menu-item key="pwd">修改密码</a-menu-item>
                  <a-menu-item key="logout">退出登录</a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>
        </header>

        <div class="tabs-bar">
          <a-tabs v-model:activeKey="activeTab" type="editable-card" hide-add @change="syncTab" @edit="onEdit">
            <a-tab-pane v-for="tab in tabs" :key="tab.key" :tab="tab.title" :closable="tabs.length > 1" />
            <template #rightExtra>
              <a-tooltip title="关闭其他">
                <DeleteOutlined @click="closeOthers" />
              </a-tooltip>
            </template>
          </a-tabs>
        </div>

        <div class="page-card" :class="{ 'is-scroll': scrollPage }">
          <component :is="views[shell.page]" :key="viewKey" />
        </div>
      </section>
    </div>
  </a-config-provider>
</template>
