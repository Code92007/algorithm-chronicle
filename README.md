# 算竞纪事

一份以史书形式编排、以简短现代汉语书写的算法竞赛记录。纯静态网页，无前端框架、无运行时外部依赖，可直接部署到 GitHub Pages 的个人站点或项目子路径。

站点：[code92007.github.io/algorithm-chronicle](https://code92007.github.io/algorithm-chronicle/) · 仓库：[Code92007/algorithm-chronicle](https://github.com/Code92007/algorithm-chronicle)

## 本地运行

需要 Python 3.10 或更新版本，无需安装第三方包。

```sh
python3 scripts/build.py
python3 scripts/serve.py
```

打开 http://127.0.0.1:4173 。不要直接双击 HTML：浏览器的本地文件限制会阻止加载赛事数据。

## 算竞吃瓜集锦

独立栏目：[吃瓜时间线](https://code92007.github.io/algorithm-chronicle/#/gossip)。支持年份、ICPC／CCPC、赛站、关键词筛选和时间正反序；筛选状态保留在链接中，每件事件也有独立详情地址，并纳入全书搜索。首页和主导航均有入口。

事件维护在 `data/gossip.js`：填写年份、赛事系列、赛站、短标题、摘要、事件日／赛事日、知乎直达链接及来源。时间线优先采用已知事件日，缺少时显示赛事日并明确标注。群聊资料的文字摘要注明出处；公开评论与当事方回应分别标明。

首批收录 2026 年西安命题及言论、武汉打星定制奖牌、荆州外卡审核和沈阳追加名额四件事件。具体经过见逐条原帖；存在后续回应时在原条目补充，不另造结论。

“惟有饮者留其名”梗图专区收录读者提供的大窑橙诺（谐音陈诺）、DQ 冰激凌（取消资格双关）、401 汽水（400 队变 401 队），分别关联西安、武汉、沈阳事件。图片保存在 `assets/images/gossip/`；在对应事件的 `meme` 字段维护图片、说明与替代文本，关键词可参与栏目筛选和全书搜索。梗图及解释用于呈现读者提供的调侃，事件经过仍见原帖与来源。

## 名猪堂

独立表情包陈列页：[名猪堂](https://code92007.github.io/algorithm-chronicle/#/pigs)。首页及主导航都有入口，支持点击放大、左右切换、键盘方向键和 Esc 关闭、保存原图，并纳入全书搜索。每张画像提供“修改备注”，打开对应的 GitHub 编辑页。使用有仓库写权限的账号修改 `data/pig-names/<id>.json` 中的 `remark`（最多 40 字），提交到 main 后自动发布，全站所有访客读取同一份人名备注。图片原名始终作为主标题，人名备注在旁边用小字显示；留空可移除人名备注，搜索也支持备注。页面的“显示人名备注”开关同时控制陈列页、大图和搜索结果中的小字，并在当前浏览器记住显示偏好；人名内容统一保存在仓库中。带 `?show=条目ID` 的链接可以直接打开对应画像。

现按提供的图片收录：群色魔、猪＋×、猪自旋、猪择木、猪撕卡、秋死鱼、猪震澳、望天猪、猪选文。名称照录图中文字，图片保存在 `assets/images/pigs/`，展示顺序和名称等信息维护在 `data/pigs.js`。新增时将原图放入图片目录，并在数组末尾填写唯一 `id`、`name`、`image`、图片宽高和 `alt`，并新增对应的 `data/pig-names/<id>.json`（`imageName` 写图片原名、`remark` 默认空串）；首页、数量和搜索会自动更新。

## 首辑内容

- 平台列传：UVa、POJ、SPOJ、HDU、Codeforces、AtCoder、洛谷。
- 赛事年表：2020—2025 年部分中国境内 ICPC 区域赛、CCPC 分站及总决赛、WF；可以按赛季、系列、学校与赛站查找。
- 公共议题：NOIP 暂停与恢复、银川站争议，以及 AtCoder 历史 AI 规则。
- 全书搜索、日读/夜读、阅读字号、单篇收藏和续读、奖项筛选、CSV 导出。

当前不是完整的东亚历年赛果数据库。没有核录的场次只提供来源入口。UI 对官方赛果、社区榜单重建与仅有索引的记录分别标注。2022—2024 届 WF 奖项核录自 ICPC 官方手册，2025 届核录自官方最终榜单；社区数据不自动提升为正式获奖公告。

## 内容与来源

- `data/editorial.js`：平台与议题正文、史料索引。
- `data/contests.json`：静态赛事数据，包含来源、版本、收录口径。
- `data/official-wf.json`：从 ICPC 官方手册逐项核录的奖牌学校。
- `scripts/import_archive.py`：从固定提交的 XCPCIO 数据生成索引；无法可靠解释的格式不生成奖项。
- `scripts/merge_official.py`：将官方 WF 奖项合入年表。2025 年榜单 HTML 作为显式参数传入，不隐式联网。
- `docs/import-report.json`：社区数据导入结果，官方核录在其后另行合入。
- `docs/EDITORIAL.md`：编纂、来源和后续补录约定。

正文以事实与日期为主。讨论入口本身不是证据或裁决；无法读取的知乎与微博原页不转述具体回答。赛事年份与实际比赛日期分列。名次、罚时等未核录字段使用 `null`，页面显示为“—”。

社区数据基于 [XCPCIO / board-data](https://github.com/xcpcio/board-data)，许可证保留在 `docs/XCPCIO-LICENSE.txt`。官方奖项见 [ICPC 2025 官方手册](https://icpc.global/community/history/brochures/world-finals-2025-brochure.pdf)与 [2025 最终榜单](https://worldfinals.icpc.global/scoreboard/2025/finals/)。逐篇来源也可在网页内查阅。

## 检查

```sh
python3 -m unittest discover -s tests -v
```

数据重建测试覆盖正式组排除、罚时、重复提交、平分、未判定状态和未指定奖项配置；档案检查覆盖届次与日期分离及官方 WF 奖项。

## GitHub Pages 部署

仓库已启用 GitHub Actions 作为 Pages 发布来源。推送 `main` 会运行数据检查、构建静态文件并自动发布；也可以在 Actions 中手动运行 `.github/workflows/pages.yml`。

资源全部使用相对路径，页面导航使用 hash；同时兼容 `username.github.io/` 和 `username.github.io/algorithm-chronicle/`。当前部署在项目子路径 `/algorithm-chronicle/`。

## 许可

项目代码采用 MIT。引用与第三方数据保留各自权利，不复制知乎回答或完整文章。
