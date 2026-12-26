import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import FaqList from './components/FaqList';
import FitLines from './components/FitLines';
import Section from './components/Section';
import ServicesSection from './components/ServicesSection';
import TopNav from './components/TopNav';
import { submitInquiry } from './lib/submitInquiry';
import FAQ from './pages/FAQ';
import English from './pages/English';
import CampusIndex from './pages/campus/CampusIndex';
import CampusArticle from './pages/campus/CampusArticle';
import { CampusArticleEn, CampusIndexEn } from './pages/campus/CampusEn';
import HomeCampusSection from './pages/campus/HomeCampusSection';
import { articles as campusArticles } from './data/campus';
import { CheckCircle } from 'lucide-react';

const mediaLogos = [
  { name: 'AP', zh: '美聯社', file: 'ap.png' },
  { name: 'Reuters', zh: '路透社', file: 'reuters.png' },
  { name: 'Yahoo', zh: '雅虎', file: 'yahoo.png' },
  { name: 'AFP', zh: '法新社', file: 'afp.png' },
  { name: 'Financial Times', zh: '金融時報', file: 'ft.png' },
  { name: 'Asahi Shimbun', zh: '朝日新聞', file: 'asahi.png' },
  { name: 'JIJI Press', zh: '時事通訊社', file: 'jiji.png' },
  { name: 'Sankei News', zh: '產經新聞', file: 'sankei.png' },
];

const facts = [
  { value: '120+', label: '涵蓋全球國家（五大洲）' },
  { value: '100%', label: '全程專人代辦' },
];

const audiences = ['製造外銷', '生技醫療', '政府機關', '品牌活動', '國際會議', '教育機構', '科技新創'];

const brandLine = [['維訊國際數位｜', '國際新聞稿發佈與', '海外買家情報']];
const slogan = [['全球媒體聲量 × ', 'AI 數據智能'], ['= 可量化的', '商機與影響力']];

function Section1() {
  return (
    <section id="section-1" className="relative w-full overflow-hidden bg-white border-b border-navy/10">
      <img
        src="/en/hero-map.jpg"
        alt=""
        className="hidden lg:block absolute inset-y-0 right-0 h-full w-[62%] object-cover object-right"
      />
      <div className="relative px-5 md:px-8 py-10 md:py-16">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-sm md:text-[15px] text-text-muted">
            <FitLines lines={brandLine} />
          </h1>
          <h2 className="mt-3 text-[1.5625rem] md:text-4xl font-semibold text-navy leading-snug md:leading-snug">
            <FitLines lines={slogan} />
          </h2>
          <p className="mt-4 max-w-lg text-base text-text-dark leading-relaxed">
            協助企業、政府機關與各類品牌，把消息送上海外媒體，拓展海外市場。
          </p>
          <p className="mt-2 max-w-lg text-sm text-text-muted leading-relaxed">{audiences.join('、')}</p>
          <dl className="mt-7 flex gap-5 sm:gap-8 md:gap-12">
            {facts.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse border-l-2 border-gold pl-3">
                <dt className="text-[13px] text-text-muted">{label}</dt>
                <dd className="text-xl md:text-2xl font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

// 媒體標誌跑馬燈：兩份相同的清單接在一起，移動一半寬度後重來就看不出接縫。
// 使用者的裝置設定「減少動態」時，改成固定排列，只留一份
function LogoMarquee() {
  return (
    <div className="mt-3 overflow-hidden bg-white border border-navy/15 rounded-md py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            aria-hidden={copy}
            className={`flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-5 ${
              copy ? 'motion-reduce:hidden' : ''
            }`}
          >
            {mediaLogos.map((logo) => (
              <li key={logo.name} className="flex flex-col items-center gap-1.5 px-5 md:px-8">
                <img src={`/logos/${logo.file}`} alt={copy ? '' : logo.name} className="h-5 md:h-6 w-auto max-w-[140px] object-contain" />
                <span className="text-xs text-text-muted whitespace-nowrap">{logo.zh}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const pressShots = [
  { name: 'AP News', zh: '美聯社', src: '/press-ap.jpg' },
  { name: 'Reuters', zh: '路透社', src: '/press-reuters.jpg' },
];

function Section2() {
  return (
    <Section
      id="section-2"
      title="媒體刊登實績"
      intro="維訊發佈的新聞稿，刊登在 AP News、Reuters 新聞稿專區的實例"
      tinted
    >
      <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
        {pressShots.map(({ name, zh, src }) => (
          <figure key={name} className="border border-navy/15 rounded-md overflow-hidden bg-white">
            <img src={src} alt={`${name} 刊登截圖`} className="w-full h-44 md:h-64 object-cover object-top" />
            <figcaption className="px-4 py-2.5 border-t border-navy/15 text-sm text-text-muted">
              <span className="font-semibold text-navy">{name}</span> {zh}
            </figcaption>
          </figure>
        ))}
      </div>

      <h3 className="mt-8 text-[15px] font-semibold text-navy">可依市場選擇的媒體</h3>
      <LogoMarquee />
    </Section>
  );
}

const steps = [
  { title: '告訴我們需求', detail: '要發佈什麼內容、想發到哪些國家。' },
  { title: '收到方案和報價', detail: '3 個工作天內提供。' },
  { title: '確認定稿後發佈', detail: '定稿經您確認才發佈，完成後交付結案報告。' },
];

function Section6() {
  return (
    <Section id="section-6" title="怎麼合作">
      <ol className="grid md:grid-cols-3 md:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-3 border-t border-navy/15 py-4 md:pb-0">
            <span aria-hidden="true" className="w-3 shrink-0 text-base font-semibold text-text-muted">
              {i + 1}
            </span>
            <div>
              <h3 className="text-base font-semibold text-navy">{step.title}</h3>
              <p className="mt-1 text-[15px] text-text-muted leading-relaxed">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const fieldLabel = 'block mb-1.5 text-sm font-medium text-navy';
// 欄位字級維持 16px：小於 16px 時 iPhone 點欄位會自動放大畫面
const fieldInput =
  'w-full h-11 px-3 rounded border border-navy/25 bg-white text-base text-navy placeholder:text-navy/40 focus:outline-none focus:border-navy';

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', company: '', service: '', contact: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (sending) return;
    if (!formData.name.trim() || !formData.company.trim() || !formData.contact.trim()) {
      setError('請填寫姓名、公司名稱與聯絡方式（標示 * 的欄位）。');
      return;
    }
    setError('');
    setSending(true);
    try {
      const ok = await submitInquiry('zh', {
        姓名: formData.name,
        公司名稱: formData.company,
        服務需求: formData.service,
        聯絡方式: formData.contact,
      });
      if (ok) {
        setSubmitted(true);
      } else {
        setError('送出失敗，請稍後再試，或直接寄信至 weshareai168@gmail.com。');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('網路連線異常，送出失敗。請稍後再試，或直接寄信至 weshareai168@gmail.com。');
    } finally {
      setSending(false);
    }
  };

  const update = (field: keyof typeof formData) => (e: { target: { value: string } }) =>
    setFormData({ ...formData, [field]: e.target.value });

  return (
    <Section id="section-contact" title="立即諮詢" intro="填寫以下資料，維訊專員將於 24 小時內與您聯繫">
      <div className="grid gap-8 md:grid-cols-5 md:gap-12">
        {submitted ? (
          <div role="status" className="md:col-span-3 flex gap-3 border border-navy/15 rounded-md bg-slate-light p-5">
            <CheckCircle className="w-5 h-5 mt-0.5 shrink-0 text-navy" aria-hidden="true" />
            <div>
              <h3 className="text-base font-semibold text-navy">感謝您的諮詢！</h3>
              <p className="mt-1 text-[15px] text-text-muted">我們的專員將於 24 小時內與您聯繫。</p>
            </div>
          </div>
        ) : (
          <div className="md:col-span-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={fieldLabel}>姓名 *</label>
              <input id="contact-name" type="text" placeholder="您的姓名" value={formData.name} onChange={update('name')} className={fieldInput} />
            </div>
            <div>
              <label htmlFor="contact-company" className={fieldLabel}>公司名稱 *</label>
              <input id="contact-company" type="text" placeholder="您的公司名稱" value={formData.company} onChange={update('company')} className={fieldInput} />
            </div>
            <div>
              <label htmlFor="contact-service" className={fieldLabel}>服務需求</label>
              <select id="contact-service" value={formData.service} onChange={update('service')} className={fieldInput}>
                <option value="">請選擇服務</option>
                <option value="新聞稿發佈">新聞稿發佈</option>
                <option value="買家情報">買家情報</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-reach" className={fieldLabel}>聯絡方式 *（Email 或電話）</label>
              <input id="contact-reach" type="text" placeholder="your@email.com 或 0912-345-678" value={formData.contact} onChange={update('contact')} className={fieldInput} />
            </div>
            {error && (
              <p role="alert" className="sm:col-span-2 text-sm text-red-600">
                {error}
              </p>
            )}
            <button
              onClick={handleSubmit}
              disabled={sending}
              className="sm:justify-self-start h-11 px-8 rounded bg-navy text-white text-[15px] font-semibold hover:bg-navy-light disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? '送出中…' : '送出'}
            </button>
          </div>
        )}
        <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-navy/15 pt-5 md:pt-0 md:pl-8 text-[15px] text-text-muted">
          <p>
            電話 <a href="tel:+886-4-36074568" className="text-navy underline underline-offset-4">04-36074568</a>
          </p>
          <p className="mt-2">
            Email <a href="mailto:weshareai168@gmail.com" className="text-navy underline underline-offset-4">weshareai168@gmail.com</a>
          </p>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-navy px-5 md:px-8 py-7">
      <div className="max-w-5xl mx-auto flex flex-col gap-3 md:flex-row md:items-end md:justify-between text-[13px] text-white/70 leading-relaxed">
        <div>
          <p className="text-sm text-white">維訊國際數位有限公司</p>
          <p>WeShare Digital Co., Ltd. 台灣・台中市</p>
        </div>
        <div className="md:text-right">
          <Link to="/faq" className="inline-block py-1 text-white/85 underline underline-offset-4">完整常見問題</Link>
          <p>© 2026 版權所有，未經授權禁止轉載或複製</p>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  const location = useLocation();

  // 選單用 /#section-xxx 錨點跳到各區塊；從其他頁面（如 /faq）點過來時也會自動捲動
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location]);

  return (
    <div className="font-inter bg-white min-h-screen">
      <TopNav />
      <main className="w-full pt-14">
        <Section1 />
        <ServicesSection />
        <Section2 />
        <Section6 />
        {campusArticles.length >= 3 && <HomeCampusSection />}
        <Section id="section-faq" title="常見問題" tinted>
          <FaqList />
        </Section>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<Navigate to="/" replace />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/en" element={<English />} />
        <Route path="/campus" element={<CampusIndex />} />
        <Route path="/campus/school/:code" element={<CampusIndex key="school" />} />
        <Route path="/campus/:id" element={<CampusArticle />} />
        <Route path="/en/campus" element={<CampusIndexEn />} />
        <Route path="/en/campus/school/:code" element={<CampusIndexEn key="school" />} />
        <Route path="/en/campus/:id" element={<CampusArticleEn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
