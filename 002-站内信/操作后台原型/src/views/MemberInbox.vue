<script setup>
import { inject, ref } from 'vue'
import { CopyOutlined } from '@ant-design/icons-vue'
import { memberOptions } from '../data'
import DeliveryList from './DeliveryList.vue'
import { copyText } from '../lib'

const nav = inject('nav')
const memberId = ref(nav.payload.memberId || memberOptions()[0] || '')
const tab = ref('delivery')
</script>

<template>
  <div class="page-fill">
    <div class="member-bar">
      <b>钱包会员 ID</b>
      <a-select v-model:value="memberId" style="width: 160px" :options="memberOptions().map((id) => ({ value: id, label: id }))" />
      <CopyOutlined class="copy-icon" @click="copyText(memberId)" />
    </div>
    <a-tabs v-model:activeKey="tab">
      <a-tab-pane key="base" tab="基本信息" />
      <a-tab-pane key="payment" tab="收款信息" />
      <a-tab-pane key="delivery" tab="站内信投递记录" />
    </a-tabs>
    <DeliveryList v-if="tab === 'delivery'" :member-id="memberId" />
    <div v-else class="placeholder-tab">本原型只展开站内信投递记录。</div>
  </div>
</template>

