import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSectionServer";
import LeadForm from "../../components/LeadForm";
import FooterServer from "../../components/FooterServer";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return buildPageMetadata({
    title: "ติดต่อเรา",
    description: "กรอกข้อมูลสอบถามและนัดชมโครงการ Palm Springs",
    path: "/contact/lead",
  });
}

export default function LeadPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LeadForm />
      </main>
      <FooterServer />
    </>
  );
}
