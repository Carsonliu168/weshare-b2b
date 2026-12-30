import { Link, useParams } from 'react-router-dom';
import { articles, isHomepage } from '../../data/campus';
import ArticleBody from './ArticleBody';
import ArticleDate from './ArticleDate';
import CampusLayout from './CampusLayout';
import CoverageZhItem from './CoverageZhItem';
import FieldTag from './FieldTag';

export default function CampusArticle() {
  const { id } = useParams();
  const a = articles.find((item) => item.id === id);

  if (!a) {
    return (
      <CampusLayout>
        <div className="max-w-3xl mx-auto py-16 text-center text-white/70">
          <p>找不到這篇文章。</p>
          <Link to="/campus" className="inline-block mt-4 text-gold underline">回學校新聞專區</Link>
        </div>
      </CampusLayout>
    );
  }

  return (
    <CampusLayout>
      <article className="max-w-3xl mx-auto">
        <h1 className="text-white font-bold leading-snug" style={{ fontSize: 'clamp(1.35rem, 4.5vw, 2.2rem)' }}>
          {a.title}
        </h1>
        <p className="mt-2 py-2 text-sm text-white/60">
          <Link to={`/campus/school/${a.school.code}`} className="text-gold underline underline-offset-4">
            {a.school.name}
          </Link>
          ・<ArticleDate date={a.date} originalDate={a.originalDate} />・{a.categories.join('、')}
        </p>
        {a.field && <FieldTag name={a.field} />}

        <p className="mt-2 text-[15px] md:text-lg text-white/90 leading-relaxed">{a.summary}</p>

        <section className="mt-4 rounded-xl border border-gold/40 bg-gold/5 px-4 py-3 md:px-6 md:py-5">
          <h2 className="text-gold font-semibold text-sm md:text-base mb-1">重點事實</h2>
          <dl className="divide-y divide-white/10">
            {a.facts.map((fact, i) => (
              <div key={i} className="flex gap-4 py-1.5 md:py-2 text-sm md:text-base">
                <dt className="w-24 md:w-32 flex-shrink-0 text-white/60">{fact.label}</dt>
                <dd className="min-w-0 flex-1 text-white font-semibold break-words">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6 border-t border-white/10 pt-6 space-y-4 text-base text-white/85 leading-loose">
          <ArticleBody
            paragraphs={a.body}
            photos={a.photos.map((p) => ({ src: p.src, caption: p.caption }))}
            note={a.photoNote || `照片由${a.school.name}提供`}
            captionClass="text-white/85"
            noteClass="text-white/65"
          />
        </section>

        {a.releaseBody.length > 0 && (
          <section className="mt-8 border-t border-white/10 pt-5">
            <h2 className="text-base font-semibold text-white">完整新聞稿</h2>
            <Link
              to={`/campus/${a.id}/press`}
              className="group mt-3 flex gap-4 rounded-md border border-white/15 p-4 hover:border-gold/60"
            >
              {a.image && (
                <img
                  src={a.image}
                  alt=""
                  loading="lazy"
                  className="shrink-0 self-start w-24 h-[72px] md:w-32 md:h-24 object-cover rounded"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] text-white/65">
                  維訊國際數位刊登 <time dateTime={a.date} className="ml-2">{a.date}</time>
                </span>
                <span className="mt-1 block text-[15px] md:text-base leading-relaxed text-white underline underline-offset-4 decoration-gold/60 group-hover:text-gold">
                  {a.releaseTitle}
                </span>
              </span>
            </Link>
          </section>
        )}

        {!!a.coverageZh?.length && (
          <section className="mt-8 border-t border-white/10 pt-5">
            <h2 className="text-base font-semibold text-white">中文媒體刊登</h2>
            <p className="mt-1 text-[13px] text-white/65">新聞稿由維訊發佈</p>
            <ul className="mt-3 space-y-3">
              {a.coverageZh.map((c) => (
                <CoverageZhItem key={c.url} item={c} />
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 border-t border-white/10 pt-5 text-sm text-white/70 leading-relaxed break-words">
          {isHomepage(a.sourceUrl) ? '學校網站' : '原文'}：{a.school.name}官網，
          <a href={a.sourceUrl} target="_blank" rel="noopener" className="text-gold underline break-all">
            {new URL(a.sourceUrl).hostname}
          </a>
        </p>
        <Link to="/campus" className="inline-block mt-6 py-2 text-sm text-gold">← 回學校新聞專區</Link>
      </article>
    </CampusLayout>
  );
}
