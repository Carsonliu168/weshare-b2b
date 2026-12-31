import type { ReactNode } from 'react';
import ReleaseHeader from './ReleaseHeader';
import { useCampusPage } from './useCampusPage';

// 完整新聞稿頁專用：通訊社風格的白底版面，標頭在 ReleaseHeader；其他專區頁面仍用 CampusLayout
export default function ReleaseLayout({ children, enPath }: { children: ReactNode; enPath?: string }) {
  useCampusPage();

  return (
    <div className="font-wire bg-white text-[#1A1A1A] min-h-screen">
      <ReleaseHeader enPath={enPath} />
      <main className="px-5 md:px-6 pt-5 md:pt-9 pb-14">{children}</main>
    </div>
  );
}
