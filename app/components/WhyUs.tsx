type Reason = { icon: string; title: string; desc: string };
type WhyUsData = { heading: string; subtitle: string; reasons: Reason[]; bannerTitle: string; bannerDesc: string; bannerCta: string };

export default function WhyUs({ data }: { data: WhyUsData }) {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Why Choose Us</p>
          <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-black mb-4">{data.heading}</h2>
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-400 max-w-md mx-auto">{data.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-100">
          {data.reasons.map((r) => (
            <div key={r.title} className="bg-white p-8 flex flex-col gap-4 group hover:bg-neutral-50 transition-colors duration-200">
              <span className="text-3xl">{r.icon}</span>
              <h3 style={{ fontFamily: "var(--font-sans)" }} className="text-sm font-semibold text-black tracking-wide">{r.title}</h3>
              <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-500 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 flex flex-col md:flex-row items-center justify-between gap-6" style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}>
          <div>
            <p style={{ fontFamily: "var(--font-serif)" }} className="text-xl font-light text-white mb-1">{data.bannerTitle}</p>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-blue-300">{data.bannerDesc}</p>
          </div>
          <a href="#contact" style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase bg-white text-black px-8 py-3 hover:bg-blue-100 transition-colors duration-200 whitespace-nowrap">
            {data.bannerCta}
          </a>
        </div>
      </div>
    </section>
  );
}
