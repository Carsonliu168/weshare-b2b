import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useCampusPage } from './useCampusPage';

// 完整新聞稿頁專用：白底黑字的刊物版面，頁首是維訊的報頭；其他專區頁面仍用 CampusLayout
export default function ReleaseLayout({ children }: { children: ReactNode }) {
  useCampusPage();

  return (
    <div className="font-inter bg-white text-neutral-900 min-h-screen">
      <header className="border-b-4 border-navy px-5 md:px-6">
        <div className="max-w-3xl mx-auto py-4 md:py-6 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 md:gap-4 min-w-0">
            <img src="/logo-icon.png" alt="" width={56} height={56} className="w-11 h-11 md:w-14 md:h-14 object-contain shrink-0" />
            <span className="min-w-0">
              <span className="block text-xl md:text-3xl font-bold tracking-wide text-navy whitespace-nowrap">維訊國際數位</span>
              <span className="mt-0.5 block text-[11px] md:text-sm text-neutral-600 whitespace-nowrap">Weshare International Digital</span>
            </span>
          </Link>
          <Link to="/campus" className="shrink-0 py-2 text-sm md:text-base font-semibold text-navy hover:underline underline-offset-4">
            學校新聞
          </Link>
        </div>
      </header>
      <main className="px-5 md:px-6 pt-7 md:pt-12 pb-14">{children}</main>
      <footer className="border-t border-neutral-300 px-6 py-6 text-center text-sm">
        <Link to="/" className="inline-block py-2 text-neutral-600 hover:text-navy">
          維訊國際數位
        </Link>
      </footer>
    </div>
  );
}
