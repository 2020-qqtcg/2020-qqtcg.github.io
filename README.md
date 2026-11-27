# Jian Mu (母舰) — Academic Homepage

基于 [Academic Homepage Template](https://github.com/tianyaooooo/academic-homepage-template)（Astro + UnoCSS + BibTeX）构建的个人单页学术主页。

## 本地运行与预览

安装 Node.js (`>= 22.13`) 与 `pnpm`，在仓库根目录运行：

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 `http://localhost:4321` 查看本地实时预览。运行 `pnpm verify` 可一键执行单元测试、Astro 类型检查与生产构建。

## 内容维护位置

| 内容 | 编辑位置 |
| --- | --- |
| 姓名、中文名、职位、社交链接、顶部单页锚点导航 | [`site.config.ts`](site.config.ts) |
| 头像与机构校徽图标 | [`src/assets/portraits/profile.png`](src/assets/portraits/profile.png)、[`public/logos/`](public/logos/) |
| 个人简介、邮箱、News 动态、代表作与预印本（Preprints）精简导读 | [`src/data/home.ts`](src/data/home.ts) |
| 研究方向卡片（Research Interests）、工作经历（Experience）与教育背景（Education） | [`src/data/about.yml`](src/data/about.yml) |
| 论文元数据（标题、作者、会议标签、链接） | [`src/data/publications.bib`](src/data/publications.bib) |
| 代表作高清方法主图配置 | [`src/data/selected-publication-figures.ts`](src/data/selected-publication-figures.ts)、[`src/assets/home/`](src/assets/home/) |
| 荣誉与奖项（非空时自动展示） | [`src/data/honors.ts`](src/data/honors.ts) |

## 部署到 GitHub Pages

支持以下任意一种方式：

1. **GitHub Actions 自动部署（推荐）**：
   仓库已内置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 选择为 **GitHub Actions**，此后每次推送 `main` 分支都会自动构建并发布到 `https://2020-qqtcg.github.io/`。
2. **命令行一键推送 `gh-pages` 分支**：
   按原模板方式运行 `pnpm run deploy:pages`，并在 **Settings → Pages** 中选择 **Deploy from a branch → gh-pages → / (root)**。
