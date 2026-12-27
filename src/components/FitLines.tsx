import { useEffect, useRef } from 'react';

interface Props {
  lines: string[][]; // 每行再拆成詞組，真的放不下時只在詞組之間換行
}

const MIN_SCALE = 0.72;

// 讓標題每行維持一行。手機若把系統字體調大，App 內建瀏覽器只會放大文字、不會放大版面，
// 單靠 CSS 的 vw 字級擋不住，所以量實際寬度，放不下就等比例縮小
export default function FitLines({ lines }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '';
      el.style.whiteSpace = 'nowrap';
      const widest = Math.max(...Array.from(el.children, (line) => line.scrollWidth));
      if (widest <= el.clientWidth) return;
      const scale = (el.clientWidth / widest) * 0.99;
      el.style.fontSize = `${Math.max(scale, MIN_SCALE)}em`;
      if (scale < MIN_SCALE) el.style.whiteSpace = '';
    };
    fit();
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, [lines]);

  return (
    <span ref={ref} className="block">
      {lines.map((phrases) => (
        <span key={phrases.join('')} className="block">
          {phrases.map((phrase) => (
            <span key={phrase} className="inline-block whitespace-pre">
              {phrase}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
