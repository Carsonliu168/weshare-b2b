import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import EditionNotice from './EditionNotice';
import { useCampusPage } from './useCampusPage';

// 左右兩個入口同一個規格，看起來要對稱
const tab = 'px-4 py-2.5 rounded-lg border text-sm font-semibold whitespace-nowrap';

const tabIntl = `${tab} border-gold bg-gold text-navy hover:bg-gold/90`;

interface Props {
  children: ReactNode;
  enPath?: string; // 「國際新聞發佈區」要開的英文頁，必須是同一篇或同一校的
  notice?: string; // 沒有英文版時，點按鈕改跳出這段說明，不連到別校的英文稿
}

// 專區刻意不用官網選單，也不放服務介紹與諮詢按鈕
export default function CampusLayout({ children, enPath, notice }: Props) {
  useCampusPage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="font-inter bg-navy min-h-screen">
      {/* 點卡片以外的地方可以提早關閉 */}
      {open && <div className="fixed inset-0 z-50" onClick={() => setOpen(false)} />}
      <header className="fixed top-0 left-0 w-full z-[60] bg-navy/95 backdrop-blur border-b border-gold/20">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-2.5 flex items-center justify-between">
          <Link to="/campus" className={`${tab} border-gold/60 text-gold hover:border-gold`}>
            國內新聞發佈區
          </Link>
          {enPath ? (
            <Link to={enPath} className={tabIntl}>國際新聞發佈區</Link>
          ) : (
            notice && (
              <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className={tabIntl}>國際新聞發佈區</button>
            )
          )}
        </div>
        {open && notice && (
          <div className="absolute inset-x-0 top-full">
            <div className="max-w-6xl mx-auto px-5 md:px-6"><div className="relative">
              <EditionNotice text={notice} onClose={() => setOpen(false)} />
            </div></div>
          </div>
        )}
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
