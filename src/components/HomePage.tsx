import Hero from "@/components/hero/Hero";
import TechMarquee from "@/components/layout/TechMarquee";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Work from "@/components/work/Work";
import Design from "@/components/design/Design";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import { getDesignPieces, getDictionary, getProjects, type Locale } from "@/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <>
      <Navbar nav={dict.nav} />
      <main id="contenido">
        <Hero profile={dict.profile} hero={dict.hero} />
        <TechMarquee marquee={dict.marquee} />
        <Work work={dict.work} projects={getProjects(dict)} />
        <Design design={dict.design} pieces={getDesignPieces(dict)} />
        <About about={dict.about} alias={dict.profile.alias} />
        <Contact
          contact={dict.contact}
          availability={dict.profile.availability}
          email={dict.profile.email}
          socials={dict.profile.socials}
        />
      </main>
      <Footer footer={dict.footer} profile={dict.profile} />
    </>
  );
}
