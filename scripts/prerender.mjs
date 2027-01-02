// 自動化預渲染腳本
// 用 React 官方 SSR 功能，把各路由頁面算成靜態 HTML，各自輸出成獨立的 index.html
// 這樣爬蟲（Google、NotebookLM 等）不需要執行 JavaScript 就能讀到完整內容，
// 而且 /faq、/en 等網址直接訪問或重新整理時，伺服器也能直接找到對應的靜態頁面。
// 每次 `npm run build` 都會自動重新執行，永遠跟最新的網站內容同步，不會有過期問題

import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import React from 'react';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(__dirname, '..');

// 每個路由的路徑、對應的元件、以及各自的 SEO meta 資訊
const routes = [
  {
    path: '/',
    url: 'https://www.weshareai.tw/',
    componentKey: 'HomePage',
    outFile: 'dist/index.html',
    title: '國際新聞稿發佈｜AP、Reuters 發稿與海外買家情報｜維訊國際數位',
    description: '涵蓋全球五大洲 120+ 國家的通訊社媒體發稿，結合 AI 數據智能，為企業、品牌與政府機關提供國際媒體曝光與 B2B 買家情報服務。',
    ogDescription: '全球媒體聲量 × AI 數據智能 = 可量化的商機與影響力', // 首頁社群分享沿用原標語
  },
  {
    path: '/faq',
    url: 'https://www.weshareai.tw/faq',
    componentKey: 'FAQ',
    outFile: 'dist/faq/index.html',
    title: '國際新聞稿與海外買家情報常見問題｜維訊國際數位',
    description: '關於維訊全球媒體發稿、海外買家情報與合作流程的常見問題整理。',
    faqSchema: true, // 同一組問答只標記一處（Google 規範），首頁不重複標記
  },
  {
    // 英文頁（給想進亞洲市場的外國企業，只談新聞發佈）
    path: '/en',
    url: 'https://www.weshareai.tw/en',
    componentKey: 'English',
    outFile: 'dist/en/index.html',
    lang: 'en',
    title: 'Asia Press Release Distribution from Taiwan | Weshare International Digital',
    description: 'Translate and distribute your press release across Taiwan, Hong Kong, Mainland China, Japan and Southeast Asia. One contact, local-language editing, and a full report of live links.',
    ogImage: 'https://www.weshareai.tw/en/og-image.jpg',
    faqKey: 'faqsEn',
  },
];

async function main() {
  const { HomePage, FAQ, faqs, English, faqsEn, CampusIndex, CampusArticle, CampusRelease, CampusIndexEn, CampusArticleEn, campusPages } = await import(resolve(root, 'dist-ssr/ssr-entry.js'));
  const components = { HomePage, FAQ, English, CampusIndex, CampusArticle, CampusRelease, CampusIndexEn, CampusArticleEn };
  const faqLists = { faqs, faqsEn };

  const indexPath = resolve(root, 'dist/index.html');
  const templateHtml = readFileSync(indexPath, 'utf-8');

  // 學校新聞專區：列表、各校標籤頁、每篇文章各產生一頁
  const campusRoutes = campusPages.map((page) => ({
    ...page,
    url: `https://www.weshareai.tw${page.path}`,
    outFile: `dist${page.path}/index.html`,
    ogImage: page.image ?? (page.lang === 'en' ? 'https://www.weshareai.tw/en/og-image.jpg' : undefined),
    // 用路由樣式渲染，元件才讀得到網址裡的學校代號與文章編號
    ...(page.path === '/campus'
      ? { pattern: '/campus', componentKey: 'CampusIndex' }
      : page.path.startsWith('/campus/school/')
        ? { pattern: '/campus/school/:code', componentKey: 'CampusIndex' }
        : page.path === '/en/campus'
        ? { pattern: '/en/campus', componentKey: 'CampusIndexEn' }
        : page.path.startsWith('/en/campus/school/')
        ? { pattern: '/en/campus/school/:code', componentKey: 'CampusIndexEn' }
        : page.path.startsWith('/en/campus/')
        ? { pattern: '/en/campus/:id', componentKey: 'CampusArticleEn' }
        : page.path.endsWith('/press')
        ? { pattern: '/campus/:id/press', componentKey: 'CampusRelease' }
        : { pattern: '/campus/:id', componentKey: 'CampusArticle' }),
  }));

  for (const route of [...routes, ...campusRoutes]) {
    const Component = components[route.componentKey];
    const appHtml = renderToString(
      React.createElement(
        StaticRouter,
        { location: route.path },
        route.pattern
          ? React.createElement(
              Routes,
              null,
              React.createElement(Route, { path: route.pattern, element: React.createElement(Component) })
            )
          : React.createElement(Component)
      )
    );

    const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    // 用函式當替換值，避免內容裡的 $ 符號被 String.replace 當成特殊語法
    let html = templateHtml
      .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
      .replace(/<title>.*?<\/title>/, () => `<title>${esc(route.title)}</title>`)
      .replace(
        /<meta name="description" content=".*?" \/>/,
        () => `<meta name="description" content="${esc(route.description)}" />`
      )
      .replace(
        /<link rel="canonical" href=".*?" \/>/,
        () => `<link rel="canonical" href="${route.url}" />`
      );

    // 社群分享標籤（LINE / Facebook / X）：每頁各自對應，不再一律顯示首頁資訊
    const setMeta = (src, attr, key, value) =>
      src.replace(
        new RegExp(`<meta ${attr}="${key}" content=".*?" \\/>`),
        () => `<meta ${attr}="${key}" content="${esc(value)}" />`
      );
    const shareDesc = route.ogDescription ?? route.description;
    html = setMeta(html, 'property', 'og:title', route.title);
    html = setMeta(html, 'property', 'og:description', shareDesc);
    html = setMeta(html, 'property', 'og:url', route.url);
    html = setMeta(html, 'name', 'twitter:title', route.title);
    html = setMeta(html, 'name', 'twitter:description', shareDesc);
    if (route.ogImage) {
      html = setMeta(html, 'property', 'og:image', route.ogImage);
      html = setMeta(html, 'name', 'twitter:image', route.ogImage);
    }
    if (route.ogType) html = setMeta(html, 'property', 'og:type', route.ogType);
    if (route.jsonLd) {
      const json = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c');
      html = html.replace('</head>', () => `<script type="application/ld+json">${json}</script>\n  </head>`);
    }
    if (route.lang) {
      html = html.replace('<html lang="zh-TW">', () => `<html lang="${route.lang}">`);
    }
    // 英文頁用 Carson 指定的英文公司名（結構化資料也一致）
    if (route.lang === 'en') {
      html = html
        .replace('"name": "維訊國際數位有限公司"', () => '"name": "Weshare International Digital"')
        .replace('"alternateName": ["維訊國際數位", "Weshare International Digital"]', () => '"alternateName": ["維訊國際數位", "維訊國際數位有限公司"]')
        .replace('"addressLocality": "台中市"', () => '"addressLocality": "Taichung"')
        .replace(/"description": "涵蓋全球[^"]*"/, () => '"description": "Press release translation and distribution across Asia and worldwide, based in Taichung, Taiwan."')
        .replace(/"serviceType": \[[^\]]*\]/, () => '"serviceType": ["Press release distribution", "Press release translation"]');
    }
    // 中英文頁互相標示語言版本（hreflang）：首頁對應 /en，學校新聞對應各自的英文版
    const alternates = route.path === '/' || route.path === '/en' ? { zh: '/', en: '/en' } : route.alternates;
    if (alternates) {
      html = html.replace(
        '</head>',
        () => `<link rel="alternate" hreflang="zh-TW" href="https://www.weshareai.tw${alternates.zh}" />\n    <link rel="alternate" hreflang="en" href="https://www.weshareai.tw${alternates.en}" />\n  </head>`
      );
    }

    // FAQPage 結構化資料：直接取自 src/data/faqs.ts，與頁面上顯示的問答永遠一致
    if (route.faqSchema || route.faqKey) {
      const list = route.faqKey ? faqLists[route.faqKey] : faqs;
      const faqJson = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: list.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }).replace(/</g, '\\u003c');
      html = html.replace(
        '</head>',
        `<script type="application/ld+json">${faqJson}</script>\n  </head>`
      );
    }

    const outPath = resolve(root, route.outFile);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html, 'utf-8');
    console.log(`[prerender] ${route.path} 完成，注入內容長度: ${appHtml.length} 字元 → ${route.outFile}`);
  }

  // 學校新聞專區的網址自動加進 sitemap.xml
  const sitemapPath = resolve(root, 'dist/sitemap.xml');
  const entries = campusRoutes
    .map((r) => `  <url>\n    <loc>${r.url}</loc>\n${r.lastmod ? `    <lastmod>${r.lastmod}</lastmod>\n` : ''}  </url>\n`)
    .join('');
  writeFileSync(sitemapPath, readFileSync(sitemapPath, 'utf-8').replace('</urlset>', () => `${entries}</urlset>`), 'utf-8');

  // 這兩個網址沒有自己的頁面時，導回專區首頁。英文文章兩篇以上會有 /en/campus，就不用導
  const serveConfigPath = resolve(root, 'dist/serve.json');
  const serveConfig = JSON.parse(readFileSync(serveConfigPath, 'utf-8'));
  for (const source of ['/en/campus', '/campus/school']) {
    if (!campusRoutes.some((r) => r.path === source)) serveConfig.redirects.push({ source, destination: '/campus', type: 302 });
  }
  writeFileSync(serveConfigPath, JSON.stringify(serveConfig, null, 2), 'utf-8');
}

main().catch((err) => {
  // 失敗就中止部署，正式網站會停在上一個正常版本，避免新文章變成 404 卻沒人發現
  console.error('[prerender] 失敗，中止部署:', err.message);
  process.exit(1);
});
