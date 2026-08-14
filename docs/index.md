---
layout: home

hero:
  name: Mecharion
  text: 应用生命周期管理工具
  image:
    src: /logo.svg
    alt: Mecharion
  tagline: 离线优先。用 Go 编写，CLI 与可视化界面双入口，管理 Linux 环境下组件的打包、部署、配置、升级、状态监控与运维全过程。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/
    - theme: alt
      text: 在 GitHub 上查看
      link: https://github.com/mecharion/mecharion

features:
  - title: 离线优先
    details: 部署阶段不访问任何外部服务——不用 apt/yum 源，不用容器 registry，不做编译。从中心化数据中心到完全离线的边缘单机，走的是同一条代码路径。
  - title: 单一格式，三种运行时
    details: 一份 Pack（pack/v1）描述组件，systemd / docker / compose 三个 runtime 共用同一套资源引擎与调和逻辑。
  - title: 持续调和与自动回滚
    details: 手改配置会在一个调和周期内被检出；升级失败自动切回上一个 generation，服务不丢。
  - title: 多节点与 Web UI
    details: mTLS 加入、分批滚动升级、健康门禁；不写 YAML 的人也能从浏览器完成部署与改配置。
---

## 早期实现阶段

**Mecharion** 读作 *MEK-uh-RY-un*，与 *Orion* 押韵，取自 **mech**anism + **Arion**（希腊神话中的不死神驹）。社区简称 **m7n**。

```bash
mechctl component deploy postgresql -c pg-main --profile replicated
mechctl component status pg-main
mechctl component rollback pg-main
```

项目目前处于早期实现阶段，单机与多节点的完整链路已经跑通：资源引擎、三个 runtime、控制面 `mechd`、持续调和与漂移检测、升级与自动回滚、多节点 mTLS 与分批滚动升级、Web UI、完整生命周期（部署到移除）。详情见 [GitHub 仓库](https://github.com/mecharion/mecharion) 的项目状态说明。

- **[使用手册](/guide/)** — 备份恢复、证书、升级、故障排查
- **[Pack 仓库](/packs/)** — 建设中
