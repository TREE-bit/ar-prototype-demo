const n="V1.0",e="后台列表字段释义",o=[{name:"APP管理",pages:[{title:"APP数据收集",file:"【已核对】APP数据收集-字段核定.xlsx",notes:["这一页是侧栏「APP数据收集」。页面位置和业务分组取自原表。","个人信息、银行信息、设备信息、网络信息、位置信息都是一列里的多项，按行内标签拆开。","手机号列名是「手机号」，搜索框是「手机号码」。","通讯录要人数大于 0 才有下载。通话记录每行都有下载。相册下载已注释。短信列只显示「点击查看」，不显示条数。","短信明细打开时时间默认当天，重置后清空。筛选框没有标题。有「导出」，页面没有另写导出成功提示。","设备号搜索、银行筛选、更新时间筛选在页面里已注释。","原表已另存为「APP数据收集-字段核定-原表.xlsx」。"],fields:[{position:"主列表",alsoOn:"",group:"会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员 ID。",display:"按原文显示。",interaction:`点击会员 ID 全屏打开会员详情。
旁边可复制，成功提示 copy success。
可搜索，占位「请输入会员ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"主列表",alsoOn:"",group:"会员标识",code:"mobile",name:"手机号",meaning:"这条 APP 数据上报带上的手机号。",valueFrom:`直接显示返回的手机号。
页面没有做脱敏。`,display:`有值时悬停可看全文，并带复制。
空值显示「-」。`,interaction:`复制成功提示 copy success。
格子本身不打开详情。
可搜索，占位「请输入手机号码」。`,enumText:"",note:`列名是「手机号」。
搜索框文案是「手机号码」。`},{position:"主列表",alsoOn:"",group:"会员标识",code:"updateTime",name:"最后更新时间",meaning:"这条上报资料最近更新的时间。",valueFrom:`直接显示 updateTime。
没有回退到创建时间。`,display:"空值显示「-」。",interaction:`无点击。
页面上的更新时间筛选已注释，当前不能按它筛选。`,enumText:"",note:""},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"personalName",name:"姓名",meaning:"这条上报个人资料里的姓名。",valueFrom:"直接显示 personalName。",display:`行内标签是「姓名」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「个人信息」里。"},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"personalIdCard",name:"ID",meaning:"这条上报个人资料里的 ID。",valueFrom:"直接显示 personalIdCard。",display:`行内标签是「ID」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:`这一项在列「个人信息」里。
和本页「会员ID」各记各的值。`},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"bankName",name:"银行名称",meaning:"这条上报银行信息里的银行名称。",valueFrom:"直接显示 bankName。",display:`行内标签是「银行名称」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「银行信息」里。"},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"bankCardNo",name:"银行卡号",meaning:"这条上报银行信息里的银行卡号。",valueFrom:`直接显示 bankCardNo。
页面没有做脱敏。`,display:`行内标签是「银行卡号」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「银行信息」里。"},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"bankAccType",name:"账户类型",meaning:"这条上报银行信息里的账户类型。",valueFrom:"按原文显示 bankAccType。",display:`行内标签是「账户类型」。
空值显示「-」。
页面没有写死取值。`,interaction:"无点击。",enumText:"",note:"这一项在列「银行信息」里。"},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"bankIfsc",name:"IFSC",meaning:"这条上报银行信息里的 IFSC。",valueFrom:"直接显示 bankIfsc。",display:`行内标签是「IFSC」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「银行信息」里。"},{position:"复合列",alsoOn:"",group:"个人与银行资料",code:"bankUpiId",name:"UPI ID",meaning:"这条上报银行信息里的 UPI ID。",valueFrom:"直接显示 bankUpiId。",display:`行内标签是「UPI ID」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:`这一项在列「银行信息」里。
代码字段是 bankUpiId。`},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"deviceModel",name:"手机型号",meaning:"这条上报设备的手机型号。",valueFrom:"直接显示 deviceModel。",display:`行内标签是「手机型号」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「设备信息」里。"},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"deviceHardware",name:"硬件信息",meaning:"这条上报设备的硬件描述。",valueFrom:"直接显示 deviceHardware。",display:`行内标签是「硬件信息」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「设备信息」里。"},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"deviceOs",name:"系统信息",meaning:"这条上报设备的系统信息。",valueFrom:"直接显示 deviceOs。",display:`行内标签是「系统信息」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「设备信息」里。"},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"deviceId",name:"设备唯一识别码IMEI",meaning:"这条上报设备的设备唯一识别码。",valueFrom:"直接显示 deviceId。",display:`行内标签是「设备唯一识别码IMEI」。
空值显示「-」。
悬停可看全文。`,interaction:`无点击。
设备号搜索已注释。`,enumText:"",note:`这一项在列「设备信息」里。
下载通讯录、通话记录时会带上这个设备号。`},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"netType",name:"网络类型",meaning:"这条上报的网络类型。",valueFrom:"按原文显示 netType。",display:`行内标签是「网络类型」。
空值显示「-」。
页面没有写死取值。`,interaction:"无点击。",enumText:"",note:"这一项在列「网络信息」里。"},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"netIp",name:"IP",meaning:"这条上报的 IP。",valueFrom:"直接显示 netIp。",display:`行内标签是「IP」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「网络信息」里。"},{position:"复合列",alsoOn:"",group:"设备与网络资料",code:"wifiName",name:"WIFI名称",meaning:"这条上报的 Wi-Fi 名称。",valueFrom:"直接显示 wifiName。",display:`行内标签是「WIFI名称」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"这一项在列「网络信息」里。"},{position:"主列表",alsoOn:"",group:"位置与资料",code:"longitude",name:"经度",meaning:"这条上报位置的经度。",valueFrom:"直接显示 longitude。",display:`行内标签是「经度」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"和纬度、位置名称同在列「位置信息」里。"},{position:"主列表",alsoOn:"",group:"位置与资料",code:"latitude",name:"纬度",meaning:"这条上报位置的纬度。",valueFrom:"直接显示 latitude。",display:`行内标签是「纬度」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"和经度、位置名称同在列「位置信息」里。"},{position:"主列表",alsoOn:"",group:"位置与资料",code:"locName",name:"位置名称",meaning:"这条上报位置的文字名称。",valueFrom:"直接显示 locName。",display:`行内标签是「位置名称」。
空值显示「-」。
悬停可看全文。`,interaction:"无点击。",enumText:"",note:"和经度、纬度同在列「位置信息」里。"},{position:"主列表",alsoOn:"",group:"位置与资料",code:"contactCount",name:"通讯录",meaning:"已上报的通讯录人数。",valueFrom:`显示「人数」加条数。
条数大于 0 时出现「下载」。`,display:"0 或空显示「人数:-」，并且没有下载。",interaction:`点「下载」后成功提示「成功」。
没有权限时不出现下载。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"位置与资料",code:"contactLog",name:"通话记录",meaning:"通话记录的下载入口。",valueFrom:"这一列不显示条数，只放「下载」。",display:"每行都有「下载」。",interaction:`点「下载」后成功提示「成功」。
没有权限时按钮不出现。`,enumText:"",note:"下载带会员 ID 和设备号。"},{position:"主列表",alsoOn:"",group:"位置与资料",code:"albumSize",name:"相册",meaning:"已上报相册资料的大小。",valueFrom:"按返回的 albumSize 原文显示。",display:"空值显示「-」。",interaction:`无点击。
下载按钮在页面里已注释。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"位置与资料",code:"smsCount",name:"短信",meaning:"打开这条设备短信明细的入口。",valueFrom:"格子里不显示条数，只放按钮。",display:`按钮文案「点击查看」。
没有条数也显示。`,interaction:`点击后全屏打开短信明细。
带的是这一行的会员和设备。`,enumText:"",note:"代码字段是 smsCount。"},{position:"短信明细弹框",alsoOn:"",group:"短信明细",code:"index + 1",name:"序号",meaning:"当前这一页里的行次。",valueFrom:`按当前页从 1 往下数。
翻页后重新从 1 开始。`,display:"按数字显示。",interaction:"无点击。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"短信明细弹框",alsoOn:"",group:"短信明细",code:"content",name:"内容",meaning:"这条短信的正文。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空，不显示「-」。`,interaction:`无点击。
弹框里没有按内容搜索。`,enumText:"",note:""},{position:"短信明细弹框",alsoOn:"",group:"短信明细",code:"receiveTime",name:"时间",meaning:"这条短信的接收时间。",valueFrom:"直接显示 receiveTime。",display:`空值显示「-」。
列名是「时间」。`,interaction:`无点击。
可按时间筛选。
筛选框没有标题。
打开明细时默认当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"短信明细弹框",alsoOn:"",group:"短信明细",code:"sendMobileNumber",name:"发件人",meaning:"这条短信的发送方。",valueFrom:`直接显示号码。
页面没有做脱敏。`,display:"空值显示「-」。",interaction:`无点击。
可搜索，占位「请输入发件人」。`,enumText:"",note:""}]},{title:"APP登陆失败记录",file:"【已核对】APP登陆失败记录-字段核定.xlsx",notes:["这一页是侧栏「APP登陆失败记录」。页面位置和业务分组取自原表。","序号每页从 1 重新计。会员 ID 不能点进详情，也不能复制。","失败场景、失败原因编码用页面写死的英文。","创建时间这一列优先显示更新时间。打开时创建时间筛选默认当天，重置后清空。","失败上下文空值不显示「-」。","操作列在页面里已注释。","原表已另存为「APP登陆失败记录-字段核定-原表.xlsx」。"],fields:[{position:"主列表",alsoOn:"",group:"关联标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员 ID。",display:`按原文显示。
空值留空。`,interaction:`无点击，不能复制，也不能打开会员详情。
可搜索，占位「请输入会员ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"主列表",alsoOn:"",group:"关联标识",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"列表直接显示返回的编码。",display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可按银行编码筛选，占位「请选择银行编码」。
选项来自银行编码列表，页面没有写死编码。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"主列表",alsoOn:"",group:"关联标识",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`直接显示返回的手机号。
页面没有做脱敏。`,display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入手机号码」。`,enumText:"",note:"与会员KYC信息「手机号码」同一口径。"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"loginStage",name:"失败场景",meaning:"这次登录失败发生的阶段。",valueFrom:"按页面写死的英文显示。",display:`空值显示「-」。
对不上时显示原值。`,interaction:`无点击。
可筛选，占位「请选择失败场景」。`,enumText:"1 Before Login State；2 Upload Kyc Token State。",note:""},{position:"主列表",alsoOn:"",group:"失败诊断",code:"errorCode",name:"业务错误编码",meaning:"这次失败带上的业务错误编码。",valueFrom:`按原文显示。
页面没有写死编码表。`,display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入业务错误编码」。`,enumText:"",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"exceptionClass",name:"异常类名",meaning:"这次异常的类名。",valueFrom:"按原文显示。",display:`悬停可在一块区域内滚动看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入异常类名」。`,enumText:"",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"exceptionMessage",name:"异常消息",meaning:"这次异常的消息。",valueFrom:"按原文显示。",display:`悬停可滚动看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"exceptionStackTrace",name:"异常堆栈",meaning:"这次异常的调用堆栈。",valueFrom:"按原文显示。",display:`悬停区域比上面两列更宽，可滚动看全文。
空值显示「-」。`,interaction:`无点击。
页面没有复制按钮。`,enumText:"",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"failureDetail",name:"失败上下文",meaning:"这次失败附带的上下文。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空，不显示「-」。`,interaction:"无点击。",enumText:"",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"failureReason",name:"失败原因编码",meaning:"这次失败归入的原因。",valueFrom:"按页面写死的英文显示。",display:`空值显示「-」。
对不上时显示原值。`,interaction:`无点击。
可筛选，占位「请选择失败原因编码」。`,enumText:"1 Invalid Request；2 Invalid Data；3 Phone Bound By Other Member；4 Rate Limited；5 Lock Acquisition Failed；6 Token Upload Failed；7 Business Exception；8 System Exception。",note:"待技术侧确认"},{position:"主列表",alsoOn:"",group:"失败诊断",code:"createTime",name:"创建时间",meaning:"这条登录失败记录生成的时间。",valueFrom:"格子里优先显示 updateTime，没有再用 createTime。",display:`两个都没有时显示「-」。
列名是「创建时间」。`,interaction:`无点击。
筛选按创建时间。
打开页面时默认当天。
点重置后这项被清空。`,enumText:"",note:"筛选字段是创建时间的起止，格子优先显示更新时间。"}]},{title:"APP银行",file:"【已核对】APP银行-字段核定.xlsx",notes:["这一页有两个页签：APP银行列表、APP银行开关日志。页面位置和业务分组取自原表。","原表没有「序号」。这一列是列表实际列，页面位置写「列表」，业务分组归入「银行配置」。","原表「排序」在页面上的列标题是「排序权重」，代码字段仍是 sort。","列表开关显示「是／否」。新增弹框里，卖出状态和自动买入状态是「开启／关闭」，其余开关是「是／否」。修改弹框里这些开关不能改。开关日志里的状态是「开启／关闭」。","必填 UTR 在列表上不是开关，没有日志图标。显示回填 UTR 在必填 UTR 为「是」时不能改。开关日志类型 8 的文案是「回填UTR」。","行内点开关旁的图标，弹框标题是「KYC银行开关日志」。页签标题是「APP银行开关日志」。新增日志按钮在页面里已注释，当前没有新增入口。","假 APP 唤醒方式、内部买入申诉在页面里已注释，列表和表单都不展示。","列表默认按排序权重从小到大。分页不单列。","原表已另存为「APP银行-字段核定-原表.xlsx」。"],fields:[{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:`列表、新增、修改都用 bankCode。
页面没有另一套别名。`,display:`列表过长省略，悬停看全文。
新增必填。
修改时不能改。`,interaction:`列表可按银行编码下拉筛选，提示「请选择银行编码」。
没填提示「请输入银行编码」。
单元格无点击。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"sort",name:"排序权重",meaning:"银行配置的排序值。会影响客户端买入选择其他银行的银行排序。",valueFrom:`列表直接展示 sort。
列表请求按 sort 升序，值越小越靠前。`,display:`空值显示「-」。
须为大于 0 的整数，最大 2147483647。
空着提示「请输入排序权重」。
不是正整数提示「排序权重必须是大于 0 的整数」。
超过上限提示「排序权重不能大于 2147483647」。
和已有值重复提示「排序权重已存在」。`,interaction:`点行内编辑图标，打开标题为「排序权重」的弹框。
弹框按钮是「取消」「确定」，成功提示「修改成功」。
新增、修改弹框里也要填。`,enumText:"",note:`与KYC银行列表「排序」同一口径。
原表列名是「排序」，页面列标题是「排序权重」。`},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"manualBuyUpiStatus",name:"手动买入UPI",meaning:"控制是否可以手动买入UPI订单。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
列头提示「控制是否可以手动买入UPI订单」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}手动买入UPI吗？」或「确认关闭{银行编码}手动买入UPI吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 3。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"autoBuyUpiStatus",name:"自动买入UPI",meaning:"控制是否可以纯自动交易买入UPI订单。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
列头提示「控制是否可以纯自动交易买入UPI订单」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}自动买入UPI吗？」或「确认关闭{银行编码}自动买入UPI吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 6。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"manualBuyBankStatus",name:"手动买入银行卡",meaning:"控制是否可以手动买入银行卡订单。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
列头提示「控制是否可以手动买入银行卡订单」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}手动买入银行卡吗？」或「确认关闭{银行编码}手动买入银行卡吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 2。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"autoBuyBankStatus",name:"自动买入银行卡",meaning:"控制是否可以纯自动交易买入银行卡订单。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
列头提示「控制是否可以纯自动交易买入银行卡订单」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}自动买入银行卡吗？」或「确认关闭{银行编码}自动买入银行卡吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 5。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"sellStatus",name:"卖出状态",meaning:"该银行用于卖出场景的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。
列头提示「控制卖出交易按钮，关闭后此银行不可用，并且前端不展示此假APP银行」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}卖出状态吗？」或「确认关闭{银行编码}卖出状态吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 开启；0 关闭。
开关日志里这一项的类型值是 1。`,note:"与KYC银行列表「卖出状态」同一口径。"},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"autoBuyStatus",name:"自动买入状态",meaning:"控制自动买入交易按钮是否可以进行交易，关闭后不可交易，并且钱包不显示自动买入按钮。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。
列头提示「控制自动买入交易按钮是否可以进行交易，关闭后不可交易，并且钱包不显示自动买入按钮」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}自动买入状态吗？」或「确认关闭{银行编码}自动买入状态吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 开启；0 关闭。
开关日志里这一项的类型值是 7。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"fillUtr",name:"显示回填UTR",meaning:"是否在该银行显示回填 UTR。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。
必填 UTR 为 1 时，列表开关和新增里的这一项都不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
必填 UTR 为「是」时，开关不可点。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}回填UTR吗？」或「确认关闭{银行编码}回填UTR吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 8。`,note:`开关日志里这一项的文案是「回填UTR」，不是列表列名「显示回填UTR」。
确认文案也用「回填UTR」。`},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"forceGrantPermission",name:"是否提权",meaning:"开关开启，说明此银行必须完成银行内的提权操作。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「是」「否」，必填。
列头提示「开关开启，说明此银行必须完成银行内的提权操作」。`,interaction:`拨列表开关先确认。
确认文案是「确认开启{银行编码}提权吗？」或「确认关闭{银行编码}提权吗？」。
备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开标题为「KYC银行开关日志」的弹框，并带上这一行的银行编码和这个开关。
没有修改权限时开关不可点。
打开开关时，确认框里先显示红字「注意：开启此开关前请和开发人员确认！」。`,enumText:`列表：1 是；其他 否。
新增单选：1 是；0 否。
开关日志里这一项的类型值是 9。`,note:""},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"utrRequired",name:"必填UTR",meaning:"是否要求填写 UTR。",valueFrom:`列表直接展示 utrRequired。
新增、修改用同一字段。
修改弹框里不能改。`,display:`1 显示「是」，否则「否」。
没有行内开关，也没有日志图标。
新增时选「是」，显示回填 UTR 会变成「是」，并且不能再改。`,interaction:`只在新增弹框里选择。
单元格无点击。`,enumText:"1 是；0 否。",note:"开关日志的类型里没有这一项。"},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"buyUpiMinAmount、buyUpiMaxAmount",name:"买入UPI金额限制",meaning:"配置后仅支持购买配置金额区间内的UPI订单。",valueFrom:`列表同时看 buyUpiMinAmount 和 buyUpiMaxAmount。
页面没有再换算。`,display:`两个金额都有值，且都不为 0 时，绿色显示「最小 - 最大」，旁边是红色「修改」。
否则显示「不限制」，旁边是「配置」。
0 会显示成「不限制」。
列头提示「配置后仅支持购买配置金额区间内的UPI订单」。`,interaction:"点「修改」或「配置」，打开标题为「买入UPI金额限制」的弹框。",enumText:"",note:"最小、最大的填写规则见本页单项限额。"},{position:"买入UPI金额限制弹框",alsoOn:"",group:"单项限额",code:"buyUpiMinAmount",name:"最小买入金额",meaning:"买入 UPI 金额限制的最小买入金额。",valueFrom:`弹框回填这一行已有的 buyUpiMinAmount。
没有配置时可以是空或 0。`,display:`输入范围 0 到 99999998。
改到比最大还大时，最大会跟着变成最小加 1。
最小为 0 或空时，不自动改最大。`,interaction:`和最大金额一起点「确定」，成功提示「成功」。
点「重置」，这一对都变成 0。
四个金额有空时，「确定」是灰的。`,enumText:"",note:`与KYC银行列表「最小买入金额」同一口径。
本页字段是 buyUpiMinAmount。
只填一边，或最小金额大于 0 且小于 100，提示「请输入买入UPI金额限制为0或大于等于100」。`},{position:"买入UPI金额限制弹框",alsoOn:"",group:"单项限额",code:"buyUpiMaxAmount",name:"最大买入金额",meaning:"买入 UPI 金额限制的最大买入金额。",valueFrom:"弹框回填这一行已有的 buyUpiMaxAmount。",display:"至少比最小金额大 1，最大 99999999。",interaction:"和最小金额一起保存。",enumText:"",note:`与KYC银行列表「最大买入金额」同一口径。
本页字段是 buyUpiMaxAmount。`},{position:"APP银行列表／新增及修改",alsoOn:"",group:"银行配置",code:"buyBankMinAmount、buyBankMaxAmount",name:"买入银行卡金额限制",meaning:"配置后仅支持购买配置金额区间内的银行卡订单。",valueFrom:`列表同时看 buyBankMinAmount 和 buyBankMaxAmount。
页面没有再换算。`,display:`两个金额都有值，且都不为 0 时，绿色显示「最小 - 最大」，旁边是红色「修改」。
否则显示「不限制」，旁边是「配置」。
0 会显示成「不限制」。
列头提示「配置后仅支持购买配置金额区间内的银行卡订单」。`,interaction:"点「修改」或「配置」，打开标题为「买入银行卡金额限制」的弹框。",enumText:"",note:"最小、最大的填写规则见本页单项限额。"},{position:"买入银行卡金额限制弹框",alsoOn:"",group:"单项限额",code:"buyBankMinAmount",name:"最小买入金额",meaning:"买入银行卡金额限制的最小买入金额。",valueFrom:`弹框回填这一行已有的 buyBankMinAmount。
没有配置时可以是空或 0。`,display:`输入范围 0 到 99999998。
规则和买入 UPI 的最小金额相同。
不合规则提示「请输入买入银行卡金额限制为0或大于等于100」。`,interaction:`和最大金额一起点「确定」。
点「重置」，这一对都变成 0。`,enumText:"",note:`与KYC银行列表买入银行卡的「最小买入金额」同一口径。
本页字段是 buyBankMinAmount。`},{position:"买入银行卡金额限制弹框",alsoOn:"",group:"单项限额",code:"buyBankMaxAmount",name:"最大买入金额",meaning:"买入银行卡金额限制的最大买入金额。",valueFrom:"弹框回填这一行已有的 buyBankMaxAmount。",display:"至少比最小金额大 1，最大 99999999。",interaction:"和最小金额一起保存。",enumText:"",note:`与KYC银行列表买入银行卡的「最大买入金额」同一口径。
本页字段是 buyBankMaxAmount。`},{position:"APP银行列表",alsoOn:"",group:"维护信息",code:"updateBy；没有更新人时用 createBy",name:"操作人",meaning:`最近操作对应的后台账号。
最后一次修改的人。`,valueFrom:`先显示 updateBy。
没有更新人时显示 createBy。`,display:`过长省略，悬停看全文。
两个都没有时是空白。`,interaction:`悬停看全文。
单元格无点击。`,enumText:"",note:"与KYC银行列表「操作人」同一口径。"},{position:"APP银行列表",alsoOn:"",group:"维护信息",code:"updateTime；没有更新时间时用 createTime",name:"更新时间",meaning:"银行配置最近更新的时间。",valueFrom:`先显示 updateTime。
没有更新时间时显示 createTime。
不再改格式。`,display:`按返回值原样显示。
两个都没有时是空白。`,interaction:"无点击。",enumText:"",note:`与KYC银行列表「更新时间」同一口径。
时区页面没有写。`},{position:"APP银行列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"对这一条银行配置做修改或删除。",valueFrom:`页面按行给出按钮。
不是接口返回的字段。`,display:"「修改」是蓝色，「删除」是红色。",interaction:`「修改」打开标题为「修改」的弹框。
银行编码和各开关在修改弹框里不能改。
「删除」先确认「请确认是否删除」，按钮是「是」「否」，成功提示「删除成功」。
修改成功提示「修改成功」。
新增成功提示「添加成功」。`,enumText:"",note:`新增弹框的标题是「新增」。
弹框里取消按钮的文案是「关闭」。`},{position:"新增及修改",alsoOn:"",group:"维护表单",code:"bankName",name:"银行名称",meaning:"银行配置的显示名称。",valueFrom:`只在新增、修改弹框里填写。
列表不展示。`,display:`必填。
占位是「请输入银行名称」。`,interaction:"没填提示「请输入银行名称」。",enumText:"",note:"列表没有银行名称列。目前银行编码=银行名称，但是用了2个字段维护。"},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:`日志直接展示 bankCode。
下拉选项来自已有银行编码。`,display:"过长省略，悬停看全文。",interaction:`查询提示「请选择银行编码」。
从列表某个开关点进来时，会先带上那个编码。`,enumText:"",note:"与本页列表「银行编码」同一口径。"},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"controlSwitchType",name:"开关类型",meaning:"发生变化的银行业务开关。",valueFrom:`按 controlSwitchType 换成文案。
对不上时显示「-」。`,display:"过长省略，悬停看全文。",interaction:`查询提示「请选择开关类型」，可清空。
从列表某个开关点进来时，会先带上那个类型。`,enumText:"1 卖出状态；2 手动买入银行卡；3 手动买入UPI；5 自动买入银行卡；6 自动买入UPI；7 自动买入状态；8 回填UTR；9 是否提权。",note:`与KYC银行列表「开关类型」同一口径。
本页没有 4。
8 的文案是「回填UTR」。
必填 UTR 不在这里。`},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"newStatus",name:"状态",meaning:"该次操作记录的开关状态。",valueFrom:`看 newStatus。
页面按变更后的状态展示。`,display:"1 为绿色「开启」，0 为红色「关闭」，其他显示「-」。",interaction:"无点击。",enumText:"1 开启；0 关闭。",note:`与KYC银行列表「状态」同一口径。
这是开启／关闭，不是列表开关上的是／否。`},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"remark",name:"备注",meaning:"这次开关变更的附加记录。银行列表每一项操作都需必填备注信息。",valueFrom:`日志直接展示 remark。
列表上拨开关时写的备注会记在这里。`,display:`过长省略，悬停看全文。
空着就是空白。`,interaction:`悬停看全文。
日志页不能按备注查。`,enumText:"",note:"与KYC银行列表「备注」同一口径。"},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"updateBy",name:"操作人",meaning:"执行操作的账号。",valueFrom:"日志直接展示 updateBy。",display:`过长省略，悬停看全文。
空着就是空白。`,interaction:"悬停看全文。",enumText:"",note:`与KYC银行列表开关日志「操作人」同一口径。
系统执行时显示什么，页面没有写死。`},{position:"日志栏目及行内审计弹框",alsoOn:"",group:"开关日志",code:"createTime；查询 createTimeStart、createTimeEnd",name:"创建时间",meaning:"这次日志记录生成时间。",valueFrom:"列表直接展示 createTime，不再改格式。",display:`按返回值原样显示。
在「APP银行开关日志」页签里，查询标题是「创建时间」。
从某一行开关点进来时，不显示这个时间查询。`,interaction:"选定后点「搜索」。",enumText:"",note:`与KYC银行列表「创建时间」同一口径。
第一次打开没有预填当天。`}]},{title:"APP黑名单管理",file:"【已核对】APP黑名单管理-字段核定.xlsx",notes:["这一页是侧栏「APP黑名单管理」。页面位置和业务分组取自原表。","序号每页从 1 重新计。","状态等于 0 是「未解禁」，其余包括空值都显示「解禁」。只有未解禁出现「启用」。","禁用时间优先显示更新时间。","启用确认里的备注有红色星号，页面没有拦住空备注。成功提示是「删除成功」。按钮是「确认」「取消」。","原表已另存为「APP黑名单管理-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
手机号码改成会员KYC信息同句。
状态、备注、操作人、操作不是这四块里的同一字段，没有改。`],fields:[{position:"主列表",alsoOn:"",group:"识别与状态",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"列表直接显示返回的编码。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可按银行编码筛选，占位「请选择银行编码」。
选项来自银行编码列表，页面没有写死编码。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"主列表",alsoOn:"",group:"识别与状态",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`直接显示返回的手机号。
页面没有做脱敏。`,display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入手机号码」。`,enumText:"",note:"与会员KYC信息「手机号码」同一口径。"},{position:"主列表",alsoOn:"",group:"识别与状态",code:"unbanFlag",name:"状态",meaning:"这条黑名单现在是未解禁还是解禁。",valueFrom:"返回值等于 0 显示未解禁，其余显示解禁。",display:`没有红绿色。
空值也显示「解禁」。`,interaction:`无点击。
本页没有状态筛选。`,enumText:"0 未解禁；其他 解禁。",note:`文案是「解禁」。
未解禁的行才出现「启用」。`},{position:"主列表",alsoOn:"",group:"识别与状态",code:"createTime",name:"禁用时间",meaning:"这条记录展示的禁用时间。",valueFrom:"优先显示 updateTime，没有再用 createTime。",display:`两个都没有时显示「-」。
列名是「禁用时间」。`,interaction:`无点击。
本页没有时间筛选。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"识别与状态",code:"unbanTime",name:"解禁时间",meaning:"这条记录的解禁时间。",valueFrom:"直接显示 unbanTime。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"识别与状态",code:"remark",name:"备注",meaning:"这条黑名单记录上的备注。",valueFrom:"直接显示返回的 remark。",display:`有值时悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"识别与状态",code:"updateBy",name:"操作人",meaning:"这条黑名单记录上的操作账号。",valueFrom:"优先显示 updateBy，没有再用 createBy。",display:"两个都没有时显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"识别与状态",code:"action",name:"操作",meaning:"对未解禁记录做启用。",valueFrom:`未解禁时显示绿色「启用」。
已是解禁的行没有按钮。`,display:"没有权限时按钮不出现。",interaction:`点「启用」后确认「是否确认启用该手机号？」。
备注见启用弹层。
按钮「确认」「取消」。
成功提示「删除成功」。`,enumText:"",note:""},{position:"启用弹层",alsoOn:"",group:"启用确认",code:"remark",name:"备注",meaning:"这次启用要填写的说明。",valueFrom:`确认框里的输入，最多 200 字。
占位「请输入备注」。`,display:`标签前有红色星号。
页面没有拦住空备注，空着也能点确认。`,interaction:`随启用一起提交。
按钮「确认」「取消」。
成功提示「删除成功」。`,enumText:"",note:`这是启用时新填的说明。
列表「备注」显示接口返回的 remark。`}]},{title:"会员APP信息",file:"【已核对】会员APP信息-字段核定.xlsx",notes:["这一页是侧栏「会员APP信息」。页面位置和业务分组取自原表。","列表底部有「本页合计」「总计」，不单列。分页不单列。","登录状态、是否提权、买入状态、卖出状态、是否定时，只要不是指定的那个值，就显示成另一种状态，空值也一样。是否删除对不上时显示数字本身。未删除是红色，已删除是绿色，待删除是蓝色。","手机号旁边的红色「已禁用」不是单独一列。","解除绑定成功提示是「删除成功」。定时成功提示是「操作成功」。","行为日志挂在「查看日志」里，标题是「APP行为日志」。变更时间打开时默认当天，重置后清空。状态码等四列挂在「银行交互详情」下。","连接日志、编辑、删除在页面里已注释。","原表已另存为「会员APP信息-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
最新登录时间改成会员KYC信息「最新链接时间」的含义。
本页列名仍是「最新登录时间」。
会员ID、手机号码、UPI ID、银行编码、卖出状态本来就一致，没有改。`],fields:[{position:"主列表",alsoOn:"",group:"绑定账户",code:"appId",name:"APP ID",meaning:"会员添加银行app账号时系统生成的唯一标识编码。",valueFrom:"列表直接显示返回的 appId。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按 APP ID 搜索，占位「请输入APP ID」。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"绑定账户",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员 ID。",display:"按原文显示。",interaction:`点击会员 ID 全屏打开会员详情。
旁边可复制，成功提示 copy success。
可搜索，占位「请输入会员ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"主列表",alsoOn:"",group:"绑定账户",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`列表直接显示返回的手机号。
页面没有做脱敏。`,display:`空值显示「-」。
号码旁带禁用标记时，再显示红色「已禁用」。`,interaction:`无点击。
可搜索，占位「请输入手机号码」。`,enumText:"",note:`与会员KYC信息「手机号码」同一口径。
「已禁用」不是单独一列。
带这个标记时，本行不出现「解除绑定」。`},{position:"主列表",alsoOn:"",group:"绑定账户",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"列表直接显示返回的 UPI ID。",display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入UPI ID」。`,enumText:"",note:"与会员KYC信息「UPI ID」同一口径。"},{position:"主列表",alsoOn:"",group:"绑定账户",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"列表直接显示返回的编码。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可按银行编码筛选，占位「请选择银行编码」。
选项来自银行编码列表，页面没有写死编码。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"主列表",alsoOn:"",group:"绑定账户",code:"bankIconUrl",name:"银行图标",meaning:"银行图标资源。",valueFrom:"用返回的图标地址显示图片。",display:"缩略图宽 70。",interaction:"点击图片可预览大图。",enumText:"",note:`与会员KYC信息「银行图标」同一口径。
本页字段是 bankIconUrl。`},{position:"主列表",alsoOn:"",group:"绑定账户",code:"balance",name:"余额",meaning:"银行APP登录的账户的余额。",valueFrom:`用返回的 balance，页面按千分位格式化。
空值或非数字显示成 0。`,display:`不带货币符号。
页底另有「本页合计」「总计」，汇总数由接口带回，不单列。`,interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"linkStatus",name:"登录状态",meaning:"这条 APP 绑定当前是已登录还是未登录。",valueFrom:"返回值等于 1 显示已登录，其余显示未登录。",display:`已登录绿色，未登录红色。
空值也显示红色「未登录」。`,interaction:`无点击。
可筛选，占位「请选择登录状态」。`,enumText:"1 已登录；其他 未登录。",note:"会员KYC信息里这个返回值的列名是「连接状态」，文案是已连接、未连接。"},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"grantedPermissions",name:"是否提权",meaning:"这条 APP 绑定是否已提权。",valueFrom:"返回值等于 1 显示是，其余显示否。",display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:`无点击。
可筛选，占位「请选择是否提权」。`,enumText:"1 是；其他 否。",note:`本页是这条绑定自己的提权标记。
APP银行列表「是否提权」是银行配置开关。`},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"autoBuyEnabled",name:"买入状态",meaning:"这条 APP 绑定的自动买入是开启还是关闭。",valueFrom:"返回值等于 1 显示开启，其余显示关闭。",display:`开启绿色，关闭红色。
空值也显示红色「关闭」。`,interaction:`无点击。
可筛选，占位「请选择买入状态」。`,enumText:"1 开启；其他 关闭。",note:`列名是「买入状态」。
旁边的时间列叫「最新开启自动买入时间」。`},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"autoSellEnabled",name:"卖出状态",meaning:"这条 KYC 的卖出是开启还是关闭。",valueFrom:`本页字段是 autoSellEnabled。
返回值等于 1 显示开启，其余显示关闭。`,display:`开启绿色，关闭红色。
空值也显示红色「关闭」。
和「是否定时」分列。`,interaction:`无点击。
可筛选，占位「请选择卖出状态」。`,enumText:"1 开启；其他 关闭。",note:"与会员KYC信息「卖出状态」同一口径。"},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"deleted",name:"是否删除",meaning:"这条 APP 绑定的删除标记。",valueFrom:"按返回值显示对应文案。",display:`0 红色「未删除」，1 绿色「已删除」，2 蓝色「待删除」。
对不上时显示数字本身。`,interaction:`无点击。
可筛选，占位「请选择是否删除」。`,enumText:"0 未删除；1 已删除；2 待删除。",note:"未删除才出现「解除绑定」和定时按钮。"},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"scheduledAutoSellEnabled",name:"是否定时",meaning:"这条绑定是否已开启定时自动卖出。",valueFrom:"返回值等于 1 显示是，其余显示否。",display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:`无点击。
启动和关闭在操作列。`,enumText:"1 是；其他 否。",note:"定时自动卖出业务逻辑看业务文档。"},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"banRule",name:"禁用规则",meaning:"这条绑定解除时选用的规则。",valueFrom:"按返回值显示对应文案。",display:`有值时悬停可看全文。
空值显示「-」。
对不上时显示数字本身。`,interaction:`无点击。
可筛选，占位「请选择禁用规则」。`,enumText:"0 解除绑定；1 解除绑定，并拉黑手机号。",note:""},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"updateBy",name:"操作人",meaning:`最近操作对应的后台账号。
最后一次修改的人。`,valueFrom:"直接显示 updateBy。",display:`空值留空。
不改用创建人。`,interaction:"无点击。",enumText:"",note:"与KYC银行列表「操作人」同一口径。"},{position:"主列表",alsoOn:"",group:"登录与交易状态",code:"action",name:"操作",meaning:"这一行上的处理入口。",valueFrom:"按行条件显示按钮。",display:`「解除绑定」红色，只在有手机号、没有「已禁用」、且未删除时出现。
「查看日志」蓝色，每行都有。
未删除时还有定时：未定时是绿色「启动定时」，已定时是红色「关闭定时」。
没有对应权限时，解除绑定或定时不出现。`,interaction:`点「解除绑定」后确认「是否确定解除绑定关系？」，方式见「解绑方式」。
按钮「确认」「取消」。
成功提示「删除成功」。
点「查看日志」全屏打开「APP行为日志」。
点「启动定时」确认「是否开启定时自动卖出」。
点「关闭定时」确认「是否关闭定时自动卖出」。
按钮「是」「否」。
成功提示「操作成功」。`,enumText:"",note:"连接日志、编辑、删除在页面里已注释，列表上看不到。"},{position:"主列表",alsoOn:"",group:"事件时间",code:"createTime",name:"创建时间",meaning:"这条 APP 绑定记录建立的时间。",valueFrom:"直接显示返回的创建时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按创建时间筛选，选定后点搜索。
打开页面时这项是空的。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"事件时间",code:"lastLinkTime",name:"最新登录时间",meaning:"最近一次链接时间。",valueFrom:"直接显示返回的 lastLinkTime。",display:"空值显示「-」。",interaction:`无点击。
可按最新登录时间筛选。`,enumText:"",note:`与会员KYC信息「最新链接时间」同一口径。
本页列名是「最新登录时间」，读的是 lastLinkTime。`},{position:"主列表",alsoOn:"",group:"事件时间",code:"autoBuyEnabledTime",name:"最新开启自动买入时间",meaning:"最近一次把自动买入打开的时间。",valueFrom:"直接显示返回的时间。",display:"空值显示「-」。",interaction:`无点击。
可按这一列的时间筛选。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"事件时间",code:"autoSellEnabledTime",name:"最新开启自动卖出时间",meaning:"最近一次把自动卖出打开的时间。",valueFrom:"直接显示返回的时间。",display:"空值显示「-」。",interaction:`无点击。
可按这一列的时间筛选。`,enumText:"",note:""},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"behaviorType",name:"变更状态",meaning:"这次 APP 行为的类型。",valueFrom:"按返回值显示对应文案。",display:`对不上时显示数字本身。
空值显示「-」。`,interaction:`无点击。
日志里可按变更状态筛选，占位「变更状态」。`,enumText:"1 链接；2 断开链接；3 刷新Token；4 卸载假APP。",note:""},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"operationTime",name:"变更时间",meaning:"这次行为记录的变更时间。",valueFrom:"页面把返回值按秒级时间戳转成日期时间。",display:`空值显示「-」。
转不成时间时显示 NaN-NaN-NaN NaN:NaN:NaN。`,interaction:`无点击。
可按变更时间筛选。
打开日志时默认筛当天。
点重置后这项被清空。`,enumText:"",note:"原表样例里见过转不成时间的 NaN 显示。"},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"httpCode",name:"状态码",meaning:"银行交互记录展示的状态码。",valueFrom:"本行直接显示这一条日志的状态码。",display:`空值显示「-」。
页面不写死 200、500。`,interaction:"无点击。",enumText:"",note:`与会员收款列表「状态码」同一口径。
这一列和响应体、操作描述、状态挂在表头「银行交互详情」下面。
原表样例见过 200、500。`},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"responseBody",name:"响应体",meaning:"银行交互记录展示的响应内容。",valueFrom:"按原文显示。",display:`有内容时悬停可看全文。
空值显示「-」。
页面没有另做脱敏。`,interaction:"无点击。",enumText:"",note:`与会员收款列表「响应体」同一口径。
挂在「银行交互详情」下面。`},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"remark",name:"操作描述",meaning:"该次银行交互的处理说明。",valueFrom:"按原文显示。",display:`有内容时悬停可看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`与会员收款列表「操作描述」同一口径。
挂在「银行交互详情」下面。`},{position:"APP行为日志",alsoOn:"",group:"行为日志",code:"success",name:"状态",meaning:"取值：成功、失败。",valueFrom:"按这一条日志的结果直接显示。",display:`1 为绿色圆点「成功」，其他为红色圆点「失败」。
空值也显示红色「失败」。`,interaction:"无点击。",enumText:"1 成功；其他 失败。",note:`与会员收款列表银行交互「状态」同一口径。
挂在「银行交互详情」下面。
列名同为「状态」，和「变更状态」各记各的。`},{position:"解除绑定确认",alsoOn:"",group:"解绑表单",code:"banRule",name:"解绑方式",meaning:"本次解除绑定选用的方式。",valueFrom:"确认框里单选，默认「解除绑定」。",display:"两个选项。",interaction:`出现在「解除绑定」的确认里。
点「确认」后按所选方式提交。
点「取消」或成功后，选项回到「解除绑定」。
成功提示「删除成功」。`,enumText:"0 解除绑定；1 解除绑定，并拉黑手机号。",note:`和列表「禁用规则」用同一组文案。
确认标题是「是否确定解除绑定关系？」。
按钮是「确认」「取消」。`}]}]},{name:"KYC管理",pages:[{title:"KYC银行列表",file:"【已核定】KYC银行列表-字段核定.xlsx",notes:["这一页有三个页签：KYC银行列表、KYC银行开关日志、IFSC配置。页面位置和业务分组取自原表。","原表最后一列黄底备注是空的，所以字段理解用的是能从页面对上的含义。原表其余列只作参考。","列表开关显示「是／否」。新增弹框里，卖出状态是「开启／关闭」，其余业务开关是「是／否」。开关日志里的状态是「开启／关闭」。","原表已另存为「KYC银行列表-字段核定-v0.2-原表.xlsx」。"],fields:[{position:"银行列表",alsoOn:"",group:"基础资料",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:`列表和新增、修改都用 bankCode。
页面没有另一套别名。`,display:`列表过长省略，悬停看全文。
新增必填。
修改时不能改。`,interaction:`列表可按银行编码下拉筛选。
没填提示「请输入银行编码」。`,enumText:"",note:`核定备注为空。
编码由填写的内容决定，页面没有内置 PHONEPE、AMAZONPAY 这类固定名单。
列表默认按排序从小到大，20 条/页。`},{position:"银行列表",alsoOn:"",group:"基础资料",code:"sort",name:"排序",meaning:"银行配置的排序值。",valueFrom:`列表直接展示 sort。
列表默认按这一列从小到大排。`,display:`原样显示整数。
新增、修改必填，最小 1。
0 或空会提示「请输入排序」。
没有最大值，也没有同值谁优先。`,interaction:"在新增、修改里填写。",enumText:"",note:"该排序值会影响客户端会员选择银行的时候看到的银行排序"},{position:"银行列表",alsoOn:"",group:"基础资料",code:"iconUrl",name:"银行图标",meaning:"银行图标资源。",valueFrom:"列表和新增、修改都用 iconUrl。",display:`列表有图时宽 60，可点开看大图。
没有图显示「-」。
新增、修改必须上传。`,interaction:"没上传提示「请选择银行图标」。",enumText:"",note:""},{position:"银行列表",alsoOn:"",group:"基础资料",code:"externalIconUrl",name:"银行LOGO",meaning:"银行 LOGO 资源。",valueFrom:"列表和新增、修改都用 externalIconUrl。和银行图标不是同一个图。",display:`列表有图时宽 60，可点开看大图。
没有图显示「-」。
新增、修改必须上传。`,interaction:"没上传提示「请选择银行LOGO」。",enumText:"",note:""},{position:"银行列表",alsoOn:"",group:"基础资料",code:"externalBackgroundUrl",name:"背景图片",meaning:"银行背景图片资源。",valueFrom:"列表和新增、修改都用 externalBackgroundUrl。",display:`列表有图时宽 60，可点开看大图。
没有图显示「-」。
新增、修改必须上传。`,interaction:"没上传提示「请选择背景图片」。",enumText:"",note:""},{position:"银行列表",alsoOn:"",group:"业务开关",code:"sellStatus",name:"卖出状态",meaning:"该银行用于卖出场景的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"列表：1 是；其他 否。新增单选：1 开启；0 关闭。开关日志里这一项的类型值是 1。",note:`1 只能在列表上控制开启或者关闭
2 关闭后会员在客户端无法选择该银行进行卖出`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportsBuyAppeal",name:"内部买入申诉",meaning:"该银行在内部买入申诉场景中的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 3。",note:`1 只能在列表上控制开启或者关闭
2 关闭后会员在客户端无法选择该银行发起买入申诉`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportsQuickWithdraw",name:"买入UPI",meaning:"该银行支持买入 UPI 场景的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 4。",note:`1 只能在列表上控制开启或者关闭
2 关闭后会员在客户端无法选择该银行买入OTP-UPI栏目的订单`},{position:"买入UPI金额限制",alsoOn:"",group:"限额弹框",code:"upiMinAmount",name:"最小买入金额",meaning:"买入 UPI 金额限制的最小买入金额。",valueFrom:"弹框回填这一行已有的 upiMinAmount。没有配置时可以是空或 0。",display:"输入范围 0 到 99999998。改小到比最大还大时，最大会跟着变成最小加 1。",interaction:"和最大金额一起点「确定」。点「重置」两个都变成 0。",enumText:"",note:"核定备注为空。只填一边，或最小金额大于 0 且小于 100，不能保存。"},{position:"买入UPI金额限制",alsoOn:"",group:"限额弹框",code:"upiMaxAmount",name:"最大买入金额",meaning:"买入 UPI 金额限制的最大买入金额。",valueFrom:"弹框回填这一行已有的 upiMaxAmount。",display:"至少比最小金额大 1，最大 99999999。",interaction:"和最小金额一起保存。",enumText:"",note:""},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportsQuickWithdrawBank",name:"买入银行卡",meaning:"该银行支持买入银行卡场景的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 5。",note:`1 只能在列表上控制开启或者关闭
2 关闭后会员在客户端无法选择选择该银行买入BANK栏目的订单`},{position:"银行列表",alsoOn:"",group:"限额弹框",code:"bankMinAmount",name:"最小买入金额",meaning:"买入银行卡金额限制的最小买入金额。",valueFrom:"弹框回填 bankMinAmount。",display:"输入范围 0 到 99999998。规则和买入 UPI 的最小金额相同。不合规则提示「买入银行卡金额限制为0或大于等于100」。",interaction:"和最大金额一起点「确定」。重置变成 0。",enumText:"",note:"核定备注为空。"},{position:"银行列表",alsoOn:"",group:"限额弹框",code:"bankMaxAmount",name:"最大买入金额",meaning:"买入银行卡金额限制的最大买入金额。",valueFrom:"弹框回填 bankMaxAmount。",display:"至少比最小金额大 1，最大 99999999。",interaction:"和最小金额一起保存。",enumText:"",note:"核定备注为空。"},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportPhonepeWakeUp",name:"Phonepe唤醒",meaning:"与 Phonepe 唤醒有关的银行配置。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 6。",note:`1 只能在列表上控制开启或者关闭
2 关闭后会员在客户端收银台无法唤醒使用phonepey银行`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportsExternalAppeal",name:"外部买入申诉",meaning:"该银行在外部买入申诉场景中的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 7。",note:`1 只能在列表上控制开启或者关闭
2 关闭后商户会员在商户端无法选择该银行发起买入自动申诉。`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportsExternalSell",name:"外部卖出",meaning:"外部卖出场景的银行开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 8。",note:`1 只能在列表上控制开启或者关闭
2 关闭后商户会员在商户端无法选择该银行发起快捷提现KYC订单的提现。`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"supportLotteryTicket",name:"彩票工单",meaning:"彩票工单使用该银行的开关。",valueFrom:`列表按是否等于 1 显示开关。
新增、修改用同一字段。
修改弹框里这一项不能改。`,display:`列表开关打开为「是」，关上为「否」。
新增弹框是「开启」「关闭」，必填。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 9。",note:`1 只能在列表上控制开启或者关闭
2 关闭后商户端工作人员无法使用该银行连接工单OTP协议拉取流水。`},{position:"银行列表",alsoOn:"",group:"业务开关",code:"otpLimitEnabled",name:"OTP限制使用",meaning:"是否启用该银行的 OTP 使用限制。",valueFrom:"列表按是否等于 1 显示开关。新增、修改用同一字段。修改弹框里不能改。",display:`列表开关打开为「是」，关上为「否」。
新增单选是「是」「否」。
打开这个开关前，每小时次数和每天失败次数都要已经配好。`,interaction:`拨列表开关先确认，备注必填，最多 200 字，没填提示「请输入备注」，成功提示「成功」。
点开关旁的图标，打开「KYC银行开关日志」，并带上这一行的银行编码和这个开关。`,enumText:"1 是；0 否。开关日志里的类型值是 12。",note:"核定备注为空。限制怎么生效，页面没有写。"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"otpHourlySuccessLimit",name:"OTP-N次/小时",meaning:"小时维度的 OTP 次数配置。",valueFrom:"列表直接展示 otpHourlySuccessLimit。",display:"大于等于 1 的整数为绿色，旁边「修改」。没有值显示「-」，旁边「配置」。",interaction:"点「配置」或「修改」打开次数弹框，标题是「OTP-N次/小时」。次数必填，最小 1，只能整数。空着时「确定」是灰的。OTP 限制为「是」时，这一项和每天失败次数都要填，否则提示「请输入OTP-N次/小时」。重置时，有旧值就回到旧值，没有旧值就填 1。",enumText:"",note:"核定备注为空。0 不能保存。比较是否含本次数、按哪个时区计小时，页面没有写。"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"otpDailyFailLimit",name:"验证失败N次/天",meaning:"日维度的验证失败次数配置。",valueFrom:"列表直接展示 otpDailyFailLimit。",display:"大于等于 1 的整数为绿色，旁边「修改」。没有值显示「-」，旁边「配置」。",interaction:"弹框标题是「验证失败N次/天」。规则和每小时次数相同。没填且 OTP 限制为「是」时，提示「请输入验证失败N次/天」。",enumText:"",note:"核定备注为空。按自然日还是滚动 24 小时，页面没有写。"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"sourceType",name:"来源",meaning:"银行配置适用的客户端来源。",valueFrom:`只在新增、修改弹框里。
列表上的来源列当前不显示。`,display:"单选，必填。",interaction:"没选提示「请选择来源」。",enumText:"0 无限制；1 app；2 H5。",note:"是否会具体影响到钱包app和h5端待确认"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"needPinCode",name:"PIN码",meaning:"应用该银行场景是否需要 PIN 码。",valueFrom:`列表和弹框都用 needPinCode。
修改弹框里不能改。`,display:"等于 1 为绿色「需要」，否则红色「不需要」。",interaction:"新增时单选必填。没选提示「请选择是否需要PIN码」。",enumText:"1 需要；0 不需要。",note:"哪一步要输入 PIN，页面没有写。某些OTP协议的钱包银行需要这一步骤。"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"allowMultiLogin",name:"登录类型",meaning:"与该银行登录方式相关的分类。",valueFrom:`列表和弹框都用 allowMultiLogin。
修改弹框里可以改。`,display:"等于 1 为橙色「多点」，否则蓝色「单点」。",interaction:"新增、修改都是单选，必填。",enumText:"1 多点；0 单点。",note:"多点：即钱包银行软件允许统一账户多设备登录。单点：即钱包银行软件不允许统一账户多设备登录。（会挤掉线）"},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"updateBy",name:"操作人",meaning:"最近操作对应的后台账号。最后一次修改的人。",valueFrom:"列表直接展示 updateBy。",display:"过长省略，悬停看全文。空着就是空白。",interaction:"悬停看全文。",enumText:"",note:""},{position:"银行列表",alsoOn:"",group:"资格与额度",code:"updateTime；没有更新时间时用 createTime",name:"更新时间",meaning:"银行配置最近更新的时间。",valueFrom:`先显示 updateTime。
没有更新时间时显示 createTime。不再改格式。`,display:"按返回值原样显示。两个都没有时是空白。",interaction:"无点击去向。",enumText:"",note:"时区页面没有写。"},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"bankCode",name:"银行编码",meaning:"接入银行或钱包的系统编码。",valueFrom:"日志直接展示 bankCode。下拉选项是已有银行编码。",display:"过长省略，悬停看全文。",interaction:"查询提示「请选择银行编码」。从列表某个开关点进来时，会先带上那个编码。",enumText:"",note:"核定备注为空。"},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"controlSwitchType",name:"开关类型",meaning:"发生变化的银行业务开关。",valueFrom:"按 controlSwitchType 换成文案。对不上时显示原值或「-」。",display:"过长省略，悬停看全文。",interaction:"查询提示「请选择开关类型」，可清空。",enumText:"1 卖出状态；3 内部买入申诉；4 买入UPI；5 买入银行卡；6 Phonepe唤醒；7 外部买入申诉；8 外部卖出；9 彩票工单；10 假App交易；11 自动买入；12 OTP限制使用。",note:"没有 2。假App交易、自动买入在当前银行列表上没有开关，日志里仍可以选。"},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"newStatus",name:"状态",meaning:"该次操作记录的开关状态。",valueFrom:"看 newStatus。页面按变更后的状态展示。",display:"1 为绿色「开启」，0 为红色「关闭」，其他显示「-」。",interaction:"无点击去向。",enumText:"1 开启；0 关闭。",note:"核定备注为空。这是开启／关闭，不是列表开关上的是／否。"},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"remark",name:"备注",meaning:"这次开关变更的附加记录。",valueFrom:"日志直接展示 remark。列表上拨开关时写的备注会记在这里。",display:"过长省略，悬停看全文。空着就是空白。",interaction:"悬停看全文。日志页本身不能按备注查。",enumText:"",note:""},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"updateBy",name:"操作人",meaning:"执行操作的账号。",valueFrom:"日志直接展示 updateBy。",display:"过长省略，悬停看全文。空着就是空白。",interaction:"悬停看全文。",enumText:"",note:"系统执行时显示什么，页面没有写死。"},{position:"KYC银行开关日志",alsoOn:"",group:"开关变更记录",code:"createTime；查询 createTimeStart、createTimeEnd",name:"创建时间",meaning:"这次日志记录生成时间。",valueFrom:"列表直接展示 createTime，不再改格式。",display:"按返回值原样显示。在「KYC银行开关日志」页签里，查询标题是「创建时间」。从某一行开关点进来时，不显示这个时间查询。",interaction:"选定后点「搜索」。默认 20 条/页。",enumText:"",note:"第一次打开没有预填当天。"},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"bankName",name:"银行名称",meaning:"维护的银行名称。",valueFrom:"列表和新增、编辑都用 bankName。",display:"有值时按大写样式显示，悬停看全文。空值显示「-」。新增、编辑必填。",interaction:"查询提示「请输入银行名称」。没填提示「请输入银行名称」。",enumText:"",note:"和银行列表弹框里的银行名称是两处。"},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"ifsc",name:"IFSC",meaning:"维护记录的银行识别代码。",valueFrom:"列表和新增、编辑都用 ifsc。输入时自动转成大写。",display:"新增、编辑必填。须为 11 位，前 4 位字母，第 5 位是 0，后 6 位是字母或数字。",interaction:`查询提示「请输入IFSC」。
没填提示「请输入IFSC」。
格式不对提示「IFSC 须为 11 位字符，第 5 位为数字 0；输入将自动转为大写」。
已存在提示「该 IFSC 已存在，请勿重复添加」。`,enumText:"",note:""},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"createBy",name:"创建人",meaning:"首次创建记录的账号。",valueFrom:"列表直接展示 createBy。新增、编辑里没有这一项。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:"批量上传时记谁，页面没有写。"},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"createTime",name:"创建时间",meaning:"记录建立的时间。",valueFrom:"列表直接展示 createTime，不再改格式。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:""},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"updateBy",name:"更新人",meaning:"更新记录的账号。",valueFrom:"列表直接展示 updateBy。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:""},{position:"IFSC配置",alsoOn:"",group:"IFSC维护",code:"updateTime",name:"更新时间",meaning:"最后更新记录的时间。",valueFrom:"列表直接展示 updateTime，不再改格式。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:""}]},{title:"KYC短信发送成功日志",file:"【已核对】KYC短信发送成功日志-字段核定-v0.1.xlsx",notes:["页面位置和业务分组取自原表。原表最后一列黄底备注是空的，字段理解用的是能从页面对上的含义。原表其余列只作参考。","列表从左到右是手机号码、银行编码、统计次数、发送时间。进入页面时按统计次数从大到小，发送日期停在当天。点重置后日期清空。每页 20 条。","表底有「本页合计」「总计」，红色数字在统计次数下面，带千分位并保留两位小数。列表格子里的次数为 0 时显示「-」，合计为 0 时显示 0.00。","原表已另存为「KYC短信发送成功日志-字段核定-v0.1-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"银行与账户",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"列表直接显示返回的手机号，页面没有做脱敏。",display:"按原文显示。空值显示「-」。",interaction:"无点击。可按手机号码搜索。",enumText:"",note:"与会员详情收款信息「手机号码」同一口径。"},{position:"列表",alsoOn:"",group:"银行与账户",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"列表直接显示返回的编码。筛选项来自银行编码列表，页面没有写死编码。",display:"按原文显示。空值显示「-」。",interaction:"无点击。可按银行编码筛选，下拉可以搜索。",enumText:"",note:"与KYC银行列表「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"统计",code:"cnt",name:"统计次数",meaning:"这一行统计出来的短信发送成功次数。",valueFrom:"列表直接显示返回的次数。统计口径不在这一页重算。",display:"有次数时按数字原文显示，没有千分位。次数为 0 或空时显示「-」。表底「本页合计」「总计」落在这一列，红色，带千分位并保留两位小数；没有合计时显示 0.00。",interaction:"可点表头排序。进入页面时按次数从大到小。不能按次数筛选。",enumText:"",note:"表底两行的文字写在前两列的位置，红色数字在「统计次数」下面。"},{position:"列表",alsoOn:"",group:"时间",code:"sendTime",name:"发送时间",meaning:"这条成功统计对应的发送时间。",valueFrom:"列表直接显示返回的时间，页面不再改格式。",display:"按原文显示。空值显示「-」。",interaction:"可点表头排序。可按发送日期筛选。",enumText:"",note:"筛选是日期，不是时分秒。进入页面时日期停在当天。点重置后日期清空。"}]},{title:"KYC短信日志",file:"【已核对】KYC短信日志-字段核定-v0.1.xlsx",notes:["页面位置和业务分组取自原表。原表最后一列黄底备注是空的，字段理解用的是能从页面对上的含义。原表其余列只作参考。","列表从左到右是手机号码、会员ID、银行编码、UPI ID、状态、发送时间、备注。进入页面时发送时间停在当天，并按发送时间从新到旧。点重置后时间清空。每页 20 条。这一页没有表底合计。","手机号码和 UPI ID 可以复制。会员ID不能点进会员详情。状态只把数字 1 显示成绿色「成功」、数字 0 显示成红色「失败」。","原表已另存为「KYC短信日志-字段核定-v0.1-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"银行与账户",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"列表直接显示返回的手机号，页面没有做脱敏。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。可按手机号码搜索。不能点进其他页面。",enumText:"",note:"与会员详情收款信息「手机号码」同一口径。"},{position:"列表",alsoOn:"",group:"银行与账户",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行名称。",valueFrom:"列表直接显示返回的编码。筛选项来自银行编码列表，页面没有写死编码。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"无点击。可按银行编码筛选，下拉可以搜索。",enumText:"",note:"与KYC银行列表「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"银行与账户",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"列表直接显示返回的 UPI ID。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。可按 UPI ID 搜索。不能点进其他页面。",enumText:"",note:"与会员详情「UPI ID」同一口径。"},{position:"列表",alsoOn:"",group:"标识与订单",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员ID。",display:"按原文显示。空值显示「-」。",interaction:"无点击，也不能复制。可按会员ID搜索。",enumText:"",note:`这里的会员ID不能打开会员详情。
与会员列表「会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"状态与处理",code:"sendStatus",name:"状态",meaning:"这条短信是发送成功还是失败。",valueFrom:"按返回的状态值显示对应文案。",display:"数字 1 绿色「成功」，数字 0 红色「失败」。其他值显示「-」。",interaction:"无点击。可按状态筛选，选项是「成功」「失败」。",enumText:`1 成功
0 失败`,note:"列表只认数字 0 和 1。文字形式的 0、1 会显示成「-」。"},{position:"列表",alsoOn:"",group:"状态与处理",code:"remark",name:"备注",meaning:"这条短信日志上的说明。",valueFrom:"列表直接显示返回的说明。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"无点击。不能按备注搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"时间",code:"sendTime",name:"发送时间",meaning:"这条短信的发送时间。",valueFrom:"列表直接显示返回的时间，页面不再改格式。",display:"按原文显示。空值显示「-」。",interaction:"可点表头排序。可按发送时间筛选，筛选到秒。",enumText:"",note:"进入页面时，发送时间停在当天 00:00:00 到 23:59:59，并按发送时间从新到旧。点重置后时间清空。这一页没有表底合计。"}]},{title:"买入交易流水",file:"【已核对】买入交易流水-字段核定.xlsx",notes:[`相同字段的字段理解，已按已核对的卖出交易流水同步。
买入页自己的列名、空值、搜索和按钮仍按买入页保留。
TID、交易随机码的取值方式也按卖出流水同步。`,"这是买入侧流水。存在页面用简称：彩票工单、买入快捷提现、买入申诉、自动交易。彩票工单是同一张列表，交易类型分收入、支出，所以买入、卖出两份里都有彩票工单的字段。","买入快捷提现指快捷提现菜单下的「快捷提现-买入流水」。自动交易指「自动交易买入流水」。黄底备注是空的，字段理解按页面能对上的含义写。页面位置、业务分组取自原表，同一字段跨页时用分号连起来。",`同步前的表已另存为同目录「【待ai和卖出流水同步即可】买入交易流水-字段核定-原表.xlsx」。
卖出侧见「【已核对】卖出交易流水-字段核定.xlsx」。
本次是特殊合并，之后没有特别说明，仍按一页一份处理。`],fields:[{position:"列表",alsoOn:"彩票工单",group:"调用方与拉取",code:"channelCode",name:"调用方编码",meaning:"发起这次彩票工单拉取的调用方编码。",valueFrom:"直接显示返回的编码。一格可以有多个，用逗号分开。",display:"按编码逐个显示。有值时可复制。空值显示「-」。",interaction:"可按调用方编码搜索。复制后提示 copy success。",enumText:"",note:"与卖出交易流水「调用方编码」同一口径。"},{position:"列表；快捷提现-买入流水；自动交易买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉、自动交易",group:"银行与账户；流水及订单标识；标识与订单",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"直接显示返回的手机号，页面没有脱敏。",display:"彩票工单按原文显示，空值是空的，列名是「手机号」。买入快捷提现空值显示「-」，列名是「买入方手机号」。买入申诉按原文显示，空值是空的，列名也是「买入方手机号」。自动交易有值时悬停可看全文，空值显示「-」，列名是「手机号码」。",interaction:"自动交易可以复制，提示 copy success。其余页不能复制。彩票工单、买入快捷提现、买入申诉、自动交易都可以按手机号搜索。",enumText:"",note:`与会员详情收款信息「手机号码」同一口径。
与卖出交易流水「手机号码」同一口径。`},{position:"列表；快捷提现-买入流水；自动交易买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉、自动交易",group:"银行与账户；交易与账户",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行名称。",valueFrom:"直接显示返回的编码。有筛选的页面，选项来自银行编码列表。",display:"彩票工单有值时悬停，空值显示「-」。买入快捷提现、买入申诉按原文显示，空值是空的。自动交易空值显示「-」。",interaction:"彩票工单可以复制。彩票工单、买入快捷提现、自动交易可按银行编码筛选。买入申诉不能按银行编码筛选。",enumText:"",note:`与KYC银行列表「银行编码」同一口径。
与卖出交易流水「银行编码」同一口径。`},{position:"列表；快捷提现-买入流水；自动交易买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉、自动交易",group:"银行与账户；交易与账户",code:"payer；自动交易为 payerVpa",name:"付款账号",meaning:"这条流水上的付款UPI ID账号。",valueFrom:"直接显示返回的账号。",display:"有值时悬停可看全文。空值显示「-」。彩票工单列名是「付款账号」。买入快捷提现、买入申诉、自动交易列名是「买方付款账号」。",interaction:"彩票工单、买入快捷提现、买入申诉可按付款账号搜索。自动交易的买方付款账号不能单独再点。",enumText:"",note:`自动交易这一列和彩票工单、买入流水不是同一个字段名，列上的意思都是买方付款账号。
与卖出交易流水「付款账号」同一口径。`},{position:"列表；快捷提现-买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉",group:"银行与账户；交易与账户",code:"recipient",name:"收款账号",meaning:"这条流水上的UPI ID收款账号。",valueFrom:"直接显示返回的账号。",display:"有值时悬停可看全文。空值显示「-」。彩票工单列名是「收款账号」。买入快捷提现、买入申诉列名是「卖方收款账号」。",interaction:"彩票工单、买入快捷提现、买入申诉可按收款账号搜索。",enumText:"",note:`自动交易不单列收款账号，收款账号写在「收款信息」里。
与卖出交易流水「收款账号」同一口径。`},{position:"自动交易买入流水",alsoOn:"自动交易",group:"银行与账户",code:"payeeVpa",name:"收款信息",meaning:"自动交易流水上的收款信息。",valueFrom:"一格里同时显示 UPI、持卡人、卡号、IFSC。",display:"四行：UPI ID、持卡人、卡号、IFSC。没有的那一行显示「-」。",interaction:"UPI 可以复制，提示 copy success。可按收款信息里的 UPI、卡号、IFSC 搜索。",enumText:"",note:"与卖出交易流水「收款信息」同一口径。"},{position:"列表；快捷提现-买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉",group:"银行与账户；交易与账户",code:"ifscCode",name:"IFSC",meaning:`这条流水上的 IFSC。
属于收款方式是银行卡的流水。`,valueFrom:"直接显示返回的 IFSC。",display:"彩票工单列名是「IFSC CODE」，有值时悬停，可复制，空值显示「-」。买入快捷提现列名是「收款IFSC」，空值显示「-」。买入申诉列名是「IFSC」，空值显示「-」。",interaction:"彩票工单可复制，也可按 IFSC 搜索。",enumText:"",note:`自动交易的 IFSC 写在「收款信息」里，不单列。
与卖出交易流水「IFSC」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"银行与账户；交易与账户",code:"bankCardNumber",name:"收款卡号",meaning:"这条流水上的收款卡号。",valueFrom:"直接显示返回的卡号。",display:"买入快捷提现空值显示「-」。买入申诉有值时悬停，空值显示「-」，列名是「银行卡号」。",interaction:"无点击。",enumText:"",note:"彩票工单不单列卡号。"},{position:"列表；快捷提现-买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉",group:"银行与账户；交易与账户",code:"cardOwnerName",name:"收款人",meaning:"这条流水上的收款人名称。",valueFrom:"直接显示返回的姓名。",display:"有值时悬停可看全文。空值显示「-」。彩票工单列名是「收款人名称」。买入快捷提现列名是「收款人」。买入申诉列名是「持卡人姓名」。",interaction:"彩票工单可按收款人名称搜索。",enumText:"",note:"与卖出交易流水「收款人」同一口径。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉、自动交易",group:"标识与订单；流水及订单标识",code:"memberId；自动交易另外有 toMemberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"买入快捷提现、买入申诉显示一个会员ID。自动交易同一格写两行：买入会员、卖出会员。",display:"有值时显示会员ID。空值显示「-」。买入快捷提现、买入申诉列名是「买入会员ID」。自动交易列名是「会员ID」。",interaction:"点击会员ID打开会员详情。可以复制，提示 copy success。",enumText:"",note:`自动交易里，买入用 memberId，卖出用 toMemberId。
与会员列表「会员ID」同一口径。
与卖出交易流水「会员ID」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"标识与订单；流水及订单标识",code:"appealId",name:"申诉ID",meaning:"这条流水关联的申诉订单编号。",valueFrom:"直接显示返回的编号。",display:"有值时显示编号。空值显示「-」。",interaction:"点击打开申诉列表，并带上这个申诉ID。可以复制，提示 copy success。可按申诉ID搜索。",enumText:"",note:"与卖出交易流水「申诉ID」同一口径。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现",group:"标识与订单",code:"recipientType",name:"订单类型",meaning:"这条快捷提现买入流水是银行卡还是 UPI。",valueFrom:"按返回值显示对应文案。",display:"对得上就显示文案。对不上或空显示「-」。",interaction:"可按订单类型筛选。",enumText:`1 快捷提现-银行卡
3 快捷提现-UPI`,note:"买入申诉和自动交易没有这一列。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"标识与订单；流水及订单标识",code:"buyerOrderId",name:"买入订单号",meaning:"这条流水关联的买入订单号。",valueFrom:"直接显示返回的订单号。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"无点击，不能复制。",enumText:"",note:"补单弹框里另有一个买入订单号，可以改。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"标识与订单；流水及订单标识",code:"sellerOrderId",name:"卖出订单号",meaning:"这条流水关联的卖出订单号。",valueFrom:"直接显示返回的订单号。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"无点击，不能复制。",enumText:"",note:`这是买入流水上的对方单号。卖出流水那一页的卖出订单号写在卖出文档里。
与卖出交易流水「卖出订单号」同一口径。`},{position:"自动交易买入流水",alsoOn:"自动交易",group:"标识与订单",code:"chOrderNo；同格还有 buyOrderNo、sellOrderNo",name:"订单号",meaning:"自动交易这一格里的订单号。",valueFrom:"同一格三行：撮合、买入、卖出。",display:"每行是「撮合：」「买入：」「卖出：」加对应单号。没有的显示「-」。",interaction:"有单号的可以复制，提示 copy success。可按订单号搜索。",enumText:"",note:`列名是「订单号」，不是单独的买入订单号或卖出订单号。
与卖出交易流水「订单号」同一口径。`},{position:"自动交易买入流水",alsoOn:"自动交易",group:"交易流水",code:"tid",name:"TID",meaning:`自动交易流水上的 TID。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示返回的 TID。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:"有值时显示。以 DEFAULT 开头的，样式不同，不能复制。空值显示「-」。",interaction:"不是默认 TID 时可以复制，提示 copy success。",enumText:"",note:`买入快捷提现、买入申诉的交易随机码用的是另一个字段。
与卖出交易流水「TID」同一口径。`},{position:"自动交易买入流水",alsoOn:"自动交易",group:"交易流水",code:"transactionId",name:"交易ID",meaning:"自动交易流水上来源侧的交易标识。",valueFrom:"直接显示返回的交易ID。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"可以复制，提示 copy success。可按交易ID搜索。",enumText:"",note:"与卖出交易流水「交易ID」同一口径。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"交易流水",code:"tId",name:"交易随机码",meaning:`这条流水上的交易随机码。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示返回的随机码。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:"有值时显示。以 DEFAULT 开头的，样式不同，不能复制。空值显示「-」。",interaction:"不是默认值时可以复制，提示 copy success。",enumText:"",note:`列表上这一列用的是 tId。另一个 randomCode 不在当前列表里。
与卖出交易流水「交易随机码」同一口径。`},{position:"列表；快捷提现-买入流水；自动交易买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉、自动交易",group:"交易流水；交易与账户",code:"amount",name:"收款金额",meaning:"这条流水上的金额。",valueFrom:"买入快捷提现、买入申诉、自动交易按金额格式显示。彩票工单按返回原文显示。",display:"买入快捷提现、买入申诉、自动交易：千分位，保留两位小数，不带币种符号。空或 0 显示 0.00。彩票工单列名是「流水金额」，按原文显示，空值是空的。自动交易表底有红色「本页合计」「总计」，用千分位，不强制两位小数。",interaction:"无点击。",enumText:"",note:`买入快捷提现、买入申诉的表底合计不在页面上。
与卖出交易流水「收款金额」同一口径。`},{position:"列表；快捷提现-买入流水；自动交易买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉、自动交易",group:"交易流水；交易与账户",code:"utr",name:"UTR",meaning:"这条流水上的 UTR。",valueFrom:"直接显示返回的 UTR。",display:"有值时悬停可看全文，下面另有一行灰色附注。空值显示「-」。自动交易里，以 UTR 开头的号码用灰色显示。",interaction:"可以复制，提示 copy success。彩票工单、买入快捷提现、买入申诉、自动交易都可按 UTR 搜索。",enumText:"",note:"与卖出交易流水「UTR」同一口径。"},{position:"列表",alsoOn:"彩票工单",group:"交易流水",code:"mode",name:"交易类型",meaning:"这条彩票工单流水是收入还是支出。",valueFrom:"按返回值显示对应文案。",display:"1 显示「收入」，2 显示「支出」。空或其他值显示「-」。",interaction:"可按交易类型筛选。",enumText:`1 收入
2 支出`,note:`彩票工单同一张列表里同时有收入和支出。
与卖出交易流水「交易类型」同一口径。`},{position:"列表；自动交易买入流水",alsoOn:"彩票工单、自动交易",group:"状态与处理",code:"originalStatus；自动交易一格含 sourceTransactionStatus、backendErrorCode、responseCode",name:"银行原始状态",meaning:"来源银行的原始状态。",valueFrom:"彩票工单直接显示返回的状态。自动交易一格三行。",display:"彩票工单按原文显示，空值是空的。自动交易三行分别是「流水状态」「错误码」「KYC响应码」，没有的显示「-」。",interaction:"自动交易悬停可看这三行全文。彩票工单无点击。",enumText:"",note:`买入快捷提现、买入申诉没有这一列。自动交易卖出页签不显示这一列。
与卖出交易流水「银行原始状态」同一口径。`},{position:"自动交易买入流水",alsoOn:"自动交易",group:"状态与处理",code:"successFlag",name:"成功标识",meaning:"这条自动交易买入流水是否成功。",valueFrom:"按返回值显示。",display:"1 绿色「成功」。其他值红色「失败」，包括空值。",interaction:"可按成功标识筛选。",enumText:`1 成功
其他 失败`,note:"只在自动交易买入流水。"},{position:"快捷提现-买入流水；自动交易买入流水",alsoOn:"买入快捷提现、买入申诉、自动交易",group:"匹配及异常；状态与处理",code:"isMatch；自动交易为 matchFlag",name:"匹配状态",meaning:"这条流水和订单的匹配结果。",valueFrom:"按返回值显示对应文案。",display:"1、2 绿色圆点，0、3 红色圆点。对不上或空显示「-」。自动交易列名是「匹配标识」。",interaction:"可按匹配状态筛选。",enumText:`0 未匹配
1 已匹配
2 手动匹配
3 金额异常`,note:`未匹配时，买入快捷提现和买入申诉才出现「补单」。
与卖出交易流水「匹配状态」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"状态与处理；匹配及异常",code:"misTypedUtr",name:"疑似UTR填错",meaning:"这条流水是否疑似填错 UTR。",valueFrom:"按返回值显示是或否。",display:"1 红色「是」，0 绿色「否」。其他值显示「-」。",interaction:"无点击。",enumText:"",note:`自动交易没有这一列。
具体触发标记逻辑见业务文档。
与卖出交易流水「疑似UTR填错」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"状态与处理；匹配及异常",code:"misTypedUtrOrder",name:"错填UTR订单号",meaning:"疑似填错 UTR 时带出的订单号。",valueFrom:"按返回的订单号列表显示，可以有多个。",display:"有订单号时用红色标签逐个显示。没有显示「-」。",interaction:"每个订单号可以复制，提示 copy success。悬停看全部。",enumText:"",note:"与卖出交易流水「错填UTR订单号」同一口径。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"状态与处理；匹配及异常",code:"misTypedUtrCompleted",name:"UTR填错处理",meaning:"这条疑似填错是否已经处理。",valueFrom:"按返回值显示是或否。",display:"1 绿色「是」。不是 1 时都显示红色「否」，包括空值。",interaction:"无点击。",enumText:`1 是
其他 否`,note:`具体触发标记逻辑见业务文档。
与卖出交易流水「UTR填错处理」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"状态与处理；匹配及异常",code:"replenishmentFlag",name:"补单标识",meaning:"这条流水的补单业务场景/方式。",valueFrom:"按返回值显示。",display:"1 绿色「已补单」。其他值显示「-」。",interaction:"可按补单标识筛选，选项只有「已补单」。",enumText:`1 已补单
其他 -`,note:"与卖出交易流水「补单标识」同一口径。"},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"状态与处理；匹配及异常",code:"operate",name:"操作",meaning:"未匹配流水上的补单入口。",valueFrom:"匹配状态为未匹配时显示按钮。",display:"红色「补单」。已匹配、手动匹配、金额异常，以及空状态，这一格是空的。",interaction:"点击打开补单弹框。",enumText:"",note:`自动交易买入流水没有补单按钮。
与卖出交易流水「操作」同一口径。`},{position:"列表；快捷提现-买入流水",alsoOn:"彩票工单、买入快捷提现、买入申诉",group:"时间",code:"transactionTime；买入快捷提现、买入申诉为 bankTransactionTime",name:"交易时间",meaning:"银行侧这笔流水的交易时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。彩票工单空值是空的。买入快捷提现、买入申诉空值是空的。",interaction:"可按交易时间筛选。彩票工单、买入快捷提现、买入申诉进入页面时停在当天，点重置后清空。",enumText:"",note:`自动交易的时间列不是这一列，见「时间」。
与卖出交易流水「交易时间」同一口径。`},{position:"快捷提现-买入流水",alsoOn:"买入快捷提现、买入申诉",group:"时间",code:"createTime",name:"拉取时间",meaning:"系统记下这条流水的拉取时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。空值是空的。",interaction:"无点击。不能单独按拉取时间筛选。",enumText:"",note:"与卖出交易流水「拉取时间」同一口径。"},{position:"自动交易买入流水",alsoOn:"自动交易",group:"时间",code:"pullTime；同格还有 transactionCreateTime、transactionUpdateTime",name:"时间",meaning:"自动交易这一格里的三个时间。",valueFrom:"一格三行。",display:"「拉取：」「产生：」「更新：」加对应时间。没有的显示「-」。列名是「时间」。",interaction:"筛选标题是「拉取时间」，进入页面时停在当天。",enumText:"",note:"和买入快捷提现、买入申诉的「拉取时间」不是同一列。"},{position:"补单弹框",alsoOn:"买入快捷提现、买入申诉",group:"补单表单",code:"amount",name:"上分金额",meaning:"补单时带出的上分金额。",valueFrom:"打开弹框时带入这条流水的金额，只展示。",display:"按带入的金额原文显示，不能改。",interaction:"无点击。标题是「补单」。",enumText:"",note:"弹框下方提示：提交后系统会自动给对应的卖家下分以及商户上分，请谨慎操作！"},{position:"补单弹框",alsoOn:"买入快捷提现、买入申诉",group:"补单表单",code:"orderNo",name:"买入订单号",meaning:"这次补单要记到的买入订单号。",valueFrom:"打开时带入这条流水的买入订单号，可以改。",display:"输入框。没填提示「请输入买入订单号」。",interaction:"提交成功提示「成功」。收款地址和流水不一致时提示「该订单收款地址与流水不一致，无法补单」。",enumText:"",note:"列表上的买入订单号不能改。这里这个可以改。"},{position:"补单弹框",alsoOn:"买入快捷提现、买入申诉",group:"补单表单",code:"delayFinish；选是之后再选 delayType",name:"是否延迟补单上分",meaning:"这次补单要不要延迟上分。",valueFrom:"打开时默认「否」。选「是」后才出现延迟时间。",display:"是 / 否。选「是」却没选延迟时间，提示「请选择延迟时间」。",interaction:"单选。",enumText:`1 是
0 否
1 延迟到当日24:00点上分
2 延迟6小时
3 延迟12小时
4 延迟24小时`,note:"延迟时间的四个选项，只在选「是」后出现。"},{position:"补单弹框",alsoOn:"买入快捷提现、买入申诉",group:"补单表单",code:"disableBuy；选是之后再选 disableLimitType",name:"是否暂时禁用买入功能",meaning:"补单时要不要暂时禁止这个会员买入。",valueFrom:"打开时默认「否」。选「是」后才出现禁用时间。",display:"是 / 否。选「是」却没选禁用时间，提示「请选择禁用时间」。",interaction:"单选。",enumText:`1 是
0 否
1 当天24:00后解禁
2 6小时后解禁
3 12小时后解禁
4 24小时后解禁`,note:"禁用时间的四个选项，只在选「是」后出现。"}]},{title:"会员KYC信息",file:"【已核对】会员KYC信息-字段核定-v0.2.xlsx",notes:["这一页从会员 KYC 信息列表点「查看」进入 KYC连接日志，连接日志里变更状态为「连接」时点「行为」进入 KYC拉取行为日志。页面位置和业务分组取自原表。","原表最后一列黄底备注是空的，所以字段理解用的是能从页面对上的含义。原表其余列只作参考。","列表进入时默认筛连接状态「已连接」、是否删除「否」。点重置后这两项清空。列表每页 20 条。","银行交互的状态码、响应体、操作描述、状态，都挂在表头「银行交互详情」下面。连接日志在整组没有记录时，状态显示「-」；拉取行为日志在整组没有记录时，状态显示红色「失败」。","原表已另存为「会员KYC信息-字段核定-v0.2-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"会员与收款",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员ID。",display:"按原文显示。有值时旁边有复制图标。",interaction:"点击会员ID，全屏打开会员详情，默认停在「会员信息」，还可切到「账变记录」「收款信息」。点击复制图标后提示 copy success。",enumText:"",note:`可按会员ID搜索。会员ID为空时不显示复制图标。
与会员列表「会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"会员与收款",code:"account",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"列表直接显示返回的手机号，页面没有做脱敏。",display:"按原文显示。有值时悬停可看全文。空值这一格是空的，不显示横线。",interaction:"无点击。点这一行的「查看」时，连接日志按这个手机号筛选。",enumText:"",note:`列名是「手机号码」。可按手机号码搜索。
与会员详情收款信息「手机号码」同一口径。`},{position:"列表",alsoOn:"",group:"会员与收款",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"列表直接显示返回的 UPI ID。",display:"按原文显示。有值时悬停可看全文。空值这一格是空的。",interaction:"无点击。",enumText:"",note:`可按 UPI ID 搜索。页面上这一列不展示历史变更。
与会员详情「UPI ID」同一口径。`},{position:"列表",alsoOn:"",group:"KYC关联",code:"id",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"列表直接显示返回的编号。",display:"按原文显示。空值这一格是空的。",interaction:"无点击。",enumText:"",note:`页面上这一列排在最左边。可按 KYC ID 搜索。
与会员收款列表「KYC ID」同一口径。`},{position:"列表",alsoOn:"",group:"KYC关联",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:`列表直接显示返回的编码。
筛选项来自银行编码列表，页面没有写死编码表。
kyc银行页面创建时输入的银行名称`,display:"按原文显示。有值时悬停可看全文。空值这一格是空的。",interaction:"无点击。点这一行的「查看」时，连接日志按这个银行编码筛选。",enumText:"",note:`可按银行编码筛选。
与KYC银行列表「银行编码」同一口径。`},{position:"列表",alsoOn:"",group:"KYC关联",code:"iconUrl",name:"银行图标",meaning:"银行图标资源。",valueFrom:`列表直接显示返回的图片。
kyc银行页面创建时上传的图标。`,display:"图片宽 70。没有图片时页面不显示横线。",interaction:"点击图片可放大预览。",enumText:"",note:"与KYC银行列表「银行图标」同一口径。"},{position:"列表",alsoOn:"",group:"状态与时效",code:"linkStatus",name:"连接状态",meaning:"当前是已连接还是未连接。",valueFrom:"按返回的状态值显示对应文案。",display:"1 绿色圆点「已连接」，0 红色圆点「未连接」。其他值显示「-」。",interaction:"无点击。可按连接状态筛选。",enumText:`0 未连接
1 已连接`,note:`进入页面时，连接状态默认筛「已连接」。
点重置后这项清空。`},{position:"列表",alsoOn:"",group:"状态与时效",code:"sellStatus",name:"卖出状态",meaning:"这条 KYC 的卖出是开启还是关闭。",valueFrom:"按返回的状态值显示对应文案。页面不另行计算。",display:"1 绿色「开启」，0 红色「关闭」。没有对应值时这一格是空的。",interaction:"无点击。可按卖出状态筛选。",enumText:`0 关闭
1 开启`,note:"这里只展示状态，不能在列表上直接拨开关。"},{position:"列表",alsoOn:"",group:"状态与时效",code:"deleted",name:"是否删除",meaning:`这条 KYC 记录是否标记为已删除。
删除入口在会员管理-会员收款信息或者会员详情-账号信息。`,valueFrom:"按返回值显示。只有值等于 1 时显示「是」，其余都显示「否」。",display:"1 绿色「是」，其余红色「否」，包括空值。",interaction:"无点击。可按是否删除筛选。",enumText:`1 是
0 否`,note:`进入页面时，是否删除默认筛「否」。
点重置后这项清空。`},{position:"列表",alsoOn:"",group:"状态与时效",code:"createTime",name:"创建时间",meaning:"这条 KYC 记录的创建时间。",valueFrom:"列表直接显示返回的时间。",display:"按返回时间原文显示。空值这一格是空的，不显示横线。",interaction:"无点击。",enumText:"",note:"这一列没有单独的时间筛选。"},{position:"列表",alsoOn:"",group:"状态与时效",code:"lastLinkTime",name:"最新链接时间",meaning:"页面列名是「最新链接时间」，表示最近一次链接时间。",valueFrom:"列表直接显示返回的时间。",display:"按返回时间原文显示。空值显示「-」。",interaction:"无点击。",enumText:"",note:"列名用的是「链接」，和「连接状态」的用字不同。"},{position:"列表",alsoOn:"",group:"状态与时效",code:"lastCheckLinkTime",name:"最后断连时间",meaning:"页面列名是「最后断连时间」。",valueFrom:"列表直接显示返回的时间。",display:"按返回时间原文显示。空值显示「-」。",interaction:"无点击。",enumText:"",note:"已连接的记录上，这一格仍可能有历史时间。页面不根据连接状态把这一格清空。"},{position:"KYC连接日志",alsoOn:"",group:"连接变更",code:"kycLinkStatusChangeType",name:"变更状态",meaning:`变更状态为断开、连接。
体现对应变更原因发生后，KYC 的连接状态。`,valueFrom:"按返回的状态值显示对应文案。",display:"1 绿色圆点「连接」，2 红色圆点「断开」。对不上文案时显示「-」。",interaction:"无点击。可按变更状态筛选。",enumText:`1 连接
2 断开`,note:`只有「连接」这一行，操作列才会出现「行为」。
与会员收款列表「变更状态」同一口径。`},{position:"KYC连接日志",alsoOn:"",group:"连接变更",code:"kycLinkStatusChangeSource",name:"买卖行为",meaning:"每个变更原因都会对应买方行为、卖方行为，或者非买卖方主动行为（显示为空）。",valueFrom:"按返回值显示对应文案。",display:"按原文显示对应文案。空值或对不上时显示「-」。",interaction:"无点击。可按买卖行为筛选。",enumText:`1 买方
2 卖方`,note:`本页文案是「买方」「卖方」。
与会员收款列表「买卖行为」同一口径。`},{position:"KYC连接日志",alsoOn:"",group:"连接变更",code:"kycLinkStatusChangeReason",name:"变更原因",meaning:"触发这次连接变更的原因。",valueFrom:"按返回的原因值显示对应文案。页面不另行拼原因。",display:"按对应文案显示。有值时悬停可看全文。空值或对不上时，对不上的显示数字本身，空的显示「-」。",interaction:"无点击。可按变更原因筛选。",enumText:`1 买入申诉
2 更换KYC（快提订单）
3 卖出申诉
4 继续撮合
5 发起卖出
6 Link KYC
7 买入确认到账
8 买入快提订单
9 添加KYC
10 买入失败申诉（快提订单）
11 同手机买卖互顶
12 KYC断连（流水异常）
13 KYC断连（流水空数据）
14 KYC断连（30分钟无操作）
15 KYC断连（人工禁用UPI）
20 自动续Token
21 KYC断连（系统风控）
22 KYC断连（Token失效）
23 KYC断连（Token刷新失败）
24 KYC断连（买方kyc断连）
26 买入失败申诉（ARUPI）
27 外部卖出订单，拉取卖方KYC流水
28 内部-卖方解禁UPI，连接KYC
30 会员自助解冻`,note:`原因列表没有 16、17、18、19、25、29。
与会员详情「变更原因」同一口径。`},{position:"KYC连接日志",alsoOn:"",group:"连接变更",code:"operationTime",name:"操作时间",meaning:"这条连接变更的记录时间。",valueFrom:"列表直接显示返回的时间。",display:"按返回时间原文显示。空值显示「-」。",interaction:"无点击。可按操作时间筛选。",enumText:"",note:`进入连接日志时，操作时间筛选是空的，不默认当天。
与会员详情「操作时间」同一口径。`},{position:"KYC连接日志",alsoOn:"",group:"连接变更",code:"action",name:"操作",meaning:"从这条连接记录继续看拉取行为。",valueFrom:"这一列是行上的按钮。变更状态为「连接」时显示按钮，其余显示「-」。",display:"按钮文案是「行为」。断开的行显示「-」。",interaction:"点击「行为」后，全屏打开「KYC拉取行为日志」。",enumText:"",note:"打开时带的是这条连接记录的关联号。拉取日志列表上不单列这个号。"},{position:"KYC连接日志",alsoOn:"",group:"银行交互",code:"httpCode",name:"状态码",meaning:"这次银行交互返回的状态码。",valueFrom:"取这条日志里每一条银行交互记录的状态码。一条日志可以有多条，分行显示。",display:"有状态码就按原文显示。没有银行交互记录，或这一条没有状态码，显示「-」。",interaction:"无点击。",enumText:"",note:"这四列挂在表头「银行交互详情」下面。页面不写死 200、500。"},{position:"KYC连接日志",alsoOn:"",group:"银行交互",code:"responseBody",name:"响应体",meaning:"这次银行交互返回的内容。",valueFrom:"取每一条银行交互记录上的响应内容，按原文显示。",display:"有内容时悬停可看全文。没有记录或这一条没有内容，显示「-」。",interaction:"无点击。",enumText:"",note:"挂在「银行交互详情」下面。页面没有另做脱敏。"},{position:"KYC连接日志",alsoOn:"",group:"银行交互",code:"remark",name:"操作描述",meaning:"该次银行交互的处理说明。",valueFrom:"取每一条银行交互记录上的说明，按原文显示。",display:"有内容时悬停可看全文。没有记录或这一条没有说明，显示「-」。",interaction:"无点击。",enumText:"",note:`挂在「银行交互详情」下面。说明文字由记录带出，页面没有写死「连接成功」或「银行接口超时」。
与会员详情「操作描述」同一口径。`},{position:"KYC连接日志",alsoOn:"",group:"银行交互",code:"success",name:"状态",meaning:"取值：成功、失败。",valueFrom:"有银行交互记录时，按每一条的结果分别显示。",display:"结果为 1 时绿色「成功」，其他红色「失败」。整组没有银行交互记录时显示「-」。",interaction:"无点击。",enumText:`1 成功
其他 失败`,note:`挂在「银行交互详情」下面。和上面的「变更状态」不是同一列。
与会员详情银行交互「状态」同一口径。`},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"列表直接显示返回的编号。",display:"按原文显示。空值显示「-」。",interaction:"无点击。",enumText:"",note:"与会员收款列表「KYC ID」同一口径。"},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"列表直接显示返回的编码。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"无点击。",enumText:"",note:"与KYC银行列表「银行编码」同一口径。"},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"phoneNumber",name:"手机号",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"列表直接显示返回的手机号，页面没有做脱敏。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"无点击。",enumText:"",note:`这一列的列名是「手机号」。主列表上对应列的列名是「手机号码」。
与会员详情收款信息「手机号码」同一口径。
本页列名是「手机号」。`},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员ID。",display:"按原文显示。空值显示「-」。",interaction:"无点击，也不能从这里复制。",enumText:"",note:`主列表上的会员ID可以点进会员详情。这一列不能点。
与会员列表「会员ID」同一口径。`},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"changeType",name:"拉取来源",meaning:"发起这次流水拉取的场景。",valueFrom:"按返回值显示对应文案。",display:"按对应文案显示。空值显示「-」。对不上的值显示数字本身。",interaction:"无点击。这一页没有筛选。",enumText:`16 内部订单，卖方流水
17 内部订单，买方流水
18 快捷订单，买方流水`,note:""},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"operationTime",name:"操作时间",meaning:"这次拉取记录的操作时间。",valueFrom:"列表直接显示返回的时间。",display:"按返回时间原文显示。空值显示「-」。",interaction:"无点击。这一页没有时间筛选。",enumText:"",note:""},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"httpCode",name:"状态码",meaning:"这次拉取时银行交互返回的状态码。",valueFrom:"取每一条银行交互记录的状态码。一条记录可以有多条，分行显示。",display:"有状态码就按原文显示。没有银行交互记录，或这一条没有状态码，显示「-」。",interaction:"无点击。",enumText:"",note:"挂在表头「银行交互详情」下面。页面不写死 200、500。"},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"responseBody",name:"响应体",meaning:"这次拉取时银行交互返回的内容。",valueFrom:"取每一条银行交互记录上的响应内容，按原文显示。",display:"有内容时悬停可看全文。没有记录或这一条没有内容，显示「-」。",interaction:"无点击。",enumText:"",note:"挂在「银行交互详情」下面。页面没有另做脱敏。"},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"remark",name:"操作描述",meaning:"该次银行交互的处理说明。",valueFrom:"取每一条银行交互记录上的说明，按原文显示。",display:"有内容时悬停可看全文。没有记录或这一条没有说明，显示「-」。",interaction:"无点击。",enumText:"",note:`挂在「银行交互详情」下面。说明文字由记录带出。
与会员详情「操作描述」同一口径。`},{position:"KYC拉取行为日志",alsoOn:"",group:"流水拉取行为",code:"success",name:"状态",meaning:"取值：成功、失败。",valueFrom:"有银行交互记录时，按每一条的结果分别显示。整组没有记录时，这一格仍显示失败。",display:"结果为 1 时绿色「成功」，其他红色「失败」。整组没有银行交互记录时，显示红色「失败」。",interaction:"无点击。",enumText:`1 成功
其他 失败`,note:`连接日志里，整组没有银行交互记录时显示的是「-」。拉取行为日志这里显示的是红色「失败」。
与会员详情银行交互「状态」同一口径。`}]},{title:"卖出交易流水",file:"【已核对】卖出交易流水-字段核定.xlsx",notes:["这是卖出侧流水。存在页面用简称：彩票工单、卖出、自动交易。彩票工单是同一张列表，交易类型分收入、支出，所以买入、卖出两份里都有彩票工单的字段。","卖出指「卖出交易流水」这一页签。同菜单下的 UTR 重复流水、TID 重复流水等不在这 5 份表里，这次没有写入。自动交易指「自动交易卖出流水」。自动交易卖出页签没有银行原始状态、成功标识，也没有补单按钮。","卖出补单弹框的订单号标签是「卖出订单号」，没填时提示是「请输入买入订单号」。原表未改。本次是特殊合并，之后没有特别说明，仍按一页一份处理。"],fields:[{position:"列表",alsoOn:"彩票工单",group:"调用方与拉取",code:"channelCode",name:"调用方编码",meaning:"发起这次彩票工单拉取的调用方编码。",valueFrom:"直接显示返回的编码。一格可以有多个，用逗号分开。",display:"按编码逐个显示。有值时可复制。空值显示「-」。",interaction:"可按调用方编码搜索。复制后提示 copy success。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单、自动交易",group:"银行与账户；交易与账户",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"直接显示返回的手机号，页面没有脱敏。",display:"彩票工单按原文显示，空值是空的，列名是「手机号」。自动交易有值时悬停可看全文，空值显示「-」，列名是「手机号码」。",interaction:"自动交易可以复制，提示 copy success。彩票工单、自动交易可按手机号搜索。",enumText:"",note:`卖出交易流水这一页没有手机号码列。
与会员详情收款信息「手机号码」同一口径。`},{position:"列表",alsoOn:"彩票工单、卖出、自动交易",group:"银行与账户；交易与账户",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行名称。",valueFrom:"直接显示返回的编码。有筛选的页面，选项来自银行编码列表。",display:"彩票工单有值时悬停，空值显示「-」。卖出、自动交易空值显示「-」。",interaction:"彩票工单可以复制。可按银行编码筛选。",enumText:"",note:"与KYC银行列表「银行编码」同一口径。"},{position:"列表",alsoOn:"彩票工单、卖出、自动交易",group:"银行与账户；交易与账户",code:"payer；自动交易为 payerVpa",name:"付款账号",meaning:"这条流水上的付款UPI ID账号。",valueFrom:"直接显示返回的账号。",display:"有值时悬停可看全文。空值显示「-」。彩票工单列名是「付款账号」。卖出、自动交易列名是「买方付款账号」。",interaction:"彩票工单、卖出可按付款账号搜索。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单、卖出",group:"银行与账户；交易与账户",code:"recipient",name:"收款账号",meaning:"这条流水上的UPI ID收款账号。",valueFrom:"直接显示返回的账号。",display:"有值时悬停可看全文。空值显示「-」。彩票工单列名是「收款账号」。卖出列名是「卖方收款账号」。",interaction:"可按收款账号搜索。",enumText:"",note:"自动交易不单列，写在「收款信息」里。"},{position:"列表",alsoOn:"自动交易",group:"银行与账户",code:"payeeVpa",name:"收款信息",meaning:"自动交易卖出流水上的收款信息。",valueFrom:"一格里同时显示 UPI、持卡人、卡号、IFSC。",display:"四行：UPI ID、持卡人、卡号、IFSC。没有的那一行显示「-」。",interaction:"UPI 可以复制，提示 copy success。可按 UPI、卡号、IFSC 搜索。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单",group:"银行与账户",code:"ifscCode",name:"IFSC",meaning:`彩票工单流水上的 IFSC。
属于收款方式是银行卡的流水。`,valueFrom:"直接显示返回的 IFSC。",display:"列名是「IFSC CODE」。有值时悬停，空值显示「-」。",interaction:"可以复制，也可按 IFSC 搜索。",enumText:"",note:"卖出交易流水不单列 IFSC。自动交易的 IFSC 在「收款信息」里。"},{position:"列表",alsoOn:"彩票工单",group:"银行与账户",code:"cardOwnerName",name:"收款人",meaning:"彩票工单流水上的收款人名称。",valueFrom:"直接显示返回的姓名。",display:"列名是「收款人名称」。有值时悬停，空值显示「-」。",interaction:"可按收款人名称搜索。",enumText:"",note:"卖出交易流水不单列收款人。"},{position:"列表",alsoOn:"卖出、自动交易",group:"流水及订单标识；标识与订单",code:"memberId；自动交易另外有 toMemberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"卖出交易流水一格可以有多个会员ID，用逗号分开。自动交易同一格写两行：买入会员、卖出会员。",display:"卖出列名是「卖出会员ID」。格子里先显示前两个，超过两个显示「...」，悬停看全部。空值显示「-」。自动交易列名是「会员ID」。",interaction:"点击会员ID打开会员详情。可以复制，提示 copy success。卖出可按卖出会员ID搜索。",enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"卖出",group:"流水及订单标识",code:"kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"直接显示返回的编号。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"可以复制，提示 copy success。可按 KYC ID 搜索。",enumText:"",note:"与会员收款列表「KYC ID」同一口径。"},{position:"列表",alsoOn:"卖出",group:"流水及订单标识",code:"appealId",name:"申诉ID",meaning:"这条卖出流水关联的申诉订单编号。",valueFrom:"直接显示返回的编号。",display:"有值时显示编号。空值显示「-」。",interaction:"点击打开申诉列表，并带上这个申诉ID。可以复制，提示 copy success。",enumText:"",note:""},{position:"列表",alsoOn:"卖出",group:"流水及订单标识",code:"sellerOrderId",name:"卖出订单号",meaning:"这条卖出流水关联的卖出订单号。",valueFrom:"直接显示返回的订单号。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"可以复制，提示 copy success。",enumText:"",note:"补单弹框里另有一个卖出订单号，可以改。"},{position:"列表",alsoOn:"自动交易",group:"标识与订单",code:"chOrderNo；同格还有 buyOrderNo、sellOrderNo",name:"订单号",meaning:"自动交易卖出流水这一格里的订单号。",valueFrom:"同一格三行：撮合、买入、卖出。",display:"每行是「撮合：」「买入：」「卖出：」加对应单号。没有的显示「-」。",interaction:"有单号的可以复制。可按订单号搜索。",enumText:"",note:"列名是「订单号」。"},{position:"列表",alsoOn:"自动交易",group:"交易流水",code:"tid",name:"TID",meaning:`自动交易卖出流水上的 TID。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示返回的 TID。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:"有值时显示。以 DEFAULT 开头的不能复制。空值显示「-」。",interaction:"不是默认 TID 时可以复制。",enumText:"",note:""},{position:"列表",alsoOn:"自动交易",group:"交易流水",code:"transactionId",name:"交易ID",meaning:"自动交易卖出流水上来源侧的交易标识。",valueFrom:"直接显示返回的交易ID。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"可以复制。可按交易ID搜索。",enumText:"",note:"交易ID是个什么东西待确认？？"},{position:"列表",alsoOn:"卖出",group:"交易与账户",code:"tId",name:"交易随机码",meaning:`这条卖出流水上的交易随机码。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示返回的随机码。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:"有值时显示。以 DEFAULT 开头的，样式不同，不能复制。空值显示「-」。",interaction:"不是默认值时可以复制，提示 copy success。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单、卖出、自动交易",group:"交易流水；交易与账户",code:"amount",name:"收款金额",meaning:"这条流水上的金额。",valueFrom:"卖出、自动交易按金额格式显示。彩票工单按返回原文显示。",display:"卖出、自动交易：千分位，保留两位小数，不带币种符号。空或 0 显示 0.00。彩票工单列名是「流水金额」，按原文显示。自动交易表底有红色「本页合计」「总计」，用千分位。",interaction:"无点击。",enumText:"",note:"卖出交易流水的表底合计不在页面上。"},{position:"列表",alsoOn:"彩票工单、卖出、自动交易",group:"交易流水；交易与账户",code:"utr",name:"UTR",meaning:"这条流水上的 UTR。",valueFrom:"直接显示返回的 UTR。",display:"有值时悬停可看全文，下面另有一行灰色附注。空值显示「-」。自动交易里，以 UTR 开头的号码用灰色显示。",interaction:"可以复制。都可按 UTR 搜索。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单",group:"交易流水",code:"mode",name:"交易类型",meaning:"这条彩票工单流水是收入还是支出。",valueFrom:"按返回值显示对应文案。",display:"1 显示「收入」，2 显示「支出」。空或其他值显示「-」。",interaction:"可按交易类型筛选。",enumText:`1 收入
2 支出`,note:"彩票工单同一张列表里同时有收入和支出。"},{position:"列表",alsoOn:"彩票工单",group:"状态与处理",code:"originalStatus",name:"银行原始状态",meaning:"彩票工单流水上来源银行的原始状态。",valueFrom:"直接显示返回的状态。",display:"按原文显示。空值是空的。",interaction:"无点击。",enumText:"",note:"自动交易卖出页签不显示银行原始状态。这一列只在自动交易买入流水。"},{position:"列表",alsoOn:"卖出、自动交易",group:"匹配及异常；状态与处理",code:"isMatch；自动交易为 matchFlag",name:"匹配状态",meaning:"这条流水和订单的匹配结果。",valueFrom:"按返回值显示对应文案。",display:"1、2 绿色圆点，0、3 红色圆点。对不上或空显示「-」。自动交易列名是「匹配标识」。",interaction:"可按匹配状态筛选。",enumText:`0 未匹配
1 已匹配
2 手动匹配
3 金额异常`,note:"卖出交易流水在未匹配时才出现「补单」。自动交易卖出没有补单按钮。"},{position:"列表",alsoOn:"卖出",group:"交易与账户",code:"isPhonepeWakeUp",name:"是否phonepe唤醒",meaning:"这条卖出流水是否走过 PhonePe 唤醒。",valueFrom:"按返回值显示是或否。",display:"1 绿色「是」，0 红色「否」。其他值显示「-」。",interaction:"可按是否唤醒筛选。",enumText:`1 是
0 否
其他 -`,note:""},{position:"列表",alsoOn:"卖出",group:"交易与账户",code:"hasReceivedInfo",name:"是否有收款信息",meaning:"这条卖出流水有没有收款信息。",valueFrom:"按返回值显示是或否。",display:"1 绿色「是」，0 红色「否」。其他值显示「-」。",interaction:"可按是否有收款信息筛选。",enumText:`1 是
0 否
其他 -`,note:"各个银行流水所带信息不一样，不一定有收款信息，而该信息较为重要，故做此标识。"},{position:"列表",alsoOn:"卖出",group:"匹配及异常",code:"misTypedUtr",name:"疑似UTR填错",meaning:"这条卖出流水是否疑似填错 UTR。",valueFrom:"按返回值显示是或否。",display:"1 红色「是」，0 绿色「否」。其他值显示「-」。",interaction:"无点击。",enumText:"",note:"具体触发标记逻辑见业务文档。"},{position:"列表",alsoOn:"卖出",group:"匹配及异常",code:"misTypedUtrOrder",name:"错填UTR订单号",meaning:"疑似填错 UTR 时带出的订单号。",valueFrom:"按返回的订单号列表显示，可以有多个。",display:"有订单号时用红色标签逐个显示。没有显示「-」。",interaction:"每个订单号可以复制。悬停看全部。",enumText:"",note:""},{position:"列表",alsoOn:"卖出",group:"匹配及异常",code:"misTypedUtrCompleted",name:"UTR填错处理",meaning:"这条疑似填错是否已经处理。",valueFrom:"按返回值显示是或否。",display:"1 绿色「是」。不是 1 时都显示红色「否」，包括空值。",interaction:"无点击。",enumText:`1 是
其他 否`,note:"具体触发标记逻辑见业务文档。"},{position:"列表",alsoOn:"卖出",group:"匹配及异常",code:"replenishmentFlag",name:"补单标识",meaning:"这条流水的补单业务场景/方式。",valueFrom:"按返回值显示。",display:"1 绿色「已补单」。其他值显示「-」。",interaction:"可按补单标识筛选，选项只有「已补单」。",enumText:`1 已补单
其他 -`,note:""},{position:"列表",alsoOn:"卖出",group:"匹配及异常",code:"operate",name:"操作",meaning:"未匹配卖出流水上的补单入口。",valueFrom:"匹配状态为未匹配时显示按钮。",display:"红色「补单」。其他状态这一格是空的。",interaction:"点击打开补单弹框。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单、卖出，自动交易",group:"时间",code:"transactionTime；卖出为 bankTransactionTime",name:"交易时间",meaning:"银行侧这笔流水的交易时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。空值是空的。",interaction:"可按交易时间筛选。彩票工单、卖出进入页面时停在当天，点重置后清空。",enumText:"",note:"自动交易的时间列不是这一列。"},{position:"列表",alsoOn:"卖出，自动交易",group:"时间",code:"createTime",name:"拉取时间",meaning:"系统记下这条卖出流水的拉取时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。空值是空的。",interaction:"无点击。不能单独按拉取时间筛选。",enumText:"",note:""}]},{title:"待拉取队列",file:"【已核对】待拉取队列-字段核定.xlsx",notes:["这 5 页是同一类待拉取账户队列，按业务入口拆开。重复字段只写一行。存在页面用简称：彩票工单、买入、卖出、卖出申诉、买入快捷提现。","卖出含两个页签：卖出KYC待拉取列表，以及卖出KYC待拉取列表-快捷提现。买入快捷提现是快捷提现菜单下的「快捷提现-买入待拉取队列」，截图已核对，和卖出的快捷提现页签不是同一页。","页面位置、业务分组取自 4 份原表。同一字段在不同页分组不同时，用分号连在一起。买入快捷提现没有原表，页面位置和业务分组按买入待拉取列表对齐。黄底备注都是空的，字段理解按页面能对上的含义写。","彩票工单列名「拉取次数」用的是 successPullTimes。卖出另有「有效拉取次数」，字段也是 successPullTimes，同时还有一列 pullTimes「拉取次数」。添加时间在彩票工单是 createTime，其余页是 putTime。","原表未改。本文件覆盖前的一份草稿已另存为「待拉取队列-字段核定-原稿.xlsx」。"],fields:[{position:"列表",alsoOn:"彩票工单",group:"调用方与拉取",code:"extChannelName",name:"调用方名称",meaning:`发起这次彩票工单拉取的调用方名称。
后台创建的时候一般使用商户名称。`,valueFrom:"列表直接显示返回的名称。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。可按调用方名称搜索。",enumText:"",note:""},{position:"列表",alsoOn:"彩票工单",group:"调用方与拉取",code:"extChannelCode",name:"调用方编码",meaning:"发起这次彩票工单拉取的调用方编码。",valueFrom:"列表直接显示返回的编码。",display:"按原文显示。有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。可按调用方编码搜索。",enumText:"",note:`商户侧需要使用到该编码。
目前是人工输入，其实应该需要系统生成。`},{position:"列表",alsoOn:"买入、卖出、卖出申诉、买入快捷提现",group:"买方和关联交易；队列账户；申诉交易关联；UPI关联记录",code:"memberId；卖出快捷提现页签为 memberIds",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"直接显示返回的会员ID。卖出的快捷提现页签里，一格可以有多个会员ID，用逗号分开。",display:"有值时显示会员ID。空值显示「-」。卖出快捷提现页签里多个会员ID逐个换行。",interaction:"点击会员ID，全屏打开会员详情。买入、卖出、卖出申诉、买入快捷提现可以复制，提示 copy success。UPI 关联列表里的会员ID能点开详情，不能复制。卖出快捷提现页签里每个会员ID都能点、都能复制。",enumText:"",note:`卖出申诉的列名是「卖出会员ID」。买入的搜索框文案是「买入会员ID」，卖出普通页签的搜索框文案是「卖出会员ID」，这两处列表列名仍是「会员ID」。卖出申诉没有会员ID时，横线旁边还会留一个空按钮。
与会员列表「会员ID」同一口径。`},{position:"列表",alsoOn:"卖出、卖出申诉",group:"队列账户；申诉交易关联",code:"卖出普通页签 id；卖出快捷提现页签、卖出申诉 kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"直接显示返回的编号。",display:"卖出普通页签按原文显示，空值这一格是空的。卖出快捷提现页签和卖出申诉空值显示「-」。快捷提现页签有值时悬停可看全文。",interaction:"卖出普通页签和卖出申诉无点击、不能复制。卖出快捷提现页签可以复制，提示 copy success。卖出两个页签和卖出申诉都可以按 KYC ID 搜索。",enumText:"",note:"与会员收款列表「KYC ID」同一口径。"},{position:"列表",alsoOn:"彩票工单、买入、卖出、卖出申诉、买入快捷提现",group:"银行与账户；买方和关联交易；队列账户；申诉交易关联",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"直接显示返回的编码。有筛选的页面，选项来自银行编码列表，页面没有写死编码。",display:"彩票工单有值时悬停可看全文，空值显示「-」。买入、卖出、买入快捷提现按原文显示，空值是空的。卖出申诉有值时悬停，空值是空的。",interaction:"无点击。彩票工单、买入、卖出、买入快捷提现可按银行编码筛选。卖出申诉不能按银行编码筛选。",enumText:"",note:"与KYC银行列表「银行编码」同一口径。"},{position:"列表",alsoOn:"彩票工单、买入、买入快捷提现",group:"银行与账户；买方和关联交易",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"直接显示返回的手机号，页面没有做脱敏。",display:"彩票工单有值时悬停可看全文，空值显示「-」。买入和买入快捷提现按原文显示，空值是空的。",interaction:"无点击，也不能复制。这三页都可以按手机号码搜索。",enumText:"",note:"与会员详情收款信息「手机号码」同一口径。"},{position:"列表",alsoOn:"卖出",group:"队列账户；UPI关联记录",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"直接显示返回的 UPI ID。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"卖出两个页签上，点击 UPI ID 全屏打开关联订单列表，并按所点的 UPI 带出记录。弹框里的 UPI ID 不能再点。两个页签都可以按 UPI ID 搜索。",enumText:"",note:"与会员详情「UPI ID」同一口径。"},{position:"列表",alsoOn:"买入、买入快捷提现",group:"买方和关联交易",code:"buyPlatformOrder",name:"买入订单号",meaning:"这条待拉取记录关联的买入订单号。",valueFrom:"直接显示返回的订单号。",display:"有值时显示单号。空值显示「-」。",interaction:"点击订单号打开撮合，并带上这个买入订单号。有值时可复制，提示 copy success。",enumText:"",note:"买入和买入快捷提现这一列的表现相同。"},{position:"列表",alsoOn:"卖出申诉",group:"申诉交易关联",code:"sellPlatformOrder",name:"卖出订单号",meaning:"这条卖出申诉待拉取记录关联的卖出订单号。",valueFrom:"直接显示返回的订单号。页面不区分这是子单还是其他单号。",display:"按原文显示。空值显示「-」。",interaction:"无点击，不能复制。可按卖出订单号搜索。",enumText:"",note:""},{position:"列表",alsoOn:"买入快捷提现",group:"买方和关联交易；申诉交易关联；UPI关联记录",code:"utr",name:"UTR",meaning:"会员买入快捷提现订单/发起买入自动申诉时连接kyc时上传的utr",valueFrom:"直接显示返回的 UTR。页面不区分这是提交的还是流水里的。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。买入和买入快捷提现可按 UTR 搜索。卖出主列表没有这一列，只在点开 UPI 后的关联列表里出现。",enumText:"",note:"其实不必显示"},{position:"列表",alsoOn:"彩票工单、卖出",group:"状态与处理；快捷提现业务",code:"linkStatus",name:"连接状态",meaning:"当前是已连接还是未连接。",valueFrom:"值为 1 显示已连接，其他值都显示未连接。",display:"1 绿色圆点「已连接」。其他值红色圆点「未连接」，包括空值。",interaction:"无点击。这两页都不能按连接状态筛选。",enumText:`1 已连接
其他 未连接`,note:`只出现在彩票工单，以及卖出的快捷提现页签。卖出普通页签没有这一列。
与会员KYC信息「连接状态」同一口径。`},{position:"列表",alsoOn:"彩票工单、买入、卖出、卖出申诉、买入快捷提现",group:"调用方与拉取；拉取任务；队列进度；拉取进度",code:"pullTimes；彩票工单这一列是 successPullTimes",name:"拉取次数",meaning:"系统通过协议接口向银行发起流水拉取的次数",valueFrom:"直接显示返回的次数。页面不在这里重算失败、超时算不算。",display:"买入、买入快捷提现：空或 0 都显示 0。彩票工单、卖出、卖出申诉：按原文显示，空值是空的，0 仍显示 0。",interaction:"无点击。不能按次数筛选。",enumText:"",note:"卖出申诉的列名是「拉取流水次数」。彩票工单的列名是「拉取次数」，用的却是 successPullTimes。卖出另外还有一列「有效拉取次数」，那个才是卖出页上的 successPullTimes。"},{position:"列表",alsoOn:"卖出",group:"队列进度",code:"successPullTimes",name:"有效拉取次数",meaning:"系统通过协议接口向银行发起流水拉取，且银行响应有效的次数",valueFrom:"直接显示返回的次数。页面不在这里定义什么叫有效。",display:"按原文显示。空值是空的，0 仍显示 0。",interaction:"无点击。不能按次数筛选。",enumText:"",note:`卖出两个页签都有。彩票工单没有这列列名；彩票工单名为「拉取次数」的那一列，字段也是 successPullTimes。
其他待拉取页面也不一定有。ai标记卖出待拉取队列里单独列出`},{position:"列表",alsoOn:"卖出",group:"快捷提现业务",code:"merchantMemberIds",name:"商户会员ID",meaning:"商户侧会员标识。",valueFrom:"按返回的整段原文显示。一格里可以有多个。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"悬停层里可以复制整段，提示 copy success。格子里本身没有复制按钮，也不能点进会员详情。",enumText:"",note:`只在卖出的快捷提现页签。和会员ID不是同一列。
与账变记录「商户会员ID」同一口径。`},{position:"列表",alsoOn:"卖出",group:"快捷提现业务",code:"progressOrder",name:"卖单数量",meaning:"该KYC账号下同时存在的快捷提现KYC订单数量",valueFrom:"直接显示返回的数量。",display:"按原文显示。空值是空的。",interaction:"无点击。",enumText:"",note:"只在卖出的快捷提现页签。"},{position:"列表",alsoOn:"彩票工单、买入、卖出、卖出申诉、买入快捷提现",group:"时间；拉取任务；队列进度；拉取进度",code:"putTime；彩票工单为 createTime",name:"添加时间",meaning:"这条记录加入待拉取队列的时间。",valueFrom:"直接显示返回的时间。页面不另算重新入队会不会改这个时间。",display:"彩票工单、买入、买入快捷提现空值显示「-」。卖出、卖出申诉空值是空的。都按返回原文显示。",interaction:"无点击。彩票工单可按添加时间筛选。其余四页没有添加时间筛选。",enumText:"",note:"彩票工单进入页面时，添加时间停在当天。点重置后清空。卖出申诉的时间筛选不在页面上。"},{position:"列表",alsoOn:"彩票工单、买入、卖出、卖出申诉、买入快捷提现",group:"时间；拉取任务；队列进度；拉取进度",code:"lastPullTime",name:"最后拉取时间",meaning:"最近一次拉取的时间。",valueFrom:"直接显示返回的时间。页面不另算失败尝试会不会改这个时间。",display:"彩票工单、买入、买入快捷提现空值显示「-」。卖出、卖出申诉空值是空的。",interaction:"无点击。彩票工单、买入、卖出、买入快捷提现可按最后拉取时间筛选，进入页面时这项是空的。卖出申诉不能按这个时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"买入、买入快捷提现",group:"拉取任务",code:"unLinkTime",name:"断连时间",meaning:"这条记录上的断连时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。空值显示「-」。",interaction:"无点击。不能按断连时间筛选。",enumText:"",note:"只在买入和买入快捷提现。"},{position:"列表",alsoOn:"彩票工单、买入、卖出、买入快捷提现",group:"调用方与拉取；拉取任务；队列进度",code:"token",name:"Token",meaning:"这条待拉取记录上的连接令牌。",valueFrom:"按原文显示。页面没有脱敏。",display:"格子里截断显示。悬停后在一块可滚动的区域里看全文。空值显示「-」。",interaction:"无点击，不能复制。",enumText:"",note:"卖出申诉没有这一列。"},{position:"UPI 关联列表弹框",alsoOn:"卖出",group:"UPI关联记录",code:"platformOrder",name:"平台订单号",meaning:"点开 UPI 后，关联订单上的平台订单号。",valueFrom:"直接显示返回的订单号。",display:"按原文显示。空值是空的。",interaction:"无点击。弹框里可按平台订单号搜索。",enumText:"",note:""},{position:"UPI 关联列表弹框",alsoOn:"卖出",group:"UPI关联记录",code:"amount",name:"订单金额",meaning:"关联订单上的金额。",valueFrom:"按返回金额显示。",display:"保留两位小数，带千分位，不带币种符号。空或 0 显示 0.00。",interaction:"无点击。",enumText:"",note:""},{position:"UPI 关联列表弹框",alsoOn:"卖出",group:"UPI关联记录",code:"orderStatus",name:"状态",meaning:"关联订单的订单状态。",valueFrom:"按返回的状态值显示对应文案。",display:"有状态时显示下面的文案。空值这一格是空的。",interaction:"无点击。不能按状态筛选。",enumText:`1 待匹配
2 匹配超时
3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
9 订单失效
10 买入失败
11 金额错误
12 未支付
13 支付超时
15 手动完成
17 放单确认中`,note:"没有 14、16。对不上的值没有对应文案。"},{position:"UPI 关联列表弹框",alsoOn:"卖出",group:"UPI关联记录",code:"createTime",name:"订单时间",meaning:"关联订单上的订单时间。",valueFrom:"直接显示返回的时间。",display:"按原文显示。空值显示「-」。",interaction:"无点击。弹框里没有时间筛选。",enumText:"",note:""}]}]},{name:"会员管理",pages:[{title:"会员列表",file:"【已核对】会员列表-字段核定.xlsx",notes:["本表由《会员列表-字段核定.md》生成，列与文档一致。","「是否审核」整列留空，浅黄底，供你自行填写。","最后两行「表底合计」「分页」不是列表字段，浅蓝底。","金额写「千分位、两位小数」时：按当前语言加千分位，固定两位小数，不带货币符号；空值或非数字显示为 0.00。","除会员ID、来源商户、商户会员、买入状态、卖出状态外，其余列可在筛选展示列里隐藏。前三列固定左侧，买卖状态固定右侧。","代码字段名称已去掉文档里的反引号。"],fields:[{position:"会员列表",alsoOn:"",group:"",code:"id",name:"会员ID",meaning:"钱包侧会员标识。由会员注册时系统按照一定规则生成。",valueFrom:`注册时生成。
列表直接展示返回值 id，页面不另算、也不校验位数。`,display:`原样显示。
核定表原示例：8 位数字，55008205。
固定在左侧，筛选展示列时不能取消。`,interaction:`点击数字，打开全屏会员详情，并把这一行的 id、memberId 一起传进去。
有值时数字旁有复制图标，复制的是 id，成功提示为 copy success。`,enumText:"",note:"id 和 memberId，线上这两个是同一个值"},{position:"会员列表",alsoOn:"",group:"",code:"merchantName",name:"来源商户",meaning:`从商户端充值提现页面的钱包通道激活进行注册，记录首次激活商户名称作为来源商户。
后续其他商户端激活仅做账号信息关联。`,valueFrom:`列表直接展示返回值 merchantName。
页面不判断是不是「首次激活」。`,display:`有值时单行省略，鼠标悬停看全文。
空值显示「-」。
核定表原示例：okwin。
固定在左侧，筛选展示列时不能取消。`,interaction:"无点击去向。悬停只展开全文。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"bindMerchantInfoDTOS",name:"商户会员",meaning:"该钱包会员绑定的商户侧会员。",valueFrom:`列表用返回的数组。
每一项取商户编码 merchantCode、商户侧会员 ID merchantMemberId，拼成一条。`,display:`格式为「商户编码-商户侧会员ID」，绿色标签。
单元格只展示第一条；悬停提示里列出全部。
超过 10 条时，提示区域宽 440、高 200，可滚动。
空数组显示「-」。
固定在左侧，筛选展示列时不能取消。`,interaction:"无点击去向。悬停查看其余绑定。",enumText:"",note:"页面按数组处理，没有再写一层空值保护。"},{position:"会员列表",alsoOn:"",group:"",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:`列表直接展示返回值 memberAccount。
页面不校验是不是印度手机号，也不区分快捷会员。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
核定表写：原型有数字和非手机号样式，同一行的账号与手机号码可不同。`,interaction:"无点击去向。悬停只展开全文。",enumText:"",note:`印度手机号、快捷会员自动生成、ARUPI 不注册钱包会员，都是核定口径。页面只展示返回的账号。
【业务变更】同一行的账号与手机号码可不同。是因为之前注册账户是手机号，又允许会员另外绑定手机号码做短信接收使用，后面业务上已不再支持会员账户绑定其他的手机号码`},{position:"会员列表",alsoOn:"",group:"",code:"countOfMerchant",name:"激活商户数",meaning:`承接「来源商户」之后，其他商户端的激活关系记录。
表示会员已激活的商户数量。`,valueFrom:`列表直接展示返回值 countOfMerchant。
页面不在列表里按商户去重。`,display:`数字原样显示。
不等于 0 时是链接样式；等于 0 时是普通文本。`,interaction:`不等于 0 时点击，打开标题为「商户列表」的弹窗，传入这一行的 id。
等于 0 时不能点。`,enumText:"",note:"是否按商户去重待确认。去重页面没有做。"},{position:"会员列表",alsoOn:"",group:"",code:"arbBalance",name:"账户余额(ARB)",meaning:"钱包项目内部买入或者其他方式（如奖励，返佣等内部帐变）产生的代币余额。",valueFrom:"列表直接展示返回值 arbBalance。页面不按账变重算。",display:`千分位、两位小数。
表头不可排序。
表底「本页合计」「总计」会加这一列，数字同样做成两位小数，红色。`,interaction:"无点击去向。",enumText:"",note:"账变范围页面没有列出。"},{position:"会员列表",alsoOn:"",group:"",code:"balance",name:"账户余额(CPB)",meaning:"从商户端提现至钱包形成的余额。",valueFrom:`列表直接展示返回值 balance。
页面不按账变重算。`,display:`千分位、两位小数。表头不可排序。
表底合计用的是 CPB 余额的本页合计和总计。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"usdtConvertArbAmount",name:"账户余额(USDT-ARB)",meaning:"使用 USDT 按照钱包端配置的汇率兑换的 ARB 余额。",valueFrom:`列表直接展示返回值usdtConvertArbAmount。
列表里不做汇率折算。`,display:`千分位、两位小数。表头不可排序。
表底「本页合计」「总计」包含这一列。`,interaction:"无点击去向。",enumText:"",note:"折算时点及扣减规则待确认」。折算不在本页计算。"},{position:"会员列表",alsoOn:"",group:"",code:"level",name:"用户等级",meaning:`系统记录的会员等级。
用户等级配置模块可新增和配置升级条件，会员满足条件后系统会自动更新等级。`,valueFrom:`用返回值 level 换成下面的等级文案。
升级条件不在本列表判断。`,display:`显示 L0 到 L10。
对不上时显示原来的数值。
表头可排序，点击后按该列升序或降序重新查列表。`,interaction:"无行内点击。只有表头排序。",enumText:"0 L0；1 L1；2 L2；3 L3；4 L4；5 L5；6 L6；7 L7；8 L8；9 L9；10 L10。筛选里的等级选项与此相同。",note:""},{position:"会员列表",alsoOn:"",group:"",code:"mobileNumber",name:"手机号码",meaning:`会员记录中的手机号。
历史上会员可绑定手机号码，后来该功能取消。
此字段为废弃字段但为隐藏。`,valueFrom:"列表直接展示返回值 mobileNumber。",display:`原样显示。
没有空值「-」，没有悬停。
表头不可排序。
当前列表仍配置了这一列，筛选展示列里可以把它关掉，默认是开着的。`,interaction:"无点击去向。",enumText:"",note:"等待隐藏弃用"},{position:"会员列表",alsoOn:"",group:"",code:"emailAccount",name:"邮箱",meaning:`会员邮箱。
客户端支持会员绑定邮箱号码，作为接收系统消息推送渠道。`,valueFrom:"列表直接展示返回值 emailAccount。",display:`有值时单行省略，悬停看全文。
空值显示「-」。表头不可排序。`,interaction:"无点击去向。悬停只展开全文。",enumText:"",note:"绑定入口和推送渠道不在本列表。"},{position:"会员列表",alsoOn:"",group:"",code:"memberGroup",name:"会员分组",meaning:`会员所属分组。
新会员默认为默认分组。
分组标签通过配置的交易累计金额和次数进行触发。`,valueFrom:`用返回值 memberGroup 去分组列表里对名称。
分组列表来自分组数据的编号和名称。
打标签的金额、次数条件不在本列表计算。`,display:`显示分组名称。
对不上时单元格为空，不是「-」。
表头不可排序。`,interaction:"无点击去向。",enumText:"不写死。名称随分组配置变化。",note:""},{position:"会员列表",alsoOn:"",group:"",code:"cashBackFrozenAmount",name:"退款金额",meaning:`后台操作会员钱包余额回退到来源商户的会员账号的金额。
该操作入口目前未知在何处。（历史需求，几乎未用）`,valueFrom:"列表直接展示返回值 cashBackFrozenAmount。页面不重算退款。",display:"拉列表后做成千分位、两位小数。表头不可排序。表底合计没有这一列。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"totalBalance",name:"可用余额",meaning:"三类账户余额（ARB/CPB/USDT）直接相加，再减去冻结金额、交易中金额、限制交易金额后的余额。",valueFrom:`列表直接展示返回值 totalBalance。
页面不拿三类余额相加，也不做这三项扣减。`,display:`单元格按返回值原样显示，不做千分位。表头可排序。
表底「本页合计」「总计」有这一列，合计数字会做成两位小数。
合计用的本页、总计字段名是余额合计，不是列名 totalBalance 本身。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"owedAmount",name:"欠费金额",meaning:`后台客服对非成功完结的买单操作补单上分，会对关联卖单做欠费下分处理。
如果卖家账户余额不足，则计入欠费金额，等待后续账户余额有新增余额的账变，再继续扣费。`,valueFrom:`列表直接展示返回值 owedAmount。
后续扣费不在本列表执行。`,display:`千分位、两位小数。表头可排序。
表底「本页合计」「总计」包含这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"totalBuyCount",name:"买入次数",meaning:"会员账号中所有买入成功的订单累计笔数。",valueFrom:`列表直接展示返回值 totalBuyCount。
页面不筛订单状态，也不限定时间范围。`,display:`数字原样显示，不做千分位。
表头可排序。
表底合计没有这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"totalBuyAmount",name:"买入金额",meaning:"会员账号中所有买入成功的订单累计金额。",valueFrom:`列表直接展示返回值 totalBuyAmount。
页面不筛订单状态，也不限定时间范围。`,display:`拉列表后做成千分位、两位小数。
表头可排序。
表底「本页合计」「总计」包含这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"totalSellCount",name:"卖出次数",meaning:"会员账号中所有卖出成功的子订单累计笔数。",valueFrom:`列表直接展示返回值 totalSellCount。
页面不区分母单或成交子单，也不筛状态、不限时间。`,display:`数字原样显示，不做千分位。
表头可排序。
表底合计没有这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:"记录的是卖出子订单"},{position:"会员列表",alsoOn:"",group:"",code:"totalSellAmount",name:"卖出金额",meaning:"会员账号中所有卖出成功的子订单累计金额。",valueFrom:`列表直接展示返回值 totalSellAmount。
页面不筛订单状态，也不限定时间范围。`,display:`拉列表后做成千分位、两位小数。
表头可排序。
表底「本页合计」「总计」包含这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:"记录的是卖出子订单"},{position:"会员列表",alsoOn:"",group:"",code:"netBuySellAmount",name:"净买卖金额",meaning:`使用特殊公式计算的、剔除会员商户端充值和提现情况的纯钱包内部买卖交易金额量。
公式算法见业务文档。`,valueFrom:`列表直接展示返回值 netBuySellAmount。
页面不用买入金额减卖出金额重算。`,display:`拉列表后做成千分位、两位小数。
表头不可排序。
表底合计没有这一列。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"totalBiFrozenAmount",name:"冻结余额",meaning:"系统自动冻结，或者后台会员信息详情里人工冻结，会把金额记到冻结余额。",valueFrom:`列表直接展示返回值 totalBiFrozenAmount。
页面不区分自动冻结和人工冻结。`,display:`单元格按返回值原样显示，不做千分位。
表头可排序。
表底「本页合计」「总计」有这一列，合计数字会做成两位小数。
合计取的是冻结金额的本页合计和总计。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:"按币种拆开的冻结列已注释，不在当前列表。"},{position:"会员列表",alsoOn:"",group:"",code:"totalFrozenAmount",name:"交易中的金额",meaning:"存在进行中状态订单中的金额，会存到交易中的金额。",valueFrom:`列表直接展示返回值 totalFrozenAmount。
页面不判断哪些订单状态算进行中。`,display:`单元格按返回值原样显示，不做千分位。
表头可排序。
表底「本页合计」「总计」有这一列，合计数字会做成两位小数。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:`用返回值 memberType 换成下面的文案。
对不上时，单元格显示原来的数值。`,display:"显示文案，不是数字。表头不可排序。",interaction:"无点击去向。",enumText:`1 内部商户会员；
2 外部商户会员；
3 钱包会员；
4 蚂蚁会员；
5 快捷会员；
6 NPC会员。
筛选「用户类型」与此相同。`,note:"新建会员时，类型只提供钱包会员、蚂蚁会员。那是创建入口的选项，不是把本列枚举删掉。"},{position:"会员列表",alsoOn:"",group:"",code:"realName",name:"实名",meaning:"会员通过三方实名后显示会员姓名。",valueFrom:`列表直接展示返回值 realName。
页面不判断是否已实名。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。表头不可排序。`,interaction:"无点击去向。悬停只展开全文。",enumText:"",note:"什么情况下才有姓名，页面没有判断。"},{position:"会员列表",alsoOn:"",group:"",code:"rechargeNum",name:"充值次数",meaning:"会员账号中所有代收成功的订单累计金额。",valueFrom:`列表直接展示返回值 rechargeNum。
页面不筛代收状态，也不限定渠道和时间。`,display:`数字原样显示，不做千分位。
表头可排序。表底合计没有这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"rechargeTotalAmount",name:"充值金额",meaning:"会员账号中所有代收成功的订单累计金额。",valueFrom:`列表直接展示返回值 rechargeTotalAmount。
页面不筛代收状态，也不做折算。`,display:`拉列表后做成千分位、两位小数。表头可排序。
表底「本页合计」「总计」包含这一列，用的是充值金额合计。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"withdrawNum",name:"提现次数",meaning:"会员账号中所有代付成功的订单累计笔数。",valueFrom:`列表直接展示返回值 withdrawNum。
页面不筛代付状态，也不限定渠道和时间。`,display:`数字原样显示，不做千分位。
表头可排序。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"withdrawTotalAmount",name:"提现金额",meaning:"会员账号中所有代付成功的订单累计金额。",valueFrom:`列表直接展示返回值 withdrawTotalAmount。
页面不筛代付状态，也不做折算。`,display:`拉列表后做成千分位、两位小数。
表头可排序。
表底合计没有填到这一列。`,interaction:"无点击去向。只有表头排序。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"status",name:"账号状态",meaning:`会员账号的启用状态。
与买入、卖出开关分开显示。`,valueFrom:"列表直接展示返回值 status，再换成文案和颜色。",display:`返回值正好是字符串 0 时，红色标签「禁用」。其他值（含空）都是绿色标签「启用」。
表头不可排序。`,interaction:`这一格不能点。
列表上方另有批量启用、批量禁用，不在本列。`,enumText:`筛选选项为 0 禁用、1 启用。
单元格只把字符串 0 显示成禁用，其余都显示启用。`,note:""},{position:"会员列表",alsoOn:"",group:"",code:"onlineStatus",name:"在线状态",meaning:"会员的在线状态。",valueFrom:`列表直接展示返回值 onlineStatus。
页面没有写判断条件，也没有写刷新频率。`,display:`文字：返回值正好是字符串 0 时显示「离线」，否则显示「在线」。
圆点：值等于 0 时为红色，否则为绿色。
表头不可排序。`,interaction:"无点击去向。",enumText:"筛选选项为 0 离线、1 在线。",note:"文字用字符串 0 判断，圆点用相等 0 判断。若返回的是数字 0，圆点会是红色，文字却会显示「在线」。"},{position:"会员列表",alsoOn:"",group:"",code:"createTime",name:"注册时间",meaning:"会员注册生成账号的时间。",valueFrom:`列表直接展示返回值 createTime。
单元格不再格式化，也没有写死时区。`,display:`按返回值原样显示。
没有空值「-」。
表头不可排序。
核定表写：原型格式为 YYYY-MM-DD HH:mm:ss，时区 GMT+05:30。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员列表",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"会员备注。",valueFrom:`列表拿到返回值 remark 后，按 | 拆成多条再展示。
谁在什么时机写入这些备注，页面代码里没有。`,display:`每一条是一个粉色标签，单元格里全部列出。
悬停提示里同样列出全部；超过 10 条时提示区域宽 440、高 200，可滚动。
没有内容时显示「-」。表头不可排序。`,interaction:`无点击去向。
悬停查看全部标签。筛选框可以按备注搜索。`,enumText:"",note:"触发条件核定表标明要看代码：代码只看到按 | 拆开展示，没有写入规则。买卖开关弹框里另有一个备注输入，最多 200 字，那是操作时填写的内容，不是这一列的展示规则。"},{position:"会员列表",alsoOn:"",group:"",code:"buyStatus",name:"买入状态",meaning:`会员买入能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:`开关是否打开，看返回值 buyStatus 是否等于 1。
关闭后的提示看 buyDisableTime。`,display:`行内开关，不是「启用 / 禁用」文字。
等于 1 为开，否则为关。
关闭时悬停：buyDisableTime 等于 -1 显示「永久封禁」；否则显示「{剩余时间}后解禁」，剩余时间按天、小时、分钟拼出。固定在右侧，筛选展示列时不能取消。
表头不可排序。`,interaction:`点击开关先弹确认，确认成功后提示「成功」，并刷新列表。
从开到关：标题「确定禁用买入状态吗？」。
必填「禁用原因」，未选时提示「请选择禁用原因」。
备注选填，最多 200 字。
从关到开：标题「确定启用买入状态吗？」。
正文「未到自动解禁时间，是否要解除禁用？」。`,enumText:`开关和筛选：0 禁用，1 启用。
禁用原因：0 永久封禁；1 当天24:00后解禁；2 24小时后解禁；3 7天后解禁。`,note:"页面关闭时必选原因，除永久封禁外还有三种限时；限时关闭后悬停显示剩余时间，不是一律只显示永久。"},{position:"会员列表",alsoOn:"",group:"",code:"sellStatus",name:"卖出状态",meaning:`会员卖出能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:`开关是否打开，看返回值 sellStatus 是否等于 1。
关闭后的提示看 sellDisableTime。`,display:`行内开关。
等于 1 为开，否则为关。
关闭时悬停：sellDisableTime 等于 -1 显示「永久封禁」；否则显示「{剩余时间}后解禁」，剩余时间按天、小时、分钟拼出。
固定在右侧，筛选展示列时不能取消。
表头不可排序。`,interaction:`点击开关先弹确认，确认成功后提示「成功」，并刷新列表。
从开到关：标题「确定禁用卖出状态吗？」。
必填「禁用原因」，未选时提示「请选择禁用原因」。
备注选填，最多 200 字。
从关到开：标题「确定启用卖出状态吗？」。
正文「未到自动解禁时间，是否要解除禁用？」。`,enumText:`开关和筛选：0 禁用，1 启用。禁
用原因与买入状态相同：0 永久封禁；1 当天24:00后解禁；2 24小时后解禁；3 7天后解禁。`,note:"与买入状态同一套弹框和原因。核定写的「永久禁用，需后台手动启用」没有覆盖限时禁用。卖出、买入各自一条开关，关一边不会在这一列里改另一边。"},{position:"会员列表",alsoOn:"",group:"",code:"无。底部两行文案是「本页合计」「总计」。",name:"表底合计",meaning:"本页合计及总计的统计范围和对应列待核定。字段参考提示提现金额可能被填到「提现次数」列。",valueFrom:"两行都是列表额外返回的合计，页面不在表格里逐行相加。有数字的格子做成千分位、两位小数，红色。空的合计不显示。",display:"当前会填数字的列：账户余额(ARB)、账户余额(CPB)、账户余额(USDT-ARB)、可用余额、欠费金额、买入金额、卖出金额、冻结余额、交易中的金额、充值金额。提现金额的本页合计和总计，填在「提现次数」这一列，不填在「提现金额」。",interaction:"无点击去向。",enumText:"",note:"没有合计的列包括：买入次数、卖出次数、净买卖金额、退款金额、充值次数、提现金额，以及各文本列。左起到第一个有合计的列之前，合并成「本页合计」或「总计」标签。"},{position:"会员列表",alsoOn:"",group:"",code:"pageNo、pageSize",name:"分页",meaning:"列表按页查看。",valueFrom:"初始每页 20 条。翻页、改每页条数后按新的页码和条数重新查。",display:"可选 10、20、50、100 条/页。底部显示「一共 N 条」。",interaction:"切页、改每页条数。",enumText:"10、20、50、100。",note:"与核定表一致：初始 20 条/页，可选 10、20、50、100 条/页。"}]},{title:"会员收款列表",file:"【已核对】会员收款列表-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，字段理解只保留能从页面对上的含义。","原表其余列是参考，待核定的句子没有写成已经确定的规则。","枚举和按钮文案来自会员收款列表、收款详情、连接日志、操作日志当前页面。","原表已另存为「会员收款列表-字段核定-原表.xlsx」。","字段理解这一列用浅黄底，方便对照你写过备注的口径。"],fields:[{position:"会员收款列表",alsoOn:"",group:"",code:"id；查询参数 collectionInfoId",name:"收款账号ID",meaning:"这条收款账号记录的标识。",valueFrom:"列表直接展示 id。查询框把输入交给 collectionInfoId。页面不另算，也没写精确还是模糊。",display:"原样显示。固定在左侧。空值没有单独写成「-」。",interaction:"查询提示「收款账号ID」。点「搜索」重查，点「重置」清空。这一格不能点、不能复制。",enumText:"",note:"核定备注为空。原表写匹配方式待核定，页面没有写匹配方式。"},{position:"会员收款列表",alsoOn:"",group:"",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 memberId。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。编辑弹框里的会员 ID 是只读。固定在左侧。",interaction:"点击会员 ID，打开全屏会员详情。查询提示「会员ID」。",enumText:"",note:`核定备注为空。打开详情时用的是这一行的会员 ID。
与会员列表「会员ID」同一口径。`},{position:"会员收款列表",alsoOn:"",group:"",code:"kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"列表直接展示 kycId。页面不在这里生成这个码。",display:"有值时旁边可复制，复制成功提示 copy success。空值显示「-」。固定在左侧。",interaction:"复制。查询要先展开更多条件，提示文案是 KYC ID。不能点进别的页面。",enumText:"",note:"解绑之后这个码还在不在，页面没有另写。"},{position:"会员收款列表",alsoOn:"",group:"",code:"mobileNumber",name:"钱包手机号码／手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"列表、详情、编辑用的都是 mobileNumber。",display:"列表标题是「钱包手机号码」。收款详情和编辑标题是「手机号码」。编辑是数字输入框，没有标必填。详情空着就是空白。列表没有空值「-」。",interaction:"查询提示「钱包手机号码」，默认就在外面。编辑可以改。点「连接日志」时，会把这一行的手机号和银行编码一起带进去。",enumText:"",note:`和会员账号是不是同一个号，页面没有写。
与会员详情收款信息「手机号码」同一口径。`},{position:"会员收款列表",alsoOn:"",group:"",code:"upiId；类型不是 3 时这一列显示 bankCardNumber",name:"UPI ID",meaning:"该收款方式的 UPI ID的收款地址。",valueFrom:"类型 type 等于 3 时展示 upiId。否则这一列展示银行卡号 bankCardNumber。",display:"过长时单行省略，悬停看全文。",interaction:"展开更多后可以按 UPI ID 查询。编辑且类型为 3 时必填；须是「字母数字等@域名」，否则提示「UPI ID 格式不正确」。点「操作日志」时按这一行的 upiId 打开。",enumText:"",note:`类型不是 3 时，列表这一列看到的是银行卡号，不是 UPI。
与会员详情「UPI ID」同一口径。`},{position:"会员收款列表",alsoOn:"",group:"",code:"collectedStatus",name:"状态",meaning:`收款方式的启用、禁用状态。
KYC 连接变化另在日志中体现。`,valueFrom:"列表用 collectedStatus 换成颜色和文案。",display:"返回值正好是字符串 1 时，绿色「启用」。其他值红色「禁用」。固定在左侧。查询默认不选，可清空。",interaction:"查询下拉选「启用」或「禁用」后点搜索。行上另有「禁用」或「启用」按钮，见禁用时限、备注。",enumText:"查询：1 启用；0 禁用。列表展示只把字符串 1 当成启用。",note:`核定备注为空。
与会员详情「状态」同一口径。`},{position:"会员收款列表",alsoOn:"",group:"",code:"collectedAmount",name:"已收款金额",meaning:"按收款账号展示的已收款金额，仅统计该账号关联的订单状态=成功、手动成功的卖出子订单的累计金额。",valueFrom:"列表和收款详情直接展示 collectedAmount。页面不在这里筛订单状态，也不做累计。",display:"原样显示，没有单位，没有千分位。详情标签是「已收款金额：」。",interaction:"无点击去向。",enumText:"",note:"成功、手动成功、卖出子订单是核定口径。页面只展示返回值。"},{position:"会员收款列表",alsoOn:"",group:"",code:"collectedNumber",name:"已收款笔数",meaning:"按收款账号展示的已收款笔数，仅统计该账号关联的订单状态=成功、手动成功的卖出子订单的累计笔数。",valueFrom:"列表和收款详情直接展示 collectedNumber。页面不在这里计数。",display:"原样显示。详情标签是「已收款笔数：」。",interaction:"无点击去向。",enumText:"",note:"计入哪些状态是核定口径。页面只展示返回值。"},{position:"会员收款列表",alsoOn:"",group:"",code:"createTime；查询 startCreateTime、endCreateTime",name:"添加时间",meaning:"该条收款账号的添加时间。",valueFrom:"列表和详情直接展示 createTime。单元格不再格式化，也没有写死时区。",display:"按返回值原样显示。查询在展开更多里，标题「添加时间」，默认起止是空的。详情标签是「添加时间：」。",interaction:"选定时间后点「搜索」。",enumText:"",note:"列表默认 20 条/页，可选 10、20、50、100，底部显示「一共 N 条」。"},{position:"会员收款列表",alsoOn:"",group:"",code:"updateTime；查询 startUpdateTime、endUpdateTime",name:"最新操作时间",meaning:"列表展示的该条记录最近一次操作时间。",valueFrom:"列表直接展示 updateTime。",display:"空值显示「-」。查询在展开更多里，标题「最新操作时间」，默认起止是空的。",interaction:"选定时间后点「搜索」。",enumText:"",note:"核定备注为空。和操作日志里的「操作时间」是两处展示，页面没有写是不是同一个时间。"},{position:"会员收款列表",alsoOn:"",group:"",code:"operatorType",name:"最新变更内容",meaning:"列表展示的该条记录最近一次变更摘要。",valueFrom:"用 operatorType 换成下面的文案。对不上时显示原来的数值。",display:"取不到内容时显示「-」。",interaction:"无点击去向。具体每笔操作在「操作日志」里。",enumText:"0 新增；1 修改；3 删除；4 禁用；5 启用。",note:"核定备注为空。原表样例提到新增、修改、禁用。页面还有启用、删除。没有写哪些操作不记入这一列。"},{position:"会员收款列表",alsoOn:"",group:"",code:"updateBy",name:"最新操作人",meaning:"记录后台哪一个账号对该收款账号做了启用、禁用、编辑和删除。",valueFrom:"列表直接展示 updateBy。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:"页面不区分系统自动还是后台账号，有字就原样显示。变更类型在「最新变更内容」，那里还有「新增」。"},{position:"会员收款列表 / 禁用表单、操作日志",alsoOn:"",group:"",code:"表单 timeRangeType；日志 disableTimes",name:"禁用时限",meaning:"禁用时选择的解禁期限。核定补充：禁用后，会员在客户端无法选中该收款账号卖出（或者直接被客户端隐藏），待确认。",valueFrom:"禁用弹框把所选期限记到 timeRangeType。操作日志用 disableTimes 回看。",display:"点「禁用」时这一项必选，默认「当天24:00后解禁」。操作日志里，只有操作内容是禁用才显示：disableTimes 为 0 显示「永久封禁」；否则按分钟折成「小时、分钟、秒」，小时或分钟为 0 时不显示该项，秒始终显示。其他操作这一格是「-」。",interaction:"列表当前是启用时，点「禁用」打开这个表单。点「启用」时不出现时限。",enumText:"0 永久封禁；1 当天24:00后解禁；2 24小时后解禁；3 7天后解禁。",note:"客户端能不能选中、会不会隐藏，页面没有写。"},{position:"会员收款列表 / 启用、禁用、操作日志",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"启用、禁用时填写的说明。核定补充：启用后，会员在客户端可以选中该收款账号正常卖出。",valueFrom:"表单把备注随启用或禁用一起提交。操作日志再展示 remark。",display:"启用、禁用都必填，最多 200 字。没填时提示「请输入备注」。日志有内容时悬停看全文，空值显示「-」。",interaction:"列表点「启用」或「禁用」后填写，再点「确认」。成功提示「成功」。",enumText:"",note:"客户端能不能选中，是核定补充，页面没有写客户端表现。"},{position:"会员收款列表 / KYC连接日志",alsoOn:"",group:"",code:"kycLinkStatusChangeType",name:"变更状态",meaning:"变更状态为断开、连接。体现对应变更原因发生后，KYC 的连接状态。",valueFrom:"查询和列表都用 kycLinkStatusChangeType 换成文案。从收款列表点「连接日志」进入，并带上该行的银行编码和手机号。",display:"1 为绿点「连接」，其他为红点。页面文案是「连接」「断开」。空值显示「-」。查询提示「变更状态」，可清空。",interaction:"下拉选择后点「搜索」。点「重置」会清空筛选，但仍保留这张卡的银行编码和手机号。",enumText:"1 连接；2 断开。",note:"日志页标题是「KYC连接日志」。"},{position:"会员收款列表 / KYC连接日志",alsoOn:"",group:"",code:"kycLinkStatusChangeReason；查询 changeReason",name:"变更原因",meaning:"触发这次连接变更的原因。",valueFrom:"用变更原因的值换成下面的文案。查询和列表是同一套。对不上或空时显示「-」。",display:"列表过长时省略，悬停看全文。查询提示「变更原因」。",interaction:"下拉选择后点「搜索」。",enumText:"1 买入申诉；2 更换KYC（快提订单）；3 卖出申诉；4 继续撮合；5 发起卖出；6 Link KYC；7 买入确认到账；8 买入快提订单；9 添加KYC；10 买入失败申诉（快提订单）；11 同手机买卖互顶；12 KYC断连（流水异常）；13 KYC断连（流水空数据）；14 KYC断连（30分钟无操作）；15 KYC断连（人工禁用UPI）；20 自动续Token；21 KYC断连（系统风控）；22 KYC断连（Token失效）；23 KYC断连（Token刷新失败）；24 KYC断连（买方kyc断连）；26 买入失败申诉（ARUPI）；27 外部卖出订单，拉取卖方KYC流水；28 内部-卖方解禁UPI，连接KYC；30 会员自助解冻。",note:`中间有空号，页面没有补文案。
与会员详情「变更原因」同一口径。`},{position:"会员收款列表 / KYC连接日志",alsoOn:"",group:"",code:"kycLinkStatusChangeSource；查询 changeSource",name:"买卖行为",meaning:"每个变更原因都会对应买方行为、卖方行为，或者非买卖方主动行为（显示为空）。",valueFrom:"用 kycLinkStatusChangeSource 换成文案。页面没有第三种「非买卖方」选项。",display:"列表显示「买方」或「卖方」。空或对不上显示「-」。查询提示「买卖行为」。",interaction:"下拉选择后点「搜索」。",enumText:"1 买方；2 卖方。",note:"核定写非买卖方主动行为显示为空。页面空值显示的是「-」，不是空白。"},{position:"会员收款列表 / KYC连接日志",alsoOn:"",group:"",code:"operationTime；查询 operationTimeStart、operationTimeEnd",name:"操作时间",meaning:"这条连接变更的记录时间。",valueFrom:"列表直接展示 operationTime。不再格式化，也没有写死时区。",display:"按返回值原样显示。空值显示「-」。查询标题是「操作时间」，默认起止为空。",interaction:"选定后点「搜索」。",enumText:"",note:`日志默认 20 条/页，可选 10、20、50、100。时区、事件取哪个时间点，页面没有写。
与会员详情「操作时间」同一口径。`},{position:"会员收款列表 / KYC连接日志 / 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 httpCode",name:"状态码",meaning:"银行交互记录展示的状态码。",valueFrom:"一条连接日志可以有多段银行返回，每段显示自己的 httpCode。",display:"分组标题是「银行交互详情」。没有返回，或状态码为空，显示「-」。",interaction:"无点击去向。",enumText:"",note:"码值含义页面没有写。这不是连接、断开，也不是收款账号的启用、禁用。"},{position:"会员收款列表 / KYC连接日志 / 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 responseBody",name:"响应体",meaning:"银行交互记录展示的响应内容。",valueFrom:"每段返回显示自己的 responseBody。",display:"有内容时单行省略，悬停看全文。没有则显示「-」。页面没有另做脱敏或截断。",interaction:"悬停看全文。",enumText:"",note:""},{position:"会员收款列表 / KYC连接日志 / 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 remark",name:"操作描述",meaning:"该次银行交互的处理说明。",valueFrom:"每段返回显示自己的 remark。这不是启用、禁用表单里的备注。",display:"有内容时单行省略，悬停看全文。没有则显示「-」。",interaction:"悬停看全文。",enumText:"",note:`原表样例写过「连接成功」「银行接口超时」。页面没有把描述收成这两句，返回什么显示什么。
与会员详情「操作描述」同一口径。`},{position:"会员收款列表 / KYC连接日志 / 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 success",name:"状态",meaning:"取值：成功、失败。",valueFrom:"每段返回看 success 是否等于 1。",display:"等于 1 为绿色标签「成功」，否则为红色标签「失败」。没有返回时显示「-」。",interaction:"无点击去向。",enumText:"1 成功；其他 失败。",note:`这是银行交互是否成功，不是收款账号的启用、禁用，也不是连接、断开。
与会员详情银行交互「状态」同一口径。`},{position:"会员收款列表 / 操作日志",alsoOn:"",group:"",code:"operationTime",name:"操作时间",meaning:"单条收款账号操作日志展示的时间。",valueFrom:"日志直接展示 operationTime。不再格式化，也没有写死时区。",display:"按返回值原样显示。空值显示「-」。",interaction:"从列表点「操作日志」进入。日志按这一行的 UPI ID 查询。标题是「操作日志」。",enumText:"",note:"默认 20 条/页，可改每页条数，底部显示「一共 N 条」。"},{position:"会员收款列表 / 操作日志",alsoOn:"",group:"",code:"operationContent",name:"操作内容",meaning:"该次操作的动作或变更类别。",valueFrom:"用 operationContent 换成文案。",display:"没有内容时显示「-」。数值 0 也会显示「-」，所以「新增」在这张日志里会变成「-」。",interaction:"无点击去向。",enumText:"0 新增；1 修改；3 删除；4 禁用；5 启用。",note:"列表「最新变更内容」里，0 会显示「新增」。操作日志这里因为 0 被当成没有内容，显示成「-」。"},{position:"会员收款列表 / 操作日志",alsoOn:"",group:"",code:"createdBy",name:"操作人",meaning:"该次操作日志所记录的操作者。",valueFrom:"日志直接展示 createdBy。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:"核定备注为空。自动操作、客户端操作怎么记，页面没有另写，有字就原样显示。"}]},{title:"会员解绑记录",file:"【已核对】会员解绑记录-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","绑定时间、操作时间仍按核定保留「待分析代码确认」。页面只展示返回值，没有把它们写成激活时间或解绑发生时间。","解绑按钮在会员列表的激活商户数里，不在本页。","原表已另存为「会员解绑记录-字段核定-原表.xlsx」。"],fields:[{position:"会员解绑记录",alsoOn:"",group:"",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 memberId。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID」。",enumText:"",note:`打开详情时用的是这一列的会员 ID。默认 20 条/页，可选 10、20、50、100。
与会员列表「会员ID」同一口径。`},{position:"会员解绑记录",alsoOn:"",group:"",code:"merchantCode",name:"商户号",meaning:"此次解绑涉及的商户标识。",valueFrom:"列表直接展示 merchantCode。",display:"有值时旁边可复制，复制成功提示 copy success。空值显示「-」。",interaction:"查询提示「请输入商户号」。不能点开商户。",enumText:"",note:""},{position:"会员解绑记录",alsoOn:"",group:"",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧会员标识。",valueFrom:"列表直接展示 merchantMemberId。没有查询。",display:"有值时旁边可复制。空值显示「-」。",interaction:"只能复制，不能点开。",enumText:"",note:`和会员列表里「商户名称/商户会员ID」怎么对应，页面没有写。
与账变记录「商户会员ID」同一口径。
本页指解绑前的绑定。`},{position:"会员解绑记录",alsoOn:"",group:"",code:"operateIp",name:"操作IP",meaning:"记录展示的操作 IP。",valueFrom:"列表直接展示 operateIp。没有查询。",display:"有内容时单行省略，悬停看全文。空值显示「-」。",interaction:"悬停看全文。",enumText:"",note:"核定备注为空。用户操作和系统操作各取哪个 IP，页面没有写。"},{position:"会员解绑记录",alsoOn:"",group:"",code:"operateBy",name:"操作人",meaning:"该条记录显示的操作主体。",valueFrom:"列表直接展示 operateBy。没有查询。",display:"空值显示「-」。",interaction:"无点击去向。",enumText:"",note:"核定备注为空。页面不把会员账号和 system 写成固定文案，返回什么显示什么。"},{position:"会员解绑记录",alsoOn:"",group:"",code:"unbindFlag",name:"操作来源",meaning:`用户操作：撮合列表的激活商户点击会出现会员激活商户的明细记录，里面带有解绑操作按钮，是用户接触类型的触发来源。
系统操作：触发未知。`,valueFrom:"列表只按 unbindFlag 换成文案，不在这里判断按钮是谁点的。",display:"等于 1 显示「用户操作」。其他值，包括空，显示「系统操作」。",interaction:`能点「解绑」的位置在会员列表的「激活商户数」。点数字后打开明细，标题是「商户列表」。不是来源商户的行才有「解绑」。
确认文案是「请确认是否解绑」，不能填备注。`,enumText:"1 用户操作；0 系统操作。列表上不是 1 的都显示「系统操作」。",note:""},{position:"会员解绑记录",alsoOn:"",group:"",code:"bindTime；查询 bindTimeStart、bindTimeEnd",name:"绑定时间",meaning:"所解绑关系此前的绑定时间。",valueFrom:"列表直接展示 bindTime，不再改格式。",display:"空值显示「-」。查询标题是「绑定时间」，默认起止是空的。",interaction:"选定后点「搜索」。",enumText:"",note:"激活商户明细里也有一列叫「绑定时间」，用的是那一行的创建时间。解绑记录这里只展示 bindTime。两处页面没有写成同一个时间。"},{position:"会员解绑记录",alsoOn:"",group:"",code:"updateTime；查询 createTimeStart、createTimeEnd",name:"操作时间",meaning:"解绑事件记录的操作时间。",valueFrom:"列表格子展示的是 updateTime。查询区间用的是 createTimeStart、createTimeEnd。页面没有写这两个是不是同一个时间，也没有写成功、失败记不记。",display:"按返回值原样显示。空值显示「-」。第一次打开时，查询起止预填当天 00:00:00 到 23:59:59。点「重置」后清空。",interaction:"选定后点「搜索」。",enumText:"",note:"当天起止优先用已保存的服务器时间，否则用印度时间。列表里的时间不再按时区改写。"},{position:"会员解绑记录",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"本次解绑的说明。",valueFrom:"列表直接展示 remark。页面不在这里生成备注。",display:"有内容时悬停看全文。空值显示「-」。",interaction:"悬停看全文。没有备注查询。",enumText:"",note:"会员列表里那个「解绑」按钮不能填写备注。客户端解绑能不能填，这个页面没有写。"}]},{title:"会员详情",file:"【已核对】会员详情-字段核定.xlsx",notes:["本表由《会员详情-字段核定.md》生成，列与会员列表定稿一致。","「是否审核」留空，浅黄底。","底色：会员信息为绿，账变记录为蓝，收款信息为橙。","你改过备注的原表已另存为「会员详情-字段核定-原表.xlsx」。","会员信息多数空值是「--」。账变记录、收款卡片多数空值是「-」。"],fields:[{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。
每个枚举值的具体来源看业务文档。`,valueFrom:"详情直接展示返回值，按会员类型换成文案。",display:`有值显示文案。
空值显示「--」。
这一块的页面标题是「基本信息」。`,interaction:"无点击去向。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。对不上时显示原来的数值。",note:"与会员列表「会员类型」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"merchantName",name:"来源商户",meaning:`从商户端充值提现页面的钱包通道激活进行注册，记录首次激活商户名称作为来源商户。
后续其他商户端激活仅做账号信息关联。`,valueFrom:"详情直接展示 merchantName。",display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:"与会员列表「来源商户」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"详情直接展示 memberAccount。",display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:"与会员列表「会员账号」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"id",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"详情直接展示 id。",display:`空值显示「--」。
这里已经在详情里，不再做成链接，也没有复制图标。`,interaction:"无点击去向。",enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"realName",name:"实名信息",meaning:"会员通过三方实名后显示会员姓名。",valueFrom:"详情直接展示 realName。",display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:`与会员列表「实名」同一口径。
页面标签是「实名信息」。`},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"mobileNumber",name:"手机号码",meaning:`会员记录中的手机号。
历史上会员可绑定手机号码，后来该功能取消。
此字段为废弃字段但为隐藏。`,valueFrom:"详情直接展示 mobileNumber。",display:`空值显示「--」。
详情里这一项是展开的。`,interaction:"无点击去向。",enumText:"",note:`列表核定曾写这一列废弃并隐藏。详情当前仍展示。
与会员列表「手机号码」同一口径。`},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"status",name:"账号状态",meaning:`会员账号的启用状态。
与买入、卖出开关分开显示。`,valueFrom:"用 status 换成文案。",display:`0 显示「禁用」，1 显示「启用」。
其他值，包括空，显示「--」。`,interaction:"无点击去向。",enumText:"0 禁用；1 启用。",note:`列表上除字符串 0 以外都显示启用。详情只认 0 和 1。
与会员列表「账号状态」同一口径。`},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"merchantName、externalMemberId",name:"商户/ID",meaning:"关联商户名称和该商户侧会员 ID。页面格式为「商户名称/商户侧会员ID」。多商户时选取绑定列表首条，也就是来源商户。",valueFrom:`页面把详情上的 merchantName 和 externalMemberId 用 / 拼在一起。
不是打开详情时再从绑定列表里取第一条。`,display:"任一侧为空，该侧显示「--」。",interaction:"无点击去向。",enumText:"",note:`核定写「商户侧 ID 取绑定列表首条，多商户时同样选取首条（即来源商户）」。
页面用的是详情里已经带好的来源商户名和 externalMemberId。`},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"countOfMerchant",name:"激活商户数",meaning:`承接「来源商户」之后，其他商户端的激活关系记录。
表示会员已激活的商户数量。`,valueFrom:"详情直接展示 countOfMerchant。",display:"空值显示 0，不是「--」。普通文本。",interaction:"无点击去向。列表上不等于 0 可以打开商户列表，详情这里不能点。",enumText:"",note:"与会员列表「激活商户数」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"registerTime",name:"注册时间",meaning:"会员注册生成账号的时间。",valueFrom:`详情直接展示 registerTime。
单元格不再格式化，也没有写死时区。`,display:"按返回值原样显示。空值显示「--」。",interaction:"无点击去向。",enumText:"",note:"与会员列表「注册时间」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"registerIp",name:"注册IP",meaning:"账号注册事件记录的 IP。",valueFrom:`详情直接展示 registerIp。
取值：注册时客户端返回。`,display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"registerDevice",name:"注册设备",meaning:`注册时记录的终端、系统或浏览器信息。
展示精度需技术侧确认。`,valueFrom:`详情直接展示 registerDevice。
页面不截断、不换成固定设备名。`,display:"按返回值原样显示。空值显示「--」。",interaction:"无点击去向。",enumText:"iphone，android",note:"页面没有设备精度规则。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"firstLoginTime",name:"首次登录时间",meaning:"仅取值首次登录成功时间。",valueFrom:`详情直接展示 firstLoginTime。
页面不在这里判断这次是不是登录成功。`,display:"按返回值原样显示。空值显示「--」。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"firstLoginIp",name:"首次登录IP",meaning:"首次登录事件对应的 IP。与注册 IP 分别记录。",valueFrom:"详情直接展示 firstLoginIp，和 registerIp 是两个字段。",display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"merchantMemberIp",name:"商户会员IP",meaning:"与商户侧会员活动相关的 IP。",valueFrom:`详情直接展示 merchantMemberIp。
页面没有写这条 IP 取自绑定、激活还是登录。`,display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:"原列仍写「取绑定、激活或登录事件中的哪一个 IP 待确认」。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"walletAddress",name:"钱包地址",meaning:"会员资料中展示的钱包地址。收款信息里另有 USDT 收款地址，不是这一个字段。",valueFrom:"详情直接展示 walletAddress。",display:"空值显示「--」。",interaction:"无点击去向。",enumText:"",note:"原列写「用途、网络和适用会员类型待确认」。页面没有写网络，也没有按会员类型隐藏。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"loginPwdUpdateTime",name:"会员登录密码 / 最后更改时间",meaning:"最近一次登录密码变更的时间。",valueFrom:`详情直接展示 loginPwdUpdateTime。
页面不区分这次更改是会员自己改的还是后台重置的。`,display:"标签是「最后更改时间」。空值显示「--」。",interaction:`旁边有「重置」。
确认框标题「重置登录密码」，正文「是否重置会员登录密码？」，红字「警告：重置后用户原来的密码将无法使用！」。
确定后提示「成功」，再弹出「密码重置成功」，展示「重置后的密码」，可复制。`,enumText:"",note:"不把页面里写死的登录密码当成规则。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"loginPwdUpdateName",name:"会员登录密码 / 操作人",meaning:"最近一次登录密码变更记录中的操作人。",valueFrom:"详情直接展示 loginPwdUpdateName。",display:"标签是「操作人」。空值显示「--」。",interaction:"重置入口见上一行。",enumText:"",note:"与上一行是同一条登录密码记录上的两个展示。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"payPwdCreateTime",name:"会员支付密码 / 首次添加时间",meaning:"支付密码首次设置的时间。",valueFrom:"详情直接展示 payPwdCreateTime。",display:`标签是「首次添加时间」。
空值显示「--」。
支付密码这一行没有操作人。`,interaction:`旁边有「重置」。
确认框标题「重置支付密码」，正文「是否重置支付密码？」，红字同样是「警告：重置后用户原来的密码将无法使用！」。
成功后的弹框与登录密码重置相同。`,enumText:"",note:"不把页面里写死的支付密码当成规则。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"payPwdUpdateTime",name:"会员支付密码 / 最后更改时间",meaning:"支付密码最近一次更改的时间。",valueFrom:"详情直接展示 payPwdUpdateTime。",display:"标签是「最后更改时间」。空值显示「--」。",interaction:"重置入口见上一行。",enumText:"",note:"首次添加时间和最后更改时间分两行展示。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"会员备注。",valueFrom:"按 | 拆开，再以「|」加换行放进文本框。",display:"多行文本框，只读。空值就是空框，不是「--」，也不是列表上的粉色标签。",interaction:"标题旁有编辑图标。点开「编辑备注」，保存成功提示「成功」，并刷新详情。",enumText:"",note:`核定写「原型默认只读，旁边有编辑图标」，与页面一致。
与会员列表「备注」同一口径。`},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"level",name:"用户等级",meaning:`系统记录的会员等级。
用户等级配置模块可新增和配置升级条件，会员满足条件后系统会自动更新等级。
页面展示当前等级。`,valueFrom:`用 level 换成 L0 到 L10。0 显示 L0。
只有空值才显示「--」。`,display:"等级写在「用户等级」标题旁边。",interaction:"无点击去向。",enumText:"0 L0；1 L1；2 L2；3 L3；4 L4；5 L5；6 L6；7 L7；8 L8；9 L9；10 L10。",note:"与会员列表「用户等级」同一口径。"},{position:"会员详情 · 会员信息 / 基本与安全",alsoOn:"",group:"",code:"beforeChange、afterChange、createTime",name:"等级变更记录",meaning:"等级变化前后的值及变更时间。",valueFrom:`当前等级下面逐条列出返回的变更记录。
页面不区分降级还是人工调整。`,display:`一行是「变更前→变更后」，旁边是变更时间。某一侧为空时那一侧空白，仍保留箭头。返回几条显示几条，不截成固定条数。
核定提到的样例是 L0→L1，页面没有写死这一条。`,interaction:"无点击去向。",enumText:"等级文案同用户等级。",note:"原列写「展示条数、降级和人工调整是否纳入待确认」。页面没有条数上限。"},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"页面计算。ARB 用 arbBalance、arbFrozenAmount、arbBiFrozenAmount；CPB 用 balance、frozenAmount、biFrozenAmount",name:"总余额",meaning:"各资金属性下的资金总额。按 ARB、CPB 展示。核定写与会员列表取值一致。",valueFrom:`页面自己加总。
ARB、CPB 各是可用、交易中、后台冻结三项相加。不含 USDT 折算余额，不含限制交易金额，不含欠费。
空的加数按 0。`,display:`写成「ARB 金额」「CPB 金额」。
千分位、两位小数。`,interaction:`金额本身不能点。
会员类型不是 NPC 会员（6）时，这一块下面有「人工上分」「人工下分」「冻结」「解冻」。`,enumText:"",note:"列表没有名为「总余额」的一列。详情公式是上面三项。原列还留着「其他锁定项是否纳入待确认」。"},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"arbBalance、balance",name:"可用余额",meaning:`按 ARB、CPB 展示。
核定写与会员列表取值一致。
字段释义仍写这两项参考列表「账户余额(ARB)」「账户余额(CPB)」。`,valueFrom:"ARB 展示 arbBalance，CPB 展示 balance。",display:"分两行，千分位、两位小数。",interaction:"无点击去向。",enumText:"",note:`这两个数就是列表的账户余额(ARB)、账户余额(CPB)。
列表另有汇总列「可用余额」，字段是 totalBalance。
原列仍写和那个汇总列的口径待确认。`},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"arbFrozenAmount、frozenAmount",name:"交易中金额",meaning:`存在进行中状态订单中的金额，会存到交易中的金额。
详情按 ARB、CPB 分开。`,valueFrom:`ARB 展示 arbFrozenAmount，CPB 展示 frozenAmount。
列表那一列是 totalFrozenAmount。`,display:"分两行，千分位、两位小数。",interaction:"无点击去向。",enumText:"",note:`原列写「计入的订单类型、状态和解锁时点待确认」。
与会员列表「交易中的金额」同一口径。`},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"transactionRestrictionsAmount",name:"限制交易金额",meaning:"受交易限制的资金金额。",valueFrom:"详情直接展示这一个数，不按 ARB、CPB 拆开。",display:"千分位、两位小数。空值或非数字显示 0.00。",interaction:"无点击去向。",enumText:"",note:`原列写「限制对象、来源、适用业务及与其他冻结项的关系待确认」。
列表里这一列当前不展示，详情仍展示。
总余额没有加上这一项。`},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"owedAmount",name:"欠费金额",meaning:`后台客服对非成功完结的买单操作补单上分，会对关联卖单做欠费下分处理。
如果卖家账户余额不足，则计入欠费金额，等待后续账户余额有新增余额的账变，再继续扣费。`,valueFrom:"详情直接展示 owedAmount。空按 0。",display:"单个金额，千分位、两位小数。",interaction:"无点击去向。",enumText:"",note:`核定写「原型显示单个金额」，与页面一致。
与会员列表「欠费金额」同一口径。`},{position:"会员详情 · 会员信息 / 资金账户",alsoOn:"",group:"",code:"arbBiFrozenAmount、biFrozenAmount",name:"后台冻结金额",meaning:`详情文案是「后台冻结金额」，参考列表「冻结余额」。
按 ARB、CPB 展示。核定写与会员列表取值一致。`,valueFrom:`ARB 展示 arbBiFrozenAmount，CPB 展示 biFrozenAmount。空按 0。
列表冻结余额列是 totalBiFrozenAmount。`,display:"分两行，千分位、两位小数。",interaction:"无点击去向。",enumText:"",note:"包含人工和非人工冻结"},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalBuyCount",name:"累计买入次数",meaning:`会员作为买方累计发起买入订单的笔数。
含所有状态的买入订单，发起生成订单即算。`,valueFrom:`详情直接展示 totalBuyCount。
页面不按状态再筛。`,display:"数字原样显示。空值显示 0。这一块的页面标题是「会员详细信息」，核定表叫交易统计。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalBuyAmount",name:"累计买入金额",meaning:`会员作为买方累计发起买入订单的金额之和。
含所有状态的买入订单，发起生成订单即算。`,valueFrom:"详情直接展示 totalBuyAmount。这里没有再做千分位。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:"列表上的买入金额会做成千分位、两位小数。详情这一格没有。"},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalBuySuccessCount",name:"买入成功次数",meaning:"同列表「买入次数」。",valueFrom:"详情直接展示 totalBuySuccessCount。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:"会员列表「买入次数」核定为买入成功的累计笔数，字段是 totalBuyCount。详情这一格是另一个字段 totalBuySuccessCount。原列还留着成功状态、补单、去重待确认。"},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalBuyBonus",name:"累计买入奖励",meaning:"含所有状态的买入订单，发起生成订单即算，账变类型为买入奖励。",valueFrom:"详情直接展示 totalBuyBonus。页面不在这里按订单状态或账变类型筛选。",display:"数字原样显示。空值显示 0。买入奖励、卖出奖励的编辑入口当前看不到。",interaction:"无点击去向。",enumText:"",note:"原列还写「是否含固定奖励、补发、冲销及单位待确认」。"},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"appealCount",name:"被申诉次数（买入区）",meaning:"初步理解为会员作为买方时被申诉的统计次数。",valueFrom:"买入区直接展示 appealCount。",display:"数字原样显示。空值显示 0。标签是「被申诉次数」。",interaction:"无点击去向。",enumText:"",note:"页面上买入区、卖出区用的是同一个 appealCount。"},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalSellCount",name:"累计卖出次数",meaning:`核定原文：会员作为卖方累计发起卖出订单的笔数。
含所有状态的卖出订单，发起生成订单即算。`,valueFrom:"详情直接展示 totalSellCount。页面不按状态再筛。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalSellAmount",name:"累计卖出金额",meaning:`核定原文：会员作为卖方累计发起卖出订单的金额之和。
含所有状态的卖出订单，发起生成订单即算。`,valueFrom:"详情直接展示 totalSellAmount。这里没有再做千分位。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalSellSuccessCount",name:"卖出成功次数",meaning:"同列表「卖出次数」。",valueFrom:"详情直接展示 totalSellSuccessCount。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:`会员列表「卖出次数」核定为卖出成功的累计笔数，字段是 totalSellCount。详情这一格是 totalSellSuccessCount。
原列还留着按母单或子单、部分成功是否计入待确认。`},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"totalSellBonus",name:"累计卖出奖励",meaning:"核定原文：含所有状态的卖出订单，发起生成订单即算，账变类型为卖出奖励。",valueFrom:"详情直接展示 totalSellBonus。页面不在这里按账变类型筛选。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 交易统计",alsoOn:"",group:"",code:"appealCount",name:"被申诉次数（卖出区）",meaning:"按订单的申诉状态统计，无重复申诉统计。",valueFrom:"卖出区展示的仍是 appealCount，与买入区同一个值。页面不按申诉状态再筛。",display:"数字原样显示。空值显示 0。",interaction:"无点击去向。",enumText:"",note:"核定口径是按申诉状态、且不重复统计。页面没有分成买卖两个数。"},{position:"会员详情 · 会员信息 / 最后3次买入信息",alsoOn:"",group:"",code:"createTime",name:"买入时间",meaning:"该笔买入订单记录的撮合时间。",valueFrom:"最近买入记录里的 createTime。页面没有把这个时间标成「撮合时间」。",display:"单行省略，悬停看全文。标题写「最后3次买入信息」。页面把返回的记录全部列出，没有再截成 3 条。",interaction:"悬停看全文。不能点进订单。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次买入信息",alsoOn:"",group:"",code:"actualAmount",name:"买入金额",meaning:"该笔买入订单记录的订单金额。",valueFrom:"直接展示该条记录的 actualAmount。不是上面的累计买入金额。",display:"原样显示，不做千分位。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次买入信息",alsoOn:"",group:"",code:"matchMemberId",name:"交易会员ID",meaning:"买入交易对手的会员 ID。",valueFrom:"直接展示该条记录的 matchMemberId。",display:"原样显示。",interaction:"无点击去向。不能点开对方会员。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次买入信息",alsoOn:"",group:"",code:"status",name:"状态",meaning:"该笔买入记录的状态。核定样例含已完成、已取消、申诉中。",valueFrom:"直接展示该条记录的 status。页面没有换成固定文案。",display:"返回什么显示什么。核定表样例：已完成、已取消、申诉中。这三句不是页面里的枚举。",interaction:"无点击去向。",enumText:"",note:"若返回的是状态码，这里会直接显示状态码。"},{position:"会员详情 · 会员信息 / 最后3次卖出信息",alsoOn:"",group:"",code:"createTime",name:"卖出时间",meaning:"该笔卖出订单记录的撮合时间。",valueFrom:"最近卖出记录里的 createTime。页面没有把这个时间标成「撮合时间」。",display:"单行省略，悬停看全文。标题写「最后3次卖出信息」。页面把返回的记录全部列出，没有再截成 3 条。",interaction:"悬停看全文。不能点进订单。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次卖出信息",alsoOn:"",group:"",code:"actualAmount",name:"卖出金额",meaning:"该笔卖出子订单记录的订单金额。",valueFrom:"直接展示该条记录的 actualAmount。不是累计卖出金额。",display:"原样显示，不做千分位。",interaction:"无点击去向。",enumText:"",note:"核定写的是子订单金额。页面字段名看不出母单还是子单。"},{position:"会员详情 · 会员信息 / 最后3次卖出信息",alsoOn:"",group:"",code:"matchMemberId",name:"交易会员ID",meaning:"卖出交易对手的会员 ID。",valueFrom:"直接展示该条记录的 matchMemberId。",display:"原样显示。",interaction:"无点击去向。",enumText:"",note:"与买入区同名，各自来自卖出记录、买入记录。"},{position:"会员详情 · 会员信息 / 最后3次卖出信息",alsoOn:"",group:"",code:"status",name:"状态",meaning:"该笔卖出子订单记录的订单状态。",valueFrom:"直接展示该条记录的 status。页面没有换成固定文案，也没有标明子订单。",display:"返回什么显示什么。",interaction:"无点击去向。",enumText:"",note:"页面没有卖出状态枚举表。"},{position:"会员详情 · 会员信息 / 最后3次登录信息",alsoOn:"",group:"",code:"createTime",name:"登录日期",meaning:"该次登录记录的时间。",valueFrom:"最近登录记录里的 createTime。",display:`按返回值原样显示。
标题写「最后3次登录信息」。
页面把返回的记录全部列出，没有再截成 3 条。
标签是「登录日期」，字段仍是完整时间。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次登录信息",alsoOn:"",group:"",code:"ip",name:"IP",meaning:"该次登录的来源 IP。",valueFrom:"直接展示该条记录的 ip。",display:"过长时省略，悬停看全文。",interaction:"悬停看全文。",enumText:"",note:""},{position:"会员详情 · 会员信息 / 最后3次登录信息",alsoOn:"",group:"",code:"count",name:"同ip用户数",meaning:"满足同 IP 条件的关联会员数。统计窗口、去重和是否含当前会员待确认。",valueFrom:"直接展示该条登录记录的 count。页面不计算同 IP 人数。",display:"原样显示。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"merchantOrder",name:"商户订单号",meaning:"商户侧用于识别对应业务的订单号。",valueFrom:"列表直接展示 merchantOrder。",display:`有值时单行省略，悬停看全文。
无关联显示「-」。
表头不可排序。`,interaction:"悬停看全文。不能点进订单。",enumText:"",note:""},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"orderNo",name:"平台订单号",meaning:"展示母订单号。",valueFrom:`列表直接展示 orderNo。
页面没有把单号标成母订单。`,display:`原样显示。没有空值「-」。
核定表原示例：C2C2026111816180000296。
表头不可排序。`,interaction:"无点击去向。",enumText:"",note:"原列还写「不同交易类型具体对应何种单据待确认」。核定备注已写成展示母订单号。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"changeType",name:"交易类型",meaning:`触发该条余额变化的业务分类。
核定认为这里应该叫「账变类型」`,valueFrom:"用 changeType 换成文案。对不上时显示原来的数值。",display:"页面列名仍是「交易类型」。表头不可排序。",interaction:"无点击去向。",enumText:"1 买入；2 卖出；3 USDT买入；4 人工上分；5 冻结；6 解冻；7 人工下分；8 买入奖励；9 卖出奖励；10 卖单金额退回；11 支付；12 到账；13 金额错误退回；14 任务奖励；17 余额退回；18 买入返佣；19 卖出返佣；20 USDT卖出；21 USDT买入失败退回；22 USDT买入奖励；23 欠费下分；24 奖励卡卖出；25 奖励卡退回；26 奖励卡冻结；27 奖励卡解冻；28 欠费下分退回；29 系统冻结；30 额外奖励；31 单笔买入固定奖励；32 单笔卖出固定奖励。没有 15、16。",note:"核定点名的是前面 12 种。页面下拉和列表还有后面这些类型。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"fundType",name:"资金属性",meaning:"本次账变归属的资金属性。",valueFrom:`1 显示 ARB，2 显示 CPB，3 显示 ARB/CPB。
其他有值时显示原值。`,display:"空值显示「-」。3 仍是一行，不拆成两行。表头不可排序。",interaction:"无点击去向。",enumText:"1 ARB；2 CPB；3 ARB/CPB。",note:"原列写「组合属性是否单行合并记录待确认」。页面上就是一行「ARB/CPB」。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"payType",name:"收款类型",meaning:"用户用来收款的方式：UPI 和 BANK。",valueFrom:"用 payType 换成页面文案。没有值时显示「-」。",display:"空值显示「-」。表头不可排序。",interaction:"无点击去向。",enumText:"1 印度银行卡；2 印度USDT；3 印度upi；5 银行卡/UPI。",note:"核定写的是 UPI 和 BANK。页面上没有这两个词，用的是上面四项文案。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"beforeChange",name:"账变前金额",meaning:"取值可用余额。",valueFrom:`列表展示 beforeChange。
拉列表后做千分位。
页面没有把列名改成「可用余额」。`,display:`千分位，不强制两位小数。
空值或非数字显示 0。
表底「本页合计」「总计」加在这一列，那两格是千分位、两位小数，红色。
表头不可排序。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"amountChange",name:"账变金额",meaning:`本次账变的带符号变动额。
核定样例为增加为正、扣减为负。`,valueFrom:`列表展示 amountChange。
页面不另外加上正号。`,display:`千分位，不强制两位小数。
空值或非数字显示 0。
表底合计加在这一列，两位小数，红色。`,interaction:"无点击去向。",enumText:"",note:"页面没有用颜色区分正负。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"afterChange",name:"账变后金额",meaning:`本次账变发生后对应资金属性下的余额。
核定样例满足「账变前金额＋账变金额＝账变后金额」。`,valueFrom:`列表展示 afterChange。
页面不用前金额加变动额再算一遍。`,display:`千分位，不强制两位小数。
空值或非数字显示 0。
表底合计加在这一列，两位小数，红色。`,interaction:"无点击去向。",enumText:"",note:"等式是核定样例，页面不校验。原列还留着组合属性及舍入规则待确认。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"createTime",name:"账变时间",meaning:"本次账变的记录时间。",valueFrom:`列表直接展示 createTime。
不再格式化，也没有写死时区。`,display:`按返回值原样显示。
核定写格式为年-月-日 时:分:秒，时区待确认。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"updateBy",name:"操作人",meaning:`触发账变的系统或后台操作者。
核定样例有系统标识及后台账号。`,valueFrom:"列表直接展示 updateBy。",display:"原样显示。没有空值「-」。",interaction:"无点击去向。",enumText:"",note:"系统标识、后台账号是核定样例，页面没有操作人枚举。"},{position:"会员详情 · 账变记录 / 列表字段",alsoOn:"",group:"",code:"remark",name:"备注",meaning:`解释本条账变的原因或附加信息。
与会员资料的备注分别记录。`,valueFrom:"列表直接展示 remark。不按 | 拆成标签。",display:`有值时单行省略，悬停看全文。
空值留空，不是「-」。`,interaction:"悬停看全文。",enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"bankCode",name:"银行名称",meaning:"收款方式关联的银行。",valueFrom:`卡片直接展示 bankCode。
看到的是编码，不是另查的银行中文名。
会员在客户端添加。
客服在后台手动添加或修改。`,display:`空值显示「-」。
只在 KYC 卡（类型 3）上出现。
添加银行卡的入口当前看不到。`,interaction:`修改时银行名称必选，选项文字就是编码本身。
卡片上的日志、禁用、删除写在「状态」一行。`,enumText:"选项随 KYC 银行编码列表变化，页面没有写死银行名单。",note:""},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI 收款标识。",valueFrom:`卡片直接展示 upiId。
会员在客户端添加。
客服在后台手动添加或修改。`,display:"空值显示「-」。",interaction:"修改时必填。格式须为「字母数字等@域名」，否则提示「UPI ID 格式不正确」。",enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"mobileNumber",name:"手机号码",meaning:"该银行或 KYC 收款方式关联的手机号。与会员资料里的手机号不是同一个对象。",valueFrom:`卡片直接展示 mobileNumber。 
会员在客户端添加。客服在后台手动添加或修改。`,display:"空值显示「-」。",interaction:`修改时填在表单的账号栏，标签仍是「手机号码」，不是必填。
点「日志」时，连同银行编码一起带进 KYC 连接日志。`,enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"collectedStatus",name:"状态",meaning:"收款方式的启用、禁用状态。KYC 连接变化另在日志中体现。",valueFrom:"等于 1 为启用，否则为禁用。",display:"启用为绿色点、「启用」。其余为红色点、「禁用」。",interaction:`卡片底部：
1 「日志」：打开全屏「KYC连接日志」，带上这张卡的银行编码和手机号。
2 「修改」：没有 kycId 时按钮不可用。
3 启用时按钮是「禁用」。点开后必选「请选择禁用时限」，备注必填，最多 200 字。备注空时提示「请输入备注」。默认时限是「当天24:00后解禁」。确认后提示「成功」。
4 禁用时按钮是「启用」。弹框只要求备注。
5 「删除」：确认文案「确定要删除吗?」。删除成功提示「删除成功」。`,enumText:"展示：1 启用，其他禁用。禁用时限：0 永久封禁；1 当天24:00后解禁；2 24小时后解禁；3 7天后解禁。",note:"连接和启用、禁用是两套状态。"},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"antCollectionLimit",name:"蚂蚁收款笔数上限",meaning:"平台参数配置中配置的值。",valueFrom:`卡片不显示这个配置数字。
只根据 antCollectionLimit 改标签颜色。`,display:`文字固定为「蚂蚁收款笔数上限」。
等于 1 时红点，否则绿点。
每张 KYC 卡都有这个标签。`,interaction:"无点击去向。",enumText:"页面只区分等于 1 和其他值，没有写成「已达上限」。",note:"原列还写笔数阈值、统计窗口、达到上限后的效果待确认。卡片上看不到配置值。"},{position:"会员详情 · 收款信息 / KYC 卡片",alsoOn:"",group:"",code:"collectedAmount、collectedNumber",name:"已收款金额/次数",meaning:"同张收款卡片的收款金额及笔数，按「金额/次数」显示。",valueFrom:"拼成「金额/次数」。空的一侧按 0。",display:`空时显示 0/0。不做千分位。
USDT 卡片上这一行不显示。`,interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 收款信息 / USDT 卡片",alsoOn:"",group:"",code:"type",name:"收款方式",meaning:"此卡显示 USDT。",valueFrom:"有 USDT 收款记录时，页面把它标成类型 700，文案写死为 USDT。",display:"有记录才出现这张卡。",interaction:"卡片底部有「修改」「删除」。页头有「添加USDT收款信息」。删除确认文案「确定要删除吗?」。",enumText:"类型值是 700。",note:""},{position:"会员详情 · 收款信息 / USDT 卡片",alsoOn:"",group:"",code:"address",name:"USDT收款地址",meaning:"该会员收款信息里记录的 USDT 地址。",valueFrom:"卡片直接展示 address。",display:"空值显示「-」。",interaction:"添加或修改时地址必填。须是 T 开头、后面 33 位字母或数字，否则提示「请输入正确的USDT地址」。保存成功提示「成功」。",enumText:"",note:"会员资料里的钱包地址不是这个字段。"},{position:"会员详情 · 收款信息 / USDT 编辑表单",alsoOn:"",group:"",code:"无单独字段。表单上写死文案。",name:"网络",meaning:"收款地址所属的链网络。",valueFrom:"添加和编辑时固定显示 USDT-TRC20，不能改。",display:"只在添加、编辑弹框里出现，卡片上不显示网络。",interaction:"不能选择其他网络。",enumText:"页面只有 USDT-TRC20。",note:"原列写「支持网络和校验待确认」。当前网络不是下拉，就是这一项。地址校验见上一行。"},{position:"会员详情 · 收款信息 / KYC 日志 · 日志列表",alsoOn:"",group:"",code:"kycLinkStatusChangeType",name:"变更状态",meaning:"取值：连接、断连。",valueFrom:"用 kycLinkStatusChangeType 换成文案。",display:"1 为绿点。页面文案是「连接」「断开」。空值显示「-」。",interaction:"无点击去向。",enumText:"1 连接；2 断开。",note:"核定写「断连」。页面上的字是「断开」。"},{position:"会员详情 · 收款信息 / KYC 日志 · 日志列表",alsoOn:"",group:"",code:"kycLinkStatusChangeSource",name:"买卖行为",meaning:"取值：买入、卖出。",valueFrom:"用 kycLinkStatusChangeSource 换成文案。空或对不上显示「-」。",display:"页面显示「买方」或「卖方」。",interaction:"无点击去向。",enumText:"1 买方；2 卖方。",note:"核定写「买入、卖出」。页面文案是「买方、卖方」。查询项字段名是 changeSource。"},{position:"会员详情 · 收款信息 / KYC 日志 · 日志列表",alsoOn:"",group:"",code:"kycLinkStatusChangeReason",name:"变更原因",meaning:"触发这次连接变更的原因。",valueFrom:"日志页用下面这套换成文案。过长时省略，悬停看全文。空或对不上显示「-」。",display:"显示原因文案。",interaction:"悬停看全文。",enumText:"1 买入申诉；2 更换KYC（快提订单）；3 卖出申诉；4 继续撮合；5 发起卖出；6 Link KYC；7 买入确认到账；8 买入快提订单；9 添加KYC；10 买入失败申诉（快提订单）；11 同手机买卖互顶；12 KYC断连（流水异常）；13 KYC断连（流水空数据）；14 KYC断连（30分钟无操作）；15 KYC断连（人工禁用UPI）；20 自动续Token；21 KYC断连（系统风控）；22 KYC断连（Token失效）；23 KYC断连（Token刷新失败）；24 KYC断连（买方kyc断连）；26 买入失败申诉（ARUPI）；27 外部卖出订单，拉取卖方KYC流水；28 内部-卖方解禁UPI，连接KYC；30 会员自助解冻。",note:""},{position:"会员详情 · 收款信息 / KYC 日志 · 日志列表",alsoOn:"",group:"",code:"operationTime",name:"操作时间",meaning:"这条连接变更的记录时间。",valueFrom:"列表直接展示 operationTime。不再格式化，也没有写死时区。",display:"按返回值原样显示。空值显示「-」。",interaction:"无点击去向。",enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 日志 · 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 httpCode",name:"状态码",meaning:"展示银行交互返回。银行状态与本平台连接状态的映射待确认。",valueFrom:"一条日志可以有多段银行返回，每段显示自己的状态码。",display:"分组标题是「银行交互详情」。没有返回，或状态码为空，显示「-」。",interaction:"无点击去向。",enumText:"",note:"这一组四列都来自同一次银行返回，不是连接状态本身。"},{position:"会员详情 · 收款信息 / KYC 日志 · 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 responseBody",name:"响应体",meaning:"展示银行交互返回的内容。",valueFrom:"每段返回显示自己的响应体。",display:"有内容时单行省略，悬停看全文。没有则显示「-」。",interaction:"悬停看全文。",enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 日志 · 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 remark",name:"操作描述",meaning:"该次银行交互的处理说明。",valueFrom:"每段返回显示自己的说明。这不是会员备注，也不是账变备注。",display:"有内容时单行省略，悬停看全文。没有则显示「-」。",interaction:"悬停看全文。",enumText:"",note:""},{position:"会员详情 · 收款信息 / KYC 日志 · 银行交互详情",alsoOn:"",group:"",code:"restResults 里的 success",name:"状态",meaning:"取值：成功、失败。",valueFrom:"每段返回看是否等于 1。",display:"等于 1 为绿色标签「成功」，否则为红色标签「失败」。没有返回时显示「-」。",interaction:"无点击去向。",enumText:"1 成功；其他 失败。",note:"这是银行交互是否成功，不是收款卡的启用、禁用，也不是连接、断开。"}]},{title:"分组管理",file:"【已核对】分组管理-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","买入金额、买入次数、卖出金额、卖出次数的黄底都是：用于配置分组标签的触发标记或者更换。","权限选项页面没有写死，按权限列表返回的名称显示。","原表已另存为「分组管理-字段核定-原表.xlsx」。"],fields:[{position:"分组管理",alsoOn:"",group:"",code:"id",name:"分组ID",meaning:"分组记录的标识。",valueFrom:"列表直接展示 id。新增和编辑里没有这一项。",display:"原样显示。空值没有单独的「-」。",interaction:"不能点，不能复制。",enumText:"",note:"默认 20 条/页，可选 10、20、50、100，底部显示「一共 N 条」。本页没有查询。"},{position:"分组管理",alsoOn:"",group:"",code:"name",name:"分组名称",meaning:"分组的显示名称。",valueFrom:"列表和表单都用 name。",display:"原样显示。新增、编辑必填。没填时提示「请输入分组名称」。没有长度限制，也没有重名校验。",interaction:"点「新增」或「编辑」填写。提交成功提示「成功」。",enumText:"",note:""},{position:"分组管理",alsoOn:"",group:"",code:"memberCount",name:"会员人数",meaning:"归属该分组的会员数量。",valueFrom:"列表直接展示 memberCount。表单里没有这一项，页面不在这里重算。",display:"原样显示。空值没有单独的「-」。",interaction:"不能点。",enumText:"",note:"计入所有会员类型满足分组条件的情况、移组后何时刷新，页面没有写。"},{position:"分组管理",alsoOn:"",group:"",code:"buyAmount",name:"买入金额",meaning:"用于配置分组标签的触发标记或者更换。账号需要满足多少成功交易的买入金额。",valueFrom:"列表和表单都用 buyAmount。页面不在这里统计会员的买入金额，也不做阈值比较。",display:"列表带货币符号，固定两位小数。没有另设货币时，符号是 ARB。新增默认 0，可改，最小 0，最多两位小数。不是必填。",interaction:"在新增、编辑里填写。",enumText:"",note:"统计周期、达到多少才换组，页面没有写。"},{position:"分组管理",alsoOn:"",group:"",code:"buyCount",name:"买入次数",meaning:"用于配置分组标签的触发标记或者更换。账号需要满足多少成功交易的买入订单数。",valueFrom:"列表和表单都用 buyCount。页面不在这里数订单。",display:"列表原样显示。新增默认 0，最小 0，只能填整数。不是必填。",interaction:"在新增、编辑里填写。",enumText:"",note:"统计周期、达到多少才换组，页面没有写。"},{position:"分组管理",alsoOn:"",group:"",code:"sellAmount",name:"卖出金额",meaning:"用于配置分组标签的触发标记或者更换。账号需要满足多少成功交易的卖出金额。",valueFrom:"列表和表单都用 sellAmount。页面不在这里统计卖出金额。",display:"列表带货币符号，固定两位小数。没有另设货币时，符号是 ARB。新增默认 0，可改，最小 0，最多两位小数。不是必填。",interaction:"在新增、编辑里填写。",enumText:"",note:"统计周期、母单还是子单，页面没有写。"},{position:"分组管理",alsoOn:"",group:"",code:"sellCount",name:"卖出次数",meaning:"用于配置分组标签的触发标记或者更换。账号需要满足多少成功交易的卖出子订单数。",valueFrom:"列表和表单都用 sellCount。页面不在这里数订单。",display:"列表原样显示。新增默认 0，最小 0，只能填整数。不是必填。",interaction:"在新增、编辑里填写。",enumText:"",note:"统计周期、达到多少才换组，页面没有写。"},{position:"分组管理 / 新增、编辑",alsoOn:"",group:"",code:"authList",name:"权限设置",meaning:"分组的业务权限配置。",valueFrom:"只在新增、编辑里出现，列表不展示。保存时按所勾选项提交。编辑时把已保存的内容拆开回填。",display:"新增默认全部不勾。不是必填。",interaction:"勾选后点「提交」。点「删除」先确认「请确认是否删除」，说明是「删除后无法恢复请谨慎处理！」，确认后删除，成功提示「成功」。",enumText:"页面没有写死选项，名称和编码由权限列表返回。当前这套返回是：buy 买入；sell 卖出；withdraw 提现；recharge 充值。",note:"生效到全部会员类型。"}]},{title:"实名认证",file:"【已核对】实名认证-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","认证状态：1 已认证，2 未认证，3 手动认证。只有未认证可以编辑，编辑时只能改成手动认证。","原表已另存为「实名认证-字段核定-原表.xlsx」。"],fields:[{position:"实名认证",alsoOn:"",group:"",code:"id；查询 memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表展示的是 id。查询框交给 memberId。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID」。",enumText:"",note:`默认 20 条/页，可选 10、20、50、100。
与会员列表「会员ID」同一口径。
列表展示的是 id，查询用 memberId。`},{position:"实名认证",alsoOn:"",group:"",code:"authenticationStatus",name:"认证状态",meaning:`未实名或者提交实名后未通过，即为未认证。
通过后台手动通过认证，即手动认证。
通过三方通过认证，即已认证。`,valueFrom:"列表、查询、编辑用的都是 authenticationStatus。实名对接三方这件事，页面没有另写。",display:"列表标题是「认证状态」。查询提示是「选择状态」。状态是 0 时，列表这一格没有文案。",interaction:"查询可选已认证、未认证、手动认证，可清空。只有状态是「未认证」时，「编辑」可以点。打开后状态下拉只有「手动认证」能选，已认证、未认证是灰的。五项都填上，「保存」才可以点。保存成功提示「成功」。另有「解除」，先确认「请确认是否删除」，确认后清掉这条实名。",enumText:"1 已认证；2 未认证；3 手动认证。列表另有 0，没有文案。",note:"编辑按钮按字符串 2 判断未认证。页面注释写：未认证打开时表单是空的，提交后由接口落成手动认证。"},{position:"实名认证",alsoOn:"",group:"",code:"realName",name:"实名姓名",meaning:"会员通过三方实名后显示会员姓名。",valueFrom:"列表、实名详情、编辑都用 realName。未认证点编辑时，这一项先被清空。",display:"列表标题是「实名姓名」。详情和编辑标题是「姓名」。过长时省略，悬停看全文。空着就是空白，不是「-」。编辑标了红星。",interaction:"悬停看全文。点「查看」进实名详情。编辑里填写。",enumText:"",note:`与会员列表「实名」同一口径。
本页列表列名是「实名姓名」，详情和编辑标题是「姓名」。`},{position:"实名认证",alsoOn:"",group:"",code:"idCardNumber",name:"证件号码",meaning:"会员在客户端提交实名资料时的会员身份证号码，未提交则为空。",valueFrom:"列表、查询、详情、编辑都用 idCardNumber。未认证点编辑时先清空。",display:"原样显示，没有打码。过长时省略，悬停看全文。空着就是空白。编辑标了红星。",interaction:"查询提示「请输入证件号码」。悬停看全文。",enumText:"",note:"格式、是否唯一、谁能看全号，页面没有写。"},{position:"实名认证 / 实名详情、编辑",alsoOn:"",group:"",code:"idCardImage",name:"证件照片",meaning:"会员在客户端提交实名资料时的会员证件照片，未提交则为空。",valueFrom:"详情和编辑用 idCardImage。列表不展示。未认证点编辑时先清空。",display:"详情标题是「实名详情」。有证件照片时才出现照片区，点击图片可放大。图片打不开时显示占位图。编辑标了红星，没传不能保存。",interaction:"点「查看」看图。编辑里上传。",enumText:"",note:"没有证件照片时，人脸照片那一块也不显示。格式和大小，页面没有写。"},{position:"实名认证 / 实名详情、编辑",alsoOn:"",group:"",code:"facePhoto",name:"人脸照片",meaning:"会员在客户端提交实名资料时的会员自拍照片，未提交则为空。",valueFrom:"详情和编辑用 facePhoto。列表不展示。未认证点编辑时先清空。",display:"和证件照片在同一块。有证件照片时才显示，点击图片可放大。编辑标了红星，没传不能保存。",interaction:"点「查看」看图。编辑里上传。",enumText:"",note:"人工上传不需要三方核验。"},{position:"实名认证",alsoOn:"",group:"",code:"realNameVerificationTime",name:"认证时间",meaning:"通过认证的时间，包含已认证和手动认证类型。",valueFrom:"列表和实名详情直接展示 realNameVerificationTime。编辑里没有这一项。页面不按状态把时间藏起来。",display:"按返回值原样显示。空着就是空白，不是「-」。没有查询。",interaction:"点「查看」时，详情里再显示一次。",enumText:"",note:"取的是通过时间。"},{position:"实名认证",alsoOn:"",group:"",code:"verificationBy",name:"手动认证人员",meaning:"后台操作手动认证的账号名称。",valueFrom:"列表直接展示 verificationBy。没有查询，详情里也不显示。",display:"原样显示。空着就是空白，不是「-」。",interaction:"无点击去向。",enumText:"",note:"已认证时会不会显示 system，页面没有写死，返回什么显示什么。"}]},{title:"手动操作记录",file:"【已核对】手动操作记录-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","操作类型只有上分、下分、冻结、解冻。","原表已另存为「手动操作记录-字段核定-原表.xlsx」。"],fields:[{position:"手动操作记录",alsoOn:"",group:"",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 memberId。没有查询。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。",enumText:"",note:`打开详情时用的是这一列的会员 ID。默认 20 条/页，可选 10、20、50、100。
与会员列表「会员ID」同一口径。`},{position:"手动操作记录",alsoOn:"",group:"",code:"opType",name:"操作类型",meaning:"该页面仅记录客服在后台会员详情里面操作上分、下分、解冻、冻结 4 个操作项的操作记录。",valueFrom:"列表和查询用同一套 opType。对不上时这一格是空白。",display:"按下面四项显示。",interaction:"查询提示「请选择操作类型」，可清空。",enumText:"1 上分；2 下分；3 冻结；4 解冻。",note:"后续有待优化提升，因为手动可以操作的类目不止这 4 个。该操作记录也可能和后台系统管理里面的操作记录重复。"},{position:"手动操作记录",alsoOn:"",group:"",code:"amount",name:"操作金额",meaning:"本次操作展示的金额。",valueFrom:"列表直接展示 amount。页面不在这里区分资金属性，也不把下分改成负数。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。表头可升序、降序。",interaction:"点表头后按这一列重新查询。",enumText:"",note:"单位和补偿口径，页面没有写。"},{position:"手动操作记录",alsoOn:"",group:"",code:"createBy",name:"操作人",meaning:"后台操作人员账号。",valueFrom:"列表直接展示 createBy。查询把输入原样提交。",display:"原样显示。空值没有单独的「-」。",interaction:"查询提示「请输入操作人」。不能点开账号。",enumText:"",note:"账号改名或删除后显示什么，页面没有写。"},{position:"手动操作记录",alsoOn:"",group:"",code:"updateTime；查询 startTime、endTime",name:"操作时间",meaning:"本次人工操作的日志时间。",valueFrom:"列表格子展示 updateTime。查询用 startTime、endTime。页面没有写它和账变时间是不是同一个时间。",display:"按返回值原样显示。空值没有单独的「-」。第一次打开时，起止预填当天 00:00:00 到 23:59:59。点「重置」后清空。",interaction:"选定后点「搜索」。",enumText:"",note:"当天起止优先用已保存的服务器时间，否则用印度时间。列表里的时间不再按时区改写。"},{position:"手动操作记录",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"本次操作的说明。",valueFrom:`列表直接展示 remark。
客服在后台会员详情操作时填入的备注信息。`,display:"过长时单行省略，悬停看全文。空着就是空白。",interaction:"悬停看全文。",enumText:"",note:""}]},{title:"蚂蚁层级列表",file:"【已核对】蚂蚁层级列表-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","点「展开」打开层级弹窗，列和列表大部分相同。弹窗里的「分组」会跳到返佣记录，不打开分组表单。","转化方式第 4 项页面文案是「会员邀请」。","原表已另存为「蚂蚁层级列表-字段核定-原表.xlsx」。"],fields:[{position:"蚂蚁层级列表",alsoOn:"",group:"",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表和点「展开」后的层级弹窗都展示 memberId。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID」。层级弹窗标题就是当前这个会员 ID，里面的会员 ID 同样可点、可复制。",enumText:"",note:`默认 20 条/页，可选 10、20、50、100。
与会员列表「会员ID」同一口径。`},{position:"蚂蚁层级列表",alsoOn:"",group:"",code:"lastLoginTime",name:"最后登录时间",meaning:"最近一次登录的显示时间。",valueFrom:"列表直接展示 lastLoginTime，不再改格式。层级弹窗没有这一列。",display:"空值显示「-」。没有查询。",interaction:"无点击去向。",enumText:"",note:"没登录过、用哪个时区，页面没有写。"},{position:"蚂蚁层级列表",alsoOn:"",group:"",code:"notLoginDays",name:"未登录天数",meaning:"距离最后一次登录的天数。",valueFrom:"列表按 notLoginDays 显示。页面不在这里用最后登录时间重算天数。",display:"文案是「N 天未登录」。没有天数时按 0，显示「0 天未登录」。大于 10 天为红色；正好 10 天为橙红；7 到 9 天为橙色；3 到 6 天为褐色；不到 3 天不改颜色。表头可升序、降序。",interaction:"点表头后按这一列重新查询。查询提示「请选择未登录天数」。下拉没有单独的清空，点「重置」会清掉。",enumText:"查询：3 为「3 天未登录」；7 为「7 天未登录」；10 为「10 天未登录」；-1 为「超过10天未登录」。",note:"颜色只看返回的天数，和查询里的四项不是同一套文案。"},{position:"蚂蚁层级列表",alsoOn:"",group:"",code:"invitationCode",name:"邀请码",meaning:"会员成为蚂蚁会员时，系统自动生成的邀请码。其实每个会员类型系统都有生成，只是业务上只有蚂蚁会员提现了出来。",valueFrom:"列表直接展示 invitationCode。页面不在这里生成邀请码。",display:"有值时可复制，复制成功提示 copy success。过长时省略，悬停看全文，悬停里也能复制。空值显示「-」。",interaction:"查询提示「请输入邀请码」。",enumText:"",note:"邀请码具有系统唯一性。"},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"memberAccount",name:"注册手机号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"列表和层级弹窗直接展示 memberAccount。没有查询。",display:"原样显示。空值没有单独的「-」，也不能复制。",interaction:"无点击去向。",enumText:"",note:`同会员账号是同一个号、目前没有做加密显示处理。
与会员列表「会员账号」同一口径。
本页列名是「注册手机号」。`},{position:"蚂蚁层级列表、层级弹窗、分组表单",alsoOn:"",group:"",code:"antLevelGroup",name:"用户分组",meaning:"当前会员在本页显示的分组。",valueFrom:"列表和层级弹窗按 antLevelGroup 换成文案。对不上时显示原来的数值。空值显示「-」。",display:"分组表单标题是「设置用户分组」。表单里没有「未分组」。没选就点保存，提示「请输入用户分组」。保存成功提示「设置成功」。",interaction:"列表行上点「分组」打开表单。查询提示「请选择用户分组」。层级弹窗里的「分组」按钮不打开这个表单，会跳到返佣记录页。",enumText:"0 未分组；1 潜在蚂蚁；2 低度活跃；3 中度活跃；4 高度活跃。",note:"和会员列表里的分组是同一套。"},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"antUpperLevelId",name:"上级ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表和层级弹窗直接展示 antUpperLevelId。页面不写这是不是永远为直接上级。",display:"有值时是蓝色链接，旁边可复制，复制成功提示 copy success。没有上级时显示「-」。",interaction:"点击打开这个上级的会员详情。没有上级查询。",enumText:"",note:`与会员列表「会员ID」同一口径。
本页列名是「上级ID」。`},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"agentLevel",name:"层级",meaning:"会员在蚂蚁层级关系中的层数。",valueFrom:"列表和层级弹窗在数字前加 L。查询把输入的数字交给 agentLevel。",display:"例如返回 0 显示 L0，返回 2 显示 L2。查询框前面固定一个 L，提示「请输入层级」。没有最小、最大值。",interaction:"输入数字后点「搜索」。层级弹窗里的层级筛选是收起的，不能查。",enumText:"",note:`返佣记录里的「代理1级、代理2级」和这里的 L 加数字没有换算。
LO-LN，无上限限制。`},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"directSubordinateCount",name:"直属下级",meaning:"该会员直接邀请的定义为直属下级，下级邀请的会员不计入。",valueFrom:"列表和层级弹窗直接展示 directSubordinateCount。页面不在这里数邀请人数。",display:"原样显示。表头可升序、降序。空值没有单独的「-」。",interaction:"点表头后按这一列重新查询。",enumText:"",note:"会员注册时填入的邀请码属于那个会员账号，即属于被谁直接要求，属于该账号的直属下级。"},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"allSubordinateCount",name:"全部下级",meaning:"该会员下级的总人数。",valueFrom:"列表和层级弹窗直接展示 allSubordinateCount。页面不把直属人数和间接人数相加。",display:"原样显示。表头不能排序。空值没有单独的「-」。",interaction:"无点击去向。层级弹窗里，没有上级并且全部下级为 0 时，「展开」是灰的。",enumText:"核定备注为空。包不包括间接下级、会不会重复计，页面没有写。",note:""},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"totalCommissionAmount",name:"返佣金额",meaning:"列表展示的该会员返佣金额。",valueFrom:"列表和层级弹窗直接展示 totalCommissionAmount。页面不在这里按周期重算，也不改币种。",display:"有金额时是可点的链接。没有金额或为 0 时显示 0.00，并且不能点。没有千分位，没有货币符号。表头可升序、降序。",interaction:"点金额打开全屏返佣记录，会员 ID 锁定为这一行。点表头后按这一列重新查询。",enumText:"",note:"核定备注为空。统计周期、哪些状态计入、会不会冲销，页面没有写。"},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"createTime",name:"注册时间",meaning:"会员注册生成账号的时间。",valueFrom:"列表和层级弹窗直接展示 createTime，不再改格式。",display:"空值显示「-」。本页没有注册时间查询。",interaction:"无点击去向。",enumText:"",note:`核定备注为空。时区页面没有写。
与会员列表「注册时间」同一口径。`},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"antConversionTime；查询 startTime、endTime",name:"转化蚂蚁时间",meaning:"会员类型变为蚂蚁会员的触发时间。",valueFrom:"列表和层级弹窗直接展示 antConversionTime，不再改格式。页面不处理重复转化。",display:"空值显示「-」。查询标题是「转化蚂蚁时间」。第一次打开本页时，起止预填当天 00:00:00 到 23:59:59。点「重置」后清空。",interaction:"选定后点「搜索」。层级弹窗里的时间筛选是收起的。",enumText:"",note:"当天起止优先用已保存的服务器时间，否则用印度时间。列表里的时间不再按时区改写。"},{position:"蚂蚁层级列表、层级弹窗",alsoOn:"",group:"",code:"antConversionType；查询 conversionType",name:"转化方式",meaning:"会员账号的会员类型变更为蚂蚁会员的触发方式，合计4种，触发原因写在了备注说明",valueFrom:"列表、查询、层级弹窗用同一套转化方式。对不上时显示原来的数值。空值显示「-」。",display:"查询提示「请选择转化方式」。",interaction:"选定后点「搜索」。",enumText:"1 系统转化；2 用户申请；3 后台创建；4 会员邀请。",note:`系统转化：系统有一个自动转化的逻辑规则，触发后会变更会员账号的会员类型。具体逻辑看业务文档。
用户申请：会员从客户端实名认证后申请成为蚂蚁会员。
后台创建：后台创建账号的时候选择的会员类型是蚂蚁会员。
会员邀请：蚂蚁会员邀请注册的会员账号的会员类型统一为蚂蚁会员。`}]},{title:"账变记录",file:"【已核对】账变记录-字段核定.xlsx",notes:["这一份是独立菜单「账变记录」。会员详情里的账变记录是另一处，列更少，三个金额也不强制两位小数。","字段理解优先采用原表最后一列黄底备注。黄底为空时，字段理解只保留能从页面对上的含义。","原表其余列是参考。待确认的句子没有写成已经确定的规则。","交易类型枚举来自本页查询和列表共用的类型。没有 15、16。","原表已另存为「账变记录-字段核定-原表.xlsx」。"],fields:[{position:"账变记录",alsoOn:"",group:"",code:"mid；查询与商户会员ID、商户账号共用 obscureId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 mid。查询框把输入交给 obscureId，和商户会员ID、商户账号共用一个框。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。没有单独的空值「-」。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID/商户会员ID/商户账号」。",enumText:"",note:`核定备注为空。打开详情时，会员详情用的是这一列的会员 ID。
与会员列表「会员ID」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"memberId；查询共用 obscureId",name:"商户会员ID",meaning:"商户侧会员标识。",valueFrom:"列表直接展示 memberId。和会员ID、商户账号共用一个查询框。页面没有写按来源商户还是交易商户取值。",display:"普通文字。不能点，不能复制。空值没有单独的「-」。",interaction:"查询提示「请输入会员ID/商户会员ID/商户账号」。",enumText:"",note:"核定备注为空。原表写按来源商户或交易商户取值、多条绑定和无绑定待确认，页面没有写这些规则。"},{position:"账变记录",alsoOn:"",group:"",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"列表直接展示 memberAccount。这一列没有单独的查询框。",display:"过长时单行省略，悬停看全文。空值没有单独的「-」。",interaction:"悬停看全文。不能点开。",enumText:"",note:`核定备注为空。上面那个查询框第三段写的是「商户账号」，不是这一列的「会员账号」。
与会员列表「会员账号」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"merchantName",name:"来源商户",meaning:`从商户端充值提现页面的钱包通道激活进行注册，记录首次激活商户名称作为来源商户。
后续其他商户端激活仅做账号信息关联。`,valueFrom:"列表直接展示 merchantName。查询是下拉，选项是商户列表里的商户账号，选中后按商户账号查询。页面不在这里判断是不是首次激活。",display:"原样显示商户名称。空值没有单独的「-」。",interaction:"查询提示「请选择来源商户」，可搜索、可清空。",enumText:"",note:`核定备注为空。后续商户关联是否沿用首次记录，页面没有写。会员详情里的账变记录没有这一列。
与会员列表「来源商户」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"tradeMerchantName",name:"交易商户",meaning:"会员交易时登录的商户名称。",valueFrom:"列表直接展示 tradeMerchantName。没有单独的查询。",display:"表头「交易商户」旁有问号，悬停文案是「会员交易时登录的商户名称」。单元格原样显示。空值没有单独的「-」。",interaction:"问号悬停看说明。这一格不能点。",enumText:"",note:"核定备注为空。没有商户、历史商户变更怎么取值，页面没有写。会员详情里的账变记录没有这一列。"},{position:"账变记录",alsoOn:"",group:"",code:"strideMerchant",name:"跨商户交易?",meaning:"来源商户和交易商户不一致时，跨商户交易=是；一致时，跨商户交易=否。",valueFrom:"列表只展示返回的 strideMerchant，不在页面上比较两个商户名称。",display:"返回值等于 1 时，绿色「是」。其他值，包括空，都显示「否」。查询标题是「是否跨商户交易」。",interaction:"查询可选「是」或「否」，可清空。",enumText:"查询：1 是；0 否。列表：1 是；其他 否。",note:"名称是否一致是核定口径。页面不比较名称。两个商户名称相同仍显示「是」时，以返回值为准。会员详情里的账变记录没有这一列。"},{position:"账变记录",alsoOn:"",group:"",code:"orderNo；查询与商户订单号共用 obscureOrderNo",name:"平台订单号",meaning:"对应账户展示不同类型的平台订单号，如卖出展示母订单号，卖单金额退回展示卖出子单号，买入返佣展示买入订单号等，具体看帐变业务文档",valueFrom:"列表直接展示 orderNo。页面不在这里判断该显示撮合单号还是代收、代付单号。查询和商户订单号共用一个框。",display:"有号码时旁边可复制，复制成功提示 copy success。没有号码时这一格是空白，没有复制图标，也不是「-」。",interaction:"交易类型的值是字符串 5（冻结）或 6（解冻），并且订单号以 MC 开头时，订单号可点，打开「撮合」，并把这个单号带过去。其他情况不能点。查询提示「平台订单号/商户订单号」。",enumText:"",note:"帐变和展示的订单号对应关系，具体看帐变业务文档。"},{position:"账变记录",alsoOn:"",group:"",code:"merchantOrder；查询共用 obscureOrderNo",name:"商户订单号",meaning:"商户侧用于识别对应业务的订单号。",valueFrom:"列表直接展示 merchantOrder。和平台订单号共用一个查询框。页面不在这里区分是哪一侧生成的号码。",display:"有内容时单行省略，悬停看全文。没有号码时显示「-」。",interaction:"悬停看全文。查询提示「平台订单号/商户订单号」。",enumText:"",note:`哪些交易类型会有商户订单号，页面没有写。
与会员详情「商户订单号」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"changeType",name:"交易类型",meaning:`触发该条余额变化的业务分类。
核定认为这里应该叫「账变类型」。
账变对应的具体业务看产品或者业务文档。`,valueFrom:"列表和查询用同一套类型。对不上时按原值显示。",display:"列表标题是「交易类型」。查询提示是「请选择类型」。",interaction:"下拉选择后点「搜索」，可清空。",enumText:"1 买入；2 卖出；3 USDT买入；4 人工上分；5 冻结；6 解冻；7 人工下分；8 买入奖励；9 卖出奖励；10 卖单金额退回；11 支付；12 到账；13 金额错误退回；14 任务奖励；17 余额退回；18 买入返佣；19 卖出返佣；20 USDT卖出；21 USDT买入失败退回；22 USDT买入奖励；23 欠费下分；24 奖励卡卖出；25 奖励卡退回；26 奖励卡冻结；27 奖励卡解冻；28 欠费下分退回；29 系统冻结；30 额外奖励；31 单笔买入固定奖励；32 单笔卖出固定奖励。",note:`没有 15、16。各类型什么时候记一笔，页面没有写。
其实是帐变类型，这个名称不准确，后续等待更正。`},{position:"账变记录",alsoOn:"",group:"",code:"fundType",name:"资金属性",meaning:"本次账变归属的资金属性。",valueFrom:"列表直接按 fundType 换成下面的文字。",display:"没有值时显示「-」。有值但对不上 1、2、3 时，显示原来的数值。",interaction:"查询提示「请选择资金属性」，可清空。",enumText:"1 ARB；2 CPB；3 ARB/CPB。",note:"核定备注为空。页面没有 USDT-ARB 这一项。组合属性怎么拆，页面没有写。"},{position:"账变记录",alsoOn:"",group:"",code:"payType",name:"收款类型",meaning:"用户用来收款的方式：UPI 和 BANK。",valueFrom:"列表直接按 payType 换成文案。没有值时显示「-」。",display:"对不上时显示原来的数值。",interaction:"查询提示「请选择收款类型」，可清空。",enumText:"1 印度银行卡；2 印度USDT；3 印度upi；5 银行卡/UPI。",note:`核定备注为空。没有 4。哪些交易类型会空着，页面没有写。
与会员详情「收款类型」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"beforeChange；本页合计 beforeChangePageTotal；总计 beforeChangeTotal",name:"账变前金额",meaning:"取值可用余额。",valueFrom:"列表直接展示 beforeChange。页面不在这里用账变后金额倒推，也不校验「账变前金额＋账变金额＝账变后金额」。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。表头可升序、降序。表底红色「本页合计」「总计」，同样两位小数。",interaction:"点表头后按这一列重新查询。",enumText:"",note:`核定备注为空。单位名称页面没有写。会员详情里的账变记录，这三个金额是千分位，不强制两位小数。
与会员详情「账变前金额」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"amountChange；本页合计 amountChangePageTotal；总计 amountChangeTotal",name:"账变金额",meaning:`本次账变的带符号变动额。
核定样例为增加为正、扣减为负。`,valueFrom:"列表直接展示 amountChange。页面不在这里加正负号。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。负数按返回值显示负号。表头可升序、降序。表底红色「本页合计」「总计」。",interaction:"点表头后按这一列重新查询。",enumText:"",note:`核定备注为空。精度按页面固定两位小数。会员详情里的账变记录不强制两位小数。
与会员详情「账变金额」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"afterChange；本页合计 afterChangePageTotal；总计 afterChangeTotal",name:"账变后金额",meaning:`本次账变发生后对应资金属性下的余额。
核定样例满足「账变前金额＋账变金额＝账变后金额」。`,valueFrom:"列表直接展示 afterChange。页面不把账变前金额和账变金额相加。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。表头可升序、降序。表底红色「本页合计」「总计」。",interaction:"点表头后按这一列重新查询。",enumText:"",note:`核定备注为空。原表样例里三项能对上，页面没有做这个校验。
与会员详情「账变后金额」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"createTime；查询 createTimeStart、createTimeEnd",name:"账变时间",meaning:"本次账变的记录时间。",valueFrom:"列表直接展示 createTime，单元格不再改格式。",display:"按返回值原样显示。查询标题是「账变时间」。第一次打开本页时，起止预填当天 00:00:00 到 23:59:59。点「重置」后起止清空。",interaction:"选定时间后点「搜索」。",enumText:"",note:"当天起止优先用已保存的服务器时间，否则用印度时间。列表里的时间本身不再按时区改写。从别的页面带着单号进来时，不预填当天。默认 20 条/页，可选 10、20、50、100，底部显示「一共 N 条」。"},{position:"账变记录",alsoOn:"",group:"",code:"updateBy",name:"操作人",meaning:`触发账变的系统或后台操作者。
核定样例有系统标识及后台账号。`,valueFrom:"列表直接展示 updateBy。没有查询。",display:"原样显示。空值没有单独的「-」。",interaction:"无点击去向。",enumText:"",note:`核定备注为空。自动和人工怎么记，页面没有写，有字就原样显示。
与会员详情「操作人」同一口径。`},{position:"账变记录",alsoOn:"",group:"",code:"remark",name:"备注",meaning:`解释本条账变的原因或附加信息。
与会员资料的备注分别记录。`,valueFrom:"列表直接展示 remark。查询把输入原样提交。页面没有写精确还是模糊。",display:"过长时单行省略，悬停看全文。空值没有单独的「-」。",interaction:"查询提示「请输入备注」。悬停看全文。",enumText:"",note:`核定备注为空。备注由谁生成，页面没有写。
与会员详情账变记录「备注」同一口径。`}]},{title:"返佣记录",file:"【已核对】返佣记录-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","订单号的黄底写只会是买入订单号。页面同时有卖出返佣，订单号仍原样显示。","返佣类型列表是四个 Lv 文案，查询只有买入返佣、卖出返佣。","原表已另存为「返佣记录-字段核定-原表.xlsx」。"],fields:[{position:"返佣记录",alsoOn:"",group:"",code:"targetUserId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 targetUserId。从蚂蚁层级列表点金额进来时，查询框锁定为那个会员，不能改。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID」。",enumText:"",note:`默认 20 条/页，可选 10、20、50、100，底部显示「一共 N 条」。
与会员列表「会员ID」同一口径。
列表字段是 targetUserId。`},{position:"返佣记录",alsoOn:"",group:"",code:"sourceUserId",name:"下级会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接展示 sourceUserId。页面不判断是直接下级还是间接下级。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开这个下级会员的会员详情。本页没有下级会员 ID 的查询框。",enumText:"",note:`能够产生返佣的只有该会员的下级和下下级2个层级。其他更远的邀请层级关系不产生返佣
与会员列表「会员ID」同一口径。
本页列名是「下级会员ID」。`},{position:"返佣记录",alsoOn:"",group:"",code:"platformOrderNo",name:"订单号",meaning:"返佣只会出现在下级会员完成买入交易的时候。所以此处的订单号只会显示该笔返佣对应的买入订单号。",valueFrom:"列表直接展示 platformOrderNo。页面不在这里判断这是不是买入订单。",display:"普通文字。不能点，不能复制。空值没有单独的「-」。",interaction:"查询提示「请输入订单号」。",enumText:"",note:`查询里还可以选「卖出返佣」，列表也会出现「Lv1卖出返佣」「Lv2卖出返佣」。页面不把卖出返佣的订单号藏起来。
卖出返佣暂时在业务上不做。因为会员本来就是在不断的买入和卖出交易，返佣给到其中一个节点即可。`},{position:"返佣记录",alsoOn:"",group:"",code:"commissionAmount；本页合计 pageCommission；总计 totalCommission",name:"返佣金额",meaning:"该条记录展示的返佣金额。",valueFrom:"列表直接展示 commissionAmount。页面不改符号，也不另算精度。",display:"原样显示，没有千分位，没有固定两位小数，没有货币符号。表底红色「本页合计」「总计」，同样原样显示。",interaction:"无点击去向。",enumText:"",note:"核定备注为空。币种、入账或冲销，页面没有写。"},{position:"返佣记录",alsoOn:"",group:"",code:"commissionType；查询 tradeType",name:"返佣类型",meaning:"该条返佣的交易类别与代理层级组合。",valueFrom:"列表按 commissionType 换成下面四个文案。对不上时显示原来的数值。查询用的是另一个条件 tradeType，只有买入、卖出两项。",display:"列表标题是「返佣类型」。查询提示也是「请选择返佣类型」。",interaction:"查询选「买入返佣」或「卖出返佣」后点搜索，可清空。",enumText:"列表：1 Lv1买入返佣；2 Lv2买入返佣；3 Lv1卖出返佣；4 Lv2卖出返佣。查询：1 买入返佣；2 卖出返佣。",note:"这里其实不叫返佣类型，而应该交返佣层级"},{position:"返佣记录",alsoOn:"",group:"",code:"commissionTime；查询 commissionTimeStart、commissionTimeEnd",name:"返佣时间",meaning:"该条记录展示的返佣发生时间。",valueFrom:"列表直接展示 commissionTime，不再改格式。页面没有写这是计算时间、记账时间还是到账时间。",display:"按返回值原样显示。空值没有单独的「-」。查询标题是「返佣时间」，第一次打开起止是空的。点「重置」后仍是空的。从蚂蚁层级点进来时，会员 ID 会保留，时间仍是空的。",interaction:"选定后点「搜索」。",enumText:"",note:""}]}]},{name:"商户管理",pages:[{title:"下发申请",file:"【已核对】下发申请-字段核定.xlsx",notes:["这一页是「下发申请」。页面位置和业务分组取自原表。","两列列名都是「商户账号」。前一列是商户编号，后一列是商户名称。名称搜索的占位是「请输入商户名称」。","订单号搜索写的是「请输入订单号」，列名是「下发申请订单号」。","同意要确认，拒绝不用确认。","页底有本页合计和总计，落在总额度和下发金额上，不单列。分页不单列。","原表已另存为「下发申请-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"商户与下发信息",code:"id",name:"ID",meaning:"这笔下发申请的内部标识。",valueFrom:"列表直接显示返回的 id。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:"和订单号分列。"},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"orderNo",name:"下发申请订单号",meaning:"用来定位这笔下发申请的单号。",valueFrom:"列表直接显示返回的单号。",display:"按原文显示。",interaction:`无点击。
可搜索，占位「请输入订单号」。`,enumText:"",note:"列名是「下发申请订单号」，搜索框写的是「请输入订单号」。"},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"merchantCode",name:"商户账号",meaning:"发起这笔下发的商户编号。",valueFrom:"列表直接显示返回的编号。",display:`按原文显示。
空值留空。`,interaction:`无点击。
没有单独按编号搜索。`,enumText:"",note:`和下一列的列名都是「商户账号」。
这一列是编号。`},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"username",name:"商户账号",meaning:"发起这笔下发的商户名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
搜索占位是「请输入商户名称」，搜的是这一列。`,enumText:"",note:`列名也是「商户账号」。
原表用次列把名称和编号分开。`},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"usdtAddr",name:"下发USDT地址",meaning:"这笔下发的 USDT 地址。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"balance",name:"总额度",meaning:"这笔申请上展示的商户额度。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底「本页合计」「总计」用接口汇总数，红色显示，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"amount",name:"下发金额",meaning:"这笔申请要下发的金额。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:`页底合计里也有这一列，不单列。
列名不带单位。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"createTime",name:"订单时间",meaning:"这笔下发申请的订单时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按订单时间筛选。
打开页面时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理入口",code:"action",name:"操作",meaning:"对这笔申请做同意或拒绝。",valueFrom:`两个按钮都在。
没有对应权限时该按钮不出现。`,display:"同意是绿色，拒绝是红色。",interaction:`点「同意」后确认「是否同意本次下发申请？」，按钮「确定」「取消」。
成功提示「下发金额成功」。
点「拒绝」没有确认框，直接提交。
成功提示「拒绝下发金额成功」。`,enumText:"",note:""}]},{title:"下发记录",file:"【已核对】下发记录-字段核定.xlsx",notes:["这一页是「下发记录」。页面位置和业务分组取自原表。","这里商户编号的列名是「商户账号」，名称的列名是「商户名称」。申请页两列都叫「商户账号」。","订单号搜索写的是「请输入订单号」，列名是「下发订单号」。","状态是未下发、已下发、拒绝。本页没有行内操作。","页底有本页合计和总计，落在总额度和下发金额上，不单列。","原表已另存为「下发记录-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"商户与下发信息",code:"id",name:"ID",meaning:"这笔下发记录的内部标识。",valueFrom:"列表直接显示返回的 id。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:"和订单号分列。"},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"orderNo",name:"下发订单号",meaning:"用来定位这笔下发的单号。",valueFrom:"列表直接显示返回的单号。",display:"按原文显示。",interaction:`无点击。
可搜索，占位「请输入订单号」。`,enumText:"",note:"列名是「下发订单号」，搜索框写的是「请输入订单号」。"},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"merchantCode",name:"商户账号",meaning:"发起这笔下发的商户编号。",valueFrom:"列表直接显示返回的编号。",display:`按原文显示。
空值留空。`,interaction:`无点击。
没有单独按编号搜索。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"username",name:"商户名称",meaning:"商户的名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
可搜索，占位「请输入商户名称」。`,enumText:"",note:"与商户列表「商户名称」同一口径。"},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"usdtAddr",name:"下发USDT地址",meaning:"这笔下发的 USDT 地址。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"balance",name:"总额度",meaning:"这笔记录上展示的商户额度。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底「本页合计」「总计」用接口汇总数，红色显示，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"amount",name:"下发金额",meaning:"这笔下发的金额。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:`页底合计里也有这一列，不单列。
列名不带单位。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户与下发信息",code:"createTime",name:"订单时间",meaning:"这笔下发的订单时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按订单时间筛选。
打开页面时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"status",name:"状态",meaning:"这笔下发现在的处理结果。",valueFrom:"按返回值显示对应文案。",display:`0 蓝色「未下发」，1 绿色「已下发」，2 红色「拒绝」。
对不上时标签是空的。`,interaction:`无点击。
本页没有状态筛选。`,enumText:"0 未下发；1 已下发；2 拒绝。",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"updateTime",name:"操作时间",meaning:"这笔下发的操作时间。",valueFrom:"直接显示返回的 updateTime。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:"列名是「操作时间」。"},{position:"列表",alsoOn:"",group:"处理结果",code:"updateBy",name:"操作人",meaning:"处理这笔下发的后台账号。",valueFrom:"直接显示 updateBy。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"remark",name:"备注",meaning:"这笔下发的处理说明。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""}]},{title:"商户代付订单",file:"【已核对】商户代付订单-字段核定.xlsx",notes:["这一页是「商户代付订单」。页面位置和业务分组取自原表。","原表底部的「本页合计」「总计」不单列。合计落在订单金额和代付费用上。","订单来源没有值时，格子里也显示「内部订单」。","支付状态没有「申诉中」。代收订单有。","订单时间打开时默认当天，重置后清空。","手动回调和批量回调的出现条件，与商户代收订单相同。","有导出。确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每日 23:50 到 00:10 会提示避开这个时段。","原表已另存为「商户代付订单-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
商户名称按卖出侧。
订单号按撮合「代付订单号」。
商户订单号、商户会员ID、母单号、订单来源已改成对应已核对句。
订单金额、回调时间、回调状态、支付状态没有改。`],fields:[{position:"列表",alsoOn:"",group:"商户信息",code:"merchantName",name:"商户名称",meaning:"这一笔卖出订单上的商户名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
筛选是下拉，占位「请选择商户」。`,enumText:"",note:`代付属于卖出侧。
与卖出订单「商户名称」同一口径。`},{position:"列表",alsoOn:"",group:"商户信息",code:"merchantCode",name:"商户号",meaning:"商户侧回传的代收付订单号。",valueFrom:"列表直接显示返回的编号。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可搜索，占位「输入商户号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单标识",code:"platformOrder",name:"订单号",meaning:`商户系统向钱包发起代付请求时，钱包系统会生成一个代付订单号。
代付订单号对应商户会员的提现行为。对应钱包内部的卖出行为。`,valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入订单号」。`,enumText:"",note:`列名是「订单号」。
与撮合「代付订单号」同一口径。`},{position:"列表",alsoOn:"",group:"订单标识",code:"merchantOrder",name:"商户订单号",meaning:"商户侧用于识别对应业务的订单号。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入商户订单号」。`,enumText:"",note:"与会员详情、账变记录「商户订单号」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员 ID。",display:"按原文显示。",interaction:`点击会员 ID 全屏打开会员详情。
旁边可复制，成功提示 copy success。
可搜索，占位「请输入会员ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"externalMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"按原文显示。",display:`有值时悬停可看全文，并带复制。
空值显示「-」。`,interaction:`复制成功提示 copy success。
格子本身不打开详情。
可搜索，占位「请输入商户会员ID」。`,enumText:"",note:`和「会员ID」分列。
与撮合「商户会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"merchantType",name:"商户类型",meaning:"商户是内部还是外部。",valueFrom:"按返回值显示对应文案。",display:"对不上或空值显示「-」。",interaction:`无点击。
可筛选，占位「请选择商户类型」。`,enumText:"1 内部商户；2 外部商户。",note:"与商户列表「商户类型」同一口径。"},{position:"列表",alsoOn:"",group:"关联与来源",code:"matchPoolOrderNo",name:"母单号",meaning:`会员卖出或者商户端快捷提现时，系统会生成一个匹配订单号，也称卖出母订单号。
母订单号可以关联多个卖出子订单号，两者的订单状态相互影响。`,valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「母单号」。`,enumText:"",note:`列名是「母单号」。
与撮合「匹配订单号」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"sourceOrderType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`有值时按对应文案显示。
没有值时显示「内部订单」。`,display:`0 和空值都是「内部订单」。
对不上时显示原值。`,interaction:`无点击。
可筛选，占位「订单来源」。`,enumText:"0 内部订单；1 快捷提现-UPI；2 快捷提现-银行卡；3 快捷提现-KYC；4 交易所-UPI；5 交易所-银行卡。",note:`空值看起来和「内部订单」一样。
与撮合「订单来源」同一口径。`},{position:"列表",alsoOn:"",group:"交易资金",code:"amount",name:"订单金额",meaning:"这笔代付的订单金额。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底「本页合计」落在这一列，红色显示，不单列。",interaction:"无点击。",enumText:"",note:"代码字段是 amount。"},{position:"列表",alsoOn:"",group:"交易资金",code:"cost",name:"代付费用",meaning:"这笔代付展示的手续费。创建商户时配置的代收付费率。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底合计也有这一列，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"createTime",name:"订单时间",meaning:"这笔代付的订单时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"completionTime",name:"完成时间",meaning:"这笔代付的完成时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按完成时间筛选。
打开时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"tradeCallbackTime",name:"回调时间",meaning:"这笔代付的回调时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按回调时间筛选。
打开时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"orderStatus",name:"支付状态",meaning:"这笔代付当前的支付状态。",valueFrom:"按返回值显示对应文案。",display:"对不上时标签是空的。",interaction:`无点击。
可筛选，占位「选择支付状态」。`,enumText:"1 支付中；2 已完成；3 代付失败；4 支付超时。",note:"代收那边多一个「申诉中」，这一页没有。"},{position:"列表",alsoOn:"",group:"处理结果",code:"tradeCallbackStatus",name:"回调状态",meaning:"这笔代付向商户回调的结果。",valueFrom:"按返回值显示对应文案。",display:"对不上时标签是空的。",interaction:`无点击。
可筛选，占位「选择回调状态」。`,enumText:"1 未回调；2 回调成功；3 回调失败；4 手动回调成功；5 手动回调失败。",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"operate",name:"操作",meaning:"对这笔代付做手动回调。",valueFrom:`支付状态不是支付中、并且回调状态不是手动回调成功时，出现绿色「手动回调」。
没有权限时不出现。`,display:`勾选在回调成功、手动回调成功，或支付中时不可选。
没勾选时「批量回调」是灰的。`,interaction:`点「手动回调」后提示「是否确认手动回调」，按钮「确认」「取消」。
成功提示「成功」。
批量回调没有确认框，成功提示「操作成功」。`,enumText:"",note:""}]},{title:"商户代收订单",file:"【已核对】商户代收订单-字段核定.xlsx",notes:["这一页是「商户代收订单」。页面位置和业务分组取自原表。","通道信息是一列三项：通道订单?、名称、通道订单号。标签末尾的问号是页面原文。","订单金额按原文显示。实际金额、代收费用、优惠金额保留两位小数。","订单时间打开时默认当天，重置后清空。完成时间、回调时间打开时是空的。","手动回调在支付中、手动回调成功时不出现。勾选还会在回调成功时不可选。批量回调没有确认框。","有导出。确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每日 23:50 到 00:10 会提示避开这个时段。","页底本页合计和总计不单列。","原表已另存为「商户代收订单-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
商户名称按买入侧。
订单号按撮合「代收订单号」。
商户订单号、商户会员ID、关联买入订单号、是否快捷订单、通道订单?、名称、优惠金额已改成对应已核对句。
通道订单号本来就一致。
订单金额、实际金额、回调时间、回调状态没有改。回调是向商户回调，不是三方通道回调。`],fields:[{position:"列表",alsoOn:"",group:"商户信息",code:"merchantName",name:"商户名称",meaning:"这一笔买入订单上的商户名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
筛选是下拉，占位「请选择商户」。`,enumText:"",note:`与商户列表「商户名称」同一口径。
代收属于买入侧。
与买入订单「商户名称」同一口径。`},{position:"列表",alsoOn:"",group:"商户信息",code:"merchantCode",name:"商户号",meaning:"这笔代收所属商户的编号。",valueFrom:"列表直接显示返回的编号。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可搜索，占位「输入商户号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单标识",code:"platformOrder",name:"订单号",meaning:`商户系统向钱包发起代收请求时，钱包系统会生成一个代收订单号。
代收订单号对应商户会员的充值行为。对应钱包内部的买入行为。`,valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入订单号」。`,enumText:"",note:`列名是「订单号」。
与撮合「代收订单号」同一口径。`},{position:"列表",alsoOn:"",group:"订单标识",code:"merchantOrder",name:"商户订单号",meaning:"商户侧回传的代收付订单号。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入商户订单号」。`,enumText:"",note:"与会员详情、账变记录「商户订单号」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示返回的会员 ID。",display:"按原文显示。",interaction:`点击会员 ID 全屏打开会员详情。
旁边可复制，成功提示 copy success。
可搜索，占位「请输入会员ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"externalMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"按原文显示。",display:`有值时悬停可看全文，并带复制。
空值显示「-」。`,interaction:`复制成功提示 copy success。
格子本身不打开详情。
可搜索，占位「请输入商户会员ID」。`,enumText:"",note:`和「会员ID」分列。
与撮合「商户会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"buyOrderNo",name:"关联买入订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"有单号才显示。",display:"空值显示「-」。",interaction:`点击单号进入买入订单，并带上这个单号。
旁边可复制，成功提示 copy success。
可搜索，占位「请输入关联买入订单号」。`,enumText:"",note:`列名是「关联买入订单号」。
与撮合「买入订单号」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"thirdRechargeFlag",name:"是否快捷订单",meaning:"ARUPI通道产生的订单会标识为快捷订单。不区分内外部商户的ARUPI通道。",valueFrom:"有值且不是 0 时显示是，0 或空显示否。",display:"是绿色，否红色。",interaction:`无点击。
可筛选，占位「是否快捷订单」，选项是「是」「否」。`,enumText:"有值 是；0 或空 否。",note:"与撮合「是否快捷订单」同一口径。"},{position:"列表",alsoOn:"",group:"关联与来源",code:"isQuadOrder",name:"通道订单?",meaning:"系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。",valueFrom:"等于 1 显示是，其余显示否。",display:`是绿色，否红色。
空值也是红色「否」。
行内标签是「通道订单?」。`,interaction:`无点击。
可筛选，占位「是否通道订单」，选项是「是」「否」。`,enumText:"1 是；其他 否。",note:`这一项在列「通道信息」里。
标签末尾的问号是页面原文。
原表名称是「通道信息／通道订单?」。
与撮合「是否通道订单」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"quadOrderChannel",name:"名称",meaning:"通道订单带出的通道名称。",valueFrom:"按原文显示。",display:`行内标签是「名称」。
空值显示「-」。
悬停可看这一列三项。`,interaction:"无点击。",enumText:"",note:`这一项在列「通道信息」里。
原表名称是「通道信息／名称」。
列名是「名称」，读的是 quadOrderChannel。
与撮合「通道名称」同一口径。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:"按原文显示。",display:`行内标签是「通道订单号」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在列「通道信息」里。
原表名称是「通道信息／通道订单号」。`},{position:"列表",alsoOn:"",group:"关联与来源",code:"complainedFlag",name:"是否申诉过",meaning:"这笔订单是否申诉过。",valueFrom:"等于 1 显示是，其余显示否。",display:"空值也显示「否」。",interaction:`无点击。
可筛选，占位「请选择是否申诉过」。`,enumText:"0 否；1 是。",note:""},{position:"列表",alsoOn:"",group:"交易资金",code:"orderAmount",name:"订单金额",meaning:"这笔代收的订单金额。",valueFrom:`按返回原文显示。
页面没有再做小数位处理。`,display:"页底合计用两位小数、不带货币符号，不单列。",interaction:"无点击。",enumText:"",note:"实际金额、代收费用、优惠金额会格式化，这一列不会。"},{position:"列表",alsoOn:"",group:"交易资金",code:"amount",name:"实际金额",meaning:"这笔代收展示的实际金额。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底有本页合计和总计，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"交易资金",code:"cost",name:"代收费用",meaning:"这笔代收展示的手续费。创建商户时配置的代收付费率。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底有本页合计和总计，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"交易资金",code:"randomAmount",name:"优惠金额",meaning:"系统对这笔撮合订单产生的给到买家的随机优惠。随机金额有整数和小数两种生成模式。",valueFrom:`保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底有本页合计和总计，不单列。",interaction:"无点击。",enumText:"",note:`列名是「优惠金额」。
与撮合「随机优惠」同一口径。`},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"createTime",name:"订单时间",meaning:"这笔代收的订单时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"completionTime",name:"完成时间",meaning:"这笔代收的完成时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按完成时间筛选。
打开时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与回调时间",code:"tradeCallbackTime",name:"回调时间",meaning:"这笔代收的回调时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
可按回调时间筛选。
打开时这项是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"orderStatus",name:"支付状态",meaning:"这笔代收当前的支付状态。",valueFrom:"按返回值显示对应文案。",display:"对不上时标签是空的。",interaction:`无点击。
可筛选，占位「选择支付状态」。`,enumText:"1 支付中；2 已完成；3 代收失败；4 支付超时；5 申诉中。",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"tradeCallbackStatus",name:"回调状态",meaning:"这笔代收向商户回调的结果。",valueFrom:"按返回值显示对应文案。",display:"对不上时标签是空的。",interaction:`无点击。
可筛选，占位「选择回调状态」。`,enumText:"1 未回调；2 回调成功；3 回调失败；4 手动回调成功；5 手动回调失败。",note:""},{position:"列表",alsoOn:"",group:"处理结果",code:"operate",name:"操作",meaning:"对这笔代收做手动回调。",valueFrom:`支付状态不是支付中、并且回调状态不是手动回调成功时，出现绿色「手动回调」。
没有权限时不出现。`,display:`勾选在回调成功、手动回调成功，或支付中时不可选。
没勾选时「批量回调」是灰的。`,interaction:`点「手动回调」后提示「是否确认手动回调」，按钮「确认」「取消」。
成功提示「成功」。
批量回调没有确认框，成功提示「操作成功」。`,enumText:"",note:""}]},{title:"商户列表",file:"【已核对】商户列表-字段核定.xlsx",notes:["这一页是「商户列表」。原表在【待处理】商户管理，不在通道管理。页面位置和业务分组取自原表。","原表没有「优先撮合订单类型」。这一列是列表实际列，页面位置写「列表」，归入「撮合与出款」。","商户状态有三套文案。列表是开启、关闭。筛选是禁止代收、正常代收、禁止代付、代付正常。详情是正常、关闭。编辑弹框里是关闭、开启，而且只有编辑才出现。","风控标识为 0 时显示「-」，余额用普通字色。其他值含空值时，余额红色加粗。","优先撮合列表列名是「优先撮合」，表单叫「优先撮合时间」。只有 null 显示「-」，0 显示「0秒」。","金额完单不是「是」时，列表金额范围显示 0。表单里的上下限按 100 取整。","商户自动出款只在列表上拨。确认标题看的是拨之前的状态。编辑弹框里这项已注释。","买入奖励、卖出奖励两列已注释。表单里的商户图标、快捷金额也已注释。","详情「商户信息」里还有国家、商家网站、开通时间、币种。原表没有单列，这里不另开行。","页底有本页合计和总计，不单列。有导出；当前没有数据时提示「暂无可导出的数据」。","保存成功后会清空筛选再查列表。新增成功「添加成功」，修改成功「编辑成功」。表单取消按钮写的是「关闭」。","原表已另存为「商户列表-字段核定-原表.xlsx」。"],fields:[{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"id",name:"ID",meaning:"创建商户时系统自动生成的唯一标识编码。",valueFrom:"列表直接显示返回的 id。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:"与商户端编号、钱包端编号分列。"},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"username",name:"商户名称",meaning:"商户的名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
筛选是下拉，占位「请选择商户」，选项是已有商户名称。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"merchantCode",name:"商户端编号",meaning:"商户端侧的编号。",valueFrom:"列表直接显示返回的编号。",display:"空值显示「-」。",interaction:`无点击。
可搜索，占位「请输入商户端编号」。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"code",name:"钱包端编号",meaning:"在钱包端定位该商户的编号。",valueFrom:"列表直接显示返回的编号。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入钱包端编号」。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"merchantType",name:"商户类型",meaning:"商户是内部还是外部。",valueFrom:"按返回值显示对应文案。",display:"对不上时格子留空。",interaction:`无点击。
可筛选，占位「请选择商户类型」。`,enumText:"1 内部商户；2 外部商户。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"exchangeMerchant",name:"是否交易所商户",meaning:"该商户是否归入交易所场景。",valueFrom:"等于 1 显示是，其余显示否。",display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:"无点击。",enumText:"1 是；其他 否。",note:"和「商户类型」分列。"},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"website",name:"商户网站",meaning:"商户资料上的网站地址。",valueFrom:"按返回的地址显示成链接。",display:`蓝色标签。
悬停可看全文。`,interaction:"点击在新页面打开这个地址。",enumText:"",note:"页面没有另做链接是否有效的校验。"},{position:"列表及新增／编辑",alsoOn:"",group:"商户资料",code:"timeZone",name:"时区",meaning:"该商户配置的时区。",valueFrom:"按返回的时区原文显示。",display:"对不上下拉里的项，也按返回原文显示。",interaction:"无点击。",enumText:"GMT-12:00；GMT-11:00；GMT-10:00；GMT-09:30；GMT-09:00；GMT-08:00；GMT-07:00；GMT-06:00；GMT-05:00；GMT-04:00；GMT-03:30；GMT-03:00；GMT-02:00；GMT-01:00；GMT+00:00；GMT+01:00；GMT+02:00；GMT+03:00；GMT+03:30；GMT+04:00；GMT+04:30；GMT+05:00；GMT+05:30；GMT+05:45；GMT+06:00；GMT+06:30；GMT+07:00；GMT+08:00；GMT+08:45；GMT+09:00；GMT+09:30；GMT+10:00；GMT+10:30；GMT+11:00；GMT+12:00；GMT+12:45；GMT+13:00；GMT+14:00。",note:"下拉写死的是上面这些 GMT。"},{position:"列表及新增／编辑",alsoOn:"",group:"余额与会员",code:"balance",name:"商户余额",meaning:"列表上该商户的余额。",valueFrom:`按返回的 balance 显示，保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:`风控标识不是 0 时，数字红色加粗。
页底「本页合计」「总计」用接口带回的汇总数，不单列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"余额与会员",code:"memberTotalNum",name:"会员数量",meaning:"该商户名下的会员数量。",valueFrom:`按返回的数量做千分位。
空值或非数字显示成 0。`,display:"按数字显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"余额与会员",code:"memberTotalBalance",name:"会员ARB余额",meaning:"该商户名下会员的 ARB 余额合计。取会员信息里面的来源商户进行统计。",valueFrom:`按返回值保留两位小数，不带货币符号。
空值或非数字显示成 0.00。`,display:"页底合计里也有这一列的本页合计和总计，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"风控和状态",code:"status",name:"商户状态",meaning:"列表上这条商户是开启还是关闭。",valueFrom:"返回值等于字符串 1 显示开启，其余显示关闭。",display:`开启绿色，关闭红色。
空值也显示红色「关闭」。`,interaction:`无点击。
筛选占位「请选择商户状态」，选项和格子文案不是同一套。`,enumText:`列表：1 开启；其他 关闭。
筛选：0 禁止代收；1 正常代收；2 禁止代付；3 代付正常。`,note:"编辑弹框里是「关闭／开启」，详情里是「正常／关闭」。"},{position:"列表及新增／编辑",alsoOn:"",group:"费率和奖励",code:"payRate",name:"ARPAY 代收费率",meaning:"ARPAY 代收使用的费率。",valueFrom:`列表在数字后加 %。
表单是数字框，最小 0，后面也是 %。
新增默认 0。`,display:`列表空值也会带上 %。
没有标必填。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"费率和奖励",code:"quickPayUpiRate",name:"ARUPI 代收费率",meaning:"ARUPI 代收使用的费率。",valueFrom:`列表在数字后加 %。
表单是数字框，最小 0，后面也是 %。
新增默认 0。`,display:`列表空值也会带上 %。
没有标必填。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"费率和奖励",code:"transferRate",name:"ARPAY 代付费率",meaning:"ARPAY 代付使用的费率。",valueFrom:`列表在数字后加 %。
表单是数字框，最小 0，后面也是 %。
新增默认 0。`,display:`列表空值也会带上 %。
没有标必填。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"费率和奖励",code:"quickTransferRate",name:"ARUPI 代付费率",meaning:"ARUPI 代付使用的费率。",valueFrom:`列表在数字后加 %。
表单是数字框，最小 0，后面也是 %。
新增默认 0。`,display:`列表空值也会带上 %。
没有标必填。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"withdrawalStatus",name:"代付状态",meaning:"该商户代付是正常还是禁用。",valueFrom:`列表按下标取文案。
表单下拉，新增默认禁用。`,display:`值为字符串 1 时绿色「正常」，其余红色。
空值没有「禁用」两个字，格子是红色空白。
数字 1 的文案仍是「正常」，颜色是红色。`,interaction:`无点击。
编辑里若商户状态改成关闭，这项跟着变成关闭。
商户状态已是关闭时，不能单独把它保存成开启。`,enumText:"0 禁用；1 正常。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"rechargeStatus",name:"代收状态",meaning:"该商户代收是正常还是禁用。",valueFrom:`列表按下标取文案。
表单下拉，新增默认禁用。`,display:`值为字符串 1 时绿色「正常」，其余红色。
空值没有「禁用」两个字，格子是红色空白。
数字 1 的文案仍是「正常」，颜色是红色。`,interaction:`无点击。
编辑里若商户状态改成关闭，这项跟着变成关闭。
商户状态已是关闭时，不能单独把它保存成开启。`,enumText:"0 禁用；1 正常。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"rechargeSuccessCallbackOnly",name:"充值仅成功回调",meaning:"关闭，允许非成功状态回调；开启，仅允许成功状态回调。",valueFrom:`1 显示开启，0 显示关闭，其他显示「-」。
表单下拉，新增默认关闭。`,display:`开启绿色，关闭红色。
列头有同一句提示。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"0 关闭；1 开启；其他 「-」。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"withdrawSuccessCallbackOnly",name:"提现仅成功回调",meaning:"关闭，允许非成功状态回调；开启，仅允许成功状态回调。",valueFrom:`1 显示开启，0 显示关闭，其他显示「-」。
表单下拉，新增默认关闭。`,display:`开启绿色，关闭红色。
列头提示和充值仅成功回调相同。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"0 关闭；1 开启；其他 「-」。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"priorityMatchFlag",name:"全量撮合",meaning:"是=快捷充值订单走撮合逻辑时，走快捷到账方案——>收益最大化方案——>四方通道；否==快捷充值订单走撮合逻辑时，走快捷到账方案——>四方通道。",valueFrom:`1 显示是，0 显示否，其他显示「-」。
表单下拉，新增默认否。`,display:`是绿色，否红色。
列头是上面这句。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"0 否；1 是；其他 「-」。",note:"具体逻辑看业务文档。"},{position:"列表及新增／编辑",alsoOn:"",group:"撮合与出款",code:"matchPriorityUpiTime",name:"优先撮合",meaning:"钱包内部卖出订单和快捷提现KYC订单产生后需要优先给到对应的商户撮合N秒后才会放开给其他商户和内部买入。",valueFrom:"把返回的秒数转成「小时、分钟、秒」。",display:`只有 null 显示「-」。
0 显示「0秒」。
没有值时会显示成 NaN秒。
列头是上面这句。`,interaction:`无点击。
时长在表单「优先撮合时间」里改。`,enumText:"",note:`列表列名是「优先撮合」。
表单标签是「优先撮合时间」。`},{position:"列表及新增／编辑",alsoOn:"",group:"撮合与出款",code:"priorityMatchOrderTypeList",name:"优先撮合订单类型",meaning:"该商户优先撮合适用的订单类型。",valueFrom:`只翻译页面写死的三类，中文用顿号连起来。
空的或全是未知编码时显示「-」。`,display:`表单默认三项都选上，不能空。
优先撮合时间为 0 时，下面显示「优先撮合时间为0时，即使勾选了订单类型，该商户的优先撮合也不会生效」，不拦住保存。
列头也是这句。`,interaction:`无点击。
在新增、编辑里多选。
未选提示「请选择优先撮合订单类型」。`,enumText:"1 内部卖出KYC；2 内部卖出APP；3 快捷提现KYC。",note:`原表没有这一列。
页面位置写「列表」，归入「撮合与出款」。`},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"supportFourthChannel",name:"四方通道",meaning:"撮合失败是否会进入四方通道。",valueFrom:`1 显示是，0 显示否，其他显示「-」。
表单下拉，新增默认否。`,display:`是绿色，否红色。
列头是上面这句。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"0 否；1 是；其他 「-」。",note:`列表列名是「四方通道」。
表单标签是「是否支持四方通道」。`},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"supportRandomAmount",name:"金额完单",meaning:"是否开启无UTR和TID时，可通过特殊金额直接完单逻辑。",valueFrom:`1 显示是，0 显示否，其他显示「-」。
表单下拉，新增默认否。`,display:`是绿色，否红色。
选否时，最小、最大参与金额完单金额被改成 0 并且不能填。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"0 否；1 是；其他 「-」。",note:`列表列名是「金额完单」。
表单标签是「是否支持金额完单」。`},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"upiSellOrderAutoBuy",name:"UPI卖单自动买入",meaning:"UPI 卖单是否自动买入。",valueFrom:`等于 1 显示是，其余显示否。
表单下拉，新增默认否。`,display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"1 是；其他 否。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"bankSellOrderAutoBuy",name:"银行卡卖单自动买入",meaning:"银行卡卖单是否自动买入。",valueFrom:`等于 1 显示是，其余显示否。
表单下拉，新增默认否。`,display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"1 是；其他 否。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"交易服务配置",code:"isIntegerAmountFirst",name:"是否优先使用整数金额完单",meaning:"金额完单时是否优先用整数金额。",valueFrom:`等于 1 显示是，其余显示否。
表单下拉，新增默认否。
编辑打开时，空值会当成否。`,display:`是绿色，否红色。
空值也显示红色「否」。`,interaction:`无点击。
随创建或修改一起保存。`,enumText:"1 是；其他 否。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"撮合与出款",code:"randomAmountMin",name:"金额范围",meaning:"特殊金额完单仅支持指定的订单金额范围，超出该范围的订单将不会按特殊金额规则完单。",valueFrom:`金额完单为是时，显示最小金额和最大金额，中间用 ~。
否则显示 0。`,display:`列头是上面这句。
用到 randomAmountMin 和 randomAmountMax。`,interaction:`无点击。
上下限在表单里改。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"撮合与出款",code:"autoWithdrawalState",name:"商户自动出款",meaning:"控制商户快捷提现BANK订单是否不需人工审核，自动选择钱包通道出款；是=自动出款；否=人工审核出款。",valueFrom:`列表开关。
等于 1 为开，其余为关。
没有这项权限时开关不可拨。`,display:`开显示「是」，关显示「否」。
列头是上面这句。
编辑弹框里这项已注释。`,interaction:`拨动前确认。
当前是开，标题「确定禁用吗」；当前是关，标题「确定启用吗」。
确定后成功提示「成功」。`,enumText:"1 是；其他 否。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"风控和状态",code:"riskTag",name:"风控标识",meaning:"这条商户上的风控标记。",valueFrom:`值为 0 显示「-」。
其他值显示对应红色文案。`,display:`1 操作超时，2 IP黑名单，3 余额过低。
空值不会显示「-」，余额会被标成红色加粗。`,interaction:`无点击。
可筛选，占位「请选择风控标识」。
筛选里没有「-」这一项。`,enumText:"1 操作超时；2 IP黑名单；3 余额过低。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"维护信息",code:"createTime",name:"创建时间",meaning:"这条商户记录建立的时间。",valueFrom:"直接显示返回的创建时间。",display:`按原文显示。
空值留空。
页面没有写时区换算。`,interaction:"无点击。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"维护信息",code:"updateTime",name:"修改时间",meaning:"这条商户记录最近一次修改的时间。",valueFrom:"直接显示返回的修改时间。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:`最近操作对应的后台账号。
最后一次修改的人。`,valueFrom:"直接显示 updateBy。",display:`空值留空。
不改用创建人。`,interaction:"无点击。",enumText:"",note:"与KYC银行列表「操作人」同一口径。"},{position:"列表及新增／编辑",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"这一行上的处理入口。",valueFrom:`三个按钮：查看详情、编辑、删除。
没有对应权限时该按钮不出现。`,display:"查看详情是绿色，编辑是蓝色，删除是红色。",interaction:`查看详情全屏打开，标题「查看详情」。
编辑打开「编辑商户」。
删除确认标题「确定要删除吗?」，红字「删除后无法恢复请谨慎处理！」，按钮「确定」「取消」。
删除成功提示「删除成功」。
创建成功提示「添加成功」，修改成功提示「编辑成功」。
表单里的取消按钮文案是「关闭」。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"商户资料",code:"apiAllowedIps",name:"商户服务器IP",meaning:"允许访问的商户服务器 IP。",valueFrom:`多行输入。
必填。`,display:`占位「多IP使用“,”分割」。
未填提示「请输入商户服务器IP」。`,interaction:`新增打开后，若这项还空着，会填入默认 IP，仍可改。
随创建或修改一起保存。`,enumText:"",note:"列表上没有这一列。"},{position:"新增／编辑",alsoOn:"",group:"商户资料",code:"remark",name:"备注",meaning:"这次商户配置的说明。",valueFrom:`多行输入。
没有标必填，页面没有写最大字数。`,display:"占位「请输入备注」。",interaction:`随创建或修改一起保存。
列表上没有备注列。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"费率和奖励",code:"rechargeRewardRatio",name:"充值奖励比例",meaning:"商户充值奖励的比例。",valueFrom:`数字框，最小 0，后面是 %。
新增默认 0。
没有标必填。`,display:"列表上这一列已注释，当前列表不展示。",interaction:"随创建或修改一起保存。",enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"费率和奖励",code:"minCost",name:"充值提现最小金额",meaning:"充值提现金额的下限。",valueFrom:`数字框，最小 0。
新增默认 0。
没有标必填。`,display:"最大金额不能小于这项。",interaction:`随创建或修改一起保存。
列表上没有这一列。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"费率和奖励",code:"maxCost",name:"充值提现最大金额",meaning:"充值提现金额的上限。",valueFrom:`数字框。
最小不能小于最小金额。
新增默认 0。
没有标必填。`,display:`金额完单的上下限还受这项约束。
最大金额为空时，那两项不能填。`,interaction:`随创建或修改一起保存。
列表上没有这一列。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"撮合与出款",code:"randomAmountMin",name:"最小参与金额完单金额",meaning:"特殊金额完单金额区间的下限。",valueFrom:`数字框。
金额完单为是、并且充值提现最大金额有值时才必填。
失焦后按 100 取整。`,display:`金额完单为否，或最大金额为空时，不能填。
未填提示「请输入最小参与金额完单金额」。`,interaction:`随创建或修改一起保存。
和最大金额一起对应列表「金额范围」。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"撮合与出款",code:"randomAmountMax",name:"最大参与金额完单金额",meaning:"特殊金额完单金额区间的上限。",valueFrom:`数字框。
不能小于最小参与金额，也不能大于充值提现最大金额。
失焦后按 100 取整。`,display:`金额完单为是、并且充值提现最大金额有值时才必填。
未填提示「请输入最大参与金额完单金额」。`,interaction:"随创建或修改一起保存。",enumText:"",note:""},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"username",name:"商户名称",meaning:"商户的名称。",valueFrom:"详情「商户信息」里直接显示。",display:`标签是「商户名称：」。
空值留空。`,interaction:"无点击。",enumText:"",note:"与本页列表「商户名称」同一口径。"},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"code",name:"钱包端编号",meaning:"在钱包端定位该商户的编号。",valueFrom:"详情里直接显示。",display:`标签是「钱包端编号:」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`与本页列表「钱包端编号」同一口径。
列表空值留空，详情空值显示「-」。`},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"merchantCode",name:"商户端编号",meaning:"商户端侧的编号。",valueFrom:"详情里直接显示。",display:`标签是「商户端编号:」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"与本页列表「商户端编号」同一口径。"},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"status",name:"状态",meaning:"详情里这条商户的状态。",valueFrom:"等于字符串 1 显示正常，其余显示关闭。",display:`标签是「状态：」。
当前没有红绿色。`,interaction:"无点击。",enumText:"1 正常；其他 关闭。",note:`列表「商户状态」是开启、关闭。
这里是正常、关闭。`},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"balance",name:"商户额度",meaning:"详情这块展示的商户余额。",valueFrom:`标题是「商户额度」。
数字前带上币种，保留两位小数。`,display:`旁边有「手动下分」「手动上分」。
没有权限时对应按钮不出现。`,interaction:`手动下分：币种、商户额度、下分金额必填，占位类提示「请输入手动下分」，另有备注。
确定后成功提示「下分成功」。
手动上分：币种、上分金额必填，提示「请输入上分金额」，另有备注。
成功提示「上分成功」。`,enumText:"",note:`用的是余额 balance。
列表「商户余额」不带币种。`},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"usdtAddress",name:"下发USDT地址",meaning:"商户下发使用的 USDT 地址。",valueFrom:"有地址就显示地址，没有显示「---」。",display:"有地址时按钮是「修改USDT地址」，没有时是「添加USDT地址」。",interaction:`点开后标题「修改USDT地址」，输入框标签「USDT地址」，未填提示「请输入USTD地址」。
确定后成功提示「更新USDT地址成功」。`,enumText:"",note:"未填提示里的 USTD 是页面原文。"},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"（无展示字段）",name:"商户登录密码",meaning:"商户后台登录密码的重置入口。",valueFrom:`页面不展示当前密码。
固定说明是「备注：重置后的密码为 商户名+123456」。`,display:`按钮「重置登录密码」。
没有权限时不出现。`,interaction:`确认「重置后用户原来的密码将无法使用！」，按钮「确定」「取消」。
成功提示「重置商户密码成功」，再弹出「密码重置成功」，红字是新密码，可复制，复制提示「复制成功」。`,enumText:"",note:""},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"（无展示字段）",name:"商户后台谷歌验证",meaning:"商户后台谷歌验证的重置入口。",valueFrom:`当前这块不展示密钥。
说明是「1.下载谷歌验证器APP」。`,display:`按钮「重置商家谷歌密钥」。
没有权限时不出现。`,interaction:`确认「是否重置商户谷歌密钥」，红字「警告：重置后商户原来的谷歌验证码将无法使用！」。
按钮「确定」「取消」。
成功提示「成功」。`,enumText:"",note:""},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"platformPublicKey",name:"平台公钥",meaning:"详情里的平台公钥。",valueFrom:"文本框直接显示，不能改。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"查看详情弹层",alsoOn:"",group:"商户详情",code:"merchantPublicKey",name:"商户公钥",meaning:"该商户的公钥。",valueFrom:`文本框可改。
旁边有「生成密钥对」「保存商户公钥」。`,display:`生成密钥对在新页面打开。
没有对应权限时按钮不出现。`,interaction:`保存前确认「是否保存新的商户公钥」，按钮「确定」「取消」。
成功提示「成功」。`,enumText:"",note:""}]},{title:"商户账变",file:"【已核对】商户账变-字段核定.xlsx",notes:["这一页是「商户账变」。页面位置和业务分组取自原表。","商户订单号的代码字段是 orderNo，平台订单号的代码字段是 merchantOrder。","类型没有 9 到 16。买入订单类型的筛选已注释。","四列金额带当前货币符号。页底合计不单列。","操作人空着时显示英文 system。","订单时间打开时默认当天，重置后清空。","有导出。确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每日 23:50 到 00:10 会提示避开这个时段。","原表已另存为「商户账变-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
商户订单号、买入订单类型已改。
平台订单号、商户名称、账变金额、备注、操作人不是同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"关联业务",code:"orderNo",name:"商户订单号",meaning:"商户侧回传的代收付订单号。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入商户订单号」。`,enumText:"",note:"与会员详情、账变记录「商户订单号」同一口径。"},{position:"列表",alsoOn:"",group:"关联业务",code:"merchantOrder",name:"平台订单号",meaning:"这笔账变关联的平台订单号。此处展示钱包系统代收付订单号。",valueFrom:"按原文显示。",display:`有值时悬停可看全文。
空值显示「-」。`,interaction:`无点击。
可搜索，占位「请输入平台订单号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"关联业务",code:"createTime",name:"订单时间",meaning:"这笔账变对应的订单时间。",valueFrom:"直接显示返回的时间。",display:`按原文显示。
空值留空。`,interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"关联业务",code:"merchantCode",name:"商户账号",meaning:"这笔账变所属商户的编号。",valueFrom:"列表直接显示返回的编号。",display:`按原文显示。
空值留空。`,interaction:`无点击。
本页没有按商户账号搜索。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"关联业务",code:"merchantType",name:"商户类型",meaning:"商户是内部还是外部。",valueFrom:"按返回值显示对应文案。",display:"对不上或空值显示「-」。",interaction:`无点击。
可筛选，占位「请选择商户类型」。`,enumText:"1 内部商户；2 外部商户。",note:"与商户列表「商户类型」同一口径。"},{position:"列表",alsoOn:"",group:"关联业务",code:"merchantName",name:"商户名称",meaning:"商户的名称。",valueFrom:"列表直接显示返回的名称。",display:"按原文显示。",interaction:`无点击。
筛选是下拉，占位「请选择所属商户」。`,enumText:"",note:"与商户列表「商户名称」同一口径。"},{position:"列表",alsoOn:"",group:"关联业务",code:"changeType",name:"类型",meaning:"这笔额度变化的帐变类型。",valueFrom:"按返回值显示对应文案。",display:"对不上时格子留空。",interaction:`无点击。
可筛选，占位「请选择类型」。`,enumText:"1 ARPAY代收；2 ARPAY代付；3 下发；4 上分；5 ARPAY代收费用；6 ARPAY代付费用；7 下发回退；8 下分；17 余额退回；18 补单上分；19 补单代收费用；20 代付退回；21 代付费用退回；22 ARUPI代付；23 ARUPI代付费用；24 ARUPI代收；25 ARUPI代收费用；26 优惠金额；27 单笔代收手续费；28 单笔代付手续费。",note:"没有 9 到 16。"},{position:"列表",alsoOn:"",group:"关联业务",code:"accountSourceType",name:"买入订单类型",meaning:"这笔买入订单的业务类型。",valueFrom:`有值时显示对应文案。
没有值显示「-」。`,display:"对不上时格子留空。",interaction:`无点击。
买入订单类型的筛选已注释，当前不能按它筛。`,enumText:"1 AR_UPI订单；2 AR_PAY订单。",note:`与买入订单「买入订单类型」同一口径。
本页只出现 AR_UPI订单、AR_PAY订单。`},{position:"列表",alsoOn:"",group:"账务金额",code:"beforeChange",name:"账变前额度",meaning:"这笔变更前的商户额度。",valueFrom:`带当前货币符号，保留两位小数。
空值或非数字显示成 0.00。`,display:"页底「本页合计」「总计」用同一套金额格式，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"账务金额",code:"amountChange",name:"账变金额",meaning:"这次额度的变动金额。",valueFrom:`带当前货币符号，保留两位小数。
空值或非数字显示成 0.00。`,display:`正负号按返回值保留。
页底合计不单列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"账务金额",code:"afterChange",name:"账变后额度",meaning:"这笔变更后的商户额度。",valueFrom:`带当前货币符号，保留两位小数。
空值或非数字显示成 0.00。`,display:"页底合计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"账务金额",code:"commission",name:"手续费",meaning:"这笔账变展示的手续费。创建商户时配置的代收付费率。",valueFrom:`带当前货币符号，保留两位小数。
空值或非数字显示成 0.00。`,display:"页底合计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作信息",code:"remark",name:"备注",meaning:"这笔账变上的说明。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空，不显示「-」。`,interaction:`无点击。
可搜索，占位「请输入备注」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作信息",code:"updateBy",name:"操作人",meaning:"处理这笔商户账变的系统或后台账号。",valueFrom:"直接显示 updateBy。",display:"空值显示英文 system。",interaction:"无点击。",enumText:"",note:"空着时页面固定写 system。"}]}]},{name:"工单列表",pages:[{title:"工单列表",file:"【已核对】工单列表-字段核定.xlsx",notes:["这一页是「工单列表」。页面位置和业务分组取自原表。","打开时提交时间默认当天。最后提交时间、最后操作时间是空的。重置后都清空。","登录限制：0 是已登录，1 是无限制。","平台内部申诉历史的筛选只有「申诉失败」。列表里仍会显示「申诉成功」。","商户下拉没有装上商户。","详情里，处理中或复审、并且自己是当前处理人、还在权限名单里，才有「驳回」「处理完成」。","驳回弹框标题是「驳回备注」。对外区是「用户备注区域（对外）」，占位「请输入用户备注」。预览里驳回会带「驳回原因：」和「点击该处重新提交资料」。完成弹框标题是「处理完成备注」，对外区是「用户备注区域（用户可见）」，预览带「已处理完成：」。两边都有「内部备注区域（仅后台可见）」，占位「请输入内部备注」。按钮是「取消」，以及「确定」或对应的「驳回」「处理完成」。","列表上方有各状态数量。有导出，先确认「确定导出吗？」，成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导。","原表已另存为「工单列表-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
注册手机号改成会员账号同句。
会员ID、序号、UPI ID 本来就一致。
商户名称、订单金额、UTR、当前处理人、提交时间不是这四块里的同一字段，没有改。`],fields:[{position:"列表及详情",alsoOn:"",group:"工单标识与分类",code:"workOrderNo",name:"工单号",meaning:"会员在客户端提交创建工单时系统生成的工单订单号。",valueFrom:`列表按原文显示。
详情空值显示「-」。
示例：GD2026112318483603217`,display:"列表空值留空。",interaction:`可按工单号筛选。
无点击。`,enumText:"",note:""},{position:"列表及详情",alsoOn:"",group:"工单标识与分类",code:"workOrderName",name:"工单名称",meaning:"这张工单展示的名称。取值通过工单配置新增工单时输入的名称。",valueFrom:"有名称才显示，并可悬停。示例：Deposit not received",display:`空值显示「-」。
详情同样空值显示「-」。`,interaction:`无点击。
可按工单名称筛选。`,enumText:"",note:""},{position:"列表及详情",alsoOn:"",group:"工单标识与分类",code:"currentProcessStatus",name:"工单状态",meaning:"这张工单现在处理到哪一步。",valueFrom:"按文案显示成标签。",display:`对不上或空值显示「-」。
待处理蓝色，处理中绿色，已驳回红色，复审橙色，处理完成灰色。
详情同样。`,interaction:"可筛选。",enumText:"1 待处理；2 处理中；3 已驳回；4 复审；5 处理完成。",note:""},{position:"列表及详情",alsoOn:"",group:"工单标识与分类",code:"submitTime",name:"提交时间",meaning:"这张工单第一次提交的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时筛选默认当天。
重置后清空。`,interaction:`可按提交时间筛选。
无点击。`,enumText:"",note:""},{position:"列表及详情",alsoOn:"",group:"工单标识与分类",code:"processingDuration",name:"工单处理耗时",meaning:"页面上给出的处理时长。最后操作时间-提交时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
详情同样。`,interaction:"无点击。",enumText:"",note:""},{position:"列表及详情",alsoOn:"",group:"会员和商户",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:`列表按原文显示。
详情空值显示「-」。`,display:`列表空值留空。
列表和详情都是普通文字。`,interaction:`可按会员ID筛选。
不能点进会员详情。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表及详情",alsoOn:"",group:"会员和商户",code:"registerPhoneNumber",name:"注册手机号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:`列表按原文显示。
详情空值显示「-」。`,display:"列表空值留空。",interaction:`可按注册手机号筛选。
无点击。`,enumText:"",note:"与蚂蚁层级列表「注册手机号」、会员列表「会员账号」同一口径。"},{position:"列表",alsoOn:"",group:"会员和商户",code:"merchantName",name:"商户名称",meaning:"这张工单上的商户名称。",valueFrom:"有名称才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按商户名称筛选。
下拉没有装上商户。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"业务信息",code:"loginLimit",name:"登录限制",meaning:"提交这类工单要不要先登录。",valueFrom:"等于 1 显示无限制，等于 0 显示已登录。",display:"其他值和空值显示「-」。",interaction:"可筛选。",enumText:"0 已登录；1 无限制。",note:`文案和字面容易看反。
1 是无限制，0 是已登录。`},{position:"列表",alsoOn:"",group:"业务信息",code:"currentBusinessStatus",name:"业务状态",meaning:"这张工单最近一次业务动作。",valueFrom:"按文案显示。",display:`空值或对不上的空结果显示「-」。
对得上以外的编码会原样显示。`,interaction:"可筛选。",enumText:"1 用户提交工单；2 锁定工单；3 驳回工单；4 用户更新资料；5 转移工单；6 处理完成。",note:""},{position:"列表",alsoOn:"",group:"业务信息",code:"orderAmount",name:"订单金额",meaning:"列表上这张工单关联的订单金额。",valueFrom:"按原文显示，没有改成两位小数。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"详情里的订单金额在提交历史里，不在这一列。"},{position:"列表",alsoOn:"",group:"业务信息",code:"workOrderTypeName",name:"工单类型",meaning:"这张工单的业务分类。取工单配置里面的配置文案内容。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按工单类型筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"业务信息",code:"appealHistory",name:"平台内部申诉历史",meaning:"关联的平台内部申诉结果。",valueFrom:"按文案显示。",display:"空值显示「-」。",interaction:`筛选里只有「申诉失败」。
列表里 1 仍显示「申诉成功」。`,enumText:"1 申诉成功；2 申诉失败。",note:""},{position:"列表",alsoOn:"",group:"业务信息",code:"relatedOrderNo",name:"平台内部订单号",meaning:"这张工单关联的平台订单号。买入或者卖出订单号",valueFrom:"有单号才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按这个单号筛选。
这一列不能点。`,enumText:"",note:"详情历史里另有可点的订单号。"},{position:"列表",alsoOn:"",group:"处理记录",code:"workOrderHandleCount",name:"工单处理历史次数",meaning:"这张工单记下的历史条数。",valueFrom:"按原文显示。",display:`空值留空。
0 显示 0。`,interaction:"无点击。",enumText:"",note:"待确认业务含义？？"},{position:"列表",alsoOn:"",group:"处理记录",code:"lastSubmitTime",name:"最后提交时间",meaning:"最后一次提交资料的时间。",valueFrom:"按原文显示。",display:`空值留空。
打开时这个筛选是空的。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理记录",code:"lastOperationTime",name:"最后操作时间",meaning:"最近一次后台操作的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开时这个筛选是空的。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理记录",code:"currentHandler",name:"当前处理人",meaning:"现在拿着这张工单的处理人。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按处理人筛选。
无点击。`,enumText:"",note:"详情标题写成「最后操作人」，用的是同一个值。"},{position:"列表",alsoOn:"",group:"处理记录",code:"internalRejectReason",name:"驳回原因",meaning:"列表上展示的驳回原因。查看详情中操作驳回时填入的文案理由（对外）。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理记录",code:"internalCompletionRemark",name:"处理完成备注",meaning:"列表上展示的完成备注。查看详情中操作处理完成时填入的备注文案（对外）。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"处理记录",code:"action",name:"操作",meaning:"锁定、转移、查看详情。",valueFrom:"待处理、还没有下一个处理人、并且在权限名单里，才出现「锁定」。",display:`处理中、已驳回、复审，且下一个处理人是自己，才出现「转移」。
「查看详情」每行都有。`,interaction:`锁定先确认「请确认是否锁定？」，按钮「确认」「取消」。
转移打开「转移」，要选「转交用户」。
查看详情打开「工单详情」。`,enumText:"",note:`页面上还有「批量转移」「批量锁定」。
没勾选时这两个按钮是灰的。`},{position:"列表",alsoOn:"",group:"处理记录",code:"rowSelection",name:"勾选框",meaning:"用来勾选要批量处理的工单。",valueFrom:"待处理且还没有下一个处理人，或者处理中、已驳回、复审且下一个处理人是自己，并且在工单权限名单里，才能勾。",display:"其他行的勾选框是灰的。",interaction:"勾上后才能点批量转移、批量锁定。",enumText:"",note:""},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"currentHandler",name:"最后操作人",meaning:"详情抬头上的处理人。",valueFrom:"和列表当前处理人是同一个值。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:"标题是「最后操作人」，不是另一套账号。"},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"historyHandler",name:"工单处理历史／操作者",meaning:"时间线上每个节点的操作者。",valueFrom:"按原文显示。",display:"没有操作者时这一截是空的，不补「-」。",interaction:"无点击。",enumText:"",note:`时间线上没有单独表头。
操作者、动作、时间写在同一行。`},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"historyAction",name:"工单处理历史／动作",meaning:"时间线上每个节点做了什么。",valueFrom:"按业务状态的文案显示。",display:`对不上显示编码。
转移时后面再写「至」和接收人。`,interaction:"无点击。",enumText:"1 用户提交工单；2 锁定工单；3 驳回工单；4 用户更新资料；5 转移工单；6 处理完成。",note:""},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"businessTime",name:"工单处理历史／时间",meaning:"时间线上每个节点的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"internalRemarkReject",name:"驳回原因（内部）",meaning:"驳回节点里给后台看的原因。查看详情中操作驳回时填入的文案理由（对内）。",valueFrom:"只在驳回节点出现。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"internalRemarkDone",name:"处理备注（内部）",meaning:"处理完成节点里给后台看的备注。查看详情中操作处理完成时填入的备注文案（对内）。",valueFrom:"只在处理完成节点出现。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"工单详情",alsoOn:"",group:"处理时间线",code:"externalRemark",name:"回复用户",meaning:"驳回或完成时写给会员的话。",valueFrom:"这两个节点都会出现这一行。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"utr",name:"UTR",meaning:"会员这次提交里的 UTR。",valueFrom:"标题用配置里的资料项名称，内容按原文显示。",display:`只有用户提交或更新资料的节点，并且带了这项，才会出现。
空内容显示「-」。`,interaction:"无点击。",enumText:"",note:"不是每一张工单都有。"},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"orderNo",name:"订单号",meaning:"会员这次提交里的订单号。",valueFrom:"内容长 21 位，并且以 MR 或 MC 开头，才变成可点文字。",display:`其他内容按原文显示。
空内容显示「-」。`,interaction:`MR 打开撮合页，带上买入单号。
MC 打开撮合页，带上卖出单号。`,enumText:"",note:"只要内容符合这个样子就会可点，不限资料项的名字。"},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"historyAmount",name:"订单金额",meaning:"会员这次提交里的订单金额。",valueFrom:"按提交内容原文显示。",display:"空内容显示「-」。",interaction:"无点击。",enumText:"",note:"和列表上的「订单金额」不是同一格。"},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"标题用配置里的资料项名称。",display:`只有带了这项才出现。
空内容显示「-」。`,interaction:"无点击。",enumText:"",note:"与会员KYC信息「UPI ID」同一口径。"},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"question",name:"问题说明",meaning:"会员这次写的问题说明。",valueFrom:"按提交内容原文显示。",display:`只有带了这项才出现。
空内容显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"payImage",name:"付款截图",meaning:"付款类图片。",valueFrom:"资料类型是图片时出现。",display:"按钮是「点击查看」「点击下载」。",interaction:`点「点击查看」打开预览。
点「点击下载」下载这张图。`,enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"arrivalVideo",name:"到账视频",meaning:"核对到账的视频。",valueFrom:"资料类型是视频时出现。",display:"按钮是「点击查看」「点击下载」。",interaction:`点「点击查看」打开预览。
点「点击下载」下载这个视频。`,enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"accountImage",name:"账户截图",meaning:"收款账户相关的图片。",valueFrom:"资料类型同样是图片，标题用配置里的名称。",display:"按钮是「点击查看」「点击下载」。",interaction:"和付款截图同一套查看、下载。",enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"bankProof",name:"银行证明",meaning:"账户变更用的 PDF。",valueFrom:"资料类型是 PDF 时出现。",display:`按钮是「点击查看」「点击下载」。
有密码并且不是文字 null 时，旁边显示「PDF密码」。`,interaction:`点「点击查看」打开预览。
点「点击下载」下载这个文件。`,enumText:"",note:""},{position:"工单详情历史",alsoOn:"",group:"会员提交资料",code:"pdfPassword",name:"PDF密码",meaning:"这份 PDF 的密码。",valueFrom:"写在银行证明那一行旁边。",display:"没有密码，或者值是文字 null，这一截不出现。",interaction:"无点击。",enumText:"",note:""}]},{title:"工单配置",file:"【已核对】工单配置-字段核定.xlsx",notes:["这一页是「工单配置」。页面位置和业务分组取自原表。","页头按钮是「添加工单」「操作历史」「工单操作权限」。添加弹框标题是「添加工单」，编辑是「编辑工单」。底下按钮是「取消」「预览」「保存」。保存成功提示「成功」。","登录限制：0 是已登录，1 是无限制。新增默认无限制。订单关联选了买入或卖出后，改成已登录，无限制不能选。","工单排序打开时是空的，最小是 1。原表写的新增显示 0，页面不是。","状态开关点下去，确认一律是「确定禁用吗」，通过后写成关闭。","编辑、删除、状态开关能不能点，看的不是工单配置自己的权限。","最后修改时间打开时是空的。操作历史的操作时间打开时是当天。","原表已另存为「工单配置-字段核定-原表.xlsx」。"],fields:[{position:"列表及添加／编辑",alsoOn:"",group:"配置身份与访问",code:"workOrderName",name:"工单名称",meaning:"会员提交入口用的工单名称。",valueFrom:"列表有字就显示，并可悬停。",display:`空值留空，不补「-」。
英文、印地语各有一个名称。
印地语空着时，保存用英文名称。`,interaction:"没填英文名称提示「请输入工单名称」。",enumText:"",note:""},{position:"列表及添加／编辑",alsoOn:"",group:"配置身份与访问",code:"workOrderTypeId",name:"工单类型",meaning:"这套配置属于哪一类工单。",valueFrom:"列表显示类型名称，并可悬停。",display:"空值留空。",interaction:`添加、编辑里必选。
没选提示「请选择工单类型」。
类型可以另开一层维护。`,enumText:"",note:`类型弹层标题也是「工单类型」。
新增要填「工单类型名称」，没填提示「请输入工单类型名称」。
删除确认标题「删除工单类型」，正文「删除此工单类型后，该类型下的所有工单的工单类型将归为“-”。
按钮「确认」「取消」。
保存和删除成功都提示「成功」。`},{position:"列表及添加／编辑",alsoOn:"",group:"配置身份与访问",code:"orderRelation",name:"订单关联",meaning:"这套工单跟哪类订单有关。",valueFrom:"按文案显示。",display:`对不上显示编码。
空结果显示「-」。
新增默认「无」。`,interaction:`必选。
选了买入或卖出之后，登录限制会被改成「已登录」，「无限制」不能选。`,enumText:"0 无；1 买入订单；2 卖出订单。",note:""},{position:"列表及添加／编辑",alsoOn:"",group:"配置身份与访问",code:"loginLimit",name:"登录限制",meaning:"提交这类工单要不要先登录。",valueFrom:"列表：0 显示已登录，其余显示无限制。",display:`新增默认选中「无限制」。
订单关联不是「无」时，改成「已登录」，并且「无限制」不能选。`,interaction:"单选，不是下拉。",enumText:"0 已登录；1 无限制。",note:`列表里空值也会显示成「无限制」。
工单列表里空值是「-」。`},{position:"列表及添加／编辑",alsoOn:"",group:"配置身份与访问",code:"remark",name:"备注",meaning:"这条配置上的说明。",valueFrom:"列表按原文显示，并可悬停。",display:`空值留空。
最多 200 字。
不是必填。`,interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"列表与维护",code:"index",name:"序号",meaning:"当前这一页里的行次。",valueFrom:"按当前页从 1 重新编号。",display:"翻页后从 1 再计。",interaction:"无点击。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"主列表",alsoOn:"",group:"列表与维护",code:"materialItems",name:"资料项",meaning:"这套工单要求会员交哪些资料。",valueFrom:"按逗号拼起来。",display:`空值留空。
对不上的编码那一截是空的。`,interaction:"无点击。",enumText:"1 UTR；2 订单号；3 UPI ID；4 图片；5 视频；6 PDF；7 其他；8 订单金额。",note:""},{position:"主列表",alsoOn:"",group:"列表与维护",code:"status",name:"状态",meaning:"这套工单配置开没开。",valueFrom:"开关本身没有「启用」「禁用」两个字。",display:"等于 1 时开关是开的，其余是关的。",interaction:`点开关，确认一律是「确定禁用吗」，按钮「确定」「取消」。
通过后状态写成关闭。
成功提示「成功」。
没有权限时不能点。`,enumText:"",note:"想打开也会走「确定禁用吗」。"},{position:"主列表",alsoOn:"",group:"列表与维护",code:"updateBy",name:"最后操作人",meaning:"最后改这条配置的后台账号。",valueFrom:"按原文显示。",display:"空值留空，不补「-」。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"列表与维护",code:"updateTime",name:"最后修改时间",meaning:"最后一次修改的时间。",valueFrom:"按原文显示。",display:`空值留空。
打开时筛选是空的。
重置后仍是空的。`,interaction:`可按最后修改时间筛选。
无点击。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"列表与维护",code:"action",name:"操作",meaning:"编辑、删除这条配置。",valueFrom:"有权限才出现。",display:`编辑是蓝色。
删除是红色。`,interaction:`编辑打开「编辑工单」。
删除先确认「请确认是否删除」，按钮「确认」「取消」。
成功提示「成功」。`,enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"配置顺序和语言",code:"sort",name:"工单排序",meaning:"工单入口的排序。",valueFrom:"数字框。",display:`打开时是空的，不是 0。
最小是 1。`,interaction:"没填提示「请输入工单排序」。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"配置顺序和语言",code:"language",name:"语言",meaning:"正在编辑哪一种文案。",valueFrom:"按钮是 English 和 हिंदी。",display:`打开时停在 English。
点 हिंदी 改的是印地语名称和资料项。`,interaction:"印地语名称可以空着，保存时用英文名称。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"type",name:"资料项类型",meaning:"这一项让会员怎么填。",valueFrom:"点「+添加项」后出现可选类型。",display:`选「订单信息」会带出订单号和订单金额两项。
重复添加提示「该项已添加，请勿重复添加」。
一项都没有提示「请添加资料项」。`,interaction:"无其他点击。",enumText:"1 UTR；2 订单信息；3 UPI ID；4 图片；5 视频；6 PDF；7 其他。",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"labelTitle",name:"资料项名称",meaning:"给会员看的这项标题。",valueFrom:"输入框的占位就是这项标题。",display:`文字类下面还有「请输入」加标题。
图片、视频、PDF 的说明占位是「注意事项输入」。
PDF 另有一句「如果PDF文件有密码则填写，无密码则不填写」。`,interaction:"标题空着提示「请输入资料项标题」。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"placeholder",name:"输入提示",meaning:"告诉会员这项怎么填。",valueFrom:"文字类显示「请输入」加上资料项名称。",display:"图片、视频、PDF 用「注意事项输入」。",interaction:"无点击。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"notice",name:"注意事项",meaning:"图片、视频、PDF 下面的说明。",valueFrom:"占位是「注意事项输入」。",display:"不是这三类时没有这一格。",interaction:"无点击。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"isRequired",name:"必填项",meaning:"这项会员交不交都必须有。",valueFrom:"勾选框，字是「必填项」。",display:"订单关联了买入或卖出时，订单号和订单金额被勾上，而且不能改。",interaction:"无其他点击。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"itemSort",name:"资料项排序",meaning:"资料项在会员那边的顺序。",valueFrom:"每项左边有拖动手柄，标题是「项」加序号。",display:"拖完之后，英文和印地语的顺序一起改。",interaction:"无其他点击。",enumText:"",note:""},{position:"添加／编辑",alsoOn:"",group:"资料项定义",code:"itemDelete",name:"资料项删除",meaning:"从这套配置里拿掉一项。",valueFrom:"红色「删除」。",display:"订单号、订单金额在关联了订单时没有删除。",interaction:`点了就从两边语言里去掉。
没有再确认。`,enumText:"",note:""},{position:"操作历史弹层",alsoOn:"",group:"操作历史",code:"workOrderName",name:"工单名称",meaning:"这条历史对应的配置名。",valueFrom:"有名称才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按工单名称筛选。
无点击。`,enumText:"",note:"和主列表的工单名称不是同一张表。"},{position:"操作历史弹层",alsoOn:"",group:"操作历史",code:"content",name:"操作内容",meaning:"这条历史写了做了什么。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"操作历史弹层",alsoOn:"",group:"操作历史",code:"operationType",name:"操作类型",meaning:"这条历史是创建、修改还是删除。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"可筛选。",enumText:"0 创建；1 修改；3 删除。",note:"没有 2。"},{position:"操作历史弹层",alsoOn:"",group:"操作历史",code:"createBy",name:"操作人",meaning:"这条历史显示的后台账号。",valueFrom:"优先显示修改人，没有才显示创建人。",display:"都没有显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"操作历史弹层",alsoOn:"",group:"操作历史",code:"createTime",name:"操作时间",meaning:"这条历史显示的时间。",valueFrom:"优先显示修改时间，没有才显示创建时间。",display:`都没有显示「-」。
打开时筛选默认当天。
重置后清空。`,interaction:`可按操作时间筛选。
无点击。`,enumText:"",note:""},{position:"工单权限管理弹框",alsoOn:"",group:"工单权限",code:"operatorName",name:"账号",meaning:"权限名单里的后台账号。",valueFrom:`列名是「用户名」。
按原文显示。`,display:"空值留空。",interaction:`新增弹框标题是「新增工单操作权限」。
下拉占位是 Please select。
没选提示「请选择用户」。
已经在名单里提示「该用户已添加」。
保存没有成功提示。`,enumText:"",note:""},{position:"工单权限管理弹框",alsoOn:"",group:"工单权限",code:"action",name:"操作",meaning:"把账号从权限名单里去掉。",valueFrom:"红色「删除」，要有权限才出现。",display:"名单上方另有「新增」。",interaction:`删除先确认「请确认是否删除」，按钮「确认」「取消」。
删完没有成功提示。`,enumText:"",note:""}]}]},{name:"挂单管理",pages:[{title:"充值失败记录",file:"【已核对】充值失败记录-字段核定.xlsx",notes:["这一页是「充值失败记录」。页面位置和业务分组取自原表。","打开时充值时间默认当天。重置后时间清空。","页面上「渠道来源」排在「充值时间」前面。核定表按原表顺序。","导出先确认「确定导出吗？」，按钮「确定」「取消」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导，提示「请避开每日23:50-00:10的时间段进行导出操作」。","有「筛选展示列」。操作已注释。商户会员ID不能点进会员详情。","原表已另存为「充值失败记录-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
商户会员ID改成撮合同一句。
商户订单号改成账变记录、会员详情同句。
商户名称、渠道来源、失败类型、充值时间不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantName",name:"商户名称",meaning:"这笔失败记录所属商户的名称。",valueFrom:"有名称才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按商户筛选。
下拉里没有商户，名单没有装上。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"有标识才显示，并可悬停。",display:"空值显示「-」。",interaction:`可筛选。
旁边图标复制，成功提示 copy success。
不能点进会员详情。`,enumText:"",note:"与撮合「商户会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantOrderNo",name:"商户订单号",meaning:"商户侧用于识别对应业务的订单号。",valueFrom:"有单号才显示，并可悬停。",display:"空值显示「-」。",interaction:`可筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与账变记录、会员详情「商户订单号」同一口径。"},{position:"列表",alsoOn:"",group:"金额及时间",code:"failureAmount",name:"充值失败金额",meaning:"这笔失败记录上的充值金额。",valueFrom:"按两位小数显示，不带币种符号。",display:"空值或不是数字时显示 0.00。",interaction:`可按这一列排序。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额及时间",code:"createTime",name:"充值时间",meaning:"记录商户会员发起充值请求时的撮合失败的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时，筛选默认是当天。
重置后时间清空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"失败诊断",code:"sourceType",name:"渠道来源",meaning:"这笔充值从哪类商户渠道进来。",valueFrom:"按返回值显示文案，并可悬停。",display:`对不上时显示编码。
空值留空。`,interaction:"可筛选。",enumText:"1 内部商户UPI充值；2 外部商户UPI充值。",note:""},{position:"列表",alsoOn:"",group:"失败诊断",code:"pendingOrderCount",name:"对应挂单数量",meaning:"失败时记下的同金额挂单数量。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"失败诊断",code:"recommendedAmounts",name:"推荐金额",meaning:"这条失败记录带上的推荐金额。",valueFrom:"有内容才显示，并可悬停。",display:`按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"失败诊断",code:"failureType",name:"失败类型",meaning:"这笔充值失败归成哪一类。",valueFrom:"按返回值显示文案。",display:`没有失败类型时，显示成「撮合失败」。
对不上时留空。`,interaction:"可筛选。",enumText:"1 充值异常；2 撮合失败。",note:"空值被显示成 2。"},{position:"列表",alsoOn:"",group:"失败诊断",code:"requestIp",name:"商户IP",meaning:"这笔失败记录上的商户 IP。",valueFrom:"有内容才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"失败诊断",code:"errorMessage",name:"错误提示",meaning:"这笔失败记下的错误消息。",valueFrom:"有内容才显示，并可悬停。",display:`按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"错误提示具体看业务文档"}]},{title:"挂单列表",file:"【已核对】挂单列表-字段核定.xlsx",notes:["这一页是「挂单列表」。页面位置和业务分组取自原表。","打开时创建时间默认当天。重置后时间清空。","页面上「已拆单数」排在「预拆单金额列表」前面。核定表按原表顺序。","有「筛选展示列」。最大拆单数、最小金额、是否KYC订单、操作都已注释，页面上看不到。","原表已另存为「挂单列表-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
卖出订单类型、订单来源改成撮合同一句。
卖出会员ID、序号本来就一致，没有改。
订单号、创建时间、卖出金额、剩余金额不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"订单时间",code:"createTime",name:"创建时间",meaning:"这条挂单的创建时间。挂单=卖出母订单。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时，筛选默认是当天。
重置后时间清空。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:"此处会剔除剩余金额=0的进行中的母订单。所以会导致和数据看板的母单数据有出入，运营曾多次询问。"},{position:"列表",alsoOn:"",group:"会员信息",code:"memberId",name:"卖出会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击会员ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"订单信息",code:"platformOrder",name:"订单号",meaning:"这条挂单对应的订单号。（显示匹配订单号）",valueFrom:"有单号才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按订单号筛选。
这一列没有复制。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单信息",code:"sourceOrderType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:"有来源才按文案显示。",display:`空值和 0 都显示「内部订单」。
对不上时显示编码。`,interaction:`可筛选。
下拉里没有内部订单KYC、内部订单APP。`,enumText:"0 内部订单；1 快捷提现-UPI；2 快捷提现-银行卡；3 快捷提现-KYC；4 交易所-UPI；5 交易所-银行卡。",note:`原表把 ARB订单、CPB订单 也写在这一项。
页面上这两项在「卖出订单类型」。
与撮合「订单来源」同一口径。`},{position:"列表",alsoOn:"",group:"订单信息",code:"sellOrderType",name:"卖出订单类型",meaning:"这笔卖出订单的资金属性类型。",valueFrom:"按返回值显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"可筛选。",enumText:"1 ARB订单；2 CPB订单。",note:`与撮合「卖出订单类型」同一口径。
卖出订单、母订单列表同句。`},{position:"列表",alsoOn:"",group:"拆单及金额",code:"splitAmountList",name:"预拆单金额列表",meaning:"这条挂单预先拆好的一组金额。",valueFrom:"有内容才显示，并可悬停。",display:"按原文显示，空值显示「-」。",interaction:"无点击。",enumText:"",note:"预拆单逻辑看业务文档"},{position:"列表",alsoOn:"",group:"拆单及金额",code:"splitTimes",name:"已拆单数",meaning:"这条挂单已经拆出的单数。仅记录成功状态下的拆单数量。",valueFrom:"大于等于 0 才显示数字。",display:`0 显示 0。
空值或负数显示「-」。`,interaction:`可按这一列查看。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"拆单及金额",code:"amount",name:"卖出金额",meaning:"这条挂单上已经成功卖出的金额。",valueFrom:"按原文显示，没有改成金额格式。",display:"空值留空。",interaction:`可按这一列排序。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"拆单及金额",code:"maximumAmount",name:"剩余金额",meaning:"这条挂单上还剩的金额。此处的剩余金额不包含撮合中等未成交的金额。",valueFrom:"按原文显示，没有改成金额格式。",display:"空值留空。",interaction:`可按最小剩余金额、最大剩余金额筛选，也可按这一列排序。
无点击。`,enumText:"",note:""}]},{title:"推送金额记录",file:"【已核对】推送金额记录-字段核定.xlsx",notes:["这一页是「推送金额记录」。页面位置和业务分组取自原表。","打开时推送时间默认当天。重置后时间清空。","实际推送金额那一块已注释，里面的万金额、千金额、百金额、最小金额、最大金额都看不到。筛选展示列按钮也已注释。","原表已另存为「推送金额记录-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"推送内容",code:"splitAmountList",name:"推送金额",meaning:"这条记录推出去的一组金额。",valueFrom:"按原文显示。",display:"空值留空，不补「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"推送内容",code:"pushCount",name:"推送数量",meaning:"这条记录推出去的金额个数。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"推送内容",code:"pushTime",name:"推送时间",meaning:"这条推送记录上的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`可按推送时间筛选。
无点击。`,enumText:"",note:""}]},{title:"智能拆单失败记录",file:"【已核对】智能拆单失败记录-字段核定.xlsx",notes:["这一页是「智能拆单失败记录」。页面位置和业务分组取自原表。","打开时充值时间默认当天。重置后时间清空。","有「筛选展示列」。导出和会员详情已注释，页面上看不到。","原表已另存为「智能拆单失败记录-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
商户会员ID改成撮合同一句。
商户订单号改成账变记录、会员详情同句。
会员类型改成会员列表同句。
商户名称、充值时间、充值失败金额不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantName",name:"商户名称",meaning:"这笔失败记录所属商户的名称。",valueFrom:"有名称才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按商户筛选，下拉是商户名称，筛的是商户编码。
旁边图标复制，成功提示 copy success。`,enumText:"",note:`与充值失败记录「商户名称」同一口径。
充值失败记录这一列没有复制，商户下拉也是空的。`},{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"有标识才显示，并可悬停。",display:"空值显示「-」。",interaction:`可筛选。
旁边图标复制，成功提示 copy success。
不能点进会员详情。`,enumText:"",note:`与充值失败记录「商户会员ID」同一口径。
与撮合「商户会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"商户及请求标识",code:"merchantOrderNo",name:"商户订单号",meaning:"商户侧用于识别对应业务的代收订单号。",valueFrom:"有单号才显示，并可悬停。示例：RC20261123181036101096892c",display:"空值显示「-」。",interaction:`可筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:`与充值失败记录「商户订单号」同一口径。
与账变记录、会员详情「商户订单号」同一口径。`},{position:"列表",alsoOn:"",group:"会员信息",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。
每个枚举值的具体来源看业务文档。`,valueFrom:"有类型才显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"可筛选。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:`与智能拆单挂单列表「会员类型」同一口径。
与会员列表、用户等级统计「会员类型」同一口径。`},{position:"列表",alsoOn:"",group:"金额及时间",code:"orderAmount",name:"充值失败金额",meaning:"这笔失败记录上的充值金额。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:`与充值失败记录「充值失败金额」同一口径。
充值失败记录是两位小数。`},{position:"列表",alsoOn:"",group:"金额及时间",code:"createTime",name:"充值时间",meaning:"记录商户会员发起充值请求时的撮合失败的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时，筛选默认是当天。
重置后时间清空。`,interaction:"无点击。",enumText:"",note:"与充值失败记录「充值时间」同一口径。"},{position:"列表",alsoOn:"",group:"挂单供给",code:"orderCountOfRange",name:"对应金额范围挂单数量",meaning:"失败金额所在范围里的挂单数量。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"挂单供给",code:"orderCountOfAll",name:"蚂蚁挂单数量",meaning:"这条失败记录上的蚂蚁挂单数量。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""}]},{title:"智能拆单挂单列表",file:"【已核对】智能拆单挂单列表-字段核定.xlsx",notes:["这一页是「智能拆单挂单列表」。页面位置和业务分组取自原表。","打开时创建时间默认当天。重置后时间清空。","有「筛选展示列」。最小金额、操作已注释，页面上看不到。","原表已另存为「智能拆单挂单列表-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
会员类型改成会员列表同句。
卖出会员ID、序号本来就一致，没有改。
订单号、创建时间、卖出金额、剩余金额不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"订单时间",code:"createTime",name:"创建时间",meaning:"这条挂单的创建时间。挂单=卖出母订单。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时，筛选默认是当天。
重置后时间清空。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:"与挂单列表「创建时间」同一口径。"},{position:"列表",alsoOn:"",group:"会员信息",code:"memberId",name:"卖出会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击会员ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"会员信息",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。
每个枚举值的具体来源看业务文档。`,valueFrom:"有类型才显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"可筛选。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:"与会员列表、用户等级统计「会员类型」同一口径。"},{position:"列表",alsoOn:"",group:"订单信息",code:"platformOrder",name:"订单号",meaning:"这条挂单对应的订单号。（显示匹配订单号）",valueFrom:"有单号才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按订单号筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:`与挂单列表「订单号」同一口径。
挂单列表这一列没有复制。`},{position:"列表",alsoOn:"",group:"金额档位",code:"rangeASplitTimes",name:"金额范围A",meaning:"金额范围 A 上已拆的次数。用户配置每个金额范围的合理拆单。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额档位",code:"rangeBSplitTimes",name:"金额范围B",meaning:"金额范围 B 上已拆的次数。用户配置每个金额范围的合理拆单。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额档位",code:"rangeCSplitTimes",name:"金额范围C",meaning:"金额范围 C 上已拆的次数。用户配置每个金额范围的合理拆单。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额档位",code:"rangeDSplitTimes",name:"金额范围D",meaning:"金额范围 D 上已拆的次数。用户配置每个金额范围的合理拆单。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额档位",code:"rangeESplitTimes",name:"金额范围E",meaning:"金额范围 E 上已拆的次数。用户配置每个金额范围的合理拆单。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"拆单及金额",code:"alreadySplitTimes",name:"已拆单数",meaning:"这条挂单已经拆出的单数。已经成功卖出的子订单",valueFrom:"按原文显示。",display:`空值留空。
0 显示 0。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:`与挂单列表「已拆单数」同一口径。
挂单列表里空值或负数显示「-」。`},{position:"列表",alsoOn:"",group:"拆单及金额",code:"amount",name:"卖出金额",meaning:"这条挂单上已经成功卖出的金额。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:`可按这一列排序。
无点击。`,enumText:"",note:`与挂单列表「卖出金额」同一口径。
挂单列表按原文显示。`},{position:"列表",alsoOn:"",group:"拆单及金额",code:"maximumAmount",name:"剩余金额",meaning:"这条挂单上还剩的金额。此处的剩余金额不包含撮合中等未成交的金额。",valueFrom:"按千分位显示。",display:"空值或不是数字时显示 0。",interaction:`可按最小剩余金额、最大剩余金额筛选，也可按这一列排序。
无点击。`,enumText:"",note:`与挂单列表「剩余金额」同一口径。
挂单列表按原文显示。`}]}]},{name:"推送管理",pages:[{title:"APP推送模板",file:"【已核对】APP推送模板-字段核定.xlsx",notes:["这一页是「APP推送模板」。页面位置和业务分组取自原表。","页面上只有编辑，没有新增按钮。","正文在列表里按富文本显示。只剩一个空段落时，保存会提示「请输入模板内容」。","原表已另存为「APP推送模板-字段核定-原表.xlsx」。"],fields:[{position:"列表及编辑",alsoOn:"",group:"通知内容",code:"title",name:"模板标题",meaning:"这条 APP 推送的标题。",valueFrom:"有标题才显示，并可悬停。",display:`空值显示「-」。
编辑必填，最多 50 字。`,interaction:"没填提示「请输入模板标题」。",enumText:"",note:""},{position:"列表及编辑",alsoOn:"",group:"通知内容",code:"content",name:"模板内容",meaning:"这条 APP 推送的正文。",valueFrom:"列表按富文本显示。",display:`空值留空。
编辑是富文本框。`,interaction:"没填，或只有一个空段落，提示「请输入模板内容」。",enumText:"",note:""},{position:"列表及编辑",alsoOn:"",group:"通知内容",code:"remark",name:"模板描述",meaning:"给运营看的模板说明。",valueFrom:"有字才显示。",display:`空值显示「-」。
编辑不是必填。`,interaction:"空着可以保存。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"模板状态",code:"status",name:"状态",meaning:"这条模板是启用还是禁用。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`启用绿色，禁用红色。
空值是红色「禁用」。`,interaction:"编辑弹框里也有开关，字是「启用」「禁用」，默认关。",enumText:"1 启用；其余 禁用。",note:`原表这一项写在列表。
编辑里同样有。`},{position:"列表",alsoOn:"",group:"审计信息",code:"createBy",name:"添加人",meaning:"添加这条模板的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createTime",name:"添加时间",meaning:"这条模板的添加时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateBy",name:"操作人",meaning:"最近改这条模板的后台账号。",valueFrom:"按原文显示。",display:"空值留空，不补「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateTime",name:"最后更新时间",meaning:"这条模板最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作入口",code:"action",name:"操作",meaning:"编辑这条模板。",valueFrom:"有权限才出现「编辑」。",display:"弹框标题是「修改APP推送模板」。",interaction:`先确认「确认修改」，按钮「是」「否」。
成功提示「修改成功」。
取消是「关闭」。`,enumText:"",note:"页面上没有新增。"}]},{title:"app推送渠道管理",file:"【已核对】app推送渠道管理-字段核定.xlsx",notes:["这一页是「app推送渠道管理」。页面位置和业务分组取自原表。","列表不分页，也没有搜索。","编辑入口已注释，页面上没有操作列。","原表已另存为「app推送渠道管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"渠道配置",code:"pushChannelId",name:"渠道ID",meaning:"这条 APP 推送渠道的标识。",valueFrom:"列表直接显示。",display:`按原文显示。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"渠道配置",code:"pushChannelCode",name:"渠道代码",meaning:"这条渠道的代码。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"渠道配置",code:"status",name:"状态",meaning:"这条渠道是启用还是禁用。",valueFrom:"等于 1 时开关是开的，其余是关的。",display:`开关上的字是「启用」「禁用」。
没有权限时不能点。`,interaction:`打开确认「确定启用吗」，关闭确认「确定禁用吗」。
按钮「确定」「取消」。
成功提示「成功」。`,enumText:"1 开；其余 关。",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createBy",name:"添加人",meaning:"添加这条渠道的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createTime",name:"添加时间",meaning:"这条渠道的添加时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateBy",name:"操作人",meaning:"最近改这条渠道的后台账号。",valueFrom:"按原文显示，页面不改格式。",display:"空值留空。",interaction:"无点击。",enumText:"",note:`原表样例像时间。
页面按返回原文显示。`},{position:"列表",alsoOn:"",group:"审计信息",code:"updateTime",name:"最后更新时间",meaning:"这条渠道最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""}]},{title:"推送方式管理",file:"【已核对】推送方式管理-字段核定.xlsx",notes:["这一页是「推送方式管理」。页面位置和业务分组取自原表。","页面上只有编辑，没有新增按钮。","删除标志里，已删除是绿色，未删除是红色。编辑选项是「已删除」「未删除」，不是 deleted-1。","设备类型没选时，提示写的是「请输入」，控件是下拉。","原表已另存为「推送方式管理-字段核定-原表.xlsx」。"],fields:[{position:"列表及编辑",alsoOn:"",group:"推送配置",code:"deviceType",name:"设备类型",meaning:"这条配置用在哪种终端。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
编辑必填。`,interaction:"没选提示「请输入设备类型」，控件是下拉。",enumText:"1 安卓；2 IOS；3 H5；4 套壳APP。",note:""},{position:"列表及编辑",alsoOn:"",group:"推送配置",code:"pushType",name:"推送类型",meaning:"这条配置用哪种推送。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
编辑必填。`,interaction:"没选提示「请选择推送类型」。",enumText:"1 邮箱；2 APP推送；3 H5；4 WathsApp。",note:"WathsApp 的拼写是页面原文。"},{position:"列表及编辑",alsoOn:"",group:"推送配置",code:"deleted",name:"删除标志",meaning:"这条配置有没有标成删除。",valueFrom:"等于 1 显示已删除，其余显示未删除。",display:`已删除是绿色，未删除是红色。
空值也是红色「未删除」。`,interaction:`无点击。
编辑里要选。`,enumText:"1 已删除；0 未删除。",note:"点修改时没有单独拦住没选。"},{position:"列表及编辑",alsoOn:"",group:"推送配置",code:"status",name:"状态",meaning:"这条推送方式是启用还是禁用。",valueFrom:"等于 1 显示绿色「启用」，其余显示红色「禁用」。",display:`数字 1 和字符串 1 都算启用。
空值是红色「禁用」。`,interaction:`编辑里是开关，字是「启用」「禁用」。
开关打开时记成字符串 1，新增默认关。`,enumText:"1 启用；其余 禁用。",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createBy",name:"添加人",meaning:"添加这条配置的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createTime",name:"添加时间",meaning:"这条配置的添加时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateBy",name:"操作人",meaning:"最近改这条配置的后台账号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateTime",name:"最后更新时间",meaning:"这条配置最后更新的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作入口",code:"action",name:"操作",meaning:"编辑这条推送方式。",valueFrom:"有权限才出现「编辑」。",display:"弹框标题是「修改推送方式管理」。",interaction:`先确认「确认修改」，按钮「是」「否」。
成功提示「修改成功」。
取消是「关闭」。`,enumText:"",note:"页面上没有新增。"}]},{title:"邮箱发件管理",file:"【已核对】邮箱发件管理-字段核定.xlsx",notes:["这一页是「邮箱发件管理」。页面位置和业务分组取自原表。","新增默认：平台阿里云，每日配额 2000，每秒发送量 20，发件地址「使用账号地址」，权重 1，回信和数据跟踪都关，过滤和退订都是默认策略。新记录状态是禁用，表单里没有状态开关。","保存成功一律提示「编辑成功」，新增也是这句。标题是「新增发件邮箱」或「编辑发件邮箱」。","回信地址、回信地址别名在开关打开后才出现，而且是数字框。空着也能保存。","过滤级别、退订链接类型在列表里显示编码，下拉里才是中文。","配置说明那段已注释，页面上看不到。","导出群发对象点下去没有成功提示。","原表已另存为「邮箱发件管理-字段核定-原表.xlsx」。"],fields:[{position:"列表及新增／编辑",alsoOn:"",group:"邮箱身份",code:"accountName",name:"邮箱账号",meaning:"发件用的邮箱地址。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
新增和编辑必填。
没填提示「请输入邮箱账号」。
格式不对提示「邮箱格式不正确」。`,enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"邮箱身份",code:"platformType",name:"平台账号类型",meaning:"这个发件账号走哪个平台。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
新增默认阿里云。`,interaction:"没选提示「请选择平台账号类型」。",enumText:"1 阿里云；2 AWS。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"邮箱身份",code:"accountType",name:"邮箱类型",meaning:"这个发件账号用来做什么。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
空字符串会显示成「验证码」。
新增时不预选。`,interaction:"没选提示「请选择邮箱类型」。",enumText:"0 验证码；1 通知型；2 群发型。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"邮箱身份",code:"fromAlias",name:"邮箱别名",meaning:"发件时显示的别名。用值：arbpay。",valueFrom:"有字才显示，并可悬停。",display:`空值显示「-」。
不是必填。`,interaction:"空着可以保存。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"邮箱身份",code:"addressType",name:"发件地址类型",meaning:"发信时用哪种地址。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
空字符串会显示成「随机发信地址」。
新增默认「使用账号地址」。`,interaction:"没选提示「请选择发件地址类型」。",enumText:"0 随机发信地址；1 使用账号地址；2 使用全球域名。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"发送额度与分配",code:"dailyQuota",name:"每日配额",meaning:"这个账号每天的发送配额。",valueFrom:"按原文显示。",display:`新增预填 2000。
最小 0。
0 或空过不了。`,interaction:"没填或小于 0，提示「请输入每日配额」。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"发送额度与分配",code:"maxEmailPerSecond",name:"每秒发送量",meaning:"这个账号每秒能发多少。",valueFrom:"按原文显示。",display:`新增预填 20。
最小 0，最大 100。
0 或空过不了。`,interaction:"没填或小于 0，提示「请输入每秒发送量」。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"发送额度与分配",code:"weight",name:"邮箱权重",meaning:"同类账号分配时的权重。",valueFrom:"按原文显示。",display:`新增预填 1。
最小 1，最大 100。`,interaction:"没填或是 0，提示「请输入邮箱权重」。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"replyToAddress",name:"启用回信地址",meaning:"有没有单独的回信地址。",valueFrom:`列表看回信地址有没有字。
有字显示启用，没有显示禁用。`,display:"表单是开关，字是「启用」「禁用」，新增默认关。",interaction:`打开后才出现回信地址和回信地址别名。
这两项是数字框。
空着也能保存。`,enumText:"有回信地址 启用；没有 禁用。",note:`列表这一列不显示地址本身。
地址在「回信地址」。`},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"retryAddress",name:"回信地址",meaning:"启用后要填的回信地址。",valueFrom:"有字才显示，并可悬停。",display:`空值显示「-」。
开关关着时，表单里不出现。`,interaction:"开关打开后出现，控件是数字框。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"retryAliasName",name:"回信地址别名",meaning:"回信时显示的名字。",valueFrom:"有字才显示，并可悬停。",display:`空值显示「-」。
开关关着时，表单里不出现。`,interaction:"开关打开后出现，控件也是数字框。",enumText:"",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"clickTrace",name:"启用数据跟踪",meaning:"要不要做数据跟踪。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`数字 1 和字符串 1 都算启用。
开关字是「启用」「禁用」，打开时记成字符串 1，新增默认关。`,interaction:"打开后才出现「邮件标签」，并且必填。",enumText:"1 启用；其余 禁用。",note:""},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"unSubscribeFilterLevel",name:"过滤级别",meaning:"发送时怎么过滤退订地址。",valueFrom:"列表按编码原文显示，不换成中文。",display:`悬停可看全文。
空值留空。
新增默认选中「采用默认策略，批量地址采用发信地址级别过滤」。`,interaction:"下拉里才是中文。",enumText:"disabled 不过滤；default 采用默认策略，批量地址采用发信地址级别过滤；mailfrom 发信地址级别过滤；mailfrom_domain 发信域名级别过滤；edm_id 账号级别过滤。",note:"列表看到的是 disabled、default 这些编码。"},{position:"列表及新增／编辑",alsoOn:"",group:"回复与跟踪策略",code:"unSubscribeLinkType",name:"退订链接类型",meaning:"退订链接怎么生成。",valueFrom:"列表按编码原文显示，不换成中文。",display:`悬停可看全文。
空值留空。
新增默认选中默认策略那一项。`,interaction:"下拉里才是中文。",enumText:"disabled 不生成；default 采用默认策略：对批量类型的发信地址发给特定域名时会生成退订链接，如带有关键字 gmail、yahoo、google、aol.com、hotmail、outlook、ymail.com 等。",note:"列表看到的是 disabled 或 default。"},{position:"列表",alsoOn:"",group:"发件账号状态",code:"status",name:"状态",meaning:"这个发件账号是启用还是禁用。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`启用绿色，禁用红色。
新增表单里的状态开关已注释。
新保存的记录默认是禁用。`,interaction:`行内按钮看当前状态。
当前启用时按钮是「禁用」，确认「确定禁用吗」。
当前禁用时按钮是「启用」，确认「确定启用吗」。
按钮「是」「否」。
成功提示「成功」。`,enumText:"1 启用；其余 禁用。",note:""},{position:"列表",alsoOn:"",group:"发件账号状态",code:"tagName",name:"邮件标签",meaning:"这条发件配置上的邮件标签。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:`无点击。
只有「启用数据跟踪」打开后，表单才出现这一项。
没填提示「请输入邮件标签」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"发件账号状态",code:"action",name:"操作",meaning:"编辑、改状态、删除。",valueFrom:"三个按钮都要权限才出现。",display:`编辑是蓝色。
当前启用时状态按钮是红色「禁用」，当前禁用时是绿色「启用」。
删除是红色。`,interaction:`编辑标题是「编辑发件邮箱」，新增标题是「新增发件邮箱」。
保存按钮是「保存」，取消是「取消」。
新增和编辑保存成功都提示「编辑成功」。
删除确认「确定要删除吗?」，按钮「是」「否」，成功提示「成功」。`,enumText:"",note:""},{position:"导出群发对象弹框",alsoOn:"",group:"群发对象导出",code:"sendType",name:"群发对象",meaning:"要导出哪一批会员。",valueFrom:"打开时已选「今日登陆过会员」。",display:`下拉可以改。
改完会重新数人数。`,interaction:"无其他点击。",enumText:"0 所有会员；1 今日登陆过会员；3 3天内登陆过会员；7 7天内登陆过会员；30 30天内登陆过会员。",note:""},{position:"导出群发对象弹框",alsoOn:"",group:"群发对象导出",code:"memberNo",name:"统计共有…名会员",meaning:"当前范围里有多少会员。",valueFrom:"把接口返回的人数嵌进「统计共有{m}名会员」。",display:`打开页时已经按「今日登陆过会员」取过一次。
返回的不是数字时，原样放进这句话。`,interaction:`点「导出」后关掉弹框，页面上没有成功提示。
左边按钮是「取消」。`,enumText:"",note:""}]}]},{name:"用户等级",pages:[{title:"用户等级统计",file:"【已核对】用户等级统计-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","明细里的余额、买入次数、买入金额、卖出次数、卖出金额，和会员列表用的是同一套字段。本页余额的列名是「余额」，会员列表叫「可用余额」。","备注只展示明细返回的一段文字。会员列表的备注是拆开的多条标签。","原表已另存为「用户等级统计-字段核定-原表.xlsx」。"],fields:[{position:"用户等级统计",alsoOn:"",group:"",code:"level",name:"等级",meaning:`系统记录的会员等级。
用户等级配置模块可新增和配置升级条件，会员满足条件后系统会自动更新等级。`,valueFrom:"主表用 level 换成 L0 到 L10。详情标题用同一行的等级数字，写成「用户等级统计-L等级」。",display:"对不上 L0–L10 时主表这一格是空白。主表的翻页条是藏起来的。",interaction:"点这一行的「查看详情」，打开该等级的会员明细。",enumText:"0 L0；1 L1；2 L2；3 L3；4 L4；5 L5；6 L6；7 L7；8 L8；9 L9；10 L10。",note:`与会员列表「用户等级」同一口径。
本页列名是「等级」。`},{position:"用户等级统计",alsoOn:"",group:"",code:"num",name:"人数",meaning:"每个等级所显示的会员人数。",valueFrom:"主表直接展示 num，再加千分位。页面不在这里去重，也不和明细逐条对账。",display:"空或非数字显示 0。不能点人数本身。",interaction:"看明细要点「查看详情」。",enumText:"",note:"人数范围、按哪个时点统计，页面没有写。"},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"id；查询 memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"明细列表展示 id。查询框交给 memberId，一次查一个。",display:"蓝色链接，旁边有复制图标。复制成功提示 copy success。",interaction:"点击打开全屏会员详情。查询提示「请输入会员ID」。点「重置」只清空会员 ID，等级和当时带入的商户还在。",enumText:"",note:`明细默认 20 条/页，可选 10、20、50、100，底部显示「一共 N 条」。
与会员列表「会员ID」同一口径。
列表展示的是 id，查询用 memberId。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"merchantName；打开明细时带入 merchantCode",name:"商户名称",meaning:"会员明细记录中显示的商户。",valueFrom:"明细直接展示 merchantName。主表查询选的是所属商户，点「查看详情」时把当时查过的商户一起带进明细。",display:"有名称时过长省略，悬停看全文。空值显示「-」。明细里不能再选商户。",interaction:"悬停看全文。主表查询提示「请选择所属商户」，可搜索、可清空。选项是商户账号名称。",enumText:"",note:"列名是「商户名称」。和会员列表的「来源商户」是同一个。"},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。
每个枚举值的具体来源看业务文档。`,valueFrom:"明细按 memberType 换成文案。对不上时按原值显示。",display:"原样显示对应文案。",interaction:"无点击去向。没有会员类型查询。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:"会员列表「会员类型」同一口径。"},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"remark",name:"备注",meaning:"该条会员明细所显示的备注。核定补充：备注的信息来源待分析代码确认。",valueFrom:`明细直接展示这一行返回的 remark。
页面没有再去会员资料里取。`,display:"过长时单行省略，悬停看全文。空着就是空白，不是「-」。",interaction:"悬停看全文。",enumText:"",note:`会员列表上的备注是拆开的多条标签。这里是一整段文字。
两边是不是同一份内容，页面没有写。
此处的备注数据取值来源待核定。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"totalBalance",name:"余额",meaning:"三类账户余额（ARB/CPB/USDT）直接相加，再减去冻结金额、交易中金额、限制交易金额后的余额。",valueFrom:"明细用 totalBalance。这和会员列表「可用余额」是同一个字段。页面不在这里重算。",display:"列名是「余额」。千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。",interaction:"无点击去向。",enumText:"",note:`会员列表里这一字段的列名是「可用余额」。本页列名是「余额」。
与会员列表「可用余额」同一口径。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"totalBuyCount",name:"买入次数",meaning:"会员账号中所有买入成功的订单累计笔数。",valueFrom:"和会员列表「买入次数」用的是同一个 totalBuyCount。页面不另算。",display:"千分位。空或非数字显示 0。",interaction:"无点击去向。",enumText:"",note:`计入哪些订单，跟会员列表同一字段，本页没有另写口径。
与会员列表「买入次数」同一口径。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"totalBuyAmount",name:"买入金额",meaning:"会员账号中所有买入成功的订单累计金额。",valueFrom:"和会员列表「买入金额」用的是同一个 totalBuyAmount。页面不另算。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。",interaction:"无点击去向。",enumText:"",note:`期间、计入哪些订单、币种，跟会员列表同一字段，本页没有另写。
与会员列表「买入金额」同一口径。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"totalSellCount",name:"卖出次数",meaning:"会员账号中所有卖出成功的子订单累计笔数。",valueFrom:"和会员列表「卖出次数」用的是同一个 totalSellCount。页面不另算。",display:"千分位。空或非数字显示 0。",interaction:"无点击去向。",enumText:"",note:`母单还是子单，跟会员列表同一字段，本页没有另写。
与会员列表「卖出次数」同一口径。`},{position:"用户等级统计 / 会员明细",alsoOn:"",group:"",code:"totalSellAmount",name:"卖出金额",meaning:"会员账号中所有卖出成功的子订单累计金额。",valueFrom:"和会员列表「卖出金额」用的是同一个 totalSellAmount。页面不另算。",display:"千分位，固定两位小数，不带货币符号。空或非数字显示 0.00。",interaction:"无点击去向。",enumText:"",note:`原表提到次数为 0 仍有金额的样例。页面不校验次数和金额是否对得上。
与会员列表「卖出金额」同一口径。`}]},{title:"用户等级配置",file:"【已核对】用户等级配置-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","列表标题是买入次数、卖出次数。编辑标题是买入成功笔数、卖出成功笔数。","L5 及以上不能勾选非蚂蚁会员。两项同时适用时，列表文案是「非蚂蚁会员/蚂蚁会员」。","原表已另存为「用户等级配置-字段核定-原表.xlsx」。"],fields:[{position:"用户等级配置",alsoOn:"",group:"",code:"level",name:"等级",meaning:"用户等级配置所对应的等级。",valueFrom:"列表和编辑都用 level，换成 L0 到 L10。编辑里只展示，不能改。",display:"对不上 L0–L10 时这一格是空白。整表一次列出，没有翻页。新增按钮是收起的，本页不能新增。",interaction:"点「编辑」打开。保存成功提示「编辑成功」。",enumText:"0 L0；1 L1；2 L2；3 L3；4 L4；5 L5；6 L6；7 L7；8 L8；9 L9；10 L10。",note:""},{position:"用户等级配置",alsoOn:"",group:"",code:"applicableGroup",name:"适用会员类型",meaning:"可应用本行等级条件的会员类型。",valueFrom:"列表按 applicableGroup 换成文案。两项都适用时，保存的值是 2。编辑打开 2 时，两个都勾上。",display:"对不上时显示原来的数值。",interaction:"编辑是复选，标了必填。没选就保存，提示「请选择适用会员类型」。L5 及以上，「非蚂蚁会员」不能勾。",enumText:"0 蚂蚁会员；1 非蚂蚁会员；2 非蚂蚁会员/蚂蚁会员。",note:"两项同时适用时，列表文案是「非蚂蚁会员/蚂蚁会员」。其实就是全部会员的意思。"},{position:"用户等级配置",alsoOn:"",group:"",code:"sellNum",name:"卖出次数",meaning:"该等级配置的卖出成功笔数门槛。",valueFrom:"列表和编辑都用 sellNum。页面不在这里数母单或子单。",display:`列表标题是「卖出次数」。
有笔数时显示「>=笔数」；是 0 或空时只显示 0，没有 >=。
编辑标题是「卖出成功笔数」，前面固定 ≥，最小 0，最大 999。旁边提示「仅支持输入0-999范围内的数字」。`,interaction:"编辑里填写。小于 0 时提示「请输入卖出成功笔数」。",enumText:"",note:`统计的是成交子单。
输入框标了必填；没填时保存不会拦住，只有小于 0 才提示。`},{position:"用户等级配置",alsoOn:"",group:"",code:"buyNum",name:"买入次数",meaning:"该等级配置的买入成功笔数门槛。",valueFrom:"列表和编辑都用 buyNum。页面不在这里数订单，也没有统计周期。",display:`列表标题是「买入次数」。
有笔数时显示「>=笔数」；是 0 或空时只显示 0。
编辑标题是「买入成功笔数」，前面固定 ≥，最小 0，最大 999。旁边提示「仅支持输入0-999范围内的数字」。`,interaction:"编辑里填写。小于 0 时提示「请输入买入成功笔数」。",enumText:"",note:"没填时保存不会拦住，只有小于 0 才提示。"},{position:"用户等级配置",alsoOn:"",group:"",code:"amount",name:"净买卖金额",meaning:`该等级配置的净买卖金额门槛。
使用特殊公式计算的、剔除会员商户端充值和提现情况的纯钱包内部买卖交易金额量。
公式算法见业务文档。`,valueFrom:"列表和编辑都用 amount。页面不在这里算净额。",display:"列表原样显示数字，没有 ≥，没有千分位，没有货币符号。编辑前面固定 ≥，最小 0，最大 9999999。旁边提示「仅支持输入0-9999999范围内的数字」。",interaction:"编辑里填写。小于 0 时提示「请输入净买卖金额」。",enumText:"",note:`没填时保存不会拦住，只有小于 0 才提示。
与会员列表「净买卖金额」同一口径。`},{position:"用户等级配置",alsoOn:"",group:"",code:"updateBy；没有更新人时用 createBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:"先显示 updateBy。没有更新人时显示 createBy。",display:"原样显示。空值没有单独的「-」。",interaction:"无点击去向。",enumText:"",note:"始终为最后保存人。"},{position:"用户等级配置",alsoOn:"",group:"",code:"updateTime；没有更新时间时用 createTime",name:"最后更新时间",meaning:"该等级配置记录最近一次更新的时间。",valueFrom:"先显示 updateTime。没有更新时间时显示 createTime。单元格不再改格式。",display:"按返回值原样显示。空值没有单独的「-」。",interaction:"无点击去向。",enumText:"",note:"时区、没改内容就保存会不会刷新，页面没有写。"}]},{title:"福利配置",file:"【已核对】福利配置-字段核定.xlsx",notes:["字段理解优先采用原表最后一列黄底备注。黄底为空时，只保留能从页面对上的含义。","自选买入在后台只有这一处开关。对应客户端买入的哪一栏，页面没有写。","单次限额没填时，提示文案是「分」。","原表已另存为「福利配置-字段核定-原表.xlsx」。"],fields:[{position:"福利配置",alsoOn:"",group:"",code:"level",name:"等级",meaning:"用户等级配置所对应的等级。",valueFrom:"列表和编辑都用 level，换成 L0 到 L10。编辑里只展示，不能改。",display:"列表标题是「等级」。编辑标题是「用户等级」，加粗显示。对不上 L0–L10 时这一格是空白。整表一次列出，没有翻页。",interaction:"点「编辑」打开。保存成功提示「编辑成功」。",enumText:"0 L0；1 L1；2 L2；3 L3；4 L4；5 L5；6 L6；7 L7；8 L8；9 L9；10 L10。",note:""},{position:"福利配置",alsoOn:"",group:"",code:"singleAmountLimit",name:"单次限额",meaning:"会员单笔买入的额度限制。",valueFrom:"列表直接展示 singleAmountLimit。页面不在这里判断适用哪类买入。",display:"列表用千分位，不强制两位小数，没有货币符号。空或非数字显示 0。编辑框后缀是 ARB，最小 0，没有上限，没有小数位限制。",interaction:"编辑里填写。没填时提示「分」。可以填 0。",enumText:"",note:`0 代表不限额还是限额为 0，页面没有写。
提示文案是「分」，不是「请输入单次限额」。`},{position:"福利配置",alsoOn:"",group:"",code:"selfSelectionBuy",name:"自选买入",meaning:"自选买入属于买入的具体哪一个栏目需要分析代码确认。",valueFrom:"列表和编辑都用 selfSelectionBuy。后台只有这一处开关，没有写它对应买入里的哪一个栏目。",display:"0 为红色「关闭」。1 为「开启」。没有值时按 0，显示红色「关闭」。",interaction:"编辑下拉可选「关闭」「开启」，可清空。没选就保存，提示「请选择是否开启自选买入」。",enumText:"0 关闭；1 开启。",note:"客户端买入的哪一栏受这个开关控制，这个页面没有写。预计是UPI栏目，具体待核对。"},{position:"福利配置",alsoOn:"",group:"",code:"updateBy；没有更新人时用 createBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:"先显示 updateBy。没有更新人时显示 createBy。",display:"原样显示。空值没有单独的「-」。",interaction:"无点击去向。",enumText:"",note:"始终为最后保存人。"},{position:"福利配置",alsoOn:"",group:"",code:"updateTime；没有更新时间时用 createTime",name:"最后更新时间",meaning:"该等级配置记录最近一次更新的时间。",valueFrom:"先显示 updateTime。没有更新时间时显示 createTime。单元格不再改格式。",display:"按返回值原样显示。空值没有单独的「-」。",interaction:"无点击去向。",enumText:"",note:"时区、没改内容就保存会不会刷新，页面没有写。"}]}]},{name:"系统管理",pages:[{title:"IP白名单",file:"【已核对】IP白名单-字段核定.xlsx",notes:["这一页是「IP白名单」。页面位置和业务分组取自原表。","编辑入口已注释。新增时 IP、后台类型、备注没填，提示是英文。","列表状态是启用、禁用。表单开关上的字是开、关，默认开。","禁用和启用各有一段说明。删除成功提示是「成功」，新增成功提示是「添加成功」。","原表已另存为「IP白名单-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"名单信息",code:"id",name:"ID",meaning:"系统为这条白名单数据生成的唯一标识编码。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表、新增、查询",alsoOn:"",group:"名单信息",code:"ip",name:"IP",meaning:"这条白名单放行的地址。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「IP查询」。
新增必填。`,enumText:"",note:`没填提示英文 Please input IP!。
编辑入口已注释。`},{position:"列表、新增",alsoOn:"",group:"名单信息",code:"clientType",name:"后台类型",meaning:"这条白名单用在哪个后台。",valueFrom:"按返回值显示文案。",display:`对不上时格子留空。
新增必选，占位「请选择类型」。`,interaction:"无点击。",enumText:"1 总后台；2 商户后台。",note:"没选提示英文 Please select Backstage type!。"},{position:"列表、新增",alsoOn:"",group:"名单信息",code:"remark",name:"备注",meaning:"这条白名单的说明。新增时输入的备注文案信息。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
新增必填。`,enumText:"",note:"没填或只有空格，提示英文 Please input remark!。"},{position:"列表、新增",alsoOn:"",group:"名单信息",code:"status",name:"状态",meaning:"这条白名单是启用还是禁用。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`启用绿点，禁用红点。
新增开关默认开，开关上的字是「开」「关」。`,interaction:"点「禁用」或「启用」后另有确认框。",enumText:`列表：1 启用；其余 禁用。
表单：1 开；0 关。`,note:"确认文案见操作。"},{position:"列表",alsoOn:"",group:"审计信息",code:"createBy",name:"创建人",meaning:"创建这条白名单的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createTime",name:"创建时间",meaning:"这条白名单的创建时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateBy",name:"操作人",meaning:"这条白名单上的操作账号。",valueFrom:"按原文显示。",display:`空值留空。
可以和创建人不同。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateTime",name:"操作时间",meaning:"这条白名单上的操作时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"名单信息",code:"action",name:"操作",meaning:"启用、禁用或删除这条白名单。",valueFrom:`当前是启用时按钮是「禁用」，否则是「启用」。
删除要权限。`,display:"编辑已注释，页面上没有。",interaction:`禁用确认标题「确认禁用该IP？」，说明「禁用后，该记录将不再用于对应后台的IP白名单放行。
记录会保留，后续可重新启用。
」。
按钮「取消」「确认禁用」。
启用标题「确认启用该IP？」，说明「启用后，该记录将恢复用于对应后台的IP白名单校验。
登录仍需通过账号、密码及其他现有验证。
」。
按钮「取消」「确认启用」。
成功分别是「禁用成功」「启用成功」。
失败提示「操作失败，请稍后重试」。
删除确认后成功提示「成功」。`,enumText:"",note:`原表没有这一列。
新增成功提示「添加成功」，标题是「新增IP白名单」。
取消按钮是「关闭」。`}]},{title:"用户管理",file:"【已核对】用户管理-字段核定.xlsx",notes:["这一页是「用户管理」。页面位置和业务分组取自原表。","列表列名是「角色状态」，表单标签是「状态」。新增默认开。","昵称只在列表里。新增、编辑表单的昵称、手机、邮箱都已注释。","密码要 8 到 16 位，并且大写、小写、数字、特殊字符里至少两类。另外不能包含用户名、连续字母、连续数字、三个相同字符，以及 demo、test、admin、null、mock、dev、prod。","页面按钮是「新增用户」，弹框标题是「添加用户」。","原表已另存为「用户管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"账号与角色",code:"id",name:"ID",meaning:"这个后台账号的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表、查询、新增、编辑",alsoOn:"",group:"账号与角色",code:"username",name:"用户名",meaning:"后台账号的登录名。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入用户名」。
新增和编辑必填。`,enumText:"",note:"没填提示「请输入用户名」。"},{position:"列表、查询、新增、编辑",alsoOn:"",group:"账号与角色",code:"listRole",name:"角色",meaning:"这个账号挂了哪些角色。",valueFrom:"把角色名称排在一起。",display:`可以有多个。
悬停可看全部。`,interaction:`无点击。
筛选是下拉，占位「请选择角色」，选项来自角色列表。`,enumText:"",note:"没选提示「请选择角色」。"},{position:"列表",alsoOn:"",group:"账号与角色",code:"nickname",name:"昵称",meaning:"列表上的显示名。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"新增和编辑表单里的昵称已注释，页面上填不了。"},{position:"列表、新增、编辑",alsoOn:"",group:"账号与角色",code:"status",name:"角色状态",meaning:"这个账号是启用还是禁用。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`启用绿点，禁用红点。
表单标签是「状态」，开关字是「开」「关」，新增默认开。`,interaction:"无点击。",enumText:`列表：1 启用；其余 禁用。
表单：1 开；0 关。`,note:"列名是「角色状态」，管的是这个账号。"},{position:"列表",alsoOn:"",group:"登录统计",code:"loginCount",name:"登录次数",meaning:"这个账号显示的登录次数。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"登录统计",code:"lastLoginIp",name:"最后登录IP",meaning:"这个账号最近一次登录的 IP。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"登录统计",code:"lastLoginTime",name:"最后登录时间",meaning:"这个账号最近一次登录的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"新增用户",alsoOn:"",group:"凭证表单",code:"loginPwd",name:"密码",meaning:"创建账号时的初始密码。",valueFrom:`只在新增时出现。
必填。`,display:"输入框下面有密码规则。",interaction:`不符合时提示「请输入8至16位包含大小写字母、数字、特殊字符中两种的密码」。
弱密码还会提示不能包含完整用户名、连续字母、连续数字、敏感关键字、三个相同字符。`,enumText:"",note:`敏感关键字是 demo、test、admin、null、mock、dev、prod。
编辑用户时没有这一项。`},{position:"修改密码",alsoOn:"",group:"凭证表单",code:"newPwd",name:"新密码",meaning:"给这个账号换的新密码。",valueFrom:"必填。",display:`占位「请输入新密码」。
表单校验文案是「请输入您的新密码」。`,interaction:`规则和新增密码相同。
和确认密码不一致时提示「新密码与确认密码不一致」。
成功提示「修改成功」。`,enumText:"",note:""},{position:"修改密码",alsoOn:"",group:"凭证表单",code:"confirmNewPwd",name:"确认密码",meaning:"再输入一次新密码。",valueFrom:"必填。",display:"占位「请重复输入新密码」。",interaction:"和上面那一项比对。",enumText:"",note:""},{position:"修改密码",alsoOn:"",group:"凭证表单",code:"pwdTips",name:"密码提示",meaning:"修改密码时可以写的提示。",valueFrom:"不是必填。",display:"占位「请输入密码提示」。",interaction:"空着可以保存。",enumText:"",note:"列表上没有这一列。"},{position:"列表",alsoOn:"",group:"账号与角色",code:"action",name:"操作",meaning:"编辑账号、改密码、删除、重置谷歌密钥。",valueFrom:"四个按钮都要权限才出现。",display:`编辑打开「编辑用户」。
新增按钮是「新增用户」，弹框标题是「添加用户」。`,interaction:`删除确认后成功提示「删除成功」，页面上没有再弹成功框以外的字。
重置谷歌密钥标题「是否重置用户谷歌密钥」，红字「警告：重置后原来的谷歌验证码将无法使用！」。
成功提示「成功」。`,enumText:"",note:`原表没有这一列。
新增成功「添加成功」，编辑成功「修改成功」。
取消是「关闭」。`}]},{title:"系统日志",file:"【已核对】系统日志-字段核定.xlsx",notes:["这一页是「系统日志」。页面位置和业务分组取自原表。","创建时间打开时默认当天，重置后清空。","操作人的搜索框和列表这一列不是同一项。","状态列已注释，不单列。","原表已另存为「系统日志-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"操作者与时间",code:"ip",name:"IP地址",meaning:"这条日志的来源 IP。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作者与时间",code:"createBy",name:"操作人",meaning:"做这次操作的后台账号名称。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
可搜索，占位「操作人」。`,enumText:"",note:"搜索用的条件和列表这一列不是同一项，列上仍显示创建人账号。"},{position:"列表",alsoOn:"",group:"操作者与时间",code:"createTime",name:"创建时间",meaning:"这条日志的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作与请求",code:"module",name:"操作模块",meaning:"这次操作落在哪个模块。页面-操作项。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「操作模块」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作与请求",code:"content",name:"操作",meaning:"这次操作的说明。具体操作项名称。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「操作关键字」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作与请求",code:"method",name:"请求方法",meaning:"这次请求的方法。固定：POST。",valueFrom:"按原文显示。",display:`空值留空。
常见是 POST、PUT。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作与请求",code:"requestParam",name:"请求参数",meaning:"这次请求带的参数。",valueFrom:"按原文显示，多是一段 JSON。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请求参数关键字」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作与请求",code:"path",name:"操作路径",meaning:"这次请求的路径。访问的页面链接路径。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「操作路径关键字」。`,enumText:"",note:""}]},{title:"系统登录日志",file:"【已核对】系统登录日志-字段核定.xlsx",notes:["这一页是「系统登录日志」。页面位置和业务分组取自原表。","用户 ID 是后台用户标识，不是钱包会员 ID。","登录时间打开时默认当天，重置后清空。","原表已另存为「系统登录日志-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"身份",code:"userId",name:"用户ID",meaning:"这次登录对应的后台用户标识。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入用户ID」。`,enumText:"",note:"这是后台用户，不是钱包会员 ID。"},{position:"列表",alsoOn:"",group:"身份",code:"username",name:"登录账号",meaning:"这次登录填的账号。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入登录账号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"身份",code:"merchantCode",name:"商户号",meaning:"这次登录相关的商户编号。商户后台登录才有这个数据。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入商户号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"身份",code:"userType",name:"用户类型",meaning:"这次登录是哪一类后台身份。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:`无点击。
可筛选，占位「请选择用户类型」。`,enumText:"1 总后台；2 商户后台；3 商户管理员。",note:""},{position:"列表",alsoOn:"",group:"登录事件",code:"loginStatus",name:"登录状态",meaning:"这次登录是成功还是失败。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:`无点击。
可筛选，占位「请选择登录状态」。`,enumText:"1 成功；2 失败。",note:""},{position:"列表",alsoOn:"",group:"登录事件",code:"ipAddress",name:"登录IP",meaning:"这次登录的来源 IP。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入登录IP」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"登录事件",code:"loginTime",name:"登录时间",meaning:"这次登录的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"登录事件",code:"device",name:"登录设备",meaning:"这次登录的设备概要。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入登录设备」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"登录事件",code:"userAgent",name:"浏览器信息",meaning:"这次登录的浏览器环境原文。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"1 PC；2 未知。",note:""}]},{title:"菜单管理",file:"【已核对】菜单管理-字段核定.xlsx",notes:["这一页是「菜单管理」。页面位置和业务分组取自原表。列表是树，不分页。","菜单名称在列表上按翻译键显示。表单里填的是键。父级第一项显示 lv1Menu，列表里顶级父页面 ID 是 -1。","状态新增默认是关，列表会显示禁用。","表单项标了必填，但点创建、确定时没有逐项提示。保存成功也没有提示。","原表已另存为「菜单管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"结构与展示",code:"id",name:"ID",meaning:"这条菜单的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表、创建、编辑",alsoOn:"",group:"结构与展示",code:"name",name:"菜单名称",meaning:"菜单的名称。",valueFrom:"列表把这一项当翻译键显示成中文。",display:`悬停可看译文。
表单里填的是键，例如 m15。`,interaction:`无点击。
表单标了必填，点创建时没有逐项拦截。`,enumText:"",note:""},{position:"列表、创建、编辑",alsoOn:"",group:"结构与展示",code:"parentId",name:"父页面ID",meaning:"这条菜单的上一级。",valueFrom:`列表直接显示编号。
顶级是 -1。`,display:`表单标签是「父级菜单」。
下拉里第一项显示 lv1Menu，值是 -1，后面是已有菜单。`,interaction:"无点击。",enumText:"",note:`原表写成「父页面ID／父级菜单」。
lv1Menu 没有中文译文，就显示这串字。`},{position:"列表、创建、编辑",alsoOn:"",group:"结构与展示",code:"icon",name:"菜单图标",meaning:"菜单用的图标名。",valueFrom:"按原文显示。",display:`空值留空。
样例可以是 folder。`,interaction:`无点击。
表单标了必填。`,enumText:"",note:""},{position:"列表、创建、编辑",alsoOn:"",group:"结构与展示",code:"sort",name:"排序",meaning:"同层菜单的顺序。",valueFrom:"按原文显示。",display:"新增默认 0，最小 0。",interaction:`无点击。
表单标了必填。`,enumText:"",note:""},{position:"列表、创建、编辑",alsoOn:"",group:"结构与展示",code:"visible",name:"状态",meaning:"这条菜单是启用还是禁用。",valueFrom:"有值显示启用，0 或空显示禁用。",display:`启用绿色，禁用红色。
开关字也是「启用」「禁用」。
新增默认关，也就是禁用。`,interaction:"无点击。",enumText:"有值 启用；0 或空 禁用。",note:"和原表写的「新增默认启用」不一样，页面默认是关。"},{position:"列表、创建、编辑",alsoOn:"",group:"路由",code:"component",name:"组件路径",meaning:"这条菜单加载的组件。",valueFrom:"按原文显示。",display:`悬停可看全文。
父级常见是 Layout。`,interaction:`无点击。
表单标了必填。`,enumText:"",note:""},{position:"列表、创建、编辑",alsoOn:"",group:"路由",code:"path",name:"路由路径",meaning:"这条菜单的访问路径。",valueFrom:"按原文显示。",display:`悬停可看全文。
表单标签是「路径」。`,interaction:`无点击。
表单标了必填。`,enumText:"",note:"原表写成「路由路径／路径」。"},{position:"列表、创建、编辑",alsoOn:"",group:"路由",code:"redirect",name:"跳转路径",meaning:"点进菜单后跳去哪里。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。
表单标了必填，顶级编辑时仍可能是空的。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"结构与展示",code:"action",name:"操作",meaning:"权限管理、编辑、删除。",valueFrom:`顶级菜单不出现「权限管理」。
编辑、删除要权限。`,display:`编辑标题是「编辑」，创建标题是「创建菜单」。
编辑的提交按钮是「确定」，创建是「创建」。
取消是「关闭」。
保存后没有成功提示。`,interaction:"删除确认后成功提示「删除成功」。",enumText:"",note:`原表没有这一列。
必填只写在表单上，点按钮时没有逐项拦住。`}]},{title:"角色管理",file:"【已核对】角色管理-字段核定.xlsx",notes:["这一页是「角色管理」。页面位置和业务分组取自原表。","页面按钮是「添加角色」，弹框标题却是「按钮权限」。列表没有角色状态，状态只在表单里，默认开。","列表列名是「排序」，表单标签是「显示顺序」。","权限在右侧抽屉「权限配置」里勾。保存角色本身没有成功提示。删除成功提示「删除成功」。","原表已另存为「角色管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"角色定义",code:"id",name:"ID",meaning:"这个角色的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表、新增、修改",alsoOn:"",group:"角色定义",code:"name",name:"角色名称",meaning:"角色的名称。新增时输入。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
表单没有必填拦截。`,enumText:"",note:""},{position:"列表、新增、修改",alsoOn:"",group:"角色定义",code:"code",name:"角色编码",meaning:"角色的编码。新增时输入。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表、新增、修改",alsoOn:"",group:"角色定义",code:"sort",name:"排序",meaning:"角色的显示顺序。",valueFrom:"按原文显示。",display:`新增默认 0，最小 0。
表单标签是「显示顺序」。`,interaction:"无点击。",enumText:"",note:"原表写成「排序／显示顺序」。"},{position:"新增、修改",alsoOn:"",group:"角色定义",code:"status",name:"角色状态",meaning:"这个角色是开还是关。",valueFrom:"开关，1 是开，0 是关。",display:`字是「开」「关」。
新增默认开。
列表没有这一列。`,interaction:"无点击。",enumText:"1 开；0 关。",note:`弹框标题固定是「按钮权限」，不是「添加角色」。
页面上的按钮才是「添加角色」。
保存后没有成功提示。`},{position:"权限编辑",alsoOn:"",group:"权限配置",code:"menuTree",name:"权限树选项",meaning:"这个角色可以勾选的菜单。",valueFrom:`右侧抽屉，标题「权限配置」。
节点名称按翻译键显示。`,display:"父子节点分开勾，勾父级不会自动勾子级。",interaction:"右上角「保存修改」和「取消」。",enumText:"",note:"原表这一项。"},{position:"列表",alsoOn:"",group:"角色定义",code:"action",name:"操作",meaning:"改权限、修改角色、删除角色。",valueFrom:`权限编辑、删除要权限。
修改按钮没有单独的权限判断。`,display:"修改打开标题为「按钮权限」的表单，提交字是「修改」或「创建」，取消是「关闭」。",interaction:"删除确认后成功提示「删除成功」。",enumText:"",note:"原表没有这一列。"}]},{title:"交易IP黑名单",file:"交易IP黑名单-字段核定.xlsx",notes:["这一页是「交易IP黑名单」。页面位置和业务分组取自原表。","新增、编辑弹框的标题接的是「下发订单号」，所以会看到「新增 下发订单号」「编辑 下发订单号」。保存成功都提示「添加成功」。","IP、备注没填时提示英文。编辑时 IP 不能改。","关联信息里，会员 ID 去的是会员列表，不是会员详情全屏。买入、匹配、卖出三个单号分别去买入订单、撮合、卖出订单。","关联订单的会员搜索占位把「商户名称」写了两遍。","原表已另存为「交易IP黑名单-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
关联会员列表的商户名称、商户会员ID、会员账号、会员分组、会员类型、实名、买入状态、卖出状态已改。
关联订单列表的商户会员ID、买入订单号、匹配订单号、关联卖出订单号、订单金额、实际金额、订单状态、创建时间已改。
匹配订单号不是撮合订单号。
会员ID、序号本来就一致。
关联会员的账号状态、关联订单的商户名称没有改。`],fields:[{position:"列表",alsoOn:"",group:"名单信息",code:"id",name:"ID",meaning:"系统为这条交易 IP 黑名单记录自动生成的唯一标识编码。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"列表、新增、编辑、查询",alsoOn:"",group:"名单信息",code:"ipAddress",name:"IP",meaning:"这条黑名单拦住的地址。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
可搜索，占位「IP查询」。
新增必填，编辑时不能改。`,enumText:"",note:"没填提示英文 Please input IP!。"},{position:"列表、新增、编辑",alsoOn:"",group:"名单信息",code:"reason",name:"备注",meaning:"这条黑名单的原因。系统自动金额由对应的备注信息。人工新增则收填备注信息。",valueFrom:`按原文显示。
代码字段是 reason。`,display:`悬停可看全文。
多行输入。`,interaction:`无点击。
新增和编辑都必填。`,enumText:"",note:"没填或只有空格，提示英文 Please input remark!。"},{position:"列表、新增、编辑",alsoOn:"",group:"名单信息",code:"status",name:"状态",meaning:"这条黑名单是启用还是禁用。",valueFrom:"等于 1 显示启用，其余显示禁用。",display:`启用绿点，禁用红点。
新增和编辑的开关默认开，字是「开」「关」。`,interaction:"无点击。",enumText:`列表：1 启用；其余 禁用。
表单：1 开；0 关。`,note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createBy",name:"创建人",meaning:"创建这条黑名单的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"createTime",name:"创建时间",meaning:"这条黑名单的创建时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateBy",name:"操作人",meaning:"这条黑名单上的操作账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"审计信息",code:"updateTime",name:"更新时间",meaning:"这条黑名单的更新时间。",valueFrom:`按原文显示。
列名是「更新时间」。`,display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"名单信息",code:"action",name:"操作",meaning:"编辑、删除，或看关联信息。",valueFrom:"三个按钮都要权限才出现。",display:"编辑、关联信息是蓝色，删除是红色。",interaction:`编辑打开表单。
删除确认后成功提示「成功」。
关联信息全屏打开，里面分「关联会员信息」「关联订单信息」，底部按钮是「关闭」。`,enumText:"",note:`原表没有这一列。
弹框标题新增是「新增 下发订单号」，编辑是「编辑 下发订单号」。
保存成功都提示「添加成功」。`},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"id",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"列表直接显示。",display:"按原文显示。",interaction:`点击进入会员列表，并带上这个会员 ID。
可搜索，占位「请输入会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
这一列的代码字段是 id。`},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"merchantName",name:"商户名称",meaning:`从商户端充值提现页面的钱包通道激活进行注册，记录首次激活商户名称作为来源商户。
后续其他商户端激活仅做账号信息关联。`,valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`无点击。
可搜索，占位「请输入商户名称」。`,enumText:"",note:`列名是「商户名称」。
与会员列表「来源商户」同一口径。`},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"memberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`无点击。
可搜索，占位「请输入商户会员ID」。`,enumText:"",note:`和会员 ID 分列。
与撮合「商户会员ID」同一口径。`},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"按原文显示。",display:"空值留空，不补「-」。",interaction:`无点击。
可搜索，占位「请输入会员账号」。`,enumText:"",note:"与会员列表「会员账号」同一口径。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"memberGroup",name:"会员分组",meaning:`会员所属分组。
新会员默认为默认分组。
分组标签通过配置的交易累计金额和次数进行触发。`,valueFrom:"按分组名单把编号换成名称。",display:"对不上或空值显示「-」。",interaction:"无点击。",enumText:"",note:"与会员列表「会员分组」同一口径。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:"按返回值显示文案。",display:"对不上或空值显示「-」。",interaction:"无点击。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员。",note:"与会员列表「会员类型」同一口径。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"realName",name:"实名",meaning:"会员通过三方实名后显示会员姓名。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:"与会员列表「实名」同一口径。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"status",name:"状态",meaning:"这个会员账号是启用还是禁用。",valueFrom:"字符串 0 显示禁用，其余显示启用。",display:"0 红色，其余绿色。",interaction:"无点击。",enumText:"0 禁用；其余 启用。",note:"数字 0 不会当成禁用。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"buyStatus",name:"买入状态",meaning:`会员买入能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:"等于 1 时开关是开的。",display:"开关是灰的，不能点。",interaction:"无点击。",enumText:"",note:"与会员列表「买入状态」同一口径。"},{position:"关联会员列表",alsoOn:"",group:"关联会员",code:"sellStatus",name:"卖出状态",meaning:`会员卖出能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:"等于 1 时开关是开的。",display:"开关是灰的，不能点。",interaction:"无点击。",enumText:"",note:"与会员列表「卖出状态」同一口径。"},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"id",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有值才显示成可点的数字。",display:"空值显示「-」。",interaction:`点击进入会员列表，并带上这个会员 ID。
搜索占位是「请输入会员ID/商户名称/商户名称」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
占位里商户名称写了两遍。`},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"merchantName",name:"商户名称",meaning:"这一行订单上的商户名称。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"memberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:`和会员 ID 分列。
与撮合「商户会员ID」同一口径。`},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"buyOrderNo",name:"买入订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"有单号才显示。",display:"空值显示「-」。",interaction:`点击进入买入订单，并带上这个单号。
可按三个单号一起搜，占位「请输入买入订单号/匹配订单号/关联卖出订单号」。`,enumText:"",note:"与撮合「买入订单号」同一口径。"},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"matchOrder",name:"匹配订单号",meaning:`会员卖出或者商户端快捷提现时，系统会生成一个匹配订单号，也称卖出母订单号。
母订单号可以关联多个卖出子订单号，两者的订单状态相互影响。`,valueFrom:"有单号才显示。",display:"空值显示「-」。",interaction:"点击进入撮合，并带上这个单号。",enumText:"",note:`与撮合「匹配订单号」同一口径。
不是撮合订单号。`},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"sellOrderNo",name:"关联卖出订单号",meaning:"买卖双方撮合成功后，系统会生成一个卖出订单号。也称卖出子订单号。",valueFrom:"有单号才显示。",display:"空值显示「-」。",interaction:"点击进入卖出订单，并带上这个单号。",enumText:"",note:`列名是「关联卖出订单号」。
与撮合「卖出订单号」同一口径。`},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"amount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:"按原文显示。",display:"空值或 0 显示「-」。",interaction:"无点击。",enumText:"",note:"与撮合「订单金额」同一口径。"},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"actualAmount",name:"实际金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:"按原文显示。",display:"空值或 0 显示「-」。",interaction:"无点击。",enumText:"",note:"与撮合「实际金额」同一口径。"},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"orderStatus",name:"订单状态",meaning:"这笔买入订单当前的状态。",valueFrom:"按返回值显示文案。",display:"对不上或空着时，标签是空的。",interaction:`无点击。
可筛选，占位「请选择订单状态」。`,enumText:"3 待支付；4 确认中；5 确认超时；6 申诉中；7 已完成；8 已取消；10 买入失败；11 金额错误；13 支付超时；15 手动完成。",note:`与买入订单「订单状态」同一口径。
本页只列出其中一部分状态。`},{position:"关联订单列表",alsoOn:"",group:"关联订单",code:"createTime",name:"创建时间",meaning:"这一笔撮合的创建时间。买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:`与撮合「撮合时间」同一口径。
本页列名是「创建时间」。`}]}]},{name:"订单管理",pages:[{title:"USDT买入订单",file:"【已核对】USDT买入订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,`原表已另存为「USDT买入订单-字段核定-原表.xlsx」。
页面位置都是「列表」，业务分组取自原表。
原表其余内容只作参考。
菜单标题是「USDT买入订单」。`,"会员ID、会员账号、会员类型沿用会员列表同一口径。",`筛选展示列不能取消的有：会员ID、USDT数量、买入ARB数量。
默认每页 20 条。
打开页面时订单时间默认印度时区当天。
表底「本页合计」「总计」加在 USDT数量、买入ARB数量上，不单列。`,`空值被显示成另一种文案的有：会员类型空值显示「-」；网络协议空值显示「-」；USDT数量、买入ARB数量空值显示 0；买入奖励空值显示 0；回调状态的 0 和空值显示「-」；订单时间、回调时间、三方返回描述、备注的空值显示「-」。
会员账号、收款地址、USDT买入订单号的空值是空白。
订单状态空值也会出一个没有文案的标签。`,"列名和搜索提示不一致的有：会员类型的搜索提示是「请选择用户类型」；USDT买入订单号的搜索提示是「请输入订单号」；订单状态的搜索提示是「选择支付状态」；回调时间的搜索标题是「完成时间」。","当前列表没有操作列。"],fields:[{position:"列表",alsoOn:"",group:"会员与订单",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:`返回的 memberId。
页面不再生成。`,display:`空值仍是一个空白按钮。
筛选展示列时不能取消。`,interaction:`点击打开会员详情。
有值时可复制，成功提示 copy success。
搜索提示是「请输入会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
与撮合「买入会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"会员与订单",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"返回的 memberAccount。",display:`过长时省略，悬停看全文。
空值是空白，没有单独的空值文案。`,interaction:`无点击。
没有复制。`,enumText:"",note:"与会员列表「会员账号」同一口径。"},{position:"列表",alsoOn:"",group:"会员与订单",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。
每个枚举值的具体来源看业务文档。`,valueFrom:"返回的 memberType。",display:`空值显示「-」。
没有对应文案时格子是空的。`,interaction:`无点击。
搜索提示是「请选择用户类型」。`,enumText:`1 内部商户会员
2 外部商户会员
3 钱包会员
4 蚂蚁会员
5 快捷会员
6 NPC会员`,note:`与会员列表「会员类型」同一口径。
列名是「会员类型」，搜索提示写的是「用户类型」。`},{position:"列表",alsoOn:"",group:"会员与订单",code:"platformOrder",name:"USDT买入订单号",meaning:"会员使用USDT 买入ARB时系统生成的订单号。",valueFrom:`返回的 platformOrder。
示例：UB2026112315403207376`,display:`按返回值原样显示。
空值是空白。`,interaction:`无点击。
没有复制。
搜索提示是「请输入订单号」。`,enumText:"",note:"列名是「USDT买入订单号」，搜索提示写的是「订单号」。"},{position:"列表",alsoOn:"",group:"会员与订单",code:"networkProtocol",name:"网络协议",meaning:"这一笔 USDT 买入使用的链网络。后台支付管理可配置。",valueFrom:`返回的 networkProtocol。
页面按固定对照换成链名称。`,display:"空值显示「-」。",interaction:`无点击。
搜索提示是「网络协议」。`,enumText:`TRC20 显示 TRON
BEP20 显示 BNB Smart Chain`,note:""},{position:"列表",alsoOn:"",group:"会员与订单",code:"usdtAddr",name:"收款地址",meaning:"这一笔订单用来接收 USDT 的地址。系统自动为每一笔订单生成的收款地址。",valueFrom:"返回的 usdtAddr。",display:`过长时省略，悬停看全文。
空值是空白，没有单独的空值文案。`,interaction:`无点击。
没有复制。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"数量与入账",code:"usdtNum",name:"USDT数量",meaning:"这一笔订单的 USDT 数量。会员客户端输入发起发起收银台时的填写值。",valueFrom:`返回的 usdtNum。
页面加上千分位。`,display:`千分位，不固定小数位。
空值或非数字显示 0。
筛选展示列时不能取消。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"数量与入账",code:"arbNum",name:"买入ARB数量",meaning:"这一笔订单买入的 ARB 数量。根据后台配置的汇率计算。每个网络协议支持独立配置回来",valueFrom:`返回的 arbNum。
页面加上千分位。`,display:`千分位，不固定小数位。
空值或非数字显示 0。
筛选展示列时不能取消。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"数量与入账",code:"usdtBuyReward",name:"买入奖励",meaning:"这笔买入订单上的奖励金额。取值后台配置的USDT买入奖励比例*订单金额。（待确认）",valueFrom:`返回的 usdtBuyReward。
空值改成 0。`,display:`按数值原样显示，不加千分位。
空值显示 0。`,interaction:"无点击。",enumText:"",note:"usdt和inr买入是否共同享受同一个买入奖励的配置值有待确认"},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"status",name:"订单状态",meaning:"这一笔 USDT 买入订单的状态。USDT业务的订单有独立的订单状态流，需跟买入/卖出子单，母订单等订单状态流区分好。",valueFrom:"返回的 status。",display:`始终是一个标签。
空值也会出标签，标签里没有对应文案。`,interaction:`无点击。
搜索提示是「选择支付状态」。`,enumText:`3 等待转账
4 确认中
7 已完成
10 买入失败
13 订单过期`,note:"列名是「订单状态」，搜索提示写的是「选择支付状态」。"},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"createTime",name:"订单时间",meaning:`这一笔买入的创建时间。
会员输入usdt数量后发起收银台的时间。`,valueFrom:"返回的 createTime。",display:"空值显示「-」。",interaction:`无点击。
打开页面时，订单时间默认印度时区当天。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"callbackStatus",name:"回调状态",meaning:"这一笔订单的三方代收付通道返回的回调结果。",valueFrom:"返回的 callbackStatus。",display:`有值时是标签。
0 和空值显示「-」。`,interaction:`无点击。
搜索提示是「请选择回调状态」。`,enumText:`1 未回调
2 回调成功
3 回调失败`,note:""},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"callbackTime",name:"回调时间",meaning:"这一笔订单的三方代收付通道返回的回调时间。",valueFrom:"返回的 callbackTime。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:`列名是「回调时间」。
搜索上的时间标题是「完成时间」。`},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"thirdPartyResponseMessage",name:"三方返回描述",meaning:"这一笔订单的三方代收付通道返回的说明描述。",valueFrom:"返回的 thirdPartyResponseMessage。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单、回调与异常",code:"remark",name:"备注",meaning:"这一笔订单上的备注。取值来源待确认？",valueFrom:"返回的 remark。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""}]},{title:"买入订单",file:"【已核对】买入订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,"原表已另存为「买入订单-字段核定-原表.xlsx」。页面位置都是「列表」，业务分组取自原表。原表其余内容只作参考。菜单标题是「买入订单」。行按原表业务分组排列，页面从左到右的列顺序不同。","列表上还有原表没有的两列：实际金额、商户会员ID。页面位置写「列表」。实际金额放在金额与支付，商户会员ID放在订单及用户。","会员ID沿用会员列表「会员ID」。商户会员ID沿用账变记录「商户会员ID」。序号沿用封控用户列表「序号」。自动卖出、订单来源、是否唤醒沿用撮合同一口径。风控标识、通道信息、通道订单号、唤醒银行、完结时长换算与撮合同一显示。商户名称挂在订单上，不沿用会员列表「来源商户」。","筛选展示列不能取消的有：序号、会员ID、商户名称、买入订单号、订单状态、订单金额、奖励、固定奖励。序号、会员ID、商户名称、买入订单号、订单状态、订单金额固定在左侧。操作固定在右侧。订单金额、奖励、固定奖励、实际金额表头可排序。订单状态、买入订单类型、快捷订单、kyc自动完单、自动卖出、订单来源、是否唤醒的表头可以单选筛选。","默认每页 20 条。打开页面时创建时间默认印度时区当天。从其他页带订单状态或买入订单号进入时，不套这个默认时间。金额列下的本页合计、总计不单列。空值被显示成另一种文案的有：订单来源空值显示「内部订单」；快捷订单、订单超时自动失败、kyc自动完单、自动卖出、自动买入的空值显示「否」。",`列表操作列的「查看」打开弹框，弹框标题是「查看详情」。
这一版按弹框里实际展示的项补了「查看详情弹窗」，共 16 项。
KYC ID 在买入弹框里已注释，没有列入。
比卖出详情多「通道名称」和「商户会员ID」。
钱包银行读 buyerBankCode，UPI ID 读 buyerUpiId。
新增行的「是否核对」先空着。`],fields:[{position:"列表",alsoOn:"",group:"订单及用户",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:`直接显示返回的会员ID。
页面不另算。`,display:`按原文显示。
有值时旁边有复制图标。
空值没有复制图标，数字位置是空的。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`点击数字，全屏打开会员详情。
点复制图标复制会员ID，成功提示 copy success。
搜索框提示是「买家ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
列名是「会员ID」，搜索提示是「买家ID」。
与撮合「买入会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:`直接显示返回的 merchantMemberId。
页面不再算。`,display:`有值按原文显示，旁边有复制图标。
空值显示「-」，没有复制图标。
表头不可排序。`,interaction:`无点击去向。
有值可复制，成功提示 copy success。`,enumText:"",note:`与账变记录「商户会员ID」同一口径。
原表没有这一列，按列表补上。
与撮合「商户会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"merchantName",name:"商户名称",meaning:"这一笔买入订单上的商户名称。",valueFrom:`直接显示返回的 merchantName。
页面不判断它是不是会员的来源商户。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`无点击去向。
悬停只展开全文。`,enumText:"",note:`与会员列表「来源商户」分开，不沿用。
这一列挂在订单上。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"platformOrder；同格还有 merchantOrder",name:"买入订单号",meaning:`买卖双方撮合成功后，系统会生成一个买入订单号。
同一格还有关联订单号。`,valueFrom:`两行分别直接显示 platformOrder、merchantOrder。
页面不再生成。`,display:`上行「买入:」，下行「关联:」。
买入订单号有风控标识且不是 0 时，数字加粗变红。
有值时可复制。
没有买入订单号时，后面再显示「-」。
没有关联订单号时显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`点击买入订单号，打开撮合列表，并带上这个买入订单号。
关联订单号无点击。
两行有值都可复制，成功提示 copy success。
搜索框「买入订单号」只查上行。`,enumText:"",note:`列 dataIndex 是 platformOrder。
与撮合「买入订单号」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"orderStatus",name:"订单状态",meaning:"这笔买入订单当前的状态。",valueFrom:`直接用返回的 orderStatus 对页面写死的状态。
页面不把相邻状态合并。`,display:`按原文显示，超长省略。
没有颜色标签。
空值这一格是空的，不显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头可单选筛选。
原表样例：待匹配、匹配超时。`,interaction:`单元格无点击。
表头筛选和搜索框「请选择订单状态」是同一项，选项与枚举相同。`,enumText:`1 待匹配
2 匹配超时
3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
9 订单失效
10 买入失败
11 金额错误
12 未支付
13 支付超时
15 手动完成
17 放单确认中`,note:"页面文案里，4 是「支付确认中」，7 是「已完成」，9 是「订单失效」。"},{position:"列表",alsoOn:"",group:"金额与支付",code:"amount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`直接用返回的 amount。
页面按当前语言加千分位，不固定两位小数，不带货币符号。`,display:`空值或非数字变成 0。
固定在左侧。
筛选展示列时不能取消。
表头可排序。`,interaction:"无点击。",enumText:"",note:`这一列下面有本页合计、总计，本次不单列。
与撮合「订单金额」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"bonus",name:"奖励",meaning:"这笔买入订单上的奖励金额。取值后台配置的买入奖励比例*订单金额。",valueFrom:`直接用返回的 bonus。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
筛选展示列时不能取消。
表头可排序。`,interaction:"无点击。",enumText:"",note:`千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"fixedReward",name:"固定奖励",meaning:"这笔买入订单上的固定奖励金额。取值后台配置的买入单笔固定奖励金额。",valueFrom:`直接用返回的 fixedReward。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
筛选展示列时不能取消。
表头可排序。`,interaction:"无点击。",enumText:"",note:`千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"actualAmount",name:"实际金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:`直接用返回的 actualAmount。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
筛选展示列里可以关掉。
表头可排序。`,interaction:"无点击。",enumText:"",note:`原表没有这一列，按列表补上。
千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。
与撮合「实际金额」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"randomAmount",name:"随机优惠",meaning:`系统对这笔撮合订单产生的给到买家的随机优惠。
随机金额有整数和小数两种生成模式。`,valueFrom:`直接显示返回的 randomAmount。
页面不加千分位，也不改小数位。`,display:`空值这一格是空的。
表头不可排序。`,interaction:"无点击。",enumText:"",note:`订单金额、奖励、固定奖励、实际金额会加千分位。
随机优惠保持原值。
与撮合「随机优惠」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:`直接显示返回的 utr。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:`无点击去向。
有值可复制，成功提示 copy success。
搜索框提示是「UTR」。`,enumText:"",note:"与撮合「UTR」同一口径。"},{position:"列表",alsoOn:"",group:"状态与时间",code:"createTime",name:"创建时间",meaning:`这一笔撮合的创建时间。
买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。`,valueFrom:`直接显示返回的 createTime。
页面不再换算。`,display:`有值按原文显示。
空值这一格是空的。
表头不可排序。`,interaction:`无点击。
搜索是「创建时间」的起止时间。`,enumText:"",note:`打开页面时，创建时间默认印度时区当天。
从其他页带订单状态或买入订单号进入时，不套这个默认时间。
与撮合「撮合时间」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"finishTime",name:"完结时间",meaning:"这一笔撮合的结束时间。会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。",valueFrom:`直接显示返回的 finishTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。
表头不可排序。`,interaction:`无点击。
更多搜索里有「完结时间」的起止时间。`,enumText:"",note:"与撮合「结束时间」同一口径。"},{position:"列表",alsoOn:"",group:"状态与时间",code:"finishDuration",name:"完结时长",meaning:"完结用掉的秒数，页面换算成时、分、秒。",valueFrom:`直接用返回的秒数。
大于 0 才换算。
小时、分钟为 0 时不显示该单位，秒始终显示。`,display:`例如 2小时14分钟15秒。
0 和空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:"换算与撮合「完单时长」相同。"},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"autoSellFlag",name:"自动卖出",meaning:"app银行收款方式支持开启系统自动卖出ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的卖出订单，",valueFrom:`直接用返回的 autoSellFlag 对页面写死的三种文案。
页面不再算。`,display:`1、2 为绿色标签。
0、空和对不上的值都是灰色「否」。
表头可单选筛选。
表头不可排序。
原表样例：否、是/用户开启、是/系统开启。`,interaction:`单元格无点击。
表头筛选和搜索框「自动卖出」是同一项。`,enumText:`0 否
1 是/用户开启
2 是/系统开启`,note:`与撮合「自动卖出」同一口径。
空值被显示成「否」。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"repackageAppBuyFlag",name:"自动买入",meaning:"app银行收款方式支持开启系统自动买入ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的买入订单，",valueFrom:`直接用返回的 repackageAppBuyFlag。
页面不再算。`,display:`1 显示「手动买入」，2 显示「自动买入」，其余包括空都显示「否」。
表头不可排序。
原表样例：手动买入、自动买入。`,interaction:`无点击。
搜索框文案同列名，选项否、手动买入、自动买入，对应 0、1、2。`,enumText:`0 否
1 手动买入
2 自动买入`,note:`与撮合「自动买入」的标识同一套文案。
这一列不带银行交易 ID。
空值被显示成「否」。
与撮合「自动买入」同一口径。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"sourceType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`直接用返回的 sourceType 对页面写死的来源。
页面不再算。`,display:`有值时显示对应中文。
空值、0 都显示「内部订单」。
表头可单选筛选。
表头不可排序。
原表样例：内部订单、快捷提现-UPI、快捷提现-银行卡。`,interaction:`单元格无点击。
表头筛选和搜索框「订单来源」是同一项。`,enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:`与撮合「订单来源」同一口径。
空值被显示成「内部订单」。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"isQuadOrder；同格还有 quadOrderChannel",name:"通道信息",meaning:`系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。
通道订单带出的通道名称。`,valueFrom:`两行分别直接用返回的 isQuadOrder、quadOrderChannel。
页面不再算。`,display:`左对齐。
上行「订单？:」，1 显示绿色「是」，其余显示「否」。
下行有通道名称时写「名称:」加名称，超长省略，悬停看全文。
没有通道名称时，下行只有「-」。
表头不可排序。`,interaction:`无点击去向。
悬停只展开通道名称。
搜索框文案是「是否通道订单」，选项是、否。`,enumText:`是否通道订单：
1 是
其余 否`,note:`与撮合「通道信息」同一显示。
列内小标题「订单？」和搜索文案「是否通道订单」不一致。
与撮合「是否通道订单」同一口径。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:`直接显示返回的 quadOrder。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:"无点击，不能复制。",enumText:"",note:`与撮合「通道订单号」同一显示。
与撮合「通道订单号」同一口径。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"supportAmountFinishFlag",name:"金额完单?",meaning:"本单是不是按金额完单。",valueFrom:`直接用返回的 supportAmountFinishFlag。
页面只区分 1 和 0。`,display:`1 为绿色「是」，0 为红色「否」，其他值显示「-」。
表头不可排序。
原表样例：「-」。`,interaction:`无点击。
搜索框文案是「是否金额完单」，选项是、否。`,enumText:`1 是
0 否
其他 -`,note:`列名带问号，是「金额完单?」。
搜索文案是「是否金额完单」。`},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"wakeUpFlag",name:"是否唤醒",meaning:"会员在客户端收银台付款时，如果点击唤醒或者使用app银行必须唤醒时，会标识此标签。",valueFrom:`直接用返回的 wakeUpFlag。
页面只区分 1 和 0。`,display:`1 为绿色「是」，0 为红色「否」，其他值显示「-」。
表头可单选筛选，只有是、否。
表头不可排序。
原表样例：是、「-」。`,interaction:`单元格无点击。
表头筛选和搜索框「是否唤醒」是同一项。`,enumText:`1 是
0 否
其他 -`,note:"与撮合「是否唤醒」同一口径。"},{position:"列表",alsoOn:"",group:"渠道与自动化",code:"wakeUpBankCode",name:"唤醒银行",meaning:"唤醒对应的银行名称。",valueFrom:`直接显示返回的 wakeUpBankCode。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。
原表样例：PHONEPE、PAYTM。`,interaction:"无点击，不能复制。",enumText:"",note:`与撮合「唤醒银行」同一显示。
与撮合「唤醒银行」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"autoFinishFlag",name:"订单超时自动失败",meaning:"这笔订单是不是超时后自动失败。卖出子订单确认超时且kyc断连n分钟后自动失败后对应买入订单打上此标签。",valueFrom:`直接用返回的 autoFinishFlag。
页面只判断是不是 1。`,display:`1 显示绿色「是」。
其余包括空都显示「否」。
表头不可排序。
原表样例：是、否。`,interaction:"无点击。",enumText:`1 是
其余 否`,note:"空值被显示成「否」。"},{position:"列表",alsoOn:"",group:"订单及用户",code:"buyOrderType",name:"买入订单类型",meaning:"这笔买入订单的业务类型。",valueFrom:`直接用返回的 buyOrderType 对页面写死的类型。
页面不再算。`,display:`对得上就显示中文。
对不上或空值显示「-」。
表头可单选筛选，选项与枚举相同。
表头不可排序。
原表样例：AR_UPI订单、AR_PAY订单。`,interaction:`单元格无点击。
表头筛选和搜索框「买入订单类型」是同一项。
搜索不含已注释掉的 0。`,enumText:`1 AR_UPI订单
2 AR_PAY订单
3 钱包内部买入
4 AR_UPI外部订单
5 ARUPI-SAAS订单
6 自动买入订单
7 智能抢单订单`,note:"与撮合「买入订单类型」同一口径。"},{position:"列表",alsoOn:"",group:"订单及用户",code:"thirdRechargeFlag",name:"快捷订单",meaning:`ARUPI通道产生的订单会标识为快捷订单。
不区分内外部商户的ARUPI通道。`,valueFrom:`直接用返回的 thirdRechargeFlag。
有值当是，空和 0 当否。`,display:`是为绿色，否为红色。
表头可单选筛选，选项是、否。
表头不可排序。
原表样例：是、否。`,interaction:`单元格无点击。
搜索框文案是「是否快捷订单」，选项是、否。`,enumText:`有值 是
空或 0 否`,note:`列名是「快捷订单」，搜索文案是「是否快捷订单」。
与撮合「是否快捷订单」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"completedByKyc",name:"kyc自动完单",meaning:"标识是否时根据OTP协议流水基于系统自动完单逻辑完成的。",valueFrom:`直接用返回的 completedByKyc。
页面只判断是不是 1。`,display:`1 显示绿色「是」。
其余包括空都显示「否」。
表头可单选筛选，选项是、否。
表头不可排序。
原表样例：是、否。`,interaction:`单元格无点击。
表头筛选和搜索是同一项。`,enumText:`1 是
其余 否`,note:`空值被显示成「否」。
列名是「kyc自动完单」。
与撮合「是否KYC自动完成」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"riskTag",name:"风控标识",meaning:`本单上的风控标识。
由特定风控逻辑触发标识。`,valueFrom:`直接用返回的 riskTag 对页面写死的标识。
页面不再算。`,display:`值为 1,2 时并排两个红标签：操作超时、IP黑名单。
值为 1、2、3 时一个红标签。
值为 0 时显示「-」。
空值也会出一个红标签，标签里没有文案。
表头不可排序。
原表样例：操作超时、IP黑名单、「-」。`,interaction:`无点击。
搜索提示「请选择风控标识」，选项是操作超时、IP黑名单、余额过低。
没有「1,2」这种组合选项。`,enumText:`1 操作超时
2 IP黑名单
3 余额过低
0 显示为 -
1,2 同时显示操作超时、IP黑名单`,note:`与撮合「风控标识」同一显示。
空值不会显示成「-」。
与撮合「风控标识」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"cancellationReason",name:"取消原因",meaning:"这笔买入订单上的取消原因。会员在取消订单时选择的原因。内容在后台平台参数-买入取消原因处编辑。",valueFrom:`直接显示返回的 cancellationReason。
页面不再改写。`,display:`有值时超长省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:`无点击去向。
悬停只展开全文。`,enumText:"",note:""},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"voucher",name:"支付凭证图片",meaning:`查看详情里的支付凭证图片。
会员申诉时上传的支付凭证。`,valueFrom:`直接用详情返回的 voucher。
页面不再处理图片。`,display:`有地址时显示图片，最大宽 200。
没有地址时显示「暂无数据」。`,interaction:`有图时可点开看大图。
没有图时无点击。`,enumText:"",note:`弹框由列表「查看」打开，标题是「查看详情」。
这一项在弹框标题「支付凭证图片」下面。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"buyerBankCode",name:"钱包银行",meaning:"UPI 这一路带出的 KYC 银行名称。",valueFrom:`直接显示详情返回的 buyerBankCode。
页面不再换成银行名称。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`标签是「钱包银行」，读的是 buyerBankCode。
卖出详情同一标签读的是 bankCode。
这一项在「账户及交易信息」里。
与撮合「KYC银行」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"buyerUpiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:`直接显示详情返回的 buyerUpiId。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`标签是 UPI ID，读的是 buyerUpiId。
卖出详情同一标签读的是 upiId。
这一项在「账户及交易信息」里。
与撮合「UPI ID」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"mobileNumber",name:"手机号",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`直接显示详情返回的 mobileNumber。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`与会员收款列表「钱包手机号码／手机号码」同一口径。
这里的标签是「手机号」。
这一项在「账户及交易信息」里。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:`直接显示详情返回的 utr。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`列表上的 UTR 可以复制。
详情里这一项不能复制。
这一项在「账户及交易信息」里。
与撮合「UTR」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"randomCode",name:"TID",meaning:`自动交易流水上的 TID。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示详情返回的 randomCode。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`标签是 TID，读的是 randomCode。
与卖出交易流水「TID」同一口径。
这一项在「账户及交易信息」里。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"listInfo.orderStatus",name:"订单状态",meaning:"查看详情里展示的订单状态。",valueFrom:`用打开详情时这一行列表上的 orderStatus，不对详情接口再取一次。
文案和列表是同一套。`,display:`有值时显示对应中文。
空值显示「-」。`,interaction:"无点击。",enumText:`1 待匹配
2 匹配超时
3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
9 订单失效
10 买入失败
11 金额错误
12 未支付
13 支付超时
15 手动完成
17 放单确认中`,note:`与本页列表「订单状态」同一套文案。
列表空值是空的，详情空值是「-」。
这一项在「其他信息」里。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"cancellationReason",name:"取消原因",meaning:`查看详情里的取消原因。
会员在取消订单时选择的原因。
内容在后台平台参数-买入取消原因处编辑。`,valueFrom:`直接显示详情返回的 cancellationReason。
页面不再改写。`,display:`有值时超长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击去向。
悬停只展开全文。`,enumText:"",note:`与卖出订单查看详情「取消原因」同一口径。
这一项在「其他信息」里。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"listInfo.quadOrderChannel",name:"通道名称",meaning:"通道订单带出的通道名称。",valueFrom:`用打开详情时这一行列表上的 quadOrderChannel，不对详情接口再取一次。
页面不再改写。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`卖出详情没有这一项。
标签是「通道名称」，读的是列表行的 quadOrderChannel。
这一项在「其他信息」里。
与撮合「通道名称」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"createTime",name:"创建时间",meaning:`这一笔撮合的创建时间。
买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。`,valueFrom:`直接显示详情返回的 createTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在「操作时间信息」里。
列表空的创建时间在详情里显示「-」。
与撮合「撮合时间」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"paymentTime",name:"支付时间",meaning:`这一笔撮合的支付时间。
会员提交收银台成功的时间。`,valueFrom:`直接显示详情返回的 paymentTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`列表没有这一列。
这一项在「操作时间信息」里。
与撮合「支付时间」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"appealTime",name:"申诉时间",meaning:"会员在客户端发起申诉的时间",valueFrom:`直接显示详情返回的 appealTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`列表没有这一列。
这一项在「操作时间信息」里。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"finishTime",name:"完结时间",meaning:`这一笔撮合的结束时间。
会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。`,valueFrom:`直接显示详情返回的 finishTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在「操作时间信息」里。
与撮合「结束时间」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"merchantName",name:"商户名称",meaning:"查看详情里的商户名称。",valueFrom:`直接显示详情返回的 merchantName。
页面不再判断是不是快捷订单才显示。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在「快捷订单关联信息」里，不限快捷订单才出现。
与列表「商户名称」同名，这里读的是详情返回值。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:`直接显示详情返回的 merchantMemberId。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`卖出详情里这一项已注释，不展示。
这一项在「快捷订单关联信息」里。
与撮合「商户会员ID」同一口径。
与本页列表「商户会员ID」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"merchantOrder",name:"关联订单号",meaning:"关联商户侧代收订单号，纯内部交易无代付订单号。",valueFrom:`直接显示详情返回的 merchantOrder。
页面不再生成。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`这一项在「快捷订单关联信息」里。
列表「买入订单号」同一格里的关联号可以复制，详情里不能复制。`}]},{title:"人工卖出订单",file:"【已核对】人工卖出订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,`原表已另存为「人工卖出订单-字段核定-原表.xlsx」。
三个页面位置：人工卖出订单表单、人工卖出订单记录、人工导入订单记录。
业务分组取自原表。
原表其余内容只作参考。
菜单和第一个页签都是「人工卖出订单」，另外两个页签是「人工卖出订单记录」「人工导入订单记录」。`,`原表没有单列的银行卡号、持卡人姓名、银行名称、IFSC，按表单补在下单表单。
记录行按原表分组排列。
页面上商户会员ID、商户号排在回调时间后面。`,`记录和导入里的商户会员ID沿用账变记录「商户会员ID」。
下单里的 UPI ID 是当场填写的收款 UPI，口径单独记在本页。
操作人口径单独记在本页。`,`表单上方有「下载模板」「导入模板」，旁边写着「单次最多导入500条」。
下载成功「模板下载成功」，失败「模板下载失败」。
导入成功「导入成功」，失败「导入失败」。
提交按钮是「提交」，成功提示「提交成功」。`,`记录默认每页 10 条。
打开时提交时间默认印度时区当天。
表底「本页合计」「总计」加在订单金额上，格子本身按返回值原样显示。
导入记录默认每页 20 条。
打开时导入时间默认印度时区当天。`,`审核状态只在订单状态为已完成时有文案。
1 和 4 都显示「未上传」。
订单状态 4、5 没有中文，标签里是数字。
点导入批次号打开的明细不单列成行。`],fields:[{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"amount",name:"金额",meaning:"这一笔人工卖出要下的金额。",valueFrom:`表单填写。
提交时按文本传出。`,display:`最少 0，最多两位小数。
必填。`,interaction:`提示「请输入金额」。
没填时提示「请输入金额」。`,enumText:"",note:""},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"merchantTradeNo",name:"商户订单号",meaning:"这一笔人工卖出的商户订单号。",valueFrom:`只能点「生成」，不能手输。
生成结果形如 WP 加日期时间、8 位数字和 1 个小写字母。`,display:`只读。
必填。`,interaction:`输入框提示「请点击右侧生成商户订单号」。
标签旁写着「（只能点击生成，不能输入）」。
按钮是「生成」。
没生成就提交时提示「请输入商户订单号」。`,enumText:"",note:""},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"payType",name:"收款方式",meaning:"这一笔人工卖出用哪一种收款方式。",valueFrom:`表单页签。
UPI 提交时记为通道 3，银行卡提交时记为通道 1。`,display:`两个页签：「UPI」「银行卡」。
默认停在 UPI。`,interaction:"点页签切换下面要填的项。",enumText:`UPI
银行卡`,note:""},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"UPI 页签下填写。",display:`只在「UPI」页签出现。
必填。`,interaction:`提示「请输入UPI ID」。
没有 @ 时提示「UPI ID 必须包含 @ 符号」。`,enumText:"",note:`口径单独记在本页。
与撮合「UPI ID」同一口径。`},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"bankCardNumber",name:"银行卡号",meaning:"银行卡这一路的卡号。",valueFrom:"银行卡页签下填写。",display:`只在「银行卡」页签出现。
必填。`,interaction:"提示「请输入银行卡号」。",enumText:"",note:`原表没有单列，按表单补上。
与撮合「卡号」同一口径。`},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"ownerName",name:"持卡人姓名",meaning:"银行卡这一路的持卡人姓名。",valueFrom:"银行卡页签下填写。",display:`只在「银行卡」页签出现。
必填。`,interaction:"提示「请输入持卡人姓名」。",enumText:"",note:`原表没有单列，按表单补上。
与撮合「持卡人」同一口径。`},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"bankName",name:"银行名称",meaning:"银行卡这一路的银行名称。",valueFrom:"银行卡页签下填写。",display:`只在「银行卡」页签出现。
必填。`,interaction:"提示「请输入银行名称」。",enumText:"",note:`原表没有单列，按表单补上。
与撮合「银行名称」同一口径。`},{position:"人工卖出订单表单",alsoOn:"",group:"下单表单",code:"ifsc",name:"IFSC",meaning:"银行卡这一路的 IFSC。",valueFrom:"银行卡页签下填写。",display:`只在「银行卡」页签出现。
必填。`,interaction:"提示「请输入IFSC code」。",enumText:"",note:`原表没有单列，按表单补上。
与撮合「IFSC」同一口径。`},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"orderNoInfo；同格还有 rootMerchantTradeNo、merchantTradeNo、platformTradeNo",name:"订单号",meaning:"这一条人工卖出记录上的系统代付订单号、商户代付订单号、平台订单号（取匹配订单号/母订单号）。",valueFrom:"返回的 rootMerchantTradeNo、merchantTradeNo、platformTradeNo。",display:`三行，标签是「根」「商户」「平台」。
某一行没有值时显示「-」。`,interaction:`有值的一行可以复制，成功提示 copy success。
无点击。`,enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"receiverInfo；同格还有 upiId、bankCardNumber、bankName、bankCode、ifsc",name:"收款信息",meaning:`该收款方式的 UPI ID收款地址。
银行卡这一路的银行名称。
银行卡这一路的持卡人姓名。
银行卡这一路的卡号。
银行卡这一路的 IFSC。`,valueFrom:`通道是 3 且有 UPI ID 时，显示这一行 UPI。
通道是 1 时，显示银行卡号、银行名称、有银行编码才显示银行编码、IFSC。`,display:`UPI 一行是「UPI: 值」。
银行卡各行标签是「银行卡」「银行名称」「银行编码」「IFSC」。
某一项没有值时显示「-」。
通道不是这两种，或者通道是 3 但没有 UPI ID，整格显示「-」。`,interaction:`有值的一项可以复制，成功提示 copy success。
无点击。`,enumText:"",note:`银行卡号这一行的页面标签是「银行卡」。
与撮合「UPI ID」同一口径。`},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"amount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`返回的 amount。
格子不再换算。`,display:`按返回值原样显示。
空值是空白。
表底「本页合计」「总计」另做成千分位、两位小数，加在这一列。`,interaction:"无点击。",enumText:"",note:"与撮合「订单金额」同一口径。"},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"paymentVoucherRewardAmount",name:"奖励",meaning:"这笔买入订单上的奖励金额。取值后台配置的卖出奖励比例*订单金额。",valueFrom:"返回的 paymentVoucherRewardAmount。",display:`有值时按返回值原样显示，包括 0。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:"返回的 utr。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:"与撮合「UTR」同一口径。"},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"callbackTradeStatus",name:"订单状态",meaning:"这一条人工卖出记录的订单状态。（此处的订单状态流是与子单不一致的）",valueFrom:"返回的 callbackTradeStatus。",display:`有值时是标签。
1 蓝色，2 绿色，3 红色。
4 是红色标签，文案是 4。
5 是橙色标签，文案是 5。
其他没有文案的值，标签里显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:`1 支付中
2 已完成
3 代付失败`,note:`4、5 没有中文文案。
重新下单会用到状态 3 和 4。`},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"返回的 merchantMemberId。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`与账变记录「商户会员ID」同一口径。
与撮合「商户会员ID」同一口径。`},{position:"人工卖出订单记录",alsoOn:"",group:"单笔订单与收款",code:"merchantCode",name:"商户号",meaning:"这一条记录上的商户编号。",valueFrom:"返回的 merchantCode。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"requestIp",name:"请求IP",meaning:"提交这一条人工卖出时的请求 IP。",valueFrom:"返回的 requestIp。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"retryNo",name:"提交次数",meaning:"这一条记录的提交次数。",valueFrom:"返回的 retryNo。",display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"operatorName",name:"操作人",meaning:"提交这一条人工卖出记录的后台账号。",valueFrom:"返回的 operatorName。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"口径记在本页。"},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"submitTime",name:"提交时间",meaning:"这一条记录的提交时间。",valueFrom:"返回的 submitTime。",display:`按返回值原样显示。
空值是空白。`,interaction:`无点击。
打开页面时，提交时间默认印度时区当天。`,enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"rewardIssued",name:"是否发放奖励",meaning:"这一条记录的奖励有没有发放。",valueFrom:"返回的 rewardIssued。",display:`1 是绿底白字「是」。
0 是红底白字「否」。
其他和空值显示「-」。`,interaction:"无点击。",enumText:`1 是
0 否`,note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"paymentVoucherProcessStatus",name:"审核状态",meaning:"这一条已完成订单的凭证审核状态。在本页面可操作审核和重新下单来变更该订单的状态",valueFrom:`返回的 paymentVoucherProcessStatus。
只有订单状态是「已完成」时才显示。`,display:`订单状态不是已完成时，整格显示「-」。
已完成时：1 和 4 都显示「未上传」；2 显示「待审核」；3 显示「已审核」；其他显示「-」。`,interaction:"无点击。",enumText:`1 未上传
2 待审核
3 已审核
4 显示成「未上传」`,note:"4 在格子里显示成「未上传」。"},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"remark",name:"备注",meaning:"这一条记录上的备注。",valueFrom:"返回的 remark。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"callbackTime",name:"回调时间",meaning:"这一条记录的回调时间。",valueFrom:"返回的 callbackTime。",display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"人工卖出订单记录",alsoOn:"",group:"单笔提交与审核",code:"action",name:"操作",meaning:"这一条记录上可以做的处理。",valueFrom:"按订单状态和审核状态决定出现哪些按钮。",display:`订单状态是已完成，并且审核状态是待审核，出现「审核」。
订单状态是已完成，并且审核状态是已审核，出现「查看凭证」。
订单状态是 3 或 4，并且这条记录允许重试，出现「重新下单」。
都不满足时这一格是空的。
操作列固定在右侧。`,interaction:`1 点「审核」或「查看凭证」，打开凭证。有图可以预览、下载。没有图时显示「暂无数据」。下载按钮是「下载图片」。待审核时还有「拒绝」「发放奖励」。拒绝或发放成功后提示「成功」。
2 点「重新下单」，弹框标题是「重新下单」。里面有当前记录订单号、根订单号，都只读。重试新订单号只能点「生成」，提示「请点击右侧生成新订单号」。没生成就确认，提示「请点击生成新订单号」。缺少当前记录订单号时提示「缺少当前记录订单号，无法重新下单」。缺少根订单号时提示「缺少根订单号，无法重新下单」。备注选填，最多 200 字，提示「请输入备注」。
3 确认后成功提示「重新下单成功」。弹框按钮是「确认」「取消」。`,enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"importBatchNo",name:"导入批次号",meaning:"这一次批量导入的批次号。由系统自动生成。",valueFrom:"返回的 importBatchNo。",display:`有值时是链接，悬停看全文。
空值显示「-」。`,interaction:`点击打开这一批次的明细。
弹框里可以按商户订单号、处理状态、收款方式再查。
明细列有：商户订单号、订单金额、收款信息、处理状态、处理时间、处理结果、备注。
处理状态：待处理、处理中、成功、失败。`,enumText:"",note:"明细不单列成行。"},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"batchStatus",name:"批次状态",meaning:"这一次导入批次处理到哪一步。",valueFrom:"返回的 batchStatus。",display:`有值时是标签。
待处理是橙色，处理中是蓝色，已完成是绿色。
没有对应文案时，标签里显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:`PENDING 待处理
PROCESSING 处理中
FINISHED 已完成`,note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"fileName",name:"导入文件名",meaning:"这次导入上传的文件名。",valueFrom:"返回的 fileName。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"totalCount",name:"总行数",meaning:"这一批次里的总行数。",valueFrom:"返回的 totalCount。",display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"pendingCount",name:"待处理行数",meaning:"这一批次里还没处理完的行数。",valueFrom:"返回的 pendingCount。",display:`空值显示「-」。
大于 0 时是蓝色。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"successCount",name:"成功行数",meaning:"这一批次里处理成功的行数。",valueFrom:"返回的 successCount。",display:`空值显示「-」。
大于 0 时是绿色。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"failedCount",name:"失败行数",meaning:"这一批次里处理失败的行数。",valueFrom:"返回的 failedCount。",display:`空值显示「-」。
大于 0 时是红色。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"merchantCode",name:"商户号",meaning:"这一批次上的商户编号。",valueFrom:"返回的 merchantCode。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"返回的 merchantMemberId。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`与账变记录「商户会员ID」同一口径。
与撮合「商户会员ID」同一口径。`},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"operatorName",name:"操作人",meaning:"导入这一批次的后台账号。",valueFrom:"返回的 operatorName。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"口径记在本页。"},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"requestIp",name:"请求IP",meaning:"导入这一批次时的请求 IP。",valueFrom:"返回的 requestIp。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"importTime",name:"导入时间",meaning:"这一批次的导入时间。",valueFrom:"返回的 importTime。",display:`按返回值原样显示。
空值是空白。`,interaction:`无点击。
打开页面时，导入时间默认印度时区当天。`,enumText:"",note:""},{position:"人工导入订单记录",alsoOn:"",group:"导入批次",code:"finishTime",name:"完成时间",meaning:"这一批次的完成时间。",valueFrom:"返回的 finishTime。",display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""}]},{title:"卖出订单",file:"【已核对】卖出订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,"原表已另存为「卖出订单-字段核定-原表.xlsx」。列表字段的页面位置是「列表」，查看详情里的项页面位置是「查看详情弹窗」，业务分组取自原表。原表其余内容只作参考。菜单标题是「卖出订单」。列表行按原表业务分组排列，页面从左到右的列顺序不同。","列表上还有原表没有的一列：实际金额。页面位置写「列表」，放在金额与支付。查看详情从列表点「查看」打开，标题是「查看详情」。","会员ID沿用会员列表「会员ID」。序号沿用封控用户列表「序号」。详情里的 UPI ID、KYC ID、手机号沿用会员收款列表同一字段。列表上的自动卖出、订单来源沿用撮合同一口径。风控标识、通道信息、通道订单号、完结时长换算与撮合同一显示。订单状态与买入订单同一套文案。商户名称挂在订单上，不沿用会员列表「来源商户」。","筛选展示列不能取消的有：序号、会员ID、商户名称、订单号、订单状态、订单金额。这六列固定在左侧。操作固定在右侧。订单金额、奖励、固定奖励、实际金额表头可排序。订单状态、卖出订单类型、快捷订单、kyc自动完单、自动卖出、订单来源的表头可以单选筛选。","默认每页 20 条。打开页面时创建时间默认印度时区当天。从其他页带订单状态进入时，不套这个默认时间。金额列下的本页合计、总计不单列。空值被显示成另一种文案的有：订单来源空值显示「内部订单」；快捷订单、订单超时自动失败、kyc自动完单、自动卖出的空值显示「否」。列表订单状态空值是空的，详情里的订单状态空值是「-」。"],fields:[{position:"列表",alsoOn:"",group:"订单及用户",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:`直接显示返回的会员ID。
页面不另算。`,display:`按原文显示。
有值时旁边有复制图标。
空值没有复制图标。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`点击数字，全屏打开会员详情。
点复制图标复制会员ID，成功提示 copy success。
搜索提示是「请输入会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
与撮合「卖出会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"merchantName",name:"商户名称",meaning:"这一笔卖出订单上的商户名称。",valueFrom:`直接显示返回的 merchantName。
页面不判断它是不是会员的来源商户。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`无点击去向。
悬停只展开全文。`,enumText:"",note:`与会员列表「来源商户」分开，不沿用。
这一列挂在订单上。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"matchOrder；",name:"匹配订单号",meaning:`会员卖出或者商户端快捷提现时，系统会生成一个匹配订单号，也称卖出母订单号。
母订单号可以关联多个卖出子订单号，两者的订单状态相互影响。`,valueFrom:`直接显示 matchOrder。
页面不再生成。`,display:`母单号有值时可复制。
没有母单号时，这一行显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头不可排序。`,interaction:`点击母单号，打开母订单列表，并带上这个母单号。
关联订单号无点击。
三行有值都可复制，成功提示 copy success。
搜索「请输入母单号」查第一行。
搜索「卖出订单号」查第二行。`,enumText:"",note:`列 dataIndex 是 matchOrder。
列名是「订单号」。
与撮合「匹配订单号」同一口径。`},{position:"列表",alsoOn:"",group:"订单及用户",code:"platformOrder；",name:"关联订单号",meaning:"关联商户侧代付订单号，纯内部交易无代付订单号。",valueFrom:`直接显示platformOrder。
页面不再生成。
示例：RC20261123152411121055477g`,display:"关联订单号有值时可复制。",interaction:"",enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单及用户",code:"merchantOrder；",name:"卖出子单",meaning:"买卖双方撮合成功后，系统会生成一个卖出订单号。也称卖出子订单号。",valueFrom:`直接显示merchantOrder。
页面不再生成。
示例：MC2026112315311200297`,display:`卖出子单号有风控标识且不是 0 时，数字加粗变红。没有卖出子单号或关联订单号时，后面再显示「-」。
卖出子单号有值时可复制。`,interaction:"点击卖出子单号，打开撮合列表，并带上这个卖出订单号。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单及用户",code:"sellOrderType",name:"卖出订单类型",meaning:"这笔卖出订单的资金属性类型。",valueFrom:`直接用返回的 sellOrderType 对页面写死的类型。
页面不再算。`,display:`对得上就显示中文。
对不上或空值显示「-」。
表头可单选筛选。
表头不可排序。
原表样例：ARB订单、CPB订单。`,interaction:`单元格无点击。
表头筛选和搜索框「卖出订单类型」是同一项。
搜索不含已注释掉的 0。`,enumText:`1 ARB订单
2 CPB订单`,note:"与撮合「卖出订单类型」同一口径。"},{position:"列表",alsoOn:"",group:"订单及用户",code:"thirdRechargeFlag",name:"快捷订单",meaning:`ARUPI通道产生的订单会标识为快捷订单。
不区分内外部商户的ARUPI通道。`,valueFrom:`直接用返回的 thirdRechargeFlag。
页面只判断是不是 1。`,display:`1 显示绿色「是」。
其余包括空都显示「否」，没有红色。
表头可单选筛选，选项是、否。
表头不可排序。
原表样例：是、否。`,interaction:`单元格无点击。
搜索框文案是「是否快捷订单」。`,enumText:`1 是
其余 否`,note:`列名是「快捷订单」，搜索文案是「是否快捷订单」。
空值被显示成「否」。
买入订单里「否」是红色，这一页「否」没有颜色。
与撮合「是否快捷订单」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"amount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`直接用返回的 amount。
页面按当前语言加千分位，不固定两位小数，不带货币符号。`,display:`空值或非数字变成 0。
固定在左侧。
筛选展示列时不能取消。
表头可排序。`,interaction:"无点击。",enumText:"",note:`这一列下面有本页合计、总计，本次不单列。
与撮合「订单金额」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"bonus",name:"奖励",meaning:"这笔卖出订单上的奖励金额。取值后台配置的卖出奖励比例*订单金额。",valueFrom:`直接用返回的 bonus。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
表头可排序。`,interaction:"无点击。",enumText:"",note:`千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"fixedReward",name:"固定奖励",meaning:"这笔买入订单上的固定奖励金额。取值后台配置的买入单笔固定奖励金额。",valueFrom:`直接用返回的 fixedReward。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
表头可排序。`,interaction:"无点击。",enumText:"",note:`千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"actualAmount",name:"实际金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:`直接用返回的 actualAmount。
千分位规则和订单金额相同。`,display:`空值或非数字变成 0。
筛选展示列里可以关掉。
表头可排序。`,interaction:"无点击。",enumText:"",note:`原表没有这一列，按列表补上。
千分位规则与本页「订单金额」相同。
这一列下面有本页合计、总计，本次不单列。
与撮合「实际金额」同一口径。`},{position:"列表",alsoOn:"",group:"金额与支付",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:`直接显示返回的 utr。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:`无点击去向。
有值可复制，成功提示 copy success。
搜索提示是「请输入UTR」。`,enumText:"",note:"与撮合「UTR」同一口径。"},{position:"列表",alsoOn:"",group:"状态与时间",code:"orderStatus",name:"订单状态",meaning:"这笔卖出订单当前的状态。",valueFrom:`直接用返回的 orderStatus 对页面写死的状态。
页面不把相邻状态合并。`,display:`有值时按原文显示，超长省略。
没有颜色标签。
空值和 0 这一格是空的，不显示「-」。
固定在左侧。
筛选展示列时不能取消。
表头可单选筛选。
原表样例：待匹配、匹配超时、待支付、支付确认中、确认超时。`,interaction:`单元格无点击。
表头筛选和搜索「请选择订单状态」是同一项。`,enumText:`1 待匹配
2 匹配超时
3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
9 订单失效
10 买入失败
11 金额错误
12 未支付
13 支付超时
15 手动完成
17 放单确认中`,note:`与买入订单「订单状态」同一套文案。
页面文案里，4 是「支付确认中」，7 是「已完成」，9 是「订单失效」。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"createTime",name:"创建时间",meaning:`这一笔撮合的创建时间。
买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。`,valueFrom:`直接显示返回的 createTime。
页面不再换算。`,display:`有值按原文显示。
空值这一格是空的。
表头不可排序。`,interaction:`无点击。
搜索是「创建时间」的起止时间。`,enumText:"",note:`打开页面时，创建时间默认印度时区当天。
从其他页带订单状态进入时，不套这个默认时间。
与撮合「撮合时间」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"finishTime",name:"完结时间",meaning:"这一笔撮合的结束时间。会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。",valueFrom:`直接显示返回的 finishTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。
表头不可排序。`,interaction:`无点击。
更多搜索里有「完结时间」的起止时间。`,enumText:"",note:"与撮合「结束时间」同一口径。"},{position:"列表",alsoOn:"",group:"状态与时间",code:"finishDuration",name:"完结时长",meaning:"完结用掉的秒数，页面换算成时、分、秒。",valueFrom:`直接用返回的秒数。
大于 0 才换算。
小时、分钟为 0 时不显示该单位，秒始终显示。`,display:`0 和空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:"换算与撮合「完单时长」相同。"},{position:"列表",alsoOn:"",group:"状态与时间",code:"autoFinishFlag",name:"订单超时自动失败",meaning:"这笔订单是不是超时后自动失败。卖出子订单确认超时且kyc断连n分钟后自动失败后对应买入订单打上此标签。",valueFrom:`直接用返回的 autoFinishFlag。
页面只判断是不是 1。`,display:`1 显示绿色「是」。
其余包括空都显示「否」。
表头不可排序。
原表样例：是、否。`,interaction:"无点击。",enumText:`1 是
其余 否`,note:`与买入订单「订单超时自动失败」同一显示。
空值被显示成「否」。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"completedByKyc",name:"kyc自动完单",meaning:"标识是否时根据OTP协议流水基于系统自动完单逻辑完成的。",valueFrom:`直接用返回的 completedByKyc。
页面只判断是不是 1。`,display:`1 显示绿色「是」。
其余包括空都显示「否」。
表头可单选筛选，选项是、否。
表头不可排序。
原表样例：是、否。`,interaction:`单元格无点击。
表头筛选和搜索是同一项。`,enumText:`1 是
其余 否`,note:`与买入订单「kyc自动完单」同一显示。
空值被显示成「否」。
与撮合「是否KYC自动完成」同一口径。`},{position:"列表",alsoOn:"",group:"状态与时间",code:"riskTag",name:"风控标识",meaning:`本单上的风控标识。
由特定风控逻辑触发标识。`,valueFrom:`直接用返回的 riskTag 对页面写死的标识。
页面不再算。`,display:`值为 1,2 时并排两个红标签：操作超时、IP黑名单。
值为 1、2、3 时一个红标签。
值为 0 时显示「-」。
空值也会出一个红标签，标签里没有文案。
表头不可排序。
原表样例：操作超时、IP黑名单、「-」。`,interaction:`无点击。
搜索提示「请选择风控标识」，选项是操作超时、IP黑名单、余额过低。`,enumText:`1 操作超时
2 IP黑名单
3 余额过低
0 显示为 -
1,2 同时显示操作超时、IP黑名单`,note:`与撮合「风控标识」同一显示。
空值不会显示成「-」。
与撮合「风控标识」同一口径。`},{position:"列表",alsoOn:"",group:"渠道与操作",code:"autoSellFlag",name:"自动卖出",meaning:"app银行收款方式支持开启系统自动卖出ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的卖出订单，",valueFrom:`直接用返回的 autoSellFlag 对页面写死的三种文案。
页面不再算。`,display:`1、2 为绿色标签。
0、空和对不上的值都是灰色「否」。
表头可单选筛选。
表头不可排序。
原表样例：否、是/用户开启、是/系统开启。`,interaction:`单元格无点击。
表头筛选和搜索框「自动卖出」是同一项。`,enumText:`0 否
1 是/用户开启
2 是/系统开启`,note:`与撮合「自动卖出」同一口径。
空值被显示成「否」。`},{position:"列表",alsoOn:"",group:"渠道与操作",code:"sourceType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`直接用返回的 sourceType 对页面写死的来源。
页面不再算。`,display:`有值时显示对应中文。
空值、0 都显示「内部订单」。
表头可单选筛选。
表头不可排序。
原表样例：内部订单、快捷提现-UPI、快捷提现-银行卡。`,interaction:`单元格无点击。
表头筛选和搜索框「订单来源」是同一项。`,enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:`与撮合「订单来源」同一口径。
空值被显示成「内部订单」。`},{position:"列表",alsoOn:"",group:"渠道与操作",code:"isQuadOrder；同格还有 quadOrderChannel",name:"通道信息",meaning:`系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。
通道订单带出的通道名称。`,valueFrom:`两行分别直接用返回的 isQuadOrder、quadOrderChannel。
页面不再算。`,display:`左对齐。
上行「订单？:」，1 显示绿色「是」，其余显示「否」。
下行有通道名称时写「名称:」加名称，超长省略，悬停看全文。
没有通道名称时，下行只有「-」。
表头不可排序。`,interaction:`无点击去向。
悬停只展开通道名称。
搜索框文案是「是否通道订单」，选项是、否。`,enumText:`是否通道订单：
1 是
其余 否`,note:`与撮合「通道信息」同一显示。
与撮合「是否通道订单」同一口径。`},{position:"列表",alsoOn:"",group:"渠道与操作",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:`直接显示返回的 quadOrder。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:"无点击，不能复制。",enumText:"",note:`与撮合「通道订单号」同一显示。
与撮合「通道订单号」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"voucher",name:"支付凭证图片",meaning:"查看详情里的支付凭证图片。会员申诉时上传的支付凭证。",valueFrom:`直接用详情返回的 voucher。
页面不再处理图片。`,display:`有地址时显示图片，最大宽 200。
没有地址时显示「暂无数据」。`,interaction:`有图时可点开看大图。
没有图时无点击。`,enumText:"",note:"这一项在弹框标题「支付凭证图片」下面。"},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"bankCode",name:"钱包银行",meaning:"UPI 这一路带出的 KYC 银行名称。",valueFrom:`直接显示详情返回的 bankCode。
页面不再换成银行名称。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`标签是「钱包银行」，读的是 bankCode。
这一项在「账户及交易信息」里。
与撮合「KYC银行」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:`直接显示详情返回的 upiId。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`与会员收款列表「UPI ID」同一口径。
这一项在「账户及交易信息」里。
与撮合「UPI ID」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:`直接显示详情返回的 kycId。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`与会员收款列表「KYC ID」同一口径。
这一项在「账户及交易信息」里。
与撮合「KYC ID」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"mobileNumber",name:"手机号",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`直接显示详情返回的 mobileNumber。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`与会员收款列表「钱包手机号码／手机号码」同一口径。
这里的标签是「手机号」。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:`直接显示详情返回的 utr。
页面不再算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`列表上的 UTR 可以复制。
详情里这一项不能复制。
与撮合「UTR」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"randomCode",name:"TID",meaning:`自动交易流水上的 TID。
TID和交易随机码是同个字段的2种叫法。`,valueFrom:`直接显示详情返回的 randomCode。
直接显示返回的 TID。
会员在扫码或者唤醒付款的时候，系统会自动将撮合订单号塞入订单的备注信息中。再由后续拉取流水回来后在备注字段获取该信息`,display:"有值时显示。以 DEFAULT 开头的，样式不同，不能复制。空值显示「-」。",interaction:"无点击，不能复制。",enumText:"",note:"标签是 TID，读的是 randomCode。与卖出交易流水「TID」同一口径。"},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"listInfo.orderStatus",name:"订单状态",meaning:"查看详情里展示的订单状态。",valueFrom:`用打开详情时这一行列表上的 orderStatus，不对详情接口再取一次。
文案和列表是同一套。`,display:`有值时显示对应中文。
空值显示「-」。`,interaction:"无点击。",enumText:`1 待匹配
2 匹配超时
3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
9 订单失效
10 买入失败
11 金额错误
12 未支付
13 支付超时
15 手动完成
17 放单确认中`,note:`与本页列表「订单状态」同一套文案。
列表空值是空的，详情空值是「-」。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"cancellationReason",name:"取消原因",meaning:"查看详情里的取消原因。会员在取消订单时选择的原因。内容在后台平台参数-买入取消原因处编辑。",valueFrom:`直接显示详情返回的 cancellationReason。
页面不再改写。`,display:`有值时超长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击去向。
悬停只展开全文。`,enumText:"",note:"原表样例：买家超时未支付。"},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"createTime",name:"创建时间",meaning:`这一笔撮合的创建时间。
买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。`,valueFrom:`直接显示详情返回的 createTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在「操作时间信息」里。
列表空的创建时间在详情里显示「-」。
与撮合「撮合时间」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"paymentTime",name:"支付时间",meaning:`这一笔撮合的支付时间。
会员提交收银台成功的时间。`,valueFrom:`直接显示详情返回的 paymentTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`列表没有这一列。
这一项在「操作时间信息」里。
与撮合「支付时间」同一口径。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"appealTime",name:"申诉时间",meaning:"会员在客户端发起申诉的时间",valueFrom:`直接显示详情返回的 appealTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"这一项在「操作时间信息」里。"},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"finishTime",name:"完结时间",meaning:"这一笔撮合的结束时间。会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。",valueFrom:`直接显示详情返回的 finishTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:"与撮合「结束时间」同一口径。"},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"merchantName",name:"商户名称",meaning:"这一笔卖出订单上的商户名称。",valueFrom:`直接显示详情返回的 merchantName。
页面不再判断是不是快捷订单才显示。`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`这一项在「快捷订单关联信息」里，不限快捷订单才出现。
与列表「商户名称」同名，这里读的是详情返回值。`},{position:"查看详情弹窗",alsoOn:"",group:"查看详情",code:"merchantOrder",name:"关联订单号",meaning:"关联商户侧代付订单号，纯内部交易无代付订单号。",valueFrom:`直接显示platformOrder。
页面不再生成。
示例：RC20261123152411121055477g`,display:`有值按原文显示。
空值显示「-」。`,interaction:"无点击，不能复制。",enumText:"",note:`这一项在「快捷订单关联信息」里。
列表「订单号」第三行的关联号可以复制，详情里不能复制。`}]},{title:"撮合",file:"【已核对】撮合-字段核定.xlsx",notes:[`这一版把撮合列表里同格的多项拆成单独字段。
页面上它们仍排在同一列。
列表列名写在备注说明里。
页面位置都是「列表」，业务分组沿用拆分前的分组。
菜单标题是「撮合」。`,`订单号拆成撮合订单号、匹配订单号、买入订单号、卖出订单号、代收订单号、代付订单号。
同样拆开的还有会员ID、订单类型、快捷订单、通道信息、奖励卡订单、金额、收款信息、UTR、UTR提交占用、申诉、自动买入、KYC订单、冻结/解冻情况、时间、操作人。`,`买入会员ID、卖出会员ID沿用会员列表「会员ID」。
商户会员ID沿用账变记录「商户会员ID」。
UPI ID、KYC ID 沿用会员收款列表。
卖出订单类型沿用卖出订单。
操作人、操作内容、备注口径记在本页。`,`所在列「订单号」「会员ID」「金额」在筛选展示列里不能取消。
操作列固定在右侧。
表头只有订单来源、是否唤醒可以单选筛选。
各列都没有排序。
默认每页 10 条。
金额三项的本页合计、总计不另起行。`,`空值被显示成另一种文案的有：订单来源空值显示「内部订单」；是否有流水、自动卖出、自动买入、是否快捷订单、是否通道订单、是否奖励卡订单的空值显示「否」。
补单标识的数值 0 显示「-」，搜索里仍是「未补单」。
KYC完成类型的数值 0 显示「-」，搜索里仍是「其他」。
是否冻结在格子里只显示是、否，搜索里仍是未冻结、已冻结、用户解冻、系统解冻。`,`代收订单号的行标签是「代收」，搜索提示是「请输入商户代收订单号」。
没有 UTR 时，附带参考号也不显示。
收款信息按来源分两路：不是 2、5 时显示 UPI ID、KYC ID、KYC银行；是 2、5 时显示银行名称、持卡人、卡号、IFSC。`],fields:[{position:"列表",alsoOn:"",group:"订单与会员",code:"platformOrder",name:"撮合订单号",meaning:`买卖双方撮合成功后，系统会生成一个撮合订单号。
撮合订单号下关联买入和卖出订单号。代表一笔对应双方的交易。`,valueFrom:"返回的 platformOrder。示例：CH2026112312555106352",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「撮合订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「撮合」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"matchOrder",name:"匹配订单号",meaning:`会员卖出或者商户端快捷提现时，系统会生成一个匹配订单号，也称卖出母订单号。
母订单号可以关联多个卖出子订单号，两者的订单状态相互影响。`,valueFrom:"返回的 matchOrder。示例：C2C2026112312551508363",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「匹配订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「匹配」。
两者的订单状态相互影响，具体影响看业务文档。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"collectionPlatformOrder",name:"买入订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"返回的 collectionPlatformOrder。示例：MR2026112315292109888",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「买入订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「买入」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"paymentPlatformOrder",name:"卖出订单号",meaning:"买卖双方撮合成功后，系统会生成一个卖出订单号。也称卖出子订单号。",valueFrom:"返回的 paymentPlatformOrder。示例：MC2026112315293202127",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「卖出订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「卖出」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"collectionMerchantOrder",name:"代收订单号",meaning:`商户系统向钱包发起代收请求时，钱包系统会生成一个代收订单号。
代收订单号对应商户会员的充值行为。对应钱包内部的买入行为。`,valueFrom:"返回的 collectionMerchantOrder。示例：P2026112315302901504",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「请输入商户代收订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「代收」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"quickWithdrawalOrderNo",name:"代付订单号",meaning:`商户系统向钱包发起代付请求时，钱包系统会生成一个代付订单号。
代付订单号对应商户会员的提现行为。对应钱包内部的卖出行为。`,valueFrom:"返回的 quickWithdrawalOrderNo。示例：W2026112315301209579",display:`空值显示「-」。
所在列「订单号」筛选展示列时不能取消。`,interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「请输入代付订单号」。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「订单号」。
这一行的标签是「代付」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"collectionMemberId",name:"买入会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"返回的 collectionMemberId。",display:`空值仍是一个空白按钮。
所在列「会员ID」筛选展示列时不能取消。`,interaction:`点击打开会员详情。
有值可复制，成功提示 copy success。
搜索提示是「买入会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
页面上和同列其他项放在一起。
列表列名是「会员ID」。
这一行的标签是「买入」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"paymentMemberId",name:"卖出会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"返回的 paymentMemberId。",display:`空值仍是一个空白按钮。
所在列「会员ID」筛选展示列时不能取消。`,interaction:`点击打开会员详情。
有值可复制，成功提示 copy success。
搜索提示是「卖出会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
页面上和同列其他项放在一起。
列表列名是「会员ID」。
这一行的标签是「卖出」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"orderSubmitAmount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`返回的 orderSubmitAmount。
页面做成千分位、固定两位小数，不带货币符号。`,display:`行标签是「订单：」。
空值或非数字显示 0.00。
所在列「金额」筛选展示列时不能取消。
表底「本页合计」「总计」加在这一项。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「金额」。
这一行的标签是「订单」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"orderActualAmount",name:"实际金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:`返回的 orderActualAmount。
页面做成千分位、固定两位小数，不带货币符号。`,display:`行标签是「实际：」。
空值或非数字显示 0.00。
所在列「金额」筛选展示列时不能取消。
表底「本页合计」「总计」加在这一项。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「金额」。
这一行的标签是「实际」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"randomAmount",name:"随机优惠",meaning:"系统对这笔撮合订单产生的给到买家的随机优惠。随机金额有整数和小数两种生成模式。",valueFrom:`返回的 randomAmount。
页面不再换算。`,display:`行标签是「随机优惠：」。
按返回值原样显示。
空值是空白。
表底「本页合计」「总计」加在这一项。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「金额」。
这一行的标签是「随机优惠」。 
后台支持对应配置，具体看业务文档。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:`来源不是 2、5 时，返回的 upiId。
来源是 2 或 5 时，这一项不出现。`,display:`行标签是「UPI ID：」。
空值显示「-」。
过长省略，悬停看全文。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`与会员收款列表「UPI ID」同一口径。
来源 2 是快捷提现-银行卡，来源 5 是交易所-银行卡。
页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「UPI ID」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"newKycId；没有则用 kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:`来源不是 2、5 时显示。
有 newKycId 就用它，否则用 kycId。`,display:`行标签是「KYC ID：」。
用的是 newKycId 时，标签后带「 (NEW)」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`与会员收款列表「KYC ID」同一口径。
页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「KYC ID」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"bankCode",name:"KYC银行",meaning:"UPI 这一路带出的 KYC 银行名称。",valueFrom:"来源不是 2、5 时，返回的 bankCode。",display:`行标签是「KYC银行：」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「KYC银行」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"bankName",name:"银行名称",meaning:"银行卡这一路的银行名称。",valueFrom:`来源是 2 或 5 时，返回的 bankName。
其他来源不出现。`,display:`行标签是「银行名称：」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「银行名称」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"bankOwner",name:"持卡人",meaning:"银行卡这一路的持卡人姓名。",valueFrom:`来源是 2 或 5 时，返回的 bankOwner。
其他来源不出现。`,display:`行标签是「持卡人：」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「持卡人」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"bankCardNumber",name:"卡号",meaning:"银行卡这一路的卡号。",valueFrom:`来源是 2 或 5 时，返回的 bankCardNumber。
其他来源不出现。`,display:`行标签是「卡号：」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「卡号」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"ifscCode",name:"IFSC",meaning:"银行卡这一路的 IFSC。",valueFrom:`来源是 2 或 5 时，返回的 ifscCode。
其他来源不出现。`,display:`行标签是「IFSC：」。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「收款信息」。
这一行的标签是「IFSC」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"sellOrderType",name:"卖出订单类型",meaning:"这笔卖出订单的资金属性类型。",valueFrom:"返回的 sellOrderType。",display:`行标签是「卖出:」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`1 ARB订单
2 CPB订单`,note:`与卖出订单「卖出订单类型」同一口径。
页面上和同列其他项放在一起。
列表列名是「订单类型」。
这一行的标签是「卖出」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"buyOrderType",name:"买入订单类型",meaning:"这笔买入订单的业务类型。",valueFrom:"返回的 buyOrderType。",display:`行标签是「买入:」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`1 AR_UPI订单
2 AR_PAY订单
3 钱包内部买入
4 AR_UPI外部订单
5 ARUPI-SAAS订单
6 自动买入订单
7 智能抢单订单`,note:`页面上和同列其他项放在一起。
列表列名是「订单类型」。
这一行的标签是「买入」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"thirdRechargeFlag",name:"是否快捷订单",meaning:"ARUPI通道产生的订单会标识为快捷订单。不区分内外部商户的ARUPI通道。",valueFrom:`返回的 thirdRechargeFlag。
有值当成「是」，空值当成「否」。`,display:`行标签是「订单：」。
是为绿色，否为红色。
空值显示红色「否」。`,interaction:"无点击。",enumText:`有值 是
空值 否`,note:`页面上和同列其他项放在一起。
列表列名是「快捷订单」。
这一行的标签是「订单」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧回传钱包系统的商户会员ID。",valueFrom:"返回的 merchantMemberId。",display:`行标签是「商户会员ID：」。
有值原样显示。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:`与账变记录「商户会员ID」同一口径。
页面上和同列其他项放在一起。
列表列名是「快捷订单」。
这一行的标签是「商户会员ID」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"autoSellFlag",name:"自动卖出",meaning:"app银行收款方式支持开启系统自动卖出ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的卖出订单，",valueFrom:"直接用返回的 autoSellFlag 对页面写死的三种文案。",display:`1、2 为绿色标签。
0、空和对不上的值都是灰色「否」。
表头不可排序。
原表样例：否、是/用户开启。`,interaction:`无点击。
搜索框文案同列名，选项与枚举一致。`,enumText:`0 否
1 是/用户开启
2 是/系统开启`,note:"空值被显示成「否」。"},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"repackageAppBuyFlag",name:"自动买入",meaning:"app银行收款方式支持开启系统自动买入ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的买入订单，",valueFrom:"返回的 repackageAppBuyFlag。",display:`1 显示「手动买入」。
2 显示「自动买入」。
其余和空值显示「否」。`,interaction:"无点击。",enumText:`1 手动买入
2 自动买入
其余 否`,note:`列名也是「自动买入」。
取值里还有「手动买入」「否」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"txnId",name:"银行交易ID",meaning:"app银行付款后拉取到的买入流水中的银行侧的流水交易ID",valueFrom:"返回的 txnId。",display:`格子里只显示编号，不写行标题。
悬停时标题是「银行交易ID：」。
空值显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「自动买入」。
这一行的标签是「银行交易ID」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"appealFlag",name:"申诉方",meaning:"这一笔申诉是买入方还是卖出方发起。",valueFrom:"返回的 appealFlag。",display:`行标签是「申诉方：」。
空值显示「-」。
对不上时按原值去找文案。`,interaction:"无点击。",enumText:`1 买入申诉
2 卖出申诉`,note:`页面上和同列其他项放在一起。
列表列名是「申诉」。
这一行的标签是「申诉方」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"displayAppealType",name:"申诉类型",meaning:"这一笔申诉的具体争议类型。",valueFrom:"返回的 displayAppealType。",display:`行标签是「申诉类型：」。
空值显示「-」。
对不上时直接显示原值。`,interaction:"无点击。",enumText:`1 未到账
2 金额错误
3 确认超时
4 买入自动申诉
5 卖出自动申诉
6 买入失败申诉
7 KYC验证码发送失败`,note:`页面上和同列其他项放在一起。
列表列名是「申诉」。
这一行的标签是「申诉类型」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"appealStatus",name:"申诉状态",meaning:"这一笔申诉当前的状态。",valueFrom:"返回的 appealStatus。",display:`行标签是「申诉状态：」。
空值显示「-」。
对不上时按原值去找文案。`,interaction:`无点击。
搜索提示是「请选择申诉状态」。`,enumText:`1 申诉中
2 申诉成功
3 申诉失败`,note:`页面上和同列其他项放在一起。
列表列名是「申诉」。
这一行的标签是「申诉状态」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:"返回的 utr。",display:`有值时行标签是「UTR：」，过长省略，悬停看全文。
空值时整格显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`没有 UTR 时，下面的附带参考号也不显示。
页面上和同列其他项放在一起。
列表列名是「UTR」。
这一行的标签是「UTR」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"payReference",name:"附带参考号",meaning:"UTR 下面附带的参考号。数据是流水信息里面的收款UPI ID地址。",valueFrom:`返回的 payReference。
只有 UTR 有值时才显示。`,display:`灰色字，没有行标题。
没有 UTR 时不显示。`,interaction:`无点击。
没有复制。`,enumText:"",note:`页面上没有中文标题。
页面上和同列其他项放在一起。
列表列名是「UTR」。
这一行的标签是「灰色第二行」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"waterFlag",name:"是否有流水",meaning:`本单是否有流水。
通过流水和订单数据是否有匹配情况判断。`,valueFrom:`直接用返回的 waterFlag。
页面只判断是不是 1。`,display:`1 为绿色「是」。
0、空和其他值都是灰色「否」。
表头不可排序。
原表样例：是、否。`,interaction:`无点击。
搜索「请选择是否有流水」，选项是、否。`,enumText:`1 是
其余 否`,note:`空值被显示成「否」。
该标识存在的问题是随着业务逻辑的新增，它需要同步覆盖这些逻辑，不然就会存在标识不到的情况。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"paymentCounterDuration",name:"收银台停留时长",meaning:"收银台停留的秒数，页面换算成时、分、秒。",valueFrom:`直接用返回的秒数。
大于 0 才换算。
小时、分钟为 0 时不显示该单位，秒始终显示。`,display:`例如 2小时14分钟15秒。
没有小时就从分钟开始，没有分钟就只剩秒。
0 和空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"status",name:"状态",meaning:"这笔撮合订单当前的状态。",valueFrom:`直接用返回的 status 对页面写死的状态。
只有下面列出的值会出标签，页面不把相邻状态合并。`,display:`7、15 为绿色标签，其余能出标签的为红色标签。3 待支付，4 支付确认中，5 确认超时，6 申诉中，7 已完成，8 已取消，12 买入失败/订单失效，13 支付超时，15 手动完成，16 人工审核。14、17 会出红色标签，状态表里没有对应文案。1、2、9、10、11、空和其他值显示「-」。
表头不可排序。`,interaction:`单元格无点击。
列表上方的状态可多选，勾上就查询。
待支付和支付超时是两项，互不包含。
勾选项没有人工审核。`,enumText:`3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
12 买入失败/订单失效
13 支付超时
15 手动完成
16 人工审核`,note:`状态 16 能在格子里显示「人工审核」，勾选里没有这一项。
状态 1、2、11 在格子里是「-」，操作列仍可能出现错误凭证、正确金额、未支付。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"completedBaseType",name:"KYC完成类型",meaning:"标识该笔订单是基于哪一个自动完单逻辑完成的。",valueFrom:`直接用返回的 completedBaseType 对页面写死的类型。
数值 0 不取文案。`,display:`数值 0 和空值显示「-」。
其余对得上就显示中文，超长省略。
表头不可排序。
原表样例：「-」。`,interaction:`无点击。
搜索框文案同列名。
搜索里 0 的文案是「其他」，列表里数值 0 显示「-」。`,enumText:`0 其他
1 基于utr完成
2 基于tid完成
3 基于金额完单
4 UTR填错订单校正完成
5 疑似UTR填错自动完单
6 自动交易完单
7 流水交易ID
8 常规金额完单-1流多单
9 常规金额完单-1流1单`,note:"列表把数值 0 显示成「-」，搜索下拉里 0 仍是「其他」。"},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"isKycSellOrder",name:"是否KYC卖出",meaning:"卖出时是否属于连接OTP协议进行卖出。卖单来源=内部卖出。",valueFrom:`返回的 isKycSellOrder。
等于 1 显示「是」，其余显示「否」。`,display:`行标签是「订单？：」。
空值显示「否」。`,interaction:"无点击。",enumText:`1 是
其余 否`,note:`页面上和同列其他项放在一起。
列表列名是「KYC订单」。
这一行的标签是「订单？」。
卖单来源=快捷提现KYC是否有标识待确认。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"completedByKyc",name:"是否KYC自动完成",meaning:"标识是否时根据OTP协议流水基于系统自动完单逻辑完成的。",valueFrom:`返回的 completedByKyc。
等于 1 显示「是」，其余显示「否」。`,display:`行标签是「自动？：」。
空值显示「否」。`,interaction:"无点击。",enumText:`1 是
其余 否`,note:`页面上和同列其他项放在一起。
列表列名是「KYC订单」。
这一行的标签是「自动？」。
买入连接OTP协议和app协议的买入/卖出流水完单是否有纳入此标识待确认？`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"orderAutoFailType",name:"失败类型",meaning:"订单是因为哪一个系统自动失败逻辑触发的订单状态流转为失败。",valueFrom:"返回的 orderAutoFailType。",display:`行标签是「失败类型：」。
对不上或空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:`1 卖出申诉拉取N次流水完单
2 未达最低上分金额完单
3 超时拉取N次流水完单
4 买入申诉拉取N次流水完单
5 快捷UPI/BANK拉取N次流水完单
6 快捷UPI/BANK断连到时完单
9 卖家恶意占用UTR完单
10 超时N分钟失败冻结
11 pending流水失败申诉中订单并冻结
12 买入快捷BANK订单收款地址不符`,note:`页面上和同列其他项放在一起。
列表列名是「KYC订单」。
这一行的标签是「失败类型」。
仅订单状态=失败，这个字段才有值。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"sourceType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`直接用返回的 sourceType 对页面写死的来源。
页面不再算。`,display:`有值时显示对应中文。
空值、0 都显示「内部订单」。
表头可单选筛选，选项与下面枚举相同。
表头不可排序。
原表样例：内部订单、快捷提现-UPI。`,interaction:`单元格无点击。
表头筛选和搜索框「订单来源」是同一项，选中后重新查列表。`,enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:"空值被显示成「内部订单」，和来源 0 看不出差别。"},{position:"列表",alsoOn:"",group:"订单与会员",code:"isQuadOrder",name:"是否通道订单",meaning:"系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。",valueFrom:`返回的 isQuadOrder。
等于 1 显示「是」，其余显示「否」。`,display:`行标签是「订单？:」。
「是」是绿色文字。
「否」没有颜色。
空值显示「否」。`,interaction:`无点击。
搜索提示是「是否通道订单」。`,enumText:`1 是
其余 否`,note:`页面上和同列其他项放在一起。
列表列名是「通道信息」。
这一行的标签是「订单？」。
目前三方代收付通道仅对接了代收业务。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"quadOrderChannel",name:"通道名称",meaning:"通道订单带出的通道名称。",valueFrom:"返回的 quadOrderChannel。",display:`有值时行标签是「名称:」，过长省略，悬停看全文。
空值这一行只有「-」，不写「名称:」。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「通道信息」。
这一行的标签是「名称」。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:`直接显示返回的 quadOrder。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:`无点击，不能复制。
搜索提示是「请输入通道订单号」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与会员",code:"rewardCardSellFlag",name:"是否奖励卡订单",meaning:"本单是不是奖励卡订单。",valueFrom:`返回的 rewardCardSellFlag。
等于 1 显示「是」，其余显示「否」。`,display:"空值显示「否」。",interaction:"无点击。",enumText:`1 是
其余 否`,note:`页面上和同列其他项放在一起。
列表列名是「奖励卡订单」。
这一行的标签是「是/否」。
奖励卡业务具体看业务文档。`},{position:"列表",alsoOn:"",group:"订单与会员",code:"rewardCardId",name:"奖励卡编号",meaning:"奖励卡订单带出的奖励卡编号。",valueFrom:`返回的 rewardCardId。
只有「是否奖励卡订单」为是、并且有编号时才出现。`,display:"没有编号时，这一列只剩「是」或「否」。",interaction:`点击编号，打开奖励卡领取记录。
有编号可复制，成功提示 copy success。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「奖励卡订单」。
这一行的标签是「编号」。
奖励卡编号预计应该是奖励卡id，具体待确认。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"wakeUpFlag",name:"是否唤醒",meaning:"会员在客户端收银台付款时，如果点击唤醒或者使用app银行必须唤醒时，会标识此标签。",valueFrom:`直接用返回的 wakeUpFlag。
页面只区分 1 和 0。`,display:`1 为绿色「是」，0 为红色「否」，其他值显示「-」。
表头可单选筛选，只有是、否。
表头不可排序。
原表样例：是、否。`,interaction:`单元格无点击。
表头筛选和搜索框「是否唤醒」是同一项，选中后重新查列表。`,enumText:`1 是
0 否
其他 -`,note:"app银行唤醒是否会同步纳入此标签标识待确认？"},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"wakeUpBankCode",name:"唤醒银行",meaning:"唤醒对应的银行名称。",valueFrom:`直接显示返回的 wakeUpBankCode。
页面不再算。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。
原表样例：PHONEPE、PAYTM。`,interaction:`无点击，不能复制。
悬停只展开全文。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"completeDuration",name:"完单时长",meaning:"完单用掉的秒数，页面换算成时、分、秒。计算公式=订单结束时间-订单撮合时间。",valueFrom:`直接用返回的秒数。
换算规则和收银台停留时长相同。`,display:`小时、分钟为 0 时不显示该单位，秒始终显示。
0 和空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:"时间换算规则与本页「收银台停留时长」相同。"},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"riskTag",name:"风控标识",meaning:"本单上的风控标识。由特定风控逻辑触发标识。",valueFrom:`直接用返回的 riskTag 对页面写死的标识。
页面不再算。`,display:`值为 1,2 时并排两个红标签：操作超时、IP黑名单。
值为 1、2、3 时一个红标签。
值为 0 时显示「-」。
空值也会出一个红标签，标签里没有文案。
表头不可排序。
原表样例：操作超时。`,interaction:`无点击。
搜索提示「请选择风控标识」，选项是操作超时、IP黑名单、余额过低。
没有「1,2」这种组合选项。`,enumText:`1 操作超时
2 IP黑名单
3 余额过低
0 显示为 -
1,2 同时显示操作超时、IP黑名单`,note:`空值不会显示成「-」。
历史上的一个需求，目前使用度低，风控场景不足。
由特定风控逻辑触发标识，具体看业务文档。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"replenishmentFlag",name:"补单标识",meaning:"本单补单进行到哪一种。",valueFrom:`直接用返回的 replenishmentFlag 对页面写死的文案。
数值 0 不取文案。`,display:`数值 0 和空值显示「-」。
1 到 5 显示对应中文。
表头不可排序。
原表样例：「-」。`,interaction:`无点击。
搜索「请选择补单标识」。
搜索里 0 的文案是「未补单」，列表里数值 0 显示「-」。`,enumText:`0 未补单
1 补提UTR(无流水)
2 补提UTR(有流水)
3 已补单
4 申诉已补单
5 延时补单`,note:"列表把数值 0 显示成「-」，搜索下拉里 0 仍是「未补单」。"},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"replenishmentCompletionTime",name:"补单完成时间",meaning:"本单补单完成的时间。",valueFrom:`直接显示返回的 replenishmentCompletionTime。
页面不再换算。`,display:`有值按原文显示。
空值显示「-」。
表头不可排序。`,interaction:`无点击。
搜索是「补单完成时间」的起止时间。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"upiVerificationStatus",name:"UPI地址是否一致",meaning:"本单 UPI 地址是否一致。在执行各种自动完单逻辑时，通过流水和订单的UPI ID收款地址进行比较，如果满足完单逻辑仅UPI ID地址不符，会打上此标签。",valueFrom:`直接用返回的 upiVerificationStatus。
页面把 0 显示成是，1 显示成否。`,display:`数字 0 显示「是」。
数字 1 显示「否」。
其他值显示「-」。
返回值若是字符串 "0" 或 "1"，会在「是」或「否」后面再出现一个「-」。
表头不可排序。`,interaction:`无点击。
搜索框文案同列名，选项是、否，对应 0、1。`,enumText:`0 是
1 否`,note:"0 表示一致，1 表示不一致。"},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"utrOccupiedFlag",name:"是否UTR提交占用",meaning:"会员付款后在收银台提交UTR时，如果系统校验到该UTR存在与其他的进行中订单，会标签UTR提交占用。",valueFrom:"返回的 utrOccupiedFlag。",display:`1 为绿色「是」。
0 为红色「否」。
其他和空值显示「-」。`,interaction:"无点击。",enumText:`1 是
0 否
其他 -`,note:`页面上和同列其他项放在一起。
列表列名是「UTR提交占用」。
这一行的标签是「是/否」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"occupiedUtr",name:"占用UTR",meaning:"占用时带出的 UTR。",valueFrom:`返回的 occupiedUtr。
有值才出现这一行。`,display:`行标签是「UTR：」。
过长省略，悬停看全文。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「UTR提交占用」。
这一行的标签是「UTR」。`},{position:"列表",alsoOn:"",group:"金额、收款与凭证",code:"occupiedOrderNo",name:"占用订单号",meaning:"占用时带出的订单号。",valueFrom:`返回的 occupiedOrderNo。
有值才出现这一行。`,display:`行标签是「订单号：」。
过长省略，悬停看全文。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「UTR提交占用」。
这一行的标签是「订单号」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"freezeFlag",name:"是否冻结",meaning:"这一笔当前是不是冻结中。系统有很多自动冻结逻辑，触发这些逻辑会打上此标签。",valueFrom:`返回的 freezeFlag。
等于 1 显示「是」，其余显示「否」。`,display:`行标签是「是否冻结：」。
0、2、3 和空值都显示「否」。`,interaction:"无点击。",enumText:`1 是
其余 否`,note:`搜索里仍是未冻结、已冻结、用户解冻、系统解冻。
格子里只显示是、否。
页面上和同列其他项放在一起。
列表列名是「冻结/解冻情况」。
这一行的标签是「是否冻结」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"freezeReason",name:"冻结原因",meaning:"每一个冻结逻辑会对应一个冻结原因，具体看业务文档。",valueFrom:"返回的 freezeReason。",display:`行标签是「冻结原因：」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`1 自动失败冻结
3 失败申诉pending流水冻结
4 常规金额完单冻结
5 UTR占用冻结
6 收款地址不符
7 moneyView流水无法解密`,note:`页面上和同列其他项放在一起。
列表列名是「冻结/解冻情况」。
这一行的标签是「冻结原因」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"freezeMode",name:"冻结方式",meaning:"这一笔的冻结方式。合计有2种冻结方式。",valueFrom:"返回的 freezeMode。",display:`行标签是「冻结方式：」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`1 账户余额
2 放款订单`,note:`页面上和同列其他项放在一起。
列表列名是「冻结/解冻情况」。
这一行的标签是「冻结方式」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"freezeRemark",name:"冻结备注",meaning:"每一个冻结逻辑会对应一个冻结备注（固定写死的），具体看业务文档。",valueFrom:"返回的 freezeRemark。",display:`行标签是「冻结备注：」。
空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「冻结/解冻情况」。
这一行的标签是「冻结备注」。`},{position:"列表",alsoOn:"",group:"状态、KYC 与风控",code:"unfreezeMode",name:"解冻方式",meaning:"这一笔的解冻方式。",valueFrom:"返回的 unfreezeMode。",display:`行标签是「解冻方式：」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`1 人工
2 系统`,note:`页面上和同列其他项放在一起。
列表列名是「冻结/解冻情况」。
这一行的标签是「解冻方式」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"createTime",name:"撮合时间",meaning:"这一笔撮合的创建时间。买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。",valueFrom:"返回的 createTime。",display:`行标签是「撮合：」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「时间」。
这一行的标签是「撮合」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"paymentTime",name:"支付时间",meaning:"这一笔撮合的支付时间。会员提交收银台成功的时间。",valueFrom:"返回的 paymentTime。",display:`行标签是「支付：」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「时间」。
这一行的标签是「支付」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"completionTime",name:"结束时间",meaning:"这一笔撮合的结束时间。会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。",valueFrom:"返回的 completionTime。",display:`行标签是「结束：」。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「时间」。
这一行的标签是「结束」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"updateBy",name:"操作人",meaning:"这一笔最近的后台处理人。",valueFrom:"返回的 updateBy。",display:`行标签是「操作人：」。
空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:`口径记在本页。
页面上和同列其他项放在一起。
列表列名是「操作人」。
这一行的标签是「操作人」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"backendOperationType",name:"操作内容",meaning:"这个处理人当时做的操作。",valueFrom:"返回的 backendOperationType。",display:`行标签是「操作内容：」。
对不上或空值显示「-」。`,interaction:"无点击。",enumText:`0 其它
1 已支付
2 未支付
3 补单
4 失败订单申诉成功
5 失败订单申诉失败
6 确认放款
7 申诉成功
8 申诉失败`,note:`页面上和同列其他项放在一起。
列表列名是「操作人」。
这一行的标签是「操作内容」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"remark",name:"备注",meaning:"这一笔处理记录上的备注。",valueFrom:"返回的 remark。",display:`行标签是「备注：」。
空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:`页面上和同列其他项放在一起。
列表列名是「操作人」。
这一行的标签是「备注」。`},{position:"列表",alsoOn:"",group:"时效与处理记录",code:"operate",name:"操作",meaning:`这一行上能做的查看和处理。
按钮按权限、状态、冻结情况出现。`,valueFrom:`不取单独的返回字段。
用本行的状态、来源、买入类型、冻结、补单标识、申诉链接等决定哪些按钮出现。`,display:`列固定在右侧。
表头不可排序。
查看或人工审核每行都有，绿色。
返回的 showMessage 为真时文案是「人工审核」，否则是「查看」。
补单红色。
解冻红色，冻结标记为 1 时出现。
错误凭证、正确金额：状态值为 1、2、11 时出现，颜色分别是蓝、橙。
申诉详情蓝色：状态为申诉中，或申诉状态为申诉中、申诉成功。
已支付橙色，未支付红色，成功橙色，失败红色，确认放款红色，申诉和申诉链接蓝色。
收款地址不符并且仍在冻结中时，只留查看、解冻、已支付，申诉详情和申诉链接仍按各自条件出现。
补单、错误凭证、正确金额、未支付、成功、失败、确认放款、申诉这几项不出现。`,interaction:`1 查看、人工审核都打开全屏「订单详情」。
2 补单打开「补单」。打开时上分金额带出订单金额，UTR 带出本单 UTR。上分金额必填，说明是「上分金额不能大于订单金额」，红字「(PS:实际金额+随机优惠)」。金额最小 100，最大为订单金额。空提交提示「请输入上分金额」。UTR 必填，最多 12 位。
说明是「提交后系统会自动给对应的卖家下分以及商户上分，请谨慎操作！」。空提示「请输入UTR」，不是 12 位数字提示「请输入正确的UTR」。是否延迟补单上分默认否。选是后再选：延迟到当日24:00点上分、延迟6小时、延迟12小时、延迟24小时。没选提示「请选择延迟时间」。是否暂时禁用买入功能默认否。选是后再选：当天24:00后解禁、6小时后解禁、12小时后解禁、24小时后解禁。没选提示「请选择禁用时间」。按钮是取消、提交。成功提示「成功」。再确认时标题是「该笔流水无收款UPI ID，是否继续补单？」或「系统无该UTR对应流水，是否继续补单？」，按钮取消、确定。若提示「补单成功，但解冻卖家账号余额失败，因为账号余额不足！」，按钮是「我知道了」。
3 解冻打开「解冻」，备注提示「请输入备注内容」，最多 200 字，按钮「确定」，成功提示「成功」。
4 错误凭证打开「错误凭证」。
5 申诉详情全屏打开，弹框没有标题。
6 已支付打开「已支付」。来源是内部订单或空时要填实际转账金额，提示「请输入实际金额」。大于订单金额时红字「实际转账金额不能大于订单金额」。内部订单金额不是整百时提示「请输入整百金额」。UTR标题是「变更订单UTR」，空提示「请输入变更订单UTR」，不是 12 位数字提示「请输入正确的UTR」。凭证标题是「变更订单支付凭证」。备注提示「请输入备注内容」。提示三条：「实际转账金额的填写会影响会员账号最后的账变金额；」「操作“已支付”后，订单状态将变成【已完成】；」「kyc交易流水的匹配状态将变成【已匹配】。」按钮确认、取消。来源不是内部订单时不填实际转账金额。成功提示「成功」。
7 未支付打开「未支付」，备注可填。说明三行：「买入订单状态将会变成【买入失败】」「卖出订单状态将会变成【卖出失效】」「请确认是否确认未支付」。按钮确认、取消，成功提示「成功」。正确金额打开「修改订单实际转账金额」。实际金额空时提示「请输入实际金额」，备注空时提示「请输入备注」。两项都填才能点确认，成功提示「成功」。成功打开「成功」，UTR 标题「变更订单UTR」。提示两条：「操作“成功”后，订单状态不会变化，会对卖家账户进行欠费下分以及回调商户端给充值用户补单上分；」「KYC交易流水的匹配状态将变成“已匹配”。」UTR 空不能确认，不是 12 位数字提示「请输入正确的UTR」，成功提示「成功」。
8 失败打开「失败」。说明是「操作失败会使该订单的申诉状态变为申诉失败，订单不会做任何处理，用户也无法重新再发起申诉」和「请确实是否要操作失败」。按钮确认、取消，成功提示「成功」。
9 确认放款打开「确认放款」。两行原文是「本订单金额」加订单金额和「 INR，」再加「实际金额」加实际金额和「 INR」，以及「确认要给用户ID：」加买入会员ID，再加「放款金额」加实际金额和「 INR吗？」。按钮确认、取消，成功提示「成功」。
10 申诉标题是「确定要发起买入申诉吗？」，按钮取消、发起申诉，成功提示「成功」。
11 申诉链接标题是「申诉KYC链接」，链上可复制，按钮「复制链接」，成功提示 copy success。`,enumText:"",note:`1 补单出现条件：不是收款地址不符冻结。主条件是状态为已取消、9、10、买入失败/订单失效、支付超时，或待支付且来源是内部订单、快捷提现-KYC。同时补单标识为 0 或 1，不是通道订单，也不是自动买入。状态为买入失败、申诉状态为申诉中、并且已是超时自动失败时，这条主条件不出补单。另一条单独出现：自动买入、状态为买入失败/订单失效、补单标识为 0。
2 已支付另外在这些情况出现：状态为支付确认中、确认超时、申诉中。或买入类型是 AR_UPI订单、AR_UPI外部订单，状态待支付，且不是通道订单。或自动买入且状态为待支付。收款地址不符冻结中也会出现已支付。
3 未支付另外在这些情况出现：来源是快捷提现-UPI 或快捷提现-银行卡，且状态是待支付或支付确认中。或状态是 1、2、确认超时、申诉中、11。或状态为支付确认中且是通道订单。或买入类型是 AR_UPI订单，状态待支付，且不是通道订单。
4 成功、失败：状态为买入失败/订单失效，申诉状态为申诉中，补单标识为 0 或 1。
5 确认放款：状态为已完成，并且待确认放款。
6 申诉：买入类型是 AR_UPI外部订单，还没有申诉链接。状态是确认超时，或状态是买入失败/订单失效且本单允许买入申诉。
7 申诉链接：买入类型是 AR_UPI外部订单，已经有申诉链接，且本单允许买入申诉。
8 页面按写死的状态值比较，有的地方用字符串，有的地方用数字，对不上的按钮不会出现。`}]},{title:"欠费订单",file:"【已核对】欠费订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,`原表已另存为「欠费订单-字段核定-原表.xlsx」。
页面位置都是「列表」，业务分组取自原表。
原表其余内容只作参考。
菜单标题是「欠费订单」。
行按原表排列。
页面从左到右把 UTR 放在实欠金额后面。`,`会员ID、会员账号沿用会员列表同一口径。
订单来源、状态与撮合同一显示。
实欠金额是这一条欠费订单上的金额。
会员列表「欠费金额」记在会员账户上。`,`筛选展示列不能取消的有：订单号、会员账号、会员ID、订单IP、订单金额、实欠金额。
默认每页 20 条。
打开页面时操作时间默认印度时区当天。
表底「本页合计」「总计」只加在实欠金额上，不单列。`,"页顶说明：「买家真实付款但未填UTR致支付超时完结，客服人员可通过后台补单功能手填UTR，卖家ARB已退回账户余额且不够扣取欠费的订单记录在此。」","另一段说明：「展示实时“待扣取总欠费”和“欠费中用户数”，可导出该批数据详情，导出字段包含“用户ID，累计欠费订单数，累计欠费金额，已自动扣取金额和待扣取金额”」",`空值被显示成另一种文案的有：订单来源空值和 0 显示「内部订单」；KYC订单空值显示「否」；状态 1、2、11 显示「-」；订单金额、实欠金额空值显示 0.00。
页面上没有状态筛选，也没有订单来源筛选。`,`这一轮再对过已核对的撮合、买入、卖出。
订单号改成这三句订单号释义。
KYC订单改成撮合「是否KYC卖出」。
实欠金额、操作人、操作时间没有对上这三页里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"订单与双方身份",code:"chOrderNo",name:"撮合订单号",meaning:"撮合订单号下关联买入和卖出订单号。代表一笔对应双方的交易。",valueFrom:"返回的 chOrderNo。",display:`某一行没有值时显示「-」。
筛选展示列时不能取消。`,interaction:`有值的一行可以复制，成功提示 copy success。
无点击。`,enumText:"",note:"与撮合「撮合订单号」「买入订单号」「卖出订单号」同一口径。"},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"buyOrderNo",name:"买入订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"返回的buyOrderNo。",display:`某一行没有值时显示「-」。
筛选展示列时不能取消。`,interaction:`有值的一行可以复制，成功提示 copy success。
无点击。`,enumText:"",note:"与撮合「撮合订单号」「买入订单号」「卖出订单号」同一口径。"},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"sellOrderNo",name:"卖出订单号",meaning:"买卖双方撮合成功后，系统会生成一个卖出订单号。也称卖出子订单号。",valueFrom:"返回的sellOrderNo。",display:`某一行没有值时显示「-」。
筛选展示列时不能取消。`,interaction:`有值的一行可以复制，成功提示 copy success。
无点击。`,enumText:"",note:"与撮合「撮合订单号」「买入订单号」「卖出订单号」同一口径。"},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"memberAccount；同格还有 buyerAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。
（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"买方用 buyerAccount，卖方用 memberAccount。",display:`两行「买方」「卖方」。
没有值时显示「-」。
过长省略，悬停看全文。
筛选展示列时不能取消。`,interaction:`有值可复制，成功提示 copy success。
无点击。
搜索：请输入买方会员账号、请输入卖方会员账号。`,enumText:"",note:"与会员列表「会员账号」同一口径。"},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"memberId；同格还有 buyerId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"买方用 buyerId，卖方用 memberId。",display:`两行「买方」「卖方」。
没有值时显示「-」。
筛选展示列时不能取消。`,interaction:`点击买方或卖方会员ID，打开对应会员详情。
有值可复制，成功提示 copy success。
搜索：请输入买方会员ID、请输入卖方会员ID。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"buyOrderIp；同格还有 sellOrderIp",name:"订单IP",meaning:"买方订单和卖方订单上的 IP。",valueFrom:"返回的 buyOrderIp、sellOrderIp。",display:`两行「买方」「卖方」。
没有值时显示「-」。
筛选展示列时不能取消。`,interaction:`有值可复制，成功提示 copy success。
无点击。
搜索：请输入买方订单IP、请输入卖方订单IP。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单与双方身份",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:"返回的 utr。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。
搜索提示是「请输入UTR」。`,enumText:"",note:"与撮合「UTR」同一口径。"},{position:"列表",alsoOn:"",group:"欠费与处理",code:"orderAmount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`返回的 orderAmount。
页面做成千分位、固定两位小数，不带货币符号。`,display:`空值或非数字显示 0.00。
筛选展示列时不能取消。`,interaction:"无点击。",enumText:"",note:"与撮合「订单金额」同一口径。"},{position:"列表",alsoOn:"",group:"欠费与处理",code:"amount",name:"实欠金额",meaning:"订单触发欠费下分逻辑后，实时扣除会员账号余额仍不足后的剩余欠费金额。",valueFrom:`返回的 amount。
页面做成千分位、固定两位小数，不带货币符号。
页面不再计算。`,display:`空值或非数字显示 0.00。
筛选展示列时不能取消。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:`会员列表「欠费金额」记在会员账户上。
本列是这一条欠费订单上的金额。`},{position:"列表",alsoOn:"",group:"欠费与处理",code:"matchingOrderStatus",name:"状态",meaning:"这笔撮合订单当前的状态。",valueFrom:"返回的 matchingOrderStatus。",display:`3、4、5、6、7、8、12、13、14、15、16、17 出标签。
7、15 是绿色，其余是红色。
1、2、11 以及其他值显示「-」。
14、17 会出标签，标签里没有文案。`,interaction:`无点击。
页面上没有状态筛选。`,enumText:`3 待支付
4 支付确认中
5 确认超时
6 申诉中
7 已完成
8 已取消
12 买入失败/订单失效
13 支付超时
15 手动完成
16 人工审核`,note:`与撮合「状态」同一显示。
与撮合「状态」同一口径。`},{position:"列表",alsoOn:"",group:"欠费与处理",code:"isKycSell",name:"KYC订单",meaning:"卖出时是否属于连接OTP协议进行卖出。卖单来源=内部卖出。",valueFrom:`返回的 isKycSell。
等于 1 显示「是」，其余显示「否」。`,display:"空值显示「否」。",interaction:"无点击。",enumText:`1 是
其余 否`,note:`页面上只显示是或否。
列名是「KYC订单」。
与撮合「是否KYC卖出」同一口径。`},{position:"列表",alsoOn:"",group:"欠费与处理",code:"sourceType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:"返回的 sourceType。",display:"空值和 0 都显示「内部订单」。",interaction:`无点击。
页面上没有订单来源筛选。`,enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:"与撮合「订单来源」同一口径。"},{position:"列表",alsoOn:"",group:"欠费与处理",code:"operationBy",name:"操作人",meaning:"这一条欠费记录上的操作人。",valueFrom:"返回的 operationBy。",display:"空值显示「-」。",interaction:`无点击。
搜索提示是「请输入操作人」。`,enumText:"",note:"口径记在本页。"},{position:"列表",alsoOn:"",group:"欠费与处理",code:"operationTime",name:"操作时间",meaning:"这一条欠费记录上的操作时间。",valueFrom:"返回的 operationTime。",display:"空值显示「-」。",interaction:`无点击。
打开页面时，操作时间默认印度时区当天。`,enumText:"",note:""}]},{title:"母订单列表",file:"【已核对】母订单列表-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,`原表已另存为「母订单列表-字段核定-原表.xlsx」。
页面位置都是「列表」，业务分组取自原表。
原表其余内容只作参考。
菜单标题是「母订单列表」。
行按原表业务分组排列。
页面从左到右把创建时间、订单号、卖家ID、母单状态、订单金额放在最左。`,`序号沿用封控用户列表「序号」。
卖家ID沿用会员列表「会员ID」。
自动卖出、订单来源、通道信息、通道订单号与撮合同一口径。
卖出订单类型与卖出订单同一口径。
收款信息里的 UPI ID 与会员收款列表同一口径。`,`筛选展示列不能取消、并且固定在左侧的有：序号、创建时间、订单号、卖家ID、母单状态、订单金额。
操作固定在右侧。
默认每页 20 条。
打开页面时创建时间默认印度时区当天。`,`页顶还有「撮合时限」「系统自动完结时限」，单位是分钟。
表底「本页合计」「总计」加在订单金额、剩余金额上，不单列。`,`表头可单选筛选的有：母单状态、自动卖出、拆分方案、卖出订单类型、最新超时原因、完结触发。
表头可排序的有：已成功子单数、已成功金额、已回退金额、剩余金额、累计撮合次数、超时次数。`,`空值被显示成另一种文案的有：自动卖出、交易所订单、奖励卡订单的空值显示「否」；订单来源的空值和 0 显示「内部订单」；交易中金额/单数、次数/金额的空值显示 0。
收款信息在来源 0、4 时整格空白。`,"列名和搜索提示不一致的有：订单号的搜索提示是「母订单号」；自动卖出的搜索提示是「是否自动订单」；通道信息的搜索提示是「是否通道订单」。"],fields:[{position:"列表",alsoOn:"",group:"订单标识",code:"matchOrder",name:"订单号",meaning:`会员卖出或者商户端快捷提现时，系统会生成一个匹配订单号，也称卖出母订单号。
母订单号可以关联多个卖出子订单号，两者的订单状态相互影响。`,valueFrom:"返回的 matchOrder。",display:`空值显示「-」。
筛选展示列时不能取消。
固定在左侧。`,interaction:`点击打开卖出订单，并带上这个母订单号。
有值可复制，成功提示 copy success。
搜索提示是「母订单号」。`,enumText:"",note:`列名是「订单号」，搜索提示写的是「母订单号」。
与撮合「匹配订单号」同一口径。`},{position:"列表",alsoOn:"",group:"订单标识",code:"memberId",name:"卖家ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"返回的 memberId。",display:`空值显示「-」。
筛选展示列时不能取消。
固定在左侧。`,interaction:`点击打开会员详情。
有值可复制，成功提示 copy success。
搜索提示是「卖家ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
列名是「卖家ID」。
与撮合「卖出会员ID」同一口径。`},{position:"列表",alsoOn:"",group:"订单标识",code:"associationOrderNo",name:"拆解关联订单号",meaning:"当会员发起卖出的金额包含ARB和CPB两种资金属性且满足拆分条件时，系统会自动将卖出拆分成2个母订单进行卖出。",valueFrom:"返回的 associationOrderNo。",display:"空值显示「-」。",interaction:`有值可复制，成功提示 copy success。
无点击。
搜索提示是「拆解关联订单号」。`,enumText:"",note:"根据资金属性拆解卖出订单的逻辑，具体看业务文档。"},{position:"列表",alsoOn:"",group:"订单标识",code:"merchantPaymentOrderNo",name:"代付订单号",meaning:`商户系统向钱包发起代付请求时，钱包系统会生成一个代付订单号。
代付订单号对应商户会员的提现行为。
对应钱包内部的卖出行为。`,valueFrom:"返回的 merchantPaymentOrderNo。",display:"空值显示「-」。",interaction:`有值可复制，成功提示 copy success。
无点击。
搜索提示是「代付订单号」。`,enumText:"",note:"与撮合「代付订单号」同一口径。"},{position:"列表",alsoOn:"",group:"来源与收款",code:"autoSellFlag",name:"自动卖出",meaning:"app银行收款方式支持开启系统自动卖出ARB功能，该标识用于标记此订单是否是该业务功能场景下产生的卖出订单，",valueFrom:`返回的 autoSellFlag。
页面按写死的三种文案显示。`,display:`1、2 是绿色标签。
0、空值和对不上的值都是灰色「否」。
表头可单选筛选。`,interaction:`无点击。
搜索提示是「是否自动订单」。`,enumText:`0 否
1 是/用户开启
2 是/系统开启`,note:`与撮合「自动卖出」同一口径。
列名是「自动卖出」，搜索提示写的是「是否自动订单」。
空值被显示成「否」。`},{position:"列表",alsoOn:"",group:"来源与收款",code:"sourceOrderType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`返回的 sourceOrderType。
页面按写死的来源显示。`,display:`有值时显示对应中文。
空值和 0 都显示「内部订单」。`,interaction:`无点击。
搜索提示是「订单来源」。`,enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:`与撮合「订单来源」同一口径。
空值被显示成「内部订单」。`},{position:"列表",alsoOn:"",group:"来源与收款",code:"isQuadOrder；同格还有 quadOrderChannel",name:"通道信息",meaning:`系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。
通道订单带出的通道名称。`,valueFrom:`上行用 isQuadOrder。
下行用 quadOrderChannel。
页面不再计算。`,display:`左对齐。
上行「订单？:」，1 是绿色「是」，其余是「否」。
有通道名称时写「名称:」加名称，过长省略，悬停看全文。
没有通道名称时，下行只有「-」。`,interaction:`无点击。
搜索提示是「是否通道订单」。`,enumText:`1 是
其余 否`,note:`与撮合「通道信息」同一口径。
列内小标题是「订单？」，搜索文案是「是否通道订单」。
与撮合「是否通道订单」同一口径。`},{position:"列表",alsoOn:"",group:"来源与收款",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:"返回的 quadOrder。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击。
搜索提示是「请输入通道订单号」。`,enumText:"",note:"与撮合「通道订单号」同一口径。"},{position:"列表",alsoOn:"",group:"来源与收款",code:"handleByExchangeOrder",name:"交易所订单",meaning:"这张母单是不是交易所订单。",valueFrom:`返回的 handleByExchangeOrder。
等于 1 显示「是」，其余显示「否」。`,display:`1 是绿底。
其余和空值是灰底「否」。`,interaction:`无点击。
搜索提示是「交易所订单」。`,enumText:`1 是
其余 否`,note:"空值被显示成「否」。"},{position:"列表",alsoOn:"",group:"来源与收款",code:"rewardCardSellFlag；同格还有 rewardCardId",name:"奖励卡订单",meaning:`本单是不是奖励卡订单。
奖励卡订单带出的奖励卡编号。`,valueFrom:`返回的 rewardCardSellFlag。
等于 1 时再带出 rewardCardId。`,display:`1 显示「是」，并带出奖励卡编号。
其余和空值显示「否」。`,interaction:`点击奖励卡编号，打开奖励卡领取记录。
有编号可复制，成功提示 copy success。
搜索有「是否奖励卡订单」和「奖励卡ID」。`,enumText:`1 是
其余 否`,note:`空值被显示成「否」。
与撮合「是否奖励卡订单」同一口径。`},{position:"列表",alsoOn:"",group:"来源与收款",code:"sellOrderType",name:"卖出订单类型",meaning:"这笔卖出订单的资金属性类型。",valueFrom:"返回的 sellOrderType。",display:`空值和对不上的值显示「-」。
表头可单选筛选。`,interaction:`无点击。
搜索提示是「卖出订单类型」。`,enumText:`1 ARB订单
2 CPB订单`,note:`与卖出订单「卖出订单类型」同一口径。
与撮合「卖出订单类型」同一口径。`},{position:"列表",alsoOn:"",group:"来源与收款",code:"upiId；同格还有 bankName、bankOwner、ifsc、bankCardNumber",name:"收款信息",meaning:`该收款方式的 UPI ID收款地址。
银行卡这一路的银行名称。
银行卡这一路的持卡人姓名。
银行卡这一路的卡号。
银行卡这一路的 IFSC。`,valueFrom:`来源 1、3 显示 upiId。
来源 2、5 显示 bankName、bankOwner、ifsc、bankCardNumber。
页面不再计算。`,display:`来源 1、3 一行「UPI ID:」。
来源 2、5 四行「银行名称:」「持卡人:」「IFSC:」「卡号:」。
每一项空值显示「-」。
来源 0、4 这一格是空白。`,interaction:`有值的一项可以复制，成功提示 copy success。
无点击。
搜索框提示是「请输入UPI ID」。`,enumText:"",note:`UPI ID 与会员收款列表「UPI ID」同一口径。
来源 1 是快捷提现-UPI，来源 3 是快捷提现-KYC。
来源 2 是快捷提现-银行卡，来源 5 是交易所-银行卡。
与撮合「UPI ID」同一口径。`},{position:"列表",alsoOn:"",group:"状态与超时",code:"orderStatus",name:"母单状态",meaning:"这张卖出母单当前的状态。",valueFrom:`返回的 orderStatus。
页面按写死的文案显示。`,display:`空值没有「-」，格子里没有对应文案。
筛选展示列时不能取消。
固定在左侧。
表头可单选筛选。`,interaction:`无点击。
搜索提示是「母单状态」。`,enumText:`1 撮合中
2 撮合超时
7 成功
8 失败
20 超时待完结
21 部分成功`,note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"createTime",name:"创建时间",meaning:"这张母单的创建时间。",valueFrom:"返回的 createTime。",display:`空值显示「-」。
筛选展示列时不能取消。
固定在左侧。`,interaction:`无点击。
打开页面时，创建时间默认印度时区当天。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"completeDuration",name:"交易时长",meaning:`完单用掉的秒数，页面换算成时、分、秒。
计算公式=订单结束时间-订单撮合时间。`,valueFrom:`有 completeDuration 时按这个秒数换算。
没有时长、并且状态是 7、8、21 时显示「-」。
其他没有时长的单，用已过秒数，并且每秒继续加。`,display:`有小时才写小时，有分钟才写分钟，秒始终写出。
0 秒显示「0秒」。`,interaction:"无点击。",enumText:"",note:`7 是成功，8 是失败，21 是部分成功。
与撮合「完单时长」同一口径。`},{position:"列表",alsoOn:"",group:"状态与超时",code:"completeTime",name:"完结时间",meaning:"这张母单的完结时间。触发完结的原因有4种，具体可完结触发原因字段。",valueFrom:"返回的 completeTime。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"matchTimeoutReason",name:"最新超时原因",meaning:"这张母单最近一次撮合超时的原因。撮合超时会将母订单移出订单池/撮合池。",valueFrom:`返回的 matchTimeoutReason。
对得上才显示文案。`,display:`对不上或空值显示「-」。
表头可单选筛选。`,interaction:`点击原因，打开撮合超时日志。
弹框没有标题，底部按钮是「关闭」。
里面有超时次数、撮合超时原因、触发时间。
搜索提示是「最新超时原因」。`,enumText:`1 KYC断连
2 收款账户异常
3 达到超时时限
4 收款地址-自动校正
5 收款地址-人工操作
6 买方发起买入失败申诉单
7 后台人工手动触-发失败订单`,note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"matchTimeoutCount",name:"超时次数",meaning:"这张母单的超时次数。",valueFrom:`返回的 matchTimeoutCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"matchTimeoutTime",name:"最新超时时间",meaning:"这张母单最近一次超时的时间。",valueFrom:"返回的 matchTimeoutTime。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态与超时",code:"orderFinishType",name:"完结触发",meaning:"让这张母单完结的操作或系统事件。",valueFrom:"返回的 orderFinishType。",display:`空值和对不上的值显示「-」。
表头可单选筛选。`,interaction:`无点击。
搜索提示是「完结触发」。`,enumText:`1 卖方主动取消
2 系统自动完结
3 人工失败放款单
4 系统自动退回`,note:`1 卖方主动取消：会员在客户端操作取消卖出。
2 系统自动完结：系统根据多个业务逻辑触发母单流转为失败，成功，部分成功等完结状态。
3 人工失败放款单：后台操作失败母订单。
4 系统自动退回：母单达到后台配置的完结时间后自动失败退回商户。（待确认）`},{position:"列表",alsoOn:"",group:"金额与拆分",code:"amount",name:"订单金额",meaning:"这张母单的订单金额。",valueFrom:`返回的 amount。
格子不再换算。`,display:`按返回值原样显示。
空值是空白。
筛选展示列时不能取消。
固定在左侧。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"inProgressAmount；同格还有 inProgressOrderCount",name:"交易中金额/单数",meaning:"仍在交易中的金额和子单数量。（母单状态含撮合中，撮合超时，超时待完结状态）",valueFrom:`返回的 inProgressAmount、inProgressOrderCount。
空值改成 0。`,display:`同一格用「 / 」分开，左边金额，右边单数。
空值显示 0 / 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"successSubOrderCount",name:"已成功子单数",meaning:"这张母单下已经成功的子单数量。",valueFrom:`返回的 successSubOrderCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"successSubOrderAmount",name:"已成功金额",meaning:"这张母单下已经成功卖出的金额。",valueFrom:`返回的 successSubOrderAmount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"returnedSubOrderAmount",name:"已回退金额",meaning:"这张母单上失败或者部分成功后，回退的剩余金额。",valueFrom:`返回的 returnedSubOrderAmount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。`,interaction:"无点击。",enumText:"",note:`原表记录的产品说明：母单 500，成功卖出 300，余款 200 计入已退回金额。
本列直接显示返回值。`},{position:"列表",alsoOn:"",group:"金额与拆分",code:"remainingAmount",name:"剩余金额",meaning:"这张进行中的母单上未被撮合到的金额。",valueFrom:`返回的 remainingAmount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"canceledSubOrderAmount；同格还有 canceledSubOrderCount、payTimeoutSubOrderCount、payTimeoutSubOrderAmount、failedSubOrderCount、failedSubOrderAmount",name:"次数/金额",meaning:"按取消、超时、失败分开看次数和金额。",valueFrom:`三行分别用对应的次数和金额。
空值改成 0。
页面不再把三项加总。`,display:`三行标签是「取消」「超时」「失败」。
每一行是次数 / 金额。
空值显示 0 / 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"orderMatchCount",name:"累计撮合次数",meaning:"这张母单累计发生撮合的次数。",valueFrom:`返回的 orderMatchCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。
表头可排序。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"金额与拆分",code:"sellStrategy",name:"拆分方案",meaning:"这张母单使用的拆分方案。",valueFrom:"返回的 sellStrategy。",display:`空值和对不上的值显示「-」。
表头可单选筛选。`,interaction:`无点击。
搜索提示是「拆分方案」。`,enumText:`0 快速到账
1 智能拆单`,note:"2个方案的具体内容看业务文档。"},{position:"列表",alsoOn:"",group:"操作列",code:"operate",name:"操作",meaning:"对这张母单做失败处理。",valueFrom:"按订单来源、母单状态和交易中单数决定出不出按钮。",display:`来源是 1 到 5，母单状态是撮合中，并且交易中单数小于 1，出现「失败」。
来源为空，并且母单状态是撮合中，也出现「失败」。
其他情况这一格是空的。
操作列固定在右侧。`,interaction:`点击「失败」，确认文案是「是否确认失败该订单？」。
按钮是「是」「否」。
成功后提示「成功」。`,enumText:"",note:""}]},{title:"申诉订单",file:"【已核对】申诉订单-字段核定.xlsx",notes:[`相同字段的字段理解已按已核对的撮合同步。
本页的列名、空值、搜索和按钮仍按本页保留。
备注里写了与撮合哪一项同一口径。`,`原表已另存为「申诉订单-字段核定-原表.xlsx」。
页面位置取自原表：申诉订单列表、申诉详情弹窗、申诉订单配置、分配申诉订单弹窗。
业务分组取自原表。
原表其余内容只作参考。
菜单标题是「申诉订单」。
页内两个页签是「申诉订单列表」「申诉订单配置」。`,`原表写的申诉详情弹窗，页面上是全屏，标题是「申诉详情」。
原表有「买入流水信息」。
当前详情里没有这个标题，流水区是卖出流水和申诉流水。
列表行按原表分组排列。
页面上把状态放在订单来源前面，通道信息放在自动申诉类型后面。`,`序号沿用封控用户列表「序号」。
会员ID、卖家ID沿用会员列表「会员ID」。
卖出KYC ID、详情 UPI ID 沿用会员收款列表。
订单来源、通道信息、通道订单号与撮合同一口径。
配置里的用户ID是后台用户，和会员ID分开记。
列表操作人、详情操作人分开记。`,`列表默认每页 20 条。
打开时申诉时间默认印度时区当天。
带申诉ID进入时不套这个默认时间。
配置默认每页 20 条。
列表筛选展示列不能取消的有：申诉ID、会员ID、申诉类型、订单金额、实际金额。
当前处理人、处理耗时固定在右侧。
表底「本页合计」「总计」加在订单金额、实际金额上，不单列。`,`空值被显示成另一种文案的有：订单来源的空值和 0 显示「内部订单」；KYC订单的空值显示「否」；通道信息的空值显示红底「否」；订单金额、实际金额的空值显示 0.00。
申诉状态 4 的文案是「申诉中」，底色是红的，搜索里没有 4。`,`列表「申诉类型」是买入申诉、卖出申诉。
详情「申诉类型」是未支付、金额错误这类具体争议。
列表金额做了千分位和两位小数。
详情的订单金额、实际到账金额按返回值显示。`,`这一轮再对过已核对的撮合、买入、卖出。
列表「申诉时间」和详情里的申诉时间，改成买入、卖出查看详情那句。
详情里的完结时间补上撮合「结束时间」。
列表「申诉类型」仍是买入申诉、卖出申诉。
列表完结时间是这条申诉的完结时间，没有改成订单结束时间。
商户名称两边订单都有，没有改成只写买入或只写卖出。
详情 TID 仍是撮合订单号，没有改成流水上的 TID。`],fields:[{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"id",name:"申诉ID",meaning:"会员发起申诉时，系统为每一笔申诉记录自动生成的唯一编码。",valueFrom:"返回的 id。",display:`按返回值原样显示。
筛选展示列时不能取消。`,interaction:`无点击。
搜索提示是「请输入申诉ID」。`,enumText:"",note:""},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"mid",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"返回的 mid。",display:`空值仍是一个空白按钮。
筛选展示列时不能取消。`,interaction:`点击打开会员详情。
有值可复制，成功提示 copy success。
搜索提示是「请输入会员ID」。`,enumText:"",note:`与会员列表「会员ID」同一口径。
与撮合「买入会员ID」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"appealType",name:"申诉类型",meaning:"这一条申诉是买入申诉还是卖出申诉。",valueFrom:"返回的 appealType。",display:`1 是绿底。
2 是蓝底。
空值是蓝底，里面没有文案。
筛选展示列时不能取消。`,interaction:`无点击。
搜索提示是「请选择申诉类型」。`,enumText:`1 卖出申诉
2 买入申诉`,note:"详情里的「申诉类型」是具体争议类型，和这一列不是同一项。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"merchantName",name:"商户名称",meaning:"这一条申诉关联发起订单（可能买单或者卖单）上的商户名称。",valueFrom:"返回的 merchantName。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:"挂在这一条申诉关联的订单上。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"withdrawOrderNo",name:"卖出订单号",meaning:`买卖双方撮合成功后，系统会生成一个卖出订单号。
也称卖出子订单号。`,valueFrom:"返回的 withdrawOrderNo。",display:"空值仍是一个空白按钮。",interaction:`点击打开撮合，并按卖出方向带上这个订单号。
有值可复制，成功提示 copy success。
搜索提示是「请输入卖出订单号」。`,enumText:"",note:"与撮合「卖出订单号」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"sellKycId",name:"卖出KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"返回的 sellKycId。",display:"空值显示「-」。",interaction:`无点击。
有值可复制，成功提示 copy success。
搜索提示是「请输入卖出KYC ID」。`,enumText:"",note:`与会员收款列表「KYC ID」同一口径。
列名是「卖出KYC ID」。
与撮合「KYC ID」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"rechargeOrderNo",name:"买入订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"返回的 rechargeOrderNo。",display:"空值仍是一个空白按钮。",interaction:`点击打开撮合，并按买入方向带上这个订单号。
有值可复制，成功提示 copy success。
搜索提示是「请输入买入订单号」。`,enumText:"",note:"与撮合「买入订单号」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"buyAutoAppealPhone",name:"买入方手机号",meaning:"这一条申诉上的买入方手机号。",valueFrom:"返回的 buyAutoAppealPhone。",display:"空值显示「-」。",interaction:`有值时可点击，打开 KYC 买入申诉记录，并带上这个手机号。
有值可复制，成功提示 copy success。
搜索提示是「请输入买入方手机号」。`,enumText:"",note:"口径单独记在本页。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"isKycSellOrder",name:"KYC订单",meaning:`卖出时是否属于连接OTP协议进行卖出。
卖单来源=内部卖出。`,valueFrom:`返回的 isKycSellOrder。
等于 1 显示「是」，其余显示「否」。`,display:`1 是绿底。
其余和空值是灰底「否」。`,interaction:`无点击。
搜索提示是「KYC订单」，选项是「是」「否」。`,enumText:`1 是
其余 否`,note:`空值被显示成「否」。
与撮合「是否KYC卖出」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"sellBankCode；同格还有 buyAutoAppealBankCode",name:"KYC银行",meaning:"UPI 这一路带出的 KYC 银行名称。",valueFrom:`上行用 buyAutoAppealBankCode。
下行用 sellBankCode。`,display:`两行标签是「买入」「卖出」。
某一行没有值时显示「-」。
过长省略，悬停看全文。`,interaction:`无点击。
搜索按卖出侧银行筛选，提示是「请选择KYC银行」。`,enumText:"",note:"与撮合「KYC银行」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"sourceType",name:"订单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:"返回的 sourceType。",display:`有值时显示对应中文。
空值和 0 都显示「内部订单」。
表头可单选筛选。`,interaction:"无点击。",enumText:`0 内部订单
1 快捷提现-UPI
2 快捷提现-银行卡
3 快捷提现-KYC
4 交易所-UPI
5 交易所-银行卡`,note:`与撮合「订单来源」同一口径。
空值被显示成「内部订单」。`},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"isQuadOrder；同格还有 quadOrderChannel",name:"通道信息",meaning:`系统对接三方代收付通道，如果商户会员的代收订单是流转到三方通道完成的，会打上此标识。
通道订单带出的通道名称。`,valueFrom:`上行用 isQuadOrder。
下行用 quadOrderChannel。`,display:`左对齐。
上行「订单？:」，1 是绿底「是」，其余是红底「否」。
有通道名称时写「名称:」加名称。
没有通道名称时，下行只有「-」。`,interaction:`无点击。
搜索提示是「是否通道订单」，选项是「是」「否」。`,enumText:`1 是
其余 否`,note:`与撮合「通道信息」同一口径。
本页「否」是红底。
与撮合「是否通道订单」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"申诉与交易关联",code:"quadOrder",name:"通道订单号",meaning:"通道侧的订单号。",valueFrom:"返回的 quadOrder。",display:`有值时过长省略，悬停看全文。
空值显示「-」。`,interaction:`无点击。
搜索提示是「请输入通道订单号」。`,enumText:"",note:"与撮合「通道订单号」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"appealStatus",name:"状态",meaning:"这一笔申诉当前的状态。",valueFrom:"返回的 appealStatus。",display:`1 是蓝底「申诉中」。
2 是绿底「申诉成功」。
3 是红底「申诉失败」。
4 的文案也是「申诉中」，底色是红的。
空值是红底，里面没有文案。
表头可单选筛选，筛选项只有申诉中、申诉成功、申诉失败。`,interaction:`无点击。
搜索提示是「请选择状态」。`,enumText:`1 申诉中
2 申诉成功
3 申诉失败
4 显示成「申诉中」`,note:`4 在格子里显示成「申诉中」，搜索里没有 4。
与撮合「申诉状态」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"updateBy",name:"操作人",meaning:"这一条申诉记录上的操作人。",valueFrom:"返回的 updateBy。",display:`空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:"口径记在本页。"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"displayAppealType",name:"申诉分类",meaning:"这一笔申诉的具体争议类型。会员在不同场景和业务发起申诉时标识。",valueFrom:"返回的 displayAppealType。",display:"空值和对不上的值显示「-」。",interaction:`无点击。
搜索提示是「请选择申诉分类」。`,enumText:`1 未支付
2 金额错误
3 确认超时
4 买入自动申诉
5 卖出自动申诉
6 买入失败申诉
7 KYC验证码发送失败
8 KYC验证码验证失败`,note:"与撮合「申诉类型」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"autoAppealType",name:"自动申诉类型",meaning:"卖出自动申诉下面的自动类型。",valueFrom:"只有申诉分类是卖出自动申诉时，才用 autoAppealType。",display:`分类不是卖出自动申诉时，整格显示「-」。
分类是卖出自动申诉、但类型为空时，也显示「-」。
有类型时按分类同一套文案显示，并用不同颜色标签。`,interaction:"无点击。",enumText:"与「申诉分类」同一套文案",note:"只在申诉分类为「卖出自动申诉」时出现文案。这个字段要检查是否有用？？"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"orderAmount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`返回的 orderAmount。
页面做成千分位、固定两位小数，不带货币符号。`,display:`空值或非数字显示 0.00。
筛选展示列时不能取消。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:"与撮合「订单金额」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"actualAmount",name:"实际金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:`返回的 actualAmount。
页面做成千分位、固定两位小数，不带货币符号。`,display:`空值或非数字显示 0.00。
筛选展示列时不能取消。
表底「本页合计」「总计」加在这一列。`,interaction:"无点击。",enumText:"",note:`详情里的「实际到账金额」是另一项，按返回值原样显示。
与撮合「实际金额」同一口径。`},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"createTime",name:"申诉时间",meaning:"会员在客户端发起申诉的时间",valueFrom:"返回的 createTime。",display:`按返回值原样显示。
空值是空白。`,interaction:`无点击。
打开页面时，申诉时间默认印度时区当天。
从其他页带申诉ID进来时，不套这个默认时间。`,enumText:"",note:"与买入订单、卖出订单查看详情「申诉时间」同一口径。"},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"finishTime",name:"完结时间",meaning:"这一条申诉的完结时间。由系统自动或者后天操作申诉成功/失败时记录。",valueFrom:"返回的 finishTime。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"finishType",name:"操作结果",meaning:"这一条申诉的处理结果。",valueFrom:"返回的 finishType。",display:"空值和对不上的值显示「-」。",interaction:"无点击。",enumText:`1 系统成功
2 系统失败
3 人工成功
4 人工失败`,note:""},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"internalRemark",name:"内部记录",meaning:"这一条申诉上的内部记录。",valueFrom:`返回的 internalRemark。
详情里提交申诉成功或申诉失败时可以填写，标签写着仅展示在申诉列表中。`,display:`空值显示「-」。
过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"handlerUserName",name:"当前处理人",meaning:"当前接这条申诉的后台人员。",valueFrom:"返回的 handlerUserName。",display:`空值显示「-」。
过长省略，悬停看全文。
固定在右侧。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"defferentTime",name:"处理耗时",meaning:"这一条申诉已经处理的时长。完结时间-申诉时间。",valueFrom:`申诉中用已过秒数，并且每秒继续加。
其他状态按返回的秒数换算，不再往上加。`,display:`有小时才写小时，有分钟才写分钟，秒始终写出。
0 秒显示「0秒」。
固定在右侧。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单列表",alsoOn:"",group:"处理与金额",code:"operate",name:"操作",meaning:"打开这一条申诉的处理页。",valueFrom:"申诉状态是 1 或 2 时出现按钮。",display:`状态是申诉中或申诉成功时，出现「申诉详情」。
其他状态这一格是空的。`,interaction:`点击「申诉详情」。先按卖出订单号找撮合单。找不到时提示「失败」，详情不打开。
找到后打开全屏，标题是「申诉详情」。
没有订单金额时，上半区是空状态。
详情里按撮合单状态出现「申诉成功」「申诉失败」。
撮合状态是 6，出现一组「申诉成功」。
撮合状态是 1、2、5、6、11，出现一组「申诉失败」。
撮合状态是 12、申诉还在进行、补单标记是 0 或 1 时，再出现一组「申诉成功」和「申诉失败」。
内部订单的「申诉成功」要填实际转账金额，提示「请输入实际金额」。
金额大于订单金额时提示「实际转账金额不能大于订单金额」。
还可填变更订单UTR、变更订单支付凭证、备注、内部记录。
备注提示「请输入备注内容」。
内部记录的标签是「内部记录（仅展示在申诉列表中）」，提示「请输入内部记录」。
提示三行：
1 实际转账金额的填写会影响会员账号最后的账变金额；
2 操作“申诉成功”后，订单状态将变成【已完成】；
3 kyc交易流水的匹配状态将变成【已匹配】。
买入失败那一组的「申诉成功」提示两行：
1 操作“申诉成功”后，订单状态不会变化，会对卖家账户进行欠费下分以及回调商户端给充值用户补单上分；
2 KYC交易流水的匹配状态将变成“已匹配”。
一组「申诉失败」写着：
买入订单状态将会变成【买入失败】
卖出订单状态将会变成【卖出失效】
请确认是否确认申诉失败
买入失败那一组的失败文案是：
操作申诉失败会使该订单的申诉状态变为申诉失败，订单不会做任何处理，用户也无法重新再发起申诉
请确实是否要操作申诉失败
弹框按钮是「确认」「取消」。`,enumText:"",note:""},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"displayAppealType",name:"申诉类型",meaning:"这一笔申诉的具体争议类型。会员在不同场景和业务发起申诉时标识。",valueFrom:"返回的 displayAppealType。",display:`红色文字。
空值显示「-」。`,interaction:"无点击。",enumText:`1 未支付
2 金额错误
3 确认超时
4 买入自动申诉
5 卖出自动申诉
6 买入失败申诉
7 KYC验证码发送失败
8 KYC验证码验证失败`,note:`列表「申诉类型」是买入申诉或卖出申诉。
本项是具体争议类型。
与撮合「申诉类型」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"platformOrder",name:"TID",meaning:`买卖双方撮合成功后，系统会生成一个撮合订单号。
撮合订单号下关联买入和卖出订单号。
代表一笔对应双方的交易。`,valueFrom:"用撮合单上的 platformOrder。",display:`红色文字。
空值显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`页面标签是「TID」。
与撮合「撮合订单号」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"orderSubmitAmount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:`返回的 orderSubmitAmount。
格子不再换算。`,display:`按返回值原样显示。
空值显示「-」。
没有这个金额时，上半区整块是空状态。`,interaction:"无点击。",enumText:"",note:`列表「订单金额」做了千分位和两位小数。
本项按返回值显示。
与撮合「订单金额」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"orderActualAmount",name:"实际到账金额",meaning:"这一笔撮合的会员实际付款金额。",valueFrom:"返回的 orderActualAmount。",display:`红色文字。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:`列表「实际金额」做了千分位和两位小数。
本项按返回值显示。
与撮合「实际金额」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"paymentPlatformOrder",name:"卖出订单号",meaning:`买卖双方撮合成功后，系统会生成一个卖出订单号。
也称卖出子订单号。`,valueFrom:"用撮合单上的 paymentPlatformOrder。",display:`红色文字。
空值显示「-」。`,interaction:`无点击。
没有复制。`,enumText:"",note:"与撮合「卖出订单号」同一口径。"},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"utr",name:"UTR",meaning:`这一笔撮合的 UTR。
该数据可覆盖更新，会员买入时提供或者拉取到流水完单时覆盖更新。`,valueFrom:"返回的 utr。",display:`红色文字。
空值显示「-」。`,interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:"与撮合「UTR」同一口径。"},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"appealBankCode",name:"申诉连接银行",meaning:"申诉过程中连接的银行。",valueFrom:"返回的 appealBankCode。",display:`红色文字。
空值显示「-」。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"upiId；同格还有 bankCardNumber、bankCardOwner、bankName、ifscCode",name:"UPI ID",meaning:`该收款方式的 UPI ID收款地址。
银行卡这一路的银行名称。
银行卡这一路的持卡人姓名。
银行卡这一路的卡号。
银行卡这一路的 IFSC。`,valueFrom:`来源不是 2 时，用卖方收款里的 upiId。
来源是 2 时，改显示银行卡号、持卡人、银行名称、IFSC CODE。`,display:`红色文字。
每一项空值显示「-」。`,interaction:`UPI ID 有值可复制，成功提示 copy success。
银行卡几项没有复制。
无点击。`,enumText:"",note:`与会员收款列表「UPI ID」同一口径。
来源 2 是快捷提现-银行卡，这时不显示 UPI ID。
与撮合「UPI ID」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"handlerUserName",name:"当前处理人",meaning:"当前接这条申诉的后台人员。",valueFrom:"用列表这条申诉上的 handlerUserName。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:"与列表「当前处理人」是同一项。"},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"reason；同格还有 sellerReason、picInfo、sellerPics、videoUrl、sellerVideo",name:"买方申诉材料／卖方申诉材料",meaning:"买卖双方各自的申诉原因、图片和视频。",valueFrom:`用两个按钮切换。
买方用 reason、picInfo、videoUrl。
卖方用 sellerReason、sellerPics、sellerVideo。`,display:`原因空值显示「-」。
没有图片或视频时，显示占位图。
有图片可以预览。`,interaction:`按钮是「买方申诉材料」「卖方申诉材料」。
点视频，弹出标题为「申诉视频」的播放窗。`,enumText:"",note:""},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"memberId；同格还有 merchantCode",name:"卖家ID／下单商户",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。
下单商户这里显示的是商户编号。`,valueFrom:`卖家ID用卖方 KYC 上的 memberId。
下单商户用 merchantCode。`,display:"空值显示「-」。",interaction:`卖家ID有值时可点击，打开会员详情。
有值可复制，成功提示 copy success。
下单商户无点击。`,enumText:"",note:`卖家ID与会员列表「会员ID」同一口径。
下单商户这里显示的是商户编号。
与撮合「卖出会员ID」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"updateBy；同格还有 remark",name:"操作人／备注",meaning:`这一笔最近的后台处理人。
这一笔处理记录上的备注。`,valueFrom:"用撮合单上的 updateBy、remark。",display:`空值显示「-」。
备注过长省略，悬停看全文。`,interaction:"无点击。",enumText:"",note:`这一组取的是撮合单。
列表「操作人」取的是申诉记录上的 updateBy。
与撮合「操作人」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"createTime；同格还有 paymentTime、appealCreateTime、completionTime",name:"撮合时间／支付时间／申诉时间／完结时间",meaning:`1 撮合时间：这一笔撮合的创建时间。
买卖双方撮合时触发产生，可以会员点击买入或者系统自动撮合。
2 支付时间：这一笔撮合的支付时间。
会员提交收银台成功的时间。
3 申诉时间：会员在客户端发起申诉的时间
4 完结时间：这一笔撮合的结束时间。会员主动取消，到达时限超时，系统自动失败/失败，后台操作成功/失败等流转到订单完结状态时触发。`,valueFrom:`撮合时间用 createTime。
支付时间用 paymentTime。
申诉时间用 appealCreateTime。
完结时间用 completionTime。`,display:"每一项空值显示「-」。",interaction:"无点击。",enumText:"",note:`与撮合「撮合时间」同一口径。
支付时间、完结时间与撮合「支付时间」「结束时间」同一口径。
申诉时间与买入订单、卖出订单查看详情「申诉时间」同一口径。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"lastLinkTime；同格还有 lastUnLinkTime",name:"最新连接时间／最后断连时间",meaning:"卖方 KYC 最近一次连接和断连的时间。",valueFrom:"用卖方 KYC 上的 lastLinkTime、lastUnLinkTime。",display:"每一项空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"assembleKycLinkLog",name:"KYC连接情况／KYC连接日志",meaning:"按连接记录看账户连接和银行返回。",valueFrom:`连接情况放在流水标题旁。
日志列在「查询KYC连接情况」下面。`,display:`连接状态 1 是绿点「已连接」，0 是红点「未连接」，其他是「未获取」。
日志列有银行编码、手机号、变更状态、变更原因、操作时间。
银行交互详情里有状态码、响应体、操作描述、状态。`,interaction:`日志行上有「行为」。
无单独跳转。`,enumText:`1 已连接
0 未连接
其他 未获取`,note:"卖家、商户和时间已经按原表拆到上面几行。"},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"sellRecord；同格还有 appealRecord",name:"卖出流水信息／申诉流水信息",meaning:"按卖方收款和申诉上下文分别查流水。",valueFrom:`来源 1 的标题是「快捷提现UPI流水信息」。
来源 2 的标题是「快捷提现BANK流水信息」。
其他来源的标题是「卖出流水信息」。
另一块标题是「申诉流水信息」。`,display:`来源 1、2 时，旁边有买家ID、连接手机号码、付款UPI ID。
付款 UPI 拿不到时显示「获取不到」。
其他来源旁边是收款UPI ID。
流水金额做成千分位、两位小数。
匹配状态 1、2 是绿点，0、3 是红点，其他显示「-」。
补单标识等于 1 显示绿底「已补单」，其余显示「-」。
疑似UTR填错：1 是「是」，0 是「否」，其他是「-」。`,interaction:`按钮「刷新」。
提示「点击刷新会触发卖出流水搜索，搜索条件=UPI ID + 流水交易时间（撮合时间～目前时间）」。
没有流水时红色显示「没有检索到交易流水」。
搜索无结果时红色显示「检索无对应数据」。
未匹配的流水可以点「补单」。`,enumText:`匹配状态：0 未匹配
1 已匹配
2 手动匹配
3 金额异常`,note:`流水列还有银行编码、收款账号、收款金额、UTR、错填UTR订单号、交易随机码、交易时间、卖出订单号。
银行卡来源另有买方付款账号、持卡人、收款银行卡号、IFSC CODE。`},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"upiId",name:"UPI ID系统查询",meaning:"查询一个 UPI ID 在系统里的收款记录。",valueFrom:`标题是「查询UPI ID是否存在于系统」。
按输入的 UPI ID 查询。`,display:`结果列有会员ID、钱包手机号码、UPI ID、状态、添加时间。
状态 1 是「启用」，其他是「禁用」。`,interaction:`搜索提示是「请输入UPI ID」。
没有结果时红色显示「检索无对应数据」。`,enumText:`1 启用
其他 禁用`,note:""},{position:"申诉详情弹窗",alsoOn:"",group:"申诉详情",code:"appealErr",name:"疑似申诉错单查询",meaning:"按买入会员、买单类型和来源，核对他还有没有别的撮合单。",valueFrom:`标题是「查询用户是否申诉错订单」。
上方显示买入会员ID、买单类型、卖单来源。`,display:`结果里的订单状态与撮合列表同一套标签。
有申诉状态时显示对应文案，空值显示「-」。`,interaction:`可按撮合订单号、UPI ID、买入会员ID、撮合时间搜索。
未匹配的结果可以点「补单」。`,enumText:"",note:"结果列还有撮合订单号、买入会员ID、卖出会员ID、订单金额、收款地址UPI ID、UTR。"},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"index + 1",name:"序号",meaning:"当前这一页里的行次。",valueFrom:"按当前页从上到下生成，不是返回的编号。",display:`当前页从 1 开始。
换一页再从 1 开始。`,interaction:"无点击。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"username",name:"用户名",meaning:"后台接单用户的名称。",valueFrom:"返回的 username。",display:`过长省略，悬停看全文。
空值是空白。`,interaction:`有值可复制，成功提示 copy success。
无点击。
搜索提示是「请输入用户名」。`,enumText:"",note:""},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"userId",name:"用户ID",meaning:"后台接单用户的标识。",valueFrom:"返回的 userId。",display:"按返回值原样显示。",interaction:`有值可复制，成功提示 copy success。
无点击。`,enumText:"",note:`这是后台用户标识。
和会员列表「会员ID」分开记。`},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"status",name:"状态",meaning:"这个后台用户现在接不接申诉单。",valueFrom:"返回的 status。",display:`1 是绿底「分配中」。
0 是红底「停止分配」。
对不上的值按原值显示。`,interaction:`管理员或本人，在停止分配时可以点「开始」。
在分配中时可以点「结束」。
成功后提示「成功」。
搜索提示是「请选择状态」。`,enumText:`1 分配中
0 停止分配`,note:""},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"totalAssignedCount",name:"分配申诉订单量",meaning:"这个用户被分配的申诉数量。",valueFrom:`返回的 totalAssignedCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"todayAssignedCount",name:"今日分配",meaning:"这个用户当日被分配的申诉数量。",valueFrom:`返回的 todayAssignedCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"manualHandledCount",name:"手动处理",meaning:"这个用户手动处理的申诉数量。",valueFrom:`返回的 manualHandledCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"申诉订单配置",alsoOn:"",group:"申诉分配配置",code:"systemHandledCount",name:"系统处理",meaning:"这个用户名下由系统处理的申诉数量。",valueFrom:`返回的 systemHandledCount。
页面不再计算。`,display:`按返回值原样显示。
空值是空白。`,interaction:"无点击。",enumText:"",note:""},{position:"分配申诉订单弹窗",alsoOn:"",group:"分配弹窗",code:"leftUsers",name:"未接单用户",meaning:"当前没有在接申诉单的后台用户。",valueFrom:"弹框左侧，标题是「未接单用户」。",display:`每一行是用户名，可以勾选。
已经在右侧的用户，左侧不能再勾。`,interaction:`点「分配」打开弹框，标题是「分配申诉订单」。
可按角色筛选，提示是「请选择角色」。
搜索提示是「输入用户名或用户ID搜索」。
用向右箭头把勾选的人移到正在接单。
保存前确认「确认是否保存？」。
成功后提示「成功」。`,enumText:"",note:""},{position:"分配申诉订单弹窗",alsoOn:"",group:"分配弹窗",code:"rightUsers",name:"正在接单用户",meaning:"当前正在接申诉单的后台用户。",valueFrom:"弹框右侧，标题是「正在接单用户」。",display:"每一行是用户名，可以勾选。",interaction:`用向左箭头把勾选的人移出接单。
移出时弹框标题是「取消接单」。
文案是「从接单列表移除所选用户名，是否将名下未处理完的申诉订单随机分配给其他人?」。
按钮是「保留」「随机分配」。
成功后提示「成功」。`,enumText:"",note:""}]}]},{name:"运营管理",pages:[{title:"APP版本配置",file:"【已核对】APP版本配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。原表的「最后更新时间」在页面上是「操作时间」。页面还多了一列「操作人」。","页底有配置说明。指定强制更新要配强制更新版本号。客户端版本小于最新版本才提示更新。小于最小支持版本才强更。等于最新版本不提示更新。","银行名称、银行编码、ifsc 的搜索框已注释，页面上看不到。","原表已另存为「APP版本配置-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"版本发布",code:"appName",name:"名称",meaning:"这个版本的名称。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"appVersion",name:"版本号",meaning:"这个安装包的版本号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"description",name:"更新文案",meaning:"这个版本给用户看的更新说明。",valueFrom:"有字就显示，并可以看全文。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"表单占位写的是「请输入备注」。"},{position:"列表",alsoOn:"",group:"版本发布",code:"device",name:"设备类型",meaning:"这个包给安卓还是 iOS。",valueFrom:"1 显示 android，2 显示 ios。",display:"对不上留空。",interaction:"无点击。",enumText:"1 android；2 ios。",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"downloadUrl",name:"下载地址",meaning:"这个版本的下载地址。",valueFrom:`先显示完整地址。
没有完整地址时显示相对路径。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"isForcedUpdate",name:"强制更新",meaning:"这个版本是不是必须更新。",valueFrom:`0 是红色「否」。
1 是蓝色「是」。
其余也是蓝色。`,display:"空值是蓝色，没有「是」或「否」。",interaction:"无点击。",enumText:"1 是；0 否。",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:`与用户等级配置「操作人」同一口径。
原表没有这一列。`},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"操作时间",meaning:"这条版本配置上展示的时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:"原表这一列叫「最后更新时间」。"},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"编辑这条版本配置。",valueFrom:"有权限才出现。",display:"弹框标题是「编辑APP版本配置」或「新增APP版本配置」。",interaction:`按钮是「保存」和「取消」。
没有二次确认。
新增和编辑成功都提示「编辑成功」。`,enumText:"",note:""}]},{title:"IM客服",file:"【已核对】IM客服-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","列表上方还有「客服地址」，链到 https://im.arbtotal.com，点开会新开页面。原表没有这一项。","新增弹框里没有账号，只有密码和状态。","原表已另存为「IM客服-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"接待账号",code:"account",name:"账号",meaning:"客服用来登录的账号。",valueFrom:`按原文显示。
有账号时旁边可以复制。`,display:"空值留空，也不能复制。",interaction:`复制成功提示是 copy success。
可按账号搜索，占位是「请输入账号」。`,enumText:"",note:"新增时没有账号这一项。"},{position:"列表",alsoOn:"",group:"接待账号",code:"status",name:"状态",meaning:"这个客服账号启用还是禁用。",valueFrom:"1 时开关开着，其余关着。",display:"点开关不会马上变，要等确认后刷新。",interaction:`开的确认是「确定启用吗」，关的确认是「确定禁用吗」。
按钮「确定」「取消」。
成功提示「成功」。`,enumText:"1 启用；0 禁用。",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"最后改这个账号的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"更新时间",meaning:"这个账号最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"编辑这个客服账号。",valueFrom:"有权限才出现。",display:"弹框标题是「编辑」或「新增」。",interaction:`编辑时账号不能改。
按钮是「修改」或「新增」，取消是「关闭」。
改成功提示「修改成功」，新增成功提示「添加成功」。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"账户表单",code:"account",name:"账号",meaning:"编辑时看到的登录账号。",valueFrom:"只在编辑时出现，而且不能改。",display:"新增时这一项不出现。",interaction:"无其他点击。",enumText:"",note:"新增不填账号。"},{position:"新增／编辑",alsoOn:"",group:"账户表单",code:"password",name:"密码",meaning:"客服账号的密码。",valueFrom:"密码框，最多 32 位。",display:"打开时是空的。",interaction:`不符合时提示「请输入8～32位字母+数字的密码」。
必须同时有字母和数字，长度 8 到 32。`,enumText:"",note:"提示里用的是「～」。"},{position:"新增／编辑",alsoOn:"",group:"账户表单",code:"status",name:"状态",meaning:"这个账号启用还是禁用。",valueFrom:"单选「启用」「禁用」。",display:"新增默认「启用」。",interaction:"没选到这两项时提示「请选择状态」。",enumText:"1 启用；0 禁用。",note:""}]},{title:"USDT管理",file:"【已核对】USDT管理-字段核定.xlsx",notes:["页面位置和业务分组取自原表。主网络只有 TRC-20。","列表状态点一下就改，没有确认，也没有成功提示。","原表已另存为「USDT管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"记录识别",code:"id",name:"ID",meaning:"这条 USDT 地址的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"钱包网络",code:"networkProtocol",name:"主网络",meaning:"这条地址用的网络。",valueFrom:"按原文显示。",display:`空值留空。
页面上只能选 TRC-20。`,interaction:"无点击。",enumText:"TRC-20。",note:""},{position:"列表",alsoOn:"",group:"钱包网络",code:"usdtAddr",name:"USDT地址",meaning:"这条配置上的 USDT 地址。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"表单标签是「钱包地址」。"},{position:"列表",alsoOn:"",group:"钱包网络",code:"status",name:"状态",meaning:"这条地址开着还是关着。",valueFrom:"文字 1 显示「开」，文字 0 显示「关」。",display:"点一下直接改，没有确认，也没有成功提示。",interaction:"无其他点击。",enumText:"1 开；0 关。",note:""},{position:"列表",alsoOn:"",group:"钱包网络",code:"remark",name:"备注",meaning:"这条地址上的备注。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"createTime",name:"添加时间",meaning:"这条地址第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"最后更新时间",meaning:"这条地址最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"编辑或删除这条地址。",valueFrom:"有权限才出现。",display:"删除是红色。",interaction:`编辑标题是「编辑」，按钮「修改」和「关闭」，成功提示「修改成功」。
新增标题是「新增」，按钮「创建」和「关闭」，成功提示「添加成功」。
删除先确认「请确认是否删除」，下面写着「删除后无法恢复请谨慎处理！」。
按钮「是」「否」。
成功提示「删除成功」。`,enumText:"",note:"地址、网络、备注、状态都没有单独拦住空值。"},{position:"新增／编辑",alsoOn:"",group:"地址表单",code:"networkProtocol",name:"主网络",meaning:"表单里的网络。",valueFrom:"下拉，只有 TRC-20。",display:`打开时不预选。
占位是「请选主网络」。`,interaction:"没选也能保存。",enumText:"TRC-20。",note:""},{position:"新增／编辑",alsoOn:"",group:"地址表单",code:"usdtAddr",name:"钱包地址",meaning:"表单里的 USDT 地址。",valueFrom:`文本框。
标签是「钱包地址」。`,display:"打开时是空的。",interaction:"空着也能保存。",enumText:"",note:"列表列名是「USDT地址」。"},{position:"新增／编辑",alsoOn:"",group:"地址表单",code:"remark",name:"备注",meaning:"表单里的备注。",valueFrom:`文本框。
不是必填。`,display:"打开时是空的。",interaction:"空着也能保存。",enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"地址表单",code:"status",name:"状态",meaning:"这条地址开不开。",valueFrom:"开关上的字是「开」「关」。",display:"新增默认是开的。",interaction:"点一下就换。",enumText:"1 开；0 关。",note:""}]},{title:"买卖奖励配置",file:"【已核对】买卖奖励配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。表单里的「金额区间及奖励比例」按页面上的「起始金额」「结束金额」「奖励比例%」拆成三行。","「每日配额」不是单独一项。三个金额框的占位文案都是「请输入每日配额」。","卖单来源只在奖励类型为「买入奖励」时出现在表单里。列表上这一列始终在。","弹框顶部说明里，「挥动」是页面原文。说明写的是「内部商户会员」和「用户分组」，表单选项是「商户内部会员」，用户分组已注释，页面上看不到。","新增和编辑保存成功，提示都是「编辑成功」。查看时没有「保存」和「取消」，点弹框外面不会关掉。","活动倒计时走完后，这一行的活动状态会改成「进行中」，倒计时显示「-」。","原表已另存为「买卖奖励配置-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
用户类型、卖单来源已改。
操作人、操作时间、操作不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"活动与适用范围",code:"rewardType",name:"奖励类型",meaning:"这条活动是买入奖励还是卖出奖励。",valueFrom:"1 显示蓝色「买入奖励」，2 显示绿色「卖出奖励」。",display:"对不上或空值留空，底色仍是绿色。",interaction:"列表上方可以按奖励类型筛选。",enumText:"",note:"1 买入奖励；2 卖出奖励。"},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"content",name:"活动名称",meaning:"活动的名称。",valueFrom:"有字就显示，并可以看全称。",display:`空值显示「-」。
最多 60 字。`,interaction:"列表上方可以按名称搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"memberTypes",name:"用户类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:`多个类型并排显示。
对不上的显示编码。`,display:"一个都没有显示「-」。",interaction:"无点击。",enumText:"1 商户内部会员；2 商户外部会员；3 钱包会员；4 蚂蚁会员。",note:`文案是「商户内部会员」「商户外部会员」，不是「内部商户会员」。
与会员列表「会员类型」同一口径。
本页列名是「用户类型」。`},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"sourceTypes",name:"卖单来源",meaning:"也称卖单来源，标识该笔卖出订单是基于哪个业务场景产生的。",valueFrom:`多个来源并排显示。
对不上的显示编码。`,display:"一个都没有显示「-」。",interaction:"无点击。",enumText:"0 内部订单；1 快捷提现-UPI；2 快捷提现-银行卡；3 快捷提现-KYC；4 全自动买入-UPI；5 全自动买入-银行卡；6 AutoBuy列表手动买入-UPI；7 AutoBuy列表手动买入-银行卡。",note:`表单里只在买入奖励时出现。
与撮合「订单来源」同一口径。
本页是这条活动适用的来源，不是某一笔订单上的来源。`},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"merchantRangeCodes",name:"商户范围",meaning:"这条活动纳入的商户。",valueFrom:`第一项是 0 时，整格显示绿色「全部」。
否则只显示商户编码。`,display:"一个都没有显示「-」。",interaction:"无点击。",enumText:"0 全部。",note:"列表不显示商户名称。"},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"amountRangeReward",name:"金额区间及奖励比例",meaning:"每一档的金额和奖励比例。",valueFrom:"有档位时一行一档，写成「1： 起始 - 结束 - 比例%」。",display:"一档都没有显示「-」。",interaction:"无点击。",enumText:"",note:"起始、结束按返回的数字原样显示。"},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"rewardStartTimeDiff",name:"活动倒计时",meaning:"距离活动开始还剩多久。",valueFrom:`有整天时，天数后面加「天」，再加时、分、秒。
不满一天只显示时、分、秒。
不满一小时只显示分、秒。`,display:"没有倒计时，或已经走完，显示「-」。",interaction:"无点击。",enumText:"",note:"走完的同时，这一行活动状态会改成「进行中」。"},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"rewardStartDate",name:"日期范围",meaning:"活动从哪一天到哪一天。",valueFrom:"开始日期和结束日期用「至」连起来。",display:"哪一边没有，那边显示「--」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"rewardStartTimes",name:"时间范围",meaning:"活动在这些日期里的每天时段。",valueFrom:"开始时间和结束时间都有，才用「至」连起来。",display:"缺任意一边，整格显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动与适用范围",code:"viewStatus",name:"活动状态",meaning:"这条活动现在走到哪一步。",valueFrom:"1 蓝色「未开始」，2 绿色「进行中」，3 红色「已结束」。",display:"空值显示「-」。",interaction:"列表上方可以按活动状态筛选。",enumText:"1 未开始；2 进行中；3 已结束。",note:"倒计时走完后，页面会把这一行改成「进行中」。"},{position:"列表",alsoOn:"",group:"维护信息",code:"createBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:"与用户等级配置「操作人」同一口径。"},{position:"列表",alsoOn:"",group:"维护信息",code:"createTime",name:"操作时间",meaning:"这条活动上展示的操作时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:`两边都没有显示「-」。
按返回值原样显示。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"查看、编辑或结束这条活动。",valueFrom:`「查看」始终在。
「编辑」和「结束」在活动不是「已结束」时才出现。`,display:"结束是红色。",interaction:`查看打开「查看活动」，里面不能改。
编辑打开「编辑活动」。
结束先确认「请确定是否结束该活动」，按钮「是」「否」。
成功提示「成功」。`,enumText:"",note:"进行中再编辑时，奖励类型、活动名称、开始日期不能改。"},{position:"新增／编辑",alsoOn:"",group:"动态表单",code:"",name:"每日配额",meaning:"页面上没有单独的每日配额。",valueFrom:"起始金额、结束金额、奖励比例三个框的占位都是「请输入每日配额」。",display:"不是一项可以单独填写的配额。",interaction:"无点击。",enumText:"",note:"原表按占位文案单列了一行。"}]},{title:"事件管理",file:"【已核对】事件管理-字段核定.xlsx",notes:["页面位置和业务分组取自原表。这一页没有新增和删除。","成功买入、成功卖出在页面上写成「买入任务」「卖出任务」。","原表已另存为「事件管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"事件信息",code:"eventUniqueFlag",name:"事件ID",meaning:"这条事件的标识。",valueFrom:"按标识原文显示，例如 real_name_auth。",display:`空值留空。
这一页不分页。`,interaction:"无点击。",enumText:"real_name_auth 实名认证；buy_guide 买入引导；sell_guide 卖出引导；bind_fake_app_and_real_name_auth 绑定假App并实名认证；success_buy 买入任务；success_sell 卖出任务；net_buy_sell_amount 净买卖金额；invitation_member 邀请用户；invitation_and_success_trade 邀请并成功交易；buy_transaction_volume 买入交易额；usdt_recharge USDT充值；channel_invite_register 渠道邀请注册。",note:"名称不是「成功买入」「成功卖出」，页面写成「买入任务」「卖出任务」。"},{position:"列表",alsoOn:"",group:"事件信息",code:"eventName",name:"事件名称",meaning:"给后台看的事件名称。",valueFrom:"标识能对上就用页面写好的名称。",display:"对不上时用返回的名称，没有则显示「-」。",interaction:"无点击。",enumText:"real_name_auth 实名认证；buy_guide 买入引导；sell_guide 卖出引导；bind_fake_app_and_real_name_auth 绑定假App并实名认证；success_buy 买入任务；success_sell 卖出任务；net_buy_sell_amount 净买卖金额；invitation_member 邀请用户；invitation_and_success_trade 邀请并成功交易；buy_transaction_volume 买入交易额；usdt_recharge USDT充值；channel_invite_register 渠道邀请注册。",note:""},{position:"列表",alsoOn:"",group:"事件信息",code:"eventRemark",name:"事件说明",meaning:"这条事件什么时候触发。",valueFrom:"标识能对上就用页面写好的说明。",display:"对不上时用返回的说明，没有则显示「-」。",interaction:"无点击。",enumText:`实名认证：用户在APP端/H5完成实名认证即触发此事件。
买入引导：用户在APP端/H5完成买入新手引导即触发此事件。
卖出引导：用户在APP端/H5完成卖出新手引导即触发此事件。
绑定假App并实名认证：绑定假App并实名认证。
买入任务：用户在APP端/H5完成买入即触发此事件。
卖出任务：用户在APP端/H5完成卖出即触发此事件。
净买卖金额：用户的净买卖金额数值。
邀请用户：蚂蚁会员用户在APP端/H5邀请新用户，新用户注册成功即触发此事件。
邀请并成功交易：邀请用户并且新用户完成一笔买入或卖出交易即触发此事件。
买入交易额：用户当天完成设定任务金额后触发事件，连续完成设定天数可领取奖励。
USDT充值：用户通过USDT买入通道成功到账的ARB累计达到设定档位即触发此事件。
渠道邀请注册：会员通过渠道链接邀请码注册触发此事件。`,note:""},{position:"列表",alsoOn:"",group:"维护",code:"eventStatus",name:"状态",meaning:"这条事件是启用还是禁用。",valueFrom:"1 是绿色「启用」，其余是红色「禁用」。",display:"空值也是红色「禁用」。",interaction:"无点击。",enumText:"1 启用；0 禁用。",note:"任务管理里选事件时，禁用的不能选。"},{position:"列表",alsoOn:"",group:"维护",code:"action",name:"操作",meaning:"启用或禁用这条事件。",valueFrom:`当前是启用时，按钮是红色「禁用」。
其余是「启用」。`,display:"弹框标题：启用中是「确认禁用该事件」，否则是「确认启用该事件」。",interaction:`按钮是「取消」和「确认」。
成功提示「成功」。`,enumText:"",note:""}]},{title:"任务管理",file:"【已核对】任务管理-字段核定.xlsx",notes:["页面位置和业务分组取自原表。删除已注释，页面上看不到。","事件名称里，成功买入、成功卖出在页面上写成「买入任务」「卖出任务」。一次性只能选前四个事件。买入交易额只在「周期性-自定义」里出现。邀请并成功交易只在蚂蚁专属里出现。","没有结束时间时，列表的结束时间会显示成开始日期。开始、结束都只显示日期。","新建和编辑保存成功，提示都是「设置成功」。编辑时标题、专属、等级、周期、类型、事件、任务数值、奖励金额、任务时间不能改。","原表已另存为「任务管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"任务定义",code:"id",name:"任务ID",meaning:"这条任务的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskSort",name:"任务排序",meaning:"任务在客户端里的先后。",valueFrom:"按原文显示。",display:`空值留空。
0 填得进框，但保存会被拦住。`,interaction:`列表上方可以按任务名称、周期、类型、目标、状态筛选。
改周期时，已选的任务类型和任务目标会被清掉。
选「一次性」后，任务目标不能再选。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskType",name:"任务类型",meaning:"这条任务是买入、卖出、运营还是新手。",valueFrom:"按文案显示，并按序号上色。",display:"对不上留空。",interaction:"可按任务类型筛选。",enumText:"1 买入任务；2 卖出任务；3 运营任务；4 新手任务。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskCycle",name:"任务周期",meaning:"这条任务做一次，还是按天或自定义重复。",valueFrom:"按文案显示，并按序号上色。",display:"对不上留空。",interaction:"可按任务周期筛选。",enumText:"1 一次性；2 周期性-每天；3 周期性-自定义。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"eventFlag",name:"事件",meaning:"用来计量这条任务的业务事件。开发定制化任务最终以事件的形式存在并支持配置到任务中。",valueFrom:"能对上就显示事件名称。",display:"对不上或空值显示「-」。",interaction:"无点击。",enumText:"实名认证；买入引导；卖出引导；绑定假App并实名认证；买入任务；卖出任务；净买卖金额；邀请用户；邀请并成功交易；买入交易额；USDT充值；渠道邀请注册。",note:"页面上没有「成功买入」「成功卖出」这几个字，对应两项写成「买入任务」「卖出任务」。"},{position:"列表",alsoOn:"",group:"任务定义",code:"exclusiveFlag",name:"蚂蚁专属任务",meaning:"这条任务是不是只给蚂蚁会员。",valueFrom:"1 是绿色「是」，其余是红色「否」。",display:"空值也是「否」。",interaction:"无点击。",enumText:"1 是；0 否。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskTitle",name:"任务名称",meaning:"给会员看的任务名称。",valueFrom:"有字就显示，并可以看全称。",display:"空值留空。",interaction:"可按任务名称搜索，占位是「请输入任务名称」。",enumText:"",note:"表单里叫「任务标题」。"},{position:"列表",alsoOn:"",group:"任务定义",code:"taskTarget",name:"任务目标",meaning:"达标看次数还是看金额。",valueFrom:`1 是蓝色「次数」，其余是橙色。
2 是「金额」。`,display:`对不上或空值，底色是橙色，字是空的。
一次性任务这里通常是空的。`,interaction:`可按任务目标筛选。
周期选「一次性」时这项不能选。`,enumText:"1 次数；2 金额。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskTargetNum",name:"目标数值",meaning:"要达到的次数或金额。",valueFrom:"按原文显示，不带单位。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"邀请人数、完成天数不在这一列。"},{position:"列表",alsoOn:"",group:"任务定义",code:"taskReward",name:"任务奖励",meaning:"完成后给的奖励金额。",valueFrom:"保留两位小数，不带币种符号。",display:"空值显示 0.00。",interaction:"无点击。",enumText:"",note:"表单金额后面带 ARB。"},{position:"列表",alsoOn:"",group:"任务定义",code:"taskRewardMethod",name:"奖励领取方式",meaning:"奖励是会员自己领，还是系统发。",valueFrom:"按文案显示，并可以看全称。",display:`对不上显示编码。
空值留空。`,interaction:"无点击。",enumText:"1 会员手动领取；2 系统自动发放。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"taskStatus",name:"任务状态",meaning:"这条任务现在能不能用。",valueFrom:`1 是绿色「启用」，其余是红色。
0 是「禁用」。`,display:"空值是红色，字是空的。",interaction:"可按任务状态筛选。",enumText:"0 禁用；1 启用。",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"updateBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有，留空，不显示「-」。",interaction:"无点击。",enumText:"",note:"与用户等级配置「操作人」同一口径。"},{position:"列表",alsoOn:"",group:"任务定义",code:"createTime",name:"创建时间",meaning:"这条任务第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"updateTime",name:"最近修改时间",meaning:"这条任务最后修改的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"startTime",name:"开始时间",meaning:"任务开始的日期。",valueFrom:"只保留日期，不显示时分秒。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务定义",code:"endTime",name:"结束时间",meaning:"任务结束的日期。",valueFrom:"有结束时间时只保留日期。",display:`没有结束时间时，这一列显示开始日期。
开始也没有才显示「-」。`,interaction:"无点击。",enumText:"",note:""}]},{title:"任务领取记录",file:"【已核对】任务领取记录-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","列表上方还有完成人数、领奖人数、奖励总金额。没有数时显示 0。这三个数不跟当前筛选走。","表底有本页合计和总计，写在奖励金额下面，不单列成行。","领取时间打开时默认当天，重置后清空。完成时间打开时是空的。","导出先确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导出。","原表已另存为「任务领取记录-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"会员识别",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
筛选占位是「请输入用户ID」。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"业务归属",code:"merchantName",name:"商户名称",meaning:"这条领取记录上的商户名称。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按商户名称筛选，占位是「请选择商户」。
下拉里是商户名称。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"业务归属",code:"orderNo",name:"平台订单号",meaning:"这条记录带的平台订单号。单独给任务完成使用的任务订单号",valueFrom:"按原文显示。示例：RW2026112320365303098",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"业务归属",code:"taskName",name:"任务名称",meaning:"会员完成的任务名称。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"可按任务名称搜索，占位是「请输入任务名称」。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"业务归属",code:"exclusiveFlag",name:"蚂蚁专属任务",meaning:"这条任务是不是蚂蚁专属。",valueFrom:"1 显示「是」，其余显示「否」。",display:`空值也是「否」。
没有颜色。`,interaction:"无点击。",enumText:"1 是；0 否。",note:"和任务管理同一套是、否。"},{position:"列表",alsoOn:"",group:"业务归属",code:"eventFlag",name:"事件",meaning:"这条记录对应的业务事件。",valueFrom:"能对上就显示事件名称。",display:"空值显示「-」。",interaction:"无点击。",enumText:"实名认证；买入引导；卖出引导；绑定假App并实名认证；买入任务；卖出任务；净买卖金额；邀请用户；邀请并成功交易；买入交易额；USDT充值；渠道邀请注册。",note:`和任务管理同一套事件名称。
页面上对应两项写成「买入任务」「卖出任务」。`},{position:"列表",alsoOn:"",group:"业务归属",code:"taskType",name:"任务类型",meaning:"这条任务的业务类别。",valueFrom:"按文案显示。",display:"对不上或空值显示「-」。",interaction:"可按任务类型筛选。",enumText:"1 买入任务；2 卖出任务；3 运营任务；4 新手任务。",note:"下拉里是「运营任务」，不是「签到任务」。"},{position:"列表",alsoOn:"",group:"业务归属",code:"taskCycle",name:"任务周期",meaning:"这条任务的重复周期。",valueFrom:"有值才按文案显示。",display:`空值显示「-」。
对不上留空。`,interaction:"可按任务周期筛选。",enumText:"1 一次性；2 周期性-每天；3 周期性-自定义。",note:""},{position:"列表",alsoOn:"",group:"奖励领取",code:"rewardAmount",name:"奖励金额/ARB",meaning:"这条记录上的奖励金额。",valueFrom:"按原文显示，不补两位小数，表头已经带 ARB。",display:`空值留空。
表底「本页合计」「总计」没有数时显示 0。`,interaction:"无点击。",enumText:"",note:"合计不单列成行。"},{position:"列表",alsoOn:"",group:"奖励领取",code:"completionTime",name:"完成时间",meaning:"会员达到完成条件的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按完成时间筛选。
打开时完成时间是空的。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"奖励领取",code:"createTime",name:"领取时间",meaning:"奖励领取的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按领取时间筛选。
打开时默认当天。
重置后清空。`,enumText:"",note:"列上用的是创建时间。"}]},{title:"内容配置",file:"【已核对】内容配置-字段核定.xlsx",notes:["这一页是「内容配置」，8 个栏目：买入取消原因、卖出取消原因、公告内容配置、活动内容配置、banner配置、任务规则内容、首页弹窗内容、收银台广告位。","页面位置和业务分组取自原表。等级规则栏目已注释，页面上看不到。","买入取消原因里，1 是「否」，0 和空值是「是」。卖出取消原因没有这两项。买入的删除已注释，卖出的删除还在。","公告、Banner 行内禁用时，如果没打开编辑，成功提示会是「启用成功」。","首页弹窗列表状态是「开启」「关闭」，行内按钮是「禁用」「启用」。列表只显示英文标题和英文正文。","收银台广告位的发布平台是 6 个收银台，可以多选。其他栏目的发布平台是 APP、H5、H5+APP。","Banner 新增弹框标题是「新增bnaner内容」。没选类型时提示「请选择请选择Banner类型」。","原表已另存为「内容配置-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"买入取消原因",code:"id",name:"ID",meaning:"这条取消原因的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"买入取消原因",code:"reason",name:"取消原因",meaning:"给会员看的买入取消选项。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"买入取消原因",code:"sort",name:"排序",meaning:"这条原因的排序。排序值会影响取消原因在客户端的展示顺序。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"买入取消原因",code:"belongCollectionAccountExp",name:"收款账户异常",meaning:"这条买入取消原因算不算收款账户异常。",valueFrom:"等于 1 显示红色「否」，其余显示绿色「是」。",display:"空值也是绿色「是」。",interaction:"无点击。",enumText:`0 是；1 否。
空值也显示「是」。`,note:"1 才是「否」。"},{position:"列表",alsoOn:"",group:"买入取消原因",code:"showFlag",name:"是否展示",meaning:"这条原因在客户端展不展示。",valueFrom:"等于 1 显示红色「否」，其余显示绿色「是」。",display:"空值也是绿色「是」。",interaction:"无点击。",enumText:`0 是；1 否。
空值也显示「是」。`,note:"1 才是「否」。"},{position:"列表",alsoOn:"",group:"买入取消原因",code:"createTime",name:"添加时间",meaning:"这条原因第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"买入取消原因",code:"updateTime",name:"最后更新时间",meaning:"这条原因最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"买入取消原因",code:"action",name:"操作",meaning:"编辑这条买入取消原因。",valueFrom:"有权限才出现「编辑」。",display:"删除已注释，页面上看不到。",interaction:`编辑弹框标题仍是「新增原因」。
按钮是「修改」或「创建」，取消是「关闭」。
改成功提示「修改成功」，新增成功提示「添加成功」。`,enumText:"",note:"没有单独拦住空内容。"},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"id",name:"ID",meaning:"这条卖出取消原因的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"reason",name:"取消原因",meaning:"给会员看的卖出取消选项。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"sort",name:"排序",meaning:"这条原因的排序。排序值会影响取消原因在客户端的展示顺序。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"createTime",name:"添加时间",meaning:"这条原因第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"updateTime",name:"最后更新时间",meaning:"这条原因最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卖出取消原因",code:"action",name:"操作",meaning:"编辑或删除这条卖出取消原因。",valueFrom:"有权限才出现。",display:"删除是红色。",interaction:`编辑标题仍是「新增原因」。
按钮「修改」或「创建」，取消「关闭」。
成功分别是「修改成功」「添加成功」。
删除先确认「请确认是否删除」，下面写着「删除后无法恢复请谨慎处理！」。
按钮「是」「否」。
成功提示「删除成功」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"id",name:"ID",meaning:"这条公告的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"announcementTitle",name:"公告标题",meaning:"公告展示的标题。",valueFrom:"按原文显示。",display:`空值留空。
最多 50 字。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"announcementContent",name:"公告内容",meaning:"公告正文。",valueFrom:"按富文本显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"sortOrder",name:"排序",meaning:"这条公告的排序。排序值会影响公告内容在客户端的展示顺序。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"status",name:"发布状态",meaning:"这条公告是启用还是禁用。",valueFrom:"1 显示启用，0 显示禁用。",display:"对不上或空值留空。",interaction:"无点击。",enumText:"0 禁用；1 启用。",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"platformType",name:"发布平台",meaning:"这条公告发到哪个端。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 APP；2 H5；3 H5+APP。",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"createBy",name:"添加人",meaning:"第一次添加这条公告的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"createTime",name:"添加时间",meaning:"这条公告第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"updateBy",name:"操作人",meaning:"最后改这条公告的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"updateTime",name:"最后更新时间",meaning:"这条公告最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"公告内容配置",code:"action",name:"操作",meaning:"复制链接、编辑、删除、启用或禁用。",valueFrom:"数字 1 时按钮是「禁用」，其余是「启用」。",display:"复制链接成功提示是 Successful。",interaction:`禁用确认「是否禁用该公告?」，启用确认「是否启用该公告?」。
按钮「是」「否」。
没打开编辑时，禁用成功也会提示「启用成功」。
删除确认「请确认是否删除」，并写「删除后无法恢复请谨慎处理！」。
成功提示「删除成功」。`,enumText:"",note:"弹框标题始终是「新增公告内容」。"},{position:"列表",alsoOn:"",group:"活动内容配置",code:"sort",name:"排序",meaning:"这条活动的排序。排序值会影响活动内容在客户端的展示顺序。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"title",name:"活动标题",meaning:"给会员看的活动标题。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"eventBanner",name:"活动封面",meaning:"活动卡片上的图。",valueFrom:"有图就显示。",display:"空图留空。",interaction:"点击图片可预览大图。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"content",name:"活动内容",meaning:"活动页正文。",valueFrom:"按富文本显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"state",name:"发布状态",meaning:"这条活动是启用还是禁用。",valueFrom:"1 显示启用，0 显示禁用。",display:"对不上或空值留空。",interaction:"无点击。",enumText:"0 禁用；1 启用。",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"platformType",name:"发布平台",meaning:"这条活动发到哪个端。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 APP；2 H5；3 H5+APP。",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"createBy",name:"添加人",meaning:"第一次添加这条活动的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"createTime",name:"添加时间",meaning:"这条活动第一次写下的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"updateBy",name:"操作人",meaning:"最后改这条活动的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"updateTime",name:"最后更新时间",meaning:"这条活动最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"活动内容配置",code:"action",name:"操作",meaning:"复制链接、改状态、编辑、删除。",valueFrom:"当前是启用时按钮是「禁用」，其余是「启用」。",display:"复制的是活动地址，成功提示 Successful。",interaction:`禁用确认「是否禁用」，启用确认「是否启用」。
按钮「是」「否」。
成功提示「成功」。
删除确认「请确认是否删除」，并写「删除后无法恢复请谨慎处理！」。
成功提示「删除成功」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"id",name:"ID",meaning:"这条 Banner 的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"bannerType",name:"Banner类型",meaning:"这条 Banner 是轮播图还是类型图。",valueFrom:"01 显示轮播图，02 显示类型图。",display:"对不上留空。",interaction:"无点击。",enumText:"01 轮播图；02 类型图。",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"bannerImageUrl",name:"Banner图片",meaning:"Banner 上的图。",valueFrom:"有图就显示。",display:"空图留空。",interaction:"点击图片可预览大图。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"redirectUrl",name:"跳转链接",meaning:"点 Banner 后去的地址。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"linkType",name:"链接类型",meaning:"跳转是站内还是站外。",valueFrom:"1 站内链接，2 站外链接。",display:"对不上留空。",interaction:"无点击。",enumText:"1 站内链接；2 站外链接。",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"platformType",name:"发布平台",meaning:"这条 Banner 发到哪个端。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 APP；2 H5；3 H5+APP。",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"sortOrder",name:"排序",meaning:"这条 Banner 的排序。排序值会影响banner图片在客户端的展示顺序。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"status",name:"状态",meaning:"这条 Banner 是启用还是禁用。",valueFrom:"1 显示启用，0 显示禁用。",display:"对不上或空值留空。",interaction:"无点击。",enumText:"0 禁用；1 启用。",note:"列名是「状态」，不是「发布状态」。"},{position:"列表",alsoOn:"",group:"banner配置",code:"updateTime",name:"最后更新时间",meaning:"这条 Banner 最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"updateBy",name:"操作人",meaning:"最后改这条 Banner 的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"banner配置",code:"action",name:"操作",meaning:"编辑，以及启用或禁用。",valueFrom:"数字 1 时按钮是「禁用」，其余是「启用」。",display:"删除已注释。",interaction:`禁用确认「是否禁用banner?」，启用确认「是否启用banner?」。
按钮「是」「否」。
没打开编辑时，禁用成功也会提示「启用成功」。`,enumText:"",note:""},{position:"正文编辑区",alsoOn:"",group:"任务规则内容",code:"taskRulesContent",name:"H5",meaning:"H5 上的任务规则正文。",valueFrom:"富文本，左右并排，左边这一块。",display:"还没取到内容时，整页是「暂无数据」，编辑区不出现。",interaction:"无点击。",enumText:"",note:""},{position:"正文编辑区",alsoOn:"",group:"任务规则内容",code:"taskRulesContentApp",name:"APP",meaning:"APP 上的任务规则正文。",valueFrom:"富文本，右边这一块。",display:"和 H5 一起出现。",interaction:`保存先确认「确认是否保存修改内容?」，按钮「是」「否」。
成功提示「成功」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"sort",name:"权重",meaning:"这条首页弹窗的权重。排序值会影响在客户端的弹出顺序。",valueFrom:"按原文显示。",display:`空值留空。
0 可以保存。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"titleEn",name:"弹窗标题(EN)",meaning:"首页弹窗的英文标题。",valueFrom:"按原文显示。",display:`空值留空。
最多 50 字。`,interaction:"无点击。",enumText:"",note:"印地语标题列已注释，列表上看不到。"},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"contentEn",name:"弹窗内容(EN)",meaning:"首页弹窗的英文正文。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"印地语正文列已注释。"},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"status",name:"状态",meaning:"这条弹窗现在是开还是关。",valueFrom:"1 显示开启，2 显示关闭。",display:"对不上或空值留空。",interaction:"无点击。",enumText:"1 开启；2 关闭。",note:"行内按钮写的是「禁用」「启用」，不是「关闭」「开启」。"},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"platformType",name:"发布平台",meaning:"这条弹窗发到哪个端。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 APP；2 H5；3 H5+APP。",note:""},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"frequency",name:"弹出频率",meaning:"这条弹窗隔多久再弹。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 每天一次；2 每次登陆弹出；3 用户每次返回首页。",note:""},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"windowStyle",name:"弹窗样式",meaning:"这条弹窗用哪种样式。",valueFrom:"按文案显示。",display:`空值显示「-」。
对不上显示编码。`,interaction:"无点击。",enumText:"1 活动弹框；2 用户提醒。",note:""},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"createBy",name:"操作人",meaning:"这条弹窗显示的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"列上是创建人，不是最后修改人。"},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"createTime",name:"操作时间",meaning:"这条弹窗显示的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"列上是创建时间。"},{position:"列表",alsoOn:"",group:"首页弹窗内容",code:"action",name:"操作",meaning:"编辑、改状态、删除。",valueFrom:"当前是开启时按钮是「禁用」，其余是「启用」。",display:"弹框标题是「新增」或「编辑」。",interaction:`禁用确认「是否禁用」，启用确认「是否启用」。
按钮「是」「否」。
成功提示「成功」。
删除确认「请确认是否删除」，并写「删除后无法恢复请谨慎处理！」。
成功提示「删除成功」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"id",name:"ID",meaning:"这条广告的编号。",valueFrom:"按原文显示。",display:`空值留空。
这一栏不分页。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"imageUrl",name:"banner图片",meaning:"收银台上的广告图。",valueFrom:"有图才显示。",display:"空值显示「-」。",interaction:"点击图片可预览大图。",enumText:"",note:`列名是「banner图片」。
表单标签是「图片」。`},{position:"列表",alsoOn:"",group:"收银台广告位",code:"platformCode",name:"发布平台",meaning:"这条广告发到哪些收银台。",valueFrom:"可以多选，中间用中文逗号隔开。",display:`一个都没有显示「-」。
对不上的显示编码。`,interaction:"无点击。",enumText:"1 彩票平台ARUPI收银台；2 SAAS彩票平台ARUPI收银台；3 钱包内部ARPAY收银台；4 钱包内部代付收银台；5 外部商户快捷UPI收银台；6 外部商户ARPAY转款收银台。",note:"和其他栏目的 APP、H5 不是同一套。"},{position:"列表",alsoOn:"",group:"收银台广告位",code:"sortOrder",name:"排序",meaning:"这条广告的排序。排序值会影响广告在客户端的展示顺序。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"status",name:"状态",meaning:"这条广告是启用还是禁用。",valueFrom:"1 显示启用，0 显示禁用。",display:"对不上或空值留空。",interaction:"无点击。",enumText:"0 禁用；1 启用。",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"updateTime",name:"最后更新时间",meaning:"这条广告最后更新的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"operator",name:"操作人",meaning:"最后改这条广告的后台账号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"收银台广告位",code:"action",name:"操作",meaning:"编辑、删除、启用或禁用。",valueFrom:"当前是启用时按钮是「禁用」，其余是「启用」。",display:"弹框标题是「收银台广告位」。",interaction:`禁用确认「是否禁用」，启用确认「是否启用」。
按钮「是」「否」。
启用时如果排序冲突，提示「请更改当前广告位的排序」，不会改状态。
成功分别是「禁用成功」「启用成功」。
删除确认「请确认是否删除」，并写「删除后无法恢复请谨慎处理！」。
成功提示「删除成功」。`,enumText:"",note:""}]},{title:"域名管理",file:"【已核对】域名管理-字段核定.xlsx",notes:["页面位置和业务分组取自原表。列名「DND标识」按页面原文保留。","原表已另存为「域名管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"域名配置",code:"type",name:"域名类型",meaning:"这条域名是哪一种。",valueFrom:"按文案显示。",display:`对不上显示编码。
空值留空。`,interaction:"可按域名类型筛选。",enumText:"1 AR-Wallet主域名；2 外部域名；3 API域名；4 APK下载域名。",note:""},{position:"列表",alsoOn:"",group:"域名配置",code:"domain",name:"域名",meaning:"这条配置上的域名。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"域名配置",code:"dndFlag",name:"DND标识",meaning:"这条域名现在是正常、禁用还是删除。",valueFrom:"-1 删除，0 禁用，1 正常。",display:`对不上显示编码。
空值留空。`,interaction:"可按 DND标识筛选。",enumText:"-1 删除；0 禁用；1 正常。",note:"列名就是「DND标识」。"},{position:"列表",alsoOn:"",group:"域名配置",code:"remark",name:"备注",meaning:"这条域名上的备注。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:"与用户等级配置「操作人」同一口径。"},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"最后更新时间",meaning:"这条域名最后更新的时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"编辑这条域名。",valueFrom:"有权限才出现。",display:"弹框标题是「新增」或「修改」。",interaction:`按钮是「新增」或「修改」，取消是「关闭」。
新增成功提示「添加成功」，修改成功提示「修改成功」。`,enumText:"",note:""},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"type",name:"域名类型",meaning:"表单里的域名类型。",valueFrom:`下拉。
必填。`,display:"打开时不预选。",interaction:"没选提示「请选择域名类型」。",enumText:"1 AR-Wallet主域名；2 外部域名；3 API域名；4 APK下载域名。",note:""},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"domain",name:"域名",meaning:"表单里的域名。",valueFrom:`文本框。
必填。`,display:"打开时是空的。",interaction:"没填提示「请输入域名」。",enumText:"",note:""},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"dndFlag",name:"DND标识",meaning:"这条域名的标识。",valueFrom:`下拉。
不是必填。`,display:"打开时不预选。",interaction:"空着也能保存。",enumText:"-1 删除；0 禁用；1 正常。",note:""},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"remark",name:"备注",meaning:"表单里的备注。",valueFrom:`多行文本。
不是必填。`,display:"打开时是空的。",interaction:"空着也能保存。",enumText:"",note:""}]},{title:"奖励卡领取记录",file:"【已核对】奖励卡领取记录-字段核定.xlsx",notes:["页面位置和业务分组取自原表。UPI ID 和 KYC ID 同在列「KYC信息」里。","列表上方还有「已领取」「已使用」两个数，没有数时显示 0。不跟字段行重复。","导出按钮已注释。旁边有「筛选展示列」。","原表已另存为「奖励卡领取记录-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
UPI ID、KYC ID 已改。
会员ID本来就一致。
关联订单号、是否冻结不是代收代付订单号，也不是撮合冻结，没有改。`],fields:[{position:"列表",alsoOn:"",group:"卡与会员标识",code:"id",name:"奖励卡ID",meaning:"这张已领奖励卡的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`可按奖励卡 ID、会员 ID、奖励卡名称、奖励卡金额、状态筛选。
领取时间和使用时间也能筛。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"卡与会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:`按原文显示。
有会员 ID 时旁边可以复制。`,display:"空值留空，也不能复制。",interaction:`点会员 ID 打开会员详情。
复制成功提示是 copy success。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"卡与会员标识",code:"relatedOrderNo",name:"关联订单号",meaning:"这张卡关联的订单号。显示的是卖出子单号",valueFrom:"有订单号就显示，并可以看全文、复制。",display:"空值显示「-」。",interaction:`复制成功提示是 copy success。
不能点进订单。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"卡与会员标识",code:"cardName",name:"奖励卡名称",meaning:"这张卡的名称。",valueFrom:"有字就显示，并可以看全名。",display:"空值显示「-」。",interaction:"可按名称搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"卡与会员标识",code:"amount",name:"奖励卡金额",meaning:"这张卡的金额。",valueFrom:"按原文显示，不补两位小数。",display:`空值留空。
表底「本页合计」「总计」用这一列。`,interaction:"可按金额搜索。",enumText:"",note:"合计不单列成行，见列表底部两行。"},{position:"列表",alsoOn:"",group:"KYC资料",code:"activateUpiId",name:"KYC信息／UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:`这一列标题是「KYC信息」。
第一行写成「UPI ID: 」。`,display:`空值显示「-」。
有值可以复制，成功提示 copy success。`,interaction:"无其他点击。",enumText:"",note:`和 KYC ID 同在「KYC信息」这一列。
与会员KYC信息「UPI ID」同一口径。
本页是激活这张卡时用的 UPI ID。`},{position:"列表",alsoOn:"",group:"KYC资料",code:"activateKycId",name:"KYC信息／KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"写在同一列的第二行，前面是「KYC ID: 」。",display:`空值显示「-」。
有值可以复制。`,interaction:"复制成功提示是 copy success。",enumText:"",note:`与会员收款列表「KYC ID」同一口径。
本页是激活这张卡时用的 KYC ID。`},{position:"列表",alsoOn:"",group:"领取与使用",code:"createTime",name:"领取时间",meaning:"会员领到这张卡的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"可按领取时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"领取与使用",code:"useTime",name:"使用时间",meaning:"这张卡被用掉的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"可按使用时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"领取与使用",code:"expireTime",name:"过期时间",meaning:"这张卡什么时候过期。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"领取与使用",code:"status",name:"状态",meaning:"这张卡现在用到哪一步。",valueFrom:"按文案显示。",display:"对不上或空值显示「-」。",interaction:"可按状态筛选。",enumText:"0 未激活；1 已激活；2 使用中；3 已使用。",note:""},{position:"列表",alsoOn:"",group:"领取与使用",code:"expiredFlag",name:"是否过期",meaning:"这张卡过期了没有。",valueFrom:"1 是绿色「是」，其余是红色「否」。",display:"空值也是「否」。",interaction:"无点击。",enumText:"1 是；0 否。",note:""},{position:"列表",alsoOn:"",group:"领取与使用",code:"frozenFlag",name:"是否冻结",meaning:"这张卡冻住了没有。",valueFrom:"1 是绿色「是」，其余是红色「否」。",display:"空值也是「否」。",interaction:"无点击。",enumText:"1 是；0 否。",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"最后改这条领取记录的后台账号。",valueFrom:"按原文显示。",display:`空值显示「-」。
没有创建人兜底。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"操作时间",meaning:"这条记录最后操作的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"冻结或解冻这张卡。",valueFrom:`还没使用、也没冻结时，出现红色「冻结」。
已经冻结时出现「解冻」。`,display:"已使用且没冻结时，这一格是空的。",interaction:`冻结先确认「是否确认冻结此奖励卡？」，下面写「冻结后，用户不可卖出此奖励卡」。
解冻先确认「是否确认解冻此奖励卡？」，下面写「解冻后，用户可以再次卖出此奖励卡」。
按钮是「取消」，以及「冻结」或「解冻」。
成功提示「成功」。`,enumText:"",note:""}]},{title:"客服系统",file:"【已核对】客服系统-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","客服系统这一项没选时，提示是「请选择客服类型!」。客服类型没选时，提示是「请选择是否蚂蚁客服」。","原表已另存为「客服系统-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"接入信息",code:"serviceSystemName",name:"客服系统",meaning:"这条客服配置用的系统名称。",valueFrom:"按返回的名称显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"表单里选的是客服类型接口返回的名称。"},{position:"列表",alsoOn:"",group:"接入信息",code:"serviceSystemUrl",name:"客服链接",meaning:"会员点进去的客服地址。",valueFrom:"有字就显示，并可以看全文。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"接入信息",code:"antCustomer",name:"客服类型",meaning:"这条客服给哪边用。",valueFrom:"0 是 AR Wallet，1 是 C2C，2 是 AR UPI。",display:"对不上显示编码。",interaction:"无点击。",enumText:"0 AR Wallet；1 C2C；2 AR UPI。",note:""},{position:"列表",alsoOn:"",group:"展示与维护",code:"sortOrder",name:"排序",meaning:"这条客服的先后。",valueFrom:"按原文显示。",display:`空值留空。
新增默认 1，最小 1。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"展示与维护",code:"active",name:"状态",meaning:"这条客服开着还是关着。",valueFrom:`开关认文字 1 和 0。
1 是开，0 是关。
开关上没有字。`,display:`点一下就改。
开成功提示「启用成功」，关成功提示「禁用成功」。
没权限时开关不能点。`,interaction:"无其他点击。",enumText:"1 开；0 关。",note:"列表没有「启用」「禁用」这几个字。"},{position:"列表",alsoOn:"",group:"展示与维护",code:"updateBy",name:"操作人",meaning:"最后改这条客服的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"展示与维护",code:"updateTime",name:"最后更新时间",meaning:"这条客服最后更新的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"展示与维护",code:"action",name:"操作",meaning:"编辑或删除这条客服。",valueFrom:"有权限才出现编辑。",display:"删除是红色。",interaction:`编辑标题是「修改客服系统」，新增标题是「新增客服系统」。
按钮是「修改」或「新增」，取消是「关闭」。
成功分别是「修改成功」「添加成功」。
删除先确认「请确认是否删除」，按钮「是」「否」。
成功提示「删除成功」。`,enumText:"",note:""}]},{title:"导出列表",file:"【已核对】导出列表-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","文件名称在页面上会补上 .xlsx。导出位置没有 34。","操作时间打开时是当天，重置后清空。","原表已另存为「导出列表-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"任务与文件",code:"exportType",name:"导出位置",meaning:"这份文件是从哪个列表页面导出来的。",valueFrom:"按文案显示。",display:`对不上显示编码。
空值留空。`,interaction:"可按导出位置筛选。",enumText:"1 会员信息导出；2 会员账变导出；3 申诉订单导出；4 USDT买入订单导出；5 母订单导出；6 撮合订单导出；7 买入订单导出；8 欠费信息导出；9 欠费订单导出；10 卖出订单导出；11 商户代付订单导出；12 商户代收订单导出；13 商户账变信息导出；14 封控用户导出；15 USDT提现订单导出；16 充值失败记录导出；17 蚂蚁层级列表导出；18 会员黑名单导出；19 任务领取列表导出；20 通道代收列表导出；21 通道账变列表导出；22 UPI ID风控日志导出；23 用户解禁日志导出；24 收款列表导出；25 异常断连日志导出；26 工单列表导出；27 人工卖出订单记录导出；28 商户后台代付订单导出；29 商户后台代收订单导出；30 商户后台账变导出；31 会员相册导出；32 系统自动卖出日志导出；33 KYC短信验证日志导出；35 平台参数配置操作日志导出；36 商户列表导出。",note:"没有 34。"},{position:"列表",alsoOn:"",group:"任务与文件",code:"exportName",name:"文件名称",meaning:"导出文件的名称。",valueFrom:"有名称就在后面加上 .xlsx，并可以看全名。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务与文件",code:"fileSize",name:"文件大小",meaning:"这份文件的大小。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"任务与文件",code:"exportStatus",name:"导出状态",meaning:"这份导出做到哪一步。",valueFrom:`0 橙色「处理中」，旁边有转圈。
1 绿色「成功」。
2 红色「失败」。
3 红色「排队中」。
其余也是红色。`,display:"对不上显示编码。",interaction:"可按导出状态筛选。",enumText:"0 处理中；1 成功；2 失败；3 排队中。",note:""},{position:"列表",alsoOn:"",group:"任务与文件",code:"exportFinishTime",name:"完成时间",meaning:"这份导出做完的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作记录",code:"exportUser",name:"操作人",meaning:"发起这次导出的后台账号。",valueFrom:"有字就显示，并可以看全文。",display:"空值显示「-」。",interaction:"可按操作人搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作记录",code:"exportTime",name:"操作时间",meaning:"发起导出的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`打开时筛的是当天。
重置后清空。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"操作记录",code:"operate",name:"操作",meaning:"下载或中断这次导出。",valueFrom:`排队中是红色「中断」。
成功是「导出」。
其余显示「-」。`,display:`中断没有二次确认。
成功提示「成功」。`,interaction:"点「导出」直接下载，没有成功提示。",enumText:"",note:""}]},{title:"平台参数配置",file:"【已核对】平台参数配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。这一页有六个页签：买入参数设置、卖出参数设置、蚂蚁参数设置、其他参数配置、风控参数设置、操作日志。","各配置块的保存都先确认「确认是否保存？」，按钮是「是」「否」，成功提示「设置成功」。没有对应权限时，保存按钮不出现。","收银台 UPI 复制、疑似 UTR 自动完单，点开关只是先确认，还要再点保存。买入连续失败次数、固定奖励、破解 APP 自动卖出、拆单资金范围，各自单独保存。","原表的「常规金额完单最小金额」，页面标签已改成「常规金额完单金额范围」，要同时填最小值和最大值。这一块多了「完单模式」。","申诉、代收未回调、代付未回调、卖单匹配中，这四项单位是笔。无成交和各银行未拉到流水，单位是分钟。订单超时时间的单位是「分」。","短信余额不能改。没有数或是 0 时，显示 -1元。每日 UPI 表不出现「未分组」。排序列显示的是分组编号。","固定奖励买入和卖出的奖励单位都是 INR。最多 10 档。首尾相接不算重叠。删除确认的按钮是「确定」「取消」，删完还要点保存。","卖出风控条件里，次数框填了小于 0 的数，点出输入框时会把同一行的分钟改成 0。命中规则的开关字是英文 On、Off。","操作日志打开时操作时间是当天。空表文案是「暂无操作日志」。导出按钮写的是「导出记录」。导出前确认「确定导出吗？」，成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每天 23:50 到 00:10 不能导出。","页面上已经注释、现在看不到的项不单列。包括 USDT 买入奖励比例、是否拆单、蚂蚁转化条件、四方匹配、审核开关。审核时间只在数据已经是开启时才会出现。","原表已另存为「平台参数配置-字段核定-原表.xlsx」。"],fields:[{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"rechargeExpirationTime",name:"收银台过期时间",meaning:`收银台页面能停留的时长。
过期后打不开收银台。`,valueFrom:`数字框。
单位是分钟。`,display:"没有另写必填。",interaction:`保存时如果大于订单超时时间，提示「收银台失效时间不可以大于订单超时时间」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"externalMerchantUpiExpirationTime",name:"ARUPI外部商户收银台过期时间",meaning:"对接了 ARUPI 外部商户通道时，收银台能停留的时长。",valueFrom:`数字框。
单位是分钟。`,display:"没有另写必填。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"externalMerchantExpirationTime",name:"ARPAY-外部商户收银台过期时间",meaning:"ARPAY 外部商户收银台能停留的时长。",valueFrom:`数字框。
单位是分钟。`,display:"提示和收银台过期时间是同一句。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"usdtCurrency",name:"USDT买入比例",meaning:"1 USDT 对应多少 ARB。",valueFrom:"左边固定写 1 USDT，右边单位是 ARB。",display:"提示写的是「ARB兑换USDT的比例」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"框上的方向是 1 USDT 换 ARB。业务上已将该配置挪到支付通道里面去对应到具体网络协议，此处需启用。"},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"hideUpiCopyButton",name:"收银台UPI复制按钮",meaning:"收银台上的 UPI 和复制按钮是隐藏还是显示。",valueFrom:`开关上的字是「隐藏」「显示」。
1 是隐藏，其余是显示。`,display:"点开关不会马上提交。",interaction:`打开方向先确认「确定隐藏？」，关掉方向先确认「确定显示？」。
按钮是「确定」「取消」。
确认后还要再点「保存」。`,enumText:"1 隐藏；0 显示。",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"paymentVoucherRewardAmount",name:"人工卖出订单额外奖励",meaning:"人工卖出订单的额外奖励金额。",valueFrom:`数字框。
单位是 ARB。`,display:"这一项没有提示。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"autoTransferAmountMin",name:"自动交易金额区间设置",meaning:"自动交易只能买这个金额范围内的卖单。",valueFrom:`两个框，中间是 ——。
占位是 Min、Max。
框上没有币种。`,display:`Min 最小是 1。
Max 至少要比 Min 大 1。
提示是「自动交易卖单金额范围配置，配置后自动交易仅能购买该范围内订单。
」。`,interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"结束金额的字段是 autoTransferAmountMax。"},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"fakeAppAutoTradeAccountMinBalance",name:"最低自动买入金额",meaning:`低于这个金额时，系统关掉该账号的自动买入。
不含等于。`,valueFrom:`数字框。
单位是 ARB。
最小能填 0。`,display:"提示写明小于该金额，不含等于。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"fakeAppBalanceWhileQueryFailed",name:"自动交易默认余额",meaning:"银行等原因拿不到钱包余额时，按这个金额当作余额。",valueFrom:`数字框。
单位是 ARB。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"payerResponsibilityAfterUndeterminedSubOrderCount",name:"自动交易连续失败收款",meaning:"快捷提现被自动买入连续撮合失败达到这个次数，算收款方的责任。",valueFrom:`数字框。
单位是次。
最小能填 1。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"usdtRechargeExpirationTime",name:"USDT 支付过期时间（分钟）",meaning:"USDT 支付能用的时长。",valueFrom:`标签已经带「（分钟）」。
框的单位也是分钟。`,display:"这一项没有提示。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"usdtSellRate",name:"USDT卖出比例",meaning:"1 USDT 卖出对应多少 ARB。",valueFrom:"左边固定写 1 USDT，右边单位是 ARB。",display:"提示是「USDT兑换ARB的比例」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"utrErrorAutoCompleteSwitch",name:"疑似UTR填错自动完单",meaning:"疑似 UTR 填错时，要不要按金额区间自动完单。",valueFrom:`开关上的字是「开启」「关闭」。
1 是开启。`,display:"关掉时，下面的金额区间不能改。",interaction:`打开先确认「确定开启吗？」，关掉先确认「确定关闭吗？」。
按钮是「确定」「取消」。
确认后还要再点「保存」。`,enumText:"1 开启；0 关闭。",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"utrErrorAutoCompleteMinLimitAmount",name:"完单金额区间设置",meaning:"疑似 UTR 填错时，允许自动完单的金额区间。",valueFrom:`两个框，中间是 ——。
占位是 Min、Max。`,display:`开关不是开启时，两个框都不能改。
Max 至少要比 Min 大 10。
提示是「疑似UTR填错自动完单金额区间」。`,interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"结束金额的字段是 utrErrorAutoCompleteMaxLimitAmount。"},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"exchangeOrderMatchIntervalTime",name:"交易所订单匹配间隔时间",meaning:"交易所订单匹配失败后，隔多久再匹配一次。",valueFrom:`数字框。
单位是秒。
最小能填 1。`,display:"空着不能保存，提示「交易所订单匹配间隔时间不能为空」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"exchangeOrderMatchTimes",name:"交易所订单匹配次数",meaning:"交易所订单匹配失败后，一共再匹配多少次，然后判失败。",valueFrom:`数字框。
单位是次。
最小能填 1。`,display:"空着不能保存，提示「交易所订单匹配次数不能为空」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"autoTransferCooldownTime",name:"交易所订单冷却时间",meaning:"交易所订单成功后，冷却多久再给用户入账。",valueFrom:`数字框。
单位是秒。
最小能填 1。`,display:"空着不能保存，提示「交易所订单冷却时间不能为空」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"exchangeOrderToQuickWithdrawOrderTime",name:"自动买入订单时限",meaning:"自动买入队列里的快捷提现 UPI、BANK 订单，超过这个时长就流到自选列表和 Auto Buy。",valueFrom:`数字框。
单位是秒。
最小能填 1。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"exchangeUpiOrderAutoTradeRatio",name:"交易所UPI订单自动交易占比",meaning:"交易所 UPI 订单里，自动交易占多少。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:`提示：小于等于 0 全部按手动。
大于等于 100 全部按自动。
中间按这个比例分。`,interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"exchangeBankOrderAutoTradeRatio",name:"交易所BANK订单自动交易占比",meaning:"交易所 BANK 订单里，自动交易占多少。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:"提示和 UPI 那一项同一套：0 及以下全手动，100 及以上全自动。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"multiPendingOrderAmountMin",name:"买家同时存在进行中订单的金额限制",meaning:`在这个金额范围内，外部商户代收可以同时有多笔进行中订单。
范围外仍是同时只能有一笔。`,valueFrom:`两个框，中间是 ——。
单位都是 INR。
占位是 Min、Max。`,display:`小于 0 不能保存。
Max 小于 Min 不能保存。`,interaction:`小于 0 提示「进行中订单的金额限制和笔数限制不能小于0」。
Max 更小提示「进行中订单的金额限制最大值不能小于最小值」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:`结束金额的字段是 multiPendingOrderAmountMax。
范围内和范围外的笔数分开算。`},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"multiPendingOrderCountLimit",name:"买家同时存在进行中订单的笔数限制",meaning:`上面那个金额范围内，同时能有几笔进行中代收。
范围外仍是一笔。`,valueFrom:`数字框。
单位是笔。
只能填整数。
最小能填 0。`,display:"小于 0 不能保存。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"multiPendingOrderSceneFlag",name:"进行中笔数限制范围",meaning:"上面的笔数限制作用在哪些通道。",valueFrom:`下拉可多选。
可以清空。`,display:`占位是「请选择进行中笔数限制范围」。
空着再打开仍是空的。`,interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"4 外部商户AR_UPI通道；5 AR_SaaS通道。",note:"空着保存按未配置处理。"},{position:"买入基础参数",alsoOn:"",group:"买入参数设置",code:"buyFailTimes",name:"买入连续失败次数",meaning:`连续买入失败达到次数后，禁用买入一段时间。
失败含取消、支付超时、买入失败。`,valueFrom:`每一行两个框。
前面是「第」多少「次」，后面是多少分钟。`,display:`最多 5 行。
没填完的行不会提交。`,interaction:`这一块单独有一个「保存」，不跟上面的数字一起交。
新增时当前行没填完，提示「请输入」。
删除先确认「请确认是否删除」，按钮「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"分钟的字段是 limitTime。"},{position:"买入固定奖励配置",alsoOn:"",group:"买入固定奖励配置",code:"minAmount",name:"金额范围",meaning:`买入固定奖励适用的金额档。
下限含这个数，上限不含这个数，上限必须更大。`,valueFrom:`一行里前两个框。
占位是 Min、Max。
中间是 ——。`,display:`最多 10 行。
新的一行会把上一行的 Max 带进 Min。
首尾刚好接上不算重叠。`,interaction:`失焦时如果上限不大于下限，提示「金额范围最大值需大于最小值」，框变红。
重叠提示「金额范围不允许重叠」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:`和固定奖励值在同一行。
区块标题是「买入固定奖励配置」。`},{position:"买入固定奖励配置",alsoOn:"",group:"买入固定奖励配置",code:"rewardAmount",name:"固定奖励值",meaning:"命中这个金额档后，每笔成功子单发的固定奖励。",valueFrom:`同一行的第三个框。
单位是 INR。
最小能填 0。`,display:"三个数有一个空着，不能保存，提示「金额范围及奖励金额不能为空」。",interaction:`删除先确认「请确认是否删除」，按钮是「确定」「取消」。
删掉后还要点「保存」才生效。
超过 10 行提示「最多配置10个金额范围」。`,enumText:"",note:"买入、卖出这两块的奖励单位都是 INR。"},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"matchOverTimeAutoCancelDuration",name:"匹配超时自动取消时长",meaning:"挂单超时后再过这么久，系统把挂单改成已取消。",valueFrom:`数字框。
单位是分钟。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"maxDailyUpiTransactions",name:"单日最多发起卖出",meaning:`会员一天最多能发起多少笔卖出。
发起成功就加 1。`,valueFrom:`数字框。
单位是笔。`,display:"页面不另写按哪一天切。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"kycAutoMinAmount",name:"kyc自动上分最小金额",meaning:"低于这个金额时，KYC 自动完成的订单不上分。",valueFrom:`数字框。
框上没有单位。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"kycRelinkMinLimit",name:"更新token检测",meaning:"卖出时如果 token 剩余有效时间小于这个数，系统帮 KYC 续上。",valueFrom:`数字框。
单位是分钟。
最小 1，最大 60。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"kycUnlinkConfirmTimeoutAutoCloseDuration",name:"确认超时自动失败时长",meaning:"KYC 断连并且确认超时超过这个分钟数，订单自动失败，并冻结卖家金额。",valueFrom:`数字框。
单位是分钟。
最小 0，最大 999。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"cancelMatchTimesLimit",name:"当日取消匹配次数限制",meaning:"这个账号当天可以取消挂单的次数。",valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"buyAmountRankBeforeDays",name:"热度金额统计",meaning:`用钱包最近成功买入金额的次数排名，当作热度。
最多看前 5 天。`,valueFrom:`数字框。
单位是天。
最小 1，最大 5。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"splitDivisorListLimit",name:"热度金额取值位数",meaning:"从买入金额次数排名里取前几位，当作预拆参考。",valueFrom:`数字框。
单位是位。
最小能填 1。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"maxSplitCount",name:"最大可拆分数",meaning:"卖出最多能拆成多少笔。",valueFrom:`数字框。
单位是笔。
最小能填 1。`,display:"这一项没有提示。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"compensatingDivisor",name:"预拆单补偿因子",meaning:"热度金额不够、要二次拆单时用的补偿金额。",valueFrom:`数字框。
单位是 INR。
最小能填 1。`,display:"框下蓝字是「存在热度金额不足，进行二次拆单」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"autoFinishTimeoutCount",name:"确认超时自动完单",meaning:"确认超时后自动完单要拉取的次数。",valueFrom:`框前写「拉取」，单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"matchingMaximumCount",name:"自动重新匹配次数",meaning:"卖出订单可以被系统自动放回撮合池的次数。",valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"channelOrderConfirmTimeoutAutoFailTime",name:"通道确认超时自动失败时长",meaning:`通道订单确认超时后，过这么久自动失败。
不填则超时后不自动失败。`,valueFrom:`数字框。
单位是秒。
最小 0，最大 10000000。
占位是 1-10000000。`,display:"0 也能填。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"卖出基础参数",alsoOn:"",group:"卖出参数设置",code:"autoSellFailureCooldownMinutes",name:"自动卖出失败冷却时长",meaning:`自动卖出失败后的冷却时长。
提示写的是卖家连续 3 次收款失败。`,valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"提示原文是「自动卖出时，卖家连续3次收款失败」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"破解APP自动卖出配置",alsoOn:"",group:"卖出参数设置",code:"systemAutoSellEnabled",name:"自动开启卖出时间",meaning:"在这段时间里，符合强制开启破解 APP 的用户，系统自动打开自动卖出。",valueFrom:`开关。
打开后才出现开始、结束时间，格式是时分秒。`,display:`占位是「开始时间」「结束时间」。
开关上没有字。
关掉时不校验时间。`,interaction:`这一块单独保存。
打开后两个时间都要有。
缺开始提示「请选择开始时间」，缺结束提示「请选择结束时间」。
开始晚于结束提示「开始时间不能大于结束时间」，相等可以。
成功提示「设置成功」。`,enumText:"1 开启；0 关闭。",note:`开始是 systemAutoSellStartTime，结束是 systemAutoSellEndTime。
把时间清空再保存，不会把后台原来的时间清掉。
加载失败时出现「加载失败」和「重试」。`},{position:"卖出固定奖励配置",alsoOn:"",group:"卖出固定奖励配置",code:"minAmount",name:"金额范围",meaning:`卖出固定奖励适用的金额档。
下限含这个数，上限不含这个数。`,valueFrom:`一行里前两个框。
占位是 Min、Max。`,display:`规则和买入固定奖励相同。
最多 10 行，首尾相接不算重叠。`,interaction:`失焦校验同一套提示。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"区块标题是「卖出固定奖励配置」。"},{position:"卖出固定奖励配置",alsoOn:"",group:"卖出固定奖励配置",code:"rewardAmount",name:"固定奖励值",meaning:"命中这个金额档后，每笔成功子单发的固定奖励。",valueFrom:`同一行第三个框。
单位是 INR。
最小能填 0。`,display:"空着不能保存。",interaction:"删除确认和买入那一块相同，删完还要点保存。",enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"referrerCommissionRatioWhileBuy",name:"代理1级买入返佣比率",meaning:"蚂蚁会员每笔成功买单，给上级的返佣比例。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"referrerAgainCommissionRatioWhileBuy",name:"代理2级买入返佣比率",meaning:"蚂蚁会员每笔成功买单，给上上级的返佣比例。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"benefitOrderMaxSplitTimes",name:"智能拆单最大拆单数",meaning:"卖出选智能拆分时，挂单最多能拆多少笔。",valueFrom:`数字框。
单位是笔。
最小 0，最大 30。`,display:"",interaction:`如果小于拆单资金范围里撮合笔数的总和，不能保存，提示「智能拆单最大拆单数不能小于拆单资金范围配置的撮合笔数总和」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"quickWithdrawTimeout",name:"挂单失败时效",meaning:`订单超过这个分钟数，系统自动失败母卖单。
这时如果还有进行中的子单，要再看 KYC 是否还连着。`,valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"quickWithdrawKycConnectionTimeout",name:"放款单KYC断连完单",meaning:"买入快捷提现 UPI 或 BANK 之后，KYC 断连超过这个分钟数，子单自动失败。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"referrerCommissionRatioWhileSell",name:"代理1级卖出返佣比率",meaning:"蚂蚁会员每笔成功卖单，给上级的返佣比例。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"referrerAgainCommissionRatioWhileSell",name:"代理2级卖出返佣比率",meaning:"蚂蚁会员每笔成功卖单，给上上级的返佣比例。",valueFrom:`数字框。
单位是 %。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"quickWithdrawMaximumBuyPullTransactions",name:"放款单KYC拉取次数",meaning:"拉取次数到了这个限制，买入订单自动失败。",valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"代理等级买卖返佣配置",alsoOn:"",group:"蚂蚁参数设置",code:"quickWithdrawFailLockOrderTime",name:"延时返回撮合",meaning:"买入快捷提现 UPI 或 BANK 失败后，母单延迟这么久再回撮合池。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"每日单个UPI收款笔数上限",alsoOn:"",group:"蚂蚁参数设置",code:"antLevelGroupType",name:"蚂蚁分组",meaning:"这条上限适用的蚂蚁分组。",valueFrom:"按分组编号换成名称。",display:"对不上时显示编号本身。",interaction:"无点击。",enumText:"1 潜在蚂蚁；2 低度活跃；3 中度活跃；4 高度活跃。",note:"0 未分组不在表里。"},{position:"每日单个UPI收款笔数上限",alsoOn:"",group:"蚂蚁参数设置",code:"limitCount",name:"上限笔数",meaning:"这个分组里，单个 UPI 一天能收多少笔。",valueFrom:`数字框。
最小能填 0。`,display:`默认锁住。
点这一格右边的铅笔才可改。
一次只放开一行。`,interaction:`没有单独的保存。
改完随蚂蚁页底部的「保存」一起提交。
成功后输入框重新锁上。`,enumText:"",note:""},{position:"拆单资金范围配置",alsoOn:"",group:"蚂蚁参数设置",code:"rangeName",name:"名称",meaning:"这个拆单金额区间的名称。",valueFrom:"按返回的名称显示。",display:"页面不写死小额、中额、大额。",interaction:"无点击。",enumText:"",note:""},{position:"拆单资金范围配置",alsoOn:"",group:"蚂蚁参数设置",code:"limitLower",name:"金额区间起点",meaning:"这个资金档的最低金额。",valueFrom:`数字框。
最小能填 0。`,display:`默认锁住。
空的时候占位是 /。
点这一行的铅笔才可改。`,interaction:"随这一行的「保存」提交。",enumText:"",note:"和终点、撮合笔数同一行。"},{position:"拆单资金范围配置",alsoOn:"",group:"蚂蚁参数设置",code:"limitUpper",name:"金额区间终点",meaning:"这个资金档的最高金额。",valueFrom:`数字框。
不能小于起点。`,display:`默认锁住。
空的时候占位是 /。`,interaction:"随这一行的「保存」提交。",enumText:"",note:""},{position:"拆单资金范围配置",alsoOn:"",group:"蚂蚁参数设置",code:"times",name:"撮合笔数",meaning:"这个金额区间要撮合多少笔。",valueFrom:`数字框。
最小能填 0。`,display:`默认锁住。
空的时候占位是 /。`,interaction:`各行笔数加起来不能超过智能拆单最大拆单数。
超过时提示「拆单资金范围配置的撮合笔数总和不能大于智能拆单最大拆单数」。`,enumText:"",note:""},{position:"拆单资金范围配置",alsoOn:"",group:"蚂蚁参数设置",code:"action",name:"操作",meaning:"编辑这一行，或保存这一行。",valueFrom:`铅笔用来放开或锁上这一行。
旁边是「保存」。`,display:"一次只编辑一行。",interaction:`保存前确认「确认是否保存？」，按钮「是」「否」。
和其他行的起点、终点完全一样时，提示「拆单方案配置有误,无法保存!」。
两边都空则不按重复拦。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入界面展示配置",alsoOn:"",group:"蚂蚁参数设置",code:"antSelectedTabCode",name:"蚂蚁用户",meaning:"蚂蚁用户点买入后，先看到哪个买入列表。",valueFrom:"下拉。",display:"占位是「请选择蚂蚁用户首先展示的买入列表界面」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 快捷买入；2 自选列表-安全UPI；3 自选列表-快捷UPI；4 BANK；5 USDT。",note:"区块标题旁的提示是「用户点击买入后，首先展示的买入列表界面」。"},{position:"买入界面展示配置",alsoOn:"",group:"蚂蚁参数设置",code:"nonAntSelectedTabCode",name:"非蚂蚁用户",meaning:"非蚂蚁用户点买入后，先看到哪个买入列表。",valueFrom:`下拉。
选项和蚂蚁用户相同。`,display:"占位是「请选择非蚂蚁用户首先展示的买入列表界面」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 快捷买入；2 自选列表-安全UPI；3 自选列表-快捷UPI；4 BANK；5 USDT。",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"voicePaymentReminderEnabled",name:"到账语音提醒功能",meaning:"到账后要不要语音提醒。",valueFrom:`开关。
开关上没有字。`,display:"打开保存为开启，关掉保存为关闭。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 开启；0 关闭。",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"smsBalance",name:"短信余额",meaning:`对接的短信平台还剩多少钱。
这一项只能看，不能改。`,valueFrom:"数字后面写「元」。",display:"没有数，或者是 0，显示 -1元。",interaction:`无点击。
提示是「对接的第三方短信平台的剩余金额」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"messageBalanceThreshold",name:"短信余额预警",meaning:"短信余额低于这个元数时，右上角消息列表出现预警。",valueFrom:`数字框。
单位是元。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"merchantOrderUncreatedTime",name:"无交易预警时间",meaning:"同一个商户这么久没有买入或卖出，右上角消息列表出现预警。",valueFrom:`数字框。
单位是小时。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"waterValidityDuration",name:"流水有效时长",meaning:"流水还能用来校验的时长。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"这一项没有提示。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"priorityMatchTime",name:"自动配置优先撮合时间",meaning:"自动配置优先撮合用的时长。",valueFrom:`数字框。
单位是秒。
最小能填 0。`,display:"这一项没有提示。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"kycBuyAppealWaterPullTimesLimit",name:"买入申诉完单拉取次数",meaning:`会员发起买入申诉后，只拉这么多次流水。
次数内拉不到，申诉判失败。`,valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"kycSellAppealWaterPullTimesLimit",name:"卖出申诉完单拉取次数",meaning:`会员发起卖出申诉后，只拉这么多次流水。
次数内拉不到，申诉判失败。`,valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"thirdFastRechargeDelayTime",name:"订单超时时间",meaning:`订单从待支付到支付超时的时长。
不能小于收银台过期时间。
快捷订单按这个时间单独算。`,valueFrom:`数字框。
单位是「分」，不是「分钟」。
最小能填 0。`,display:"",interaction:`保存时如果小于收银台过期时间，提示「针对快捷订单的订单超时时间独立计算，该时间不可以小于收银台失效时间」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"tradeRiskMaxAmount",name:"刷单交易风控触发金额",meaning:"同一个 IP 下，买卖账号之间的单点交易达到这个金额，当天这两个会员不能再撮合到对方。",valueFrom:`数字框。
单位是 INR。
最小能填 0。`,display:"提示里的比较是大于等于。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"quickWithdrawConsecutiveUnsuccessfulOrderLimit",name:"KYC放款单连续失败自动退回",meaning:`快捷提现 BANK、UPI、KYC 连续没有成功完结这么多次，订单自动失败并退回彩票端。
只算取消和支付超时。`,valueFrom:`数字框。
单位是次。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"基础参数",alsoOn:"",group:"其他参数配置",code:"kycDisconnectThresholdSeconds",name:"KYC异常断连触发时间",meaning:"KYC 连上之后，过这么久触发异常断连风控。",valueFrom:`数字框。
单位是秒。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"常规金额完单-参数配置",alsoOn:"",group:"其他参数配置",code:"timeRangeAmountMinLimit",name:"常规金额完单金额范围",meaning:`只有落在这个金额范围里的订单，才走常规金额完单。
卖单拆到这个范围时，还会做拆单密度校验。`,valueFrom:`两个框，中间是 —。
单位都是 INR。
占位是 Min、Max。
只能填整数。`,display:`最小不能小于 100，最大不能大于 100000。
两个都要填。`,interaction:`没填提示「请输入常规金额完单金额范围」。
超出范围提示「常规金额完单金额范围最小不能小于100，最大不能大于100000」。
最小值大于最大值提示「起始金额不能大于结束金额」。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:`原表字段名称是「常规金额完单最小金额」。
页面现在要填最小值和最大值。
结束金额的字段是 timeRangeAmountMaxLimit。`},{position:"常规金额完单-参数配置",alsoOn:"",group:"其他参数配置",code:"timeRangeAmountLimit",name:"常规金额完单每日金额限制",meaning:`当天用这种完单方式的金额上限。
超过后不再用。
0 是不限制。`,valueFrom:`数字框。
单位是 INR。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"常规金额完单-参数配置",alsoOn:"",group:"其他参数配置",code:"regularAmountFinishSplitIntervalSeconds",name:"常规金额完单-同金额拆单时差",meaning:"同金额拆单拿来比较的时间差。",valueFrom:`数字框。
单位是秒。
只能填整数。
最小能填 0。`,display:"提示是一张对照表：15 秒内 9.9%，30 秒内 56.7%，45 秒内 87.2%，60 秒内 94.3%，90 秒内 97.9%，120 秒内 98.6%，5 分钟内 100%。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"常规金额完单-参数配置",alsoOn:"",group:"其他参数配置",code:"regularAmountFinishValidSeconds",name:"常规金额完单处理时效",meaning:`流水支付时间减去订单创建时间，落在这个时效里才自动完单。
否则订单失败，冻结卖家金额，并记在常规金额完单日志。
单笔和多笔用同一个时效。`,valueFrom:`数字框。
单位是秒。
只能填整数。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"常规金额完单-参数配置",alsoOn:"",group:"其他参数配置",code:"regularAmountFinishMode",name:"完单模式",meaning:"一笔流水对上几笔同金额进行中订单时，要不要自动完单。",valueFrom:"下拉可多选。",display:`占位是「请选择完单模式」。
不选不能保存。`,interaction:`没选提示「请选择完单模式」。
提示：只选 1流1单，是一笔流水只对一笔。
只选 1流多单，是一笔流水对上多笔。
两个都选就两种都做。
多笔流水同时到账不自动完单。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 1流1单；2 1流多单。",note:"原表没有这一项。"},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"availableMemberTypes",name:"可用会员类型",meaning:`哪些会员类型可以用快速匹配。
一个都不选，则所有会员都不能用。`,valueFrom:"下拉可多选，可以清空。",display:"占位是「请选择可用会员类型」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"memberLevels",name:"可用会员等级",meaning:"哪些会员等级能看到快速匹配。",valueFrom:"下拉可多选，可以清空。",display:`占位是「请选择可用会员等级」。
提示是满足所选等级才显示。`,interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"L0；L1；L2；L3；L4；L5；L6；L7；L8；L9；L10。",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"availableBuyListTypes",name:"可用买入列表",meaning:`快速匹配出现在哪些买入列表。
不选则不显示这个功能。`,valueFrom:"下拉可多选，可以清空。",display:"占位是「请选择可用买入列表」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"OTP-UPI；BANK。",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"lowOrderRate",name:"金额区间单量提示",meaning:"低于这个比例时，前端提示该金额范围单量过低。",valueFrom:`一个数字框。
单位是 %。
最小 0，最大 100。`,display:"不是按每个金额段再填一列。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"otpUpiSmartPageLayout",name:"OTP-UPI买入列表配置",meaning:"OTP-UPI 买入列表用哪种抢单页面。",valueFrom:"下拉，只能选一个。",display:"占位是「请选择OTP-UPI买入列表配置」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 智能抢单+自选；2 智能抢单。",note:`智能抢单+自选可以按范围筛选，能看范围订单，也能一键抢单。
只选智能抢单时，列表只留范围抢单。`},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"bankSmartPageLayout",name:"BANK买入列表配置",meaning:"BANK 买入列表用哪种抢单页面。",valueFrom:`下拉，只能选一个。
选项和 OTP-UPI 相同。`,display:"占位是「请选择BANK买入列表配置」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"1 智能抢单+自选；2 智能抢单。",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"otpUpiAmountRanges",name:"OTP-UPI买入金额范围",meaning:"OTP-UPI 智能抢单用的金额段，可以加多段。",valueFrom:`每一段是最小值 — 最大值。
只能填整数。
最小 100，最大 50000。`,display:`最多 30 段。
点加号增加，点减号直接去掉，没有确认。`,interaction:`某一段没填全，提示「请输入OTP-UPI买入金额范围」。
超出 100 到 50000，提示「买入金额范围最小不能小于100，最大不能大于50000」。
最小值大于最大值，提示「起始金额不能大于结束金额」。
两段的最小和最大完全一样，提示「不同金额范围的最小值和最大值不能完全相同」。
交叉但不完全相同的段，页面不拦。
随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"智能抢单参数配置",alsoOn:"",group:"其他参数配置",code:"bankAmountRanges",name:"BANK买入金额范围",meaning:"BANK 智能抢单用的金额段，可以加多段。",valueFrom:"规则和 OTP-UPI 金额范围相同。",display:"没填全时提示「请输入BANK买入金额范围」。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramAppealWarningCount",name:"申诉订单(买入+卖出)预警",meaning:"申诉中的买入加卖出订单超过这个笔数，TG 机器人发预警。",valueFrom:`数字框。
单位是笔。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"quickWithdrawTelegramNotification",name:"快捷提现订单机器人推送时间",meaning:"到了这个分钟数，TG 机器人推送快捷提现订单。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramMerchantCollectWarningCount",name:"代收订单未回调预警",meaning:"代收订单未回调的数量超过这个笔数，TG 机器人发预警。",valueFrom:`数字框。
单位是笔。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramMerchantPaymentWarningCount",name:"代付订单未回调预警",meaning:"代付订单未回调的数量超过这个笔数，TG 机器人发预警。",valueFrom:`数字框。
单位是笔。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramMatchWarningCount",name:"卖单匹配中预警",meaning:"卖出订单停在匹配中的数量超过这个笔数，TG 机器人发预警。",valueFrom:`数字框。
单位是笔。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramNoCreateOrderWarningTimer",name:"无成交订单预警",meaning:"超过这个分钟数还没有成交订单，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForAirtelTimer",name:"Airtel未拉取到流水预警",meaning:"任一 Airtel 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForFreeChargeTimer",name:"FreeCharge未拉取到流水预警",meaning:"任一 FreeCharge 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForPaytmTimer",name:"Paytm未拉取到流水预警",meaning:"任一 Paytm 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForPhonePeTimer",name:"Phonepe未拉取到流水预警",meaning:"任一 Phonepe 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForMobikwikTimer",name:"Mobikwik未拉取到流水预警",meaning:"任一 Mobikwik 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKeyWaterWarningForSuperMoneyTimer",name:"SuperMoney未拉取到流水预警",meaning:"任一 SuperMoney 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKeyWaterWarningForSliceTimer",name:"Slice未拉取到流水预警",meaning:"任一 Slice 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKeyWaterWarningForFreoTimer",name:"freo未拉取到流水预警",meaning:"任一 freo 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForTwidTimer",name:"TWID未拉取到流水预警",meaning:"任一 TWID 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForNaviTimer",name:"NAVI未拉取到流水预警",meaning:"任一 NAVI 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"TG机器人参数配置",alsoOn:"",group:"其他参数配置",code:"telegramKycWaterWarningForMoneyViewTimer",name:"MoneyView未拉取到流水预警",meaning:"任一 MoneyView 超过这个分钟数还没拉到流水，TG 机器人发预警。",valueFrom:`数字框。
单位是分钟。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a1.count",name:"BUY01",meaning:"填入 UTR 并买入失败达到这个次数。",valueFrom:`风控编号显示成 BUY01。
规则说明列在旁边。`,display:`次数最小能填 0。
这一行只有次数。
金额那一格是横线。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a2.count",name:"BUY02",meaning:"30 分钟内取消达到这个次数，并且买入成功是 0。",valueFrom:`风控编号显示成 BUY02。
规则说明列在旁边。`,display:`次数最小能填 0。
这一行只有次数。
金额那一格是横线。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a3.count",name:"BUY03",meaning:"累计取消达到这个次数，并且平均取消金额大于金额框里的数。",valueFrom:`风控编号显示成 BUY03。
规则说明列在旁边。`,display:`次数最小能填 0。
次数和金额都能填。
金额框上没有单位，规则说明里写的是 INR。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a4.count",name:"BUY04",meaning:`累计取消达到这个次数，并且平均取消金额大于金额框里的数。
页面没有写出和 BUY03、BUY05 的时间窗差别。`,valueFrom:`风控编号显示成 BUY04。
规则说明列在旁边。`,display:`次数最小能填 0。
次数和金额都能填。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a5.count",name:"BUY05",meaning:`累计取消达到这个次数，并且平均取消金额大于金额框里的数。
页面没有写出和 BUY03、BUY04 的时间窗差别。`,valueFrom:`风控编号显示成 BUY05。
规则说明列在旁边。`,display:`次数最小能填 0。
次数和金额都能填。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a6.count",name:"BUY06",meaning:"累计支付超时达到这个笔数，并且平均金额大于金额框里的数。",valueFrom:`风控编号显示成 BUY06。
规则说明列在旁边。`,display:`次数最小能填 0。
次数和金额都能填。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a7.count",name:"BUY07",meaning:"连续取消这么多次之后，又完成一笔小于金额框的订单。",valueFrom:`风控编号显示成 BUY07。
规则说明列在旁边。`,display:`次数最小能填 0。
次数和金额都能填。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控条件",alsoOn:"",group:"风控参数设置",code:"riskConfig.a8.count",name:"BUY08",meaning:"买入实付金额低于平台最低上分金额。",valueFrom:`风控编号显示成 BUY08。
规则说明列在旁边。`,display:`次数最小能填 0。
这一行只有次数。
金额那一格是横线。`,interaction:`随风控页的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控命中规则",alsoOn:"",group:"风控参数设置",code:"buyLimitAmount",name:"买入限额",meaning:"命中买入风控后，买入额度限制到这个数。",valueFrom:`数字框。
单位是 INR。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控命中规则",alsoOn:"",group:"风控参数设置",code:"buyLimitMinuteTimers",name:"限制时长",meaning:"命中后限制持续多久。",valueFrom:`数字框。
单位写成 Min。
最小能填 0。`,display:"",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:""},{position:"买入风控命中规则",alsoOn:"",group:"风控参数设置",code:"disableAccount",name:"禁用账号",meaning:"命中后要不要禁用账号。",valueFrom:`开关。
开关上没有字。`,display:"没有单独确认。",interaction:`没有权限时开关不能点。
打开或关掉后，随风控页的「保存」一起提交。`,enumText:"",note:""},{position:"卖出风控条件（UPI ID）",alsoOn:"",group:"风控参数设置",code:"SELL01",name:"SELL01",meaning:`多少分钟内，因为收款账号异常被取消累计多少次。
期间如果出现成功订单，要重新累计。`,valueFrom:`一行两个框。
列名是「分钟」和「次数」。`,display:"小于 0 再点出输入框，会回到 0。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"分钟是 timeCycle，次数是 triggerTimes。"},{position:"卖出风控条件（UPI ID）",alsoOn:"",group:"风控参数设置",code:"SELL02",name:"SELL02",meaning:`多少分钟内，连续支付超时和已取消完结加起来多少次。
期间如果出现成功订单，要重新连续计算。`,valueFrom:`一行两个框。
列名是「分钟」和「次数」。`,display:"小于 0 再点出输入框，会回到 0。",interaction:`随这一块的「保存」一起提交。
先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「设置成功」。`,enumText:"",note:"次数框如果填了小于 0 的数，失焦时会把同一行的分钟改成 0。"},{position:"卖出风控命中禁用规则",alsoOn:"",group:"风控参数设置",code:"status",name:"首次命中",meaning:"第一次命中后，母单改成撮合超时，并移出撮合池。",valueFrom:"开关上的字是英文 On、Off。",display:`1 是 On，0 是 Off。
没有时长框。`,interaction:`没有单独确认。
没有权限时不能点。
随风控页保存。`,enumText:"",note:"说明原文是「将母订单状态流转为撮合超时，移除撮合池」。"},{position:"卖出风控命中禁用规则",alsoOn:"",group:"风控参数设置",code:"status",name:"二次命中",meaning:"第二次命中后，有进行中子单的母单超时待完结，没有进行中子单的母单直接失败，并限时禁用 UPI。",valueFrom:"开关上的字是英文 On、Off。",display:"旁边另有禁用时长。",interaction:`没有单独确认。
随风控页保存。`,enumText:"",note:"说明原文少了前半个括号：「有进行中子单的母单超时待完结，无进行中子单的母单直接失败） + 限时禁用UPI」。"},{position:"卖出风控命中禁用规则",alsoOn:"",group:"风控参数设置",code:"upiBanDuration",name:"二次命中禁用时长",meaning:"第二次命中时，UPI 禁用多久。",valueFrom:`数字框，后面写「分钟」。
最小能填 0。`,display:"只有二次命中这一行有这个框。",interaction:`小于 0 再点出输入框，会回到 0。
随风控页保存。`,enumText:"",note:""},{position:"卖出风控命中禁用规则",alsoOn:"",group:"风控参数设置",code:"status",name:"三次命中",meaning:"第三次命中后，有进行中子单的母单超时待完结，没有进行中子单的母单直接失败，并禁用 UPI。",valueFrom:"开关上的字是英文 On、Off。",display:"没有时长框。",interaction:`没有单独确认。
随风控页保存。`,enumText:"",note:""},{position:"操作日志列表",alsoOn:"",group:"操作日志",code:"operationTime",name:"操作时间",meaning:"这次改动发生的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`筛选默认是当天。
没选开始提示「请选择开始时间」，没选结束提示「请选择结束时间」。
开始晚于结束提示「开始时间不能大于结束时间」。
点「重置」会回到当天并立刻查询。`,enumText:"",note:""},{position:"操作日志列表",alsoOn:"",group:"操作日志",code:"operationArea",name:"操作区域",meaning:"这次改动落在哪个参数页签。",valueFrom:`1 到 5 显示页签名称。
对不上时显示返回的名称，再没有显示「-」。`,display:"筛选第一项是「全部」。",interaction:"可按操作区域筛选。",enumText:"1 买入参数设置；2 卖出参数设置；3 蚂蚁参数设置；4 其他参数配置；5 风控参数设置。",note:"没有「操作日志」这个区域。"},{position:"操作日志列表",alsoOn:"",group:"操作日志",code:"operationContent",name:"操作内容",meaning:"这条日志记下的变更内容。",valueFrom:"按原文显示，保留换行。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"操作日志列表",alsoOn:"",group:"操作日志",code:"operator",name:"操作人",meaning:"记下这次改动的后台账号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按操作人搜索。
占位是「请输入操作人」。`,enumText:"",note:""},{position:"操作日志列表",alsoOn:"",group:"操作日志",code:"operatorIp",name:"操作IP",meaning:"这次操作使用的 IP。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""}]},{title:"电报群管理",file:"【已核对】电报群管理-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","不是商户群时，绑定商户号显示英文 all。新增和修改成功都提示「添加成功」。","查看群组不能保存。群 Chat ID 只有新增能改。","发送消息是单独弹框，标题「发送消息」，要填消息，按钮是「发送」和「关闭」。原表没有这一项。","原表已另存为「电报群管理-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"群组和通知",code:"groupName",name:"群名称",meaning:"这个电报群的名称。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"可按群名称搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"群组和通知",code:"groupId",name:"群Chat ID",meaning:"这个群的 Chat ID。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`可按 Chat ID 搜索。
编辑时不能改。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"群组和通知",code:"groupType",name:"群类型",meaning:"这个群是内部群还是商户群。",valueFrom:"0 内部群，1 商户群。",display:"对不上或空值显示「-」。",interaction:"可按群类型筛选。",enumText:"0 内部群；1 商户群。",note:""},{position:"列表",alsoOn:"",group:"群组和通知",code:"bindMerchantCodes",name:"绑定商户号",meaning:"这个群绑了哪些商户。",valueFrom:`商户群把商户号用英文逗号连起来。
没有则显示「-」。`,display:"不是商户群时，整格显示英文 all。",interaction:"无点击。",enumText:"",note:"内部群看到的是 all。"},{position:"列表",alsoOn:"",group:"群组和通知",code:"msgTemplateIds",name:"消息模板",meaning:"这个群要推哪些消息。",valueFrom:"按模板编号换成名称，绿色标签并排。",display:"一个都没有时这一格是空的。",interaction:"无点击。",enumText:"",note:"名称按电报消息模板。"},{position:"列表",alsoOn:"",group:"群组和通知",code:"status",name:"状态",meaning:"这个群启用还是禁用。",valueFrom:"1 绿色「启用」，其余红色「禁用」。",display:"空值也是「禁用」。",interaction:`点「启用」或「禁用」才改。
确认是「确认禁用?」或「确认启用?」。
按钮「确定」「取消」。
成功提示「成功」。`,enumText:"1 启用；0 禁用。",note:"问号前面没有空格。"},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"最后改这个群的后台账号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"操作时间",meaning:"这个群最后操作的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"查看、改状态、编辑、删除，或给群发消息。",valueFrom:"查看始终在。",display:"删除是红色。",interaction:`查看打开「查看群组」，不能保存。
编辑打开「修改群组」。
新增打开「添加群组」。
删除先确认「确定要删除吗?」，下面红字「删除后无法恢复请谨慎处理！」。
按钮「确定」「取消」。
成功提示「成功」。
另有「发送消息」。`,enumText:"",note:""}]},{title:"自动交易APP版本配置",file:"【已核对】自动交易APP版本配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。比 APP版本配置 多了银行编码。弹框标题仍写成「APP版本配置」。","原表的「最后更新时间」在页面上是「操作时间」。页面还多了一列「操作人」。","页底配置说明和 APP版本配置 相同。","原表已另存为「自动交易APP版本配置-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
新增、编辑里的银行编码已改。
列表的银行编码、序号本来就一致。`],fields:[{position:"列表",alsoOn:"",group:"版本发布",code:"appName",name:"名称",meaning:"这个版本的名称。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"appVersion",name:"版本号",meaning:"这个安装包的版本号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"description",name:"更新文案",meaning:"这个版本给用户看的更新说明。",valueFrom:"有字就显示，并可以看全文。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"表单占位写的是「请输入备注」。"},{position:"列表",alsoOn:"",group:"版本发布",code:"device",name:"设备类型",meaning:"这个包给安卓还是 iOS。",valueFrom:"1 显示 android，2 显示 ios。",display:"对不上留空。",interaction:"无点击。",enumText:"1 android；2 ios。",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"按编码显示，并可以看全文。",display:`空值留空。
下拉里的选项就是这些编码。`,interaction:"可按银行编码筛选。",enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"版本发布",code:"downloadUrl",name:"下载地址",meaning:"这个版本的下载地址。",valueFrom:`先显示完整地址。
没有完整地址时显示相对路径。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"版本发布",code:"isForcedUpdate",name:"强制更新",meaning:"这个版本是不是必须更新。",valueFrom:`0 是红色「否」。
1 是蓝色「是」。
其余也是蓝色。`,display:"空值是蓝色，没有「是」或「否」。",interaction:"无点击。",enumText:"1 是；0 否。",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:`与用户等级配置「操作人」同一口径。
原表没有这一列。`},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"操作时间",meaning:"这条版本配置上展示的时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:"两边都没有显示「-」。",interaction:"无点击。",enumText:"",note:"原表这一列叫「最后更新时间」。"},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"编辑这条版本配置。",valueFrom:"有权限才出现。",display:"弹框标题仍是「编辑APP版本配置」或「新增APP版本配置」。",interaction:`按钮是「保存」和「取消」。
新增和编辑成功都提示「编辑成功」。`,enumText:"",note:""}]},{title:"运营参数配置",file:"【已核对】运营参数配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。这一页有两个页签：「运营参数配置」「奖励卡配置」。","方案列表里，列名「方案名称」显示的是会员 L1、L2 档位全称。列名「账号标签」显示的是方案名称原文。弹框标题用的是档位全称。","「激活钱包」「实名认证」没有出现在页面上。卖出奖励比例、奖励卡封面已从页面拿掉。","方案里的数字除了最小买入金额不能改，其余可以空着保存。最小卖出金额的红字在点出输入框后会消失，保存也不拦。","方案保存没有成功时，再点「是」也不会再提交，需要刷新页面。","奖励卡新增和编辑保存成功，提示都是「成功」。金额新增固定 100，不能改。","原表已另存为「运营参数配置-字段核定-原表.xlsx」。"],fields:[{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"id",name:"方案ID",meaning:"这个运营方案的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
这一页没有搜索，也没有翻页。`,enumText:"",note:""},{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"schemeTag",name:"方案名称",meaning:`列表这一列的标题是方案名称。
格子里显示的是方案档位。`,valueFrom:`1 显示「会员L1级运营参数配置方案」。
2 显示「会员L2级运营参数配置方案」。`,display:`对不上留空。
查看和编辑弹框的标题也是这句，不是账号标签那一列的文字。`,interaction:"无点击。",enumText:"1 会员L1级运营参数配置方案；2 会员L2级运营参数配置方案。",note:`列名是方案名称。
内容是档位全称。`},{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"schemeName",name:"账号标签",meaning:`列表这一列的标题是账号标签。
格子里是方案名称原文。`,valueFrom:"按原文显示。",display:`空值留空。
查看和编辑弹层顶部，同一段文字写在「账号标签」后面。`,interaction:"弹层里也不能改这段名称。",enumText:"1 激活钱包；2 实名认证。",note:`页面上没有出现「激活钱包」「实名认证」。
那两句在页面里没有用到。`},{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"updateTime",name:"最近修改时间",meaning:"这个方案最近一次改动的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"updateBy",name:"操作人",meaning:"最后改这个方案的后台账号。",valueFrom:"按原文显示。",display:`空值留空。
没有创建人兜底。`,interaction:"无点击。",enumText:"",note:""},{position:"运营参数配置列表",alsoOn:"",group:"方案",code:"action",name:"操作",meaning:"查看或编辑这个方案。",valueFrom:"「查看」打开只读弹框，没有保存按钮。",display:"「编辑」打开数字框。",interaction:`保存前先确认「确认是否保存？」。
按钮是「是」「否」。
成功提示「编辑成功」。
旁边是「取消」。`,enumText:"",note:`保存没有成功时，再点「是」也不会再提交，需要刷新页面。
方案名称和账号标签不会随这次保存改掉。`},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeMaxPurchaseAmount",name:"最大买入金额",meaning:"这个方案允许的最大买入金额。",valueFrom:"查看是数字，后面写 ARB。",display:"编辑是数字框，单位 ARB，最小能填 0。",interaction:`可以空着保存。
页面不另做必填提示。`,enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeMinPurchaseAmount",name:"最小买入金额",meaning:"这个方案允许的最小买入金额。",valueFrom:"查看是数字，后面写 ARB。",display:`编辑框不能改。
框的下限是 100。`,interaction:"不能在这一页改。",enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeMaxSellAmount",name:"最大卖出金额",meaning:"这个方案允许的最大卖出金额。",valueFrom:"查看是数字，后面写 ARB。",display:"编辑是数字框，单位 ARB，最小能填 0。",interaction:"可以空着保存。",enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeMinSellAmount",name:"最小卖出金额",meaning:"这个方案允许的最小卖出金额。",valueFrom:"查看是数字，后面写 ARB。",display:"编辑是数字框，单位 ARB，下限 100。",interaction:`输入时如果不是数字，红字是「请输入数字。
」。
小于 100 时红字是「请输入>=100」。
点到框外红字会消失。
保存不拦这句。`,enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeMaxSellOrderNum",name:"商户/钱包会员同时卖出最多订单数",meaning:"商户会员、钱包会员同时能卖出的最多订单数。",valueFrom:"查看是数字，后面写「笔」。",display:"编辑是数字框，单位「笔」，最小能填 0。",interaction:"可以空着保存。",enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeSalesBonusAmountLimit",name:"卖出奖励金额日限制",meaning:"这个方案一天里卖出奖励金额的上限。",valueFrom:"查看是数字，后面写 ARB。",display:"编辑是数字框，单位 ARB，最小能填 0。",interaction:`可以空着保存。
页面不另写按哪一天切。`,enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeSalesBonusNumLimit",name:"卖出奖励次数日限制",meaning:"这个方案一天里能计入卖出奖励的次数。",valueFrom:"查看是数字，后面写「笔」。",display:"编辑是数字框，单位「笔」，最小能填 0。",interaction:"可以空着保存。",enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeConfirmExpirationTime",name:"确认超时时间",meaning:"确认这一步允许用的时长。买卖子订单状态从确认中到确认超时的时长配置。",valueFrom:"查看是数字，后面写「分钟」。",display:"编辑是数字框，单位「分钟」，最小能填 0。",interaction:`可以空着保存。
页面不写超时之后怎么处理。`,enumText:"",note:""},{position:"方案查看／编辑",alsoOn:"",group:"方案参数",code:"schemeSellMatchingDuration",name:"卖出匹配时长",meaning:"卖出挂单在匹配阶段用的时长。",valueFrom:"查看是数字，后面写「分钟」。",display:"编辑是数字框，单位「分钟」，最小能填 0。",interaction:`可以空着保存。
页面不写从哪一秒开始计。`,enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"title",name:"奖励卡名称",meaning:"奖励卡模板的名称。",valueFrom:"有字就显示，并可以看全名。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"amount",name:"奖励卡金额",meaning:"这张奖励卡模板的金额。",valueFrom:"按原文显示，不补两位小数。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"新增时金额固定 100，而且不能改。"},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"validityType",name:"有效期",meaning:"这张卡从生效后能用多久。",valueFrom:"按文案显示。",display:"对不上或空值显示「-」。",interaction:"无点击。",enumText:"0 不限制；1 7天；2 15天；3 30天。",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"cardType",name:"奖励卡类型",meaning:"这张奖励卡模板的类型。",valueFrom:"按文案显示。",display:"对不上或空值显示「-」。",interaction:"无点击。",enumText:"1 卖出奖励卡。",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"status",name:"状态",meaning:"这张模板启用还是禁用。",valueFrom:"1 是绿色「启用」，其余是红色「禁用」。",display:"空值也是「禁用」。",interaction:"改状态在操作列。",enumText:"1 启用；0 禁用。",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"createTime",name:"创建时间",meaning:"这张模板创建的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"createBy",name:"创建人",meaning:"创建这张模板的后台账号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"updateTime",name:"最后更新时间",meaning:"这张模板最后更新的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"updateBy",name:"最后操作人",meaning:"最后改这张奖励卡模板的后台账号。",valueFrom:"只显示更新人。",display:`空值显示「-」。
没有创建人兜底。`,interaction:"无点击。",enumText:"",note:""},{position:"奖励卡配置列表",alsoOn:"",group:"奖励卡模板",code:"action",name:"操作",meaning:"编辑这张模板，或改启用、禁用。",valueFrom:"「编辑」打开表单。",display:`启用时按钮是红色「禁用」。
禁用时按钮是绿色「启用」。`,interaction:`启用中点下去，确认是「确定禁用吗」。
禁用中点下去，确认是「确定启用吗」。
按钮是「是」「否」。
成功提示「成功」。`,enumText:"",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"title",name:"奖励卡名称",meaning:"表单里的奖励卡名称。",valueFrom:`文本框。
最多 40 个字。
必填。`,display:"新增时是空的。",interaction:"没填提示「请输入奖励卡名称」。",enumText:"",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"amount",name:"奖励卡金额",meaning:"表单里的奖励卡金额。",valueFrom:`数字框。
不能改。`,display:`新增默认 100。
下限是 100，但框是锁住的。`,interaction:`框是空的才会提示「请输入奖励卡金额」。
正常打开时已经是 100。`,enumText:"",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"cardType",name:"奖励卡类型",meaning:"表单里的奖励卡类型。",valueFrom:`下拉。
必填。`,display:"新增时不预选。",interaction:"没选提示「请选择奖励卡类型」。",enumText:"1 卖出奖励卡。",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"activateType",name:"奖励卡激活方式",meaning:"会员怎样让这张卡生效。",valueFrom:`下拉。
必填。`,display:"新增时不预选。",interaction:"没选提示「请选择奖励卡激活方式」。",enumText:"1 添加KYC。",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"validityType",name:"奖励卡有效期",meaning:"表单里的有效期。",valueFrom:`下拉。
必填。`,display:`新增时不预选。
选「不限制」也可以保存。`,interaction:"没选提示「请选择奖励卡有效期」。",enumText:"0 不限制；1 7天；2 15天；3 30天。",note:"列表列名是「有效期」。"},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"effectiveStartTime",name:"奖励卡生效时间",meaning:"这张模板允许生效的开始和结束时间。",valueFrom:`两个时间框，中间是 ~。
带时分秒。
标签前有红星。`,display:`占位分别是「开始时间」「结束时间」。
今天和今天以前不能选。
结束不能早于开始。`,interaction:`两个没选全，提示「请选择奖励卡生效时间」。
快捷日期按钮已关掉。`,enumText:"",note:"结束时间的字段是 effectiveEndTime。"},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"status",name:"状态",meaning:"这张模板启用还是禁用。",valueFrom:"开关上的字是「启用」「禁用」。",display:"新增默认是启用。",interaction:`点一下就换。
保存不另做必填提示。`,enumText:"1 启用；0 禁用。",note:""},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"description",name:"奖励卡说明",meaning:"展示给使用方看的卡说明。",valueFrom:`富文本。
必填。`,display:"占位是「点击输入内容...」。",interaction:"没填提示「请输入奖励卡说明」。",enumText:"",note:"封面图已从页面拿掉。"},{position:"奖励卡新增／编辑",alsoOn:"",group:"表单配置",code:"maxUsageCount",name:"奖励卡使用次数",meaning:"这张卡能使用的次数。",valueFrom:`数字框。
不是必填。
单位是「次」，最小能填 0。`,display:"框下面始终有红字「不填写默认不限制次数」。",interaction:"不填也可以保存。",enumText:"",note:""}]},{title:"配置开关",file:"【已核对】配置开关-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","开关交出来的是开或关，页面却拿它和文字「1」比较，所以确认标题永远是「确定禁用吗」，保存的状态也是禁用。","原表已另存为「配置开关-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"识别",code:"switchId",name:"ID",meaning:"这条开关的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"功能配置",code:"switchName",name:"名称",meaning:"这条开关叫什么。",valueFrom:`编号在页面里有固定名称时，用固定名称。
对不上才用返回的名称。`,display:"空值留空。",interaction:"无点击。",enumText:"",note:"固定名称很多，不逐条抄进枚举。"},{position:"列表",alsoOn:"",group:"功能配置",code:"switchDescription",name:"描述",meaning:"这条开关是干什么的。",valueFrom:`编号在页面里有固定说明时，用固定说明。
对不上才用返回的说明。`,display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"功能配置",code:"status",name:"开关",meaning:"这条功能开着还是关着。",valueFrom:"文字 1 时开关是开的，其余是关的。",display:"点开关不会马上变，要等确认后刷新。",interaction:`确认标题一直是「确定禁用吗」。
按钮是「确定」「取消」。
通过后状态写成禁用。
成功提示「成功」。`,enumText:"",note:"想打开时，确认也是「确定禁用吗」，通过后仍是禁用。"}]},{title:"预警参数配置",file:"【已核对】预警参数配置-字段核定.xlsx",notes:["页面位置和业务分组取自原表。这一页只有这两个数字和保存。","原表已另存为「预警参数配置-字段核定-原表.xlsx」。"],fields:[{position:"配置表单",alsoOn:"",group:"预警条件",code:"warningBalance",name:"商户余额低于",meaning:"商户余额低到多少就做风控标识。",valueFrom:`数字，后面是「元」。
打开时是 0。
空值也会按 0 显示。`,display:`没填提示「请输入商户余额预警参数」。
下面蓝字是「备注：商户列表中的商户余额低于该数值时，会有风控标识;」。`,interaction:"无其他点击。",enumText:"",note:`保存按钮是「保存」。
成功提示「设置成功」。`},{position:"配置表单",alsoOn:"",group:"预警条件",code:"warningConfirmOvertimeNotOperated",name:"确认超时未操作",meaning:"卖方确认超时后，再过多久没操作就做风控标识。",valueFrom:`数字，后面是「分钟」。
打开时是 0。
空值也会按 0 显示。`,display:`没填提示「请输入确认超时警参数」。
下面蓝字是「备注：卖方会员确认超时后，超过该时间数值未有操作动作，会对该订单进行风控标识；」。`,interaction:"无其他点击。",enumText:"",note:"提示里「预警」少了一个「预」。"}]},{title:"代理IP池",file:"代理IP池-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","保存成功没有「成功」一类的提示，只是关掉弹框并刷新。编辑提交时没有带上这条记录的编号。","原表已另存为「代理IP池-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"列表识别",code:"index",name:"序号",meaning:"当前这一页里的行次。",valueFrom:"按当前页从上往下数，从 1 开始。",display:"翻到下一页重新从 1 开始。",interaction:"可按代理 IP、端口、状态、代理提供商、操作时间筛选。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"列表",alsoOn:"",group:"配置与容量",code:"ip",name:"代理IP",meaning:"这条代理的 IP。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"可按代理 IP 搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"配置与容量",code:"port",name:"端口",meaning:"这条代理的端口。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"可按端口搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"配置与容量",code:"status",name:"状态",meaning:"这条代理现在能不能用。",valueFrom:`0 橙色「未启用」，1 绿色「启用」，2 红色「禁用」。
其余也是红色。`,display:"对不上显示编码。",interaction:"可按状态筛选。",enumText:"0 未启用；1 启用；2 禁用。",note:""},{position:"列表",alsoOn:"",group:"配置与容量",code:"proxyProviders",name:"代理提供商",meaning:"这条代理是谁提供的。",valueFrom:"1 显示 oxylabs，2 显示 Bright。",display:"对不上显示编码。",interaction:"可按提供商筛选。",enumText:"1 oxylabs；2 Bright。",note:""},{position:"列表",alsoOn:"",group:"配置与容量",code:"mountMemberCount",name:"挂载成员数量",meaning:"现在挂在这条代理上的成员数。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"配置与容量",code:"mountMemberLimit",name:"挂载成员上限",meaning:"这条代理最多挂多少成员。",valueFrom:"按原文显示。",display:`空值留空。
最小可填 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"createTime",name:"操作时间",meaning:"这条代理上展示的操作时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:"两边都没有，留空，不显示「-」。",interaction:"可按操作时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"operate",name:"操作",meaning:"编辑这条代理。",valueFrom:"有权限才出现。",display:"弹框标题是「新增」或「编辑」。",interaction:`按钮是「保存」和「取消」。
保存成功没有成功提示，弹框关掉并刷新列表。`,enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"表单配置",code:"ip",name:"代理IP",meaning:"表单里的代理 IP。",valueFrom:`文本框。
必填。`,display:"打开时是空的。",interaction:"空着不能保存。",enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"表单配置",code:"port",name:"端口",meaning:"表单里的端口。",valueFrom:`文本框。
必填。`,display:"打开时是空的。",interaction:"空着不能保存。",enumText:"",note:""},{position:"新增／编辑",alsoOn:"",group:"表单配置",code:"status",name:"状态",meaning:"这条代理启用、禁用还是未启用。",valueFrom:`下拉。
必填。`,display:"打开时不预选。",interaction:"空着不能保存。",enumText:"0 未启用；1 启用；2 禁用。",note:""},{position:"新增／编辑",alsoOn:"",group:"表单配置",code:"proxyProviders",name:"代理提供商",meaning:"表单里的提供商。",valueFrom:`下拉。
必填。`,display:"打开时不预选。",interaction:"空着不能保存。",enumText:"1 oxylabs；2 Bright。",note:""},{position:"新增／编辑",alsoOn:"",group:"表单配置",code:"mountMemberLimit",name:"挂载成员上限",meaning:"最多挂多少成员。",valueFrom:`数字，最小 0。
必填。`,display:"打开时是空的。",interaction:"空着不能保存。",enumText:"",note:""}]},{title:"富文本测试",file:"富文本测试-字段核定.xlsx",notes:["页面位置和业务分组取自原表。这一页是测试编辑器，没有保存。","工具栏上还有撤销、加粗、颜色、列表、图片、表格等，原表没有单列。","原表已另存为「富文本测试-字段核定-原表.xlsx」。"],fields:[{position:"正文编辑区",alsoOn:"",group:"编辑内容",code:"content",name:"正文",meaning:"左边正在编辑的内容，右边是效果。",valueFrom:`打开时正文是「请编辑活动内容」。
编辑框占位是「点击输入内容...」。`,display:"右边按富文本把左边的内容再显示一遍。",interaction:`没有保存按钮。
改完只留在这一页。`,enumText:"",note:""},{position:"正文编辑区",alsoOn:"",group:"编辑内容",code:"heading",name:"段落样式",meaning:"编辑器工具栏里的段落样式。",valueFrom:"工具栏上的一项，用来改标题级别。",display:"和字体、字号排在同一条工具栏。",interaction:"点它改当前这段的样式。",enumText:"",note:"工具栏原文是编辑器自带的。"},{position:"正文编辑区",alsoOn:"",group:"编辑内容",code:"font-family",name:"字体",meaning:"编辑器工具栏里的字体。",valueFrom:"工具栏上的一项。",display:"和段落样式、字号在一起。",interaction:"点它改当前文字的字体。",enumText:"",note:""},{position:"正文编辑区",alsoOn:"",group:"编辑内容",code:"font-size",name:"字号",meaning:"编辑器工具栏里的字号。",valueFrom:"工具栏上的一项。",display:"和段落样式、字体在一起。",interaction:"点它改当前文字的字号。",enumText:"",note:""}]},{title:"银行字典",file:"银行字典-字段核定.xlsx",notes:["页面位置和业务分组取自原表。","状态不能在表单里改。新增默认启用。编辑不提交状态。","原表已另存为「银行字典-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
银行名称、表单里的银行code已改。
列表的银行code本来就一致。
状态、操作、更新时间不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"记录识别",code:"id",name:"ID",meaning:"这条银行字典的编号。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`可按银行名称、银行code、ifscCode 搜索。
ifsc 的占位是「请输入ifscCode」。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"银行配置",code:"iconUrl",name:"银行图标",meaning:"银行图标资源。",valueFrom:`有图就显示。
没有图时显示一张占位图。`,display:"点击正式图标可预览大图。",interaction:"无其他点击。",enumText:"",note:"与会员KYC信息「银行图标」同一口径。"},{position:"列表",alsoOn:"",group:"银行配置",code:"bankName",name:"银行名称",meaning:"维护的银行名称。",valueFrom:"有字就显示，并可以看全名。",display:"空值留空。",interaction:"可按银行名称搜索。",enumText:"",note:`不是 IFSC 里拆出来的银行名。
与KYC银行列表 IFSC配置「银行名称」同一口径。`},{position:"列表",alsoOn:"",group:"银行配置",code:"bankCode",name:"银行code",meaning:"接入印度钱包银行的系统编码。",valueFrom:"有字就显示，并可以看全文。",display:"空值留空。",interaction:"可按银行code搜索。",enumText:"",note:`与会员KYC信息「银行编码」同一口径。
列名是「银行code」。`},{position:"列表",alsoOn:"",group:"银行配置",code:"ifscCode",name:"ifscCode",meaning:"这条银行用来校验的 IFSC 样例。",valueFrom:"有字就显示，并可以看全文。",display:"空值留空。",interaction:"可按 ifscCode 搜索。",enumText:"",note:"列名就是 ifscCode。"},{position:"列表",alsoOn:"",group:"维护信息",code:"updateBy",name:"操作人",meaning:"该行配置展示的操作账号。",valueFrom:`先显示更新人。
没有更新人时显示创建人。`,display:"两边都没有，留空，不显示「-」。",interaction:"无点击。",enumText:"",note:"与用户等级配置「操作人」同一口径。"},{position:"列表",alsoOn:"",group:"维护信息",code:"updateTime",name:"更新时间",meaning:"这条银行最后更新的时间。",valueFrom:`先显示更新时间。
没有更新时间时显示创建时间。`,display:"两边都没有，留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"维护信息",code:"status",name:"状态",meaning:"这条银行启用还是禁用。",valueFrom:"0 显示禁用，1 显示启用。",display:"对不上留空。",interaction:"无点击。",enumText:"0 禁用；1 启用。",note:`表单里的状态已注释。
新增仍按启用提交。
编辑不改状态。`},{position:"列表",alsoOn:"",group:"维护信息",code:"action",name:"操作",meaning:"修改或删除这条银行。",valueFrom:"修改按钮上的字是「修改」。",display:"删除是红色。",interaction:`弹框标题是「新增」或「修改」。
按钮是「新增」或「修改」，取消是「关闭」。
成功分别是「添加成功」「修改成功」。
删除先确认「请确认是否删除」，按钮「是」「否」。
成功提示「删除成功」。`,enumText:"",note:""},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"iconUrl",name:"银行logo",meaning:"表单里的银行图标。",valueFrom:`上传图片。
标签是「银行logo」。`,display:"打开时是空的。",interaction:"没上传提示「请选择银行图标」。",enumText:"",note:"列表列名是「银行图标」。"},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"bankName",name:"银行名称",meaning:"维护的银行名称。",valueFrom:`文本框。
必填。`,display:"打开时是空的。",interaction:"没填提示「请输入银行名称」。",enumText:"",note:"与KYC银行列表 IFSC配置「银行名称」同一口径。"},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"bankCode",name:"银行code",meaning:"接入印度钱包银行的系统编码。",valueFrom:`文本框。
必填。`,display:"打开时是空的。",interaction:"没填提示「请输入银行code」。",enumText:"",note:`与会员KYC信息「银行编码」同一口径。
与KYC银行列表「银行编码」同一口径。
本页列名是「银行code」。`},{position:"新增／修改",alsoOn:"",group:"表单配置",code:"ifscCode",name:"ifscCode",meaning:"表单里的 IFSC 样例。",valueFrom:`文本框。
必填。
框下面始终有说明。`,display:"说明是「如“PUNB 0 39aA00”，前4位必须为大小写的英文字母，中间必须是一个0，末尾6位可以是数字或大小写字母」。",interaction:`没填提示「请输入ifscCode」。
页面不按这句说明再拦格式。`,enumText:"",note:""}]}]},{name:"通道管理",pages:[{title:"三方通道",file:"【已核对】三方通道-字段核定.xlsx",notes:["这一页是「三方通道」。页面位置和业务分组取自原表。","列表余额分「我方」「回传」。查看弹框写成「余额」「对方余额」，而且不再做千分位。只有我方余额能上分、下分。","代收、代付区间里，「今日统计」和日限额左边那个数是同一个值。没有分项时开关下面是空的，不像支付通道那样显示「-」。","代付开关的确认文案是「确定开启代付态吗」「确定关闭代付态吗」。","配置的「新增」一直在，不要求列表为空。删除已注释。新增时状态预填关闭，日限额 50000，日限笔数 10。","金额下限、上限的报错文案和字段名对不上，表里按页面原文写了。币种没选时提示「请输入币种」。","是否支持无 UTR 的筛选项和列都已注释，不单列。","统计可按支付类型筛选。打开默认当天，重置后日期清空。页底总计不单列。","原表已另存为「三方通道-字段核定-原表.xlsx」。"],fields:[{position:"主列表",alsoOn:"",group:"通道资料",code:"thirdCode",name:"通道编码",meaning:"这条三方通道的编码。",valueFrom:`列名是「通道」。
标签是「通道编码：」。`,display:`悬停可看三项。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入三方编码」。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"通道资料",code:"thirdName",name:"通道名称",meaning:"这条三方通道的名称。",valueFrom:"标签是「通道名称：」。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入三方名称」。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"通道资料",code:"merchantCode",name:"商户号",meaning:"这条通道接入用的商户号。",valueFrom:"标签是「商户号：」。",display:"空值留空。",interaction:"无点击。",enumText:"",note:`代码字段是 merchantCode。
支付通道那边是 merchantNo。`},{position:"主列表",alsoOn:"",group:"通道资料",code:"dndFlag",name:"状态",meaning:"这条通道的总开关。",valueFrom:`等于 1 时开关是开的。
没有权限时不可点。`,display:"筛选是「启用」「禁用」，占位「请选择状态」。",interaction:`打开确认「确定启用吗」，关闭确认「确定禁用吗」。
成功提示「成功」。`,enumText:"0 禁用；1 启用。",note:`代码字段是 dndFlag。
配置列表的状态也叫这个。`},{position:"主列表",alsoOn:"",group:"通道资料",code:"action",name:"操作",meaning:"查看、编辑，以及代收付配置和统计。",valueFrom:`「操作」里有查看、编辑。
「配置」里有代收付配置、统计数据。
编辑和代收付配置要权限。`,display:"两个下拉都在。",interaction:"查看标题「查看」，编辑标题「编辑」。",enumText:"",note:""},{position:"主列表和查看弹框",alsoOn:"",group:"余额",code:"innerInrBalance",name:"我方余额",meaning:"我方记账的通道余额。",valueFrom:`列表有值用千分位，空值显示 0。
查看弹框按原文，不另做千分位。`,display:`列表标签是「我方」，INR、USDT 各一块。
查看弹框标题是「余额：」。`,interaction:`查看里可以「手动上分」「手动下分」。
金额必须大于 0，备注必填。
上分空着提示「请输入上分金额」，下分空着提示「请输入下分金额」，备注空着提示「请输入备注」。
保存成功提示「成功」。`,enumText:"",note:`原表名称是「通道余额／我方余额」。
对方余额不能在这里改。`},{position:"主列表和查看弹框",alsoOn:"",group:"余额",code:"inrBalance",name:"回传余额",meaning:"对方通道回传的余额。",valueFrom:`列表有值用千分位，空值显示 0。
查看弹框按原文。`,display:`列表标签是「回传」。
查看弹框标题是「对方余额：」。
INR、USDT 各一块。`,interaction:"无上分、下分按钮。",enumText:"",note:"原表名称是「通道余额／回传余额」。"},{position:"代收区间",alsoOn:"",group:"收付区间",code:"collectionStatus",name:"状态",meaning:"代收方向的开关。",valueFrom:`等于字符串 1 时是开的。
没有权限时不可点。`,display:`没有代收分项时，开关下面是空的。
筛选占位「请选择代收状态」。`,interaction:`打开确认「确定开启代收状态吗」，关闭确认「确定关闭代收状态吗」。
成功提示「成功」。`,enumText:"0 禁用；1 启用。",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"singleAmountMin",name:"单笔金额",meaning:"代收分项的单笔金额范围。",valueFrom:"空值按 0。",display:"形态是【下限 - 上限】，后面不写币种。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"todayTradeAmount",name:"日限额",meaning:"代收分项当天已用额度和上限。",valueFrom:"空值按 0。",display:"形态是「当天 / 上限」。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"totalTradeAmount",name:"累计统计",meaning:"代收分项的累计金额。",valueFrom:`空值显示 0。
1000 及以上用 K，100 万及以上用 M，10 亿及以上用 B，更小的保留两位小数。`,display:"每个分项一行。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"todayTradeAmount",name:"今日统计",meaning:"代收分项当天的金额。",valueFrom:"空值按 0。",display:"和日限额左边那个数是同一个值。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"weight",name:"权重",meaning:"这个代收分项的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"todayTradeCount",name:"日限笔数",meaning:"代收分项当天笔数和上限。",valueFrom:"空值按 0。",display:"形态是「当天 / 上限」。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"paymentStatus",name:"状态",meaning:"代付方向的开关。",valueFrom:`等于字符串 1 时是开的。
没有权限时不可点。`,display:"没有代付分项时，开关下面是空的。",interaction:`打开确认「确定开启代付态吗」，关闭确认「确定关闭代付态吗」。
成功提示「成功」。`,enumText:"0 禁用；1 启用。",note:"「代付态」是页面原文。"},{position:"代付区间",alsoOn:"",group:"收付区间",code:"singleAmountMin",name:"单笔金额",meaning:"代付分项的单笔金额范围。",valueFrom:"空值按 0。",display:"形态和代收相同。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"todayTradeAmount",name:"日限额",meaning:"代付分项当天已用额度和上限。",valueFrom:"空值按 0。",display:"形态是「当天 / 上限」。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"totalTradeAmount",name:"累计统计",meaning:"代付分项的累计金额。",valueFrom:`空值显示 0。
1000 及以上用 K，100 万及以上用 M，10 亿及以上用 B，更小的保留两位小数。`,display:"每个分项一行。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"todayTradeAmount",name:"今日统计",meaning:"代付分项当天的金额。",valueFrom:"空值按 0。",display:"和日限额左边那个数是同一个值。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"weight",name:"权重",meaning:"这个代付分项的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"todayTradeCount",name:"日限笔数",meaning:"代付分项当天笔数和上限。",valueFrom:"空值按 0。",display:"形态是「当天 / 上限」。",interaction:"无点击。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"thirdName",name:"三方名称",meaning:"维护通道的名称。",valueFrom:`必填。
查看时不能改。`,display:"编辑回填。",interaction:"没填提示「请输入三方名称」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"thirdCode",name:"三方编码",meaning:"维护通道的编码。",valueFrom:`必填。
编辑和查看时不能改。`,display:"新增可填。",interaction:"没填提示「请输入三方编码」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"apiDomain",name:"网关地址",meaning:"这条通道的网关地址。",valueFrom:`必填。
查看时不能改。
没有地址格式校验。`,display:"代码字段是 apiDomain。",interaction:"没填提示「请输入网关地址」。",enumText:"",note:"支付通道那边的字段名是 domainUrl。"},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"whiteIps",name:"回调IP白名单",meaning:"回调允许使用的 IP。",valueFrom:"不是必填。",display:"占位「请输入回调IP白名单，以逗号‘,’分隔」。",interaction:"无格式校验。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"merchantCode",name:"商户号",meaning:"这条通道的接入商户号。",valueFrom:`必填。
查看时不能改。
编辑可以改。`,display:"编辑回填。",interaction:"没填提示「请输入商户号」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"md5Key",name:"MD5 Key",meaning:"接入用的 MD5 Key。",valueFrom:`不是必填。
查看时不能改。`,display:"标签就是 MD5 Key。",interaction:"空着可以保存。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"publicKey",name:"公钥",meaning:"接入用的公钥。",valueFrom:`不是必填。
查看时不能改。`,display:"按原文显示。",interaction:"空着可以保存。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"privateKey",name:"私钥",meaning:"接入用的私钥。",valueFrom:`不是必填。
查看时不能改。
页面上不遮蔽。`,display:"按原文显示。",interaction:"空着可以保存。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"id",name:"ID",meaning:"这条收付配置的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"channelCode",name:"三方通道编码",meaning:"这条配置自己的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"thirdCode",name:"三方编码",meaning:"这条配置所属通道的编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"weight",name:"权重",meaning:"这条配置的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"singleAmountMin",name:"单笔金额区间",meaning:"这条配置允许的单笔金额范围。",valueFrom:"显示「下限 - 上限」。",display:"空值留空，不补 0。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"dailyAmountLimit",name:"日限额/笔数",meaning:"这条配置的日额度和日笔数。",valueFrom:"显示「额度/笔数」。",display:"-1 会原样出现。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"fixedCost",name:"单笔手续费",meaning:"这条配置的固定单笔费用。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"singleRate",name:"费率",meaning:"这条配置的比例费率。",valueFrom:"数字后面加 %。",display:"空值会变成一个 %。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"dndFlag",name:"状态",meaning:"这条配置是开启还是关闭。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:"无点击。",enumText:"0 关闭；1 开启。",note:`代码字段是 dndFlag。
主列表总开关也叫这个。`},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"updateBy",name:"操作人",meaning:"这条配置上展示的操作账号。",valueFrom:"优先显示 updateBy，没有就用 createBy。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"updateTime",name:"操作时间",meaning:"这条配置最近一次的时间。",valueFrom:"优先显示 updateTime，没有就用 createTime。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"action",name:"操作",meaning:"修改这条配置。",valueFrom:"有权限时出现蓝色「修改」。",display:"删除已注释。",interaction:"点「修改」打开编辑表单。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"receiveMethod",name:"代收类型",meaning:"这条配置的代收类型。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"currencyType",name:"币种",meaning:"这条配置的币种。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:"1 INR；2 USDT。",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"id",name:"ID",meaning:"这条收付配置的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"channelCode",name:"三方通道编码",meaning:"这条配置自己的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"thirdCode",name:"三方编码",meaning:"这条配置所属通道的编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"weight",name:"权重",meaning:"这条配置的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"singleAmountMin",name:"单笔金额区间",meaning:"这条配置允许的单笔金额范围。",valueFrom:"显示「下限 - 上限」。",display:"空值留空，不补 0。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"dailyAmountLimit",name:"日限额/笔数",meaning:"这条配置的日额度和日笔数。",valueFrom:"显示「额度/笔数」。",display:"-1 会原样出现。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"fixedCost",name:"单笔手续费",meaning:"这条配置的固定单笔费用。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"singleRate",name:"费率",meaning:"这条配置的比例费率。",valueFrom:"数字后面加 %。",display:"空值会变成一个 %。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"dndFlag",name:"状态",meaning:"这条配置是开启还是关闭。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:"无点击。",enumText:"0 关闭；1 开启。",note:`代码字段是 dndFlag。
主列表总开关也叫这个。`},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"updateBy",name:"操作人",meaning:"这条配置上展示的操作账号。",valueFrom:"优先显示 updateBy，没有就用 createBy。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"updateTime",name:"操作时间",meaning:"这条配置最近一次的时间。",valueFrom:"优先显示 updateTime，没有就用 createTime。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"action",name:"操作",meaning:"修改这条配置。",valueFrom:"有权限时出现蓝色「修改」。",display:"删除已注释。",interaction:"点「修改」打开编辑表单。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"receiveMethod",name:"代付类型",meaning:"这条配置的代付类型。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"currencyType",name:"币种",meaning:"这条配置的币种。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:"1 INR；2 USDT。",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"weight",name:"权重",meaning:"设置这条配置的权重。",valueFrom:`数字，最小 0。
必填。`,display:"填 0 过不了。",interaction:"没填提示「请输入权重」。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"singleAmountMin",name:"单笔金额区间",meaning:"设置单笔金额的下限和上限。",valueFrom:`下限最小 1，上限必须大于下限。
必填。`,display:"新增预填 1 到 50000。",interaction:`下限空着或是 0，提示「请输入蚂蚁会员每笔成功卖单对上级的返佣比例」。
上限空着提示「请选择蚂蚁会员每笔成功买单对上上级的返佣比例」。`,enumText:"",note:"这两句提示是页面原文，和金额区间的名称对不上。"},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"dailyAmountLimit",name:"日限额",meaning:"设置每天的额度上限。",valueFrom:`整数，最小 -1。
不是必填。`,display:`新增预填 50000。
输入框下写着「当值为-1时表示不限制」。`,interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"dailyCountLimit",name:"日限笔数",meaning:"设置每天的笔数上限。",valueFrom:`整数，最小 -1。
不是必填。`,display:`新增预填 10。
下面同样写「当值为-1时表示不限制」。`,interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"channelCode",name:"三方通道编码",meaning:"设置这条配置自己的通道编码。",valueFrom:`文本。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"fixedCost",name:"单笔手续费",meaning:"设置固定单笔费用。",valueFrom:`数字，最小 0。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"singleRate",name:"费率",meaning:"设置比例费率。",valueFrom:`数字，最小 0，后面是 %。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"dndFlag",name:"状态",meaning:"设置这条配置开启还是关闭。",valueFrom:"必填。",display:"新增预填「关闭」。",interaction:"没选提示「请选择状态」。",enumText:"0 关闭；1 开启。",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"receiveMethod",name:"代收类型",meaning:"选择这条配置的代收类型。",valueFrom:`必填。
编辑时不能改。`,display:"新增要选。",interaction:"没选提示「请选择代收类型」。",enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"currencyType",name:"币种",meaning:"选择这条配置的币种。",valueFrom:`必填。
编辑时不能改。`,display:"新增要选。",interaction:"没选提示「请输入币种」。",enumText:"1 INR；2 USDT。",note:"提示写的是「请输入」，控件是下拉。"},{position:"代收新增／修改",alsoOn:"",group:"收付配置表单",code:"cashPageExpireTime",name:"收银台过期时间",meaning:"收银台可用多久。",valueFrom:`数字，最小 0，后面单位是「秒」。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"weight",name:"权重",meaning:"设置这条配置的权重。",valueFrom:`数字，最小 0。
必填。`,display:"填 0 过不了。",interaction:"没填提示「请输入权重」。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"singleAmountMin",name:"单笔金额区间",meaning:"设置单笔金额的下限和上限。",valueFrom:`下限最小 1，上限必须大于下限。
必填。`,display:"新增预填 1 到 50000。",interaction:`下限空着或是 0，提示「请输入对统计好的买入金额次数排名取前N位作为预拆参考」。
上限空着提示「请选择最大可拆分数」。`,enumText:"",note:"这两句提示是页面原文，和金额区间的名称对不上。"},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"dailyAmountLimit",name:"日限额",meaning:"设置每天的额度上限。",valueFrom:`整数，最小 -1。
不是必填。`,display:`新增预填 50000。
输入框下写着「当值为-1时表示不限制」。`,interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"dailyCountLimit",name:"日限笔数",meaning:"设置每天的笔数上限。",valueFrom:`整数，最小 -1。
不是必填。`,display:`新增预填 10。
下面同样写「当值为-1时表示不限制」。`,interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"channelCode",name:"三方通道编码",meaning:"设置这条配置自己的通道编码。",valueFrom:`文本。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"fixedCost",name:"单笔手续费",meaning:"设置固定单笔费用。",valueFrom:`数字，最小 0。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"singleRate",name:"费率",meaning:"设置比例费率。",valueFrom:`数字，最小 0，后面是 %。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"dndFlag",name:"状态",meaning:"设置这条配置开启还是关闭。",valueFrom:"必填。",display:"新增预填「关闭」。",interaction:"没选提示「请选择状态」。",enumText:"0 关闭；1 开启。",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"receiveMethod",name:"代付类型",meaning:"选择这条配置的代付类型。",valueFrom:`必填。
编辑时不能改。`,display:"新增要选。",interaction:"没选提示「请选择代付类型」。",enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"currencyType",name:"币种",meaning:"选择这条配置的币种。",valueFrom:`必填。
编辑时不能改。`,display:"新增要选。",interaction:"没选提示「请输入币种」。",enumText:"1 INR；2 USDT。",note:"提示写的是「请输入」，控件是下拉。"},{position:"代付新增／修改",alsoOn:"",group:"收付配置表单",code:"cashPageExpireTime",name:"收银台过期时间",meaning:"收银台可用多久。",valueFrom:`数字，最小 0，后面单位是「秒」。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"index",name:"序号",meaning:"当前这一页里的行次。",valueFrom:"按当前这一页的行次，从 1 开始。",display:"换页重新从 1 计。",interaction:"无点击。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"statDate",name:"日期",meaning:"这一行统计归属的日期。",valueFrom:"按原文显示。",display:`打开时默认当天。
重置后日期被清空。
筛选项没有标题。`,interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"totalActualAmount",name:"代收金额",meaning:"这一行的代收金额。",valueFrom:`千分位。
空值显示 0。`,display:"页底「总计」按 UPI、银行卡、USDT、总计四行，红色，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"totalOrderCount",name:"代收笔数",meaning:"这一行的代收笔数。",valueFrom:`千分位。
空值显示 0。`,display:"页底同样四行，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"thirdCode",name:"通道编码",meaning:"这一行归属的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
打开弹框时已经带上当前通道。`,interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"receiveMethod",name:"支付类型",meaning:"这一行的支付方式。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:`无点击。
可筛选，占位「请选择支付类型」。`,enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"totalFee",name:"代收费用",meaning:"这一行的代收费用。",valueFrom:`千分位。
空值显示 0。`,display:"页底同样四行，不单列。",interaction:"无点击。",enumText:"",note:""}]},{title:"支付通道",file:"【已核对】支付通道-字段核定.xlsx",notes:["这一页是「支付通道」。页面位置和业务分组取自原表。","通道列里有通道编码、通道名称、商户号。","列表余额第三行是 USDT-BSC，查看弹框写成 USDT-TSC。","总开关确认是「确定启用吗／确定禁用吗」。代收、代付开关文案不同。代付那句是「确定开启代付态吗」「确定关闭代付态吗」。","配置列表为空才出现「新增」。已有记录只有「修改」。删除已注释。","代收、代付配置保存时，金额下限和上限的报错文案和字段名对不上，表里按页面原文写了。","网络汇率原表没有。只有代收配置写了网络协议，编辑和查看才出现。新增不出现。","统计弹框默认最近 7 天，没有重置。页底总计不单列。","弹框按钮：新增是「创建」，编辑是「修改」，取消是「关闭」。成功分别是「添加成功」「编辑成功」。配置保存成功是「添加成功」或「修改成功」。","原表已另存为「支付通道-字段核定-原表.xlsx」。"],fields:[{position:"主列表",alsoOn:"",group:"通道资料",code:"thirdCode",name:"通道编码",meaning:"这条支付通道的编码。",valueFrom:`列名是「通道」。
这一项的标签是「通道编码：」。`,display:`悬停可看编码、名称、商户号。
空值留空。`,interaction:`无点击。
可搜索，占位「请输入三方编码」。`,enumText:"",note:"和通道名称、商户号在同一列。"},{position:"主列表",alsoOn:"",group:"通道资料",code:"thirdName",name:"通道名称",meaning:"这条支付通道的名称。",valueFrom:"标签是「通道名称：」。",display:"空值留空。",interaction:`无点击。
可搜索，占位「请输入三方名称」。`,enumText:"",note:"和通道编码在同一列。"},{position:"主列表",alsoOn:"",group:"通道资料",code:"merchantNo",name:"商户号",meaning:"这条通道接入用的商户号。",valueFrom:"标签是「商户号：」。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"和通道编码在同一列。"},{position:"主列表",alsoOn:"",group:"通道资料",code:"status",name:"状态",meaning:"这条通道的总开关。",valueFrom:`等于 1 时开关是开的，其余是关的。
没有权限时开关不可点。`,display:"筛选文案是「启用」「禁用」，占位「请选择状态」。",interaction:`打开时确认「确定启用吗」，关闭时确认「确定禁用吗」。
按钮是「确定」「取消」。
成功提示「成功」。`,enumText:"筛选：0 禁用；1 启用。",note:"代收、代付开关的确认文案另写。"},{position:"主列表",alsoOn:"",group:"通道资料",code:"action",name:"操作",meaning:"查看、编辑，以及代收付配置和统计。",valueFrom:`「操作」里有查看、编辑。
编辑要权限。
「配置」里有代收付配置、统计数据。
代收付配置要权限。`,display:"两个下拉都在。",interaction:`查看、编辑打开同一个弹框。
查看标题「查看」，编辑标题「编辑」。
配置打开全屏的代收付配置或统计数据。`,enumText:"",note:""},{position:"主列表和查看弹框",alsoOn:"",group:"余额",code:"thirdMerchantBalance",name:"通道余额",meaning:"按币种或网络展示的通道余额。",valueFrom:"有值用千分位，空值显示 0。",display:`列表三行：INR、USDT-TRX、USDT-BSC。
查看弹框第三行写成 USDT-TSC，用的仍是 BSC 那个余额。`,interaction:`无点击。
只在查看弹框出现这三行，新增和编辑不出现。`,enumText:"",note:"列表和查看的第三行标签不一致。"},{position:"代收区间",alsoOn:"",group:"收付区间",code:"payStatus",name:"状态",meaning:"代收方向的开关。",valueFrom:`等于字符串 1 时是开的。
没有权限时不可点。`,display:`没有分项时下面显示「-」。
筛选占位「请选择代收状态」，选项「启用」「禁用」。`,interaction:`打开确认「确定开启代收状态吗」，关闭确认「确定关闭代收状态吗」。
成功提示「成功」。`,enumText:"0 禁用；1 启用。",note:"和总开关、配置里的「开启／关闭」不是同一套文案。"},{position:"代收区间",alsoOn:"",group:"收付区间",code:"minimumAmount",name:"单笔金额",meaning:"代收这一侧的单笔金额范围。",valueFrom:`每个分项两行。
空值按 0。`,display:"一行是【下限 - 上限】INR，一行是【下限 - 上限】USDT。",interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"todayOrderAmount",name:"日限额",meaning:"代收这一侧当天已用额度和上限。",valueFrom:"空值按 0。",display:`形态是「当天 / 上限」。
INR、USDT 各一行。`,interaction:"无点击。",enumText:"",note:""},{position:"代收区间",alsoOn:"",group:"收付区间",code:"allOrderAmount",name:"累计统计",meaning:"代收这一侧的累计金额。",valueFrom:`空值显示 0。
1000 及以上用 K，100 万及以上用 M，10 亿及以上用 B，更小的保留两位小数。`,display:"INR、USDT 各一行。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"paymentStatus",name:"状态",meaning:"代付方向的开关。",valueFrom:`等于字符串 1 时是开的。
没有权限时不可点。`,display:`没有分项时下面显示「-」。
筛选占位「请选择代付状态」。`,interaction:`打开确认「确定开启代付态吗」，关闭确认「确定关闭代付态吗」。
成功提示「成功」。`,enumText:"0 禁用；1 启用。",note:"「代付态」少了一个字，是页面原文。"},{position:"代付区间",alsoOn:"",group:"收付区间",code:"minimumAmount",name:"单笔金额",meaning:"代付这一侧的单笔金额范围。",valueFrom:`每个分项两行。
空值按 0。`,display:"一行 INR，一行 USDT，形态和代收相同。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"todayOrderAmount",name:"日限额",meaning:"代付这一侧当天已用额度和上限。",valueFrom:"空值按 0。",display:"形态是「当天 / 上限」。",interaction:"无点击。",enumText:"",note:""},{position:"代付区间",alsoOn:"",group:"收付区间",code:"allOrderAmount",name:"累计统计",meaning:"代付这一侧的累计金额。",valueFrom:`空值显示 0。
1000 及以上用 K，100 万及以上用 M，10 亿及以上用 B，更小的保留两位小数。`,display:"INR、USDT 各一行。",interaction:"无点击。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"thirdName",name:"三方名称",meaning:"维护通道的名称。",valueFrom:`必填。
查看时不能改。`,display:"编辑回填。",interaction:"没填提示「请输入三方名称」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"thirdCode",name:"三方编码",meaning:"维护通道的编码。",valueFrom:`必填。
编辑和查看时不能改。`,display:"新增可填。",interaction:"没填提示「请输入三方编码」。",enumText:"",note:"和配置里的三方通道编码不是同一个输入框。"},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"domainUrl",name:"网关地址",meaning:"这条通道的网关地址。",valueFrom:`必填。
查看时不能改。
没有地址格式校验。`,display:"按原文保存。",interaction:"没填提示「请输入网关地址」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"whiteIps",name:"回调IP白名单",meaning:"回调允许使用的 IP。",valueFrom:`不是必填。
多行文本。`,display:"占位「请输入回调IP白名单，以逗号‘,’分隔」。",interaction:"无格式校验。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"merchantNo",name:"商户号",meaning:"这条通道的接入商户号。",valueFrom:`必填。
查看时不能改。`,display:"编辑回填。",interaction:"没填提示「请输入商户号」。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"md5Key",name:"MD5 Key",meaning:"接入用的 MD5 Key。",valueFrom:`不是必填。
查看时不能改。`,display:"标签就是 MD5 Key。",interaction:"空着可以保存。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"publicKey",name:"公钥",meaning:"接入用的公钥。",valueFrom:`不是必填。
查看时不能改。`,display:"按原文显示。",interaction:"空着可以保存。",enumText:"",note:""},{position:"新增／编辑／查看",alsoOn:"",group:"接入资料",code:"privateKey",name:"私钥",meaning:"接入用的私钥。",valueFrom:`不是必填。
查看时不能改。
页面上不遮蔽。`,display:"按原文显示。",interaction:"空着可以保存。",enumText:"",note:""},{position:"编辑／查看",alsoOn:"",group:"接入资料",code:"networkExchangeRate",name:"网络汇率",meaning:"1 USDT 按该网络可兑换多少 ARB。",valueFrom:`两位小数，最小 0。
只有代收配置里写了网络协议才出现。`,display:`输入框前面是「1 USDT =」，后面是 ARB。
BEP20 的标签写成 BNB，其余用协议编码。
提示「填 0 表示该网络不开放，客户端不展示该网络」。`,interaction:`编辑时每个出现的网络都要填。
空着提示「请输入{网络}汇率」。
超出 0 到 99999999.99 提示「{网络}汇率需在 0 ~ 99999999.99 之间」。
查看时不能改。
新增不出现。`,enumText:"",note:"原表没有这一项。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"id",name:"ID",meaning:"这条收付配置的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"channelCode",name:"三方通道编码",meaning:"这条配置自己的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:"和「三方编码」分列。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"thirdCode",name:"三方编码",meaning:"这条配置所属通道的编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:"和主列表里的通道编码是同一个编码。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"weight",name:"权重",meaning:"这条配置的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"minimumAmount",name:"单笔金额区间",meaning:"这条配置允许的单笔金额范围。",valueFrom:`分两行，INR 和 USDT 各一行。
空值按 0。`,display:"形态是「下限 - 上限」。",interaction:"无点击。",enumText:"",note:"代码列用的是上限字段。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"dailyLimitAmount",name:"日限额/笔数",meaning:"这条配置的日额度和日笔数。",valueFrom:`分两行。
每行是额度/笔数。
空值按 0。`,display:"INR、USDT 各一行。",interaction:"无点击。",enumText:"",note:"表单里额度和笔数分开填。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"singleOrderCost",name:"单笔手续费",meaning:"这条配置的固定单笔费用。",valueFrom:`只显示 INR 这一行。
空值按 0。`,display:"USDT 那一行已注释，页面上看不到。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"rate",name:"费率",meaning:"这条配置的比例费率。",valueFrom:`只显示 INR，后面加 %。
空值显示 0%。`,display:"USDT 费率已注释。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"status",name:"状态",meaning:"这条配置是开启还是关闭。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:"无点击。",enumText:"0 关闭；1 开启。",note:"和主列表开关的「启用／禁用」不是同一套文案。"},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"updateBy",name:"操作人",meaning:"这条配置上展示的操作账号。",valueFrom:"优先显示 updateBy，没有就用 createBy。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"updateTime",name:"操作时间",meaning:"这条配置最近一次的时间。",valueFrom:"优先显示 updateTime，没有就用 createTime。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代收配置列表",alsoOn:"",group:"收付配置明细",code:"action",name:"操作",meaning:"修改这条配置。",valueFrom:"有权限时出现蓝色「修改」。",display:"删除已注释，页面上没有。",interaction:"点「修改」打开编辑表单。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"id",name:"ID",meaning:"这条收付配置的内部标识。",valueFrom:"列表直接显示。",display:"按原文显示。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"channelCode",name:"三方通道编码",meaning:"这条配置自己的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:"和「三方编码」分列。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"thirdCode",name:"三方编码",meaning:"这条配置所属通道的编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:"和主列表里的通道编码是同一个编码。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"weight",name:"权重",meaning:"这条配置的权重。",valueFrom:"按原文显示。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"minimumAmount",name:"单笔金额区间",meaning:"这条配置允许的单笔金额范围。",valueFrom:`分两行，INR 和 USDT 各一行。
空值按 0。`,display:"形态是「下限 - 上限」。",interaction:"无点击。",enumText:"",note:"代码列用的是上限字段。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"dailyLimitAmount",name:"日限额/笔数",meaning:"这条配置的日额度和日笔数。",valueFrom:`分两行。
每行是额度/笔数。
空值按 0。`,display:"INR、USDT 各一行。",interaction:"无点击。",enumText:"",note:"表单里额度和笔数分开填。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"singleOrderCost",name:"单笔手续费",meaning:"这条配置的固定单笔费用。",valueFrom:`只显示 INR 这一行。
空值按 0。`,display:"USDT 那一行已注释，页面上看不到。",interaction:"无点击。",enumText:"",note:"代付配置和代收配置的列表显示相同。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"rate",name:"费率",meaning:"这条配置的比例费率。",valueFrom:`只显示 INR，后面加 %。
空值显示 0%。`,display:"USDT 费率已注释。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"status",name:"状态",meaning:"这条配置是开启还是关闭。",valueFrom:"按返回值显示文案。",display:"对不上时格子留空。",interaction:"无点击。",enumText:"0 关闭；1 开启。",note:"和主列表开关的「启用／禁用」不是同一套文案。"},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"updateBy",name:"操作人",meaning:"这条配置上展示的操作账号。",valueFrom:"优先显示 updateBy，没有就用 createBy。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"updateTime",name:"操作时间",meaning:"这条配置最近一次的时间。",valueFrom:"优先显示 updateTime，没有就用 createTime。",display:"两边都空就留空。",interaction:"无点击。",enumText:"",note:""},{position:"代付配置列表",alsoOn:"",group:"收付配置明细",code:"action",name:"操作",meaning:"修改这条配置。",valueFrom:"有权限时出现蓝色「修改」。",display:"删除已注释，页面上没有。",interaction:"点「修改」打开编辑表单。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"weight",name:"权重",meaning:"设置这条配置的权重。",valueFrom:`数字，最小 0。
必填。`,display:`新增时是空的。
填 0 也过不了。`,interaction:"没填提示「请输入权重」。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"minimumAmount",name:"单笔金额区间",meaning:"设置单笔金额的下限和上限。",valueFrom:`下限最小 1，上限必须大于下限。
必填。`,display:"新增预填 1 到 50000。",interaction:`下限空着或是 0，提示「请输入蚂蚁会员每笔成功卖单对上级的返佣比例」。
上限空着提示「请选择蚂蚁会员每笔成功买单对上上级的返佣比例」。`,enumText:"",note:"这两句提示是页面原文，和金额区间的名称对不上。"},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"dailyLimitAmount",name:"日限额",meaning:"设置这条代收配置每天的额度上限。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"dailyLimitCount",name:"日限笔数",meaning:"设置这条代收配置每天的笔数上限。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"channelCode",name:"三方通道编码",meaning:"设置这条配置自己的通道编码。",valueFrom:`文本。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"singleOrderCost",name:"单笔手续费",meaning:"设置固定单笔费用。",valueFrom:`数字，最小 0。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"rate",name:"费率",meaning:"设置比例费率。",valueFrom:`数字，最小 0，输入框后面是 %。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"status",name:"状态",meaning:"设置这条配置开启还是关闭。",valueFrom:"必填。",display:"新增预填「开启」。",interaction:"没选提示「请选择状态」。",enumText:"0 关闭；1 开启。",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"networkProtocol",name:"网络协议",meaning:"这条配置可用的 USDT 网络。",valueFrom:`可多选。
必填。`,display:`标题是 USDT。
回填时按英文逗号拆开。`,interaction:`没选提示「请选择网络协议」。
保存时再拼成英文逗号。`,enumText:"TRC20 显示 TRON；ERC20 显示 Ethereum；BEP20 显示 BNB Smart Chain。",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"usdtMinimumAmount",name:"USDT／单笔金额区间",meaning:"USDT 单独的单笔金额上下限。",valueFrom:`下限最小 1，上限必须大于下限。
未标必填。`,display:"新增时是空的。",interaction:"空着可以保存。",enumText:"",note:"和上面的金额区间分开。"},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"usdtDailyLimitAmount",name:"USDT／日限额",meaning:"USDT 单独的日额度。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代收修改",alsoOn:"",group:"收付配置表单",code:"usdtDailyLimitCount",name:"USDT／日限笔数",meaning:"USDT 单独的日笔数。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"weight",name:"权重",meaning:"设置这条配置的权重。",valueFrom:`数字，最小 0。
必填。`,display:`新增时是空的。
填 0 也过不了。`,interaction:"没填提示「请输入权重」。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"minimumAmount",name:"单笔金额区间",meaning:"设置单笔金额的下限和上限。",valueFrom:`下限最小 1，上限必须大于下限。
必填。`,display:"新增预填 1 到 50000。",interaction:`下限空着或是 0，提示「请输入对统计好的买入金额次数排名取前N位作为预拆参考」。
上限空着提示「请选择最大可拆分数」。`,enumText:"",note:"这两句提示是页面原文，和金额区间的名称对不上。"},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"dailyLimitAmount",name:"日限额",meaning:"设置这条代付配置每天的额度上限。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"dailyLimitCount",name:"日限笔数",meaning:"设置这条代付配置每天的笔数上限。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"channelCode",name:"三方通道编码",meaning:"设置这条配置自己的通道编码。",valueFrom:`文本。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"singleOrderCost",name:"单笔手续费",meaning:"设置固定单笔费用。",valueFrom:`数字，最小 0。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"rate",name:"费率",meaning:"设置比例费率。",valueFrom:`数字，最小 0，输入框后面是 %。
不是必填。`,display:"空着可以保存。",interaction:"无点击。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"status",name:"状态",meaning:"设置这条配置开启还是关闭。",valueFrom:"必填。",display:"新增预填「开启」。",interaction:"没选提示「请选择状态」。",enumText:"0 关闭；1 开启。",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"networkProtocol",name:"网络协议",meaning:"这条配置可用的 USDT 网络。",valueFrom:`可多选。
必填。`,display:`标题是 USDT。
回填时按英文逗号拆开。`,interaction:`没选提示「请选择网络协议」。
保存时再拼成英文逗号。`,enumText:"TRC20 显示 TRON；ERC20 显示 Ethereum；BEP20 显示 BNB Smart Chain。",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"usdtMinimumAmount",name:"USDT／单笔金额区间",meaning:"USDT 单独的单笔金额上下限。",valueFrom:`下限最小 1，上限必须大于下限。
未标必填。`,display:"新增时是空的。",interaction:"空着可以保存。",enumText:"",note:"和上面的金额区间分开。"},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"usdtDailyLimitAmount",name:"USDT／日限额",meaning:"USDT 单独的日额度。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"代付修改",alsoOn:"",group:"收付配置表单",code:"usdtDailyLimitCount",name:"USDT／日限笔数",meaning:"USDT 单独的日笔数。",valueFrom:`整数，最小 0。
不是必填。`,display:"新增预填 0。",interaction:"无单独的空值提示。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"index",name:"序号",meaning:"当前这一页里的行次。",valueFrom:"按当前表格的行次，从 1 开始。",display:"这个弹框不分页。",interaction:"无点击。",enumText:"",note:"与封控用户列表「序号」同一口径。"},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"reportDate",name:"日期",meaning:"这一行统计归属的日期。",valueFrom:"按原文显示。",display:`打开时默认最近 7 天到当天。
没有重置。
结束日期空着会提示「请选择时间」。`,interaction:`无点击。
可按日期筛选。`,enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"collectionMoney",name:"代收金额",meaning:"这一行的代收金额。",valueFrom:`千分位。
空值显示 0。`,display:"页底红色「总计」不单列。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"collectionCount",name:"代收笔数",meaning:"这一行的代收笔数。",valueFrom:`千分位。
空值显示 0。`,display:"页底总计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"paymentMoney",name:"代付金额",meaning:"这一行的代付金额。",valueFrom:`千分位。
空值显示 0。`,display:"页底总计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"统计数据弹框",alsoOn:"",group:"统计数据",code:"paymentCount",name:"代付笔数",meaning:"这一行的代付笔数。",valueFrom:`千分位。
空值显示 0。`,display:"页底总计不单列。",interaction:"无点击。",enumText:"",note:""}]},{title:"通道代收",file:"【已核对】通道代收-字段核定.xlsx",notes:["这一页是「通道代收」。页面位置和业务分组取自原表。","平台订单号和通道订单号在同一列，列名是「订单号」，行内标签是「平台」「通道」。","会员 ID 不是纯数字时，格子是空的，也不能点。","订单金额、实际金额、流水金额、回调金额，0 和空都显示「-」。费用列不这样处理。","订单状态是处理中、成功、失败。回调状态是未回调、已回调。和商户代收的回调状态不是同一套。","订单时间打开时默认当天。回调时间、账变时间打开时是空的。重置后都会清空。","页底本页合计和总计不单列，落在订单金额、实际金额、费用上。","有导出。确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每日 23:50 到 00:10 会提示避开这个时段。","原表已另存为「通道代收-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
「通道」改成撮合「通道订单号」。
列表和回调日志的回调时间改成 USDT 买入订单同句。
回调状态本页是未回调、已回调，没有改成 USDT 的回调结果。
订单金额、实际金额、订单状态、平台单号不是这四块里的同一字段，没有改。`],fields:[{position:"主列表",alsoOn:"",group:"订单标识",code:"thirdCode",name:"通道编码",meaning:"这笔代收使用的通道编码。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:`无点击。
筛选是下拉，占位「通道编码」，选项来自三方通道列表。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"订单标识",code:"buyerId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"只有全是数字时才显示。",display:"不是纯数字时，这一格是空的。",interaction:`点击全屏打开会员详情。
没有复制。`,enumText:"",note:`与会员列表「会员ID」同一口径。
代码字段是 buyerId。`},{position:"主列表",alsoOn:"",group:"订单标识",code:"platformOrderNo",name:"平台",meaning:"这笔代收的平台订单号。展示买入订单号。",valueFrom:`有单号才显示。
标签是「平台：」。`,display:`空值这一行是空的。
悬停可看平台号和通道号。`,interaction:`收款方式是 UPI 时，点击进入买入订单。
是 USDT 时进入 USDT 买入订单。
银行卡点了不跳。
可搜索，占位「平台订单号」。`,enumText:"",note:`和通道单号在同一列，列名是「订单号」。
原表写成「订单号／平台」。`},{position:"主列表",alsoOn:"",group:"订单标识",code:"thirdOrderNo",name:"通道",meaning:"这笔代收的三方通道订单号。",valueFrom:"标签是「通道：」。",display:"空值留空。",interaction:`这一行不能点。
可搜索，占位「通道订单号」。`,enumText:"",note:`和平台单号在同一列。
原表写成「订单号／通道」。
与撮合「通道订单号」同一口径。`},{position:"主列表",alsoOn:"",group:"金额及费用",code:"orderAmount",name:"订单金额",meaning:"这笔代收记录的订单金额。",valueFrom:"按原文显示。",display:`空值或 0 显示「-」。
页底本页合计、总计含这一列，不单列。`,interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"金额及费用",code:"actualAmount",name:"实际金额",meaning:"这笔代收记录的实际金额。",valueFrom:"按原文显示。",display:`空值或 0 显示「-」。
页底合计含这一列，不单列。`,interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"金额及费用",code:"buyerKycAmount",name:"流水金额",meaning:"这笔代收记录的流水金额。",valueFrom:"按原文显示。",display:"空值或 0 显示「-」。",interaction:"无点击。",enumText:"",note:"该字段没有值，不知道作何使用，待确认？？"},{position:"主列表",alsoOn:"",group:"金额及费用",code:"callbackAmount",name:"回调金额",meaning:"这笔代收记录的通道系统回调金额。",valueFrom:"按原文显示。",display:"空值或 0 显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"金额及费用",code:"cost",name:"费用",meaning:"这笔代收记录的费用。费率在三方通道页面配置。",valueFrom:`按原文显示。
页面没有把空值改成「-」。`,display:"页底合计含这一列，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"状态及时间",code:"createTime",name:"订单时间",meaning:"这笔代收订单生成的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"状态及时间",code:"orderStatus",name:"订单状态",meaning:"这笔代收的处理状态。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值留空。`,interaction:`无点击。
可筛选，占位「请选择订单状态」。`,enumText:"1 处理中；2 成功；3 失败。",note:""},{position:"主列表",alsoOn:"",group:"状态及时间",code:"orderFlag",name:"订单标识",meaning:"这笔代收是怎么成功或失败的。",valueFrom:"有值才显示对应文案。",display:`1 到 4 是绿色，其余有值是红色。
空值显示「-」。
对不上时显示原值。`,interaction:`无点击。
可筛选，占位「请选择订单标识」。`,enumText:"1 通过回调成功；2 拉取到买方UTR自动成功；3 人工操作成功；4 确认超时时自动查询成功；5 支付超时失败；6 买家取消；7 确认超时自动取消；8 人工操作失败；9 低于KYC最低金额失败。",note:""},{position:"主列表",alsoOn:"",group:"状态及时间",code:"callbackTime",name:"回调时间",meaning:"这一笔订单的三方代收付通道返回的回调时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`无点击。
可按回调时间筛选。
打开时这项是空的。`,enumText:"",note:"与USDT买入订单「回调时间」同一口径。"},{position:"主列表",alsoOn:"",group:"状态及时间",code:"callbackStatus",name:"回调状态",meaning:"这笔代收有没有回调。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值留空。`,interaction:`无点击。
可筛选，占位「请选择回调状态」。`,enumText:"0 未回调；1 已回调。",note:"和商户代收那套回调状态不是同一套。"},{position:"主列表",alsoOn:"",group:"状态及时间",code:"accountChangeTime",name:"账变时间",meaning:"这笔代收关联的账变时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`无点击。
可按账变时间筛选。
打开时这项是空的。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"状态及时间",code:"action",name:"操作",meaning:"查看这笔订单的通道系统回调日志。",valueFrom:"每行都有蓝色「回调日志」。",display:"删除已注释。",interaction:"点击全屏打开回调日志，带上平台订单号。",enumText:"",note:""},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"platformOrderNo",name:"平台订单号",meaning:"这条回调日志的平台订单号。展示买入订单号",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"validCallback",name:"是否有效回调",meaning:"这次回调算不算有效。",valueFrom:"按返回值显示文案。",display:`0 是红色，其余是绿色。
空值是一个绿色空标签。`,interaction:"无点击。",enumText:"0 无效回调；1 有效回调。",note:""},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"handleResult",name:"处理结果",meaning:"后台处理这次回调的结果。",valueFrom:"有值才显示对应文案，并可悬停。",display:`空值显示「-」。
对不上时显示原值。`,interaction:"无点击。",enumText:"1 回调内容为空；2 回调方IP地址不在白名单内；3 回调签名错误；4 回调订单不存在；5 回调参数校验失败；6 回调订单状态为处理中；7 回调订单状态变更为成功；8 回调订单状态变更为失败；9 回调订单状态未变更；10 回调订单状态已是成功；11 回调订单状态已经完结；12 回调处理异常；13 回调参数解密失败；14 非成功状态不处理；15 回调订单金额低于KYC最低上分金额；16 超出允许回调的时间范围。",note:""},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"handleDuration",name:"处理耗时(ms)",meaning:"处理这次回调用了多久。",valueFrom:"按原文显示，单位写在列名里。",display:"空值留空。",interaction:"无点击。",enumText:"",note:"列名是「处理耗时(ms)」。"},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"returnContent",name:"返回内容",meaning:"处理回调后返回的内容。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"callbackTime",name:"回调时间",meaning:"这一笔订单的三方代收付通道返回的回调时间。",valueFrom:"按原文显示。",display:`空值留空。
这一列没有改成「-」。`,interaction:"无点击。",enumText:"",note:`和列表上的回调时间分列。
与USDT买入订单「回调时间」同一口径。`},{position:"回调日志弹框",alsoOn:"",group:"回调日志",code:"callbackContent",name:"回调内容",meaning:"这次回调收到的内容。",valueFrom:"按原文显示。",display:`悬停可看全文。
空值留空。`,interaction:"无点击。",enumText:"",note:""}]},{title:"通道账变",file:"【已核对】通道账变-字段核定.xlsx",notes:["这一页是「通道账变」。页面位置和业务分组取自原表。","「通道名称」这一列显示的是通道编码。搜索框也叫通道名称。","三列金额按原文显示，不带货币符号，也不补两位小数。页底合计不单列。","会员 ID 的搜索已注释，列表也没有这一列。","账变时间打开时默认当天，重置后清空。","有导出。确认「确定导出吗？」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」。每日 23:50 到 00:10 会提示避开这个时段。","原表已另存为「通道账变-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
通道订单号改成撮合同句。
平台订单号、通道名称、账变金额、账变时间、备注、操作人不是这四块里的同一字段，没有改。`],fields:[{position:"主列表",alsoOn:"",group:"通道和单据",code:"thirdOrderNo",name:"通道订单号",meaning:"三方代收付通道侧的代收订单号。",valueFrom:`按原文显示。
页面没有再补「-」。
示例：C261014052900009933`,display:"空值留空。",interaction:`无点击。
可搜索，占位「通道订单号」。`,enumText:"",note:"与撮合「通道订单号」同一口径。"},{position:"主列表",alsoOn:"",group:"通道和单据",code:"platformOrderNo",name:"平台订单号",meaning:"这笔账变关联的平台侧单号。（显示买入订单号）",valueFrom:`按原文显示。
示例：MR2026101410595808306`,display:"空值留空。",interaction:`无点击。
可搜索，占位「平台订单号」。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"通道和单据",code:"thirdCode",name:"通道名称",meaning:"这笔账变归属的通道。",valueFrom:"格子里显示的是通道编码。",display:"空值留空。",interaction:`无点击。
搜索占位也是「通道名称」，搜的是编码。`,enumText:"",note:"列名是通道名称，内容是编码。"},{position:"主列表",alsoOn:"",group:"通道和单据",code:"changeType",name:"类型",meaning:"这笔通道额度变化的帐变类型。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:`无点击。
可筛选，占位「请选择类型」。`,enumText:"1 代收；2 代收费用；3 代付；4 代付费用；5 手动上分；6 手动下分。",note:""},{position:"主列表",alsoOn:"",group:"通道和单据",code:"receiveType",name:"支付类型",meaning:"这笔账变关联的支付方式。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:`无点击。
本页不能按支付类型筛选。`,enumText:"1 UPI；2 银行卡；3 USDT。",note:""},{position:"主列表",alsoOn:"",group:"通道和单据",code:"currencyType",name:"币种",meaning:"这笔账变记账的币种。",valueFrom:"按返回值显示文案。",display:`对不上时显示原值。
空值显示「-」。`,interaction:"无点击。",enumText:"1 INR；2 USDT。",note:""},{position:"主列表",alsoOn:"",group:"余额变化",code:"beforeChange",name:"账变前余额",meaning:"这笔变更前的通道余额。",valueFrom:`按返回原文显示。
页面没有再做小数位。`,display:"页底有本页合计和总计，不单列。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"余额变化",code:"changeAmount",name:"账变金额",meaning:"这次通道额度的变动金额。",valueFrom:"按返回原文显示，正负号保留。",display:"页底合计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"余额变化",code:"afterChange",name:"账变后额度",meaning:"这笔变更后页面上的额度。",valueFrom:`按返回原文显示。
列名是「账变后额度」。`,display:"页底合计不单列。",interaction:"无点击。",enumText:"",note:""},{position:"主列表",alsoOn:"",group:"记录信息",code:"changeTime",name:"账变时间",meaning:"这笔通道账变的时间。",valueFrom:"按原文显示。",display:"空值留空。",interaction:`无点击。
打开页面时默认筛当天。
点重置后这项被清空。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"记录信息",code:"remark",name:"备注",meaning:"这笔通道账变上的说明。",valueFrom:"有值才显示，并可以悬停看全文。",display:"空值显示「-」。",interaction:`无点击。
可搜索，占位「请输入备注」。`,enumText:"",note:""},{position:"主列表",alsoOn:"",group:"记录信息",code:"operateBy",name:"操作人",meaning:"这笔通道账变上的操作账号。",valueFrom:"有值才显示，并可以悬停看全文。",display:`空值显示「-」。
不写成 system。`,interaction:"无点击。",enumText:"",note:""}]}]},{name:"风控管理",pages:[{title:"UPI ID风控日志",file:"UPI ID风控日志-字段核定.xlsx",notes:["这一页是「UPI ID风控日志」。页面位置和业务分组取自原表。","打开时风控时间默认当天。重置后清空。","页面上「关联超时母单数」「关联剩余金额」排在「禁用时限」前面。核定表按原表顺序。","操作已注释，页面上看不到。","导出先确认「确定导出吗？」，按钮「确定」「取消」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导。","原表已另存为「UPI ID风控日志-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"会员标识",code:"memberId",name:"卖家ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击卖家ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。
可按卖家ID筛选。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"有内容才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按 UPI ID 筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员KYC信息「UPI ID」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"有编码才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按银行编码筛选，下拉是编码本身。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"风控规则",code:"riskControlRuleNo",name:"风控编码",meaning:"这条日志命中的规则编号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"可筛选，选项只有 SELL01、SELL02。",enumText:"SELL01；SELL02。",note:""},{position:"列表",alsoOn:"",group:"风控规则",code:"punishRuleNo",name:"风控内容",meaning:"这条日志做了哪一种处置。",valueFrom:"有内容才显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"可筛选。",enumText:"HANDLE_MATCH_POOL_ORDER 超时关联母单；BAN_UPI 禁用UPI。",note:""},{position:"列表",alsoOn:"",group:"风控规则",code:"riskControlTime",name:"风控时间",meaning:"触发风控的时间。",valueFrom:"按原文显示。",display:`空值留空，不补「-」。
打开页面时筛选默认当天。
重置后清空。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"风控规则",code:"banDuration",name:"禁用时限",meaning:"这条 UPI 被限制多久。",valueFrom:`空值显示「-」。
0 和负数显示「永久封禁」。`,display:`大于 0 时按秒换算。
有小时才写小时，有分钟才写分钟，秒一直写。`,interaction:"无点击。",enumText:"",note:`页面上这一列排在关联母单两列后面。
核定表按原表顺序。`},{position:"列表",alsoOn:"",group:"订单影响",code:"countOfC2cOrder",name:"关联超时母单数",meaning:"这条风控带上的超时母单数量。",valueFrom:"按原文显示。",display:`空值留空。
0 显示 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"订单影响",code:"remainingAmountOfC2cOrder",name:"关联剩余金额",meaning:"关联母单上还剩的金额。",valueFrom:"按原文显示，没有改成两位小数。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""}]},{title:"会员黑名单",file:"【已核对】会员黑名单-字段核定.xlsx",notes:["原表没有「页面位置」。这 15 个字段都在会员黑名单列表上，所以页面位置写「列表」。业务分组取自原表。原表其余内容只作参考。","序号是当前页从 1 开始的行次，换页重新从 1 数。会员类型这一页只有内部商户会员、外部商户会员、钱包会员。状态、买入状态、卖出状态都是 0 禁用、1 启用。","移出黑名单要确认。说明是「移出后，会员将自动恢复所有账号权限！」。确认后提示「成功」。原表已另存为「会员黑名单-字段核定-原表.xlsx」。","会员ID、商户名称、商户会员ID、会员账号、会员分组、会员类型、实名、状态、买入状态、卖出状态的字段理解，已按已核定的会员列表同一字段同步。商户名称对应会员列表的「来源商户」，状态对应「账号状态」。操作人、操作时间、操作、备注、序号没有可直接套用的既有定义，仍按本页写法。"],fields:[{position:"列表",alsoOn:"",group:"会员和商户",code:"memberId",name:"会员ID",meaning:"钱包侧会员标识。由会员注册时系统按照一定规则生成。",valueFrom:"列表直接显示返回的会员ID。",display:"按原文显示。空值这一格是空的。",interaction:"无点击，不能复制。可按会员ID搜索，提示是「请输入会员ID」。",enumText:"",note:"这里的会员ID不能打开会员详情。"},{position:"列表",alsoOn:"",group:"会员和商户",code:"merchantName",name:"商户名称",meaning:"会员注册或首次进入时所属的商户名称。",valueFrom:"列表直接显示返回的商户名称。",display:"按原文显示。空值这一格是空的。",interaction:"无点击。可按商户筛选，提示是「请选择商户」，下拉可以搜索，选项是商户名称。",enumText:"",note:"与会员列表「来源商户」同一字段。本页列名是「商户名称」。"},{position:"列表",alsoOn:"",group:"会员和商户",code:"merchantMemberId",name:"商户会员ID",meaning:"商户侧会员标识。",valueFrom:"列表直接显示返回的商户会员ID。",display:"有值时悬停可看全文。空值显示「-」。",interaction:"有值时可复制，提示 copy success。可按商户会员ID搜索，提示是「请输入商户会员ID」。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"会员和商户",code:"memberAccount",name:"会员账号",meaning:`会员登录所用账号。
账号必须为印度手机号码。
其他非手机号样式的为系统自动生成的快捷会员。（ARUPI 通道支持商户会员不注册钱包会员完成钱包侧的撮合交易）`,valueFrom:"列表直接显示返回的账号。",display:"按原文显示。有值时悬停可看全文。空值这一格是空的。",interaction:"无点击，不能复制。可按会员账号搜索，提示是「请输入会员账号」。",enumText:"",note:"和会员ID是两列。"},{position:"列表",alsoOn:"",group:"会员和商户",code:"memberGroup",name:"会员分组",meaning:`会员所属分组。
新会员默认为默认分组。
分组标签通过配置的交易累计金额和次数进行触发。`,valueFrom:"用分组名单里的编号换成分组名称。页面不写死分组。",display:"对得上就显示分组名称。对不上或空，这一格是空的。",interaction:"无点击。不能按分组筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"会员和商户",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:"按返回值显示对应文案。这一页只收下面三种。",display:"1、2、3 显示对应文案。0 或其他值这一格是空的。",interaction:"无点击。不能按会员类型筛选。",enumText:`1 内部商户会员
2 外部商户会员
3 钱包会员`,note:"字段理解与会员列表同一口径。本页列表只展示其中三种：内部商户会员、外部商户会员、钱包会员。"},{position:"列表",alsoOn:"",group:"会员和商户",code:"realName",name:"实名",meaning:"会员通过三方实名后显示会员姓名。",valueFrom:"列表直接显示返回的姓名，页面没有做遮蔽。",display:"按原文显示。空值这一格是空的。",interaction:"无点击。不能按实名搜索。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态和处理",code:"status",name:"状态",meaning:`会员账号的启用状态。
与买入、卖出开关分开显示。`,valueFrom:"按返回值显示启用或禁用。",display:"0 红色「禁用」，1 绿色「启用」。不是这两个值时，没有对应文案。",interaction:"无点击。不能按状态筛选。",enumText:`0 禁用
1 启用`,note:`这是账号状态，和后面的买入状态、卖出状态各是一列。
与会员列表「账号状态」同一字段。本页列名是「状态」。`},{position:"列表",alsoOn:"",group:"状态和处理",code:"buyStatus",name:"买入状态",meaning:`会员买入能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:"按返回值显示启用或禁用。",display:"0 红色「禁用」，1 绿色「启用」。不是这两个值时，没有对应文案。",interaction:"无点击。不能按买入状态筛选。",enumText:`0 禁用
1 启用`,note:""},{position:"列表",alsoOn:"",group:"状态和处理",code:"sellStatus",name:"卖出状态",meaning:`会员卖出能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:"按返回值显示启用或禁用。",display:"0 红色「禁用」，1 绿色「启用」。不是这两个值时，没有对应文案。",interaction:"无点击。不能按卖出状态筛选。",enumText:`0 禁用
1 启用`,note:""},{position:"列表",alsoOn:"",group:"状态和处理",code:"operator",name:"操作人",meaning:"这条黑名单记录上的操作人。",valueFrom:"列表直接显示返回的操作人。页面不区分是第一次加入还是最近一次维护。",display:"按原文显示。空值这一格是空的。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态和处理",code:"opTime",name:"操作时间",meaning:"这条黑名单记录上的操作时间。",valueFrom:"列表直接显示返回的时间，页面不再改格式。",display:"按原文显示。空值这一格是空的。",interaction:"无点击。这一页没有时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"状态和处理",code:"action",name:"操作",meaning:"把这条记录移出黑名单。",valueFrom:"这一列是行上的按钮。",display:"按钮文案是「移出黑名单」。",interaction:"点击后先确认。标题「是否确认移出？」。说明「移出后，会员将自动恢复所有账号权限！」。按钮是「是」「否」。确认后提示「成功」。",enumText:"",note:"确认时不用填备注。"},{position:"列表",alsoOn:"",group:"备注",code:"remark",name:"备注",meaning:"这条黑名单记录上的备注。",valueFrom:"列表直接显示返回的备注。",display:"按原文显示。有值时悬停可看全文。空值这一格是空的。",interaction:"无点击。不能按备注搜索，这一页也不能改备注。",enumText:"",note:""}]},{title:"异常断连日志",file:"【已核对】异常断连日志-字段核定.xlsx",notes:["这一页是「异常断连日志」。页面位置和业务分组取自原表。","UPI ID、KYC ID、手机号是「KYC信息」这一列里的三行。","打开时记录时间默认当天。重置后清空。","页面上用户等级排在会员类型前面，银行编码排在订单金额后面。核定表按原表顺序。","断连原因筛选已注释。操作已注释。","导出先确认「确定导出吗？」，按钮「确定」「取消」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导。","原表已另存为「异常断连日志-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
会员类型、用户等级、KYC ID、订单号、订单金额已改。
会员ID、UPI ID、银行编码、手机号本来就一致。
备注不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击会员ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。
可按会员ID筛选。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:"有类型才显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"页面上没有会员类型筛选。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:`与智能拆单挂单列表「会员类型」同一口径。
与会员列表「会员类型」同一口径。`},{position:"列表",alsoOn:"",group:"会员标识",code:"level",name:"用户等级",meaning:`系统记录的会员等级。
用户等级配置模块可新增和配置升级条件，会员满足条件后系统会自动更新等级。`,valueFrom:"数字前面加 L。",display:`0 显示 L0。
没有等级时格子是「L」。`,interaction:"无点击。",enumText:"",note:"与会员列表「用户等级」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"有编码才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按银行编码筛选，下拉是编码本身。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"关联订单",code:"buyOrderNo",name:"订单号",meaning:"买卖双方撮合成功后，系统会生成一个买入订单号。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:`列名是「订单号」，读的是 buyOrderNo。
与撮合「买入订单号」同一口径。`},{position:"列表",alsoOn:"",group:"关联订单",code:"orderAmount",name:"订单金额",meaning:"这一笔撮合的订单金额。",valueFrom:"有值才按两位小数显示，不带币种符号。",display:`空值显示「-」。
0 显示 0.00。`,interaction:"无点击。",enumText:"",note:"与买入订单、撮合「订单金额」同一口径。"},{position:"列表复合列",alsoOn:"",group:"KYC信息",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"和 KYC ID、手机号写在同一列。",display:"这一行空值显示「-」。",interaction:`可按 UPI ID 筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:`与会员KYC信息「UPI ID」同一口径。
三行都在列表「KYC信息」这一列。`},{position:"列表复合列",alsoOn:"",group:"KYC信息",code:"kycId",name:"KYC ID",meaning:"会员成功添加每一个收款方式时，系统按照一定规则生成的唯一标识码。",valueFrom:"和 UPI ID、手机号写在同一列。",display:"空值显示「-」。",interaction:`旁边图标复制，成功提示 copy success。
无其他点击。`,enumText:"",note:`三行都在列表「KYC信息」这一列。
与会员收款列表「KYC ID」同一口径。`},{position:"列表复合列",alsoOn:"",group:"KYC信息",code:"phoneNumber",name:"手机号",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:`和 UPI ID、KYC ID 写在同一列。
行首写「手机号」。`,display:"空值显示「-」。",interaction:`旁边图标复制，成功提示 copy success。
页面上没有手机号筛选。`,enumText:"",note:`与会员KYC信息「手机号」同一口径。
三行都在列表「KYC信息」这一列。`},{position:"列表",alsoOn:"",group:"断连记录",code:"lastConnectTime",name:"KYC连接时间",meaning:"这次 KYC 连接显示的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"断连记录",code:"keepAliveTime",name:"KYC连接时长(秒)",meaning:"这次连接保持了多少秒。",valueFrom:"按原文显示，列名已带「秒」。",display:`空值显示「-」。
0 显示 0。`,interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"断连记录",code:"createTime",name:"记录时间",meaning:"这条异常记录写下的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时筛选默认当天。
重置后清空。`,interaction:`可按记录时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"断连记录",code:"changeReason",name:"断连原因",meaning:"系统给这次断连标的原因。",valueFrom:"有原因才显示文案，并可悬停。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"断连原因的筛选已注释，列表不能按它筛。",enumText:"1 买入申诉；2 更换KYC（快提订单）；3 卖出申诉；4 继续撮合；5 发起卖出；6 Link KYC；7 买入确认到账；8 买入快提订单；9 添加KYC；10 买入失败申诉（快提订单）；11 同手机买卖互顶；12 KYC断连（流水异常）；13 KYC断连（流水空数据）；14 KYC断连（30分钟无操作）；15 KYC断连（人工禁用UPI）；20 自动续Token；21 KYC断连（系统风控）；22 KYC断连（Token失效）；23 KYC断连（Token刷新失败）；24 KYC断连（买方kyc断连）；26 买入失败申诉（ARUPI）；27 外部卖出订单，拉取卖方KYC流水；28 内部-卖方解禁UPI，连接KYC；30 会员自助解冻。",note:`原表样例只写了几条断连原因。
页面上这套原因更多。`},{position:"列表",alsoOn:"",group:"备注",code:"remark",name:"备注",meaning:"这条断连记录上的补充说明。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""}]},{title:"用户解禁日志",file:"【已核对】用户解禁日志-字段核定.xlsx",notes:["这一页是「用户解禁日志」。页面位置和业务分组取自原表。","打开时发起时间默认当天，解禁时间是空的。重置后两段时间都清空。","来源商户这一列显示商户编码。下拉没有装上商户。","操作已注释，页面上看不到。","导出先确认「确定导出吗？」，按钮「确定」「取消」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导。","原表已另存为「用户解禁日志-字段核定-原表.xlsx」。"],fields:[{position:"列表",alsoOn:"",group:"会员标识",code:"sellMemberId",name:"卖家ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击卖家ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。
可按卖家ID筛选。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"有内容才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按 UPI ID 筛选。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员KYC信息「UPI ID」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"有编码才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按银行编码筛选，下拉是编码本身。
旁边图标复制，成功提示 copy success。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"来源商户",code:"merchantCode",name:"来源商户",meaning:"这条记录上的来源商户。",valueFrom:"列表显示的是商户编码。",display:"空值显示「-」。",interaction:`筛选标题是「来源商户」。
下拉没有装上商户。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"转款验证与解禁",code:"unbanAmount",name:"验证转款金额",meaning:"解禁验证记下的转款金额。该金额由系统自动生成给会员，用于后期拉取到流水交易金额的核对标准。",valueFrom:"按原文显示，没有改成两位小数。",display:"空值留空。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"转款验证与解禁",code:"createTime",name:"发起时间",meaning:"这次解禁验证发起的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时筛选默认当天。
重置后清空。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"转款验证与解禁",code:"unbanTime",name:"解禁时间",meaning:"这条记录上的解禁时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时这个时间筛选是空的。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"转款验证与解禁",code:"status",name:"是否解禁成功",meaning:"这次解禁成没成功。",valueFrom:"等于 1 显示「是」，其余显示「否」。",display:"空值也显示「否」。",interaction:"可筛选，选项是「是」「否」。",enumText:"1 是；其余 否。",note:""},{position:"列表",alsoOn:"",group:"备注",code:"remark",name:"备注",meaning:"这条解禁记录上的补充说明。",valueFrom:"有字才显示，并可悬停。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""}]},{title:"自动开启卖出日志",file:"【已核对】自动开启卖出日志-字段核定.xlsx",notes:["这一页是「自动开启卖出日志」。页面位置和业务分组取自原表。","自动开启时间打开时是空的，不是当天。","导出先确认「确定导出吗？」，按钮「确定」「取消」。成功提示「请求成功，前往导出列表查看，请勿重复操作。」每天 23:50 到 00:10 不能导，提示「请避开每日23:50-00:10的时间段进行导出操作」。","原表已另存为「自动开启卖出日志-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
会员类型、手机号码已改。
会员ID、UPI ID、银行编码本来就一致。
创建时间、累计金额、成功金额不是这四块里的同一字段，没有改。`],fields:[{position:"列表",alsoOn:"",group:"会员标识",code:"memberId",name:"会员ID",meaning:`钱包侧会员标识。
由会员注册时系统按照一定规则生成。`,valueFrom:"有会员ID才显示。",display:"空值显示「-」。",interaction:`点击会员ID打开全屏会员详情。
旁边图标复制，成功提示 copy success。
可按会员ID筛选。`,enumText:"",note:"与会员列表「会员ID」同一口径。"},{position:"列表",alsoOn:"",group:"会员标识",code:"memberType",name:"会员类型",meaning:`会员的业务身份类型。
与「用户类型」筛选用的是同一套枚举。每个枚举值的具体来源看业务文档。`,valueFrom:"有类型才显示文案。",display:`空值显示「-」。
对不上时显示编码。`,interaction:"可筛选。",enumText:"1 内部商户会员；2 外部商户会员；3 钱包会员；4 蚂蚁会员；5 快捷会员；6 NPC会员。",note:`与智能拆单挂单列表「会员类型」同一口径。
与会员列表「会员类型」同一口径。`},{position:"列表",alsoOn:"",group:"会员标识",code:"phoneNumber",name:"手机号码",meaning:`该银行或 KYC 收款方式关联的手机号。
与会员资料里的手机号不是同一个对象。`,valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按手机号筛选。
无点击。`,enumText:"",note:"与会员KYC信息「手机号码」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"upiId",name:"UPI ID",meaning:"该收款方式的 UPI ID收款地址。",valueFrom:"有内容才显示，并可悬停。",display:"空值显示「-」。",interaction:`可按 UPI ID 筛选。
这一列没有复制。`,enumText:"",note:"与会员KYC信息「UPI ID」同一口径。"},{position:"列表",alsoOn:"",group:"收款方式",code:"bankCode",name:"银行编码",meaning:"接入印度钱包银行的系统编码。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:`可按银行编码筛选，下拉是编码本身。
无点击。`,enumText:"",note:"与会员KYC信息「银行编码」同一口径。"},{position:"列表",alsoOn:"",group:"自动开启时间轴",code:"appCreateTime",name:"创建时间",meaning:"这条日志上的创建时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"自动开启时间轴",code:"openedAt",name:"自动开启时间",meaning:"自动把卖出打开的时间。",valueFrom:"按原文显示。",display:`空值显示「-」。
打开页面时，这个时间筛选是空的。`,interaction:`可按起止时间筛选。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"自动开启时间轴",code:"closedAt",name:"关闭时间",meaning:"这次自动开启之后关掉的时间。",valueFrom:"按原文显示。",display:"没关闭或空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"会话金额与笔数",code:"openBalance",name:"开启时余额",meaning:"自动开启那一刻的余额。",valueFrom:"有值才按两位小数显示，不带币种符号。",display:`空值显示「-」。
0 显示 0.00。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"会话金额与笔数",code:"createdOrderAmount",name:"累计金额",meaning:"这次开启里累计的卖出金额。",valueFrom:"有值才按两位小数显示，不带币种符号。",display:`空值显示「-」。
0 显示 0.00。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"会话金额与笔数",code:"createdOrderCount",name:"累计笔数",meaning:"这次开启里累计的笔数。",valueFrom:"按原文显示。",display:`空值显示「-」。
0 显示 0。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:""},{position:"列表",alsoOn:"",group:"会话金额与笔数",code:"succeededOrderAmount",name:"成功金额",meaning:"这次开启里算成功的金额。",valueFrom:"有值才按两位小数显示，不带币种符号。",display:`空值显示「-」。
0 显示 0.00。`,interaction:`可按这一列排序。
无点击。`,enumText:"",note:""}]},{title:"银行卡黑名单",file:"【已核对】银行卡黑名单-字段核定.xlsx",notes:["这一页是「银行卡黑名单」。页面位置和业务分组取自原表。","新增弹框标题是「新增」。按钮是「创建」「关闭」。保存成功提示「成功」。","IFSC 输入时自动转成大写。","原表已另存为「银行卡黑名单-字段核定-原表.xlsx」。",`这一轮按已核对的会员、用户等级、KYC、订单管理对过。
银行名称、持卡人、银行卡号、IFSC CODE 改成撮合银行卡这一路的同句。
创建时间、操作不是这四块里的同一字段，没有改。`],fields:[{position:"列表及新增",alsoOn:"",group:"银行卡身份",code:"bankName",name:"银行名称",meaning:"银行卡这一路的银行名称。",valueFrom:"有名称才显示，并可悬停。",display:`空值显示「-」。
新增必填。`,interaction:`旁边图标复制，成功提示 copy success。
可按银行名称筛选。
没填提示「请输入银行名称」。`,enumText:"",note:"与撮合「银行名称」同一口径。"},{position:"列表及新增",alsoOn:"",group:"银行卡身份",code:"cardOwnerName",name:"持卡人",meaning:"银行卡这一路的持卡人姓名。",valueFrom:"有姓名才显示，并可悬停。",display:`空值显示「-」。
新增必填。`,interaction:`可按持卡人筛选。
没填提示「请输入持卡人姓名」。
无点击。`,enumText:"",note:"与撮合「持卡人」同一口径。"},{position:"列表及新增",alsoOn:"",group:"银行卡身份",code:"bankCardNumber",name:"银行卡号",meaning:"银行卡这一路的卡号。",valueFrom:"有卡号才显示，并可悬停。",display:`空值显示「-」。
新增必填。
输入框下写着「仅支持数字，请按原银行账号完整填写」。`,interaction:`可按卡号筛选。
空着提示「请输入银行账户号码」。
有字母或符号提示「银行账户号码仅支持数字，请删除空格、字母或符号」。
不是 9 到 18 位提示「请输入9—18位银行账户号码」。`,enumText:"",note:`与撮合「卡号」同一口径。
本页列名是「银行卡号」。`},{position:"列表及新增",alsoOn:"",group:"银行卡身份",code:"ifsc",name:"IFSC CODE",meaning:"银行卡这一路的 IFSC。",valueFrom:"有内容才显示，并可悬停。",display:`空值显示「-」。
输入时自动变成大写。
新增必填。`,interaction:`可按 IFSC 筛选。
占位是「请输入IFSC CODE，如 SBIN0005488」。
下面写着「共11位：前4位为英文字母，第5位为数字0，后6位为英文字母或数字」。`,enumText:"",note:`空着提示「请输入IFSC CODE」。
有空格或其他字符提示「IFSC CODE仅支持英文字母和数字，请删除空格或其他字符」。
不是 11 位提示「IFSC CODE必须为11位，请检查是否漏填或多填」。
前 4 位不是字母提示「IFSC CODE前4位必须为英文字母」。
第 5 位不是 0 提示「IFSC CODE第5位必须为数字0，请勿填写字母O或其他字符」。
与撮合「IFSC」同一口径。
本页列名是「IFSC CODE」。`},{position:"列表",alsoOn:"",group:"名单维护",code:"createTime",name:"创建时间",meaning:"这条黑名单写下的时间。",valueFrom:"按原文显示。",display:"空值显示「-」。",interaction:"无点击。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"名单维护",code:"operate",name:"操作",meaning:"删除这条银行卡黑名单。",valueFrom:"有权限才出现红色「删除」。",display:`弹框标题是「确认删除该银行卡黑名单？」。
里面列出银行名称、银行卡号、IFSC CODE，空的显示「-」。`,interaction:`下面写着「删除后，该银行卡将不再受此条黑名单限制。
是否继续？」。
按钮「取消」「确认删除」。
成功提示「删除成功」。
超时提示「请求超时，请刷新列表确认删除结果」。
记录已经没了提示「该记录已不存在，请刷新列表」。
其他失败提示「删除失败，请稍后重试」。`,enumText:"",note:""}]},{title:"封控用户列表",file:"封控用户列表-字段核定.xlsx",notes:["原表已另存为「封控用户列表-字段核定-原表.xlsx」。页面位置、业务分组取自原表，页面位置都是「列表」。原表其余内容只作参考。这 13 个字段都在封控用户列表上。菜单标题是「封控用户列表」。","买家ID沿用会员列表「会员ID」的字段理解。买入状态、在线状态也沿用会员列表同一字段的字段理解；本页只展示，显示规则不同。所属商户与来源商户代码都是 merchantName，页面不能判断是不是同一口径，没有套用。序号、三个命中位置、命中时间和处罚没有可直接套用的既有定义，按本页写法。","页面顶部的命中规则说明是：A1 填入UTR并买入失败；（单日可重复命中）。A2 30分钟内3次取消+买入成功=0；（单日可重复命中）。A3 累计取消>=5次+平均取消金额大于1000 INR；A4 累计取消>=4次+平均取消金额大于5000 INR；A5 累计取消订单>=2+平均金额大于20000 INR；A6 连续2次取消订单后完成一笔小于1000的订单；（单日可重复命中）。A7 类支付超时>=3笔，平均金额大于5000 INR；A8 买入实付金额低于平台最低上分金额。列表上的 No.1、No.2、No.3 不把代号换成这几句。命中规则筛选写死 A1 到 A8。","买入状态只有 1 显示绿色「启用」，其余包括空都是红色「禁用」。在线状态只有 1 显示绿色「在线」，其余包括空都是红色「离线」。命中次数为 0 时显示「-」。这 13 列表头都不可排序。默认每页 20 条。搜索、重置、导出和分页不单独成行。"],fields:[{position:"列表",alsoOn:"",group:"会员标识",code:"buyerId",name:"买家ID",meaning:"钱包侧会员标识。由会员注册时系统按照一定规则生成。",valueFrom:`列表直接显示返回的 buyerId。
页面不另算，也不校验位数。`,display:`有值时按原文显示。
没有买家ID时，仍留一个空按钮，旁边显示「-」。
表头不可排序。`,interaction:`点击打开全屏会员详情，把 buyerId 同时作为会员 id 和 memberId。
有值时可复制，成功提示为 copy success。
可按买家ID搜索，输入框提示是「买家ID」。`,enumText:"",note:"与会员列表「会员ID」同一字段。本页列名是「买家ID」。列表字段是 buyerId，搜索提交的是 memberId。"},{position:"列表",alsoOn:"",group:"会员状态",code:"merchantName",name:"所属商户",meaning:"封控用户所属的商户名称。",valueFrom:`列表直接显示返回的 merchantName。
页面不判断这个商户是首次激活、触发订单还是用户归属。`,display:`有值时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。`,interaction:`无点击。悬停只展开全文。
可按商户筛选，提示是「请选择商户」，下拉可以搜索，选项是商户名称。`,enumText:"",note:"与会员列表「来源商户」代码都是 merchantName，列名是「所属商户」。是不是同一口径，页面上看不出来，所以没有套用来源商户的释义。原表待核定取来源商户、触发订单商户还是用户归属商户。"},{position:"列表",alsoOn:"",group:"会员状态",code:"buyStatus",name:"买入状态",meaning:`会员买入能力的开关。
启用、禁用。
永久禁用，需后台手动启用。`,valueFrom:`列表按返回的 buyStatus 显示启用或禁用。
页面不读禁用原因，也不计算剩余解禁时间。`,display:`等于 1 时绿色「启用」。
0、空和其他值都是红色「禁用」。
页面写了空值显示「-」，这个分支不会出现。
表头不可排序。`,interaction:`无点击。
可按买入状态筛选，选项是「禁用」「启用」。`,enumText:`0 禁用
1 启用`,note:"与会员列表「买入状态」同一字段。本页没有开关，也不能在这里改状态。筛选里的 0 和空值，在列表上都显示成「禁用」。"},{position:"列表",alsoOn:"",group:"会员状态",code:"onlineStatus",name:"在线状态",meaning:"会员的在线状态。",valueFrom:`列表按返回的 onlineStatus 显示在线或离线。
页面没有写刷新频率。`,display:`等于 1 时绿色「在线」。
0、空和其他值都是红色「离线」。
页面写了空值显示「-」，这个分支不会出现。
表头不可排序。`,interaction:`无点击。
可按在线状态筛选，选项是「在线」「离线」。`,enumText:`1 在线
0 离线`,note:"与会员列表「在线状态」同一字段。会员列表在返回值正好是字符串 0 时显示「离线」，否则显示「在线」。本页只有 1 显示「在线」，空值会显示成「离线」。"},{position:"列表",alsoOn:"",group:"命中规则",code:"firstHitType",name:"No.1命中",meaning:"第 1 个命中位置上的规则。",valueFrom:`列表直接显示返回的 firstHitType。
页面不排序、不截取，也不换成页面顶部的规则说明。`,display:`有值时按原文显示。
空值显示「-」。
表头不可排序。`,interaction:`无点击。
可按「命中规则」筛选，选项是 A1、A2、A3、A4、A5、A6、A7、A8。这个筛选不是只查 No.1。`,enumText:"",note:"三个命中位置是三个返回字段。页面不说明按时间、处罚阶次，还是只保留前三个。规则说明见「说明」表，不写进这一格。"},{position:"列表",alsoOn:"",group:"命中规则",code:"firstHitTime",name:"No.1命中时间",meaning:"与第 1 个命中位置配对的时间。",valueFrom:`列表直接显示返回的 firstHitTime。
页面不再改格式。`,display:`按原文显示。
空值显示「-」。
原表样例显示到秒。
表头不可排序。`,interaction:"无点击。不能按这个时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"命中规则",code:"secondHitType",name:"No.2命中",meaning:"第 2 个命中位置上的规则。",valueFrom:`列表直接显示返回的 secondHitType。
页面不排序、不截取，也不换成页面顶部的规则说明。`,display:`有值时按原文显示。
空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:"没有第 2 个命中时显示「-」。规则说明与 No.1 相同。命中规则筛选不是只查本列。"},{position:"列表",alsoOn:"",group:"命中规则",code:"secondHitTime",name:"No.2命中时间",meaning:"与第 2 个命中位置配对的时间。",valueFrom:`列表直接显示返回的 secondHitTime。
页面不再改格式。`,display:`按原文显示。
空值显示「-」。
原表样例显示到秒。
表头不可排序。`,interaction:"无点击。不能按这个时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"命中规则",code:"thirdHitType",name:"No.3命中",meaning:"第 3 个命中位置上的规则。",valueFrom:`列表直接显示返回的 thirdHitType。
页面不排序、不截取，也不换成页面顶部的规则说明。`,display:`有值时按原文显示。
空值显示「-」。
表头不可排序。`,interaction:"无点击。",enumText:"",note:"没有第 3 个命中时显示「-」。规则说明与 No.1 相同。命中规则筛选不是只查本列。"},{position:"列表",alsoOn:"",group:"命中规则",code:"thirdHitTime",name:"No.3命中时间",meaning:"与第 3 个命中位置配对的时间。",valueFrom:`列表直接显示返回的 thirdHitTime。
页面不再改格式。`,display:`按原文显示。
空值显示「-」。
原表样例显示到秒。
表头不可排序。`,interaction:"无点击。不能按这个时间筛选。",enumText:"",note:""},{position:"列表",alsoOn:"",group:"处置与统计",code:"hitCount",name:"命中次数",meaning:"命中规则被命中的次数。",valueFrom:`列表直接显示返回的 hitCount。
页面不重算累计、去重或时间窗口。`,display:`有次数时按数字原文显示。
次数为 0 或空时显示「-」。
原表写明次数可以大于 3。
表头不可排序。`,interaction:"无点击。不能按次数筛选。",enumText:"",note:"次数可以和上面三个命中位置对不上，页面不另做校验。"},{position:"列表",alsoOn:"",group:"处置与统计",code:"punishment",name:"处罚",meaning:"命中后的处置说明。",valueFrom:`列表直接显示返回的 punishment。
页面没有写死处罚文案。`,display:`有内容时单行省略，悬停看全文。
空值显示「-」。
表头不可排序。
原表样例：母单撮合超时、超时待完结、直接失败、禁用 UPI。`,interaction:"无点击。悬停只展开全文。不能按处罚筛选。",enumText:"",note:"原表待核定这些说明属于买入还是卖出。页面没有区分。"}]}]}],a={version:n,title:e,modules:o},i=a;export{i as f};
