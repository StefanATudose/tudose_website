import { HeroSection, ServicesSection, TechVectorSection, GymSection, KaizenSection, Footer, Navbar } from "@/app/components/sections";

export const metadata = {
  title: "Stefan Tudose | Inginer Software & Consultant Automatizări AI",
  description: "Transformă procesele manuale în fluxuri de lucru automatizate. Soluții software fiabile și consultanță AI pentru afaceri în dezvoltare.",
};

export default function RomanianHome() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Navbar />
      <HeroSection lang="ro" />

      <ServicesSection lang="ro" />

      {/* 1. Ce pot construi: AI personalizat & RAG */}
      <TechVectorSection lang="ro" />

      {/* 2. Experiență în livrare: Software operațional critic */}
      <GymSection lang="ro" />

      {/* 3. Experiență antreprenorială: Strategie & ROI */}
      <KaizenSection lang="ro" />

      <Footer lang="ro" />
    </div>
  );
}
