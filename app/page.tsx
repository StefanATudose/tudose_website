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

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <Navbar />
      <main>
        <HeroSection lang="en" />
        <RfqDemoSection lang="en" />
        <TestimonialSection lang="en" />
        <ServicesSection lang="en" />
        <WorkShowcaseSection lang="en" />
        <ProcessSection lang="en" />
      </main>
      <Footer lang="en" />
    </div>
  );
}
