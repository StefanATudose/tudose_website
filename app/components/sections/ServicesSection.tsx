"use client";

import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/app/components/motion/MotionPrimitives";

export default function ServicesSection({ lang = "en" }: { lang?: Lang }) {
  const services = SITE_CONTENT[lang].services;

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#F4F2ED] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12 sm:space-y-14">
          <Reveal className="flex flex-col items-center text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance">
              {services.title}
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.items.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="bg-[#FAF9F6] border border-[#E6E3DC] rounded-md p-5 sm:p-6 h-full flex flex-col md:flex-row lg:flex-col gap-5 md:gap-7 lg:gap-5 md:items-center lg:items-stretch">
                  <div
                    aria-hidden="true"
                    data-svg-slot={item.index}
                    className="w-full md:w-[240px] md:shrink-0 lg:w-full aspect-[16/10] rounded-md bg-[#F4F2ED] border border-[#E6E3DC] flex items-center justify-center overflow-hidden"
                  />

                  <div className="space-y-2.5 flex-1 flex flex-col items-center text-center">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug text-[#141413] text-balance">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-[#2E2D2A] text-balance">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
