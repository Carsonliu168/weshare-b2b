import { Link } from 'react-router-dom';
import { articles } from '../../data/campus';

// 首頁的學校新聞區塊：最新三篇裡，有照片的當主打，另外兩篇用小圖列表。只有一篇時改成左圖右文，沒有文章時 App.tsx 不會顯示這一塊
export default function HomeCampusSection() {
  const latest = articles.slice(0, 3);
  const main = latest.find((a) => a.image) ?? latest[0];
  const rest = latest.filter((a) => a !== main);
  const single = rest.length === 0;
  return (
    <section id="section-campus" className="w-full scroll-mt-14 bg-navy py-10 md:py-14 px-5 md:px-8 font-inter">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl md:text-2xl font-semibold text-white">學校新聞專區</h2>
          <Link to="/campus" className="shrink-0 -my-2 py-2.5 pl-4 text-sm text-gold hover:underline underline-offset-4">
            看全部
          </Link>
        </div>
        <p className="mt-1.5 text-sm md:text-[15px] text-white/70">台灣各級學校的獲獎與成果</p>

        <div className={`mt-5 md:mt-7 ${single ? '' : 'grid gap-5 md:grid-cols-2 md:gap-8'}`}>
          <Link to={`/campus/${main.id}`} className={`group block ${single ? 'md:grid md:grid-cols-2 md:items-center md:gap-8' : ''}`}>
            {main.image ? (
              <img src={main.image} alt="" loading="lazy" className="w-full h-44 md:h-60 object-cover rounded-md" />
            ) : (
              // 沒有學校授權圖片時，用校名佔位
              <div
                aria-hidden="true"
                className="flex items-center justify-center h-44 md:h-60 rounded-md bg-navy-light border border-white/15 text-gold text-xl font-semibold"
              >
                {main.school.name}
              </div>
            )}
            <div>
              <p className="mt-3 text-[13px] text-white/70">
                {main.school.name} <span className="ml-2 text-gold">{main.categories.join('、')}</span>
              </p>
              <h3 className="mt-1 text-base md:text-lg font-semibold text-white leading-snug group-hover:text-gold">
                {main.title}
              </h3>
              {single && <p className="mt-2 text-sm md:text-[15px] text-white/75 leading-relaxed">{main.summary}</p>}
            </div>
          </Link>
          {!single && (
            <div className="flex flex-col divide-y divide-white/15 border-t border-white/15 md:border-t-0">
              {rest.map((a) => (
                <Link key={a.id} to={`/campus/${a.id}`} className="group flex items-start gap-4 py-4 md:first:pt-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-white/70">
                      {a.school.name} <span className="ml-2 text-gold">{a.categories.join('、')}</span>
                    </p>
                    <h3 className="mt-1 text-[15px] md:text-base font-semibold text-white leading-snug group-hover:text-gold">
                      {a.title}
                    </h3>
                  </div>
                  {a.image && (
                    <img src={a.image} alt="" loading="lazy" className="shrink-0 w-24 h-[72px] md:w-32 md:h-24 object-cover rounded" />
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
