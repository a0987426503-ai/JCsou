#!/usr/bin/env node
/**
 * IndexNow 增量提交脚本
 * 规范：仅允许通过命令行参数显式传入本次新增或改动的具体 URL，严禁全站批量刷提交。
 *
 * 用法示例：
 *   node push_indexnow.js https://jichangsou.homes/dossier/huanqiuti.html
 *   node push_indexnow.js /peak-rankings/iepl-dedicated.html /clients/clash-verge-meta.html
 */

const HOST = 'jichangsou.homes';
const KEY = '8f4c2a91e7b34d60a5c8f129e40b7d3a';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2).filter(Boolean);

if (args.length === 0 || args.includes('--all') || args.includes('-a')) {
  console.error(
    [
      '错误：必须通过命令行显式传入本次新增或变动的 URL（禁止全站批量刷提交）。',
      '示例：',
      `  node push_indexnow.js https://${HOST}/dossier/huanqiuti.html`,
      '  node push_indexnow.js /telemetry/peak-window-2026.html',
    ].join('\n')
  );
  process.exit(1);
}

if (args.length > 20) {
  console.error('安全拦截：单次传入 URL 超过 20 条，请仅提交本次实际更新的页面。');
  process.exit(1);
}

const urlList = args.map((raw) => {
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    const parsed = new URL(raw);
    if (parsed.hostname !== HOST) {
      throw new Error(`域名不匹配：${raw} 不属于 ${HOST}`);
    }
    return parsed.toString();
  }
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  return `https://${HOST}${normalized}`;
});

async function submit() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log('准备向 IndexNow 提交以下增量 URL：');
  urlList.forEach((u) => console.log('  -', u));

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (!res.ok) {
    console.error(`提交失败：HTTP ${res.status}`, text);
    process.exit(1);
  }

  console.log(`提交成功：HTTP ${res.status}`, text || '(Accepted)');
}

submit().catch((err) => {
  console.error('执行异常：', err.message || err);
  process.exit(1);
});
