import Section from './Section';

const others = [
  {
    name: 'GEO 新聞稿寫法',
    detail: '用 AI 容易引用的方式撰寫，並追蹤刊登前後的變化。是否引用由各 AI 平台決定。',
  },
  {
    name: '海外買家情報',
    detail: '以海關數據為主，整理潛在買家與同業動態。涵蓋範圍依市場而定。',
  },
];

const included = ['撰稿', '翻譯', '發佈', '結案報告'];

// 首頁「我們的服務」：國際新聞稿發佈是主力，版面最大，另外兩項搭配在旁邊
export default function ServicesSection() {
  return (
    <Section id="section-services" title="我們的服務">
      <div className="grid md:grid-cols-5 border border-navy/15 rounded-md overflow-hidden">
        <div className="md:col-span-3 bg-navy p-5 md:p-8">
          <h3 className="text-lg md:text-xl font-semibold text-white">國際新聞稿發佈</h3>
          <p className="mt-1.5 text-[15px] text-white/85 leading-relaxed">從撰稿到交付報告，一次處理。</p>
          <ol className="mt-5 grid grid-cols-4 border-t border-white/25">
            {included.map((item) => (
              <li key={item} className="relative pt-3 text-sm text-white">
                <span aria-hidden="true" className="absolute -top-[4px] left-0 w-[7px] h-[7px] rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-white/75 leading-relaxed">
            可依市場選擇 AP、Reuters、日本、東南亞等海外媒體網站的新聞稿專區，實際刊登依各媒體審核。
          </p>
        </div>
        <div className="md:col-span-2 flex flex-col divide-y divide-navy/15 bg-white">
          {others.map(({ name, detail }) => (
            <div key={name} className="flex-1 p-5 md:px-7 flex flex-col justify-center">
              <h3 className="text-base font-semibold text-navy">{name}</h3>
              <p className="mt-1 text-sm text-text-muted leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
