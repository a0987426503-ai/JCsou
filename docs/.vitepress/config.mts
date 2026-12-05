import { defineConfig } from 'vitepress';
import { SITE_CONFIG } from '../data/site';

interface FaqItem {
  q: string;
  a: string;
}

function normalizeCanonicalPath(relativePath: string): string {
  const clean = relativePath.replace(/\\/g, '/');
  if (clean === 'index.md') return '/';
  if (clean.endsWith('/index.md')) {
    return '/' + clean.slice(0, -'index.md'.length) + 'index.html';
  }
  return '/' + clean.replace(/\.md$/, '.html');
}

function buildBreadcrumbs(relativePath: string, pageTitle: string) {
  const clean = relativePath.replace(/\\/g, '/');
  const crumbs: Array<{ name: string; item: string }> = [
    { name: '首页', item: `${SITE_CONFIG.baseUrl}/` },
  ];

  if (clean === 'index.md') return crumbs;

  const sectionNames: Record<string, string> = {
    'peak-rankings': '晚高峰榜',
    dossier: '品牌档案',
    telemetry: '线路观测',
    clients: '客户端志',
  };

  const parts = clean.split('/');
  if (parts.length >= 2 && sectionNames[parts[0]]) {
    const hubUrl = `${SITE_CONFIG.baseUrl}/${parts[0]}/index.html`;
    if (clean !== `${parts[0]}/index.md`) {
      crumbs.push({ name: sectionNames[parts[0]], item: hubUrl });
    }
  }

  crumbs.push({
    name: pageTitle,
    item: `${SITE_CONFIG.baseUrl}${normalizeCanonicalPath(relativePath)}`,
  });

  return crumbs;
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_CONFIG.brandName,
  description:
    '冰川脉搏实验室（Glacier Telemetry Briefing）：聚焦晚高峰 20:00—23:00 稳连与低延迟实战选型，提供 15 家机场与梯子品牌档案、透明套餐账本、客户端配置与线路观测报告。',
  cleanUrls: false,
  ignoreDeadLinks: [/^\/go\//],
  lastUpdated: true,
  appearance: false,
  head: [
    ['meta', { name: 'theme-color', content: '#0e3a56' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.brandName }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    [
      'link',
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: `${SITE_CONFIG.brandName} RSS`,
        href: `${SITE_CONFIG.baseUrl}/feed.xml`,
      },
    ],
  ],
  transformPageData(pageData) {
    const fm = pageData.frontmatter || {};
    const relPath = pageData.relativePath;
    const canonicalPath = normalizeCanonicalPath(relPath);
    const canonicalUrl = `${SITE_CONFIG.baseUrl}${canonicalPath}`;
    const rawTitle = (fm.seoTitle as string) || (fm.title as string) || pageData.title || SITE_CONFIG.brandName;
    const fullTitle = relPath === 'index.md' ? rawTitle : `${rawTitle} | ${SITE_CONFIG.brandName}`;
    const desc =
      (fm.description as string) ||
      pageData.description ||
      '聚焦 20:00—23:00 晚高峰稳连与低延迟实战的机场选型百科、套餐账本与客户端排查参考。';

    pageData.frontmatter.head = pageData.frontmatter.head || [];
    const head = pageData.frontmatter.head as any[];

    head.push(['link', { rel: 'canonical', href: canonicalUrl }]);
    head.push(['meta', { property: 'og:title', content: fullTitle }]);
    head.push(['meta', { property: 'og:description', content: desc }]);
    head.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    head.push(['meta', { property: 'og:type', content: relPath === 'index.md' ? 'website' : 'article' }]);

    const schemas: Record<string, unknown>[] = [];

    if (relPath === 'index.md') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        alternateName: SITE_CONFIG.subBrandName,
        url: `${SITE_CONFIG.baseUrl}/`,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.baseUrl}/search.html?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      });
    }

    const crumbs = buildBreadcrumbs(relPath, rawTitle);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    });

    if (relPath !== 'index.md' && fm.template !== 'search') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: rawTitle,
        description: desc,
        datePublished: (fm.date as string) || '2026-12-05',
        dateModified: (fm.updatedAt as string) || '2026-12-05',
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: `${SITE_CONFIG.baseUrl}/`,
        },
        mainEntityOfPage: canonicalUrl,
      });
    }

    const faqs = fm.faqs as FaqItem[] | undefined;
    if (Array.isArray(faqs) && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    for (const schema of schemas) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema)]);
    }
  },
});
