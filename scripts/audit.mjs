import fs from 'node:fs';
import path from 'node:path';

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const distDir = path.resolve('docs/.vitepress/dist');
const previewDir = path.resolve('local-preview');

const distHtml = walk(distDir).filter((f) => f.endsWith('.html'));
const previewHtml = walk(previewDir).filter((f) => f.endsWith('.html'));

const forbidden = [
  '__SITE_DOMAIN__',
  '__SITE_BRAND__',
  '__SITE_SUBBRAND__',
  '__INDEXNOW_KEY__',
  '#R##N#',
  '#TAB#',
  '待实测核验',
  '用户提供套餐价格信息',
  '含推广链接，通过链接注册可能为本站带来佣金',
  '对照基线',
  '文章专题导航',
];

const rawAffiliateDomains = [
  'huanqiutiaff.com',
  'dalaoyunaff.com',
  'shandianshuaff.com',
  'yunjiexianaff.com',
  'liulianyunaff.com',
  'shenxingaff.com',
  'edgenovaaff.com',
  'jlyvipaff.com',
  'speedworldaff.cc',
  'ytjcok.org',
  'kosingaff.com',
  'gntvipaff.cc',
  'jichang.best',
  'kuailiaff.com',
  'kunpengjiasu.com',
];

let errors = 0;

for (const f of [...distHtml, ...previewHtml]) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const bad of forbidden) {
    if (txt.includes(bad)) {
      console.error('FORBIDDEN STRING:', bad, 'in', f);
      errors++;
    }
  }
}

for (const f of distHtml) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const txt = fs.readFileSync(f, 'utf8');
  const h1Matches = txt.match(/<h1\b/gi) || [];
  if (h1Matches.length !== 1) {
    console.error('H1 COUNT:', h1Matches.length, 'in', rel);
    errors++;
  }
  if (!txt.includes('rel="canonical"')) {
    console.error('MISSING CANONICAL in', rel);
    errors++;
  }
  if (!txt.includes('application/ld+json')) {
    console.error('MISSING JSON-LD in', rel);
    errors++;
  }

  // Verify NO raw external affiliate links remain in dist HTML
  for (const dom of rawAffiliateDomains) {
    if (txt.includes(dom)) {
      console.error('RAW AFFILIATE DOMAIN STILL IN DIST HTML:', dom, 'in', rel);
      errors++;
    }
  }

  // Verify every /go/* anchor has rel="nofollow noopener noreferrer" and target="_blank"
  const goAnchors = [...txt.matchAll(/<a\b[^>]*href="\/go\/[^"]*"[^>]*>/gi)].map((m) => m[0]);
  for (const tag of goAnchors) {
    if (!/rel="nofollow noopener noreferrer"/i.test(tag)) {
      console.error('MISSING rel="nofollow noopener noreferrer" on /go link in', rel, tag);
      errors++;
    }
    if (!/target="_blank"/i.test(tag)) {
      console.error('MISSING target="_blank" on /go link in', rel, tag);
      errors++;
    }
  }
}

const homeTxt = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const expectedGoPaths = [
  '/go/huanqiuti',
  '/go/dalaoyun',
  '/go/shandianshu',
  '/go/yunjiexian',
  '/go/liulianyun',
  '/go/shenxing',
  '/go/edgenova',
  '/go/jilianyun',
  '/go/sujie',
  '/go/yuntu',
  '/go/kexinyun',
  '/go/guangnianti',
  '/go/shunyun',
  '/go/kuaili',
  '/go/kunpeng',
];
for (const gp of expectedGoPaths) {
  if (!homeTxt.includes(`href="${gp}"`)) {
    console.error('MISSING /go PATH in home:', gp);
    errors++;
  }
}
if (!homeTxt.includes('@swbl1100')) {
  console.error('MISSING @swbl1100 in home');
  errors++;
}
if (!homeTxt.includes('编辑精选 · 全场景多梯度')) {
  console.error('MISSING primary badge in home');
  errors++;
}

// Verify _redirects and robots.txt, and confirm .htaccess is NOT present
const redirectsPath = path.join(distDir, '_redirects');
if (!fs.existsSync(redirectsPath)) {
  console.error('MISSING _redirects in dist');
  errors++;
} else {
  const rTxt = fs.readFileSync(redirectsPath, 'utf8');
  const rLines = rTxt.split(/\r?\n/);
  if (!rLines.includes('/index.html / 301')) {
    console.error('MISSING /index.html / 301 rule in _redirects');
    errors++;
  }
  for (const line of rLines) {
    if (!line.startsWith('/')) {
      console.error('INVALID _redirects line (must start with /):', JSON.stringify(line));
      errors++;
    }
  }
  for (const gp of expectedGoPaths) {
    if (!rTxt.includes(`${gp} `)) {
      console.error('MISSING 302 rule in _redirects:', gp);
      errors++;
    }
  }
}

const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  console.error('MISSING robots.txt in dist');
  errors++;
} else {
  const rbTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!rbTxt.includes('Disallow: /go/') || !rbTxt.includes('Sitemap: https://jichangsou.homes/sitemap.xml')) {
    console.error('INVALID robots.txt rules');
    errors++;
  }
}

if (fs.existsSync(path.join(distDir, '.htaccess'))) {
  console.error('FORBIDDEN .htaccess still exists in dist');
  errors++;
}

for (const f of previewHtml) {
  const rel = path.relative(previewDir, f).replace(/\\/g, '/');
  if (rel.startsWith('go/')) continue;
  const txt = fs.readFileSync(f, 'utf8');
  if (/type="module"/i.test(txt)) {
    console.error('FOUND module script in local-preview:', rel);
    errors++;
  }
  if (/(href|src)="\/([^/]|")/i.test(txt)) {
    console.error('FOUND root-relative path in local-preview:', rel);
    errors++;
  }
  if (!txt.includes('data-glacier-offline-css')) {
    console.error('MISSING inline CSS in local-preview:', rel);
    errors++;
  }
  const dir = path.dirname(f);
  const hrefs = [...txt.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (
      h.startsWith('http://') ||
      h.startsWith('https://') ||
      h.startsWith('#') ||
      h.startsWith('mailto:') ||
      h.startsWith('javascript:')
    ) {
      continue;
    }
    const cleanTarget = h.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;
    const resolved = path.resolve(dir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      console.error('BROKEN OFFLINE RELATIVE LINK:', h, 'in', rel);
      errors++;
    }
  }
}

const requiredRootFiles = [
  '8f4c2a91e7b34d60a5c8f129e40b7d3a.txt',
  'push_indexnow.js',
  '本地预览.html',
  'docs/public/_redirects',
  'docs/public/robots.txt',
  'docs/.vitepress/dist/_redirects',
  'docs/.vitepress/dist/sitemap.xml',
  'docs/.vitepress/dist/feed.xml',
  'docs/.vitepress/dist/robots.txt',
  'docs/.vitepress/dist/8f4c2a91e7b34d60a5c8f129e40b7d3a.txt',
  'docs/.vitepress/dist/pagefind/pagefind.js',
];
for (const rf of requiredRootFiles) {
  if (!fs.existsSync(path.resolve(rf))) {
    console.error('MISSING REQUIRED FILE:', rf);
    errors++;
  }
}

console.log(
  `AUDIT COMPLETE. Dist pages: ${distHtml.length}, Preview pages: ${previewHtml.length}, Errors: ${errors}`
);
process.exit(errors > 0 ? 1 : 0);
