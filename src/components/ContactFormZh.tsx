import { useState, type ReactNode, type FormEvent } from 'react';
import { CheckCircle } from 'lucide-react';

// 中文站諮詢表單（加細版）：多數欄位用點選，送出沿用原本的 Formspree。
const ENDPOINT = 'https://formspree.io/f/mojgvbdw';

const INDUSTRIES = ['製造與外銷', '科技與電子', '生技醫療', '品牌與消費品', '觀光旅遊', '教育與學術', '政府與公部門', '金融', '公關行銷', '其他'];
const SERVICES = ['國際新聞稿發佈', 'GEO（AI 搜尋曝光）', '全球採購足跡情報（海外買家）', '競爭對手市場情報', '訂閱方案（基礎／進階／旗艦）', '還不確定，想先聊聊'];
const DRAFT = ['有現成稿件', '準備中', '需要協助撰稿'];
const MARKETS = ['美國', '加拿大', '歐洲', '日本', '東南亞', '中國大陸', '港澳', '台灣', '中東', '其他'];
const TIMING = ['2 週內', '1 個月內', '1–3 個月', '還不確定'];
const BUDGET = ['3 萬以下', '3–6 萬', '6–10 萬', '10–20 萬', '20 萬以上', '還不確定'];
const SOURCES = ['Google 搜尋', 'AI 搜尋（ChatGPT 等）', '朋友或客戶介紹', '社群媒體', '展會或活動', '其他'];

const inputCls =
  'w-full px-4 py-3 rounded-lg border-2 border-navy/20 font-inter text-navy focus:outline-none focus:border-gold transition-colors';

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <span className="font-inter text-sm text-navy font-semibold mb-2 block">
        {label}
        {required ? ' *' : <span className="font-normal text-text-muted">（選填）</span>}
        {hint && <span className="font-normal text-text-muted ml-2">{hint}</span>}
      </span>
      {children}
    </div>
  );
}

function Chips({ options, selected, onToggle }: { options: string[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o)}
            className={`px-3 py-1.5 rounded-full border-2 font-inter text-sm transition-colors ${
              on ? 'bg-navy border-navy text-gold' : 'bg-white border-navy/20 text-navy hover:border-gold'
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function ContactFormZh() {
  const [f, setF] = useState({
    company: '', name: '', email: '', phone: '', industry: '', problem: '', draft: '',
    taxId: '', lineId: '', timing: '', budget: '', source: '',
  });
  const [services, setServices] = useState<string[]>([]);
  const [markets, setMarkets] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const one = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: p[k] === v ? '' : v }));
  const many = (setter: typeof setServices) => (v: string) =>
    setter((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!f.company.trim() || !f.name.trim() || !f.email.trim() || !f.phone.trim() || !f.industry ||
        services.length === 0 || !f.problem.trim() || !f.draft) {
      setError('請填寫所有標示 * 的欄位。');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) {
      setError('Email 格式不正確，請再確認。');
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[中文站諮詢] ${f.company}`,
          公司名稱: f.company,
          聯絡人: f.name,
          email: f.email,
          電話: f.phone,
          產業: f.industry,
          需要的服務: services.join('、'),
          想解決的問題: f.problem,
          現成稿件: f.draft,
          統編: f.taxId || '-',
          'LINE ID': f.lineId || '-',
          目標市場: markets.join('、') || '-',
          預計發佈時間: f.timing || '-',
          預算區間: f.budget || '-',
          從哪裡認識我們: f.source || '-',
        }),
      });
      if (res.ok) setSent(true);
      else setError('送出失敗，請稍後再試，或直接寄信至 weshareai168@gmail.com。');
    } catch {
      setError('網路連線異常，送出失敗。請稍後再試，或直接寄信至 weshareai168@gmail.com。');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="bg-navy rounded-xl p-12 text-center border-2 border-gold gold-box-glow">
        <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
        <h3 className="font-playfair text-2xl text-gold font-bold mb-2">感謝您的諮詢！</h3>
        <p className="font-inter text-white/70">我們的專員將於 24 小時內與您聯繫。</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="bg-white rounded-xl p-8 border-2 border-navy/20 shadow-lg space-y-5">
      <p className="font-inter text-navy font-semibold border-b border-navy/10 pb-2">基本資料</p>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="公司名稱" required><input className={inputCls} value={f.company} onChange={(e) => set('company')(e.target.value)} /></Field>
        <Field label="聯絡人" required><input className={inputCls} value={f.name} onChange={(e) => set('name')(e.target.value)} /></Field>
        <Field label="Email" required><input type="email" className={inputCls} value={f.email} onChange={(e) => set('email')(e.target.value)} /></Field>
        <Field label="電話" required><input type="tel" className={inputCls} value={f.phone} onChange={(e) => set('phone')(e.target.value)} /></Field>
        <Field label="統編"><input className={inputCls} value={f.taxId} onChange={(e) => set('taxId')(e.target.value)} /></Field>
        <Field label="LINE ID"><input className={inputCls} value={f.lineId} onChange={(e) => set('lineId')(e.target.value)} /></Field>
      </div>
      <Field label="產業" required><Chips options={INDUSTRIES} selected={f.industry ? [f.industry] : []} onToggle={one('industry')} /></Field>
      {f.industry === '金融' && (
        <p className="font-inter text-sm text-amber-700 -mt-2">金融類稿件部分媒體（例如中國大陸）不好發，我們會先確認可刊登的媒體再報價。</p>
      )}

      <p className="font-inter text-navy font-semibold border-b border-navy/10 pb-2 pt-2">服務需求</p>
      <Field label="需要的服務" required hint="可複選"><Chips options={SERVICES} selected={services} onToggle={many(setServices)} /></Field>
      <Field label="目前想解決的問題" required>
        <textarea rows={3} className={inputCls} value={f.problem} onChange={(e) => set('problem')(e.target.value)} placeholder="例如：新產品要打日本市場，想讓日本買家搜得到我們" />
      </Field>
      <Field label="有沒有現成稿件" required><Chips options={DRAFT} selected={f.draft ? [f.draft] : []} onToggle={one('draft')} /></Field>
      <Field label="目標市場" hint="可複選"><Chips options={MARKETS} selected={markets} onToggle={many(setMarkets)} /></Field>

      <p className="font-inter text-navy font-semibold border-b border-navy/10 pb-2 pt-2">預算與時程</p>
      <Field label="預計發佈時間"><Chips options={TIMING} selected={f.timing ? [f.timing] : []} onToggle={one('timing')} /></Field>
      <Field label="預算區間（新台幣）"><Chips options={BUDGET} selected={f.budget ? [f.budget] : []} onToggle={one('budget')} /></Field>
      <Field label="從哪裡認識我們"><Chips options={SOURCES} selected={f.source ? [f.source] : []} onToggle={one('source')} /></Field>

      <p className="font-inter text-xs text-text-muted">恕不承接色情、賭博、毒品及加密貨幣相關稿件。</p>
      {error && <p role="alert" className="font-inter text-sm text-red-600 text-center">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="w-full py-4 bg-navy text-white font-inter font-semibold rounded-lg hover:bg-gold hover:text-navy transition-all duration-300 text-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {sending ? '送出中…' : '立即諮詢'}
      </button>
      <p className="font-inter text-text-muted text-sm text-center">
        或直接來電：<a href="tel:+886-4-36074568" className="text-navy font-semibold underline">04-36074568</a>
      </p>
      <p className="font-inter text-text-muted text-xs text-center">
        或直接寄信至：<a href="mailto:weshareai168@gmail.com" className="text-gold underline">weshareai168@gmail.com</a>
      </p>
    </form>
  );
}
