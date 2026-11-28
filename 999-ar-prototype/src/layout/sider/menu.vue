<template>
  <a-layout-sider class="Menu_C" width="200" style="background: #fff">
    <a-menu
      v-model:selectedKeys="state.selectedKeys"
      v-model:openKeys="state.openKeys"
      mode="inline"
      :style="{ height: '100%', borderRight: 0 }"
      @click="handleClick"
      @openChange="openChange"
    >
      <template v-for="(item, index) in routerList" :key="index">
        <a-menu-item v-if="item.children.length === 1" :key="item.meta.title">
          <router-link :to="{ name: item.name }">
            <component :is="item.meta.icon"></component>
            <span>{{ $t(item.meta.title) }}</span>
          </router-link>
        </a-menu-item>

        <a-sub-menu v-else :key="item?.meta.title">
          <template #title>
            <component :is="item.meta.icon"></component>
            <span>
              {{ $t(item.meta.title) }}
            </span>
          </template>

          <a-menu-item
            :key="citem.meta.title"
            :name="cindex"
            v-for="(citem, cindex) in item.children"
          >
            <router-link :to="{ name: citem.name }">
              <component :is="citem.meta.icon"></component>
              <span>{{ $t(citem.meta.title) }}</span>
            </router-link>
          </a-menu-item>
        </a-sub-menu>
      </template>
    </a-menu>
  </a-layout-sider>
</template>

<script lang="ts" setup>
import { reactive, watch } from "vue";
import { getRouter } from "@/hooks/useRouter.hook";
import { useRouter, useRoute } from "vue-router";
import type { MenuProps } from "ant-design-vue";

const router = useRouter();
const route = useRoute();
const { generateMenu } = getRouter();
const routerList = generateMenu(router.options.routes, ["admin"]);
// const routerList = router.options.routes;
const state = reactive({
  selectedKeys: [route.meta.title], // 选中的菜单
  openKeys: localStorage.getItem("openKeys") //打开的一级菜单
    ? localStorage.getItem("openKeys")?.split(",")
    : [],
});
const handleClick: MenuProps["onClick"] = (menuInfo:any) => {
  localStorage.setItem("selectedKeys", menuInfo?.key);
  localStorage.setItem("openKeys", state.openKeys);
};

const openChange = (openKeys: string[]) => {
  // console.log(openKeys);
  localStorage.setItem("openKeys", state.openKeys);
};
watch(
  ()=>route.meta.title,
  (val)=>{
    state.selectedKeys = [val]
  }
)
</script>
<style lang="scss" scoped>
.Menu_C {
  height: 100vh;
  padding-top: 60px;
  position: fixed;
  width: 100%;
  left: 0;
  top: 0;
  z-index: 9;
  overflow-y: auto;
}
</style>
