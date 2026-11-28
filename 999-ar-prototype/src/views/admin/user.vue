<template>
  <div class="Temp_C">
    <a-row class="mb5">
      <a-col :span="3">
        <a-input v-trim
          class="searchstyle"
          v-model:value="query.name"
          :placeholder="$t('m30') + $t('publicUser')"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          allowClear
           class="ml15"
          :style="searchStyle"
          :placeholder="$t('m31') + $t('角色')"
          show-search
          v-model:value="query.mroleId"
        >
          <a-select-option
            v-for="(item, index) in roleList"
            :key="index"
            :value="item.id"
            >{{ item.roleName }}</a-select-option
          >
        </a-select>
      </a-col>
      <a-button type="primary" :icon="h(SearchOutlined)" @click="getUserList(1)" class="ml15">{{
        $t("publicSearch")
      }}</a-button>
      <a-button type="primary" @click="resetQuery" class="ml15">{{ $t("publicReset") }}</a-button>
      <a-button type="primary" @click="showAddUserDialog" class="ml15" v-permission="'adminUser.m112'">{{
        $t("新增用户")
      }}</a-button>
    </a-row>
  </div>
  <a-table
    :dataSource="userList"
    :columns="columns"
    :loading="loading"
    :pagination="pagination"
    :scroll="{ x: 'max-content' ,y : '600px' }"
    @change="handleTableChange"
    rowKey="id"
    bordered
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'name'">
        {{ merchantCode+record.name }}
      </template>
      <template v-if="column.key === 'enableFlag'">
        <a-tag>
          <a-badge :color="record.enableFlag == 1 ? 'green' : 'red'" />
          {{ record.enableFlag == 1 ? $t("m18") : $t("m17") }}
        </a-tag>
      </template>
      <template v-if="column.key === 'mroleId'">
        {{ roleList.find((item) => item.id == record.mroleId)?.roleName }}
      </template>
      <template v-if="column.key === 'updateTime'">
          {{ record.updateTime || record.createTime }}
      </template>
      <template v-if="column.key === 'action'">
        <a-tag
          color="rgba(22, 155, 213, 1)"
          style="cursor: pointer"
          size="small"
          v-permission="'adminUser.m138'"
          @click="showEditPageFun(record)"
          >{{ $t("m138") }}
        </a-tag>
        <a-tag
          color="rgba(14, 186, 139, 1)"
          style="cursor: pointer"
          size="small"
          v-permission="'adminUser.userResetPwd'"
          @click="handleEditPassowrd(record.id, record.name)"
          >{{ $t("userResetPwd") }}
        </a-tag>

        <a-popconfirm
          :title="$t('m132')"
          :ok-text="$t('m133')"
          :cancel-text="$t('publicCancel')"
          @confirm="delUser(record.id)"
        >
          <template #description>
            <span style="color: red">{{ $t("m134") }}</span>
          </template>
          <a-tag
            color="rgba(253, 11, 26, 1)"
            style="cursor: pointer"
            size="small"
             v-permission="'adminUser.m110'"
            >{{ $t("m110") }}
          </a-tag>
        </a-popconfirm>

        <a-popconfirm
          :title="$t('m142')"
          @confirm="resetGoogle(record.id)"
          :ok-text="$t('m133')"
          :cancel-text="$t('publicCancel')"
        >
          <template #description>
            <span style="color: red">{{ $t("m143") }}</span>
          </template>
          <a-tag v-permission="'adminUser.m144'" color="yellow" style="cursor: pointer" size="small"
            >{{ $t("m144") }}
          </a-tag>
        </a-popconfirm>
      </template>
    </template>
  </a-table>
  <a-modal
    v-model:open="addUserDialog"
    :title="addUserForm.id ? $t('m145') : $t('m141')"
    :footer="null"
  >
    <a-form
      ref="formRef"
      :model="addUserForm"
      :label-col="{ span: 4}"
      :wrapper-col="{ span: 16 }"
    >
      <a-form-item :label="$t('publicUser')" name="name" required>
        <a-input v-trim v-model:value="addUserForm.name" :placeholder="$t('m30')+$t('publicUser')"  :addon-before="merchantCode"/>
      </a-form-item>
      <a-form-item v-if="!isEdit" :label="$t('publicPwd')" name="password" required>
        <a-input-password :maxLength="32" v-model:value="addUserForm.password" :placeholder="$t('m30')+$t('m160')" autocomplete="new-password" />
        <PasswordRuleTips :password="addUserForm.password" :username="merchantCode + (addUserForm.name || '')" :formatRule="{ text: $t('m160'), reg }" />
      </a-form-item>
      <a-form-item :label="$t('m140')" name="mroleId" required>
        <a-select
          allowClear
          ref="select"
          style="width: 100%"
          :placeholder="$t('m31')+$t('m140')"
          show-search
          v-model:value="addUserForm.mroleId"
        >
          <a-select-option
            v-for="(item, index) in roleList"
            :key="index"
            :value="item.id"
            >{{ item.roleName }}</a-select-option
          >
        </a-select>
      </a-form-item>
      <a-form-item :label="$t('m14')" name="enableFlag">
        <a-switch
          v-model:checked="addUserForm.enableFlag"
          :checked-children="$t('m146')"
          :un-checked-children="$t('m147')"
          :checkedValue="1"
          :unCheckedValue="0"
        />
      </a-form-item>
      <a-form-item :wrapper-col="{ span: 14, offset: 9 }">
        <a-button type="primary" @click="addBtn(Boolean(addUserForm.id))">{{
          addUserForm.id ? $t("m111") : $t("m148")
        }}</a-button>
        <a-button style="margin-left: 10px" @click="closeAddUserIdalog">{{
          $t("publicType2")
        }}</a-button>
      </a-form-item>
    </a-form>
  </a-modal>

  <a-modal
    v-model:open="updatePasswordDialog"
    :title="$t('userResetPwd')"
    @ok="updatePassword"
  >
    <a-form
      :model="updatePasswordForm"
      :label-col="{ span: 4 }"
      ref="editPwdRef"
    >
      <a-form-item
        :label="$t('userNewPwd')"
        name="passwordNew"
        :rules="[{ required: true, message: $t('m30')+$t('userNewPwd') }]"
      >
        <a-input-password
          v-model:value="updatePasswordForm.passwordNew"
          :placeholder="$t('m30')+$t('userNewPwd')"
          :maxLength="32"
          autocomplete="new-password"
        />
        <PasswordRuleTips :password="updatePasswordForm.passwordNew" :username="updatePasswordUsername" />
      </a-form-item>
      <a-form-item
        :label="$t('userCPwd')"
        name="confirmNewPwd"
        :rules="[{ required: true, message: $t('userRule4') }]"
      >
        <a-input-password
          v-model:value="updatePasswordForm.confirmNewPwd"
          :placeholder="$t('userRule4')"
          :maxLength="32"
          autocomplete="new-password"
        />
      </a-form-item>
      <!-- <a-form-item :label="$t('密码提示')" name="pwdTips">
        <a-input v-trim
          v-model:value="updatePasswordForm.pwdTips"
          :placeholder="$t('m30')+$t('密码提示')"
        />
      </a-form-item> -->
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { adminRole } from "@/hooks/adminRole.hook";
import { onMounted, ref, h, computed } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";
import { adminUser } from "@/hooks/adminUser.hook";
import { message } from "ant-design-vue";
import { searchStyle } from "@/plugins/dataMap";
import {
  addUserApi,
  editUserApi,
  editUserPassword,
  getUserListPage,
resetValidGoogle,
} from "@/api/admin/admin.api";
import { resetMerchantGoogleUser } from "@/api/user/index";
import { ColumnType } from "ant-design-vue/es/table";
import { useI18n } from "vue-i18n";
import PasswordRuleTips from "@/components/PasswordRuleTips.vue";
import { getWeakPasswordError } from "@/utils/weakPassword";
const { t } = useI18n();
const adminRoleHook = adminRole();
const adminUserHook = adminUser();
const editPwdRef = ref();
const merchantCode = ref(localStorage.getItem('merchantCode'));
const isEdit = ref(false);
const columns: ColumnType[] = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    align: "center",
  },
  {
    title: t("publicUser"),
    dataIndex: "name",
    key: "name",
    align: "center",
  },
  {
    title: t("m140"),
    dataIndex: "mroleId",
    key: "mroleId",
    align: "center",
  },
  {
    title: t("m14"),
    dataIndex: "enableFlag",
    key: "enableFlag",
    align: "center",
  },
  {
    title: t("m114"),
    dataIndex: "updateTime",
    key: "updateTime",
    align: "center",
  },
  {
    title: t("orderColumns12"),
    key: "action",
    align: "center",
  },
];
const query = ref<any>({
  name: "",
  mroleId: null,
  pageNo: 1,
  pageSize: 20,
});
const userList = ref([]);
const roleList = ref<any[]>([]);
const loading = ref(false);
const addUserDialog = ref(false);
const updatePasswordDialog = ref(false);
const total = ref(0);
const addUserForm = ref<any>({
  name: undefined, 
  password: undefined, 
  mroleId: undefined,
  enableFlag: 1,
});

const updatePasswordForm = ref<any>({
  passwordNew: undefined,
  confirmNewPwd: undefined,
  id: undefined,
});
// 被重置密码的完整用户名（商户号+用户名），仅用于弱密码校验，不随接口提交
const updatePasswordUsername = ref("");
const pagination = computed(() => ({
  total: total.value,
  current: query.value.pageNo,
  pageSize: query.value.pageSize,
  showSizeChanger: true,
  showTotal: (total: any) => t("total", [total]),
}));
const handleTableChange: any = (pag: { pageSize: number; current: number }) => {
  pagination.value.current = pag.current;
  pagination.value.pageSize = pag.pageSize;
  query.value.pageNo = pag?.current;
  query.value.pageSize = pag?.pageSize;
  getUserList();
};
const getUserList = async (isFirst:any =null) => {
  if(isFirst){
    query.value.pageNo =1;
    pagination.value.current = 1;
  }
  loading.value = true;
  const res = await getUserListPage(query.value);
  userList.value = res.data || [];
  total.value = res.total || 0;
  loading.value = false;
};
const getRoleList = async () => {
  roleList.value = await adminRoleHook.getList();
};

const resetQuery = () => {
  query.value={
    name: "",
    mroleId: null,
    pageNo: 1,
    pageSize: 20,
  }
  pagination.value.current = 1;
  pagination.value.pageSize = 20;
  getUserList();
};
const showAddUserDialog = () => {
  clearAddUserForm();
  addUserDialog.value = true;
  isEdit.value = false;
};
const showEditPageFun = (data: any) => {
  const val = JSON.parse(JSON.stringify(data));
  const {id,mroleId,name,password,enableFlag,remark} = val;
  addUserForm.value = {id,mroleId,name,password,enableFlag,remark};
  addUserDialog.value = true;
  isEdit.value = true;
};
const closeAddUserIdalog = () => {
  clearAddUserForm();
  addUserDialog.value = false;
};
const clearAddUserForm = () => {
  addUserForm.value = {
    name: undefined, 
    password: undefined, 
    mroleId: undefined,
    enableFlag: 1,
  };
};

const handleRestGoole = async(id: number) => {
  // console.log('id',id)
  const res = await resetValidGoogle({userId: id})
  if (res.code === "1") {
    message.success(t("userS1"));
  }

};

const handleEditPassowrd = (id: number, name: string) => {
  updatePasswordForm.value.id = id;
  updatePasswordUsername.value = (merchantCode.value || "") + (name || "");
  updatePasswordDialog.value = true;
};

const updatePassword = async () => {
  if (updatePasswordForm.value.passwordNew !== updatePasswordForm.value.confirmNewPwd) {
    message.error(t("m157"));
    return;
  }
  const weakError = getWeakPasswordError(updatePasswordForm.value.passwordNew, updatePasswordUsername.value);
  if (weakError) {
    message.error(weakError);
    return;
  }
  const res = await editUserPassword({id: updatePasswordForm.value.id, passwordNew: updatePasswordForm.value.passwordNew});
  if (res.code === "1") {
    updatePasswordDialog.value = false;
    message.success(t("userS1"));
    editPwdRef.value.resetFields();
    getUserList();
  }
};
const reg = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,32}$/;
const addBtn = async (edit: Boolean = false) => {
  if(!addUserForm.value.name){
    message.error(t('m30')+t('publicUser'));
    return;
  }
  // console.log(reg.test(addUserForm.value.password),!isEdit.value)
  if(!isEdit.value && !reg.test(addUserForm.value.password)){
    message.error(t('m30')+t('m160'));
    return;
  }
  if (!isEdit.value) {
    const weakError = getWeakPasswordError(addUserForm.value.password, (merchantCode.value || "") + addUserForm.value.name);
    if (weakError) {
      message.error(weakError);
      return;
    }
  }
  if(!addUserForm.value.mroleId){
    message.error(t('m31')+t('m140'));
    return;
  }
  let res;
  if (edit) {
    res = await editUserApi(addUserForm.value);
  } else {
    res = await addUserApi(addUserForm.value);
  }
  if (res.code === "1") {
    message.success(t("userS1"));
    closeAddUserIdalog();
    getUserList();
  }
};
const delUser = async (id: any) => {
  await adminUserHook.delUser(id);
  getUserList();
};

//重置谷歌验证码
const resetGoogle = async (id: any) => {
  loading.value = true;
  const res = await resetMerchantGoogleUser({id});
  if (res.code === "1") {
    message.success(t("userS1"));
  }
  loading.value = false;
}
onMounted(() => {
  getUserList();
  getRoleList();
  merchantCode.value = localStorage.getItem('merchantCode');
});
</script>
<style scoped lang="scss">
lable {
  display: inline-block;
  width: 100px;
}
</style>
