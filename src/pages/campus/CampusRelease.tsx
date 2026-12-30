import { Link, useParams } from 'react-router-dom';
import { articles, isHomepage } from '../../data/campus';
import ArticleBody from './ArticleBody';
import ArticleDate from './ArticleDate';
import CampusLayout from './CampusLayout';

// 完整新聞稿頁：從文章頁下方的「完整新聞稿」點進來
export default function CampusRelease() {
  const { id } = useParams();
  const a = articles.find((item) => item.id === id && item.releaseBody.length > 0);

  if (!a) {
    return (
      <CampusLayout>
        <div className="max-w-3xl mx-auto py-16 text-center text-white/70">
          <p>找不到這篇新聞稿。</p>
          <Link to="/campus" className="inline-block mt-4 text-gold underline">回學校新聞專區</Link>
        </div>
      </CampusLayout>
    );
  }

  return (
    <CampusLayout>
      <article className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold text-gold">新聞稿</p>
        <h1 className="mt-2 text-white font-bold leading-snug" style={{ fontSize: 'clamp(1.35rem, 4.5vw, 2.2rem)' }}>
          {a.releaseTitle}
        </h1>
        <p className="mt-3 text-sm text-white/65">
          維訊國際數位刊登・<ArticleDate date={a.date} originalDate={a.originalDate} />
        </p>

        <section className="mt-6 border-t border-white/10 pt-6 space-y-4 text-base text-white/85 leading-loose">
          <ArticleBody
            paragraphs={a.releaseBody}
            photos={a.photos.map((p) => ({ src: p.src, caption: p.caption }))}
            note={a.photoNote || `照片由${a.school.name}提供`}
            captionClass="text-white/85"
            noteClass="text-white/65"
          />
        </section>

        <p className="mt-8 border-t border-white/10 pt-5 text-sm text-white/70 leading-relaxed break-words">
          新聞稿提供：{a.school.name}（{isHomepage(a.sourceUrl) ? '學校網站' : '原文'}：
          <a href={a.sourceUrl} target="_blank" rel="noopener" className="text-gold underline break-all">
            {new URL(a.sourceUrl).hostname}
          </a>
          ）
        </p>
        <Link to={`/campus/${a.id}`} className="inline-block mt-6 py-2 text-sm text-gold">← 回新聞摘要</Link>
      </article>
    </CampusLayout>
  );
}
