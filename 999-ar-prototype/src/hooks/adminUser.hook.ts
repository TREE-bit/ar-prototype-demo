import { getUserListPage, addUserApi, delUserApi } from "@/api/admin/admin.api";
import { message } from "ant-design-vue";
export function adminUser() {
  const getUserList = async (query: any) => {
    const res = await getUserListPage(query);
    return res.data || [];
  };
  const addUser = async(data:any)=>{
    const res = await addUserApi(data)
    message.success('添加成功')
    return res.data || []
  };
  const delUser = async(data:any)=>{
    const res = await delUserApi(data)
    message.success('删除成功')
    return res
  }
  return {
    getUserList,
    addUser,
    delUser
  };
}
