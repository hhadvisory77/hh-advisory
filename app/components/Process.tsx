type Step = { num: string; emoji: string; title: string; desc: string };
type ProcessData = { heading: string; headingItalic: string; steps: Step[]; trustNote: string };

export default function Process({ data }: { data: ProcessData }) {
  return (
    <section className="bg-neutral-50 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">How It Works</p>
          <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-black">
            {data.heading}，<em className="italic"> {data.headingItalic}</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-neutral-200">
          {data.steps.map((s, i) => (
            <div key={s.num} className="bg-white p-10 flex flex-col gap-6 relative">
              {i < data.steps.length - 1 && (
                <span className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-neutral-300 text-lg z-10">→</span>
              )}
              <div className="flex items-center gap-4">
                <span className="text-4xl">{s.emoji}</span>
                <span style={{ fontFamily: "var(--font-serif)" }} className="text-6xl font-light text-neutral-100">{s.num}</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-sans)" }} className="text-base font-semibold text-black">{s.title}</h3>
              <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "var(--font-sans)" }} className="text-center text-xs text-neutral-400 mt-8 tracking-wide">
          {data.trustNote}
        </p>
      </div>
    </section>
  );
}
