<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { CopyOutlined, SearchOutlined } from '@ant-design/icons-vue'
import { retryTask, state, taskStats } from '../data'
import ImportResult from '../components/ImportResult.vue'
import {
  CATEGORIES,
  PROGRESS,
  copyText,
  dash,
  exactText,
  includesText,
  inTime,
  listTitle,
  progressColor,
  scopeText,
} from '../lib'

const nav = inject('nav')
const showImport = ref(false)
const importTask = ref(null)
const retryOpen = ref(false)
const retryTarget = ref(null)

function emptyQuery() {
  return {
    id: '',
    category: undefined,
    progress: undefined,
    creator: '',
    start: '',
    end: '',
  }
}

const query = reactive(emptyQuery())
const applied = ref(emptyQuery())
const page = ref({ current: 1, pageSize: 20 })

const filtered = computed(() => {
  const q = applied.value
  return state.tasks.filter((item) => exactText(item.id, q.id)
    && (!q.category || item.category === q.category)
    && (!q.progress || item.progress === q.progress)
    && includesText(item.creator, q.creator)
    && inTime(item.createdAt, q.start, q.end))
})

const pageRows = computed(() => {
  const start = (page.value.current - 1) * page.value.pageSize
  return filtered.value.slice(start, start + page.value.pageSize)
})

const columns = [
  { title: '任务编号', dataIndex: 'id', width: 140 },
  { title: '任务标题', dataIndex: 'title', width: 180 },
  { title: '客户端分类', dataIndex: 'category', width: 100 },
  { title: '接收范围', dataIndex: 'scope', width: 280 },
  { title: '投递进度', dataIndex: 'progress', width: 100 },
  { title: '投递成功人数', dataIndex: 'success', width: 110 },
  { title: '已读人数', dataIndex: 'read', width: 80 },
  { title: '创建人', dataIndex: 'creator', width: 90 },
  { title: '创建时间', dataIndex: 'createdAt', width: 150 },
  { title: '实际发送时间', dataIndex: 'sentAt', width: 150 },
  { title: '操作', dataIndex: 'ops', width: 168, fixed: 'right' },
]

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

function setRange(days) {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - days)
  const pad = (n) => String(n).padStart(2, '0')
  const fmt = (date, tail) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${tail}`
  query.start = fmt(start, '00:00:00')
  query.end = fmt(end, '23:59:59')
}

function canRetry(record) {
  return !!record.sentAt && taskStats(record.id).fail > 0
}

function retryTip(record) {
  if (!record.sentAt) return '草稿尚未发送'
  if (!taskStats(record.id).fail) return '没有失败记录'
  return ''
}

function askRetry(record) {
  if (!canRetry(record)) return
  retryTarget.value = record
  retryOpen.value = true
}

function doRetry() {
  const count = retryTask(retryTarget.value.id)
  retryOpen.value = false
  message.success(`已重试 ${count} 人`)
}

function openImport(record) {
  importTask.value = record
  showImport.value = true
}
</script>

<template>
  <div class="page-fill">
    <div class="search">
      <a-row>
        <a-col class="filter-item">
          <a-input v-model:value="query.id" allow-clear placeholder="请输入任务编号" />
        </a-col>
        <a-col class="filter-item">
          <a-select v-model:value="query.category" allow-clear placeholder="请选择客户端分类" :options="CATEGORIES.map((item) => ({ value: item, label: item }))" />
        </a-col>
        <a-col class="filter-item">
          <a-select v-model:value="query.progress" allow-clear placeholder="请选择投递进度" :options="PROGRESS.map((item) => ({ value: item, label: item }))" />
        </a-col>
        <a-col class="filter-item">
          <a-input v-model:value="query.creator" allow-clear placeholder="请输入创建人" />
        </a-col>
        <a-col flex="none">
          <div class="time-range">
            <span class="time-label">创建时间：</span>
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
          <a-button type="primary" @click="nav.createTask()">新建</a-button>
        </a-col>
      </a-row>
    </div>

    <div class="table-wrap">
      <a-table
        bordered
        size="small"
        row-key="id"
        :columns="columns"
        :data-source="pageRows"
        :scroll="{ x: 1600 }"
        :pagination="{
          current: page.current,
          pageSize: page.pageSize,
          total: filtered.length,
          showSizeChanger: true,
          pageSizeOptions: ['10', '20', '50'],
          showTotal: (total) => `共 ${total} 条`,
        }"
        @change="onTableChange"
      >
        <template #bodyCell="{ column, record }">
          <span v-if="column.dataIndex === 'id'" class="id-line">
            <span class="cell-link" @click="nav.openTaskDetail(record.id)">{{ record.id }}</span>
            <CopyOutlined class="copy-icon" @click.stop="copyText(record.id)" />
          </span>
          <a-tooltip v-else-if="column.dataIndex === 'title'" :title="listTitle(record.content)">
            <span class="ellipsis cell-link" @click="nav.openTaskDetail(record.id)">{{ listTitle(record.content) }}</span>
          </a-tooltip>
          <a-tooltip v-else-if="column.dataIndex === 'scope'" :title="scopeText(record)">
            <span class="ellipsis cell-link" @click="record.scope === 'list' && record.fileName ? openImport(record) : nav.openTaskDetail(record.id, 'recipients')">{{ scopeText(record) }}</span>
          </a-tooltip>
          <a-tag v-else-if="column.dataIndex === 'progress'" class="cell-link" :color="progressColor(record.progress)" @click="nav.openTaskDetail(record.id)">
            {{ record.progress }}
          </a-tag>
          <span v-else-if="column.dataIndex === 'success'" class="cell-link" @click="nav.openDelivery({ taskId: record.id, status: '成功' })">{{ taskStats(record.id).success }}</span>
          <span v-else-if="column.dataIndex === 'read'" class="cell-link" @click="nav.openDelivery({ taskId: record.id, read: '已读' })">{{ taskStats(record.id).read }}</span>
          <span v-else-if="column.dataIndex === 'sentAt'">{{ dash(record.sentAt) }}</span>
          <div v-else-if="column.dataIndex === 'ops'" class="ops">
            <a-button type="link" size="small" @click="nav.openTaskDetail(record.id)">查看</a-button>
            <a-button type="link" size="small" @click="nav.editTask(record.id)">编辑</a-button>
            <a-tooltip :title="retryTip(record)">
              <span>
                <a-button type="link" size="small" :disabled="!canRetry(record)" @click="askRetry(record)">重试失败</a-button>
              </span>
            </a-tooltip>
          </div>
        </template>
      </a-table>
    </div>

    <a-modal v-model:open="showImport" title="导入结果" :footer="null" :width="640">
      <ImportResult v-if="importTask" :rows="importTask.importRows" :file-name="importTask.fileName" />
    </a-modal>

    <a-modal v-model:open="retryOpen" title="重试失败" ok-text="确认重试" cancel-text="取消" @ok="doRetry">
      <p>本次重试 {{ retryTarget ? taskStats(retryTarget.id).fail : 0 }} 人。</p>
      <p>将按原文案、原收件范围重试仍失败的记录，成功后重新统计人数。</p>
    </a-modal>
  </div>
</template>
