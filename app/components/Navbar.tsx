"use client";
import { useState } from "react";
import Image from "next/image";

type SiteData = { name: string };

export default function Navbar({ site }: { site: SiteData }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{ fontFamily: "var(--font-sans)" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-200"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <Image src="/hh-logo.png" alt="HH Advisory Logo" width={320} height={320} className="object-contain" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            ["服务", "#services"],
            ["客户评价", "#testimonials"],
            ["联络我们", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-xs tracking-[0.1em] uppercase text-neutral-600 hover:text-black transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs tracking-[0.1em] uppercase bg-black text-white px-5 py-2 hover:bg-neutral-800 transition-colors duration-200"
          >
            免费咨询
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px bg-black transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-black transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-black transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 px-6 py-6 flex flex-col gap-5">
          {[
            ["服务", "#services"],
            ["客户评价", "#testimonials"],
            ["联络我们", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.1em] uppercase text-neutral-700"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-xs tracking-[0.1em] uppercase bg-black text-white px-5 py-3 text-center"
          >
            免费咨询
          </a>
        </div>
      )}
    </header>
  );
}
