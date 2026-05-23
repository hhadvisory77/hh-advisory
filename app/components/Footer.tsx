import Image from "next/image";

type SiteData = { name: string; tagline: string; taglineEn: string; phone: string; email: string };

export default function Footer({ site }: { site: SiteData }) {
  return (
    <footer className="bg-black border-t border-neutral-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/hh-logo.png" alt="HH Advisory Logo" width={44} height={44} className="object-contain" />
              <span style={{ fontFamily: "var(--font-sans)" }} className="text-sm tracking-[0.15em] uppercase text-white">{site.name}</span>
            </div>
            <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-500 leading-relaxed max-w-xs">
              {site.tagline}<br />{site.taglineEn}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex flex-col gap-3">
              <span style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase text-neutral-500">服务</span>
              {["个人贷款", "中小企业贷款", "贷款重组", "免费咨询"].map(item => (
                <a key={item} href="#services" style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-400 hover:text-white transition-colors duration-200">{item}</a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span style={{ fontFamily: "var(--font-sans)" }} className="text-xs tracking-[0.15em] uppercase text-neutral-500">联络</span>
              <a href={`tel:${site.phone}`} style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-400 hover:text-white transition-colors duration-200">{site.phone}</a>
              <a href={`mailto:${site.email}`} style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-400 hover:text-white transition-colors duration-200">{site.email}</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row justify-between gap-3">
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-600">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p style={{ fontFamily: "var(--font-sans)" }} className="text-xs text-neutral-600">Malaysia · Professional · Trusted</p>
        </div>
      </div>
    </footer>
  );
}
