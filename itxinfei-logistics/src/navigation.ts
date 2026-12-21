import { load } from 'js-yaml';
import siteRaw from '~/data/site.yaml?raw';
import { getPermalink } from './utils/permalinks';

const site: any = load(siteRaw);

export const headerData = {
  links: [
    { text: '产品能力', href: getPermalink('/#capabilities') },
    { text: '工程结构', href: getPermalink('/#modules') },
    { text: '在线演示', href: getPermalink('/#demo') },
    { text: '快速开始', href: getPermalink('/#run') },
    { text: '常见问题', href: getPermalink('/#faq') },
    {
      text: '开发文档',
      href: 'https://itxinfei.github.io/itxinfei-logistics/guide/',
      target: '_blank',
    },
  ],
  actions: [
    {
      text: 'GitHub',
      href: site.repos.github,
      target: '_blank',
      icon: 'tabler:brand-github',
      class: 'repo-btn',
    },
    {
      text: 'Gitee',
      href: site.repos.gitee,
      target: '_blank',
      icon: 'tabler:brand-git',
      class: 'repo-btn',
    },
  ],
  // 移动端顶栏常驻两个仓库图标，桌面端由 actions 承担
  mobileLinks: [
    { text: '开发文档', href: 'https://itxinfei.github.io/itxinfei-logistics/guide/', target: '_blank' },
    { text: 'GitHub 仓库', href: site.repos.github, icon: 'tabler:brand-github' },
    { text: 'Gitee 仓库', href: site.repos.gitee, icon: 'tabler:brand-git' },
  ],
};

export const footerData = {
  links: [
    {
      title: '页面',
      links: [
        { text: '产品能力', href: getPermalink('/#capabilities') },
        { text: '工程结构', href: getPermalink('/#modules') },
        { text: '在线演示', href: getPermalink('/#demo') },
        { text: '快速开始', href: getPermalink('/#run') },
      ],
    },
    {
      title: '仓库',
      links: [
        { text: 'Gitee 本仓库', href: site.repos.gitee },
        { text: 'GitHub 仓库', href: site.repos.github },
      ],
    },
    {
      title: '文档',
      links: [
        {
          text: '开发文档站',
          href: 'https://itxinfei.github.io/itxinfei-logistics/guide/',
          target: '_blank',
        },
        { text: 'README', href: `${site.repos.gitee}/blob/master/README.md` },
        { text: '界面截图 docs/images', href: `${site.repos.gitee}/tree/master/docs/images` },
        { text: '品牌资产 docs/brand', href: `${site.repos.gitee}/tree/master/docs/brand` },
        { text: 'AGPL-3.0 LICENSE', href: `${site.repos.gitee}/blob/master/LICENSE` },
      ],
    },
  ],
  secondaryLinks: site.footerNote,
  socialLinks: [
    {
      ariaLabel: 'Gitee',
      text: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.592.592 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/></svg>',
      href: site.repos.gitee,
    },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: site.repos.github },
  ],
  contact: site.contact,
  footNote: `<span class="text-sm text-muted">© 2026 心飞物流 · AGPL-3.0</span>`,
};

