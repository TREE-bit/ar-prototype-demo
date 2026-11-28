<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import { message } from 'ant-design-vue'
import dayjs from 'dayjs'
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  CopyOutlined,
  DeleteOutlined,
  DownOutlined,
  ExportOutlined,
  MailTwoTone,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
} from '@ant-design/icons-vue'
import menus from './menus.json'
import logoUrl from './logo.svg'
import { OPTIONS, ROWS } from './mock.js'

const collapsed = ref(false)
const openKeys = ref(['order'])
const selectedKeys = ref(['freeze-log'])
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
  nextTick(measureTable)
  if (tableWrap.value) {
    tableObserver = new ResizeObserver(measureTable)
    tableObserver.observe(tableWrap.value)
  }
})
onBeforeUnmount(() => {
  window.clearInterval(timer)
  tableObserver?.disconnect()
})

function lockMenu() {
  openKeys.value = ['order']
  selectedKeys.value = ['freeze-log']
}

const hiddenOrderMenus = new Set(['退款订单', 'USDT提现订单'])

const menuItems = computed(() =>
  menus.map((group) => ({
    key: group.key,
    label: group.label,
    children: group.children
      .filter((page) => !(group.key === 'order' && hiddenOrderMenus.has(page.label)))
      .map((page) => ({
        key: page.key,
        label: page.label,
      })),
  })),
)

const COLUMNS = [
  { title: '订单号', dataIndex: 'orders', width: 210 },
  { title: '卖出会员', dataIndex: 'seller', width: 130 },
  { title: '订单来源', dataIndex: 'source', width: 118 },
  { title: '订单金额', dataIndex: 'orderAmount', width: 90 },
  { title: '实际金额', dataIndex: 'actualAmount', width: 90 },
  { title: '订单状态', dataIndex: 'status', width: 130 },
  { title: '冻结原因', dataIndex: 'reason', width: 150 },
  { title: '冻结对象', dataIndex: 'target', width: 90 },
  { title: '冻结状态', dataIndex: 'unfreezeStatus', width: 90 },
  { title: '冻结时间', dataIndex: 'freezeTime', width: 150 },
  { title: '卖出资金属性', dataIndex: 'fund', width: 96 },
  { title: '冻结金额', dataIndex: 'freezeAmount', width: 150 },
  { title: '自助解冻？', dataIndex: 'selfUnfreeze', width: 110 },
  { title: '解冻入口', dataIndex: 'entry', width: 120 },
  { title: '解冻结果', dataIndex: 'result', width: 150 },
  { title: '解冻时间', dataIndex: 'unfreezeTime', width: 170 },
  { title: '操作人', dataIndex: 'operator', width: 110 },
  { title: '申诉状态', dataIndex: 'appeal', width: 110 },
  { title: '补单标识', dataIndex: 'replenish', width: 150 },
  { title: '其他信息', dataIndex: 'extra', width: 240 },
]

function selfUnfreezeLabel(reason) {
  return reason === '自动失败冻结' || reason === 'Pending流水冻结' ? '是' : '否'
}

function orderLines(record) {
  return [
    { label: '撮合', value: record.platformOrder },
    { label: '买入', value: record.buyOrder },
    { label: '卖出', value: record.sellOrder },
  ]
}

function extraLines(record) {
  return [
    { label: '占用订单号', value: record.occupiedOrder },
    { label: '收款UPI', value: record.upi },
    { label: 'UPI是否一致', value: record.upiMatch },
  ]
}

const checkedKeys = ref(COLUMNS.map((item) => item.dataIndex))
const drawerOpen = ref(false)
const showMore = ref(false)

const query = reactive(emptyQuery())
const applied = ref(emptyQuery())

function emptyQuery() {
  return {
    platformOrder: '',
    buyOrder: '',
    sellOrder: '',
    seller: '',
    source: undefined,
    fund: undefined,
    orderAmount: '',
    actualAmount: '',
    status: undefined,
    reason: undefined,
    target: undefined,
    freezeAmount: '',
    remark: '',
    unfreezeStatus: undefined,
    selfUnfreeze: undefined,
    entry: undefined,
    result: undefined,
    deduct: '',
    owed: '',
    operator: undefined,
    autoFail: undefined,
    appeal: undefined,
    replenish: undefined,
    utr: '',
    occupiedOrder: '',
    upi: '',
    upiMatch: undefined,
    freezeStart: '',
    freezeEnd: '',
    unfreezeStart: '',
    unfreezeEnd: '',
  }
}

const selectFilters = [
  { key: 'source', label: '订单来源', options: OPTIONS.source },
  { key: 'status', label: '订单状态', options: OPTIONS.status },
  { key: 'target', label: '冻结对象', options: OPTIONS.target },
  { key: 'unfreezeStatus', label: '冻结状态', options: OPTIONS.unfreezeStatus },
  { key: 'selfUnfreeze', label: '自助解冻？', options: ['是', '否'] },
  { key: 'entry', label: '解冻入口', options: OPTIONS.entry },
  { key: 'appeal', label: '申诉状态', options: OPTIONS.appeal },
  { key: 'replenish', label: '补单标识', options: OPTIONS.replenish },
  { key: 'upiMatch', label: 'UPI是否一致', options: OPTIONS.upiMatch },
]

const textFilters = [
  { key: 'buyOrder', label: '买入订单号' },
  { key: 'sellOrder', label: '卖出订单号' },
  { key: 'seller', label: '卖出会员' },
  { key: 'occupiedOrder', label: '占用订单号' },
  { key: 'upi', label: '收款UPI' },
]

function includesText(value, keyword) {
  if (!keyword) return true
  return String(value || '').toLowerCase().includes(String(keyword).trim().toLowerCase())
}

function inTime(value, start, end) {
  if (!start && !end) return true
  if (!value) return false
  const current = dayjs(value)
  if (start && current.isBefore(dayjs(start))) return false
  if (end && current.isAfter(dayjs(end))) return false
  return true
}

const filteredRows = computed(() => {
  const q = applied.value
  return ROWS.filter((item) => {
    return (
      includesText(item.platformOrder, q.platformOrder) &&
      includesText(item.buyOrder, q.buyOrder) &&
      includesText(item.sellOrder, q.sellOrder) &&
      includesText(item.seller, q.seller) &&
      includesText(item.occupiedOrder, q.occupiedOrder) &&
      includesText(item.upi, q.upi) &&
      (!q.source || item.source === q.source) &&
      (!q.status || item.status === q.status) &&
      (!q.reason || item.reason === q.reason) &&
      (!q.target || item.target === q.target) &&
      (!q.unfreezeStatus || item.unfreezeStatus === q.unfreezeStatus) &&
      (!q.selfUnfreeze || selfUnfreezeLabel(item.reason) === q.selfUnfreeze) &&
      (!q.entry || item.entry === q.entry) &&
      (!q.appeal || item.appeal === q.appeal) &&
      (!q.replenish || item.replenish === q.replenish) &&
      (!q.upiMatch || item.upiMatch === q.upiMatch) &&
      inTime(item.freezeTime, q.freezeStart, q.freezeEnd) &&
      inTime(item.unfreezeTime, q.unfreezeStart, q.unfreezeEnd)
    )
  })
})

const page = ref({ current: 1, pageSize: 20 })

const pageRows = computed(() => {
  const start = (page.value.current - 1) * page.value.pageSize
  return filteredRows.value.slice(start, start + page.value.pageSize)
})

const visibleColumns = computed(() =>
  COLUMNS.filter((item) => checkedKeys.value.includes(item.dataIndex)).map((item) => ({
    ...item,
    key: item.dataIndex,
  })),
)

const tableWrap = ref(null)
const tableBodyY = ref(420)
let tableObserver

function measureTable() {
  const el = tableWrap.value
  if (!el) return
  tableBodyY.value = Math.max(160, el.clientHeight - 86)
}

watch(showMore, () => nextTick(measureTable))

function search() {
  applied.value = { ...query }
  page.value.current = 1
}

function resetQuery() {
  Object.assign(query, emptyQuery())
  applied.value = emptyQuery()
  page.value.current = 1
}

function onTableChange(pagination) {
  page.value.current = pagination.current
  page.value.pageSize = pagination.pageSize
}

function copyText(text) {
  if (!text) return
  navigator.clipboard.writeText(text).then(() => {
    message.success('copy success')
  })
}

function showCell(value) {
  return value === undefined || value === null || value === '' ? '-' : value
}

function cellText(column, record, text) {
  if (column.dataIndex === 'selfUnfreeze') return selfUnfreezeLabel(record.reason)
  return showCell(text)
}

function tipText(column, record, text) {
  const value = cellText(column, record, text)
  if (!value || value === '-') return null
  if (column.dataIndex === 'freezeAmount' || column.dataIndex === 'result') return value
  return value.length > 8 ? value : null
}

function setRange(which, days) {
  const end = dayjs().endOf('day')
  const start = dayjs().subtract(days, 'day').startOf('day')
  if (which === 'freeze') {
    query.freezeStart = start.format('YYYY-MM-DD HH:mm:ss')
    query.freezeEnd = end.format('YYYY-MM-DD HH:mm:ss')
  } else {
    query.unfreezeStart = start.format('YYYY-MM-DD HH:mm:ss')
    query.unfreezeEnd = end.format('YYYY-MM-DD HH:mm:ss')
  }
}

function confirmExport() {
  message.success('请求成功，前往导出列表查看，请勿重复操作。')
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
          :open-keys="openKeys"
          :selected-keys="selectedKeys"
          @openChange="lockMenu"
          @click="lockMenu"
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
          <a-tabs active-key="freeze-log" type="editable-card" hide-add>
            <a-tab-pane key="freeze-log" tab="冻结解冻日志" :closable="false" />
            <template #rightExtra>
              <DeleteOutlined />
            </template>
          </a-tabs>
        </div>

        <div class="page-card">
          <div class="search">
            <a-row>
              <a-col class="filter-item">
                <a-input v-model:value="query.platformOrder" allow-clear placeholder="请输入撮合订单号" />
              </a-col>
              <a-col class="filter-item">
                <a-select
                  v-model:value="query.reason"
                  allow-clear
                  placeholder="请选择冻结原因"
                  :dropdown-match-select-width="false"
                  :options="OPTIONS.reason.map((item) => ({ value: item, label: item }))"
                />
              </a-col>
              <template v-if="showMore">
                <a-col v-for="item in textFilters" :key="item.key" class="filter-item">
                  <a-input v-model:value="query[item.key]" allow-clear :placeholder="`请输入${item.label}`" />
                </a-col>
                <a-col v-for="item in selectFilters" :key="item.key" class="filter-item">
                  <a-select
                    v-model:value="query[item.key]"
                    allow-clear
                    :placeholder="`请选择${item.label}`"
                    :dropdown-match-select-width="false"
                    :options="item.options.map((option) => ({ value: option, label: option }))"
                  />
                </a-col>
                <a-col flex="none">
                  <div class="time-range">
                    <span class="time-label">冻结时间：</span>
                    <a-date-picker
                      v-model:value="query.freezeStart"
                      show-time
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="开始时间"
                      style="width: 170px"
                    >
                      <template #renderExtraFooter>
                        <a-button size="small" type="link" @click="setRange('freeze', 0)">今日</a-button>
                        <a-button size="small" type="link" @click="setRange('freeze', 3)">三天</a-button>
                        <a-button size="small" type="link" @click="setRange('freeze', 7)">一周</a-button>
                        <a-button size="small" type="link" @click="setRange('freeze', 30)">一个月</a-button>
                      </template>
                    </a-date-picker>
                    ~
                    <a-date-picker
                      v-model:value="query.freezeEnd"
                      show-time
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="结束时间"
                      style="width: 170px"
                    />
                  </div>
                </a-col>
                <a-col flex="none">
                  <div class="time-range">
                    <span class="time-label">解冻时间：</span>
                    <a-date-picker
                      v-model:value="query.unfreezeStart"
                      show-time
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="开始时间"
                      style="width: 170px"
                    >
                      <template #renderExtraFooter>
                        <a-button size="small" type="link" @click="setRange('unfreeze', 0)">今日</a-button>
                        <a-button size="small" type="link" @click="setRange('unfreeze', 3)">三天</a-button>
                        <a-button size="small" type="link" @click="setRange('unfreeze', 7)">一周</a-button>
                        <a-button size="small" type="link" @click="setRange('unfreeze', 30)">一个月</a-button>
                      </template>
                    </a-date-picker>
                    ~
                    <a-date-picker
                      v-model:value="query.unfreezeEnd"
                      show-time
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="结束时间"
                      style="width: 170px"
                    />
                  </div>
                </a-col>
              </template>
              <ArrowDownOutlined v-if="!showMore" class="fold-icon" @click="showMore = true" />
              <ArrowUpOutlined v-else class="fold-icon" @click="showMore = false" />
            </a-row>
            <a-row class="search-actions">
              <a-col>
                <a-button type="primary" @click="search">
                  <SearchOutlined />
                  搜索
                </a-button>
                <a-button type="primary" @click="resetQuery">重置</a-button>
                <a-popconfirm title="确定导出吗？" ok-text="确定" cancel-text="取消" @confirm="confirmExport">
                  <a-button type="primary">
                    <ExportOutlined />
                    导出
                  </a-button>
                </a-popconfirm>
                <a-button @click="drawerOpen = true">筛选展示列</a-button>
              </a-col>
            </a-row>
          </div>

          <div ref="tableWrap" class="table-wrap">
            <a-table
              bordered
              size="small"
              row-key="platformOrder"
              :columns="visibleColumns"
              :data-source="pageRows"
              :scroll="{ x: 2600, y: tableBodyY }"
              :pagination="{
                current: page.current,
                pageSize: page.pageSize,
                total: filteredRows.length,
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50'],
                showTotal: (total) => `共 ${total} 条`,
              }"
              @change="onTableChange"
            >
              <template #bodyCell="{ column, record, text }">
                <div v-if="column.dataIndex === 'orders'" class="stack-lines">
                  <div v-for="line in orderLines(record)" :key="line.label" class="stack-line">
                    <a-tooltip overlay-class-name="cell-tip" :title="`${line.label}：${line.value || '-'}`">
                      <span class="stack-text">{{ line.label }}：{{ line.value || '-' }}</span>
                    </a-tooltip>
                    <CopyOutlined v-if="line.value" class="copy-icon" @click.stop="copyText(line.value)" />
                  </div>
                </div>
                <div v-else-if="column.dataIndex === 'seller'" class="stack-line">
                  <span class="ellipsis">{{ record.seller || '-' }}</span>
                  <CopyOutlined v-if="record.seller" class="copy-icon" @click.stop="copyText(record.seller)" />
                </div>
                <a-tooltip v-else-if="column.dataIndex === 'reason'" overlay-class-name="cell-tip">
                  <template #title>
                    <div class="tip-line">冻结说明：{{ record.remark || '-' }}</div>
                  </template>
                  <span class="ellipsis">{{ record.reason }}</span>
                </a-tooltip>
                <div v-else-if="column.dataIndex === 'extra'" class="stack-lines">
                  <div v-for="line in extraLines(record)" :key="line.label" class="stack-line">
                    <a-tooltip overlay-class-name="cell-tip" :title="`${line.label}：${line.value || '-'}`">
                      <span class="stack-text" :class="{ 'cell-empty': !line.value }">{{ line.label }}：{{ line.value || '-' }}</span>
                    </a-tooltip>
                  </div>
                </div>
                <a-tooltip
                  v-else
                  overlay-class-name="cell-tip"
                  :title="tipText(column, record, text)"
                >
                  <span class="ellipsis" :class="{ 'cell-empty': cellText(column, record, text) === '-' }">
                    {{ cellText(column, record, text) }}
                  </span>
                </a-tooltip>
              </template>
            </a-table>
          </div>
        </div>
      </section>
    </div>

    <a-drawer v-model:open="drawerOpen" title="筛选展示列" placement="right" :width="360">
      <a-checkbox-group v-model:value="checkedKeys" style="display: flex; flex-direction: column; gap: 8px">
        <a-checkbox v-for="item in COLUMNS" :key="item.dataIndex" :value="item.dataIndex">
          {{ item.title }}
        </a-checkbox>
      </a-checkbox-group>
    </a-drawer>
  </a-config-provider>
</template>
