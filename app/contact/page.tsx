import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSectionServer";
import ContactHero from "../components/ContactHero";
import ContactCards from "../components/ContactCards";
import FooterServer from "../components/FooterServer";
import { PageSchema } from "@/lib/page-schema";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return buildPageMetadata({
    title: "Contact Us",
    description: "ติดต่อเรา ร่วมงานกับเรา เสนอขายที่ดิน",
    path: "/contact",
  });
}

export default function ContactPage() {
  return (
    <>
      <PageSchema path="/contact" title="Contact Us" />
      <Navbar />
      <main>
        <HeroSection />
        <ContactHero />
        <ContactCards />
      </main>
      <FooterServer />
    </>
  );
}
