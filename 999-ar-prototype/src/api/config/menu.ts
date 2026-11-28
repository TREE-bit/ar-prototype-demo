import http from "@/utils/http";

// 获取菜单
export function getMenuList(data: any) {
  return http.post("/ar-merchant/merchant/menu/menuList",data);
}
// 获取权限菜单树
export const currentUser = async () => {
  return http.post('/ar-merchant/merchant/menu/currentUser')
}