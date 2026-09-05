# Personal Academic Homepage

一个适用于 AI 博士生的单页学术主页，使用暖白背景、陶土色点缀、衬线标题和响应式布局。无导航菜单，无 JavaScript，无框架或构建依赖。

页面包含 **About Me → News → Publication → Experience → Education**。原始需求重复列出的 Experience 暂合并为一个部分。

## 修改个人资料

直接编辑 `index.html`，搜索 `TODO` 和方括号占位内容。姓名已填写为 Jian Mu（母舰），当前学校为 HKUST (Guangzhou)，实验室为 XPLOR Lab，导师为 [Prof. Yao Shu（舒瑶）](https://yao.notion.site/)。导师信息显示在 About Me 中。

- 姓名、中文名、学校、实验室、导师、研究方向。
- Experience 和 Education 中的职位、学位、日期和描述。复制或删除对应的 `<li class="record">` 即可增减条目。
- News 中的动态按时间倒序排列；填写真实日期时使用 `<time datetime="2026-09">Sep 2026</time>`。
- 邮箱已填写为 `mujian2002@gmail.com`，并链接到 `mailto:mujian2002@gmail.com`；修改邮箱时同步更新链接地址和显示文字。
- GitHub 链接已使用本仓库所有者 `2020-qqtcg` 的地址，Google Scholar 已使用用户提供的主页。CV 链接可在 `.contact-links` 中添加，填入真实 URL 后再显示。
- 页脚姓名、最后更新日期，以及 `<head>` 中的网页标题、描述和 Open Graph 信息。

所有未提供的个人信息均为占位内容，没有虚构学校、履历或科研成果。

### Publication

当前收录 [Jian Mu 的 Google Scholar](https://scholar.google.com/citations?user=hR-dd0oAAAAJ&hl=zh-CN) 中署名第一作者的 3 篇论文，展示完整作者顺序、会议标签和 Paper / Code 链接，并加粗 Jian Mu。Code 分别链接到 [GUI-360](https://github.com/2020-qqtcg/GUI-360)、[DRIFT](https://github.com/2020-qqtcg/DRIFT) 和 [SRGen](https://github.com/2020-qqtcg/SRGen) 的开源仓库。共同一作需要论文中的明确声明，不能只根据作者位置推断。

2026-09-05 核对的来源如下：

| 论文 | 页面标签 | 信息来源 |
| --- | --- | --- |
| GUI-360°: A Comprehensive Dataset and Benchmark for Computer-Using Agents | EMNLP 2026 Main | [arXiv](https://arxiv.org/abs/2511.04307) 核对标题和 17 位作者；会议及 Main 类别采用[作者的 Scholar 记录](https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=hR-dd0oAAAAJ&citation_for_view=hR-dd0oAAAAJ:0EnyYjriUFMC)。 |
| DRIFT: Decoupled Rollouts and Importance-Weighted Fine-Tuning for Efficient Multi-Turn Optimization | ICML 2026 | [arXiv](https://arxiv.org/abs/2605.31455) 核对标题和 5 位作者；[ICML 官方论文页面](https://icml.cc/virtual/2026/poster/61324) 确认 ICML 2026 Poster。 |
| Self-Reflective Generation at Test Time | ACL 2026 Main | [ACL Anthology](https://aclanthology.org/2026.acl-long.465/) 确认标题、8 位作者及 ACL 2026 Volume 1: Long Papers。 |

GUI-360° 的 arXiv 首发年份为 2025；页面标签使用 Scholar 中的会议年份 2026。当前链接保留已验证的论文版本和标题，未推测尚未核对的 EMNLP 正式论文集链接。

增添论文时复制一个 `<li class="publication">`，更新会议、标题、作者和链接，并记录会议类别的来源。主会、Findings、Workshop 等标签应分别填写。

### 头像

当前使用用户提供的皮卡丘图片，原图复制到 `assets/profile.png`。页面通过 `object-fit: cover` 居中显示，电脑端头像区域为 200 × 220px，手机端为 88 × 88px，原图文件未裁剪。以后替换该文件即可更新头像；如果图片内容改变，请同时更新 `index.html` 中头像的 `alt` 描述。

配色、字体和布局在 `styles.css` 中修改；主要颜色集中在开头的 `:root`。

### 学校校徽

Education 每条经历左侧显示对应学校的透明 SVG 校徽，保持原始比例，电脑端为 42px、手机端为 32px。两份文件均不含白色背景层，可直接融入页面底色；图片保存在本地 `assets/` 中：

- `nanjing-university.svg`：来自 [Freebie Supply 的南京大学标识页面](https://freebiesupply.com/logos/nanjing-university-logo/)的[透明 SVG](https://cdn.freebiesupply.com/logos/large/2x/nanjing-university-logo-svg-vector.svg)，已对照[南京大学档案馆的官方校徽](https://dawww.nju.edu.cn/info/3061/69011.htm)核对图形。文件仅含紫色矢量路径，无白色背景层。
- `hkust-guangzhou.svg`：来自 [Wikimedia 的 HKUST 独立校徽文件](https://en.wikipedia.org/wiki/File:Hong_Kong_University_of_Science_and_Technology_symbol.svg)的[透明 SVG](https://upload.wikimedia.org/wikipedia/en/8/85/Hong_Kong_University_of_Science_and_Technology_symbol.svg)，已对照[香港科技大学（广州）官网使用的蓝金色校徽](https://material.hkust-gz.edu.cn/wp-content/uploads/2023/04/cropped-favicon-1-1-192x192.png)核对图形。文件仅含蓝色和金色矢量路径。

校徽用于标识教育经历，相关标识权利归各学校所有。

### 机构图标

Experience 的 Microsoft Research Asia 经历使用透明 SVG 四色图标 `assets/microsoft.svg`，来自 [Wikimedia 的 Microsoft icon](https://commons.wikimedia.org/wiki/File:Microsoft_icon.svg)（[原始 SVG](https://upload.wikimedia.org/wikipedia/commons/2/25/Microsoft_icon.svg)）。文件仅含四个彩色方块，没有白底；尺寸与校徽一致，电脑端为 42px、手机端为 32px。

## 本地预览

直接打开 `index.html`，或在仓库根目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

然后访问 [本地预览](http://127.0.0.1:8000)。页面字体均为系统字体，不需要连接外部字体服务。

## 托管到 GitHub Pages

代码准备好后提交并推送到本仓库的 `main` 分支。在 GitHub 仓库的 **Settings → Pages** 中，将发布来源设为 **Deploy from a branch**，选择 **main** 和 **/ (root)**，保存即可。

部署成功后的预期地址为 [2020-qqtcg.github.io](https://2020-qqtcg.github.io/)。根目录的 `.nojekyll` 用于跳过 Jekyll 处理；不需要 npm 安装、额外工作流或构建命令。

具体发布设置参见 [GitHub Pages 官方文档](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)。
