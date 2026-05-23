"use client";
import { useState } from "react";

type ContactData = { heading: string; description: string; phone: string; email: string; hours: string; successMessage: string; successSubMessage: string };

export default function Contact({ data }: { data: ContactData }) {
  const [form, setForm] = useState({ name: "", phone: "", type: "", amount: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const inputClass = "w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none transition-colors duration-200";

  return (
    <section id="contact" className="bg-black py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-500 mb-4">Get In Touch</p>
            <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-white mb-8">{data.heading}</h2>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-400 leading-relaxed mb-12">{data.description}</p>

            <div className="flex flex-col gap-6">
              {[
                { label: "WhatsApp / 电话", value: data.phone },
                { label: "Email", value: data.email },
                { label: "营业时间", value: data.hours },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.1em] uppercase text-neutral-500">{label}</span>
                  <span style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="border border-neutral-700 p-12 text-center">
                <p style={{ fontFamily: "var(--font-serif)" }} className="text-3xl font-light text-white mb-4">{data.successMessage}</p>
                <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-400">{data.successSubMessage}</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-8">
                <input name="name" placeholder="姓名 *" required value={form.name} onChange={handleChange} style={{ fontFamily: "var(--font-sans)" }} className={inputClass} />
                <input name="phone" placeholder="联络号码 *" required value={form.phone} onChange={handleChange} style={{ fontFamily: "var(--font-sans)" }} className={inputClass} />
                <select name="type" required value={form.type} onChange={handleChange} style={{ fontFamily: "var(--font-sans)" }} className={`${inputClass} cursor-pointer`}>
                  <option value="" disabled>贷款类型 *</option>
                  <option value="personal">个人贷款</option>
                  <option value="sme">中小企业贷款</option>
                  <option value="consolidation">贷款重组</option>
                  <option value="other">其他</option>
                </select>
                <input name="amount" placeholder="所需贷款金额 (RM)" value={form.amount} onChange={handleChange} style={{ fontFamily: "var(--font-sans)" }} className={inputClass} />
                <textarea name="message" placeholder="其他备注（可选）" rows={3} value={form.message} onChange={handleChange} style={{ fontFamily: "var(--font-sans)" }} className={`${inputClass} resize-none`} />
                <button type="submit" style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase bg-white text-black px-8 py-4 hover:bg-neutral-200 transition-colors duration-200 self-start">
                  提交咨询
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
