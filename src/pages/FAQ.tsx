import FaqList from '../components/FaqList';
import TopNav from '../components/TopNav';
import { SITE_LAST_UPDATED } from '../data/siteMeta';

export default function FAQ() {
  return (
    <div className="font-inter bg-white min-h-screen">
      <TopNav />
      <main className="w-full pt-24 md:pt-28 pb-14 px-5 md:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="mb-5 text-[22px] md:text-[28px] font-semibold text-navy">常見問題</h1>
          <FaqList />
          <div className="mt-8 text-[13px] text-text-muted leading-relaxed">
            <p>
              本站提供之情報服務內容係彙整自公開及訂閱資料來源，僅供業務決策參考，實際商業成果由客戶自行評估與承擔。
            </p>
            <p className="mt-2">
              最後更新：<time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
