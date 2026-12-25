import { About } from "@/components/About";
import { Academics } from "@/components/Academics";
import { Admissions } from "@/components/Admissions";
import { CatholicLife } from "@/components/CatholicLife";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Headteacher } from "@/components/Headteacher";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Stats } from "@/components/Stats";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { schoolConfig } from "@/config/school.config";

/**
 * Home page composing all sections from the single school configuration file.
 * To add dedicated pages later (e.g. /about, /academics, /admissions, /gallery, /contact),
 * create src/app/<route>/page.tsx and reuse the corresponding components below.
 */
export default function HomePage() {
  return (
    <>
      <Navbar school={schoolConfig} />
      <main id="main-content">
        <Hero school={schoolConfig} />
        <Stats stats={schoolConfig.stats} schoolShortName={schoolConfig.shortName} />
        <About school={schoolConfig} />
        <Academics school={schoolConfig} />
        <CatholicLife school={schoolConfig} />
        <Headteacher school={schoolConfig} />
        <Admissions school={schoolConfig} />
        <Gallery school={schoolConfig} />
        <Contact school={schoolConfig} />
      </main>
      <Footer school={schoolConfig} />
      <WhatsAppButton school={schoolConfig} />
    </>
  );
}
