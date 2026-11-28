import { getMenuTree ,updataMenu,inquireMenu } from "@/api/admin/admin.api";

export function menuTreeHook(){
    const getMenuTreeFun = async()=>{
        const res = await getMenuTree()
        if (res.code === '1') {
            return res.data || []
        }
        return []
    }
    const updataMenuFun = async(id:any,data:any)=>{
        const res = await updataMenu(id,data)
        if (res.code === '1') {
            return res.data || []
        }
    }
    const inquireMenuFun = async(id:string)=>{
        const res = await inquireMenu(id)
        if (res.code === '1') {
            return res.data || []
        }
        return []
    }

    return {
        getMenuTreeFun,updataMenuFun,inquireMenuFun
    }
}