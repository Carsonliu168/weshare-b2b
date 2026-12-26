import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { campusPages } from '../../data/campusSeo';

// 站內換頁時更新分頁標題並回到頁首（直接開網址時，標題已由預渲染寫入）
export function useCampusPage() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const page = campusPages.find((p) => p.path === pathname.replace(/\/$/, ''));
    if (page) document.title = page.title;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
}
