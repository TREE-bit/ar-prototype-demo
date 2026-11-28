<template>
  <div  class="mb5">
    <a-button type="primary" @click="showAddPageFun" v-permission="'adminRole.m112'">{{ $t("m130") }}</a-button>
  </div>
  <a-table
    bordered
    :dataSource="roleList"
    :pagination="pagination"
    :columns="columns"
    :scroll="{ x: '100%'}"
    :loading="loading"
    :defaultExpandAllRows="false"
    rowKey="id"
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'visible'">
        <!-- {{ record.visible ? $t("l53") : $t("l54") }} -->
      </template>
      <template v-if="column.key === 'enableFlag'">
        {{ record.enableFlag ? $t("m17") : $t("m18") }}
      </template>
      <template v-if="column.key === 'action'">
         <a-tag
          color="rgba(22, 155, 213, 1)"
          style="cursor: pointer"
          size="small"
          @click="showPermissionPage(record.id)"
           v-permission="'adminRole.m131'"
          >{{ $t("m131") }}
        </a-tag>
          <a-tag
          color="rgba(22, 155, 213, 1)"
          style="cursor: pointer"
          size="small"
          @click="showEditPageFun(record)"
           v-permission="'adminRole.m111'"
          >{{ $t("m111") }}
        </a-tag>
          <a-popconfirm
            :title="$t('m132')"
            @confirm="delMenuFun(record.id)"
            :ok-text="$t('m133')"
            :cancel-text="$t('publicCancel')"
          >
          <template #description>
            <span style="color: red;">{{ $t('m134') }}</span>
          </template>
          <a-tag
              color="rgba(253, 11, 26, 1)"
              style="cursor: pointer"
              size="small"
              v-permission="'adminRole.m110'"
              >{{ $t("m110") }}
            </a-tag>
          </a-popconfirm>
      </template>
    </template>
  </a-table>
  <a-modal v-model:open="addPermissionDialog" :title="$t('m130')" :footer="null">
    <a-form
      ref="formRef"
      :model="addRoleForm"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 13 }"
    >
      <a-form-item :label="$t('m135')" name="roleName" required>
        <a-input v-trim v-model:value="addRoleForm.roleName" />
      </a-form-item>
      <!-- <a-form-item :label="$t('m136')" name="enableFlag">
        <a-switch
          v-model:checked="addRoleForm.enableFlag"
          :checked-children="$t('open')"
          :un-checked-children="$t('close')"
          :checkedValue="0"
          :unCheckedValue="1"
        />
      </a-form-item> -->
      <a-form-item :label="$t('m137')" name="remark">
        <a-textarea v-model:value="addRoleForm.remark" :rows="4" />
      </a-form-item>
      <a-form-item :wrapper-col="{ span: 14, offset: 8 }">
        <a-button type="primary" @click="addBtn(Boolean(addRoleForm.roleId))"
          >{{ addRoleForm.roleId ? $t("m138") : $t("m139") }}
        </a-button>
        <a-button style="margin-left: 10px" @click="closeAddPage">{{
          $t("publicType2")
        }}</a-button>
      </a-form-item>
    </a-form>
  </a-modal>
  <setRole ref="setRoleRef" />
</template>

<script setup lang="ts">
import setRole from "@/components/Admin/setRole.vue";
import { addRole, delRole, editRole } from "@/api/admin/admin.api";
import { onMounted, ref } from "vue";
import { adminRole } from "@/hooks/adminRole.hook.ts";
import { useI18n } from "vue-i18n";
import { message } from "ant-design-vue";
const { t } = useI18n();
const adminRoleHook = adminRole();
const setRoleRef = ref();
const loading = ref(false);
const addPermissionDialog = ref(false);
const addRoleForm = ref({
  roleName: undefined,
  roleId: undefined,
  remark: undefined,
  enableFlag: undefined,
});
const claerAddRoleForm = () => {
  addRoleForm.value = {
    roleName: undefined,
    roleId: undefined,
    remark: undefined,
    enableFlag: undefined,
  };
};
const pagination = ref({
  total: 0,
  current: 1,
  pageSize: 999,
  showSizeChanger: false,
  showTotal: (total: any) => t("total", [total]),
});
const roleList = ref([]);
const closeAddPage = () => {
  addPermissionDialog.value = false;
  claerAddRoleForm();
};
const showAddPageFun = () => {
  addPermissionDialog.value = true;
  claerAddRoleForm();
};
const addBtn = async (isEdit: Boolean = false) => {
  if (!addRoleForm.value.roleName) {
    message.error(t("m30")+t('m135'));
    return;
  }
  let res;
  if (isEdit) {
    res = await editRole(addRoleForm.value);
  } else {
    res = await addRole(addRoleForm.value);
  }
  if (res.code == 1) {
    closeAddPage();
    getList();
  }
};
const getList = async () => {
  loading.value = true;
  roleList.value = await adminRoleHook.getList().finally(() => {
    loading.value = false;
  });
};
const delMenuFun = async (id: any) => {
  const res = await delRole(id);
  if (res.code == 1) {
    message.success(t('s9'))
    getList();
  }
};
const showEditPageFun = async (data: any) => {
  const val = JSON.parse(JSON.stringify(data));
  const{roleId,roleName,enableFlag,remark} =val
  addRoleForm.value = {roleId,roleName,enableFlag,remark};
  addRoleForm.value.roleId = data.id;
  addPermissionDialog.value = true;
};
const showPermissionPage = (data: any) => {
  adminRoleHook.showEditDialog(data);
};
const columns = [
  {
    title: t("m135"),
    dataIndex: "roleName",
    key: "roleName",
    align: "center",
  },
  {
    title: t("m137"),
    dataIndex: "remark",
    key: "remark",
    align: "center",
  },
  // {
  //   title: t("排序"),
  //   dataIndex: "sort",
  //   key: "sort",
  //   align: "center",
  // },
  // {
  //   title: t("m14"),
  //   dataIndex: "enableFlag",
  //   key: "enableFlag",
  //   align: "center",
  // },
  {
    title: t("orderColumns12"),
    key: "action",
    align: "center",
  },
];
onMounted(() => {
  getList();
});
</script>
