<script setup>
import { computed, inject, reactive, ref, watch } from 'vue'
import { CopyOutlined, SearchOutlined } from '@ant-design/icons-vue'
import { state } from '../data'
import DeliveryDetail from '../components/DeliveryDetail.vue'
import {
  CATEGORIES,
  DELIVERY_STATUS,
  READ_STATUS,
  copyText,
  dash,
  deliveryColor,
  exactText,
  inTime,
  includesText,
  readText,
} from '../lib'

const props = defineProps({
  memberId: { type: String, default: '' },
})

const nav = inject('nav')
const seed = nav.payload.seed || {}
const lockedMember = computed(() => props.memberId || '')

function emptyQuery() {
  return {
    memberId: '',
    taskId: '',
    title: '',
    body: '',
    category: undefined,
    status: undefined,
    read: undefined,
    start: '',
    end: '',
  }
}

const query = reactive({
  ...emptyQuery(),
  memberId: lockedMember.value || seed.memberId || '',
  taskId: seed.taskId || '',
  event: seed.event,
  status: seed.status,
  read: seed.read,
})
const applied = ref({ ...query })
const page = ref({ current: 1, pageSize: 20 })
const drawerOpen = ref(false)
const currentId = ref('')

function categoryOf(record) {
  if (record.category) return record.category
  const task = state.tasks.find((item) => item.id === record.taskId)
  if (task?.category) return task.category
  const template = state.templates.find((item) => item.id === record.templateId)
  if (template?.category) return template.category
  if (record.business === '订单' || record.business === '补单与申诉') return '交易'
  if (record.business) return '账户'
  return ''
}

const filtered = computed(() => {
  const q = applied.value
  return state.deliveries.filter((item) => {
    return exactText(item.memberId, q.memberId)
      && exactText(item.taskId, q.taskId)
      && includesText(item.title, q.title)
      && includesText(item.body, q.body)
      && (!q.category || categoryOf(item) === q.category)
      && (!q.status || item.status === q.status)
      && matchRead(item, q.read)
      && inTime(item.deliveredAt, q.start, q.end)
  })
})

const pageRows = computed(() => {
  const start = (page.value.current - 1) * page.value.pageSize
  return filtered.value.slice(start, start + page.value.pageSize)
})

function matchRead(record, read) {
  if (!read) return true
  if (record.status !== '成功') return false
  return read === '已读' ? !!record.read : !record.read
}

function search() {
  applied.value = { ...query }
  page.value.current = 1
}

function resetQuery() {
  Object.assign(query, emptyQuery(), { memberId: lockedMember.value })
  applied.value = { ...query }
  page.value.current = 1
}

watch(lockedMember, (id) => {
  if (!id) return
  query.memberId = id
  applied.value = { ...applied.value, memberId: id }
  page.value.current = 1
})

function onTableChange(pagination) {
  page.value.current = pagination.current
  page.value.pageSize = pagination.pageSize
}

function setRange(days) {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - days)
  const pad = (n) => String(n).padStart(2, '0')
  const fmt = (date, tail) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${tail}`
  query.start = fmt(start, '00:00:00')
  query.end = fmt(end, '23:59:59')
}

function openDetail(id) {
  currentId.value = id
  drawerOpen.value = true
}
</script>

<template>
  <div class="page-fill">
    <div class="search">
      <a-row>
        <a-col class="filter-item">
          <a-input v-model:value="query.title" allow-clear placeholder="请输入消息标题" />
        </a-col>
        <a-col class="filter-item">
          <a-input v-model:value="query.body" allow-clear placeholder="请输入消息内容" />
        </a-col>
        <a-col class="filter-item">
          <a-select v-model:value="query.category" allow-clear placeholder="请选择客户端分类" :options="CATEGORIES.map((item) => ({ value: item, label: item }))" />
        </a-col>
        <a-col class="filter-item">
          <a-select v-model:value="query.status" allow-clear placeholder="请选择投递状态" :options="DELIVERY_STATUS.map((item) => ({ value: item, label: item }))" />
        </a-col>
        <a-col class="filter-item">
          <a-select v-model:value="query.read" allow-clear placeholder="请选择已读状态" :options="READ_STATUS.map((item) => ({ value: item, label: item }))" />
        </a-col>
        <a-col flex="none">
          <div class="time-range">
            <span class="time-label">投递时间：</span>
            <a-date-picker v-model:value="query.start" show-time value-format="YYYY-MM-DD HH:mm:ss" placeholder="开始时间" style="width: 170px">
              <template #renderExtraFooter>
                <a-button size="small" type="link" @click="setRange(0)">今日</a-button>
                <a-button size="small" type="link" @click="setRange(3)">三天</a-button>
                <a-button size="small" type="link" @click="setRange(7)">一周</a-button>
                <a-button size="small" type="link" @click="setRange(30)">一个月</a-button>
              </template>
            </a-date-picker>
            ~
            <a-date-picker v-model:value="query.end" show-time value-format="YYYY-MM-DD HH:mm:ss" placeholder="结束时间" style="width: 170px" />
          </div>
        </a-col>
      </a-row>
      <a-row class="search-actions">
        <a-col>
          <a-button type="primary" @click="search"><SearchOutlined /> 搜索</a-button>
          <a-button type="primary" @click="resetQuery">重置</a-button>
        </a-col>
      </a-row>
    </div>

    <div class="table-wrap">
      <a-table
        bordered
        size="small"
        row-key="id"
        :data-source="pageRows"
        :scroll="{ x: 1280 }"
        :pagination="{
          current: page.current,
          pageSize: page.pageSize,
          total: filtered.length,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }"
        :columns="[
          { title: '消息编号', dataIndex: 'id', width: 150 },
          { title: '消息标题', dataIndex: 'title', width: 200 },
          { title: '消息内容', dataIndex: 'body', width: 260 },
          { title: '客户端分类', dataIndex: 'category', width: 100 },
          { title: '投递状态', dataIndex: 'status', width: 90 },
          { title: '投递时间', dataIndex: 'deliveredAt', width: 160 },
          { title: '已读状态', dataIndex: 'read', width: 90 },
          { title: '首次已读时间', dataIndex: 'readAt', width: 160 },
          { title: '操作', dataIndex: 'ops', width: 70, fixed: 'right' },
        ]"
        @change="onTableChange"
      >
        <template #bodyCell="{ column, record }">
          <span v-if="column.dataIndex === 'id'" class="id-line">
            <span class="cell-link" @click="openDetail(record.id)">{{ record.id }}</span>
            <CopyOutlined class="copy-icon" @click.stop="copyText(record.id)" />
          </span>
          <a-tooltip v-else-if="column.dataIndex === 'title'" :title="record.title">
            <span class="ellipsis cell-link" @click="openDetail(record.id)">{{ dash(record.title) }}</span>
          </a-tooltip>
          <a-tooltip v-else-if="column.dataIndex === 'body'" :title="record.body">
            <span class="ellipsis">{{ dash(record.body) }}</span>
          </a-tooltip>
          <span v-else-if="column.dataIndex === 'category'">{{ dash(categoryOf(record)) }}</span>
          <a-tag v-else-if="column.dataIndex === 'status'" :color="deliveryColor(record.status)">{{ record.status }}</a-tag>
          <span v-else-if="column.dataIndex === 'deliveredAt'">{{ dash(record.deliveredAt) }}</span>
          <span v-else-if="column.dataIndex === 'read'">{{ readText(record) }}</span>
          <span v-else-if="column.dataIndex === 'readAt'">{{ dash(record.status === '成功' ? record.readAt : '') }}</span>
          <a-button v-else-if="column.dataIndex === 'ops'" type="link" size="small" @click="openDetail(record.id)">查看</a-button>
        </template>
      </a-table>
    </div>

    <a-drawer v-model:open="drawerOpen" title="投递详情" width="640">
      <DeliveryDetail :id="currentId" />
    </a-drawer>
  </div>
</template>

