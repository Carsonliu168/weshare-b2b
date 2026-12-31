import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ReleaseHeader from './ReleaseHeader';
import { useCampusPage } from './useCampusPage';

// 完整新聞稿頁專用：通訊社風格的白底版面，標頭在 ReleaseHeader；其他專區頁面仍用 CampusLayout
export default function ReleaseLayout({ children, enPath }: { children: ReactNode; enPath?: string }) {
  useCampusPage();

  return (
    <div className="font-wire bg-white text-[#1A1A1A] min-h-screen">
      <ReleaseHeader enPath={enPath} />
      <main className="px-5 md:px-6 pt-5 md:pt-9 pb-14">{children}</main>
      <footer className="border-t border-[#E0E0E0] px-6 py-6 text-center text-[13px]">
        <Link to="/" className="inline-block py-2 text-[#5F6368] hover:text-[#1A1A1A]">
          維訊電訊由維訊國際數位（Weshare International Digital）營運
        </Link>
      </footer>
    </div>
  );
}
