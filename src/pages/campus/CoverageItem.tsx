import { useRef } from 'react';
import type { Coverage } from '../../data/campus';
import ShotDialog from './ShotDialog';

// 英文頁的刊登清單：有截圖就放縮圖，點開看整張；原頁面下架後只留截圖並註明
export default function CoverageItem({ item }: { item: Coverage }) {
  const name = item.nameEn || item.name;
  const link = 'py-2 underline underline-offset-4 text-[#1F3A68]';
  const alt = `Screenshot of the press release on ${name}`;
  const dialog = useRef<HTMLDialogElement>(null);
  const openShot = () => dialog.current?.showModal();
  return (
    <li className="flex gap-4 rounded-xl border p-3 border-slate-200">
      {item.shot && (
        <button onClick={openShot} className="flex-shrink-0 self-start" aria-label={`Enlarge: ${alt}`}>
          <img
            src={item.shot}
            alt={alt}
            loading="lazy"
            className="w-28 h-20 md:w-40 md:h-28 object-cover object-top rounded-lg bg-white border border-slate-200"
          />
        </button>
      )}
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold md:text-base text-slate-900">{name}</p>
        {item.removed && (
          <p className="mt-1 text-slate-500">The original page is no longer online</p>
        )}
        <p className="mt-1 flex flex-wrap gap-x-5">
          {!item.removed && (
            <a href={item.url} target="_blank" rel="noopener" className={link}>
              View page
            </a>
          )}
          {item.shot && (
            <button onClick={openShot} className={link}>
              View screenshot
            </button>
          )}
        </p>
      </div>
      {item.shot && (
        <ShotDialog dialogRef={dialog} src={item.shot} alt={alt} title={name} closeLabel="Close" />
      )}
    </li>
  );
}
