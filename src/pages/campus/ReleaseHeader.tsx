import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { activeSchools, articles, type CampusArticle } from '../../data/campus';
import { readSaved } from '../../lib/savedReleases';
import { useFitText } from '../../lib/useFitText';

type Panel = 'search' | 'menu' | 'en';

const iconButton = 'p-1.5 text-[#3C4043] hover:text-[#0F4C81]';
const enButton = 'p-1.5 text-[15px] text-[#3C4043] hover:text-[#0F4C81]';
const menuLink = 'block py-2.5 hover:text-[#0F4C81]';
const menuTitle = 'pt-4 pb-1 text-[13px] font-bold tracking-[0.05em] text-[#0F4C81]';

const pathOf = (a: CampusArticle) => (a.releaseBody.length > 0 ? `/campus/${a.id}/press` : `/campus/${a.id}`);

const search = (query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return articles.filter((a) => {
    const text = [a.title, a.releaseTitle, a.school.name, a.school.nameEn, a.field, ...a.categories, a.summary, ...a.body, ...a.releaseBody]
      .join(' ')
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
};

function Results({ items }: { items: CampusArticle[] }) {
  return (
    <ul className="divide-y divide-[#E0E0E0]">
      {items.map((a) => (
        <li key={a.id}>
          <Link to={pathOf(a)} className="block py-3 hover:text-[#0F4C81]">
            <span className="block text-[13px] text-[#5F6368]">{a.school.name}・{a.date}</span>
            <span className="mt-0.5 block font-semibold leading-snug">{a.releaseTitle ?? a.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// enPath 是這篇自己的英文版，沒有英文版時點 EN 只跳出說明卡片（不可以連到別篇的英文頁）
// 維訊電訊（Weshare Wire）刊物的標頭，用在完整新聞稿頁：左邊 Logo 與刊名，右邊搜尋、選單，下方雙細線與內文同寬
export default function ReleaseHeader({ enPath }: { enPath?: string }) {
  const { pathname } = useLocation();
  const brand = useFitText<HTMLSpanElement>(undefined, 0.65);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [query, setQuery] = useState('');
  const results = search(query);
  const saved = panel === 'menu' ? articles.filter((a) => readSaved().includes(a.id)) : [];

  const toggle = (next: Panel) => setPanel((current) => (current === next ? null : next));

  useEffect(() => setPanel(null), [pathname]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="relative z-20 bg-white px-5 md:px-6">
      <div className="max-w-3xl mx-auto min-h-[64px] py-2 flex items-center justify-between gap-3">
        <Link to="/campus" aria-label="維訊電訊 Weshare Wire 學校新聞" className="flex-1 min-w-0 flex items-center gap-2">
          <img src="/logo-icon.png" alt="" width={32} height={32} className="w-8 h-8 object-contain shrink-0" />
          <span ref={brand} className="flex-1 min-w-0 block">
            <span className="block w-max font-masthead text-[1.3125em] leading-none font-bold tracking-[-0.01em] text-[#111111]">Weshare Wire</span>
          </span>
        </Link>
        <nav aria-label="新聞稿頁功能" className="shrink-0 -mr-1.5 flex items-center gap-1 sm:gap-2 print:hidden">
          <button onClick={() => toggle('search')} aria-label="搜尋新聞" aria-expanded={panel === 'search'} className={iconButton}>
            {panel === 'search' ? <X size={20} aria-hidden="true" /> : <Search size={20} aria-hidden="true" />}
          </button>
          <button onClick={() => toggle('menu')} aria-label="選單" aria-expanded={panel === 'menu'} className={iconButton}>
            {panel === 'menu' ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          {enPath ? (
            <Link to={enPath} hrefLang="en" aria-label="English" className={enButton}>EN</Link>
          ) : (
            <button onClick={() => toggle('en')} aria-label="English" aria-expanded={panel === 'en'} className={enButton}>EN</button>
          )}
        </nav>
      </div>
      <div aria-hidden="true" className="max-w-3xl mx-auto h-[5px] border-y border-t-[#3C4043] border-b-[#8A8F98]" />

      {panel === 'en' && (
        <>
          {/* 2 秒後自己淡出；點卡片以外的地方可以提早關閉 */}
          <div className="fixed inset-0 print:hidden" onClick={() => setPanel(null)} />
          <div className="relative max-w-3xl mx-auto print:hidden">
            <div role="status" onAnimationEnd={() => setPanel(null)} className="animate-notice absolute right-0 top-2 rounded border border-[#E0E0E0] bg-white px-5 py-4 shadow-lg">
              <p className="font-bold text-[#1A1A1A]">國際版 International Edition</p>
              <p className="mt-1 text-sm text-[#5F6368]">本篇目前僅提供中文版</p>
            </div>
          </div>
        </>
      )}

      {(panel === 'search' || panel === 'menu') && (
        <div className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-b border-[#E0E0E0] bg-white px-5 md:px-6 pb-5 shadow-lg print:hidden">
          <div className="max-w-3xl mx-auto">
            {panel === 'search' ? (
              <>
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="輸入校名或關鍵字"
                  aria-label="搜尋學校新聞"
                  className="mt-4 mb-1 w-full rounded border border-[#BDC1C6] px-3 py-2.5 text-base outline-none focus:border-[#0F4C81]"
                />
                <Results items={results} />
                {query.trim() && results.length === 0 && <p className="pt-3 text-sm text-[#5F6368]">找不到相關新聞。</p>}
              </>
            ) : (
              <>
                <p className={menuTitle}>學校新聞</p>
                <Link to="/campus" className={menuLink}>全部新聞</Link>
                {activeSchools.map((s) => (
                  <Link key={s.code} to={`/campus/school/${s.code}`} className={menuLink}>{s.name}</Link>
                ))}
                {saved.length > 0 && (
                  <>
                    <p className={menuTitle}>我的收藏</p>
                    <Results items={saved} />
                  </>
                )}
                <Link to="/" className={`${menuLink} mt-2 border-t border-[#E0E0E0] text-sm text-[#5F6368]`}>維訊國際數位官網</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
