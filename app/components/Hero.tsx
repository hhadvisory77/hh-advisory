type Stat = { num: string; label: string };
type Emoji = { emoji: string; top: string; left: string; size: string; opacity: number; rotate: string };
type HeroData = {
  badge: string; title1: string; title2: string; description: string;
  cta1: string; cta2: string; stats: Stat[]; decorativeEmojis: Emoji[];
};

export default function Hero({ hero }: { hero: HeroData }) {
  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)" }}>
      {hero.decorativeEmojis.map(({ emoji, top, left, size, opacity, rotate }, i) => (
        <span key={i} aria-hidden="true" style={{ position: "absolute", top, left, fontSize: size, opacity, transform: `rotate(${rotate})`, userSelect: "none", pointerEvents: "none" }}>
          {emoji}
        </span>
      ))}

      <div className="max-w-6xl mx-auto px-6 w-full py-24 relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-blue-300 mb-6">
              {hero.badge}
            </p>
            <h1 style={{ fontFamily: "var(--font-serif)", lineHeight: "1.15" }} className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8">
              {hero.title1}
              <br />
              <em className="italic text-blue-300">{hero.title2}</em>
            </h1>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-base text-blue-100/70 leading-relaxed mb-10 max-w-md">
              {hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase bg-white text-black px-8 py-4 hover:bg-blue-100 transition-colors duration-200 text-center">
                {hero.cta1}
              </a>
              <a href="#services" style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase border border-white/40 text-white px-8 py-4 hover:bg-white/10 transition-colors duration-200 text-center">
                {hero.cta2}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.1)" }}>
            {hero.stats.map(({ num, label }) => (
              <div key={label} className="p-8 flex flex-col gap-2" style={{ background: "rgba(255,255,255,0.05)" }}>
                <span style={{ fontFamily: "var(--font-serif)" }} className="text-4xl font-light text-white">{num}</span>
                <span style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.1em] uppercase text-blue-300">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex items-center gap-6">
          <div className="flex-1 h-px bg-white/20" />
          <span style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.2em] uppercase text-white/40">
            Trusted · Professional · Reliable
          </span>
          <div className="flex-1 h-px bg-white/20" />
        </div>
      </div>
    </section>
  );
}
