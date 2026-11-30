# 003 待拉取队列与交易流水 合并改版

公网演示：https://tree-bit.github.io/ar-prototype-demo/003-pending-flow/
（打开后左边是需求文档，右边是原型；免登录、默认中文，只开放「待拉取队列」「交易流水」两个改动页面。）

## 目录内容

| 路径 | 说明 |
| --- | --- |
| `待拉取队列与交易流水-产品需求.md` | 需求文档，与公网页面左侧显示的内容一致 |
| `code/src/` | 两个页面的前端代码、统一接口、原型假数据、文案（按 AR-Admin-Panel `apps/admin/` 下的同名路径放置） |
| `code/README-接入说明.md` | 代码接入步骤 |

本目录只放文档和改动代码，不放完整后台源码。公网页面是用本地预览工程打包后的静态文件，放在 `gh-pages` 分支的同名目录。

## 重新发布

1. 本地预览工程：`ar-prototype/003 待拉取和流水页面字段优化/本地预览工程`（AR-Admin-Panel-main 的副本，已接入两个页面）。
2. 双击 `ar-prototype/003 待拉取和流水页面字段优化/发布到GitHub.command`：按 `/ar-prototype-demo/003-pending-flow/` 打包，更新本目录（`main`）和 `gh-pages` 的同名目录，确认后推送。
