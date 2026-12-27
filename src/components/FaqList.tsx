import { useState } from 'react';
import { faqs } from '../data/faqs';

// 首頁和 /faq 共用
export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t border-navy/15">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.q} className="border-b border-navy/15">
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              aria-controls={`faq-answer-${i}`}
              className="w-full py-3.5 flex items-start justify-between gap-4 text-left text-[15px] font-medium text-navy"
            >
              {faq.q}
              <span aria-hidden="true" className="shrink-0 text-text-muted">
                {open ? '−' : '+'}
              </span>
            </button>
            <div
              id={`faq-answer-${i}`}
              className={`grid transition-all duration-300 ease-in-out ${
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <p className="overflow-hidden text-[15px] text-text-muted leading-relaxed">
                <span className="block pb-4 md:pr-10">{faq.a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
