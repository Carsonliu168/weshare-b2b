import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  children: ReactNode;
}

// 首頁各區塊共用的外框與標題，字級和間距只在這裡調整
export default function Section({ id, title, intro, tinted = false, children }: SectionProps) {
  return (
    <section id={id} className={`w-full scroll-mt-14 py-10 md:py-14 px-5 md:px-8 ${tinted ? 'bg-slate-light' : 'bg-white'}`}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl md:text-2xl font-semibold text-navy">{title}</h2>
        {intro && <p className="mt-1.5 text-sm md:text-[15px] text-text-muted leading-relaxed">{intro}</p>}
        <div className="mt-5 md:mt-7">{children}</div>
      </div>
    </section>
  );
}
