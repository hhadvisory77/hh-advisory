type ServiceItem = { number: string; icon: string; title: string; subtitle: string; desc: string; tags: string[] };
type ServicesData = { heading: string; items: ServiceItem[] };

export default function Services({ data }: { data: ServicesData }) {
  return (
    <section id="services" className="bg-neutral-50 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Our Services</p>
          <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-black">{data.heading}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-neutral-200">
          {data.items.map((s) => (
            <div key={s.number} className="bg-white p-10 group hover:bg-black transition-colors duration-300">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{s.icon}</span>
                  <span style={{ fontFamily: "var(--font-serif)" }} className="text-5xl font-light text-neutral-200 group-hover:text-neutral-700 transition-colors duration-300">{s.number}</span>
                </div>
                <svg className="w-5 h-5 text-neutral-300 group-hover:text-neutral-500 transition-colors duration-300 mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)" }} className="text-2xl font-light text-black group-hover:text-white transition-colors duration-300 mb-1">{s.title}</h3>
              <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.1em] uppercase text-neutral-400 transition-colors duration-300 mb-5">{s.subtitle}</p>
              <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-500 group-hover:text-neutral-300 leading-relaxed transition-colors duration-300 mb-6">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} style={{ fontFamily: "var(--font-sans)" }} className="text-xs border border-neutral-200 group-hover:border-neutral-700 text-neutral-400 px-3 py-1 tracking-wider transition-colors duration-300">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
