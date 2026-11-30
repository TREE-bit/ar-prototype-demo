<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { CopyOutlined, SearchOutlined } from '@ant-design/icons-vue'
import { eventConflict, setTemplateStatus, state } from '../data'
import { CATEGORIES, JUMPS, copyText, exactText, includesText, inTime, interactionText } from '../lib'

const nav = inject('nav')

const interactionOptions = JUMPS.map((item) => ({
  value: item.value || 'none',
  label: item.value ? `跳转${item.label}` : '不跳转',
}))

function jumpKey(jump) {
  return jump?.target || 'none'
}

function emptyQuery() {
  return {
    id: '',
    name: '',
    trigger: '',
    interaction: undefined,
    category: undefined,
    enabled: undefined,
    operator: '',
    start: '',
    end: '',
  }
}

const query = reactive(emptyQuery())
const applied = ref(emptyQuery())
const page = ref({ current: 1, pageSize: 20 })

const filtered = computed(() => {
  const q = applied.value
  return state.templates.filter((item) => {
    const enabledText = item.enabled ? '启用' : '停用'
    return exactText(item.id, q.id)
      && includesText(item.name, q.name)
      && includesText(item.trigger, q.trigger)
      && (!q.interaction || jumpKey(item.jump) === q.interaction)
      && (!q.category || item.category === q.category)
      && (!q.enabled || enabledText === q.enabled)
      && includesText(item.operator, q.operator)
      && inTime(item.updatedAt, q.start, q.end)
  })
})

const pageRows = computed(() => {
  const start = (page.value.current - 1) * page.value.pageSize
  return filtered.value.slice(start, start + page.value.pageSize)
})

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

function toggle(record) {
  const next = !record.enabled
  const conflict = next ? eventConflict({ ...record, enabled: true }) : null
  Modal.confirm({
    title: next ? '启用模板' : '停用模板',
    content: conflict
      ? `同一事件「${record.event}」已启用 ${conflict.name}（${conflict.id}）。确认后将停用原模板，并启用当前模板。`
      : next
        ? `确认启用「${record.name}」？同一事件只保留一个启用模板。`
        : '停用后，该事件不再自动发送站内信。',
    okText: next ? '确认启用' : '确认停用',
    cancelText: '取消',
    onOk: () => {
      setTemplateStatus(record.id, next, true)
      message.success(next ? '已启用' : '已停用')
    },
  })
}
</script>

<template>
  <div class="page-fill">
    <div class="search">
        <a-row>
          <a-col class="filter-item">
            <a-input v-model:value="query.id" allow-clear placeholder="请输入模版ID" />
          </a-col>
          <a-col class="filter-item">
            <a-input v-model:value="query.name" allow-clear placeholder="请输入模板名称" />
          </a-col>
          <a-col class="filter-item">
            <a-input v-model:value="query.trigger" allow-clear placeholder="请输入触发事件" />
          </a-col>
          <a-col class="filter-item">
            <a-select v-model:value="query.interaction" allow-clear placeholder="请选择交互事件" :options="interactionOptions" popup-class-name="filter-popup" />
          </a-col>
          <a-col class="filter-item">
            <a-select v-model:value="query.category" allow-clear placeholder="请选择客户端分类" :options="CATEGORIES.map((item) => ({ value: item, label: item }))" />
          </a-col>
          <a-col class="filter-item">
            <a-select v-model:value="query.enabled" allow-clear placeholder="请选择状态" :options="[{ value: '启用', label: '启用' }, { value: '停用', label: '停用' }]" />
          </a-col>
          <a-col class="filter-item">
            <a-input v-model:value="query.operator" allow-clear placeholder="请输入操作人" />
          </a-col>
          <a-col flex="none">
            <div class="time-range">
              <span class="time-label">最后操作：</span>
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
          :scroll="{ x: 1480 }"
          :pagination="{
            current: page.current,
            pageSize: page.pageSize,
            total: filtered.length,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }"
          :columns="[
            { title: '模版ID', dataIndex: 'id', width: 140 },
            { title: '模板名称', dataIndex: 'name', width: 180 },
            { title: '触发事件', dataIndex: 'trigger', width: 280 },
            { title: '交互事件', dataIndex: 'interaction', width: 220 },
            { title: '客户端分类', dataIndex: 'category', width: 100 },
            { title: '状态', dataIndex: 'enabled', width: 80 },
            { title: '操作人', dataIndex: 'operator', width: 100 },
            { title: '最后操作', dataIndex: 'updatedAt', width: 160 },
            { title: '操作', dataIndex: 'ops', width: 120, fixed: 'right' },
          ]"
          @change="onTableChange"
        >
          <template #bodyCell="{ column, record }">
            <span v-if="column.dataIndex === 'id'" class="id-line">
              {{ record.id }}
              <CopyOutlined class="copy-icon" @click.stop="copyText(record.id)" />
            </span>
            <span v-else-if="column.dataIndex === 'name'">{{ record.name }}</span>
            <a-tooltip v-else-if="column.dataIndex === 'trigger'" :title="record.trigger">
              <span class="ellipsis">{{ record.trigger || '—' }}</span>
            </a-tooltip>
            <a-tooltip v-else-if="column.dataIndex === 'interaction'" :title="interactionText(record.jump)">
              <span class="ellipsis">{{ interactionText(record.jump) }}</span>
            </a-tooltip>
            <a-tag v-else-if="column.dataIndex === 'enabled'" :color="record.enabled ? 'success' : 'default'">{{ record.enabled ? '启用' : '停用' }}</a-tag>
            <div v-else-if="column.dataIndex === 'ops'" class="ops">
              <a-button type="link" size="small" @click="nav.editTemplate(record.id)">编辑</a-button>
              <a-button type="link" size="small" @click="toggle(record)">{{ record.enabled ? '停用' : '启用' }}</a-button>
            </div>
          </template>
        </a-table>
      </div>
  </div>
</template>
