import Hero from "@/components/hero/Hero";
import TechMarquee from "@/components/layout/TechMarquee";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Work from "@/components/work/Work";
import Design from "@/components/design/Design";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import { projects } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <TechMarquee />
        <Work projects={projects} />
        <Design />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
