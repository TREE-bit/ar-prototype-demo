<template>
  <a-drawer
    :width="'40%'"
    :title="$t('m149')"
    :placement="'right'"
    v-model:open="RoleStore.isShowEditDialog"
  >
    <template #extra>
      <a-button type="primary" @click="save" class="mr-20">{{
        $t("m150")
      }}</a-button>
      <a-button @click="cancelRole">{{ $t("publicCancel") }}</a-button>
    </template>
    <a-tree
      v-model:selectedKeys="selectedKeys"
      v-model:checkedKeys="checkedKeys"
      default-expand-all
      checkable
      checkStrictly
      :tree-data="menuTree"
      :field-names="fieldNames"
      @check="treeCheck"
    >
      <template #title="{ name, id }">
        <span :key="id">{{ $t(name) }}</span>
      </template>
    </a-tree>
  </a-drawer>
</template>

<script setup lang="ts">
import { adminRole } from "@/hooks/adminRole.hook";
import { onMounted } from "vue";
import { userInfo } from "@/hooks/userInfo.hook";
const { getMenus } = userInfo();
const {
  RoleStore,
  saveRole,
  cancelRole,
  menuTree,
  fieldNames,
  checkedKeys,
  selectedKeys,
  treeCheck,
  getMenuList,
} = adminRole();
const treeHeight = window.innerHeight - 140;
const save = async () => {
  await saveRole();
  getMenus();
};

onMounted(() => {
  getMenuList();
});
</script>

<style scoped lang="less">
</style>
