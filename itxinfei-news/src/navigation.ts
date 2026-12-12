import { load } from 'js-yaml';
import siteRaw from '~/data/site.yaml?raw';
import { getPermalink } from './utils/permalinks';

const site: any = load(siteRaw);
const repo = site.repos.gitee;

export const headerData = {
  links: [
    { text: '定位', href: getPermalink('/#position') },
    { text: '业务功能', href: getPermalink('/#features') },
    { text: '平台亮点', href: getPermalink('/#highlights') },
    { text: '工程结构', href: getPermalink('/#modules') },
    { text: '运行', href: getPermalink('/#run') },
  ],
  actions: [
    { text: 'Gitee', href: repo, target: '_blank', icon: 'tabler:brand-git' },
    { text: 'GitHub', href: site.repos.github, target: '_blank', icon: 'tabler:brand-github' },
  ],
  // 移动端顶栏常驻的仓库图标（桌面端走 actions，lg 以下才有）
  mobileLinks: [
    { text: 'Gitee 仓库', href: site.repos.gitee, icon: 'tabler:brand-git' },
    { text: 'GitHub 仓库', href: site.repos.github, icon: 'tabler:brand-github' },
  ],
};

export const footerData = {
  links: [
    {
      title: '页面',
      links: [
        { text: '定位与蓝图', href: getPermalink('/#position') },
        { text: '业务功能', href: getPermalink('/#features') },
        { text: '平台亮点', href: getPermalink('/#highlights') },
        { text: '工程结构', href: getPermalink('/#modules') },
      ],
    },
    {
      title: '仓库',
      links: [
        { text: 'Gitee（本仓库）', href: site.repos.gitee },
        { text: 'GitHub 镜像', href: site.repos.github },
        { text: site.repos.upstreamName, href: site.repos.upstream },
      ],
    },
    {
      title: '前端与文档',
      links: [
        { text: 'jpower-ui（Vue3）', href: 'https://gitee.com/gdzWork/jpower-ui' },
        { text: '开发手册（看云）', href: 'https://www.kancloud.cn/mr_g/jpower' },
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
  footNote: `<span class="text-sm text-muted">${site.brand.name} · 心飞系列</span>`,
};
