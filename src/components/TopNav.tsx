import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';

const links = [
  { to: '/#section-services', label: '我們的服務' },
  { to: '/#section-2', label: '媒體實績' },
  { to: '/#section-6', label: '合作流程' },
  { to: '/campus', label: '學校新聞' },
  { to: '/#section-faq', label: '常見問題' },
  { to: '/en', label: 'EN' },
];

// 全站共用頁首。「立即諮詢」只放在這裡，頁首固定在上方，捲到哪裡都按得到
export default function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-[60] bg-navy px-5 md:px-8 font-inter">
      <div className="max-w-5xl mx-auto h-14 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0 })}
          className="flex items-center gap-2 min-w-0 text-white text-base font-semibold whitespace-nowrap"
        >
          <img src="/logo-icon.png" alt="" className="w-7 h-7 object-contain shrink-0" />
          維訊國際數位
        </Link>

        <div className="flex items-center gap-2 md:gap-6 shrink-0">
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm text-white/80 hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/#section-contact"
            className="px-3 md:px-4 py-1.5 rounded text-sm font-semibold bg-gold text-navy hover:bg-gold/90"
          >
            立即諮詢
          </Link>
          <button
            className="md:hidden -mr-2.5 p-2.5 text-white"
            onClick={() => setOpen(!open)}
            aria-label={open ? '關閉選單' : '開啟選單'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden bg-navy border-t border-white/10 py-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-[15px] text-white/85 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+886-4-36074568"
            className="flex items-center gap-2 py-2.5 text-[15px] text-white/85 hover:text-white"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            04-36074568
          </a>
        </nav>
      )}
    </header>
  );
}
