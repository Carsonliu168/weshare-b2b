import { useState, type ReactNode, type FormEvent } from 'react';

// Quote request form for the English page (/en).
// Submits to the same Formspree inbox as the Chinese site's contact form.

const INDUSTRIES = [
  'Technology & electronics',
  'Manufacturing & industrial',
  'Consumer products & retail',
  'Healthcare & life sciences',
  'Travel & hospitality',
  'Education',
  'Finance & fintech',
  'Government & nonprofit',
  'Other',
];

const MARKETS = [
  'Taiwan',
  'Hong Kong & Macau',
  'Mainland China',
  'Japan',
  'Singapore',
  'Malaysia',
  'Philippines',
  'Vietnam',
  'Thailand',
  'Indonesia',
  'India',
  'Australia & New Zealand',
  'North America',
  'Europe',
  'Other',
  'Not sure yet',
];

const OBJECTIVES = ['Product launch', 'Market entry', 'Brand awareness', 'Business partnerships', 'Investor relations', 'Corporate reputation', 'Other'];
const RELEASE_STATUS = ['I have a release ready', "It's in progress", 'I need help writing it'];
const TIMING = ['Within 2 weeks', 'Within a month', 'In 1–3 months', 'Not sure yet'];
const BUDGET = ['Under US$1,000', 'US$1,000–3,000', 'US$3,000–10,000', 'Over US$10,000', 'Not sure yet'];

type Props = { endpoint: string; accent: string; email: string };

const inputCls =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400';

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-slate-800 mb-1">
        {label}
        {required ? <span className="text-red-600"> *</span> : <span className="font-normal text-slate-500"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Chips({
  options,
  selected,
  onToggle,
  accent,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  accent: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            aria-pressed={on}
            className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
              on ? 'text-white' : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50'
            }`}
            style={on ? { backgroundColor: accent, borderColor: accent } : undefined}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function QuoteFormEn({ endpoint, accent, email }: Props) {
  const [f, setF] = useState({
    name: '',
    company: '',
    email: '',
    country: '',
    industry: '',
    announcement: '',
    objective: '',
    releaseStatus: '',
    timing: '',
    budget: '',
    website: '',
    phone: '',
  });
  const [markets, setMarkets] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const pickOne = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: p[k] === v ? '' : v }));
  const toggleMarket = (v: string) =>
    setMarkets((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const missing =
      !f.name.trim() || !f.company.trim() || !f.email.trim() || !f.country.trim() ||
      !f.industry || markets.length === 0 || !f.announcement.trim() || !f.releaseStatus;
    if (missing) {
      setError('Please fill in all fields marked *.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[英文站詢價] ${f.company} (${f.country})`,
          '來源': '英文頁 weshareai.tw/en',
          Name: f.name,
          Company: f.company,
          email: f.email,
          Country: f.country,
          Industry: f.industry,
          'Target markets': markets.join(', '),
          Announcement: f.announcement,
          Objective: f.objective || '-',
          'Release status': f.releaseStatus,
          'Planned timing': f.timing || '-',
          'Budget (USD)': f.budget || '-',
          Website: f.website || '-',
          'Phone / WhatsApp': f.phone || '-',
        }),
      });
      if (res.ok) setSent(true);
      else setError(`Sorry, something went wrong. Please try again or email us at ${email}.`);
    } catch {
      setError(`Network error. Please try again or email us at ${email}.`);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-lg bg-white p-8 text-center text-slate-700">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">Thank you. We've received your request.</h3>
        <p>We reply within 1 business day and send a quote within 3 business days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-lg bg-white p-6 md:p-8 text-slate-700 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Name" required>
          <input className={inputCls} value={f.name} onChange={(e) => set('name')(e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Company" required>
          <input className={inputCls} value={f.company} onChange={(e) => set('company')(e.target.value)} autoComplete="organization" />
        </Field>
        <Field label="Work email" required>
          <input type="email" className={inputCls} value={f.email} onChange={(e) => set('email')(e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Country" required>
          <input className={inputCls} value={f.country} onChange={(e) => set('country')(e.target.value)} autoComplete="country-name" />
        </Field>
      </div>

      <Field label="Industry" required>
        <Chips options={INDUSTRIES} selected={f.industry ? [f.industry] : []} onToggle={pickOne('industry')} accent={accent} />
      </Field>
      {f.industry === 'Finance & fintech' && (
        <p className="text-sm text-amber-700 -mt-2">
          Financial topics are restricted in Mainland China. We'll confirm which outlets can publish before quoting.
        </p>
      )}

      <Field label="Target markets (select all that apply)" required>
        <Chips options={MARKETS} selected={markets} onToggle={toggleMarket} accent={accent} />
      </Field>

      <Field label="What are you announcing?" required>
        <textarea
          rows={3}
          className={inputCls}
          value={f.announcement}
          onChange={(e) => set('announcement')(e.target.value)}
          placeholder="For example: a product launch in Japan and Taiwan in March"
        />
      </Field>

      <Field label="Primary objective">
        <Chips options={OBJECTIVES} selected={f.objective ? [f.objective] : []} onToggle={pickOne('objective')} accent={accent} />
      </Field>

      <Field label="Do you have a press release?" required>
        <Chips options={RELEASE_STATUS} selected={f.releaseStatus ? [f.releaseStatus] : []} onToggle={pickOne('releaseStatus')} accent={accent} />
      </Field>

      <Field label="Planned timing">
        <Chips options={TIMING} selected={f.timing ? [f.timing] : []} onToggle={pickOne('timing')} accent={accent} />
      </Field>

      <Field label="Budget">
        <Chips options={BUDGET} selected={f.budget ? [f.budget] : []} onToggle={pickOne('budget')} accent={accent} />
      </Field>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Website">
          <input className={inputCls} value={f.website} onChange={(e) => set('website')(e.target.value)} autoComplete="url" />
        </Field>
        <Field label="Phone or WhatsApp">
          <input className={inputCls} value={f.phone} onChange={(e) => set('phone')(e.target.value)} autoComplete="tel" />
        </Field>
      </div>

      <p className="text-sm text-slate-500">
        We do not accept releases about adult content, gambling, illegal drugs or cryptocurrency.
      </p>

      {error && <p className="text-sm text-red-600" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-md px-6 py-3 font-semibold text-white disabled:opacity-60"
        style={{ backgroundColor: accent }}
      >
        {sending ? 'Sending…' : 'Request a quote'}
      </button>
    </form>
  );
}
