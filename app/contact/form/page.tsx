import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSectionServer";
import ContactForm from "../../components/ContactForm";
import ContactMap from "../../components/ContactMap";
import FooterServer from "../../components/FooterServer";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return buildPageMetadata({
    title: "ติดต่อเรา",
    description: "กรอกข้อมูลติดต่อ Palm Springs",
    path: "/contact/form",
  });
}

export default function ContactFormPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ContactForm />
        <ContactMap />
      </main>
      <FooterServer />
    </>
  );
}
