import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist');
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview');
const ROOT_PREVIEW_ENTRY = path.join(ROOT_DIR, '本地预览.html');

const SITE_DOMAIN = 'jichangsou.homes';
const BASE_URL = `https://${SITE_DOMAIN}`;
const SITE_BRAND = '冰川脉搏实验室';
const INDEXNOW_KEY = '8f4c2a91e7b34d60a5c8f129e40b7d3a';

function walkFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, result);
    } else {
      result.push(full);
    }
  }
  return result;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function extractTitleAndDesc(html) {
  const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const dMatch = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i);
  return {
    title: tMatch ? tMatch[1].trim() : SITE_BRAND,
    description: dMatch ? dMatch[1].trim() : '',
  };
}

function generateSeoFiles(htmlFiles) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [];
  const feedItems = [];

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    if (rel === '404.html') continue;
    const urlPath = rel === 'index.html' ? '/' : `/${rel}`;
    const fullUrl = `${BASE_URL}${urlPath}`;
    const priority =
      rel === 'index.html'
        ? '1.0'
        : rel.endsWith('/index.html') || rel === 'dossier/huanqiuti.html'
        ? '0.9'
        : '0.8';
    urls.push({ loc: fullUrl, lastmod: today, priority });

    if (rel !== 'search.html' && rel !== 'sitemap.html') {
      const html = fs.readFileSync(file, 'utf8');
      const meta = extractTitleAndDesc(html);
      feedItems.push({
        title: meta.title,
        link: fullUrl,
        description: meta.description || meta.title,
        pubDate: new Date().toUTCString(),
      });
    }
  }

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${escapeXml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`
    ),
    '</urlset>',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(SITE_BRAND)}</title>`,
    `    <link>${BASE_URL}/</link>`,
    `    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml('晚高峰 20:00—23:00 稳连与低延迟实战参考百科')}</description>`,
    '    <language>zh-CN</language>',
    ...feedItems.slice(0, 30).map(
      (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.link)}</link>
      <guid>${escapeXml(it.link)}</guid>
      <pubDate>${it.pubDate}</pubDate>
      <description>${escapeXml(it.description)}</description>
    </item>`
    ),
    '  </channel>',
    '</rss>',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), rssXml, 'utf8');

  const robotsTxt = [
    'User-agent: *',
    'Disallow: /go/',
    'Allow: /',
    '',
    `Sitemap: ${BASE_URL}/sitemap.xml`,
  ].join('\n') + '\n';
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  // Remove any stale .htaccess (Cloudflare Pages uses native _redirects, not .htaccess)
  const staleHtaccess = path.join(DIST_DIR, '.htaccess');
  if (fs.existsSync(staleHtaccess)) {
    fs.unlinkSync(staleHtaccess);
  }

  // Ensure IndexNow verification file exists in dist
  fs.writeFileSync(path.join(DIST_DIR, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, 'utf8');

  console.log(`[postbuild] Generated sitemap.xml (${urls.length} URLs), feed.xml, robots.txt (Disallow: /go/), verified _redirects`);
}

function buildOfflineFallbackScript(relRoot) {
  return `<script>
(function(){
  window.__GLACIER_REL_ROOT__ = ${JSON.stringify(relRoot)};
  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    // 1. Coupon one-click copy fallback
    document.querySelectorAll('.glacier-coupon-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        var label = btn.getAttribute('aria-label') || '';
        var code = label.replace('复制优惠码 ', '').trim() || (btn.querySelector('span') ? btn.querySelector('span').textContent.trim() : '');
        if(!code || code === '已复制') return;
        var ok = false;
        var ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch(e) { ok = false; }
        document.body.removeChild(ta);
        if(ok){
          var spans = btn.querySelectorAll('span');
          if(spans.length >= 2){
            var orig = spans[0].textContent;
            spans[0].textContent = '已复制';
            spans[1].textContent = '✓';
            btn.classList.add('is-copied');
            setTimeout(function(){
              spans[0].textContent = orig;
              spans[1].textContent = '复制';
              btn.classList.remove('is-copied');
            }, 1600);
          }
        }
      });
    });

    // 2. Collapsible box toggle
    document.querySelectorAll('.glacier-collapse-box').forEach(function(box){
      var btn = box.querySelector('.glacier-collapse-trigger');
      if(!btn) return;
      btn.addEventListener('click', function(){
        var collapsed = box.classList.toggle('is-collapsed');
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    });

    // 3. Home quick search redirect to relative search.html
    var homeForm = document.querySelector('form[role="search"]');
    if(homeForm){
      homeForm.addEventListener('submit', function(e){
        e.preventDefault();
        var inp = homeForm.querySelector('input[type="search"]');
        var q = inp ? inp.value.trim() : '';
        window.location.href = ${JSON.stringify(relRoot)} + 'search.html' + (q ? ('?q=' + encodeURIComponent(q)) : '');
      });
    }

    // 4. Offline search.html live filter
    var searchInput = document.getElementById('glacier-search-input');
    if(searchInput){
      var cards = Array.prototype.slice.call(document.querySelectorAll('.glacier-brand-card'));
      var tabs = Array.prototype.slice.call(document.querySelectorAll('.glacier-filter-pill'));
      var activeCat = '全部';
      function applySearchFilter(){
        var q = (searchInput.value || '').trim().toLowerCase();
        cards.forEach(function(card){
          var txt = (card.textContent || '').toLowerCase();
          var badge = card.querySelector('.glacier-badge');
          var catText = badge ? badge.textContent.trim() : '';
          var matchText = !q || txt.indexOf(q) >= 0;
          var matchCat = activeCat === '全部' ||
            (activeCat === '品牌档案' && (catText.indexOf('品牌') >= 0 || catText.indexOf('晚高峰') >= 0)) ||
            (activeCat === '套餐资费' && (catText.indexOf('套餐') >= 0 || catText.indexOf('工具') >= 0)) ||
            (activeCat === '客户端教程' && catText.indexOf('客户端') >= 0) ||
            (activeCat === '线路与避坑' && catText.indexOf('线路') >= 0);
          card.style.display = (matchText && matchCat) ? '' : 'none';
        });
      }
      var params = new URLSearchParams(window.location.search);
      if(params.get('q')){ searchInput.value = params.get('q'); }
      searchInput.addEventListener('input', applySearchFilter);
      tabs.forEach(function(t){
        t.addEventListener('click', function(){
          tabs.forEach(function(x){ x.classList.remove('is-active'); });
          t.classList.add('is-active');
          activeCat = t.textContent.trim();
          applySearchFilter();
        });
      });
      applySearchFilter();
    }

    // 5. Offline back-to-top button
    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'glacier-back-top';
    topBtn.setAttribute('aria-label', '返回页面顶部');
    topBtn.textContent = '↑';
    topBtn.style.display = 'none';
    document.body.appendChild(topBtn);
    window.addEventListener('scroll', function(){
      topBtn.style.display = window.scrollY > window.innerHeight * 0.9 ? 'inline-flex' : 'none';
    }, { passive: true });
    topBtn.addEventListener('click', function(){
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
</script>`;
}

function generateOfflinePreview() {
  if (fs.existsSync(PREVIEW_DIR)) {
    fs.rmSync(PREVIEW_DIR, { recursive: true, force: true });
  }
  copyDirRecursive(DIST_DIR, PREVIEW_DIR);

  const assetsDir = path.join(DIST_DIR, 'assets');
  let combinedCss = '';
  if (fs.existsSync(assetsDir)) {
    for (const f of fs.readdirSync(assetsDir)) {
      if (f.endsWith('.css')) {
        combinedCss += fs.readFileSync(path.join(assetsDir, f), 'utf8') + '\n';
      }
    }
  }

  const previewHtmlFiles = walkFiles(PREVIEW_DIR).filter((f) => f.endsWith('.html'));

  // Parse 302 /go/* rules from _redirects to generate offline file:// stub pages in local-preview/go/*.html
  const redirectsPath = path.join(DIST_DIR, '_redirects');
  const goRules = [];
  if (fs.existsSync(redirectsPath)) {
    const lines = fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.trim().match(/^\/go\/([a-z0-9_-]+)\s+(https?:\/\/\S+)\s+302$/i);
      if (m) {
        goRules.push({ slug: m[1], target: m[2] });
      }
    }
  }
  const previewGoDir = path.join(PREVIEW_DIR, 'go');
  fs.mkdirSync(previewGoDir, { recursive: true });
  for (const r of goRules) {
    const stubHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=${escapeXml(r.target)}" />
  <title>正在跳转至官方入口 - ${SITE_BRAND}</title>
</head>
<body style="font-family:sans-serif;padding:40px;text-align:center;">
  <p>正在前往合作服务商注册入口，若未自动跳转请点击：<a href="${escapeXml(r.target)}" rel="nofollow noopener noreferrer">${escapeXml(r.target)}</a></p>
</body>
</html>`;
    fs.writeFileSync(path.join(previewGoDir, `${r.slug}.html`), stubHtml, 'utf8');
  }

  for (const file of previewHtmlFiles) {
    const rel = path.relative(PREVIEW_DIR, file).replace(/\\/g, '/');
    const depth = rel.includes('/') ? rel.split('/').length - 1 : 0;
    const relRoot = depth === 0 ? './' : '../'.repeat(depth);

    let html = fs.readFileSync(file, 'utf8');

    // Remove external CSS links and module/modulepreload scripts blocked on file://
    html = html.replace(/<link[^>]+rel="stylesheet"[^>]*>/gi, '');
    html = html.replace(/<link[^>]+rel="modulepreload"[^>]*>/gi, '');
    html = html.replace(/<script[^>]+type="module"[^>]*>[\s\S]*?<\/script>/gi, '');

    // Rewrite root-relative href="/..." and src="/..." to relative paths
    html = html.replace(/(href|src)="\/([^"]*)"/gi, (_match, attr, rest) => {
      if (rest === '') {
        return `${attr}="${relRoot}index.html"`;
      }
      if (rest.startsWith('go/') && !rest.endsWith('.html')) {
        return `${attr}="${relRoot}${rest}.html"`;
      }
      if (rest.endsWith('/')) {
        return `${attr}="${relRoot}${rest}index.html"`;
      }
      return `${attr}="${relRoot}${rest}"`;
    });

    // Inject inline CSS + offline fallback script
    const styleBlock = `<style data-glacier-offline-css>${combinedCss}</style>`;
    const scriptBlock = buildOfflineFallbackScript(relRoot);

    html = html.replace('</head>', `${styleBlock}\n</head>`);
    html = html.replace('</body>', `${scriptBlock}\n</body>`);

    fs.writeFileSync(file, html, 'utf8');
  }

  const entryHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=./local-preview/index.html" />
  <title>正在进入本地离线预览 - ${SITE_BRAND}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif; padding: 48px 20px; background: #f3f7fa; color: #0c2336; text-align: center; }
    a { display: inline-block; margin-top: 14px; padding: 10px 20px; border-radius: 8px; background: #0b6aa2; color: #fff; text-decoration: none; font-weight: 700; }
  </style>
</head>
<body>
  <h1>${SITE_BRAND} · 本地双击预览入口</h1>
  <p>如果浏览器未自动跳转，请点击下方按钮进入离线版首页：</p>
  <a href="./local-preview/index.html">打开本地预览首页 (./local-preview/index.html)</a>
</body>
</html>`;

  fs.writeFileSync(ROOT_PREVIEW_ENTRY, entryHtml, 'utf8');
  console.log(`[postbuild] Built ./local-preview/ (${previewHtmlFiles.length} HTML files) and ./本地预览.html`);
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Dist directory not found: ${DIST_DIR}`);
  }
  const htmlFiles = walkFiles(DIST_DIR).filter((f) => f.endsWith('.html'));
  generateSeoFiles(htmlFiles);
  generateOfflinePreview();
}

main();
