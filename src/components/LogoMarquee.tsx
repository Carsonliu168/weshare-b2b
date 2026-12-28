interface Logo {
  name: string;
  file: string;
  caption?: string; // 標誌下方的小字
}

// 媒體標誌跑馬燈，中英文首頁共用：兩份相同的清單接在一起，移動一半寬度後重來就看不出接縫。
// 使用者的裝置設定「減少動態」時，改成固定排列，只留一份
export default function LogoMarquee({ logos, className = '' }: { logos: Logo[]; className?: string }) {
  return (
    <div className={`overflow-hidden bg-white border border-navy/15 rounded-md py-5 ${className}`}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            aria-hidden={copy}
            className={`flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-5 ${
              copy ? 'motion-reduce:hidden' : ''
            }`}
          >
            {logos.map((logo) => (
              <li key={logo.name} className="flex flex-col items-center gap-1.5 px-5 md:px-8">
                <img src={`/logos/${logo.file}`} alt={copy ? '' : logo.name} className="h-5 md:h-6 w-auto max-w-[140px] object-contain" />
                {logo.caption && <span className="text-xs text-text-muted whitespace-nowrap">{logo.caption}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
