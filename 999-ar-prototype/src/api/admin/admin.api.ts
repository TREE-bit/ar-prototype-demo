import http from '@/utils/http'
import { withEncryptedPwd } from '@/utils/rsa'
// 获取菜单树
export const getMenuTree = async () => {
  return http.post('/ar-merchant/merchant/menu/menuTree')
}
// 更新角色绑定的菜单
export const updataMenu = async (id:any,data: any) => {
  return http.post('/ar-merchant/merchant/role/editPermission/'+id,data)
}
//  查询角色绑定的菜单
export const inquireMenu = async (id:any) => {
  return http.post('/ar-merchant/merchant/role/selectPermission/'+id)
}
// 获取角色列表
export const getRoleListPage = async (data: any) => {
  return http.post('/ar-merchant/merchant/role/listPage',data)
}
// 添加角色
export const addRole = async (data: any) => {
  return http.post('/ar-merchant/merchant/role/addRole',data)
}
// 删除角色
export const delRole = async (id: any) => {
  return http.post('/ar-merchant/merchant/role/del/'+id)
}
// 编辑角色
export const editRole = async (data: any) => {
  return http.post('/ar-merchant/merchant/role/editRole',data)
}
//获取用户列表
export const getUserListPage = async (data: any) => {
  return http.post('/ar-merchant/merchant/manager/getPage',data)
}
// 添加用户：password 组装 pwd=&nonce= 后 RSA 加密传输，字段名不变
export const addUserApi = async (data: any) => {
  return http.post('/ar-merchant/merchant/manager/add',withEncryptedPwd(data, ['password']))
}
// 删除用户
export const delUserApi = async (id: any) => {
  return http.post('/ar-merchant/merchant/manager/del/'+id)
}
// 编辑用户
export const editUserApi = async (data: any) => {
  return http.post('/ar-merchant/merchant/manager/edit',data)
}
// 修改密码：passwordNew 组装 pwd=&nonce= 后 RSA 加密传输，字段名不变
export const editUserPassword = async (data: any) => {
  return http.post('/ar-merchant/merchant/manager/resetPassword',withEncryptedPwd(data, ['passwordNew']))
}
// 重置谷歌验证码
export const resetValidGoogle = async (data: any) => {
  return http.post('/ar-merchant/merchantInfoAdmin/resetPwd',data)
}