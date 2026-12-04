import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSectionServer";
import LandSection from "../../components/LandSection";
import FooterServer from "../../components/FooterServer";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return buildPageMetadata({
    title: "เสนอขายที่ดิน",
    description: "ติดต่อเสนอขายที่ดินให้กับ Palm Springs",
    path: "/contact/land",
  });
}

export default function LandPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LandSection />
      </main>
      <FooterServer />
    </>
  );
}
