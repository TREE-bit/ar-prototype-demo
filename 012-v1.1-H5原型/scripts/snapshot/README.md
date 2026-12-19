# 原型 / Figma 快照与对照表（12-16 换了更省的导法）

产出：UIUX/002 v1.1 开发前影响评估/ 下的 原型快照.xlsx、Figma快照.xlsx、原型与Figma对照表.xlsx

步骤（云端环境）：
1. 原型：把 001 v1.1 H5原型Demo 的 src、dist（要是最新 build）放到云端，改 proto_snap.py 里的路径，跑 `python3 proto_snap.py` → proto2.json，改名成 proto.json（逐个状态打开，约 3 分钟）。
2. Figma：在 use_figma 里跑 figma_export_img.js（一次导完全部文字，编成一张图片），图片会存到本地，再跑 `python3 decode_img.py 图片路径` → fig/F_new.json。
3. `python3 conv2.py` → fig/figma.json；`python3 build_snap.py` → 两份快照；`python3 build_cmp.py` → 对照表（先改里面的日期）。

旧导法（figma_export.js / figma_idx.js / build1.py / build2.py / parse.py，按哈希分批传）不用了，留着备查。

12-17 补：
- Figma 分出了 003-1、005-1、005-2、012-1 四页，figma_export_img.js 已改成一起导。
- 只更新两份快照（不做对照表）：第 1、2 步之后跑 `python3 build_snap.py`，先改里面的日期和路径；要先把 registry.ts 转成 reg.json。
- 做对照表改用 `python3 build_cmp.py`（代替 build3.py，已认 003-1 这种编号）。里面的 LOOK 是人工核对过的「要看的差异」，改完一条就删一条，再重跑。
- proto_snap.py 已改：每个状态都从干净环境打开（原来会带上前一个状态的 APP 端设置），输入框有内容就不记占位字，3 个窗口一起跑，约 3 分钟；不再支持只重跑几页。
