# ar-prototype-demo

AR 需求原型的公网演示。所有 demo 共用这个仓库，每个需求一个目录，GitHub Pages 给每个目录一条链接。

| 目录 | 说明 | 链接 |
| --- | --- | --- |
| `001-freeze-log` | 冻结解冻日志 | https://tree-bit.github.io/ar-prototype-demo/001-freeze-log/review.html?mode=split |
| `002-站内信` | 站内信 | https://tree-bit.github.io/ar-prototype-demo/002-站内信/review.html?mode=split |
| `003-pending-flow` | 待拉取队列与交易流水 合并改版 | https://tree-bit.github.io/ar-prototype-demo/003-pending-flow/ |
| `005-工单详情` | 工单详情优化 | https://tree-bit.github.io/ar-prototype-demo/005-工单详情/review.html?mode=split |
| `006-App协议解冻` | 解冻兼容 App 协议 | https://tree-bit.github.io/ar-prototype-demo/006-App协议解冻/review.html?mode=split |
| `009-群问题管理` | 群问题自动建单与跟进 | https://tree-bit.github.io/ar-prototype-demo/009-群问题管理/ |
| `011-站内信` | 站内信（全流程实践，第 3 轮原型，单文件） | https://tree-bit.github.io/ar-prototype-demo/011-站内信/ |
| `999-ar-prototype` | AR 商户后台原型 | https://tree-bit.github.io/ar-prototype-demo/999-ar-prototype/ |

`main` 存放源码。`gh-pages` 存放构建结果，Pages 从该分支根目录发布。新增 demo 时在 `main` 增加目录，用 `PAGES_BASE=/ar-prototype-demo/<目录>/` 构建，再把构建结果放进 `gh-pages` 的同名目录。
