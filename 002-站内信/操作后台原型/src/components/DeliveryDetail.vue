<script setup>
import { computed, inject } from 'vue'
import { CopyOutlined } from '@ant-design/icons-vue'
import { deliveryById } from '../data'
import { copyText, dash, deliveryColor, jumpLabel, langLabel, readText } from '../lib'

const props = defineProps({ id: String })
const nav = inject('nav')
const record = computed(() => deliveryById(props.id))
const failedDraft = computed(() => record.value && record.value.status === '失败' && record.value.body)
const buttonText = computed(() => {
  const jump = record.value?.jump
  if (!jump?.target && !jump?.path) return ''
  return jump.button?.[record.value.lang] || jump.button?.en || ''
})
</script>

<template>
  <a-empty v-if="!record" description="记录不存在" />
  <template v-else>
    <a-alert
      v-if="failedDraft"
      type="warning"
      show-icon
      message="拟发送内容"
      description="文案已生成，但尚未写入收件箱。"
      style="margin-bottom: 12px"
    />
    <a-descriptions bordered size="small" :column="1">
      <a-descriptions-item label="消息编号">
        <span class="id-line">
          {{ record.id }}
          <CopyOutlined class="copy-icon" @click="copyText(record.id)" />
        </span>
      </a-descriptions-item>
      <a-descriptions-item label="实际语言">{{ langLabel(record.lang) }}</a-descriptions-item>
      <a-descriptions-item :label="failedDraft ? '拟发送标题' : '消息标题'">{{ record.title }}</a-descriptions-item>
      <a-descriptions-item :label="failedDraft ? '拟发送正文' : '消息正文'">
        <div class="pre-text">{{ record.body }}</div>
      </a-descriptions-item>
      <a-descriptions-item label="跳转目标">{{ record.jump?.path || jumpLabel(record.jump?.target) }}</a-descriptions-item>
      <a-descriptions-item label="按钮文案">{{ dash(buttonText) }}</a-descriptions-item>
      <a-descriptions-item label="参数">{{ dash(record.jump?.target ? record.jump.params : '') }}</a-descriptions-item>
      <a-descriptions-item label="任务编号">
        <span v-if="record.taskId" class="cell-link" @click="nav.openTaskDetail(record.taskId)">{{ record.taskId }}</span>
        <span v-else>—</span>
      </a-descriptions-item>
      <a-descriptions-item label="模板">
        <span v-if="record.templateId">{{ record.templateId }}</span>
        <span v-else>—</span>
      </a-descriptions-item>
      <a-descriptions-item label="所属事件">{{ dash(record.event) }}</a-descriptions-item>
      <a-descriptions-item label="投递状态">
        <a-tag :color="deliveryColor(record.status)">{{ record.status }}</a-tag>
      </a-descriptions-item>
      <a-descriptions-item label="投递时间">{{ dash(record.deliveredAt) }}</a-descriptions-item>
      <a-descriptions-item label="已读状态">{{ readText(record) }}</a-descriptions-item>
      <a-descriptions-item label="首次已读时间">{{ dash(record.status === '成功' ? record.readAt : '') }}</a-descriptions-item>
      <a-descriptions-item label="失败原因">{{ dash(record.failReason) }}</a-descriptions-item>
    </a-descriptions>
    <h3 style="margin: 16px 0 8px; font-size: 13px">尝试记录</h3>
    <a-table
      size="small"
      bordered
      row-key="time"
      :pagination="false"
      :data-source="record.attempts"
      :columns="[
        { title: '时间', dataIndex: 'time' },
        { title: '结果', dataIndex: 'result', width: 90 },
        { title: '说明', dataIndex: 'reason' },
      ]"
    >
      <template #bodyCell="{ column, text }">
        <span v-if="column.dataIndex === 'reason'">{{ dash(text) }}</span>
      </template>
    </a-table>
    <p class="form-tip" style="margin-top: 8px">后台查看不会改变会员的已读状态。</p>
  </template>
</template>

