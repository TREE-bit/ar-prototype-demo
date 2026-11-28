<template>
  <a-layout style="min-height: 100vh">
    <Header></Header>
    <!-- <a-layout> -->
      <!-- <Meun></Meun> -->
      <a-layout class="layout">
          <Sider>
            <slot name="menu" />
          </Sider>
        <a-layout class="layout-content">
          <a-layout-content>
            <slot></slot>
          </a-layout-content>
        </a-layout>
        <!-- <a-layout-content class="layout-content">
          <Mian></Mian>
        </a-layout-content> -->
        <!-- <Fooder></Fooder> -->
      </a-layout>
    <!-- </a-layout> -->
  </a-layout>
</template>
<script lang="ts" setup>
import { watch, h } from 'vue';
import Sider from './sider/Sider.vue'
import Header from './header/index.vue'
import Mian from './main/index.vue'
import Meun from "./sider/menu.vue";
import { useLayout, PropsBase } from "@/hooks/useLayout.hook";
const props = defineProps(PropsBase)
const { useProvide, addTabs, getSimpleRoute, setLocal, intLocal, route } = useLayout(props);
useProvide()
intLocal()
watch(
  () => route.fullPath,
  () => {
    if (props.blackList.some((n) => n === route.name)) return
    addTabs(getSimpleRoute(route))
  },
  { immediate: true },
)

</script>
<style scoped lang="less">
.layout {
  // flex-direction: row;
  // width: 100%;
  padding-top: 60px;
  overflow: hidden;
  &-sider {
    width: @width-slider;
    height: 100%;
    position: absolute;
    transition: all 0.2s;
    overflow-x: hidden;
    overflow-y: auto;
    padding-top: 60px;
    top: 0;
    left: 0;
    background-color: #fff;
    &-placeholder {
      flex: 1 1 @width-slider;
      min-width: @width-slider;
      transition: all 0.3s;
      &-small {
        flex: 1 1 72px;
        min-width: 72px;
        transition: all 0.3s;
      }
    }
    &-nav {
      position: fixed;
      top: 0;
      bottom: 0;
      z-index: 200;
      transition: all 0.3s;
      min-height: 100%;
      height: 100%;
      width: @width-slider;
      background: @bg-color-main;
      display: flex;
      align-items: center;
      flex-direction: column;
      &.collapsed {
        width: 72px;
      }
      .ant-menu-inline-collapsed {
        width: 100%;
      }
    }
  }
  &-content {
    width: 100vh - @width-slider;
    height: 100vh-60px;
    // overflow: auto;
    overflow-x: hidden;
    overflow-y: auto;
    padding-top: 45px;
    padding-left: @width-slider;
    .ant-layout-content {
      padding: 0 15px;
      .search {
        margin-bottom: 16px;
      }
      .ant-btn + .ant-btn {
        margin-left: 10px;
      }
    }
  }
}
</style>
