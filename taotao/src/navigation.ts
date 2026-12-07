import { load } from 'js-yaml';
import siteRaw from '~/data/site.yaml?raw';
import { getPermalink } from './utils/permalinks';

const site: any = load(siteRaw);
const repo = site.repos.github;

export const headerData = {
  links: [
    { text: '定位', href: getPermalink('/#position') },
    { text: '业务功能', href: getPermalink('/#features') },
    { text: '支撑系统', href: getPermalink('/#highlights') },
    { text: '工程结构', href: getPermalink('/#modules') },
    { text: '运行', href: getPermalink('/#run') },
  ],
  actions: [
    { text: 'GitHub', href: repo, target: '_blank', icon: 'tabler:brand-github' },
  ],
  // 移动端顶栏常驻的仓库图标（桌面端走 actions，lg 以下才有）
  mobileLinks: [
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
        { text: 'GitHub（本仓库）', href: site.repos.github },
      ],
    },
    {
      title: '文档与资料',
      links: [
        { text: '配套资料（Doc 目录）', href: 'https://github.com/itxinfei/taotao-parent/tree/latest_branch/Doc' },
        { text: 'taotao.sql 数据脚本', href: 'https://github.com/itxinfei/taotao-parent/blob/latest_branch/Doc/taotao.sql' },
      ],
    },
  ],
  secondaryLinks: site.footerNote,
  socialLinks: [
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: site.repos.github },
  ],
  contact: site.contact,
  footNote: `<span class="text-sm text-muted">${site.brand.name} · 心飞系列</span>`,
};
