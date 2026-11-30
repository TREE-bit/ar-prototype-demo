<script setup>
import { computed } from 'vue'
import { categoryClass, clientCategory, summaryOf } from '../lib'

const props = defineProps({
  category: String,
  title: String,
  body: String,
  action: String,
})

const summary = computed(() => summaryOf(props.body) || '正文摘要')
const tabs = ['全部', '交易', '账户', '平台']
</script>

<template>
  <p class="preview-label">消息中心</p>
  <div class="inbox-preview">
    <div class="inbox-preview-bar">
      <span class="inbox-preview-back" aria-hidden="true" />
      <b>消息中心</b>
      <span>全部已读</span>
    </div>
    <div class="inbox-preview-tabs">
      <span v-for="item in tabs" :key="item" :class="{ on: item === '全部' }">{{ item }}</span>
    </div>
    <div class="inbox-preview-list">
      <div class="inbox-msg">
        <span class="inbox-msg-top">
          <i class="dot on" />
          <em class="pill" :class="categoryClass(category)">{{ clientCategory(category) }}</em>
          <b>{{ title || '消息标题' }}</b>
          <time>15:22</time>
        </span>
        <span class="inbox-msg-sum">{{ summary }}</span>
      </div>
    </div>
  </div>
  <p class="preview-label">消息详情</p>
  <div class="inbox-preview inbox-preview-detail">
    <div class="inbox-preview-bar">
      <span class="inbox-preview-back" aria-hidden="true" />
      <b>消息详情</b>
      <span />
    </div>
    <div class="inbox-detail">
      <em class="pill" :class="categoryClass(category)">{{ clientCategory(category) }}</em>
      <h4>{{ title || '消息标题' }}</h4>
      <time>2026-11-28 15:22:00</time>
      <p>{{ body || '消息正文' }}</p>
      <button v-if="action" type="button">{{ action }}</button>
    </div>
  </div>
</template>
