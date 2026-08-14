# Pack 仓库

**建设中。** 官方 Pack 集合将在 [`pack/v1` 规范冻结](https://github.com/mecharion/mecharion/blob/main/docs/spec/pack-v1.md)（v0.1.0 发布时）后迁入独立仓库 [`mecharion/packs`](https://github.com/mecharion/packs)，这里会列出可下载的官方 Pack 及其版本、说明与校验和。

## 这里不是什么

Mecharion **不做 Pack 签名或可信发布者校验**（[ADR-0040](https://github.com/mecharion/mecharion/blob/main/docs/adr/0040-pack-trust-is-operator-responsibility.md)）——这个页面只是一份可浏览、可下载的目录，不是一个自动分发通道：

- `mechctl`/`mechd` 在部署时**不会**联网访问这个页面或任何远程仓库——离线优先是产品的核心原则，下载 Pack 是运维方在这个网站上的一次手动动作，与 mechd 的部署链路无关。
- 下载下来的 `.mpack` 文件通过 `mechctl pack upload` 手动导入，导入时校验的是内容完整性（sha256），不是「这个 Pack 确实来自可信发布者」——这一步的信任判断由你自己做。

## 现在能看什么

在正式仓库建好之前，`pack/v1` 规范验证用的示例包在核心仓的 [`examples/packs/`](https://github.com/mecharion/mecharion/tree/main/examples/packs) 目录，以及一个可以直接部署的最小 quickstart 示例在 [`examples/quickstart/`](https://github.com/mecharion/mecharion/tree/main/examples/quickstart)——前者是规范验证用的最小集，不是生产可用包；后者零外部依赖，可以直接跟着 README 走一遍完整流程。
