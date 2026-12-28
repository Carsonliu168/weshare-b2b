import { useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CATEGORIES,
  CATEGORY_EN,
  activeSchools,
  activeSchoolsEn,
  articlesEn,
  articlesEnOf,
  hasIndexEn,
  isHomepage,
  type ArticleEn,
} from '../../data/campus';
import ArticleBody from './ArticleBody';
import CoverageItem from './CoverageItem';
import { useCampusPage } from './useCampusPage';

// 學校新聞英文版，版面跟英文首頁 /en 一致（白底）。只留回英文首頁的連結，不放推銷內容
const link = 'text-[#1F3A68] underline underline-offset-4 hover:opacity-75';

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

function Layout({ zhPath, children }: { zhPath: string; children: ReactNode }) {
  useCampusPage();
  return (
    <div lang="en" className="font-inter bg-white text-slate-700 min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-2 flex items-center justify-between gap-4 text-sm">
          <Link to="/en" className="py-2 text-base leading-tight font-semibold text-slate-900 tracking-tight">
            Weshare <span className="inline-block">International Digital</span>
          </Link>
          <Link to={zhPath} hrefLang="zh-TW" className="shrink-0 py-2 text-slate-600 hover:text-slate-900">中文</Link>
        </div>
      </header>
      <main className="flex-1 w-full px-5 md:px-6 py-8 md:py-14">{children}</main>
      <footer className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-500">
        <Link to="/en" className="inline-block py-2 hover:text-slate-800">Weshare International Digital</Link>
      </footer>
    </div>
  );
}

function Meta({ article: a, linkSchool }: { article: ArticleEn; linkSchool?: boolean }) {
  return (
    <div className="mt-2 text-sm text-slate-500">
      <p>
        {linkSchool ? (
          <Link to={`/en/campus/school/${a.school.code}`} className={link}>{a.school.nameEn}</Link>
        ) : (
          a.school.nameEn
        )}{' '}
        · <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.categories.map((c) => CATEGORY_EN[c]).join(', ')}
      </p>
      {a.fieldEn && (
        <p className="mt-1">
          Field: <span className="font-semibold text-slate-700">{a.fieldEn}</span>
        </p>
      )}
      {/* 誰發的新聞稿要一眼看得出來，學校自己發的不能算成維訊的 */}
      <p
        className={`mt-2 inline-block rounded border px-2 py-0.5 text-xs font-semibold ${
          a.selfPublished ? 'border-slate-300 text-slate-600' : 'border-[#1F3A68] bg-[#1F3A68] text-white'
        }`}
      >
        {a.selfPublished ? 'Previously published by the school' : 'Distributed by Weshare International Digital'}
      </p>
    </div>
  );
}

const chip = 'inline-flex items-center min-h-[40px] px-4 rounded-full text-sm border transition-colors';
const on = 'bg-[#1F3A68] text-white border-[#1F3A68] font-semibold';
const off = 'text-slate-600 border-slate-300 hover:border-[#1F3A68] hover:text-[#1F3A68]';

// 操作跟中文列表（CampusIndex）一致：分類篩選，點校名只看該校
export function CampusIndexEn() {
  const { code } = useParams();
  const [category, setCategory] = useState<string | null>(null);
  const school = activeSchoolsEn.find((s) => s.code === code);
  const pool = code ? articlesEnOf(code) : articlesEn;
  const categories = CATEGORIES.filter((c) => pool.some((a) => a.categories.includes(c)));
  const shown = category ? pool.filter((a) => a.categories.includes(category)) : pool;
  const zhPath = activeSchools.some((s) => s.code === code) ? `/campus/school/${code}` : '/campus';

  return (
    <Layout zhPath={zhPath}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
          {school ? `News from ${school.nameEn}` : 'Campus News from Taiwan'}
        </h1>
        <p className="mt-3 mb-5 text-slate-600 leading-relaxed">
          Awards, research and international projects from schools in Taiwan.
        </p>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Filter by category">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? 'all'}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`${chip} ${category === c ? on : off}`}
              >
                {c ? CATEGORY_EN[c] : 'All topics'}
              </button>
            ))}
          </div>
        )}

        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-5 text-sm" aria-label="Browse by school">
          <span className="text-slate-500">School</span>
          {[{ code: undefined, nameEn: 'All' }, ...activeSchoolsEn].map((s) => (
            <Link
              key={s.code ?? 'all'}
              to={s.code ? `/en/campus/school/${s.code}` : '/en/campus'}
              aria-current={code === s.code ? 'page' : undefined}
              className={`py-2 ${code === s.code ? 'text-[#1F3A68] font-semibold' : 'text-slate-600 hover:text-[#1F3A68]'}`}
            >
              {s.nameEn}
            </Link>
          ))}
        </nav>

        {shown.length === 0 && <p className="py-16 text-center text-slate-500">No stories yet.</p>}
        <ul className={shown.length > 0 ? 'divide-y divide-slate-200 border-y border-slate-200' : 'hidden'}>
          {shown.map((a) => (
            <li key={a.id}>
              <Link to={`/en/campus/${a.id}`} className="group flex gap-4 md:gap-6 py-5">
                {a.image ? (
                  <img src={a.image} alt="" loading="lazy" className="w-24 h-24 md:w-44 md:h-32 flex-shrink-0 rounded-lg object-cover" />
                ) : (
                  // 沒有學校授權圖片時，用校名佔位
                  <div
                    aria-hidden="true"
                    className="w-24 h-24 md:w-44 md:h-32 flex-shrink-0 rounded-lg flex items-center justify-center p-2 text-center bg-slate-100 border border-slate-200 text-[#1F3A68] text-sm md:text-lg font-semibold leading-snug"
                  >
                    {a.school.nameEn}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h2 className="text-slate-900 font-semibold text-base md:text-xl leading-snug group-hover:text-[#1F3A68] group-hover:underline underline-offset-4">
                    {a.titleEn}
                  </h2>
                  <Meta article={a} />
                  <p className="mt-2 hidden md:block text-sm text-slate-600 leading-relaxed line-clamp-2">{a.summaryEn}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}

export function CampusArticleEn() {
  const { id } = useParams();
  const a = articlesEn.find((item) => item.id === id);

  if (!a) {
    return (
      <Layout zhPath="/campus">
        <div className="max-w-3xl mx-auto py-16 text-center">
          <p>We couldn’t find this story.</p>
          <Link to="/en" className={`inline-block mt-4 ${link}`}>Weshare International Digital home</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout zhPath={a.hasZh ? `/campus/${a.id}` : '/campus'}>
      <article className="max-w-3xl mx-auto">
        <h1 className="text-slate-900 font-bold leading-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.4rem)' }}>
          {a.titleEn}
        </h1>
        <Meta article={a} linkSchool={hasIndexEn} />
        <p className="mt-5 text-base md:text-lg text-slate-800 leading-relaxed">{a.summaryEn}</p>

        {a.factsEn.length > 0 && (
          <section className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 md:px-6 md:py-5">
            <h2 className="font-semibold text-sm md:text-base mb-1 text-[#1F3A68]">Key facts</h2>
            <dl className="divide-y divide-slate-200">
              {a.factsEn.map((fact, i) => (
                <div key={i} className="flex gap-4 py-1.5 md:py-2 text-sm md:text-base">
                  <dt className="w-24 md:w-32 flex-shrink-0 text-slate-500">{fact.label}</dt>
                  <dd className="min-w-0 flex-1 text-slate-900 font-semibold break-words">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="mt-8 space-y-4 text-base leading-relaxed md:leading-loose">
          <ArticleBody
            paragraphs={a.bodyEn}
            photos={a.photos.map((p) => ({ src: p.src, caption: p.captionEn }))}
            note={a.photoNoteEn || `Photo courtesy of ${a.school.nameEn}`}
            captionClass="text-slate-700"
            noteClass="text-slate-500"
          />
        </div>

        {!!a.coverage?.length && (
          <section className="mt-8 border-t border-slate-200 pt-5 text-sm">
            <h2 className="font-semibold text-base text-slate-900">Press release published on</h2>
            <p className="mt-1 text-slate-600 leading-relaxed">
              {a.selfPublished
                ? 'The school published this press release itself. The text above is a summary by Weshare International Digital.'
                : 'Weshare International Digital distributed the English press release. It appears in the press release sections of these sites.'}
            </p>
            <ul className="mt-3 space-y-3">
              {a.coverage.map((c) => (
                <CoverageItem key={c.url} item={c} />
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 border-t border-slate-200 pt-5 text-sm leading-relaxed">
          {isHomepage(a.sourceUrl) ? 'School website' : a.hasZh ? 'Original story in Chinese' : 'Original on the school’s website'}: {a.school.nameEn},{' '}
          <a href={a.sourceUrl} target="_blank" rel="noopener" className={link}>{new URL(a.sourceUrl).hostname}</a>
        </p>
        {hasIndexEn && (
          <Link to="/en/campus" className="inline-block mt-4 py-2 text-sm text-[#1F3A68]">← All stories</Link>
        )}
      </article>
    </Layout>
  );
}
