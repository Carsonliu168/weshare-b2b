import type { RefObject } from 'react';

interface Props {
  dialogRef: RefObject<HTMLDialogElement>;
  src: string;
  alt: string;
  title: string;
  closeLabel: string;
}

// 點截圖縮圖後，放大看整張刊登頁
export default function ShotDialog({ dialogRef, src, alt, title, closeLabel }: Props) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="w-[calc(100%-1.5rem)] max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl p-0 bg-navy text-white backdrop:bg-black/80"
    >
      <div className="sticky top-0 flex items-center justify-between gap-4 bg-navy pl-4 text-sm">
        <span>{title}</span>
        <button onClick={close} className="px-4 py-3 text-gold font-semibold">
          {closeLabel}
        </button>
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </dialog>
  );
}
