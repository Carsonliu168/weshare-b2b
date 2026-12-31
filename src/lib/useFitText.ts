import { useEffect, useRef } from 'react';

// 讓元素裡的每一行（第一層子元素）維持一行。手機若把系統字體調大，App 內建瀏覽器只會放大文字、
// 不會放大版面，單靠 CSS 的 vw 字級擋不住，所以量實際寬度，放不下就等比例縮小
export function useFitText<T extends HTMLElement>(watch?: unknown, minScale = 0.72) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '';
      el.style.whiteSpace = 'nowrap';
      const widest = Math.max(...Array.from(el.children, (line) => line.scrollWidth));
      if (widest <= el.clientWidth) return;
      const scale = (el.clientWidth / widest) * 0.99;
      el.style.fontSize = `${Math.max(scale, minScale)}em`;
      if (scale < minScale) el.style.whiteSpace = '';
    };
    fit();
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, [watch, minScale]);

  return ref;
}
