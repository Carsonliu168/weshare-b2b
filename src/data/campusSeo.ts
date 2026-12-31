import { CATEGORY_EN, activeSchools, activeSchoolsEn, articles, articlesEn, articlesEnOf, articlesOf, hasIndexEn, isHomepage } from './campus';

// 學校新聞專區各頁的標題、描述與結構化資料；預渲染（scripts/prerender.mjs）與前端換頁共用
export interface PageSeo {
  path: string;
  title: string;
  description: string;
  lastmod?: string;
  ogType?: string;
  image?: string;
  jsonLd?: object;
  lang?: 'en';
  // 中英文互相對應的頁面，預渲染時寫成 hreflang
  alternates?: { zh: string; en: string };
}

const SITE = 'https://www.weshareai.tw';
const BRAND = '維訊國際數位';
const BRAND_EN = 'Weshare International Digital';
const absolute = (src: string) => (/^https?:/.test(src) ? src : SITE + src);

// 跟 index.html 的公司資料是同一個 @id
const ORG_ID = `${SITE}/#organization`;
const publisher = (name: string) => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name,
  url: SITE,
  logo: { '@type': 'ImageObject', url: `${SITE}/logo-icon.png` },
});

// 完整新聞稿頁用的刊物名稱，讓搜尋引擎和 AI 知道是維訊國際數位的刊物
const weshareWire = {
  '@type': 'Periodical',
  '@id': `${SITE}/#weshare-wire`,
  name: 'Weshare Wire',
  alternateName: '維訊數媒',
  url: `${SITE}/campus`,
  publisher: { '@type': 'Organization', '@id': ORG_ID, name: BRAND, alternateName: BRAND_EN, url: SITE },
};
const indexAlternates = hasIndexEn ? { zh: '/campus', en: '/en/campus' } : undefined;
const schoolAlternates = (code: string) =>
  hasIndexEn && articlesOf(code).length > 0 && articlesEnOf(code).length > 0
    ? { zh: `/campus/school/${code}`, en: `/en/campus/school/${code}` }
    : undefined;
const alternatesOf = (id: string) => ({ zh: `/campus/${id}`, en: `/en/campus/${id}` });

const zhPages: PageSeo[] = [
  {
    path: '/campus',
    title: `學校新聞專區｜${BRAND}`,
    description: '台灣各級學校的獲獎與成果新聞，由維訊國際數位刊登。',
    lastmod: articles[0]?.date,
    alternates: indexAlternates,
  },
  ...activeSchools.map((school) => ({
    path: `/campus/school/${school.code}`,
    title: `${school.name}新聞｜學校新聞專區｜${BRAND}`,
    description: `${school.name}的獲獎與成果新聞，由維訊國際數位刊登。`,
    lastmod: articlesOf(school.code)[0]?.date,
    alternates: schoolAlternates(school.code),
  })),
  ...articles.map((a) => ({
    path: `/campus/${a.id}`,
    title: `${a.title}｜${a.school.name}｜${BRAND}`,
    description: a.summary,
    lastmod: a.date,
    ogType: 'article',
    image: a.image && absolute(a.image),
    alternates: a.bodyEn.length > 0 ? alternatesOf(a.id) : undefined,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: a.title,
      description: a.summary,
      datePublished: a.date,
      articleSection: a.categories,
      keywords: a.field,
      inLanguage: 'zh-TW',
      image: [absolute(a.image ?? '/og-image-v3.png')],
      author: { '@type': 'EducationalOrganization', name: a.school.name, ...(a.school.website && { url: a.school.website }) },
      publisher: publisher(BRAND),
      mainEntityOfPage: `${SITE}/campus/${a.id}`,
      isBasedOn: isHomepage(a.sourceUrl) ? undefined : a.sourceUrl,
    },
  })),
];

// 完整新聞稿頁
const releasePages: PageSeo[] = articles
  .filter((a) => a.releaseBody.length > 0)
  .map((a) => ({
    path: `/campus/${a.id}/press`,
    title: `${a.releaseTitle}｜${BRAND}`,
    description: a.summary,
    lastmod: a.date,
    ogType: 'article',
    image: a.image && absolute(a.image),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: a.releaseTitle,
      description: a.summary,
      datePublished: a.date,
      articleSection: a.categories,
      keywords: a.field,
      inLanguage: 'zh-TW',
      image: [absolute(a.image ?? '/og-image-v3.png')],
      author: { '@type': 'EducationalOrganization', name: a.school.name, ...(a.school.website && { url: a.school.website }) },
      publisher: publisher(BRAND),
      isPartOf: weshareWire,
      mainEntityOfPage: `${SITE}/campus/${a.id}/press`,
      isBasedOn: isHomepage(a.sourceUrl) ? undefined : a.sourceUrl,
    },
  }));

// 國際新聞發佈區的文章
const enPages: PageSeo[] = articlesEn.map((a) => ({
  path: `/en/campus/${a.id}`,
  lang: 'en',
  title: `${a.titleEn} | ${BRAND_EN}`,
  description: a.summaryEn,
  lastmod: a.date,
  ogType: 'article',
  image: a.image && absolute(a.image),
  alternates: a.hasZh ? alternatesOf(a.id) : undefined,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.titleEn,
    description: a.summaryEn,
    datePublished: a.date,
    articleSection: a.categories.map((c) => CATEGORY_EN[c]),
    keywords: a.fieldEn,
    inLanguage: 'en',
    image: [absolute(a.image ?? '/en/og-image.jpg')],
    author: { '@type': 'EducationalOrganization', name: a.school.nameEn, ...(a.school.website && { url: a.school.website }) },
    publisher: publisher('Weshare International Digital'),
    mainEntityOfPage: `${SITE}/en/campus/${a.id}`,
    isBasedOn: isHomepage(a.sourceUrl) ? undefined : a.sourceUrl,
  },
}));

const enIndex: PageSeo = {
  path: '/en/campus',
  lang: 'en',
  title: `Campus News from Taiwan | ${BRAND_EN}`,
  description: 'News from schools in Taiwan, in English, with links to where each press release was published.',
  lastmod: articlesEn[0]?.date,
  alternates: indexAlternates,
};

const enSchoolPages: PageSeo[] = activeSchoolsEn.map((school) => ({
  path: `/en/campus/school/${school.code}`,
  lang: 'en',
  title: `News from ${school.nameEn} | ${BRAND_EN}`,
  description: `News from ${school.nameEn}, in English, with links to where each press release was published.`,
  lastmod: articlesEnOf(school.code)[0]?.date,
  alternates: schoolAlternates(school.code),
}));

export const campusPages: PageSeo[] = [...zhPages, ...releasePages, ...(hasIndexEn ? [enIndex, ...enSchoolPages] : []), ...enPages];
