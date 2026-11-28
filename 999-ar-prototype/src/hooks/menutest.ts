export const data = [
      {
          "createTime": "2021-08-28 09:12:21",
          "updateTime": "2024-07-15 11:01:47",
          "createBy": null,
          "updateBy": "virgil",
          "id": 1,
          "name": "m19",
          "parentId": -1,
          "path": "/admin",
          "component": "/Layout",
          "icon": "SettingOutlined",
          "sort": 9,
          "visible": 1,
          "redirect": "/admin",
          "listPermission": []
      },
      {
          "createTime": "2021-08-29 09:12:21",
          "updateTime": "2024-07-15 11:18:10",
          "createBy": null,
          "updateBy": "virgil",
          "id": 2,
          "name": "m22",
          "parentId": 1,
          "path": "/admin/user",
          "component": "/admin/user/index",
          "icon": "UserOutlined",
          "sort": 10,
          "visible": 1,
          "redirect": "/admin/user",
          "listPermission": [
              {
                  "id": 10000013,
                  "name": "addUsers",
                  "menuId": 2,
                  "urlPerm": "POST:/uu-manager/api/v1/users",
                  "btnSign": "admin:v1::users",
                  "roles": null,
                  "menuIdStr": "2"
              },
              {
                  "id": 100000236,
                  "name": "edit",
                  "menuId": 2,
                  "urlPerm": "PUT:/uu-manager/v1/users/**",
                  "btnSign": "admin:v1::users-put",
                  "roles": null,
                  "menuIdStr": "2"
              },
              {
                  "id": 100000237,
                  "name": "userResetPwd",
                  "menuId": 2,
                  "urlPerm": "POST:/uu-manager/api/v1/users/updateUserPwd",
                  "btnSign": "admin:v1::updateUserPwd",
                  "roles": null,
                  "menuIdStr": "2"
              },
              {
                  "id": 100000238,
                  "name": "b11",
                  "menuId": 2,
                  "urlPerm": "DELETE:/uu-manager/ar-merchant/api/v1/users/**",
                  "btnSign": "admin:v1::users-del",
                  "roles": null,
                  "menuIdStr": "2"
              },
              {
                  "id": 100000239,
                  "name": "ss4",
                  "menuId": 2,
                  "urlPerm": "POST:/uu-manager/api/v1/users/resetGoogle",
                  "btnSign": "admin:v1::resetGoogle",
                  "roles": null,
                  "menuIdStr": "2"
              }
          ]
      },
      {
          "createTime": "2021-08-28 09:12:21",
          "updateTime": "2024-07-15 11:20:24",
          "createBy": null,
          "updateBy": "virgil",
          "id": 3,
          "name": "m23",
          "parentId": 1,
          "path": "/admin/menu",
          "component": "/admin/menu/index",
          "icon": "MenuUnfoldOutlined",
          "sort": 20,
          "visible": 1,
          "redirect": "/admin/menu",
          "listPermission": [
              {
                  "id": 100000243,
                  "name": "m386",
                  "menuId": 3,
                  "urlPerm": "POST:/uu-manager/permission/list/**",
                  "btnSign": "admin:permission::list",
                  "roles": null,
                  "menuIdStr": "3"
              },
              {
                  "id": 100000245,
                  "name": "edit",
                  "menuId": 3,
                  "urlPerm": "PUT:/uu-manager/menu/**",
                  "btnSign": "admin:menu:-put",
                  "roles": null,
                  "menuIdStr": "3"
              },
              {
                  "id": 100000246,
                  "name": "b11",
                  "menuId": 3,
                  "urlPerm": "DELETE:/uu-manager/menu/**",
                  "btnSign": "admin:menu:-delete",
                  "roles": null,
                  "menuIdStr": "3"
              },
              {
                  "id": 100000247,
                  "name": "addMenu",
                  "menuId": 3,
                  "urlPerm": "POST:/uu-manager/menu",
                  "btnSign": "admin:menu::role-add",
                  "roles": null,
                  "menuIdStr": "3"
              },
              {
                  "id": 100000390,
                  "name": "druid监控",
                  "menuId": 3,
                  "urlPerm": "GET:/uu-wallet/druid/**",
                  "btnSign": "admin:druid:sql",
                  "roles": null,
                  "menuIdStr": "3"
              }
          ]
      },
      {
          "createTime": "2022-04-23 12:36:11",
          "updateTime": "2024-07-15 11:19:19",
          "createBy": null,
          "updateBy": "virgil",
          "id": 234,
          "name": "m24",
          "parentId": 1,
          "path": "/admin/role/index",
          "component": "/admin/role/index",
          "icon": "ContactsOutlined",
          "sort": 20,
          "visible": 1,
          "redirect": "/admin/role/index",
          "listPermission": [
              {
                  "id": 100000240,
                  "name": "l52",
                  "menuId": 234,
                  "urlPerm": "POST:/uu-manager/role",
                  "btnSign": "admin:role",
                  "roles": null,
                  "menuIdStr": "234"
              },
              {
                  "id": 100000241,
                  "name": "b7",
                  "menuId": 234,
                  "urlPerm": "PUT:/uu-manager/menu/role/**",
                  "btnSign": "admin:menu::role-put",
                  "roles": null,
                  "menuIdStr": "234"
              },
              {
                  "id": 100000242,
                  "name": "b11",
                  "menuId": 234,
                  "urlPerm": "DELETE:/uu-manager/menu/role",
                  "btnSign": "admin:menu::role-del",
                  "roles": null,
                  "menuIdStr": "234"
              }
          ]
      },
      {
          "createTime": "2023-09-23 15:03:48",
          "updateTime": "2024-07-15 10:53:04",
          "createBy": null,
          "updateBy": "virgil",
          "id": 235,
          "name": "m29",
          "parentId": 250,
          "path": "/merchant/merchantInfo",
          "component": "/merchant/merchantInfo/index",
          "icon": "ContactsOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/merchant/merchantInfo",
          "listPermission": [
              {
                  "id": 100000109,
                  "name": "add",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/createMerchantInfo",
                  "btnSign": "admin:merchantInfoAdmin:createMerchantInfo",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000117,
                  "name": "b24",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/getInfo",
                  "btnSign": "admin:merchantInfoAdmin:getInfo",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000128,
                  "name": "edit",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/update",
                  "btnSign": "admin:merchantInfoAdmin:update",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000227,
                  "name": "b11",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/delete",
                  "btnSign": "admin:merchantInfoAdmin:delete",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000280,
                  "name": "b2",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/applyWithdraw",
                  "btnSign": "admin:merchantInfoAdmin:applyWithdraw",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000281,
                  "name": "b3",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/applyRecharge",
                  "btnSign": "admin:merchantInfoAdmin:applyRecharge",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000282,
                  "name": "b4",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/updateUsdtAddress",
                  "btnSign": "admin:merchantInfoAdmin:updateUsdtAddress",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000283,
                  "name": "b5",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/resetPassword",
                  "btnSign": "admin:merchantInfoAdmin:resetPassword",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000284,
                  "name": "m176",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/updateMerchantPublicKey",
                  "btnSign": "admin:merchantInfoAdmin:updateMerchantPublicKey",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000285,
                  "name": "userBtn4",
                  "menuId": 235,
                  "urlPerm": "ANY:/uu-manager/no1",
                  "btnSign": "admin:merchantInfoAdmin:no1",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000286,
                  "name": "b6",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/resetMerchantGoogle",
                  "btnSign": "admin:merchantInfoAdmin:resetMerchantGoogle",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000377,
                  "name": "m852",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantRatesConfig/merchantRatesConfigListPage",
                  "btnSign": "admin:merchantRatesConfig:list",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000378,
                  "name": "m863",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantRatesConfig/addNo1",
                  "btnSign": "admin:merchantRatesConfig:addNo1",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000379,
                  "name": "m864",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantRatesConfig/updateNo1",
                  "btnSign": "admin:merchantRatesConfig:editNo1",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000380,
                  "name": "m865",
                  "menuId": 235,
                  "urlPerm": "DELETE:/uu-manager/merchantRatesConfig/no1",
                  "btnSign": "admin:merchantRatesConfig:delNo1",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000381,
                  "name": "m866",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantRatesConfig/addNo2",
                  "btnSign": "admin:merchantRatesConfig:addNo2",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000382,
                  "name": "m867",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/merchantRatesConfig/updateNo2",
                  "btnSign": "admin:merchantRatesConfig:editNo2",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000383,
                  "name": "m868",
                  "menuId": 235,
                  "urlPerm": "DELETE:/uu-manager/merchantRatesConfig/no2",
                  "btnSign": "admin:merchantRatesConfig:DelNo2",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000415,
                  "name": "n125",
                  "menuId": 235,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/generateKeyPair",
                  "btnSign": "admin:merchantInfoAdmin:generateKeyPair",
                  "roles": null,
                  "menuIdStr": "235"
              },
              {
                  "id": 100000459,
                  "name": "n489",
                  "menuId": 235,
                  "urlPerm": "ANY:/uu-manager/merchantInfoAdmin/saveBalance",
                  "btnSign": "admin:merchantInfoAdmin:saveBalance",
                  "roles": null,
                  "menuIdStr": "235"
              }
          ]
      },
      {
          "createTime": "2023-10-20 15:57:27",
          "updateTime": "2024-07-15 10:51:11",
          "createBy": null,
          "updateBy": "virgil",
          "id": 250,
          "name": "m25",
          "parentId": -1,
          "path": "/merchant",
          "component": "/Layout",
          "icon": "ShoppingOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/merchant",
          "listPermission": []
      },
      {
          "createTime": "2023-10-20 15:57:30",
          "updateTime": "2024-07-15 10:52:31",
          "createBy": null,
          "updateBy": "virgil",
          "id": 251,
          "name": "m28",
          "parentId": 250,
          "path": "/merchant/changes",
          "component": "/merchant/changes",
          "icon": "SolutionOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/merchant/changes",
          "listPermission": [
              {
                  "id": 100000419,
                  "name": "export",
                  "menuId": 251,
                  "urlPerm": "POST:/uu-manager/accountChangeAdmin/export",
                  "btnSign": "admin:accountChangeAdmin:export",
                  "roles": null,
                  "menuIdStr": "251"
              }
          ]
      },
      {
          "createTime": null,
          "updateTime": "2024-07-15 10:53:59",
          "createBy": null,
          "updateBy": "virgil",
          "id": 255,
          "name": "m26",
          "parentId": 250,
          "path": "/merchant/record",
          "component": "/merchant/record",
          "icon": "FileDoneOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/merchant/record",
          "listPermission": []
      },
      {
          "createTime": null,
          "updateTime": "2024-07-15 11:15:54",
          "createBy": null,
          "updateBy": "virgil",
          "id": 256,
          "name": "m20",
          "parentId": 1,
          "path": "/admin/log",
          "component": "/admin/log/index",
          "icon": "RobotOutlined",
          "sort": 4,
          "visible": 1,
          "redirect": "/admin/log",
          "listPermission": []
      },
      {
          "createTime": null,
          "updateTime": "2024-07-15 11:08:51",
          "createBy": null,
          "updateBy": "virgil",
          "id": 263,
          "name": "m21",
          "parentId": 1,
          "path": "/admin/white",
          "component": "/admin/white/index",
          "icon": "CheckCircleOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/admin/white",
          "listPermission": [
              {
                  "id": 100000216,
                  "name": "add",
                  "menuId": 263,
                  "urlPerm": "POST:/uu-manager/syswhite/save",
                  "btnSign": "admin:syswhite:save",
                  "roles": null,
                  "menuIdStr": "263"
              },
              {
                  "id": 100000217,
                  "name": "edit",
                  "menuId": 263,
                  "urlPerm": "POST:/uu-manager/syswhite/update",
                  "btnSign": "admin:syswhite:update",
                  "roles": null,
                  "menuIdStr": "263"
              },
              {
                  "id": 100000218,
                  "name": "b11",
                  "menuId": 263,
                  "urlPerm": "POST:/uu-manager/syswhite/del",
                  "btnSign": "admin:syswhite:del",
                  "roles": null,
                  "menuIdStr": "263"
              }
          ]
      },
      {
          "createTime": null,
          "updateTime": "2024-07-15 10:48:06",
          "createBy": null,
          "updateBy": "virgil",
          "id": 272,
          "name": "m314",
          "parentId": -1,
          "path": "/config",
          "component": "/Layout",
          "icon": "EyeOutlined",
          "sort": 7,
          "visible": 1,
          "redirect": "/config",
          "listPermission": []
      },
      {
          "createTime": null,
          "updateTime": "2024-08-06 06:48:08",
          "createBy": null,
          "updateBy": "virgil",
          "id": 273,
          "name": "m315",
          "parentId": 372,
          "path": "/kycDisable/setting",
          "component": "/kycDisable/setting",
          "icon": "ToolOutlined",
          "sort": 7,
          "visible": 1,
          "redirect": "/kycDisable/setting",
          "listPermission": [
              {
                  "id": 100000161,
                  "name": "l72",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/1",
                  "btnSign": "admin:tradeConfigAdmin:updateBuy",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000162,
                  "name": "l73",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/2",
                  "btnSign": "admin:tradeConfigAdmin:updateSell",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000361,
                  "name": "m774",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/3",
                  "btnSign": "admin:tradeConfigAdmin:updateWarn",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000362,
                  "name": "m775",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/4",
                  "btnSign": "admin:tradeConfigAdmin:updateReta",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000363,
                  "name": "m776",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/5",
                  "btnSign": "admin:tradeConfigAdmin:updateElse",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000364,
                  "name": "m777",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/6",
                  "btnSign": "admin:tradeConfigAdmin:addDividendConfig",
                  "roles": null,
                  "menuIdStr": "273"
              },
              {
                  "id": 100000365,
                  "name": "m778",
                  "menuId": 273,
                  "urlPerm": "POST:/uu-managerr/tradeConfigAdmin/updateDividendConfig/7",
                  "btnSign": "admin:tradeConfigAdmin:updateDividendConfig",
                  "roles": null,
                  "menuIdStr": "273"
              }
          ]
      },
      {
          "createTime": null,
          "updateTime": "2024-07-15 10:54:37",
          "createBy": null,
          "updateBy": "virgil",
          "id": 275,
          "name": "m27",
          "parentId": 250,
          "path": "/merchant/application",
          "component": "/merchant/application",
          "icon": "ImportOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/merchant/apply",
          "listPermission": [
              {
                  "id": 10000042,
                  "name": "agree",
                  "menuId": 275,
                  "urlPerm": "POST:/ar-merchant/api/v1/applyDistributedAdmin/distribute",
                  "btnSign": "admin:applyDistributedAdmin:distribute",
                  "roles": null,
                  "menuIdStr": "275"
              },
              {
                  "id": 10000046,
                  "name": "reject",
                  "menuId": 275,
                  "urlPerm": "POST:/ar-merchant/api/v1/applyDistributedAdmin/nodistribute",
                  "btnSign": "admin:applydistributedadmin:nodistribute",
                  "roles": null,
                  "menuIdStr": "275"
              },
              {
                  "id": 100000457,
                  "name": "n129",
                  "menuId": 275,
                  "urlPerm": "POST:/uu-manager/applyDistributedAdmin/distribute1",
                  "btnSign": "admin:applyDistributedAdmin:distribute1",
                  "roles": null,
                  "menuIdStr": "275"
              },
              {
                  "id": 100000458,
                  "name": "n486",
                  "menuId": 275,
                  "urlPerm": "POST:/uu-manager/applyDistributedAdmin/distribute2",
                  "btnSign": "admin:applyDistributedAdmin:distribute2",
                  "roles": null,
                  "menuIdStr": "275"
              }
          ]
      },
      {
          "createTime": "2023-11-17 15:01:35",
          "updateTime": "2024-07-15 11:03:07",
          "createBy": "test",
          "updateBy": "virgil",
          "id": 282,
          "name": "m3",
          "parentId": -1,
          "path": "/order",
          "component": "/Layout",
          "icon": "GoldOutlined",
          "sort": 4,
          "visible": 1,
          "redirect": "/order",
          "listPermission": []
      },
      {
          "createTime": "2023-11-17 15:08:16",
          "updateTime": "2024-07-15 10:47:20",
          "createBy": "test",
          "updateBy": "virgil",
          "id": 284,
          "name": "m5",
          "parentId": 282,
          "path": "/order/sale/index",
          "component": "/order/sale/index",
          "icon": "AccountBookOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/order/sale/index",
          "listPermission": [
              {
                  "id": 100000133,
                  "name": "b23",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/api/v1/paymentOrderAdmin/getInfo",
                  "btnSign": "admin:paymentOrderAdmin:getInfo",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000230,
                  "name": "export",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/paymentOrderAdmin/export",
                  "btnSign": "admin:paymentOrderAdmin:export",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000346,
                  "name": "s11",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/paymentOrderAdmin/paid",
                  "btnSign": "admin:paymentOrderAdmin:paid",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000347,
                  "name": "n37",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/paymentOrderAdmin/unPaid",
                  "btnSign": "admin:paymentOrderAdmin:unPaid",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000348,
                  "name": "m717",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/paymentOrderAdmin/callBackDetail",
                  "btnSign": "admin:paymentOrderAdmin:callBackDetail",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000349,
                  "name": "n97",
                  "menuId": 284,
                  "urlPerm": "POST:/uu-manager/paymentOrderAdmin/manualCallback",
                  "btnSign": "admin:paymentOrderAdmin:manualCallback",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000431,
                  "name": "n107",
                  "menuId": 284,
                  "urlPerm": "ANY:/uu-manager/manual2",
                  "btnSign": "admin:merchantInfoAdmin:manual2",
                  "roles": null,
                  "menuIdStr": "284"
              },
              {
                  "id": 100000432,
                  "name": "n283",
                  "menuId": 284,
                  "urlPerm": "ANY:/uu-manager/check2",
                  "btnSign": "admin:merchantInfoAdmin:check2",
                  "roles": null,
                  "menuIdStr": "284"
              }
          ]
      },
      {
          "createTime": "2023-11-17 19:17:09",
          "updateTime": "2024-07-15 10:57:05",
          "createBy": "test2",
          "updateBy": "virgil",
          "id": 285,
          "name": "m13",
          "parentId": 287,
          "path": "/report/moonOf",
          "component": "/report/moonOf",
          "icon": "PlusCircleOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "",
          "listPermission": [
              {
                  "id": 100000275,
                  "name": "export",
                  "menuId": 285,
                  "urlPerm": "POST:/ar-merchant/api/v1/biPaymentOrder/export",
                  "btnSign": "admin:biPaymentOrder:export",
                  "roles": null,
                  "menuIdStr": "285"
              }
          ]
      },
      {
          "createTime": "2023-11-17 19:18:29",
          "updateTime": "2024-07-15 10:57:20",
          "createBy": "test2",
          "updateBy": "virgil",
          "id": 286,
          "name": "m14",
          "parentId": 287,
          "path": "/report/moonPay",
          "component": "/report/moonPay",
          "icon": "MinusCircleOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "2",
          "listPermission": [
              {
                  "id": 100000276,
                  "name": "export",
                  "menuId": 286,
                  "urlPerm": "POST:/ar-merchant/api/v1/biWithdrawOrder/export",
                  "btnSign": "admin:biWithdrawOrder:export",
                  "roles": null,
                  "menuIdStr": "286"
              }
          ]
      },
      {
          "createTime": "2023-11-17 19:30:05",
          "updateTime": "2024-07-15 10:55:18",
          "createBy": "test2",
          "updateBy": "virgil",
          "id": 287,
          "name": "m12",
          "parentId": -1,
          "path": "/report",
          "component": "/Layout",
          "icon": "FileExcelOutlined",
          "sort": 6,
          "visible": 1,
          "redirect": "/report",
          "listPermission": []
      },
      {
          "createTime": "2023-11-18 14:25:49",
          "updateTime": "2024-07-15 10:43:40",
          "createBy": "test2",
          "updateBy": "virgil",
          "id": 291,
          "name": "m15",
          "parentId": -1,
          "path": "/member",
          "component": "/Layout",
          "icon": "TeamOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "member",
          "listPermission": []
      },
      {
          "createTime": "2023-11-18 14:33:54",
          "updateTime": "2024-07-15 10:44:12",
          "createBy": "test2",
          "updateBy": "virgil",
          "id": 293,
          "name": "m17",
          "parentId": 291,
          "path": "/member/list",
          "component": "/member/list",
          "icon": "UserOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/member/list",
          "listPermission": [
              {
                  "id": 10000083,
                  "name": "m390",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/bonus",
                  "btnSign": "admin:memberInfoAdmin:bonus",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000084,
                  "name": "memberListC15",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/buyStatusChange",
                  "btnSign": "admin:memberInfoAdmin:buyStatusChange",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000085,
                  "name": "b16",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/createMemberInfo",
                  "btnSign": "admin:memberInfoAdmin:createMemberInfo",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000086,
                  "name": "m387",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/disableBatch",
                  "btnSign": "admin:memberInfoAdmin:disableBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000087,
                  "name": "b19",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/disableBuyBatch",
                  "btnSign": "admin:memberInfoAdmin:disableBuyBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000088,
                  "name": "b21",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/disableSellBatch",
                  "btnSign": "admin:memberInfoAdmin:disableSellBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000089,
                  "name": "b18",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/enableBatch",
                  "btnSign": "admin:memberInfoAdmin:enableBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000090,
                  "name": "b20",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/enableBuyBatch",
                  "btnSign": "admin:memberInfoAdmin:enableBuyBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000091,
                  "name": "b22",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/enableSellBatch",
                  "btnSign": "admin:memberInfoAdmin:enableSellBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000092,
                  "name": "m79",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/freeze",
                  "btnSign": "admin:memberInfoAdmin:freeze",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000093,
                  "name": "n99",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/getInfo",
                  "btnSign": "admin:memberInfoAdmin:getInfo",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 10000099,
                  "name": "n102",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/recharge",
                  "btnSign": "admin:memberInfoAdmin:recharge",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000100,
                  "name": "remark",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/remark",
                  "btnSign": "admin:memberInfoAdmin:remark",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000101,
                  "name": "m388",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/v1/memberInfoAdmin/resetpwd",
                  "btnSign": "admin:memberInfoAdmin:resetpwd",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000102,
                  "name": "memberListC16",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/sellStatusChange",
                  "btnSign": "admin:memberInfoAdmin:sellStatusChange",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000103,
                  "name": "e3",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/unfreeze",
                  "btnSign": "admin:memberInfoAdmin:unfreeze",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000105,
                  "name": "n103",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/withdrawal",
                  "btnSign": "admin:memberInfoAdmin:withdrawal",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000222,
                  "name": "m389",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/resetPayPwd",
                  "btnSign": "admin:memberInfoAdmin:resetPayPwd",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000223,
                  "name": "m100",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/collectionInfoAdmin/add",
                  "btnSign": "admin:collectionInfoAdmin:add",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000224,
                  "name": "m410",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/collectionInfoAdmin/update",
                  "btnSign": "admin:collectionInfoAdmin:update",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000225,
                  "name": "m411",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/collectionInfoAdmin/delete",
                  "btnSign": "admin:collectionInfoAdmin:delete",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000312,
                  "name": "m631",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/api/v1/memberInfoAdmin/cashBackBatch",
                  "btnSign": "admin:memberInfoAdmin:cashBackBatch",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000313,
                  "name": "m655",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/ar-merchant/addBank",
                  "btnSign": "admin:collectionInfoAdmin:addBank",
                  "roles": null,
                  "menuIdStr": "293"
              },
              {
                  "id": 100000416,
                  "name": "export",
                  "menuId": 293,
                  "urlPerm": "POST:/uu-manager/memberInfoAdmin/export",
                  "btnSign": "admin:memberInfoAdmin:export",
                  "roles": null,
                  "menuIdStr": "293"
              }
          ]
      },
      {
          "createTime": "2023-11-20 15:16:43",
          "updateTime": "2024-07-15 10:47:10",
          "createBy": "test",
          "updateBy": "virgil",
          "id": 295,
          "name": "m9",
          "parentId": 282,
          "path": "/order/usdtBuyOrder/index",
          "component": "/order/usdtBuyOrder/index",
          "icon": "AccountBookOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/order/usdtBuyOrder/index",
          "listPermission": [
              {
                  "id": 100000231,
                  "name": "b23",
                  "menuId": 295,
                  "urlPerm": "POST:/uu-manager/api/v1/usdtBuyOrderAdmin/getInfo",
                  "btnSign": "admin:usdtBuyOrderAdmin:getInfo",
                  "roles": null,
                  "menuIdStr": "295"
              },
              {
                  "id": 100000232,
                  "name": "s11",
                  "menuId": 295,
                  "urlPerm": "POST:/uu-manager/api/v1/usdtBuyOrderAdmin/pay",
                  "btnSign": "admin:usdtBuyOrderAdmin:pay",
                  "roles": null,
                  "menuIdStr": "295"
              },
              {
                  "id": 100000233,
                  "name": "n37",
                  "menuId": 295,
                  "urlPerm": "POST:/uu-manager/api/v1/usdtBuyOrderAdmin/nopay",
                  "btnSign": "admin:usdtBuyOrderAdmin:nopay",
                  "roles": null,
                  "menuIdStr": "295"
              }
          ]
      },
      {
          "createTime": "2024-01-05 21:02:27",
          "updateTime": "2024-07-15 10:58:43",
          "createBy": "test",
          "updateBy": "virgil",
          "id": 299,
          "name": "n6",
          "parentId": 287,
          "path": "/report/merchant",
          "component": "/report/merchant",
          "icon": "FileTextOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/report/merchant",
          "listPermission": [
              {
                  "id": 100000277,
                  "name": "export",
                  "menuId": 299,
                  "urlPerm": "POST:/ar-merchant/api/v1/biMerchantDaily/export",
                  "btnSign": "admin:biMerchantDaily:export",
                  "roles": null,
                  "menuIdStr": "299"
              }
          ]
      },
      {
          "createTime": "2024-01-10 21:36:38",
          "updateTime": "2024-07-15 10:47:15",
          "createBy": "test",
          "updateBy": "virgil",
          "id": 302,
          "name": "m7",
          "parentId": 282,
          "path": "/order/buyOrder/index",
          "component": "/order/buyOrder/index",
          "icon": "AccountBookOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/order/buyOrder/index",
          "listPermission": [
              {
                  "id": 100000228,
                  "name": "b23",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/getInfo",
                  "btnSign": "admin:collectionOrderAdmin:getInfo",
                  "roles": null,
                  "menuIdStr": "302"
              },
              {
                  "id": 100000229,
                  "name": "export",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/export",
                  "btnSign": "admin:collectionOrderAdmin:export",
                  "roles": null,
                  "menuIdStr": "302"
              },
              {
                  "id": 100000342,
                  "name": "s11",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/paid",
                  "btnSign": "admin:collectionOrderAdmin:paid",
                  "roles": null,
                  "menuIdStr": "302"
              },
              {
                  "id": 100000343,
                  "name": "n37",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/unPaid",
                  "btnSign": "admin:collectionOrderAdmin:unPaid",
                  "roles": null,
                  "menuIdStr": "302"
              },
              {
                  "id": 100000344,
                  "name": "m717",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/callBackDetail",
                  "btnSign": "admin:collectionOrderAdmin:callBackDetail",
                  "roles": null,
                  "menuIdStr": "302"
              },
              {
                  "id": 100000345,
                  "name": "n97",
                  "menuId": 302,
                  "urlPerm": "POST:/uu-manager/collectionOrderAdmin/manualCallback",
                  "btnSign": "admin:collectionOrderAdmin:manualCallback",
                  "roles": null,
                  "menuIdStr": "302"
              }
          ]
      },
      {
          "createTime": "2024-01-13 18:54:54",
          "updateTime": "2024-07-15 10:52:03",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 303,
          "name": "m57",
          "parentId": 250,
          "path": "/merchant/recharge",
          "component": "/merchant/recharge",
          "icon": "MoneyCollectOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/merchant/recharge",
          "listPermission": [
              {
                  "id": 100000278,
                  "name": "export",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/export",
                  "btnSign": "admin:merchantInfoAdmin:export",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000358,
                  "name": "n97",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantinfo/rechargeConfirmSuccess",
                  "btnSign": "admin:merchantInfoAdmin:rechargeConfirmSuccess",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000396,
                  "name": "s11",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/paid1",
                  "btnSign": "admin:merchantInfoAdmin:paid1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000397,
                  "name": "n37",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/unPaid1",
                  "btnSign": "admin:merchantInfoAdmin:unPaid1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000398,
                  "name": "m943",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/usdtPaid1",
                  "btnSign": "admin:merchantInfoAdmin:usdtPaid1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000399,
                  "name": "n37",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/usdtUnPaid1",
                  "btnSign": "admin:merchantInfoAdmin:usdtUnPaid1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000433,
                  "name": "n107",
                  "menuId": 303,
                  "urlPerm": "ANY:/uu-manager/manual1",
                  "btnSign": "admin:merchantInfoAdmin:manual1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000434,
                  "name": "n283",
                  "menuId": 303,
                  "urlPerm": "ANY:/uu-manager/check1",
                  "btnSign": "admin:merchantInfoAdmin:check1",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000453,
                  "name": "n440",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantCollectionOrderAdmin/completeThirdOrder",
                  "btnSign": "admin:merchantCollectionOrderAdmin:completeThirdOrder",
                  "roles": null,
                  "menuIdStr": "303"
              },
              {
                  "id": 100000456,
                  "name": "n441",
                  "menuId": 303,
                  "urlPerm": "POST:/uu-manager/merchantCollectionOrderAdmin/checkThirdOrderStatus",
                  "btnSign": "admin:/merchantCollectionOrderAdmin:checkThirdOrderStatus",
                  "roles": null,
                  "menuIdStr": "303"
              }
          ]
      },
      {
          "createTime": "2024-01-13 18:55:34",
          "updateTime": "2024-07-15 10:52:08",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 304,
          "name": "m58",
          "parentId": 250,
          "path": "/merchant/withdraw",
          "component": "/merchant/withdraw",
          "icon": "MoneyCollectOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/merchant/withdraw",
          "listPermission": [
              {
                  "id": 100000279,
                  "name": "export",
                  "menuId": 304,
                  "urlPerm": "POST:/ar-merchant/api/v1/merchantInfoAdmin/fetchWithdrawOrderExport",
                  "btnSign": "admin:merchantInfoAdmin:fetchWithdrawOrderExport",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000359,
                  "name": "n97",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantinfo/confirmSuccess",
                  "btnSign": "admin:merchantInfoAdmin:confirmSuccess",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000360,
                  "name": "m791",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/closePaymentOrder",
                  "btnSign": "admin:merchantInfoAdmin:closePaymentOrder",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000400,
                  "name": "s11",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/paid2",
                  "btnSign": "admin:merchantInfoAdmin:paid2",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000401,
                  "name": "n37",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/unPaid2",
                  "btnSign": "admin:merchantInfoAdmin:unPaid2",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000402,
                  "name": "m943",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/usdtPaid2",
                  "btnSign": "admin:merchantInfoAdmin:usdtPaid2",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000403,
                  "name": "n37",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/usdtUnPaid2",
                  "btnSign": "admin:merchantInfoAdmin:usdtUnPaid2",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000404,
                  "name": "m900",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/api/v1/merchantInfoAdmin/manualConfirmation",
                  "btnSign": "admin:merchantInfoAdmin:manualConfirmation",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000405,
                  "name": "m899",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/manualCancel",
                  "btnSign": "admin:merchantInfoAdmin:manualCancel",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000425,
                  "name": "n216",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantInfoAdmin/unlockPaymentOrder",
                  "btnSign": "admin:merchantInfoAdmin:unlockPaymentOrder",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000454,
                  "name": "n441",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantPaymentOrderAdmin/checkThirdOrderStatus",
                  "btnSign": "admin:/merchantPaymentOrderAdmin:checkThirdOrderStatus",
                  "roles": null,
                  "menuIdStr": "304"
              },
              {
                  "id": 100000455,
                  "name": "n453",
                  "menuId": 304,
                  "urlPerm": "POST:/uu-manager/merchantPaymentOrderAdmin/closeThirdOrder",
                  "btnSign": "admin:/merchantPaymentOrderAdmin:closeThirdOrder",
                  "roles": null,
                  "menuIdStr": "304"
              }
          ]
      },
      {
          "createTime": "2024-01-27 21:42:49",
          "updateTime": "2024-07-15 10:43:14",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 305,
          "name": "m2",
          "parentId": 306,
          "path": "/dashboard/analysis",
          "component": "/dashboard/analysis",
          "icon": "LineChartOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/dashboard/analysis",
          "listPermission": [
              {
                  "id": 100000266,
                  "name": "m278",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-manager/no1",
                  "btnSign": "admin:merchantInfoAdmin:getOverviewNo1",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000267,
                  "name": "m795",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-manager/no2",
                  "btnSign": "admin:merchantInfoAdmin:getOverviewNo2",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000268,
                  "name": "m279",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-managerno3/no3",
                  "btnSign": "admin:merchantInfoAdmin:getOverviewNo3",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000269,
                  "name": "t28",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-manager/no4",
                  "btnSign": "admin:merchantInfoAdmin:getOverviewNo4",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000270,
                  "name": "m282",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-manager/no5",
                  "btnSign": "admin:merchantInfoAdmin:getOverviewNo5",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000417,
                  "name": "m278",
                  "menuId": 305,
                  "urlPerm": "ANY:/uu-manager/usdt1",
                  "btnSign": "admin:merchantInfoAdmin:usdt1",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000418,
                  "name": "m279",
                  "menuId": 305,
                  "urlPerm": "POST:/uu-manager/usdt2",
                  "btnSign": "admin:merchantInfoAdmin:usdt2",
                  "roles": null,
                  "menuIdStr": "305"
              },
              {
                  "id": 100000430,
                  "name": "m153",
                  "menuId": 305,
                  "urlPerm": "POST:/uu-manager/homePageStatistics/reLumpedUsdtAndTrx",
                  "btnSign": "admin:homePageStatistics:reLumpedUsdtAndTrx",
                  "roles": null,
                  "menuIdStr": "305"
              }
          ]
      },
      {
          "createTime": "2024-01-27 21:43:47",
          "updateTime": "2024-07-15 10:41:42",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 306,
          "name": "m1",
          "parentId": -1,
          "path": "/dashboard",
          "component": "/Layout",
          "icon": "DashboardOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/dashboard",
          "listPermission": []
      },
      {
          "createTime": "2024-02-06 18:15:58",
          "updateTime": "2024-07-15 11:16:20",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 308,
          "name": "m178",
          "parentId": 1,
          "path": "/admin/smslog",
          "component": "/admin/smslog",
          "icon": "MobileOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/admin/smslog",
          "listPermission": []
      },
      {
          "createTime": "2024-02-06 18:16:26",
          "updateTime": "2024-07-15 11:18:48",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 309,
          "name": "m179",
          "parentId": 1,
          "path": "/admin/operationlog",
          "component": "/admin/operationlog",
          "icon": "LaptopOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/admin/operationlog",
          "listPermission": []
      },
      {
          "createTime": "2024-02-06 18:17:03",
          "updateTime": "2024-07-15 11:11:08",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 310,
          "name": "m180",
          "parentId": 1,
          "path": "/admin/loginlog",
          "component": "/admin/loginlog",
          "icon": "LoginOutlined",
          "sort": 2,
          "visible": 1,
          "redirect": "/admin/loginlog",
          "listPermission": []
      },
      {
          "createTime": "2024-02-22 11:01:52",
          "updateTime": "2024-07-15 11:09:10",
          "createBy": "erde",
          "updateBy": "virgil",
          "id": 311,
          "name": "m466",
          "parentId": 1,
          "path": "/admin/black/index",
          "component": "/admin/black/index",
          "icon": "CloseCircleOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/admin/black/index",
          "listPermission": [
              {
                  "id": 100000219,
                  "name": "add",
                  "menuId": 311,
                  "urlPerm": "POST:/uu-manager/tradeIpBlack/save",
                  "btnSign": "admin:tradeIpBlack:save",
                  "roles": null,
                  "menuIdStr": "311"
              },
              {
                  "id": 100000220,
                  "name": "edit",
                  "menuId": 311,
                  "urlPerm": "POST:/uu-manager/tradeIpBlack/save",
                  "btnSign": "admin:tradeIpBlack:save",
                  "roles": null,
                  "menuIdStr": "311"
              },
              {
                  "id": 100000221,
                  "name": "b11",
                  "menuId": 311,
                  "urlPerm": "DELETE:/uu-manager/tradeIpBlack/del",
                  "btnSign": "admin:tradeIpBlack:del",
                  "roles": null,
                  "menuIdStr": "311"
              },
              {
                  "id": 100000291,
                  "name": "m469",
                  "menuId": 311,
                  "urlPerm": "POST:/uu-manager/ar-merchant/api/v1/memberInfoAdmin/relationMemberList",
                  "btnSign": "admin:memberInfoAdmin:relationMemberList",
                  "roles": null,
                  "menuIdStr": "311"
              }
          ]
      },
      {
          "createTime": "2024-02-28 12:10:40",
          "updateTime": "2024-07-15 11:05:42",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 313,
          "name": "m211",
          "parentId": 272,
          "path": "/config/contentconfig/index",
          "component": "/config/contentconfig/index",
          "icon": "EditOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/config/contentconfig/index",
          "listPermission": [
              {
                  "id": 100000306,
                  "name": "m397",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/announcement/createAnnouncement",
                  "btnSign": "admin:announcement:createAnnouncement",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000307,
                  "name": "m601",
                  "menuId": 313,
                  "urlPerm": "POST:/ar-merchant/api/v1/frontPageConfig/update",
                  "btnSign": "admin:frontPageConfig:update",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000366,
                  "name": "m396",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/announcement/updateAnnouncement/**",
                  "btnSign": "admin:announcement:updateAnnouncement",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000367,
                  "name": "m395",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/announcement/**",
                  "btnSign": "admin:announcement-del",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000368,
                  "name": "m394",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/announcement/disable/**",
                  "btnSign": "admin:announcement:disable",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000369,
                  "name": "m393",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/banner/createBanner/01",
                  "btnSign": "admin:banner:createBanner",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000370,
                  "name": "m392",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/banner/updateBanner/**",
                  "btnSign": "admin:banner:updateBanner",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000371,
                  "name": "m391",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/banner/disable/**",
                  "btnSign": "admin:banner:disable",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000372,
                  "name": "m392",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/banner/updateBanner/02",
                  "btnSign": "admin:banner:updateBanner2",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000373,
                  "name": "m770",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/marquee/addMarquee",
                  "btnSign": "admin:marquee:addMarquee",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000374,
                  "name": "m772",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/marquee/updateMarquee/**",
                  "btnSign": "admin:marquee:updateMarquee",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000375,
                  "name": "m771",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/marquee/**",
                  "btnSign": "admin:marquee:delMarquee",
                  "roles": null,
                  "menuIdStr": "313"
              },
              {
                  "id": 100000376,
                  "name": "m773",
                  "menuId": 313,
                  "urlPerm": "POST:/uu-manager/marquee/changeStatusMarquee/**",
                  "btnSign": "admin:marquee:disabledMarquee",
                  "roles": null,
                  "menuIdStr": "313"
              }
          ]
      },
      {
          "createTime": "2024-03-05 15:14:52",
          "updateTime": "2024-07-15 10:45:50",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 315,
          "name": "m35",
          "parentId": 291,
          "path": "/member/changeReocde",
          "component": "/member/changeReocde",
          "icon": "FileSyncOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/member/changeReocde",
          "listPermission": [
              {
                  "id": 100000201,
                  "name": "export",
                  "menuId": 315,
                  "urlPerm": "POST:/uu-manager/memberAccounthangeAdmin/export",
                  "btnSign": "admin:memberAccounthangeAdmin:export",
                  "roles": null,
                  "menuIdStr": "315"
              }
          ]
      },
      {
          "createTime": "2024-03-05 17:50:49",
          "updateTime": "2024-07-15 10:55:55",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 316,
          "name": "reportReconciliation",
          "parentId": 287,
          "path": "/report/reconciliation",
          "component": "/report/reconciliation",
          "icon": "FileSyncOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/report/reconciliation",
          "listPermission": []
      },
      {
          "createTime": "2024-03-22 12:23:56",
          "updateTime": "2024-07-15 11:04:19",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 328,
          "name": "m412",
          "parentId": 272,
          "path": "/config/switches",
          "component": "/config/switches",
          "icon": "KeyOutlined",
          "sort": 4,
          "visible": 1,
          "redirect": "/config/switches",
          "listPermission": []
      },
      {
          "createTime": "2024-04-20 17:10:01",
          "updateTime": "2024-07-15 10:46:36",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 338,
          "name": "m545",
          "parentId": 272,
          "path": "/config/selectLivechat",
          "component": "/config/selectLivechat",
          "icon": "CustomerServiceOutlined",
          "sort": 6,
          "visible": 1,
          "redirect": "/config/selectLivechat",
          "listPermission": [
              {
                  "id": 100000297,
                  "name": "add",
                  "menuId": 338,
                  "urlPerm": "POST:/uu-manager/customerService/createCustomerServiceSystems",
                  "btnSign": "admin:customer:add",
                  "roles": null,
                  "menuIdStr": "338"
              },
              {
                  "id": 100000298,
                  "name": "edit",
                  "menuId": 338,
                  "urlPerm": "POST:/uu-manager/customerService/updateCustomerServiceSystems",
                  "btnSign": "admin:customer:edit",
                  "roles": null,
                  "menuIdStr": "338"
              },
              {
                  "id": 100000299,
                  "name": "b11",
                  "menuId": 338,
                  "urlPerm": "DELETE:/uu-manager/customerService/id",
                  "btnSign": "admin:customer:delete",
                  "roles": null,
                  "menuIdStr": "338"
              },
              {
                  "id": 100000300,
                  "name": "enabled",
                  "menuId": 338,
                  "urlPerm": "POST:/uu-manager/customerService/disable/",
                  "btnSign": "admin:customer:enable",
                  "roles": null,
                  "menuIdStr": "338"
              }
          ]
      },
      {
          "createTime": "2024-04-26 19:31:26",
          "updateTime": "2024-07-15 11:07:42",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 340,
          "name": "m575",
          "parentId": -1,
          "path": "/kyc",
          "component": "/Layout",
          "icon": "AccountBookOutlined",
          "sort": 8,
          "visible": 1,
          "redirect": "/kyc",
          "listPermission": []
      },
      {
          "createTime": "2024-04-26 19:32:11",
          "updateTime": "2024-07-15 11:07:02",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 341,
          "name": "m576",
          "parentId": 340,
          "path": "/kyc/kycManager",
          "component": "/kyc/kycManager",
          "icon": "IdcardOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/kyc/kycManager",
          "listPermission": [
              {
                  "id": 100000302,
                  "name": "edit",
                  "menuId": 341,
                  "urlPerm": "POST:/uu-manager/api/v1/kycPartnersAdmin/updateKycPartner",
                  "btnSign": "admin:kycPartnersAdmin:updateKycPartner",
                  "roles": null,
                  "menuIdStr": "341"
              }
          ]
      },
      {
          "createTime": "2024-04-27 11:13:37",
          "updateTime": "2024-07-15 11:06:15",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 342,
          "name": "m577",
          "parentId": 340,
          "path": "/kyc/kycBank",
          "component": "/kyc/kycBank",
          "icon": "BankOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/kyc/kycBank",
          "listPermission": [
              {
                  "id": 100000303,
                  "name": "add",
                  "menuId": 342,
                  "urlPerm": "POST:/uu-manager/api/v1/kycBankAdmin/addKycBank",
                  "btnSign": "admin:kycBankAdmin:addKycBank",
                  "roles": null,
                  "menuIdStr": "342"
              },
              {
                  "id": 100000304,
                  "name": "edit",
                  "menuId": 342,
                  "urlPerm": "POST:/uu-manager/api/v1/kycBankAdmin/updateKycBank",
                  "btnSign": "admin:kycBankAdmin:updateKycBank",
                  "roles": null,
                  "menuIdStr": "342"
              },
              {
                  "id": 100000305,
                  "name": "b11",
                  "menuId": 342,
                  "urlPerm": "POST:/uu-manager/api/kycBankAdmin/deleteKycBank",
                  "btnSign": "admin:kycBankAdmin:deleteKycBank",
                  "roles": null,
                  "menuIdStr": "342"
              }
          ]
      },
      {
          "createTime": "2024-06-06 16:27:25",
          "updateTime": "2024-07-15 11:00:09",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 345,
          "name": "m648",
          "parentId": 272,
          "path": "/config/bankList",
          "component": "/config/bankList",
          "icon": "BankOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/config/bankList",
          "listPermission": [
              {
                  "id": 100000309,
                  "name": "add",
                  "menuId": 345,
                  "urlPerm": "POST:/uu-manager/ar-merchant/api/v1/bankInfoAdmin/add",
                  "btnSign": "admin:bankInfoAdmin:add",
                  "roles": null,
                  "menuIdStr": "345"
              },
              {
                  "id": 100000310,
                  "name": "edit",
                  "menuId": 345,
                  "urlPerm": "POST:/uu-manager/ar-merchant/api/v1/bankInfoAdmin/update",
                  "btnSign": "admin:bankInfoAdmin:update",
                  "roles": null,
                  "menuIdStr": "345"
              },
              {
                  "id": 100000311,
                  "name": "b11",
                  "menuId": 345,
                  "urlPerm": "POST:/uu-manager/ar-merchant/api/v1/bankInfoAdmin/deleteInfo",
                  "btnSign": "admin:bankInfoAdmin:deleteInfo",
                  "roles": null,
                  "menuIdStr": "345"
              }
          ]
      },
      {
          "createTime": "2024-07-15 09:53:26",
          "updateTime": "2024-07-15 10:59:25",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 352,
          "name": "m32",
          "parentId": -1,
          "path": "/usdt",
          "component": "/Layout",
          "icon": "DollarCircleOutlined",
          "sort": 6,
          "visible": 1,
          "redirect": "/usdt",
          "listPermission": []
      },
      {
          "createTime": "2024-07-15 09:55:38",
          "updateTime": "2024-07-21 14:10:17",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 353,
          "name": "m814",
          "parentId": 352,
          "path": "/usdt/usdtMemberAddr",
          "component": "/usdt/usdtMemberAddr",
          "icon": "NodeIndexOutlined",
          "sort": 2,
          "visible": 1,
          "redirect": "/usdt/usdtMemberAddr",
          "listPermission": [
              {
                  "id": 100000391,
                  "name": "export",
                  "menuId": 353,
                  "urlPerm": "POST:/uu-manageradmin:usdtConfigAdmin:export1",
                  "btnSign": "admin:usdtConfigAdmin:export1",
                  "roles": null,
                  "menuIdStr": "353"
              },
              {
                  "id": 100000392,
                  "name": "m819",
                  "menuId": 353,
                  "urlPerm": "POST:/uu-manager/usdtConfigAdmin/collectFundsForAccounts1",
                  "btnSign": "admin:usdtConfigAdmin:collectFundsForAccounts1",
                  "roles": null,
                  "menuIdStr": "353"
              }
          ]
      },
      {
          "createTime": "2024-07-15 09:56:06",
          "updateTime": "2024-07-21 14:10:24",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 354,
          "name": "m815",
          "parentId": 352,
          "path": "/usdt/usdtMerchantAddr",
          "component": "/usdt/usdtMerchantAddr",
          "icon": "NodeIndexOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/usdt/usdtMerchantAddr",
          "listPermission": [
              {
                  "id": 100000393,
                  "name": "export",
                  "menuId": 354,
                  "urlPerm": "POST:/uu-manager/usdtConfigAdmin/export2",
                  "btnSign": "admin:usdtConfigAdmin:export2",
                  "roles": null,
                  "menuIdStr": "354"
              },
              {
                  "id": 100000394,
                  "name": "m819",
                  "menuId": 354,
                  "urlPerm": "POST:/uu-manager/usdtConfigAdmin/collectFundsForAccount2",
                  "btnSign": "admin:usdtConfigAdmin:collectFundsForAccount2",
                  "roles": null,
                  "menuIdStr": "354"
              }
          ]
      },
      {
          "createTime": "2024-07-15 09:56:48",
          "updateTime": "2024-07-21 14:10:32",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 355,
          "name": "m844",
          "parentId": 352,
          "path": "/usdt/energyManagement",
          "component": "/usdt/energyManagement",
          "icon": "GroupOutlined",
          "sort": 4,
          "visible": 1,
          "redirect": "/usdt/energyManagement",
          "listPermission": []
      },
      {
          "createTime": "2024-07-15 09:57:37",
          "updateTime": "2024-07-21 14:10:37",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 356,
          "name": "m845",
          "parentId": 352,
          "path": "/usdt/energyUseDetails",
          "component": "/usdt/energyUseDetails",
          "icon": "DeploymentUnitOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/usdt/energyUseDetails",
          "listPermission": [
              {
                  "id": 100000395,
                  "name": "export",
                  "menuId": 356,
                  "urlPerm": "POST:/uu-manager/tronRentEnergy/tronRentEnergyExport",
                  "btnSign": "admin:tronRentEnergy:tronRentEnergyExport",
                  "roles": null,
                  "menuIdStr": "356"
              }
          ]
      },
      {
          "createTime": "2024-07-15 09:58:03",
          "updateTime": "2024-07-21 14:10:43",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 357,
          "name": "m846",
          "parentId": 352,
          "path": "/usdt/gatherOrderList",
          "component": "/usdt/gatherOrderList",
          "icon": "UngroupOutlined",
          "sort": 6,
          "visible": 1,
          "redirect": "/usdt/gatherOrderList",
          "listPermission": [
              {
                  "id": 100000408,
                  "name": "export",
                  "menuId": 357,
                  "urlPerm": "POST:/uu-manager/collectionOrderRecord/collectionOrderRecordPageExport",
                  "btnSign": "admin:collectionOrderRecord:collectionOrderRecordPageExport",
                  "roles": null,
                  "menuIdStr": "357"
              }
          ]
      },
      {
          "createTime": "2024-07-16 09:48:55",
          "updateTime": "2024-07-16 09:48:55",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 358,
          "name": "m871",
          "parentId": 272,
          "path": "/config/currencyManager",
          "component": "/config/currencyManager",
          "icon": "DollarOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/config/currencyManager",
          "listPermission": [
              {
                  "id": 100000384,
                  "name": "add",
                  "menuId": 358,
                  "urlPerm": "POST:/uu-manager/systemCurrency/addCurrency",
                  "btnSign": "admin:systemCurrency:add",
                  "roles": null,
                  "menuIdStr": "358"
              },
              {
                  "id": 100000385,
                  "name": "edit",
                  "menuId": 358,
                  "urlPerm": "POST:/uu-manager/systemCurrency/updateCurrency/*",
                  "btnSign": "admin:systemCurrency:update",
                  "roles": null,
                  "menuIdStr": "358"
              },
              {
                  "id": 100000386,
                  "name": "b11",
                  "menuId": 358,
                  "urlPerm": "POST:/uu-manager/systemCurrency/*",
                  "btnSign": "admin:systemCurrency:delete",
                  "roles": null,
                  "menuIdStr": "358"
              }
          ]
      },
      {
          "createTime": "2024-07-17 09:47:24",
          "updateTime": "2024-07-17 09:47:24",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 359,
          "name": "m875",
          "parentId": 272,
          "path": "/config/colAndPayType",
          "component": "/config/colAndPayType",
          "icon": "TrademarkOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/config/colAndPayType",
          "listPermission": [
              {
                  "id": 100000387,
                  "name": "add",
                  "menuId": 359,
                  "urlPerm": "POST:/uu-manager/currencyPayType/addCurrencyPayType",
                  "btnSign": "admin:currencyPayType:add",
                  "roles": null,
                  "menuIdStr": "359"
              },
              {
                  "id": 100000388,
                  "name": "edit",
                  "menuId": 359,
                  "urlPerm": "POST:/uu-manager/currencyPayType/updateCurrency/*",
                  "btnSign": "admin:currencyPayType:update",
                  "roles": null,
                  "menuIdStr": "359"
              },
              {
                  "id": 100000389,
                  "name": "b11",
                  "menuId": 359,
                  "urlPerm": "DELETE:/uu-manager/currencyPayType/*",
                  "btnSign": "admin:currencyPayType:delete",
                  "roles": null,
                  "menuIdStr": "359"
              }
          ]
      },
      {
          "createTime": "2024-07-21 14:09:18",
          "updateTime": "2024-07-24 04:36:04",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 362,
          "name": "m903",
          "parentId": 352,
          "path": "/usdt/collectionRecords",
          "component": "/usdt/collectionRecords",
          "icon": "NodeCollapseOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/usdt/collectionRecords",
          "listPermission": [
              {
                  "id": 100000406,
                  "name": "export",
                  "menuId": 362,
                  "urlPerm": "POST:/uu-manager/rechargeTronDetail/rechargeTronDetailPageExport",
                  "btnSign": "admin:rechargeTronDetail:rechargeTronDetailPageExport",
                  "roles": null,
                  "menuIdStr": "362"
              }
          ]
      },
      {
          "createTime": "2024-07-21 14:09:44",
          "updateTime": "2024-07-24 04:36:43",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 363,
          "name": "m904",
          "parentId": 352,
          "path": "/usdt/paymentRecords",
          "component": "/usdt/paymentRecords",
          "icon": "NodeExpandOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/usdt/paymentRecords",
          "listPermission": [
              {
                  "id": 100000407,
                  "name": "export",
                  "menuId": 363,
                  "urlPerm": "POST:/uu-manager/withdrawTronDetail/withdrawTronDetailPageExport",
                  "btnSign": "admin:withdrawTronDetail:withdrawTronDetailPageExport",
                  "roles": null,
                  "menuIdStr": "363"
              }
          ]
      },
      {
          "createTime": "2024-07-26 06:23:27",
          "updateTime": "2024-07-26 09:59:18",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 364,
          "name": "m553",
          "parentId": 272,
          "path": "/config/nativeConfig",
          "component": "/config/nativeConfig",
          "icon": "ToTopOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/config/nativeConfig",
          "listPermission": [
              {
                  "id": 100000409,
                  "name": "add",
                  "menuId": 364,
                  "urlPerm": "POST:/uu-manager/appInfo/addAppInfo",
                  "btnSign": "admin:appInfo:addAppInfo",
                  "roles": null,
                  "menuIdStr": "364"
              },
              {
                  "id": 100000410,
                  "name": "edit",
                  "menuId": 364,
                  "urlPerm": "POST:/uu-manager/appInfo/updateAppInfo/*",
                  "btnSign": "admin:appInfo:updateAppInfo",
                  "roles": null,
                  "menuIdStr": "364"
              }
          ]
      },
      {
          "createTime": "2024-07-27 12:00:46",
          "updateTime": "2024-07-27 12:00:46",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 365,
          "name": "m962",
          "parentId": 352,
          "path": "/usdt/tronWalletAddr",
          "component": "/usdt/tronWalletAddr",
          "icon": "BorderOuterOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/usdt/tronWalletAddr",
          "listPermission": []
      },
      {
          "createTime": "2024-07-29 10:33:34",
          "updateTime": "2024-07-29 10:33:34",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 366,
          "name": "n112",
          "parentId": 352,
          "path": "/usdt/energyLeasing",
          "component": "/usdt/energyLeasing",
          "icon": "SlidersOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/usdt/energyLeasing",
          "listPermission": [
              {
                  "id": 100000411,
                  "name": "add",
                  "menuId": 366,
                  "urlPerm": "POST:/uu-manager/energy-rental-partners/add",
                  "btnSign": "admin:energyRendtal:add",
                  "roles": null,
                  "menuIdStr": "366"
              },
              {
                  "id": 100000412,
                  "name": "edit",
                  "menuId": 366,
                  "urlPerm": "POST:/uu-manager/energy-rental-partners/edit",
                  "btnSign": "admin:energyRendtal:edit",
                  "roles": null,
                  "menuIdStr": "366"
              },
              {
                  "id": 100000413,
                  "name": "b11",
                  "menuId": 366,
                  "urlPerm": "POST:/uu-manager/energy-rental-partners/del",
                  "btnSign": "admin:energyRendtal:del",
                  "roles": null,
                  "menuIdStr": "366"
              },
              {
                  "id": 100000414,
                  "name": "n121",
                  "menuId": 366,
                  "urlPerm": "POST:/uu-manager/energy-rental-partners/rentEnergy2SD",
                  "btnSign": "admin:energyRendtal:rentEnergy2SD",
                  "roles": null,
                  "menuIdStr": "366"
              }
          ]
      },
      {
          "createTime": "2024-08-03 04:01:11",
          "updateTime": "2024-08-06 03:42:04",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 367,
          "name": "n178",
          "parentId": -1,
          "path": "/telegramRobot",
          "component": "/Layout",
          "icon": "AndroidOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/telegramRobot",
          "listPermission": []
      },
      {
          "createTime": "2024-08-03 04:02:24",
          "updateTime": "2024-08-06 03:41:15",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 368,
          "name": "n179",
          "parentId": 367,
          "path": "/telegramRobot/groupManagment",
          "component": "/telegramRobot/groupManagment",
          "icon": "ClusterOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/telegramRobot/groupManagment",
          "listPermission": [
              {
                  "id": 100000420,
                  "name": "add",
                  "menuId": 368,
                  "urlPerm": "POST:/uu-manager/merchantBindBot/addMerchantBindBot",
                  "btnSign": "admin:merchantBindBot:add",
                  "roles": null,
                  "menuIdStr": "368"
              },
              {
                  "id": 100000421,
                  "name": "edit",
                  "menuId": 368,
                  "urlPerm": "POST:/uu-manager/merchantBindBot/updateMerchantBindBot/*",
                  "btnSign": "admin:merchantBindBot:update",
                  "roles": null,
                  "menuIdStr": "368"
              },
              {
                  "id": 100000422,
                  "name": "b11",
                  "menuId": 368,
                  "urlPerm": "DELETE:/uu-manager/merchantBindBot/del",
                  "btnSign": "admin:merchantBindBot:del",
                  "roles": null,
                  "menuIdStr": "368"
              },
              {
                  "id": 100000423,
                  "name": "enabled",
                  "menuId": 368,
                  "urlPerm": "POST:/uu-manager/merchantBindBot/changeStatus/*",
                  "btnSign": "admin:merchantBindBot:state",
                  "roles": null,
                  "menuIdStr": "368"
              },
              {
                  "id": 100000424,
                  "name": "b23",
                  "menuId": 368,
                  "urlPerm": "POST:/uu-manager/merchantBindBot/checkDetial",
                  "btnSign": "admin:merchantBindBot:checkDetial",
                  "roles": null,
                  "menuIdStr": "368"
              }
          ]
      },
      {
          "createTime": "2024-08-06 04:17:53",
          "updateTime": "2024-08-06 04:17:53",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 369,
          "name": "n221",
          "parentId": -1,
          "path": "/lowerPoints",
          "component": "/Layout",
          "icon": "ArrowDownOutlined",
          "sort": 4,
          "visible": 1,
          "redirect": "/lowerPoints",
          "listPermission": []
      },
      {
          "createTime": "2024-08-06 04:18:59",
          "updateTime": "2024-08-06 04:18:59",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 370,
          "name": "n223",
          "parentId": 369,
          "path": "/lowerPoints/walletChange",
          "component": "/lowerPoints/walletChange",
          "icon": "PicLeftOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/lowerPoints/walletChange",
          "listPermission": [
              {
                  "id": 100000428,
                  "name": "n135",
                  "menuId": 370,
                  "urlPerm": "POST:/uu-manager/kycPartnerRecipientAdmin/manualReplenishment",
                  "btnSign": "admin:kycPartnerRecipientAdmin:manualReplenishment",
                  "roles": null,
                  "menuIdStr": "370"
              }
          ]
      },
      {
          "createTime": "2024-08-06 04:20:39",
          "updateTime": "2024-08-12 11:57:38",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 371,
          "name": "n272",
          "parentId": 369,
          "path": "/lowerPoints/abnormalChange",
          "component": "/lowerPoints/abnormalChange",
          "icon": "RadiusSettingOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/lowerPoints/abnormalChange",
          "listPermission": [
              {
                  "id": 100000429,
                  "name": "export",
                  "menuId": 371,
                  "urlPerm": "POST:/uu-manager/returnRecord/export",
                  "btnSign": "admin:returnRecord:export",
                  "roles": null,
                  "menuIdStr": "371"
              }
          ]
      },
      {
          "createTime": "2024-08-06 06:28:00",
          "updateTime": "2024-08-06 06:47:58",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 372,
          "name": "n222",
          "parentId": -1,
          "path": "/kycDisable",
          "component": "/Layout",
          "icon": "DeleteColumnOutlined",
          "sort": 5,
          "visible": 1,
          "redirect": "/kycDisable",
          "listPermission": []
      },
      {
          "createTime": "2024-08-06 09:49:25",
          "updateTime": "2024-08-06 09:49:25",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 373,
          "name": "m315",
          "parentId": 272,
          "path": "/config/setting/index",
          "component": "/config/setting/index",
          "icon": "ToolOutlined",
          "sort": 7,
          "visible": 1,
          "redirect": "/config/setting/index",
          "listPermission": [
              {
                  "id": 100000426,
                  "name": "l72",
                  "menuId": 373,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/1",
                  "btnSign": "admin:tradeConfigAdmin:updateBuy",
                  "roles": null,
                  "menuIdStr": "373"
              },
              {
                  "id": 100000427,
                  "name": "l73",
                  "menuId": 373,
                  "urlPerm": "POST:/uu-manager/tradeConfigAdmin/updateTradeConfig/2",
                  "btnSign": "admin:tradeConfigAdmin:updateSell",
                  "roles": null,
                  "menuIdStr": "373"
              }
          ]
      },
      {
          "createTime": "2024-08-24 05:27:56",
          "updateTime": "2024-08-24 05:27:56",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 374,
          "name": "n322",
          "parentId": -1,
          "path": "/payment",
          "component": "/Layout",
          "icon": "PartitionOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/payment",
          "listPermission": []
      },
      {
          "createTime": "2024-08-24 05:28:50",
          "updateTime": "2024-08-24 05:28:50",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 375,
          "name": "n323",
          "parentId": 374,
          "path": "/payment/channel",
          "component": "/payment/channel",
          "icon": "ShareAltOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/payment/channel",
          "listPermission": [
              {
                  "id": 100000435,
                  "name": "n330",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/add",
                  "btnSign": "admin:payConfigAdmin:add",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000436,
                  "name": "n331",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/update1",
                  "btnSign": "admin:payConfigAdmin:update1",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000437,
                  "name": "n332",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/update2",
                  "btnSign": "admin:payConfigAdmin:update2",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000438,
                  "name": "n333",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/update3",
                  "btnSign": "admin:payConfigAdmin:update3",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000439,
                  "name": "n334",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/update4",
                  "btnSign": "admin:payConfigAdmin:update4",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000440,
                  "name": "n335",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/btn1",
                  "btnSign": "admin:payConfigAdmin:btn1",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000441,
                  "name": "n336",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/btn2",
                  "btnSign": "admin:payConfigAdmin:btn2",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000442,
                  "name": "n337",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigAdmin/btn3",
                  "btnSign": "admin:payConfigAdmin:btn3",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000444,
                  "name": "n339",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payconfigmerchant/add",
                  "btnSign": "admin:payconfigmerchant:add",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000445,
                  "name": "n340",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payconfigmerchant/update1",
                  "btnSign": "admin:payconfigmerchant:update1",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000446,
                  "name": "n341",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payconfigmerchant/update2",
                  "btnSign": "admin:payconfigmerchant:update2",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000447,
                  "name": "n342",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payconfigmerchant/update3",
                  "btnSign": "admin:payconfigmerchant:update3",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000448,
                  "name": "n346",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/payConfigBank/changeStatus/*",
                  "btnSign": "admin:payConfigBank:changeStatus",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000449,
                  "name": "n343",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/paytypeinfo/save",
                  "btnSign": "admin:paytypeinfo:add",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000450,
                  "name": "n344",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/paytypeinfo/update",
                  "btnSign": "admin:paytypeinfo:update",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000451,
                  "name": "n345",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/paytypeinfo/disable",
                  "btnSign": "admin:paytypeinfo:disable",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000460,
                  "name": "n491",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/thirdBankDict/add",
                  "btnSign": "admin:payConfigBank:add",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000461,
                  "name": "n492",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/thirdBankDict/del/",
                  "btnSign": "admin:payConfigBank:del",
                  "roles": null,
                  "menuIdStr": "375"
              },
              {
                  "id": 100000462,
                  "name": "n493",
                  "menuId": 375,
                  "urlPerm": "POST:/uu-manager/thirdBankDict/update",
                  "btnSign": "admin:payConfigBank:save",
                  "roles": null,
                  "menuIdStr": "375"
              }
          ]
      },
      {
          "createTime": "2024-08-26 05:10:16",
          "updateTime": "2024-08-28 03:41:15",
          "createBy": "xiaogui",
          "updateBy": "xiaogui",
          "id": 376,
          "name": "xx7",
          "parentId": 282,
          "path": "/order/kycOrder",
          "component": "/order/kycOrder",
          "icon": "AccountBookOutlined",
          "sort": 0,
          "visible": 1,
          "redirect": "/order/kycOrder",
          "listPermission": []
      },
      {
          "createTime": "2024-09-18 11:12:46",
          "updateTime": "2024-09-18 11:12:46",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 377,
          "name": "n502",
          "parentId": 352,
          "path": "/usdt/accountMonitor",
          "component": "/usdt/accountMonitor",
          "icon": "ConsoleSqlOutlined",
          "sort": 3,
          "visible": 1,
          "redirect": "/usdt/accountMonitor",
          "listPermission": []
      },
      {
          "createTime": "2024-09-19 05:16:03",
          "updateTime": "2024-09-19 05:16:03",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 378,
          "name": "n512",
          "parentId": 374,
          "path": "/payment/cardManagement",
          "component": "/payment/cardManagement",
          "icon": "TabletOutlined",
          "sort": 1,
          "visible": 1,
          "redirect": "/payment/cardManagement",
          "listPermission": []
      },
      {
          "createTime": "2024-09-23 04:22:21",
          "updateTime": "2024-09-23 05:59:26",
          "createBy": "virgil",
          "updateBy": "virgil",
          "id": 379,
          "name": "n533",
          "parentId": 374,
          "path": "/payment/cardRecord",
          "component": "/payment/cardRecord",
          "icon": "FileDoneOutlined",
          "sort": 2,
          "visible": 1,
          "redirect": "/payment/cardRecord",
          "listPermission": []
      }
  ]