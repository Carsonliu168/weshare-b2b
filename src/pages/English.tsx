import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { faqsEn } from '../data/faqsEn';
import QuoteForm from '../components/QuoteFormEn';

// English landing page for weshareai.tw/en
// Audience: overseas (mainly US) companies that want press release distribution in Asia.
// Scope: press release distribution only. No prices, no buyer-intelligence services.

const EMAIL = 'weshareai168@gmail.com';
const QUOTE_HREF = '#get-a-quote';
const FORM_ENDPOINT = 'https://formspree.io/f/mojgvbdw'; // same Formspree inbox as the Chinese site's contact form
const ACCENT = '#1F3A68';

const marketGroups = [
  {
    region: 'East Asia',
    items: [
      { name: 'Taiwan', lang: 'Traditional Chinese', outlets: 'Central News Agency (CNA), Economic Daily News, Commercial Times, China Times' },
      { name: 'Hong Kong & Macau', lang: 'Traditional Chinese and English', outlets: 'Yahoo Hong Kong, Sina Hong Kong, Macau Business' },
      { name: 'Mainland China', lang: 'Simplified Chinese', outlets: "Xinhuanet, CCTV.com, People's Daily Online, China Daily, Global Times, China News Service, The Paper, Yicai, 36Kr" },
      { name: 'Japan', lang: 'Japanese', outlets: 'Jiji Press, The Asahi Shimbun, The Sankei Shimbun' },
    ],
  },
  {
    region: 'Southeast Asia',
    items: [
      { name: 'Singapore', lang: 'English', outlets: 'CNA (Channel NewsAsia)' },
      { name: 'Malaysia', lang: 'English, Malay and Chinese', outlets: 'Bernama, Sin Chew Daily, Malay Mail' },
      { name: 'Philippines', lang: 'English', outlets: 'The Manila Times' },
      { name: 'Vietnam', lang: 'Vietnamese and English', outlets: 'VietnamPlus, Viet Nam News' },
      { name: 'Thailand', lang: 'Thai and English', outlets: 'Bangkok Post' },
      { name: 'Indonesia', lang: 'Indonesian and English', outlets: 'Antara' },
    ],
  },
  {
    region: 'Beyond Asia',
    items: [
      { name: 'India', lang: 'English and Hindi', outlets: 'Hindustan Times, The Hindu, Livemint' },
      { name: 'Australia & New Zealand', lang: 'English', outlets: 'AAP, Yahoo Australia' },
      { name: 'North America & Europe', lang: 'English and major European languages', outlets: 'AP, Reuters, AFP, Financial Times, Yahoo' },
      { name: 'Middle East, Africa & Latin America', lang: 'Local languages', outlets: 'Regional packages available on request' },
    ],
  },
];

const reasons = [
  { title: 'Based in Asia.', body: 'Our team is in Taichung, Taiwan, on Asian business hours (GMT+8). We read and write Chinese natively and know how local outlets work.' },
  { title: 'A person, not a portal.', body: 'You deal with one contact who edits your release, handles translation and picks the outlets with you.' },
  { title: 'You approve the final text.', body: 'Every translated version is sent to you for sign-off before anything is published. Nothing goes out without your OK.' },
  { title: 'Transparent reporting.', body: 'After distribution you receive a report with every published link, organized by market, ready to share with your team or client.' },
];

const steps = [
  { title: 'Tell us your news and target markets.', body: 'Send your release or key facts, and where in Asia you want to be seen.' },
  { title: 'Get a recommendation and quote.', body: 'We suggest outlets for each market and send a fixed quote per project.' },
  { title: 'Review the translated release.', body: 'Our team edits and translates in-house, and you approve the final version for each language.' },
  { title: 'We distribute.', body: 'Most outlets publish within 1–3 business days after approval. Some national outlets take longer, and we tell you in advance.' },
  { title: 'Receive your report.', body: 'You get a report with every live link and a spreadsheet you can sort and share.' },
];

const logos = [
  { name: 'AP', file: 'ap.png' },
  { name: 'Reuters', file: 'reuters.png' },
  { name: 'Yahoo', file: 'yahoo.png' },
  { name: 'AFP', file: 'afp.png' },
  { name: 'Financial Times', file: 'ft.png' },
  { name: 'The Asahi Shimbun', file: 'asahi.png' },
  { name: 'Jiji Press', file: 'jiji.png' },
  { name: 'The Sankei Shimbun', file: 'sankei.png' },
];

function QuoteButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={QUOTE_HREF}
      className={`inline-block rounded-md px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 ${className}`}
      style={{ backgroundColor: ACCENT }}
    >
      Get a quote
    </a>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-6">{children}</h2>;
}

export default function English() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div lang="en" className="font-inter bg-white text-slate-700 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="/en" className="font-semibold text-slate-900 tracking-tight whitespace-nowrap">
            WeShare<span className="hidden sm:inline"> Digital</span>
          </a>
          <nav className="flex items-center gap-4 text-sm whitespace-nowrap">
            <a href="#how-it-works" className="hidden sm:inline text-slate-600 hover:text-slate-900">How it works</a>
            <a href="#faq" className="hidden sm:inline text-slate-600 hover:text-slate-900">FAQ</a>
            <Link to="/" className="text-slate-600 hover:text-slate-900" hrefLang="zh-TW">中文</Link>
            <a href={QUOTE_HREF} className="rounded-md px-4 py-2 font-semibold text-white" style={{ backgroundColor: ACCENT }}>
              Get a quote
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section className="relative overflow-hidden">
          <img
            src="/en/hero-map.jpg"
            alt="Map of East and Southeast Asia with distribution routes from Taiwan"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/0 md:to-transparent" />
          <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-36">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                Get your news published across Asia.
              </h1>
              <p className="text-lg text-slate-700 mb-8">
                We translate your press release into the right local languages and distribute it to media in Taiwan, Hong Kong, Mainland China, Japan and Southeast Asia. One point of contact from start to finish, and a report of every live link.
              </p>
              <p className="text-sm text-slate-600 mb-8">
                Asia is our focus, not our limit. We also distribute to North America, Europe, the Middle East, Africa, Latin America, India, and Australia and New Zealand.
              </p>
              <div className="flex flex-wrap gap-3">
                <QuoteButton />
                <a href="#how-it-works" className="inline-block rounded-md px-6 py-3 font-semibold border border-slate-300 text-slate-800 hover:bg-slate-50">
                  See how it works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Logo bar */}
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <p className="text-center text-sm text-slate-500 mb-6">Distribution available to outlets including</p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {logos.map((l) => (
                <img key={l.file} src={`/logos/${l.file}`} alt={l.name} title={l.name} className="h-6 md:h-7 w-auto max-w-[120px] md:max-w-[150px] object-contain" loading="lazy" />
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-6">
              Available outlets vary by market, topic and each outlet's own requirements. Releases are published in press release or partner news sections, not as editorial coverage.
            </p>
          </div>
        </section>

        {/* 2. Who it's for */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <SectionTitle>Already covered at home? Asia is different.</SectionTitle>
            <p className="mb-6">
              Most US wire services are built for English-language audiences. Asian markets read in Traditional Chinese, Simplified Chinese, Japanese, Thai, Vietnamese, Malay and Indonesian, and each has its own national news outlets. We work with those outlets every week, from our base in Taiwan.
            </p>
            <p className="font-semibold text-slate-900 mb-3">We help companies that are:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Launching a product, brand or partnership in Asia</li>
              <li>Opening an office, factory or distributor network in the region</li>
              <li>Exhibiting at trade shows in Taipei, Tokyo, Hong Kong, Singapore or Shanghai</li>
              <li>Looking for visibility with Chinese-speaking buyers, partners and investors</li>
            </ul>
          </div>
        </section>

        {/* 3. Markets */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-6 py-20">
            <SectionTitle>Markets we cover</SectionTitle>
            <img src="/en/markets-skyline.jpg" alt="Skylines of Taipei, Hong Kong, Tokyo, Singapore, Kuala Lumpur and Bangkok" className="w-full h-auto mb-10 mix-blend-multiply" loading="lazy" />
            <div className="space-y-10">
              {marketGroups.map((g) => (
                <div key={g.region}>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">{g.region}</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {g.items.map((m) => (
                      <div key={m.name} className="bg-white rounded-lg border border-slate-200 p-4">
                        <h4 className="font-semibold text-slate-900">{m.name}</h4>
                        <p className="text-xs mb-2" style={{ color: ACCENT }}>{m.lang}</p>
                        <p className="text-sm">{m.outlets}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-slate-500">
              Releases appear in each outlet's press release or corporate news section. This is paid distribution, not editorial coverage.
            </p>
          </div>
        </section>

        {/* 4. Why us */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle>Why work with us</SectionTitle>
              <div className="space-y-6">
                {reasons.map((r) => (
                  <div key={r.title}>
                    <h3 className="font-semibold text-slate-900 mb-1">{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <img src="/en/team-desk.jpg" alt="A desk in our Taiwan office with a laptop and a printed press release" className="w-full h-auto rounded-lg" loading="lazy" />
          </div>
        </section>

        {/* 5. Translation */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-3xl mx-auto px-6 py-20">
            <SectionTitle>Translation and localization</SectionTitle>
            <p className="mb-4">
              Send us your release in English. Our own team translates it in-house and adapts it for each market, not just word for word: local headline style, names and titles in the local script, and dates, currencies and units in local format.
            </p>
            <p className="mb-4">
              <span className="font-semibold text-slate-900">Languages:</span> Traditional Chinese, Simplified Chinese, Japanese, Thai, Vietnamese, Malay and Indonesian.
            </p>
            <p>Don't have a release yet? Send us your announcement details and we can draft it for you.</p>
          </div>
        </section>

        {/* 6. How it works */}
        <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-20">
          <SectionTitle>How it works</SectionTitle>
          <ol className="grid md:grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 pt-4" style={{ borderColor: ACCENT }}>
                <span className="text-sm font-semibold" style={{ color: ACCENT }}>Step {i + 1}</span>
                <h3 className="font-semibold text-slate-900 mt-1 mb-2">{s.title}</h3>
                <p className="text-sm">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. Report */}
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <img src="/en/report.jpg" alt="Distribution report shown on a laptop and a tablet" className="w-full h-auto rounded-lg" loading="lazy" />
            <div>
              <SectionTitle>Transparent Reporting. Every Placement Accounted For.</SectionTitle>
              <p className="mb-4">Receive a full distribution report with published links, key placement screenshots and market-by-market results.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Every published link, grouped by market and outlet</li>
                <li>Screenshots of key placements</li>
                <li>A spreadsheet of all links for your records</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-6 py-20 scroll-mt-20">
          <SectionTitle>Frequently asked questions</SectionTitle>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqsEn.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-en-${i}`}
                  className="w-full py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-slate-900">{f.q}</span>
                  <span className="text-xl" style={{ color: ACCENT }}>{openIndex === i ? '−' : '+'}</span>
                </button>
                <div id={`faq-en-${i}`} className={openIndex === i ? 'pb-4' : 'hidden'}>
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Contact + quote form */}
        <section id="get-a-quote" className="scroll-mt-16 text-white" style={{ backgroundColor: ACCENT }}>
          <div className="max-w-3xl mx-auto px-6 py-20">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">Ready to reach Asia?</h2>
              <p className="mb-10 text-white/85">
                Tell us about your announcement and target markets. We reply within 1 business day, and send outlet suggestions and a quote within 3 business days.
              </p>
            </div>
            <QuoteForm endpoint={FORM_ENDPOINT} accent={ACCENT} email={EMAIL} />
            <div className="mt-10 space-y-1 text-center text-white/85">
              <p>Prefer email? <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
              <p>Phone: <a href="tel:+886436074568" className="underline">+886-4-3607-4568</a></p>
              <p>Taichung, Taiwan (GMT+8)</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© WeShare Digital Co., Ltd.</span>
          <Link to="/" className="hover:text-slate-800" hrefLang="zh-TW">中文網站</Link>
        </div>
      </footer>
    </div>
  );
}
