import type { Metadata } from "next";
import {
  Navbar,
  HeroSection,
  RfqDemoSection,
  TestimonialSection,
  ServicesSection,
  WorkShowcaseSection,
  ProcessSection,
  Footer,
} from "@/app/components/sections";

export const metadata: Metadata = {
  title: "Ștefan Tudose | Software B2B & Automatizare Oferte RFQ",
  description:
    "Elimin ofertarea manuală pentru distribuitori B2B. Sisteme web, mobile și automatizări AI de producție.",
};

export default function RomanianHome() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <Navbar />
      <main>
        <HeroSection lang="ro" />
        <RfqDemoSection lang="ro" />
        <TestimonialSection lang="ro" />
        <ServicesSection lang="ro" />
        <WorkShowcaseSection lang="ro" />
        <ProcessSection lang="ro" />
      </main>
      <Footer lang="ro" />
    </div>
  );
}
