import { AFFILIATES, type AffiliateRecord } from './affiliates';

export interface PlanItem {
  name: string;
  priceText: string;
  numericMonthlyApprox: number | null;
  billingCycle: 'monthly' | 'quarterly' | 'annual' | 'payg';
  cycleLabel: string;
  quotaText: string;
  note: string;
}

export interface BrandProfile {
  slug: string;
  name: string;
  rank: number;
  affiliate: AffiliateRecord;
  badgeText: string;
  ctaLabel: string;
  routeLineType: string;
  protocols: string[];
  clientSupport: string[];
  hasPayg: boolean;
  hasMonthlyEntry: boolean;
  hasAnnualPromo: boolean;
  hasCoupon: boolean;
  startingMonthlyPrice: number | null;
  annualEntryPrice: number | null;
  peakSummary: string;
  compactQuotaSummary: string;
  scenarioTags: string[];
  idealFor: string;
  peakGuidance: string;
  riskAndBoundaries: string;
  plans: PlanItem[];
  detailPath: string;
  deepReviewPath?: string;
}

const affiliateBySlug = Object.fromEntries(AFFILIATES.map((a) => [a.slug, a]));

export const BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'huanqiuti',
    name: '环球梯',
    rank: 1,
    affiliate: affiliateBySlug['huanqiuti'],
    badgeText: '编辑精选 · 全场景多梯度',
    ctaLabel: '前往 环球梯 注册 / 选购',
    routeLineType: '多线入口中转 + 专线冗余架构',
    protocols: ['Shadowsocks', 'Trojan', 'VLESS / Clash Meta 适配'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Stash', 'Sing-box'],
    hasPayg: true,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 19,
    annualEntryPrice: 96,
    peakSummary:
      '聚焦 20:00—23:00 晚高峰并发场景，月付 ¥19 起覆盖轻享至极客 7 档月周期方案，并单设 ¥39—¥688 四档不限时备用流量包。支持按不同运营商与业务负载切分节点组，适合把主用订阅与兜底按量包拆分在同一生态内实测。',
    compactQuotaSummary:
      '月付 ¥19—¥128（轻享至极客多档）｜学生年付 ¥96｜不限时备用/随行/灵活/海量包 ¥39—¥688，8折码 HQ66',
    scenarioTags: ['晚高峰主力', '全场景多梯度', '不限时备用包', 'AI与流媒体'],
    idealFor: '需要兼顾日常月付主力与不限时备用包、跨 PC/移动端多端协同的用户',
    peakGuidance:
      '建议先以环球轻享（¥19.00）或环球畅享（¥29.00）完成连续 3～5 个晚高峰时段实测，确认本地宽带入口抖动特征后再决定是否升级高配档或增配备用包。',
    riskAndBoundaries:
      '具体节点可用率、实时流媒体/AI 出口解锁状态及优惠码 HQ66 适用档位，以服务商注册结算页与客户端实测为准，建议保留本地主备分离习惯。',
    plans: [
      { name: '环球学生套餐', priceText: '¥96.00', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付档', quotaText: '轻量化年度学习/资料检索配额', note: '适合低频检索周期用户，仍建议先月付验证本地线路' },
      { name: '环球轻享', priceText: '¥19.00', numericMonthlyApprox: 19, billingCycle: 'monthly', cycleLabel: '月付入门', quotaText: '入门月周期配额', note: '晚高峰短周期试错首选入口档' },
      { name: '环球畅享', priceText: '¥29.00', numericMonthlyApprox: 29, billingCycle: 'monthly', cycleLabel: '月付主流', quotaText: '常规办公与 AI 对话配额', note: '均衡日常网页、代码仓库与文档查阅' },
      { name: '环球畅游', priceText: '¥39.00', numericMonthlyApprox: 39, billingCycle: 'monthly', cycleLabel: '月付进阶', quotaText: '中高频影音与多端使用配额', note: '适合手机+电脑双端常态在线' },
      { name: '环球进阶', priceText: '¥52.00', numericMonthlyApprox: 52, billingCycle: 'monthly', cycleLabel: '月付高频', quotaText: '高并发开发与云端协作配额', note: '晚高峰多标签并发场景更充裕' },
      { name: '环球尊享', priceText: '¥69.00', numericMonthlyApprox: 69, billingCycle: 'monthly', cycleLabel: '月付高配', quotaText: '高配带宽与多地域节点切换', note: '适合团队或重度流媒体需求' },
      { name: '环球极客', priceText: '¥128.00', numericMonthlyApprox: 128, billingCycle: 'monthly', cycleLabel: '月付重度', quotaText: '大流量与高并发重度档', note: '满足高强度资源拉取与远程办公' },
      { name: '备用包', priceText: '¥39.00', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '轻量按量不限时', note: '适合作为主机场故障时的第二容灾通道' },
      { name: '随行包', priceText: '¥86.00', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '中量按量不限时', note: '差旅与间歇性出差使用友好' },
      { name: '灵活包', priceText: '¥299.00', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '大额按量不限时', note: '长期不绑定月度重置节奏' },
      { name: '海量包', priceText: '¥688.00', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '超大额按量不限时', note: '仅建议深度核验后按需购置' },
    ],
    detailPath: '/dossier/brands/huanqiuti.html',
    deepReviewPath: '/dossier/huanqiuti.html',
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    rank: 2,
    affiliate: affiliateBySlug['dalaoyun'],
    badgeText: '月季年全周期 · 透明流量阶梯',
    ctaLabel: '前往 大佬云 注册 / 选购',
    routeLineType: 'BGP 多线接入 + 区域中转节点',
    protocols: ['Shadowsocks', 'Trojan / Clash Meta 兼容'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'Quantumult X', 'v2rayN'],
    hasPayg: true,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 23,
    annualEntryPrice: 96,
    peakSummary:
      '梯度划分明晰：从 ¥23/月 130GB 起步延伸至 600GB 大流量档，同步提供月/季/年三周期折算及 ¥99/78GB、¥199/160GB 不限时包。晚高峰时段建议优先锁定离本地网络归属地最近的国内入口组，减少跨省跳转抖动。',
    compactQuotaSummary:
      '月付 ¥23(130GB) / ¥43(300GB) / ¥73(600GB)，均支持季/年付；年付活动包 ¥96(60GB/月)；不限时 ¥99/78GB 起，8折码 dly88',
    scenarioTags: ['透明流量配额', '月季年可选', '不限时备用包'],
    idealFor: '需要明确 GB 配额预期、计划按季度或按量灵活调配流量的用户',
    peakGuidance:
      '20:00—23:00 时段优先选择同运营商入口并观察延迟离散度，建议先以初云·入门版（¥23.00/月）试跑完整一周再考虑季付或年付。',
    riskAndBoundaries:
      '各档位季付/年付折算与优惠码 dly88 生效条件以结算页展示为准；年付活动包 60GB/月更偏向轻量使用，大流量用户切勿盲选小包。',
    plans: [
      { name: '年付活动包', priceText: '¥96.00/年', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付特惠', quotaText: '60GB/月', note: '轻量资料检索与低频备份定位' },
      { name: '初云·入门版', priceText: '¥23.00/月', numericMonthlyApprox: 23, billingCycle: 'monthly', cycleLabel: '月/季/年付', quotaText: '130GB/月（季¥66/年¥228）', note: '月付首月测晚高峰性价比高' },
      { name: '凌云·基础版', priceText: '¥43.00/月', numericMonthlyApprox: 43, billingCycle: 'monthly', cycleLabel: '月/季/年付', quotaText: '300GB/月（季¥123/年¥408）', note: '常规多设备与高清视频覆盖' },
      { name: '御云·高级版', priceText: '¥73.00/月', numericMonthlyApprox: 73, billingCycle: 'monthly', cycleLabel: '月/季/年付', quotaText: '600GB/月（季¥210/年¥696）', note: '高频远程协作与多端重度使用' },
      { name: '闲云·随心包', priceText: '¥99.00/次', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '78GB 不限时', note: '适合低频出差与突发容灾备选' },
      { name: '悠云·长享包', priceText: '¥199.00/次', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '160GB 不限时', note: '跨季度低频刚需备用流量包' },
    ],
    detailPath: '/dossier/brands/dalaoyun.html',
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    rank: 3,
    affiliate: affiliateBySlug['shandianshu'],
    badgeText: '轻快月付 · 阶梯带宽',
    ctaLabel: '前往 闪电鼠 注册 / 选购',
    routeLineType: '优化中转路由 + 亚太低延迟节点群',
    protocols: ['Shadowsocks', 'Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Karing'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 22,
    annualEntryPrice: 96,
    peakSummary:
      '主打 ¥22/月 120GB 至 ¥70/月 500GB 三档月付结构，另有 ¥96/年 60GB/月限时小包。晚高峰选线重心在于避开单节点高并发拥塞，借助订阅内的香港/日本/新加坡多入口自动测速组保持页面首包响应效率。',
    compactQuotaSummary:
      '月付 ¥22(120GB) / ¥40(250GB) / ¥70(500GB)；限时钜惠小包 ¥96/年(60GB/月)，8折码 sds88',
    scenarioTags: ['轻量化月付', '亚太低延迟取向', '限时年付小包'],
    idealFor: '偏好简明三档月付结构、注重日韩新港亚太方向交互响应的用户',
    peakGuidance:
      '在晚高峰 20:00—23:00 建议使用客户端 URL-Test 组设定合理测速周期，避免单一节点排队导致的 TCP 握手超时。',
    riskAndBoundaries:
      '无不限时按量包档位，长期闲置频率极低的用户建议优先对比按量方案；优惠码 sds88 最终抵扣以官网订单结算显示为准。',
    plans: [
      { name: '限时钜惠小包', priceText: '¥96.00/年', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付特惠', quotaText: '60GB/月', note: '入门轻度使用，建议月付实测后再上车' },
      { name: '闪电鼠·轻快版', priceText: '¥22.00/月', numericMonthlyApprox: 22, billingCycle: 'monthly', cycleLabel: '月付入门', quotaText: '120GB/月', note: '日常办公、检索与单人轻娱乐' },
      { name: '闪电鼠·疾速版', priceText: '¥40.00/月', numericMonthlyApprox: 40, billingCycle: 'monthly', cycleLabel: '月付主流', quotaText: '250GB/月', note: '多设备在线与中度视频负载' },
      { name: '闪电鼠·雷霆版', priceText: '¥70.00/月', numericMonthlyApprox: 70, billingCycle: 'monthly', cycleLabel: '月付高配', quotaText: '500GB/月', note: '高消耗用户及多端同步下载' },
    ],
    detailPath: '/dossier/brands/shandianshu.html',
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    rank: 4,
    affiliate: affiliateBySlug['yunjiexian'],
    badgeText: '均衡配额 · 月付与不限时双轨',
    ctaLabel: '前往 云界线 注册 / 选购',
    routeLineType: '多入口动态中转 + 常见亚太与欧美节点',
    protocols: ['Shadowsocks', 'Trojan / Clash Meta 适配'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'FlClash', 'v2rayNG'],
    hasPayg: true,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 22,
    annualEntryPrice: 96,
    peakSummary:
      '月付从 ¥22/150GB 起步，向上覆盖 300GB（¥40）与 600GB（¥66）两档高流量池，同时保留 ¥99 与 ¥199 两档不限时随心包。针对晚高峰长连接稳定性，可通过 Clash 分流规则分离高频 AI 请求与常规媒体流，降低并发抢占。',
    compactQuotaSummary:
      '月付 ¥22(150GB) / ¥40(300GB) / ¥66(600GB)；年付小包 ¥96；不限时随心/长享包 ¥99 / ¥199，8折码 yjx888',
    scenarioTags: ['大配额起步', '月付+按量双选', '性价比月付'],
    idealFor: '需要 150GB 起步月配额或希望同平台配置不限时备用包的个人用户',
    peakGuidance:
      '建议将轻云·基础版（¥22.00/月）作为首月测试基线，重点记录晚 21 点前后连续拉取大文件与 AI 接口的丢包表现。',
    riskAndBoundaries:
      '不限时按量包具体消耗倍率及年付小包细则以服务商控制面板说明为准，购买前务必核对节点倍率标注。',
    plans: [
      { name: '云界年付小包', priceText: '¥96.00/年', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付小包', quotaText: '基础年度轻量化配额', note: '仅适合轻度检索需求' },
      { name: '轻云·基础版', priceText: '¥22.00/月', numericMonthlyApprox: 22, billingCycle: 'monthly', cycleLabel: '月付入门', quotaText: '150GB/月', note: '入门档配额相对充裕' },
      { name: '凌云·进阶版', priceText: '¥40.00/月', numericMonthlyApprox: 40, billingCycle: 'monthly', cycleLabel: '月付进阶', quotaText: '300GB/月', note: '满足工作流与日常流媒体' },
      { name: '御云·高级版', priceText: '¥66.00/月', numericMonthlyApprox: 66, billingCycle: 'monthly', cycleLabel: '月付高配', quotaText: '600GB/月', note: '大流量多端并行选择' },
      { name: '闲云·随心包', priceText: '¥99.00/次', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '随心按量不限时', note: '低频备胎专线通道' },
      { name: '悠云·长享包', priceText: '¥199.00/次', numericMonthlyApprox: null, billingCycle: 'payg', cycleLabel: '不限时按量', quotaText: '长享按量不限时', note: '长期跨周期稳妥备选' },
    ],
    detailPath: '/dossier/brands/yunjiexian.html',
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    rank: 5,
    affiliate: affiliateBySlug['liulianyun'],
    badgeText: '阶梯月付 · 750GB大流量档',
    ctaLabel: '前往 榴莲云 注册 / 选购',
    routeLineType: '骨干入口中转 + 多区域负载分担',
    protocols: ['Shadowsocks', 'Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Sing-box'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 24,
    annualEntryPrice: 96,
    peakSummary:
      '提供从 ¥24/140GB 到 ¥100/750GB 的四档月付阶梯及 ¥96/年 60GB/月年付特惠版。晚高峰阶段面对大流量并发拉取，高配档位能避免配额过早见底；建议先选轻享包跑完两周晚间高峰后再评估月消耗。',
    compactQuotaSummary:
      '月付 ¥24(140GB) / ¥40(260GB) / ¥60(420GB) / ¥100(750GB)；年付特惠 ¥96(60GB/月)，8折码 ll88',
    scenarioTags: ['750GB大流量', '阶梯月付', '年付特惠可选'],
    idealFor: '需要 400GB～750GB 级月度配额、偏好按月灵活升降档的视频与开发用户',
    peakGuidance:
      '晚高峰建议按业务拆分 Proxy Group：日常开发与 AI 对话走低延迟亚太节点，大体积更新包走非拥塞备选落地点。',
    riskAndBoundaries:
      '未单列不限时按量包；不同节点区域在晚高峰可能存在速率差异，最终权益与优惠码 ll88 适用范围以官网为准。',
    plans: [
      { name: '榴莲包·年付特惠版', priceText: '¥96.00/年', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付特惠', quotaText: '60GB/月', note: '轻度年付试水/备选' },
      { name: '轻享包', priceText: '¥24.00/月', numericMonthlyApprox: 24, billingCycle: 'monthly', cycleLabel: '月付入门', quotaText: '140GB/月', note: '适合首月晚高峰压测' },
      { name: '畅享包', priceText: '¥40.00/月', numericMonthlyApprox: 40, billingCycle: 'monthly', cycleLabel: '月付主力', quotaText: '260GB/月', note: '日常办公与中等影音负载' },
      { name: '尊享包', priceText: '¥60.00/月', numericMonthlyApprox: 60, billingCycle: 'monthly', cycleLabel: '月付进阶', quotaText: '420GB/月', note: '多终端常态化使用' },
      { name: '榴莲王', priceText: '¥100.00/月', numericMonthlyApprox: 100, billingCycle: 'monthly', cycleLabel: '月付旗舰', quotaText: '750GB/月', note: '面向大流量重度用户' },
    ],
    detailPath: '/dossier/brands/liulianyun.html',
  },
  {
    slug: 'shenxing',
    name: '神行加速',
    rank: 6,
    affiliate: affiliateBySlug['shenxing'],
    badgeText: '清晰四档 · 低门槛起步',
    ctaLabel: '前往 神行加速 注册 / 选购',
    routeLineType: '多入口中转调优 + 常规亚太北美集群',
    protocols: ['Shadowsocks', 'Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Quantumult X'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: 23,
    annualEntryPrice: 96,
    peakSummary:
      '套餐结构精简直观：尝鲜包 ¥23/120GB、基础包 ¥40/260GB、尊享包 ¥72/520GB，外加 ¥96/年 60GB/月年付特惠版。在晚高峰跨省拥堵时段，可结合分流规则关闭无关后台更新，确保前景应用低抖动交互。',
    compactQuotaSummary:
      '月付 ¥23(120GB) / ¥40(260GB) / ¥72(520GB)；年付特惠版 ¥96/年(60GB/月)，8折码 sx0077',
    scenarioTags: ['结构精简', '月付试测友好', '年付入门可选'],
    idealFor: '希望快速选定档位、不想在繁杂套餐矩阵中反复比价的实战型用户',
    peakGuidance:
      '初次接入建议从神行·尝鲜包（¥23.00/月）开始，连续验证本地电信/联通/移动宽带在晚 20:00—23:00 的真实连通质量。',
    riskAndBoundaries:
      '不含独立不限时流量包；优惠码 sx0077 折后价格及套餐规则变动请以服务商页面实时条款为准。',
    plans: [
      { name: '神行-年付特惠版', priceText: '¥96.00/年', numericMonthlyApprox: 8, billingCycle: 'annual', cycleLabel: '年付特惠', quotaText: '60GB/月', note: '适合极轻度日常查询' },
      { name: '神行·尝鲜包', priceText: '¥23.00/月', numericMonthlyApprox: 23, billingCycle: 'monthly', cycleLabel: '月付尝鲜', quotaText: '120GB/月', note: '首月测线推荐起点' },
      { name: '神行·基础包', priceText: '¥40.00/月', numericMonthlyApprox: 40, billingCycle: 'monthly', cycleLabel: '月付主力', quotaText: '260GB/月', note: '工作娱乐均衡覆盖' },
      { name: '神行·尊享包', priceText: '¥72.00/月', numericMonthlyApprox: 72, billingCycle: 'monthly', cycleLabel: '月付高配', quotaText: '520GB/月', note: '适合高配额刚需' },
    ],
    detailPath: '/dossier/brands/shenxing.html',
  },
  {
    slug: 'edgenova',
    name: '边缘节点',
    rank: 7,
    affiliate: affiliateBySlug['edgenova'],
    badgeText: '多梯度可选 · 边缘入口取向',
    ctaLabel: '前往 边缘节点 注册 / 选购',
    routeLineType: '边缘入口调度 + 常用主流协议兼容',
    protocols: ['Clash Meta / Mihomo', 'Shadowsocks / Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Sing-box'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '定位侧重区域边缘接入调优与主流代理客户端适配。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；晚高峰接入时建议先选最小月付周期检验本地宽带至最近入口节点的抖动收敛情况。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 xk808）',
    scenarioTags: ['多梯度周期', '备选线路参考', '优惠码可用'],
    idealFor: '需要比对不同边缘入口在本地晚高峰表现、补充第二路线观察的进阶用户',
    peakGuidance:
      '在客户端内开启延迟历史记录对比，优先保留晚高峰 20:00—23:00 丢包率较低的节点作为固定工作组。',
    riskAndBoundaries:
      '本档案不预估具体套餐金额，所有实时价格、流量配额及优惠码 xk808 适用规则以服务商结算页为准。',
    plans: [],
    detailPath: '/dossier/brands/edgenova.html',
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    rank: 8,
    affiliate: affiliateBySlug['jilianyun'],
    badgeText: '多梯度可选 · 多端兼容',
    ctaLabel: '前往 极连云 注册 / 选购',
    routeLineType: '多区中转线路 + 常见通用客户端支持',
    protocols: ['Shadowsocks', 'Trojan / VLESS'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '面向桌面与移动多平台提供统一订阅分发，支持常见规则引擎直连导入。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；建议使用短周期入口包实测晚间高峰时段页面加载与远程终端保活表现。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 JLY888）',
    scenarioTags: ['多梯度周期', '通用客户端支持', '优惠码可用'],
    idealFor: '关注常规客户端开箱导入体验、希望扩展晚高峰备选节点的测试用户',
    peakGuidance:
      '晚高峰连接异常时请先核对本地系统时间同步与 DNS 劫持情况，再行切换备用区域入口。',
    riskAndBoundaries:
      '各档位设备数限制、流量重置日及优惠码 JLY888 有效期以极连云官方注册面板为准。',
    plans: [],
    detailPath: '/dossier/brands/jilianyun.html',
  },
  {
    slug: 'sujie',
    name: '速界',
    rank: 9,
    affiliate: affiliateBySlug['sujie'],
    badgeText: '多梯度可选 · 高效分流取向',
    ctaLabel: '前往 速界 注册 / 选购',
    routeLineType: '亚太与欧美多区域节点调度',
    protocols: ['Shadowsocks', 'Trojan / Mihomo'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'Karing'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '强调多区域节点并行接入与轻量客户端快速切换体验。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；推荐结合 Clash/Shadowrocket 规则分流，在晚高峰避免国内直连流量误入代理通道。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 sujie888）',
    scenarioTags: ['多梯度周期', '规则分流适配', '优惠码可用'],
    idealFor: '熟悉规则分流配置、寻找多节点池进行晚高峰低延迟比选的用户',
    peakGuidance:
      '建议在晚 21:00 负载峰值期测试常用海外工作站与 AI 工具响应速度，避免仅看白天空载测速。',
    riskAndBoundaries:
      '请先选择最短月付档试错，具体套餐额度与优惠码 sujie888 折扣规则以官网页面为准。',
    plans: [],
    detailPath: '/dossier/brands/sujie.html',
  },
  {
    slug: 'yuntu',
    name: '云图机场',
    rank: 10,
    affiliate: affiliateBySlug['yuntu'],
    badgeText: '多梯度可选 · 直达注册',
    ctaLabel: '前往 云图机场 注册 / 选购',
    routeLineType: '常规多区节点架构',
    protocols: ['Shadowsocks', 'Trojan / Clash 兼容'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: false,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '提供常规多区节点与多平台订阅链接支持。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；入网前建议通过月付起步验证晚高峰 20:00—23:00 的连续性，确认契合个人宽带环境后再考虑长周期。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（直达注册）',
    scenarioTags: ['多梯度周期', '直达注册通道', '月付实测建议'],
    idealFor: '倾向直接进入注册面板浏览最新在售周期与地区分布的用户',
    peakGuidance:
      '跨省/跨网用户应重点观察晚间高并发时段 TCP 建连耗时，优先选择延迟波动幅值较小的节点。',
    riskAndBoundaries:
      '无固定站外折扣码公示，任何促销活动或价格调整均以服务商注册页与面板公告为准。',
    plans: [],
    detailPath: '/dossier/brands/yuntu.html',
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    rank: 11,
    affiliate: affiliateBySlug['kexinyun'],
    badgeText: '多梯度可选 · 稳定取向',
    ctaLabel: '前往 可信云 注册 / 选购',
    routeLineType: '中转与主流区域节点组合',
    protocols: ['Shadowsocks', 'Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Quantumult X'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '注重常用地区节点的常态连通与多客户端订阅兼容性。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；晚高峰时段适合搭配自动故障转移组（Fallback）使用，降低单一入口波动对在线会议或对话中断的影响。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 kxy80）',
    scenarioTags: ['多梯度周期', '故障转移兼容', '优惠码可用'],
    idealFor: '需要稳健备用路线、看重客户端订阅长期可更新性的办公用户',
    peakGuidance:
      '配置 Fallback 策略组时建议将健康检查间隔设为合理阈值，避免频繁触发无意义的节点抖动切换。',
    riskAndBoundaries:
      '不承诺任何静态 SLA 或永久在线保证，优惠码 kxy80 适用条件及套餐详情以结算页为准。',
    plans: [],
    detailPath: '/dossier/brands/kexinyun.html',
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    rank: 12,
    affiliate: affiliateBySlug['guangnianti'],
    badgeText: '多梯度可选 · 广域覆盖',
    ctaLabel: '前往 光年梯 注册 / 选购',
    routeLineType: '亚太主力与冷门区域节点补充',
    protocols: ['Shadowsocks', 'Trojan / VLESS'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayNG', 'Sing-box'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '兼顾常用亚太落地与基础欧美区域需求。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；针对晚高峰高延迟问题，建议在本地客户端关闭非必要全局代理，通过精细化 GeoSite 规则降低并发负载。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 GNT80）',
    scenarioTags: ['多梯度周期', '广域节点', '优惠码可用'],
    idealFor: '同时存在亚太高频交互与欧美地区访问诉求的跨境研究及用户',
    peakGuidance:
      '欧美方向物理距离基数较大，晚高峰建议优先筛选具有优质国内入口转发的节点以抑制丢包重传。',
    riskAndBoundaries:
      '具体地区列表、流媒体解锁状态与优惠码 GNT80 抵扣额度以服务商实时面板为准。',
    plans: [],
    detailPath: '/dossier/brands/guangnianti.html',
  },
  {
    slug: 'shunyun',
    name: '瞬云',
    rank: 13,
    affiliate: affiliateBySlug['shunyun'],
    badgeText: '多梯度可选 · 直达注册',
    ctaLabel: '前往 瞬云 注册 / 选购',
    routeLineType: '轻量通用中转架构',
    protocols: ['Shadowsocks', 'Trojan / Clash 兼容'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: false,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '提供常规分档的订阅方案，支持一键导入主流 PC 与移动端代理工具。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；建议新用户遵循先短周期试跑原则，实测本地晚高峰速率曲线后再决策续费。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（直达注册）',
    scenarioTags: ['多梯度周期', '直达注册通道', '轻量试错'],
    idealFor: '寻找多品牌交叉测试样本、预算偏向可控短周期尝试的用户',
    peakGuidance:
      '试测阶段重点关注晚间 20:30—22:30 连续 15 分钟的视频缓冲或 SSH 保活丢包情况。',
    riskAndBoundaries:
      '未提供公开固定优惠码，实际套餐周期与价格请在官方注册入口页核验后按需选购。',
    plans: [],
    detailPath: '/dossier/brands/shunyun.html',
  },
  {
    slug: 'kuaili',
    name: '快狸快狸',
    rank: 14,
    affiliate: affiliateBySlug['kuaili'],
    badgeText: '多梯度可选 · 轻简体验',
    ctaLabel: '前往 快狸快狸 注册 / 选购',
    routeLineType: '主流区域中转节点配置',
    protocols: ['Shadowsocks', 'Trojan'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'FlClash'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: true,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '强调桌面与手机端基础配置的快速上手体验。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；晚高峰接入建议启用支持 Meta 内核的客户端以获得更稳定的 TLS 握手与 DNS 解析表现。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（优惠码 kl888）',
    scenarioTags: ['多梯度周期', '轻简上手', '优惠码可用'],
    idealFor: '偏好快速导入即用、同时希望预留优惠码入口进行首月核验的用户',
    peakGuidance:
      '避免在晚高峰开启系统自带浏览器内置安全 DNS 冲突项，防止与客户端 Fake-IP 模式相互干扰。',
    riskAndBoundaries:
      '所有在售方案配额、并发连接上限及优惠码 kl888 细则均以快狸快狸官方网站结算页面为准。',
    plans: [],
    detailPath: '/dossier/brands/kuaili.html',
  },
  {
    slug: 'kunpeng',
    name: '鲲鹏加速',
    rank: 15,
    affiliate: affiliateBySlug['kunpeng'],
    badgeText: '多梯度可选 · 直达注册',
    ctaLabel: '前往 鲲鹏加速 注册 / 选购',
    routeLineType: '多区兼容线路组合',
    protocols: ['Shadowsocks', 'Trojan / VLESS'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    hasPayg: false,
    hasMonthlyEntry: true,
    hasAnnualPromo: true,
    hasCoupon: false,
    startingMonthlyPrice: null,
    annualEntryPrice: null,
    peakSummary:
      '支持标准订阅格式与常见客户端一键拉取，提供按月及跨周期套餐供选。多梯度月付/年付可选，具体档位与结算价以服务商页面为准；作为多线容灾体系中的观察备选时，建议先用月付检验晚高峰峰值表现。',
    compactQuotaSummary: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准（直达注册）',
    scenarioTags: ['多梯度周期', '直达注册通道', '多线备选'],
    idealFor: '有跨品牌主备容灾规划、需要扩展额外备选订阅源的用户',
    peakGuidance:
      '建议将备选订阅配置为手动切换或低优先级 Fallback，以便在主线波动时迅速接管关键业务流量。',
    riskAndBoundaries:
      '无外部统一折扣码信息，请在官方注册面板实时确认价格、条款与自身实际适用边界。',
    plans: [],
    detailPath: '/dossier/brands/kunpeng.html',
  },
];

export const BRAND_MAP: Record<string, BrandProfile> = Object.fromEntries(
  BRAND_PROFILES.map((b) => [b.slug, b])
);

export const PRIMARY_BRAND = BRAND_PROFILES[0];

export function getBrandStats() {
  const totalBrands = BRAND_PROFILES.length;
  const disclosedPlanCount = BRAND_PROFILES.reduce((sum, b) => sum + b.plans.length, 0);
  const couponCount = BRAND_PROFILES.filter((b) => Boolean(b.affiliate.couponCode)).length;
  const paygBrandCount = BRAND_PROFILES.filter((b) => b.hasPayg).length;
  const monthlyPrices = BRAND_PROFILES.map((b) => b.startingMonthlyPrice).filter(
    (v): v is number => v !== null
  );
  const minMonthlyPrice = monthlyPrices.length ? Math.min(...monthlyPrices) : 19;

  return {
    totalBrands,
    disclosedPlanCount,
    couponCount,
    paygBrandCount,
    minMonthlyPrice,
  };
}
