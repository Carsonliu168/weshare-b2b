import { BarChart3, Search } from 'lucide-react';

const others = [
  {
    icon: Search,
    name: 'GEO 新聞稿寫法',
    detail: '用 AI 容易引用的方式撰寫，並追蹤刊登前後的變化。是否引用由各 AI 平台決定。',
  },
  {
    icon: BarChart3,
    name: '海外買家情報',
    detail: '以海關數據為主，整理潛在買家與同業動態。涵蓋範圍依市場而定。',
  },
];

const included = ['撰稿', '翻譯', '發佈', '結案報告'];

// 首頁「我們的服務」：國際新聞稿發佈是主力，版面最大
export default function ServicesSection() {
  return (
    <section id="section-services" className="w-full overflow-x-hidden bg-slate-light py-20 px-6 lg:pl-56 font-inter">
      <div className="max-w-5xl mx-auto lg:px-6">
        <h2 className="font-playfair text-navy font-bold mb-10 text-center" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)' }}>
          我們的服務
        </h2>
        <div className="grid gap-4 md:gap-6 md:grid-cols-5">
          <div className="md:col-span-3 rounded-xl bg-navy border-2 border-gold p-6 md:p-10 flex flex-col justify-center">
            <h3 className="font-playfair text-gold text-2xl md:text-4xl font-bold">國際新聞稿發佈</h3>
            <p className="mt-4 text-white text-base md:text-lg leading-relaxed">
              涵蓋五大洲 120+ 國家，從撰稿到結案報告一次處理。
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {included.map((item) => (
                <li key={item} className="px-4 py-1.5 rounded-full border border-gold/50 text-gold text-sm">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-white/75 text-sm md:text-base leading-relaxed">
              可依市場選擇 AP、Reuters、日本、東南亞等海外媒體網站的新聞稿專區，實際刊登依各媒體審核。
            </p>
          </div>
          <div className="md:col-span-2 grid gap-4 md:gap-6">
            {others.map(({ icon: Icon, name, detail }) => (
              <div key={name} className="rounded-xl bg-white border-2 border-navy/20 p-6">
                <Icon className="w-7 h-7 text-navy" aria-hidden="true" />
                <h3 className="mt-3 text-navy text-lg font-semibold">{name}</h3>
                <p className="mt-1 text-text-muted leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-10">
          <button
            onClick={() => document.getElementById('section-contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-3 rounded-lg font-semibold bg-gold text-navy hover:bg-gold/90"
          >
            立即諮詢
          </button>
        </div>
      </div>
    </section>
  );
}
