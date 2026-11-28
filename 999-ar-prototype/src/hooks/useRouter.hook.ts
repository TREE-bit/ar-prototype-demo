

export function getRouter(){
    /* =========== helps ============= */
//
    const hasPermission = (roles: string[], route: any) => {
        if (route.meta && route.meta.role) { 
            // return route.meta.role.includes(roles)
            return route.meta.role.some((role: string) => roles.includes(role))
            // return roles.some((role: string) => route.meta.role.indexOf(role) >= 0);
        } else {
            return true;
        }
    };

    // 单账户多角色时，使用该方法可过滤角色不存在的菜单
    // 暂时没用
    // const hasRole = (permission, route) => {
    //     if (route.meta && route.meta.permission) {
    //     return route.meta.permission.includes(permission.id)
    //     } else {
    //     return true
    //     }
    // }
    
    // 根据角色清洗路由表
    const cleanRotes = (routes: any, roles: string[]) => {
        const accessRoutes = routes.filter((v: any) => {
            if (roles && roles.indexOf("root") >= 0) return true;
            if (hasPermission(roles, v)) {
                if (v.children && v.children.length > 0) {
                v.children = v.children.filter((child: any) => {
                    if (hasPermission(roles, child)) {
                        return child;
                    }
                    return false;
                });
                // 解决子菜单只有一个的情况
                if (v.children && v.children.length === 1) {
                    v.name = v.children[0].name;
                    v.children = [];
                }
                }
                return v;
            }
        });
        return accessRoutes;
    };
    
    // 生成菜单
    const generateMenu = (routes: any , roles: string[]) => {
        const menus = routes.filter((route: any) => {
            if(route.meta && route.meta.hidden){
                return false;
            }else{
                if(hasPermission(roles,route)){
                    if(route.children && route.children.length){
                        route.children = generateMenu(route.children,roles)
                    }
                    return true;
                }
                return false;
            }
        })
        
        return menus;
    };
    return { hasPermission , generateMenu ,cleanRotes }
}