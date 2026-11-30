<script setup>
import { computed } from 'vue'
import { countImport, dash } from '../lib'

const props = defineProps({
  rows: { type: Array, default: () => [] },
  fileName: String,
})

const counted = computed(() => countImport(props.rows))
const data = computed(() => props.rows.map((row, index) => ({ ...row, key: index, line: index + 1 })))

const color = {
  有效: 'success',
  重复: 'warning',
  空值: 'default',
  无效: 'error',
  无权限: 'error',
}
</script>

<template>
  <div class="import-summary">
    <span>文件：{{ fileName || '—' }}</span>
    <span>有效 {{ counted.validCount }} 人</span>
    <span v-for="(count, name) in counted.summary" :key="name">{{ name }} {{ count }}</span>
  </div>
  <p class="form-tip">有效条数按导入校验去重。重复、空值、无效和无权限的 ID 不进入正式名单。正式发送时会再校验一次权限。</p>
  <a-table
    size="small"
    bordered
    :pagination="false"
    :data-source="data"
    :scroll="{ y: 320 }"
    :columns="[
      { title: '行', dataIndex: 'line', width: 60 },
      { title: '钱包会员 ID', dataIndex: 'memberId' },
      { title: '结果', dataIndex: 'result', width: 100 },
    ]"
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.dataIndex === 'memberId'">{{ dash(record.memberId) }}</template>
      <template v-else-if="column.dataIndex === 'result'">
        <a-tag :color="color[record.result] || 'default'">{{ record.result }}</a-tag>
      </template>
    </template>
  </a-table>
</template>
