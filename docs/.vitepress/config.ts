import { defineConfig } from 'vitepress'

// mecharion.dev 的站点骨架(docs/design/09-naming-conventions.md §5：
// `website` 是独立仓库，触发条件是「文档超过 README 承载量时」)。
//
// **这个站点不是产品的一部分**：不影响 mechd/mechctl 的离线优先原则
// (ADR-0015)——它只是托管文档与静态制品，不参与部署时的任何调用路径。
export default defineConfig({
  lang: 'zh-CN',
  title: 'Mecharion',
  description: '应用生命周期管理工具——离线优先，CLI 与 Web UI 双界面',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '文档', link: '/guide/', activeMatch: '^/guide/' },
      { text: 'Pack 仓库', link: '/packs/' },
      { text: 'GitHub', link: 'https://github.com/mecharion/mecharion' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '运维手册',
          // 与核心仓 docs/ops/ 一一对应，权威版本在那边——见每个
          // 页面末尾的提示。C6（运维文档四个主题）完成后从那边搬过来的。
          items: [
            { text: '概览', link: '/guide/' },
            { text: '备份与恢复', link: '/guide/backup-and-restore' },
            { text: '证书', link: '/guide/certificates' },
            { text: '升级', link: '/guide/upgrade' },
            { text: '故障排查', link: '/guide/troubleshooting' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/mecharion/mecharion' }],

    footer: {
      message: '基于 Apache-2.0 许可发布',
      copyright: 'Mecharion',
    },

    editLink: {
      pattern: 'https://github.com/mecharion/website/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    search: {
      provider: 'local',
    },
  },
})
