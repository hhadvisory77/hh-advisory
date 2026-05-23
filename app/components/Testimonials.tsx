type TestimonialItem = { name: string; role: string; quote: string; rating: number };
type TestimonialsData = { heading: string; subtitle: string; items: TestimonialItem[] };

export default function Testimonials({ data }: { data: TestimonialsData }) {
  return (
    <section id="testimonials" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-4">Client Testimonials</p>
            <h2 style={{ fontFamily: "var(--font-serif)" }} className="text-4xl md:text-5xl font-light text-black">{data.heading}</h2>
          </div>
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm text-neutral-400 max-w-xs md:text-right">{data.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-neutral-200">
          {data.items.map((t) => (
            <div key={t.name} className="bg-white p-10 flex flex-col gap-6">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-black text-sm">★</span>
                ))}
              </div>
              <blockquote style={{ fontFamily: "var(--font-serif)" }} className="text-xl font-light text-black leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="pt-6 border-t border-neutral-100">
                <p style={{ fontFamily: "var(--font-sans)" }} className="text-sm font-medium text-black">{t.name}</p>
                <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.1em] uppercase text-neutral-400 mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
