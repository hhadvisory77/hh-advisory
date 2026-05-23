"use client";
import { useState } from "react";

type FAQItem = { q: string; a: string };
type FAQData = { heading: string; items: FAQItem[] };

export default function FAQ({ data }: { data: FAQData }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">FAQ</p>
          <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-black">{data.heading}</h2>
        </div>

        <div className="flex flex-col divide-y divide-neutral-100">
          {data.items.map((faq, i) => (
            <div key={i} className="py-5">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 text-left group">
                <span style={{ fontFamily: "var(--font-sans)" }} className="text-sm font-medium text-black group-hover:text-neutral-600 transition-colors duration-200">{faq.q}</span>
                <span className="text-neutral-400 text-lg flex-shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
              </button>
              {open === i && (
                <p style={{ fontFamily: "var(--font-sans)" }} className="mt-4 text-sm text-neutral-500 leading-relaxed pr-8">{faq.a}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-400 mb-4">还有其他问题？直接联络我们</p>
          <a href="#contact" style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase border border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-colors duration-200 inline-block">
            联络顾问
          </a>
        </div>
      </div>
    </section>
  );
}
