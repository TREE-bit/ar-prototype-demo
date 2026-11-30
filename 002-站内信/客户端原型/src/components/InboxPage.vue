<template>
  <div class="inbox">
    <div v-if="state.inboxStatus !== 'success'" class="state-block">
      <template v-if="state.inboxStatus === 'error'">
        <p>加载失败</p>
        <button type="button" class="btn-retry" @click="loadInbox">重试</button>
      </template>
      <template v-else>
        <i class="spin" />
        <p>加载中</p>
      </template>
    </div>

    <div v-else-if="filteredMessages().length === 0" class="state-block">
      <i class="empty-ico" />
      <p>{{ state.category === 'all' ? '暂无消息' : '该分类暂无消息' }}</p>
    </div>

    <template v-else>
      <article
        v-for="item in visibleMessages()"
        :key="item.id"
        class="msg"
        :class="{ open: state.expandedId === item.id }"
      >
        <button type="button" class="msg-hit" @click="toggleMessage(item.id)">
          <span class="msg-top">
            <i class="dot" :class="{ on: !item.read }" />
            <em class="pill" :class="item.category">{{ categoryLabel[item.category] }}</em>
            <b>{{ item.title }}</b>
            <time>{{ formatListTime(item.deliveredAt) }}</time>
          </span>
          <span class="msg-body" :class="{ clamp: isLongBody(item.body) && state.expandedId !== item.id }">{{ item.body }}</span>
        </button>
        <button
          v-if="isLongBody(item.body)"
          type="button"
          class="look"
          @click="toggleMessage(item.id)"
        >{{ state.expandedId === item.id ? '收起' : '查看全部' }}</button>
        <p v-if="state.expandedId === item.id" class="msg-time">{{ formatFullTime(item.deliveredAt) }}</p>
        <button
          v-if="state.expandedId === item.id && item.action"
          type="button"
          class="msg-action"
          @click="toastLocked(item.action.label)"
        >{{ item.action.label }}</button>
      </article>
      <button v-if="hasMore()" type="button" class="more" @click="loadMore">
        {{ state.loadingMore ? '加载中...' : '加载更多' }}
      </button>
      <p v-else class="end">没有更多了</p>
    </template>
  </div>
</template>

<script setup>
import {
  categoryLabel,
  filteredMessages,
  formatFullTime,
  formatListTime,
  hasMore,
  isLongBody,
  loadInbox,
  loadMore,
  state,
  toggleMessage,
  toastLocked,
  visibleMessages,
} from '../store'
</script>
