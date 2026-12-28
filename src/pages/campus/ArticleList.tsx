import { Link } from 'react-router-dom';
import type { CampusArticle } from '../../data/campus';
import FieldTag from './FieldTag';

function Thumbnail({ article }: { article: CampusArticle }) {
  const size = 'w-24 h-24 md:w-44 md:h-32 flex-shrink-0 rounded-lg';
  if (article.image) {
    return <img src={article.image} alt="" loading="lazy" className={`${size} object-cover`} />;
  }
  // 沒有學校授權圖片時，用品牌色與校名佔位
  return (
    <div
      aria-hidden="true"
      className={`${size} flex items-center justify-center p-2 text-center bg-gold/10 border border-gold/30 font-playfair text-gold text-sm md:text-lg font-semibold leading-snug`}
    >
      {article.school.name}
    </div>
  );
}

export default function ArticleList({ articles }: { articles: CampusArticle[] }) {
  if (articles.length === 0) {
    return <p className="py-16 text-center text-white/60">目前沒有文章。</p>;
  }
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {articles.map((a) => (
        <li key={a.id}>
          <Link to={`/campus/${a.id}`} className="group flex gap-4 md:gap-6 py-5">
            <Thumbnail article={a} />
            <div className="min-w-0 flex-1">
              <h2 className="text-white font-semibold text-base md:text-xl leading-snug group-hover:text-gold transition-colors">
                {a.title}
              </h2>
              <p className="mt-1.5 text-xs md:text-sm text-white/60">
                {a.school.name}・<time dateTime={a.date}>{a.date}</time>・<span className="text-gold whitespace-nowrap">{a.categories.join('、')}</span>
              </p>
              {a.field && <FieldTag name={a.field} />}
              <p className="mt-2 text-sm text-white/75 leading-relaxed line-clamp-2">{a.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
