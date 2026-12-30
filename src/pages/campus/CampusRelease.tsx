import { Link, useParams } from 'react-router-dom';
import { articles, isHomepage } from '../../data/campus';
import ArticleBody from './ArticleBody';
import ReleaseLayout from './ReleaseLayout';

const link = 'text-blue-800 underline underline-offset-4';

// 完整新聞稿頁：從文章頁下方的「完整新聞稿」點進來
export default function CampusRelease() {
  const { id } = useParams();
  const a = articles.find((item) => item.id === id && item.releaseBody.length > 0);

  if (!a) {
    return (
      <ReleaseLayout>
        <div className="max-w-3xl mx-auto py-16 text-center text-neutral-700">
          <p>找不到這篇新聞稿。</p>
          <Link to="/campus" className={`inline-block mt-4 ${link}`}>回學校新聞專區</Link>
        </div>
      </ReleaseLayout>
    );
  }

  return (
    <ReleaseLayout>
      <article className="max-w-3xl mx-auto">
        <h1 className="font-bold text-black leading-tight" style={{ fontSize: 'clamp(1.2rem, 6.2vw, 2.75rem)' }}>
          {/* 全形空格前後各自成行；數字前用不斷行空格，避免「TOP 50」被拆開 */}
          {a.releaseTitle!.split('\u3000').map((part, i) => (
            <span key={i} className="inline-block mr-[0.5em] last:mr-0">{part.replace(/ (?=\d)/g, '\u00a0')}</span>
          ))}
        </h1>
        <p className="mt-4 pb-5 border-b border-neutral-300 text-sm md:text-base text-neutral-600">
          編輯部｜<time dateTime={a.date}>{a.date}</time>
        </p>

        <section className="mt-6 space-y-5 text-[17px] md:text-lg text-neutral-900 leading-[1.9] md:leading-[1.9] [&_img]:rounded-none">
          <ArticleBody
            paragraphs={a.releaseBody}
            photos={a.photos.map((p) => ({ src: p.src, caption: p.caption }))}
            captionClass="text-neutral-800"
          />
        </section>

        <p className="mt-10 border-t border-neutral-300 pt-5 text-sm text-neutral-700 leading-relaxed break-words">
          {/* 來源只在文末標一次；照片另有來源說明時才分開寫 */}
          新聞稿{a.photos.length > 0 && !a.photoNote && '及照片'}提供：{a.school.name}（{isHomepage(a.sourceUrl) ? '學校網站' : '原文'}：
          <a href={a.sourceUrl} target="_blank" rel="noopener" className={`${link} inline-block`}>
            {new URL(a.sourceUrl).hostname}
          </a>
          ）
          {a.photos.length > 0 && a.photoNote && <span className="block">{a.photoNote}</span>}
        </p>
        <p className="mt-2 text-[13px] text-neutral-600 leading-relaxed">
          新聞稿由<Link to="/" className={link}>維訊國際數位（Weshare International Digital）</Link>刊登
        </p>
        <Link to={`/campus/${a.id}`} className="inline-block mt-6 py-2 text-sm font-semibold text-blue-800">← 回新聞摘要</Link>
      </article>
    </ReleaseLayout>
  );
}
