# mecharion.dev

Mecharion 官网源码（[ADR-0019](https://github.com/mecharion/mecharion/blob/main/docs/adr/0019-namespace-domain.md)：mecharion.dev 只承载文档/官网，源码托管与版本发布仍在 GitHub）。

按 [`docs/design/09-naming-conventions.md`](https://github.com/mecharion/mecharion/blob/main/docs/design/09-naming-conventions.md#5-github-组织与仓库) §5 的规划，这是独立于核心仓 `mecharion/mecharion` 的 `mecharion/website` 仓库。

## 开发

```bash
npm install
npm run docs:dev       # 本地预览，默认 http://localhost:5173
npm run docs:build     # 产出静态文件到 docs/.vitepress/dist
```

## 部署

目标是 Cloudflare Pages：

- Build command：`npm run docs:build`
- Build output directory：`docs/.vitepress/dist`
- 自定义域名（`mecharion.dev`）在 Cloudflare Pages 控制台里绑定，不需要仓库里的 `CNAME` 文件（那是 GitHub Pages 的约定）。

## 内容边界

- **首页 + 项目介绍**：内容来自核心仓 README，保持同步但不是逐字复制——这里面向第一次接触项目的访客，README 面向已经在看源码的人。
- **使用手册**（`docs/guide/`）：任务导向的操作文档，权威版本在核心仓的 [`docs/ops/`](https://github.com/mecharion/mecharion/tree/main/docs/ops)（备份恢复/证书/升级/故障排查四个主题，C6 完成时写的）。这里的版本是**改写过的拷贝**，不是自动同步——核心仓的链接都换成了指向 GitHub 的绝对地址（这个仓库拿不到那边的相对路径目标），跨文档引用（`certificates.md#xxx`）换成了本站内的相对链接。核心仓那边更新之后，这里需要人工同步一次，不做自动化管线——手册变化频率不高，人工同步的成本低于维护一条跨仓库同步流水线。
- **Pack 仓库**（`docs/packs/`）：官方 Pack 的可浏览目录 + 手动下载，不是 `mechctl` 可以联网拉取的注册表——离线优先（ADR-0015）与 Pack 信任模型（ADR-0040）都要求这一步保持「人手动决定要不要用某个 Pack」，不做自动分发。依赖 `pack/v1` 冻结（v0.1.0 发布）与 `mecharion/packs` 仓库建立，目前仍是占位页。

## 这个仓库不做什么

- 不托管 Go module 的 vanity import（[ADR-0019](https://github.com/mecharion/mecharion/blob/main/docs/adr/0019-namespace-domain.md) 已经论证过：`go get` 不该依赖域名可用性）。
- 不是 `mechd`/`mechctl` 运行时会访问的地址——部署阶段不联网是产品的核心承诺，这个站点纯粹是给人看的文档。
