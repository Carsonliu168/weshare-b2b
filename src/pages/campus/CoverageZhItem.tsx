import { useRef } from 'react';
import type { CoverageZh } from '../../data/campus';
import ShotDialog from './ShotDialog';

// 中文頁的中文媒體刊登：標題直接連到刊登頁；原頁面下架後只留標題和截圖
export default function CoverageZhItem({ item }: { item: CoverageZh }) {
  const alt = `${item.name}刊登頁截圖`;
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <li className="flex gap-4 rounded-md border border-white/15 p-4">
      {item.shot && (
        <button onClick={() => dialog.current?.showModal()} className="shrink-0 self-start" aria-label={`放大${alt}`}>
          <img
            src={item.shot}
            alt={alt}
            loading="lazy"
            className="w-24 h-[72px] md:w-32 md:h-24 object-cover object-top rounded bg-white"
          />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-white/65">
          {item.name} <time dateTime={item.date} className="ml-2">{item.date}</time>
        </p>
        <p className="mt-1 text-[15px] md:text-base leading-relaxed text-white">
          {item.removed ? (
            item.title
          ) : (
            <a href={item.url} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-gold/60 hover:text-gold">
              {item.title}
            </a>
          )}
        </p>
        {item.removed && <p className="mt-1 text-[13px] text-white/65">原頁面已下架</p>}
      </div>
      {item.shot && <ShotDialog dialogRef={dialog} src={item.shot} alt={alt} title={item.name} closeLabel="關閉" />}
    </li>
  );
}
