<script setup>
import { computed, inject, nextTick, onMounted, ref } from 'vue'
import { message } from 'ant-design-vue'
import { CopyOutlined } from '@ant-design/icons-vue'
import { retryTask, state, taskById, taskStats } from '../data'
import DeliveryDetail from '../components/DeliveryDetail.vue'
import ImportResult from '../components/ImportResult.vue'
import {
  copyText,
  LANGS,
  dash,
  langLabel,
  listTitle,
  membersOfTypes,
  progressColor,
  scopeText,
  validMemberIds,
} from '../lib'

const nav = inject('nav')
const task = computed(() => taskById(nav.payload.taskId))
const lang = ref('zh')
const memberKeyword = ref('')
const importOpen = ref(false)
const retryOpen = ref(false)
const drawerOpen = ref(false)
const deliveryId = ref('')

const content = computed(() => task.value?.content?.[lang.value] || { title: '', body: '' })
const canRetry = computed(() => task.value && !!task.value.sentAt && taskStats(task.value.id).fail > 0)

const recipients = computed(() => {
  if (!task.value) return []
  const ids = task.value.sentAt
    ? task.value.recipients
    : task.value.scope === 'type'
      ? membersOfTypes(task.value.memberTypes)
      : validMemberIds(task.value.importRows)
  return ids
    .filter((id) => !memberKeyword.value || id.toLowerCase().includes(memberKeyword.value.trim().toLowerCase()))
    .map((id) => {
      const row = state.deliveries.find((item) => item.taskId === task.value.id && item.memberId === id)
      return {
        memberId: id,
        status: row?.status || '尚未投递',
        read: row?.status === '成功' ? (row.read ? '已读' : '未读') : '—',
        deliveredAt: row?.deliveredAt || '—',
        deliveryId: row?.id || '',
      }
    })
})

onMounted(() => {
  const anchor = nav.payload.anchor
  if (!anchor) return
  nextTick(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }))
})

function doRetry() {
  const count = retryTask(task.value.id)
  retryOpen.value = false
  message.success(`已重试 ${count} 人`)
}

function openDelivery(id) {
  if (!id) return
  deliveryId.value = id
  drawerOpen.value = true
}
</script>

<template>
  <a-empty v-if="!task" description="任务不存在" />
  <div v-else>
    <div class="detail-head">
      <h2>{{ listTitle(task.content) }}</h2>
      <div class="ops">
        <a-button @click="nav.openTaskList()">返回</a-button>
        <a-button type="primary" @click="nav.editTask(task.id)">编辑</a-button>
        <a-button :disabled="!canRetry" @click="retryOpen = true">重试失败</a-button>
      </div>
    </div>

    <section class="detail-block">
      <h3>发送配置</h3>
      <a-descriptions bordered size="small" :column="2">
        <a-descriptions-item label="任务编号">
          <span class="id-line">{{ task.id }}<CopyOutlined class="copy-icon" @click="copyText(task.id)" /></span>
        </a-descriptions-item>
        <a-descriptions-item label="任务标题">{{ listTitle(task.content) }}</a-descriptions-item>
        <a-descriptions-item label="客户端分类">{{ task.category }}</a-descriptions-item>
        <a-descriptions-item label="投递进度">
          <a-tag :color="progressColor(task.progress)">{{ task.progress }}</a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="接收范围" :span="2">
          <span>{{ scopeText(task) }}</span>
          <a-button v-if="task.scope === 'list' && task.fileName" type="link" size="small" @click="importOpen = true">查看导入</a-button>
        </a-descriptions-item>
        <a-descriptions-item label="人数">成功 {{ taskStats(task.id).success }} / 已读 {{ taskStats(task.id).read }}</a-descriptions-item>
        <a-descriptions-item label="创建人">{{ task.creator }}</a-descriptions-item>
        <a-descriptions-item label="创建时间">{{ task.createdAt }}</a-descriptions-item>
        <a-descriptions-item label="实际发送时间">{{ dash(task.sentAt) }}</a-descriptions-item>
      </a-descriptions>
    </section>

    <section class="detail-block">
      <h3>多语言文案</h3>
      <a-radio-group v-model:value="lang" style="margin-bottom: 8px">
        <a-radio-button v-for="item in LANGS" :key="item.key" :value="item.key">{{ item.label }}</a-radio-button>
      </a-radio-group>
      <a-descriptions bordered size="small" :column="1">
        <a-descriptions-item label="语言">{{ langLabel(lang) }}</a-descriptions-item>
        <a-descriptions-item label="消息标题">{{ dash(content.title) }}</a-descriptions-item>
        <a-descriptions-item label="消息正文"><div class="pre-text">{{ dash(content.body) }}</div></a-descriptions-item>
      </a-descriptions>
    </section>

    <section class="detail-block">
      <h3>跳转</h3>
      <a-descriptions bordered size="small" :column="2">
        <a-descriptions-item label="站内跳转路径" :span="2">{{ dash(task.jump.path) }}</a-descriptions-item>
        <a-descriptions-item label="中文按钮">{{ dash(task.jump.path ? task.jump.button.zh : '') }}</a-descriptions-item>
        <a-descriptions-item label="英文按钮">{{ dash(task.jump.path ? task.jump.button.en : '') }}</a-descriptions-item>
        <a-descriptions-item label="印地语按钮">{{ dash(task.jump.path ? task.jump.button.hi : '') }}</a-descriptions-item>
      </a-descriptions>
    </section>

    <section id="recipients" class="detail-block">
      <h3>正式收件名单</h3>
      <p v-if="!task.sentAt && task.scope === 'list'" class="form-tip">草稿尚未生成正式名单，以下为当前导入的有效会员。</p>
      <p v-else-if="!task.sentAt" class="form-tip">草稿尚未发送，以下为所选会员类型命中的会员，同一会员只保留一条。</p>
      <div class="search" style="padding-top: 0">
        <a-row>
          <a-col class="filter-item">
            <a-input v-model:value="memberKeyword" allow-clear placeholder="输入会员 ID 定位" />
          </a-col>
        </a-row>
      </div>
      <a-table
        size="small"
        bordered
        row-key="memberId"
        :pagination="false"
        :data-source="recipients"
        :columns="[
          { title: '钱包会员 ID', dataIndex: 'memberId' },
          { title: '投递状态', dataIndex: 'status', width: 110 },
          { title: '已读状态', dataIndex: 'read', width: 90 },
          { title: '投递时间', dataIndex: 'deliveredAt', width: 170 },
          { title: '操作', dataIndex: 'ops', width: 80 },
        ]"
      >
        <template #bodyCell="{ column, record }">
          <span v-if="column.dataIndex === 'memberId'" class="cell-link" @click="nav.openMember(record.memberId, record.deliveryId)">{{ record.memberId }}</span>
          <a-button v-else-if="column.dataIndex === 'ops'" type="link" size="small" :disabled="!record.deliveryId" @click="openDelivery(record.deliveryId)">查看</a-button>
        </template>
      </a-table>
    </section>

    <section class="detail-block">
      <h3>操作日志</h3>
      <a-table
        size="small"
        bordered
        :pagination="false"
        :data-source="task.logs"
        row-key="time"
        :columns="[
          { title: '时间', dataIndex: 'time', width: 170 },
          { title: '操作人', dataIndex: 'operator', width: 120 },
          { title: '操作', dataIndex: 'action', width: 120 },
          { title: '结果', dataIndex: 'result' },
        ]"
      />
    </section>

    <a-modal v-model:open="importOpen" title="导入结果" :footer="null" :width="640">
      <ImportResult :rows="task.importRows" :file-name="task.fileName" />
    </a-modal>
    <a-modal v-model:open="retryOpen" title="重试失败" ok-text="确认重试" cancel-text="取消" @ok="doRetry">
      <p>本次重试 {{ taskStats(task.id).fail }} 人。确认后按原文案、原收件范围重试仍失败的记录。</p>
    </a-modal>
    <a-drawer v-model:open="drawerOpen" title="投递详情" width="640">
      <DeliveryDetail :id="deliveryId" />
    </a-drawer>
  </div>
</template>
