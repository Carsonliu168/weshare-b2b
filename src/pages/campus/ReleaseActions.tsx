import { useEffect, useRef, useState } from 'react';
import { Bookmark, Share2 } from 'lucide-react';
import { readSaved, toggleSaved } from '../../lib/savedReleases';

const button = 'p-1.5 hover:text-[#0F4C81]';

// 署名列右側：分享、收藏
export default function ReleaseActions({ id, title }: { id: string; title: string }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const timer = useRef<number>();

  useEffect(() => setSaved(readSaved().includes(id)), [id]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const notify = (text: string) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 2500);
  };

  // 手機開啟系統分享選單；不支援的瀏覽器改成複製網址
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      // 使用者自己關掉分享選單也會進 catch，不需要處理
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      notify('已複製連結');
    } catch {
      notify('請從網址列複製連結');
    }
  };

  const save = () => {
    const result = toggleSaved(id);
    if (result === null) return notify('這個瀏覽器無法收藏');
    setSaved(result);
    notify(result ? '已收藏，可從右上角選單找到' : '已取消收藏');
  };

  return (
    <div className="relative shrink-0 -mr-1.5 flex items-center print:hidden">
      <button onClick={share} aria-label="分享" className={button}>
        <Share2 size={18} aria-hidden="true" />
      </button>
      <button onClick={save} aria-label="收藏" aria-pressed={saved} className={button}>
        <Bookmark size={18} aria-hidden="true" className={saved ? 'fill-[#0F4C81] text-[#0F4C81]' : ''} />
      </button>
      <span
        role="status"
        className={`absolute right-1.5 top-full z-10 whitespace-nowrap rounded bg-[#1A1A1A] px-3 py-1.5 text-[13px] text-white ${message ? '' : 'hidden'}`}
      >
        {message}
      </span>
    </div>
  );
}
