import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { newsroomEnPath } from '../../data/campus';
import { useCampusPage } from './useCampusPage';

// 左右兩個入口同一個規格，看起來要對稱
const tab = 'px-4 py-2.5 rounded-lg border text-sm font-semibold whitespace-nowrap';

// 專區刻意不用官網選單，也不放服務介紹與諮詢按鈕
export default function CampusLayout({ children }: { children: ReactNode }) {
  useCampusPage();

  return (
    <div className="font-inter bg-navy min-h-screen">
      <header className="fixed top-0 left-0 w-full z-[60] bg-navy/95 backdrop-blur border-b border-gold/20">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-2.5 flex items-center justify-between">
          <Link to="/campus" className={`${tab} border-gold/60 text-gold hover:border-gold`}>
            國內新聞發佈區
          </Link>
          {newsroomEnPath && (
            <Link
              to={newsroomEnPath}
              className={`${tab} border-gold bg-gold text-navy hover:bg-gold/90`}
            >
              國際新聞發佈區
            </Link>
          )}
        </div>
      </header>
      <main className="w-full pt-20 md:pt-28 pb-16 px-5 md:px-6">{children}</main>
      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm">
        <Link to="/" className="inline-block py-2 text-white/60 hover:text-gold">
          維訊國際數位
        </Link>
      </footer>
    </div>
  );
}
