<template>
  <a-layout-content class="c-main" id="mian">
    <div class="c-main-content">
      <router-view v-slot="{ Component }">
          <keep-alive :max="1">
            <component :is="Component" v-if="route.meta.keepAlive" />
          </keep-alive>
          <component v-if="!route.meta.keepAlive" :is="Component" />
      </router-view>
    </div>
  </a-layout-content>
</template>

<script lang="ts" setup>
import { RouterView, useRoute } from 'vue-router'
const route = useRoute()
</script>

<style lang="scss" scoped>
.c-main {
  height: 100%;
  overflow-x: auto;
  padding-bottom: 16px;
  &-content {
    height: 100%;
    min-height: 360px;
    color: #333;
  }
}
</style>
