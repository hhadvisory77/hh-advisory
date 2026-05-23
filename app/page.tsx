import { getContent } from "./lib/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Services from "./components/Services";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  const c = getContent();
  return (
    <>
      <Navbar site={c.site} />
      <main>
        <Hero hero={c.hero} />
        <WhyUs data={c.whyUs} />
        <Services data={c.services} />
        <Process data={c.process} />
        <Testimonials data={c.testimonials} />
        <FAQ data={c.faq} />
        <Contact data={c.contact} />
      </main>
      <Footer site={c.site} />
    </>
  );
}
