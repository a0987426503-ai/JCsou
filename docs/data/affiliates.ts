export interface AffiliateRecord {
  slug: string;
  name: string;
  rank: number;
  url: string;
  goPath: string;
  couponCode: string | null;
  couponHint: string;
  isPrimaryFlagship: boolean;
}

/**
 * 统一推广链接与优惠码底座
 * - #1~#2 顺位固定：#1 环球梯（第一商业主推）、#2 大佬云
 * - #3~#6 与 #7~#15 已在入库时完成顺位打乱分配
 * - url 保留原始外部推广地址供 Cloudflare Pages _redirects 302 映射；
 *   站内全部出站入口统一渲染为 goPath（/go/<slug>）
 */
export const AFFILIATES: AffiliateRecord[] = [
  {
    slug: 'huanqiuti',
    name: '环球梯',
    rank: 1,
    url: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
    goPath: '/go/huanqiuti',
    couponCode: 'HQ66',
    couponHint: '8折优惠码',
    isPrimaryFlagship: true,
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    rank: 2,
    url: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
    goPath: '/go/dalaoyun',
    couponCode: 'dly88',
    couponHint: '8折优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    rank: 3,
    url: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
    goPath: '/go/shandianshu',
    couponCode: 'sds88',
    couponHint: '8折优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    rank: 4,
    url: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
    goPath: '/go/yunjiexian',
    couponCode: 'yjx888',
    couponHint: '8折优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    rank: 5,
    url: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
    goPath: '/go/liulianyun',
    couponCode: 'll88',
    couponHint: '8折优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'shenxing',
    name: '神行加速',
    rank: 6,
    url: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
    goPath: '/go/shenxing',
    couponCode: 'sx0077',
    couponHint: '8折优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'edgenova',
    name: '边缘节点',
    rank: 7,
    url: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
    goPath: '/go/edgenova',
    couponCode: 'xk808',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    rank: 8,
    url: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
    goPath: '/go/jilianyun',
    couponCode: 'JLY888',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'sujie',
    name: '速界',
    rank: 9,
    url: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
    goPath: '/go/sujie',
    couponCode: 'sujie888',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'yuntu',
    name: '云图机场',
    rank: 10,
    url: 'https://super.ytjcok.org/#/register?code=poKwFVtv',
    goPath: '/go/yuntu',
    couponCode: null,
    couponHint: '直达注册',
    isPrimaryFlagship: false,
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    rank: 11,
    url: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
    goPath: '/go/kexinyun',
    couponCode: 'kxy80',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    rank: 12,
    url: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO',
    goPath: '/go/guangnianti',
    couponCode: 'GNT80',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'shunyun',
    name: '瞬云',
    rank: 13,
    url: 'https://ddd.jichang.best/#/register?code=nldUZaYc',
    goPath: '/go/shunyun',
    couponCode: null,
    couponHint: '直达注册',
    isPrimaryFlagship: false,
  },
  {
    slug: 'kuaili',
    name: '快狸快狸',
    rank: 14,
    url: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
    goPath: '/go/kuaili',
    couponCode: 'kl888',
    couponHint: '专属优惠码',
    isPrimaryFlagship: false,
  },
  {
    slug: 'kunpeng',
    name: '鲲鹏加速',
    rank: 15,
    url: 'https://kunpengjiasu.com/#/register?code=WPugVZUe',
    goPath: '/go/kunpeng',
    couponCode: null,
    couponHint: '直达注册',
    isPrimaryFlagship: false,
  },
];

export const AFFILIATE_MAP: Record<string, AffiliateRecord> = Object.fromEntries(
  AFFILIATES.map((item) => [item.slug, item])
);

export function getAffiliate(slug: string): AffiliateRecord {
  const rec = AFFILIATE_MAP[slug];
  if (!rec) {
    throw new Error(`Unknown affiliate slug: ${slug}`);
  }
  return rec;
}
