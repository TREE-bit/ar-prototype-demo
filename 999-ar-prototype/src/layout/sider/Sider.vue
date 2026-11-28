<script setup lang="ts">
import { computed, onMounted, reactive, watch } from 'vue'
import MenuItem from './MenuItem.vue'
import { useLayoutCtx } from '@/hooks/useLayout.hook'
import { useRoute } from 'vue-router'
const { collapsed, goMenu, menus } = useLayoutCtx()
const rootSubmenuKeys = computed(() => menus.value.map((item) => item.key))
const route:any = useRoute()
const state = reactive<any>({
  openKeys: [],
  selectedKeys: [],
})
// const getLogo = computed(() => {
//   if (collapsed.value) return AssetLogo
//   return LogoFull
// })
const placeholderClass = computed(
  () => `layout-sider-${collapsed.value ? 'placeholder-small' : 'placeholder'}`,
)
const contentClass = computed(() => `layout-sider-${collapsed.value ? 'content-small' : 'content'}`)
const onOpenChange = (openKeys: string[]) => {
  const latestOpenKey = openKeys.find((key) => state.openKeys.indexOf(key) === -1)
  if (rootSubmenuKeys.value.indexOf(latestOpenKey) === -1) {
    state.openKeys = openKeys
  } else {
    state.openKeys = latestOpenKey ? [latestOpenKey] : []
  }
}
watch(
  ()=>route.name,
  (val)=>{
    state.selectedKeys = [val];
    state.openKeys[0] = ('_' + route.name.split('_')[1]) || [];
    state.selectedKeys[0] = route.name || [];
  }
)
onMounted(()=>{
  state.selectedKeys = [route.name]
  state.openKeys[0] = ('_' + route.name.split('_')[1]) || [];
  state.selectedKeys[0] = route.name || [];
  if(route.name == 'm2') {
    state.openKeys[0] = '_dashboard';
    state.selectedKeys[0] = '_dashboard_analysis';
  }
})
</script>

<template>
  <div class="layout-sider">
    <div :class="contentClass">
      <div class="layout-sider-nav" :class="collapsed ? 'collapsed' : ''">
        <!-- <div class="layout-logo">
          <span class="layout-logo-wrapper">
            <component :is="getLogo" :class="collapsed ? 't-logo' : 'logo'" />
          </span>
        </div> -->
        <!-- <slot> -->
          <a-menu
            v-model:selectedKeys="state.selectedKeys"
            :openKeys="state.openKeys"
            mode="inline"
            :inline-collapsed="collapsed"
            @click="goMenu"
            @openChange="onOpenChange"
          >
            <MenuItem :menus="menus" />
          </a-menu>
        <!-- </slot> -->
      </div>
      <div :class="placeholderClass" />
    </div>
  </div>
</template>
<style lang="less" scoped>
/* 设置滚动条的宽度、颜色和样式 */
::-webkit-scrollbar {
  width: 0.2px; /* 滚动条宽度 */
}

/* 设置滚动条轨道的颜色 */
::-webkit-scrollbar-track {
  background-color: @bg-color-main; /* 轨道颜色 */
}

/* 设置滚动条滑块的颜色 */
::-webkit-scrollbar-thumb {
  background-color: @bg-color-main; /* 滑块颜色 */
}

/* 设置滚动条滑块的hover状态样式 */
::-webkit-scrollbar-thumb:hover {
  background-color: @bg-color-main; /* hover状态下的滑块颜色 */
}
.layout-sider-nav>ul{
  overflow-y: auto;
  overflow-x: hidden;
}
.layout-sider-nav{
  background-color: @bg-color;
}
</style>