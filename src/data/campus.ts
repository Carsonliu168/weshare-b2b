// 學校新聞專區的資料來源：content/campus/ 底下的 JSON（由 Pages CMS 後台新增，欄位設定見 .pages.yml）
// 文章檔名就是網址：content/campus/articles/2026-12-26-093015.json → /campus/2026-12-26-093015

export const CATEGORIES = ['獲獎榮譽', '國際交流', '產學合作', '技術成果', '招生與活動'] as const;

export const CATEGORY_EN: Record<string, string> = {
  獲獎榮譽: 'Awards',
  國際交流: 'International Exchange',
  產學合作: 'Industry Collaboration',
  技術成果: 'Technology',
  招生與活動: 'Admissions and Events',
};

export interface School {
  code: string; // 網址用的英文代號
  name: string;
  shortName?: string; // 圖說用的簡稱，例：朝陽科大；沒填就用全名
  nameEn?: string; // 有英文版文章的學校必填
  website?: string;
}

// 新聞稿的海外刊登頁（選填）。shot 是刊登頁截圖；頁面下架時勾 removed，連結改為顯示截圖
export interface Coverage {
  name: string;
  nameEn?: string;
  url: string;
  shot?: string;
  removed?: boolean;
  linkZh?: boolean; // 中文頁也列出媒體名稱與連結（不放截圖）
}

// 新聞稿的中文媒體刊登頁（選填），只顯示在中文頁
export interface CoverageZh {
  name: string;
  title: string; // 刊登頁上的標題
  date: string;
  url: string;
  shot?: string;
  removed?: boolean;
}

export interface Photo {
  src: string;
  caption?: string;
  captionEn?: string;
}

export interface CampusArticle {
  id: string;
  title: string;
  school: School;
  date: string; // YYYY-MM-DD
  categories: string[]; // 一篇可以放兩個分類，第一個是主分類
  field?: string; // 應用領域，例：智慧醫療
  fieldEn?: string; // 有英文版且有填應用領域時必填
  summary: string;
  facts: { label: string; value: string }[];
  body: string[];
  sourceUrl: string;
  photos: Photo[];
  image?: string; // 列表縮圖與社群分享圖，取第一張照片
  photoNote?: string; // 照片來源說明，沒填就寫「照片由○○提供」
  photoNoteEn?: string;
  // 完整新聞稿（選填）：有填 releaseBody 才會產生 /campus/<id>/press，文章頁下方也會出現連結
  releaseTitle?: string;
  releaseBody: string[];
  dateline?: string; // 完整新聞稿開頭的地點，例：台中訊
  releaseTime?: string; // 完整新聞稿實際上線的時間，例：17:14
  coverageZh?: CoverageZh[];
  coverage?: Coverage[]; // 海外刊登，完整清單在英文頁；中文頁只列勾選 linkZh 的媒體連結
  // 英文版（選填）：有填 bodyEn 才會產生 /en/campus/ 的英文頁，這時英文標題和摘要必填
  titleEn?: string;
  summaryEn?: string;
  factsEn: { label: string; value: string }[];
  bodyEn: string[];
}

type RawArticle = Omit<CampusArticle, 'id' | 'school' | 'body' | 'image' | 'photos' | 'factsEn' | 'bodyEn' | 'releaseBody'> & {
  school: string;
  body: string;
  releaseBody?: string;
  photos?: Photo[];
  factsEn?: CampusArticle['factsEn'];
  bodyEn?: string;
};

const paragraphs = (text = '') => text.split(/\n+/).map((p) => p.trim()).filter(Boolean);

const schoolFiles = import.meta.glob<School>('../../content/campus/schools/*.json', { eager: true, import: 'default' });
const articleFiles = import.meta.glob<RawArticle>('../../content/campus/articles/*.json', { eager: true, import: 'default' });

export const schools: School[] = Object.values(schoolFiles).sort((a, b) => a.name.localeCompare(b.name, 'zh-TW'));

const REQUIRED = ['title', 'school', 'date', 'categories', 'summary', 'facts', 'body', 'sourceUrl'] as const;

const idOf = (file: string) => file.split('/').pop()!.replace(/\.json$/, '');

const findSchool = (code: string, id: string) => {
  const school = schools.find((s) => s.code === code);
  if (!school) throw new Error(`學校新聞 ${id} 找不到學校「${code}」，請先在後台「學校」新增`);
  return school;
};

// 中文新聞和國際新聞共用的欄位整理
const common = (raw: { date: string; sourceUrl: string; photos?: Photo[]; coverage?: Coverage[] }, id: string) => {
  if (!/^https?:\/\//.test(raw.sourceUrl)) throw new Error(`學校新聞 ${id} 的原文連結必須以 http 開頭`);
  const photos = raw.photos?.filter((p) => p.src) ?? [];
  return {
    date: raw.date.slice(0, 10),
    photos,
    image: photos[0]?.src,
    coverage: raw.coverage?.filter((c) => c.name && /^https?:\/\//.test(c.url)),
  };
};

const newestFirst = (a: { id: string; date: string }, b: { id: string; date: string }) =>
  b.date.localeCompare(a.date) || b.id.localeCompare(a.id);

export const articles: CampusArticle[] = Object.entries(articleFiles)
  .map(([file, raw]) => {
    const id = idOf(file);
    const missing = REQUIRED.filter((key) => !raw[key]?.length);
    if (missing.length) throw new Error(`學校新聞 ${id} 缺少欄位：${missing.join('、')}`);
    const school = findSchool(raw.school, id);
    if (raw.bodyEn && !(raw.titleEn && raw.summaryEn)) throw new Error(`學校新聞 ${id} 有英文內文，請補上英文標題和英文摘要`);
    if (raw.bodyEn && raw.field && !raw.fieldEn) throw new Error(`學校新聞 ${id} 有英文內文，請補上應用領域的英文`);
    if (raw.bodyEn && !school.nameEn) throw new Error(`學校新聞 ${id} 有英文版，請先在後台「學校」填「${school.name}」的英文校名`);
    if (raw.releaseBody && !raw.releaseTitle) throw new Error(`學校新聞 ${id} 有完整新聞稿，請補上新聞稿標題`);
    return {
      ...raw,
      ...common(raw, id),
      releaseBody: paragraphs(raw.releaseBody),
      coverageZh: raw.coverageZh
        ?.filter((c) => c.name && c.title && /^https?:\/\//.test(c.url))
        .map((c) => ({ ...c, date: c.date.slice(0, 10) })),
      id,
      school,
      body: paragraphs(raw.body),
      factsEn: raw.factsEn ?? [],
      bodyEn: paragraphs(raw.bodyEn),
    };
  })
  .sort(newestFirst);

// 國際新聞發佈區的文章：有英文版的中文新聞，加上 international/ 裡只有英文的新聞稿摘要
export interface ArticleEn {
  id: string;
  school: School;
  date: string;
  categories: string[];
  fieldEn?: string;
  titleEn: string;
  summaryEn: string;
  factsEn: { label: string; value: string }[];
  bodyEn: string[];
  sourceUrl: string;
  photos: Photo[];
  image?: string;
  photoNoteEn?: string;
  coverage?: Coverage[];
  hasZh: boolean; // 有沒有對應的中文頁
  selfPublished?: boolean; // 學校過去自己發的新聞稿，不是維訊發佈的
}

type RawArticleEn = Omit<ArticleEn, 'id' | 'school' | 'factsEn' | 'bodyEn' | 'photos' | 'image' | 'hasZh'> & {
  school: string;
  factsEn?: ArticleEn['factsEn'];
  bodyEn: string;
  photos?: Photo[];
};

const internationalFiles = import.meta.glob<RawArticleEn>('../../content/campus/international/*.json', { eager: true, import: 'default' });

const REQUIRED_EN = ['school', 'date', 'categories', 'titleEn', 'summaryEn', 'bodyEn', 'sourceUrl'] as const;

const international: ArticleEn[] = Object.entries(internationalFiles).map(([file, raw]) => {
  const id = idOf(file);
  const missing = REQUIRED_EN.filter((key) => !raw[key]?.length);
  if (missing.length) throw new Error(`國際新聞 ${id} 缺少欄位：${missing.join('、')}`);
  if (articles.some((a) => a.id === id)) throw new Error(`國際新聞 ${id} 跟學校新聞的檔名重複，請改檔名`);
  const school = findSchool(raw.school, id);
  if (!school.nameEn) throw new Error(`國際新聞 ${id}：請先在後台「學校」填「${school.name}」的英文校名`);
  return { ...raw, ...common(raw, id), id, school, factsEn: raw.factsEn ?? [], bodyEn: paragraphs(raw.bodyEn), hasZh: false };
});

export const articlesEn: ArticleEn[] = [
  ...articles.flatMap((a) =>
    a.bodyEn.length > 0 ? [{ ...a, titleEn: a.titleEn!, summaryEn: a.summaryEn!, hasZh: true }] : [],
  ),
  ...international,
].sort(newestFirst);

// 「國際新聞發佈區」的入口：只有一篇時直接開那篇，兩篇以上才有英文列表
export const hasIndexEn = articlesEn.length > 1;
export const newsroomEnPath = hasIndexEn ? '/en/campus' : articlesEn[0] && `/en/campus/${articlesEn[0].id}`;

export const articlesOf = (code: string) => articles.filter((a) => a.school.code === code);

// 只有刊登過文章的學校才有標籤頁
export const activeSchools = schools.filter((s) => articlesOf(s.code).length > 0);

export const articlesEnOf = (code: string) => articlesEn.filter((a) => a.school.code === code);

// 某一校的英文頁；這校沒有英文稿就是 undefined
export const schoolEnPath = (code: string) => {
  const [first] = articlesEnOf(code);
  if (!first) return undefined;
  return hasIndexEn ? `/en/campus/school/${code}` : `/en/campus/${first.id}`;
};

// 國際新聞發佈區有文章的學校，依英文校名排序
export const activeSchoolsEn = schools
  .filter((s) => articlesEnOf(s.code).length > 0)
  .sort((a, b) => a.nameEn!.localeCompare(b.nameEn!, 'en'));

// 學校官網還沒有這篇新聞時，原文連結會先填官網首頁，這時頁面不能寫「原文」
export const isHomepage = (url: string) => new URL(url).pathname === '/';
