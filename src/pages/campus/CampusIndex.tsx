import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, activeSchools, articles, articlesOf, newsroomEnPath, schoolEnPath } from '../../data/campus';
import ArticleList from './ArticleList';
import CampusLayout from './CampusLayout';

const chip = 'inline-flex items-center min-h-[40px] px-4 rounded-full text-sm border transition-colors';
const on = 'bg-gold text-navy border-gold font-semibold';
const off = 'text-white/80 border-white/20 hover:border-gold hover:text-gold';

// /campus 是全部文章；/campus/school/:code 是單一學校的標籤頁
export default function CampusIndex() {
  const { code } = useParams();
  const [category, setCategory] = useState<string | null>(null);
  const school = activeSchools.find((s) => s.code === code);
  const pool = code ? articlesOf(code) : articles;
  // 只列有文章的分類，而且兩種以上才需要篩選
  const categories = CATEGORIES.filter((c) => pool.some((a) => a.categories.includes(c)));
  const shown = category ? pool.filter((a) => a.categories.includes(category)) : pool;

  return (
    <CampusLayout enPath={code ? schoolEnPath(code) : newsroomEnPath} notice={code && '目前僅提供中文版'}>
      <div className="max-w-4xl mx-auto">
        <h1 className="font-playfair text-gold font-bold" style={{ fontSize: 'clamp(1.7rem, 5vw, 2.6rem)' }}>
          {school ? `${school.name}新聞` : '學校新聞專區'}
        </h1>
        <p className="mt-2 mb-5 text-sm md:text-base text-white/70 leading-relaxed">
          台灣各級學校的獲獎與成果
        </p>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="依分類篩選">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? 'all'}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`${chip} ${category === c ? on : off}`}
              >
                {c ?? '全部分類'}
              </button>
            ))}
          </div>
        )}

        {activeSchools.length > 1 && (
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-5 text-sm" aria-label="依學校瀏覽">
            <span className="text-white/60">學校</span>
            {[{ code: undefined, name: '全部' }, ...activeSchools].map((s) => (
              <Link
                key={s.code ?? 'all'}
                to={s.code ? `/campus/school/${s.code}` : '/campus'}
                aria-current={code === s.code ? 'page' : undefined}
                className={`py-2 ${code === s.code ? 'text-gold font-semibold' : 'text-white/80 hover:text-gold'}`}
              >
                {s.name}
              </Link>
            ))}
          </nav>
        )}

        <ArticleList articles={shown} />
      </div>
    </CampusLayout>
  );
}
