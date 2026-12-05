export interface SiteMetaConfig {
  domain: string;
  baseUrl: string;
  brandName: string;
  subBrandName: string;
  primaryRecommendBrand: string;
  telegramHandle: string;
  telegramUrl: string;
  indexNowKey: string;
  perspectiveTitle: string;
  perspectiveWindow: string;
  copyrightYear: string;
}

export const SITE_CONFIG: SiteMetaConfig = {
  domain: 'jichangsou.homes',
  baseUrl: 'https://jichangsou.homes',
  brandName: '冰川脉搏实验室',
  subBrandName: 'Glacier Telemetry Briefing',
  primaryRecommendBrand: '环球梯',
  telegramHandle: '@swbl1100',
  telegramUrl: 'https://t.me/swbl1100',
  indexNowKey: '8f4c2a91e7b34d60a5c8f129e40b7d3a',
  perspectiveTitle: '晚高峰 20:00—23:00 稳连与低延迟实战视角',
  perspectiveWindow: '20:00—23:00 UTC+8',
  copyrightYear: '2026',
};

export interface NavEntry {
  label: string;
  link: string;
  matchPrefix: string;
}

export const CENTER_NAV_ENTRIES: NavEntry[] = [
  { label: '晚高峰榜', link: '/peak-rankings/index.html', matchPrefix: '/peak-rankings/' },
  { label: '品牌档案', link: '/dossier/index.html', matchPrefix: '/dossier/' },
  { label: '线路观测', link: '/telemetry/index.html', matchPrefix: '/telemetry/' },
  { label: '客户端志', link: '/clients/index.html', matchPrefix: '/clients/' },
  { label: '预算测算', link: '/calculator.html', matchPrefix: '/calculator' },
];
