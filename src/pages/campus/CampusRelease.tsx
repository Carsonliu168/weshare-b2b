import { Link, useParams } from 'react-router-dom';
import { articles, isHomepage } from '../../data/campus';
import FitLines from '../../components/FitLines';
import ArticleBody from './ArticleBody';
import ReleaseLayout from './ReleaseLayout';
import ReleaseActions from './ReleaseActions';

const link = 'text-[#0F4C81] underline underline-offset-4';

// 完整新聞稿頁：從文章頁下方的「完整新聞稿」點進來
export default function CampusRelease() {
  const { id } = useParams();
  const a = articles.find((item) => item.id === id && item.releaseBody.length > 0);

  if (!a) {
    return (
      <ReleaseLayout>
        <div className="max-w-3xl mx-auto py-16 text-center text-neutral-700">
          <p>找不到這篇新聞稿。</p>
          <Link to="/campus" className={`inline-block mt-4 ${link}`}>回學校新聞專區</Link>
        </div>
      </ReleaseLayout>
    );
  }

  // 照片另有來源說明（photoNote）時，來源寫在文末，不寫成學校提供
  const credit = a.photoNote ? '' : `（圖／${a.school.shortName ?? a.school.name}提供）`;
  // 標題裡的全形空格是分行的位置
  const titleLines = a.releaseTitle!.split('\u3000');

  return (
    <ReleaseLayout enPath={a.bodyEn.length > 0 ? `/en/campus/${a.id}` : undefined}>
      <article className="max-w-3xl mx-auto">
        <p className="mb-2 text-[13px] font-bold tracking-[0.04em] text-[#0F4C81]">
          {a.field || a.categories[0]}・CAMPUS WIRE
        </p>
        <h1 className="text-[25px] md:text-4xl md:leading-[1.35] font-bold leading-[1.35]">
          {/* 每行夠短就維持一行，手機放不下時縮小字級；太長的標題照一般方式換行 */}
          {titleLines.every((line) => line.length <= 16) ? (
            <FitLines lines={titleLines.map((line) => [line])} />
          ) : (
            a.releaseTitle
          )}
        </h1>
        <div className="mt-3 pb-2 border-b border-[#E0E0E0] flex items-center justify-between gap-2 text-[13px] text-[#5F6368]">
          {/* 分隔線放在每段前面，整列往左移出一格並裁掉，換行時行首才不會多一條線 */}
          <div className="min-w-0 overflow-hidden leading-normal">
            <p className="-ml-[1.5em] flex flex-wrap">
              {[
                ['維訊電訊', '編輯部', a.dateline].filter(Boolean).join(' · '),
                <time key="time" dateTime={a.releaseTime ? `${a.date}T${a.releaseTime}+08:00` : a.date}>
                  {a.date.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日')} {a.releaseTime} 發佈
                </time>,
              ].map((item, i) => (
                <span key={i} className="whitespace-nowrap">
                  <span aria-hidden="true" className="inline-block w-[1.5em] text-center text-[#BDC1C6]">|</span>
                  {item}
                </span>
              ))}
            </p>
          </div>
          <ReleaseActions id={a.id} title={a.releaseTitle!} />
        </div>

        <section className="mt-5 space-y-5 text-[17px] leading-[1.75] text-[#222222] [&_img]:rounded-none [&_figcaption]:border-l-[3px] [&_figcaption]:border-[#0F4C81] [&_figcaption]:pl-2.5 [&_figcaption]:mt-2.5 [&_figcaption]:text-[13px] [&_figcaption]:leading-[1.55]">
          <ArticleBody
            paragraphs={a.releaseBody}
            photos={a.photos.map((p) => ({ src: p.src, caption: `${p.caption ?? ''}${credit}` }))}
            captionClass="text-[#5F6368]"
            dateline={a.dateline}
          />
        </section>

        <p className="mt-10 border-t border-[#E0E0E0] pt-5 text-sm text-[#5F6368] leading-relaxed break-words">
          {/* 來源只在文末標一次；照片另有來源說明時才分開寫 */}
          新聞稿{a.photos.length > 0 && !a.photoNote && '及照片'}提供：{a.school.name}
          {/* 括號整段不拆開，手機上固定放第二行 */}
          <span className="block -ml-[0.5em] whitespace-nowrap sm:ml-0 sm:inline-block">
            （{isHomepage(a.sourceUrl) ? '學校網站' : '原文'}：
            <a href={a.sourceUrl} target="_blank" rel="noopener" className={link}>{new URL(a.sourceUrl).hostname}</a>）
          </span>
          {a.photos.length > 0 && a.photoNote && <span className="block">{a.photoNote}</span>}
        </p>
        <p className="mt-2 text-[13px] text-[#5F6368] leading-relaxed">
          新聞稿由<Link to="/" className={link}>維訊國際數位（Weshare International Digital）</Link>刊登
        </p>
        <Link to={`/campus/${a.id}`} className="inline-block mt-6 py-2 text-sm font-semibold text-[#0F4C81]">← 回新聞摘要</Link>
      </article>
    </ReleaseLayout>
  );
}
