"use client";

import { useState } from "react";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  SplitHeadline,
  StaggerContainer,
  StaggerItem,
} from "@/app/components/motion/MotionPrimitives";
import RfqPipelineViz from "./services/RfqPipelineViz";
import ProductionSystemViz from "./services/ProductionSystemViz";
import PrivateRagViz from "./services/PrivateRagViz";

function renderServiceViz(index: string, cardHovered: boolean) {
  switch (index) {
    case "01":
      return <RfqPipelineViz cardHovered={cardHovered} />;
    case "02":
      return <ProductionSystemViz cardHovered={cardHovered} />;
    case "03":
      return <PrivateRagViz cardHovered={cardHovered} />;
    default:
      return null;
  }
}

export default function ServicesSection({ lang = "en" }: { lang?: Lang }) {
  const services = SITE_CONTENT[lang].services;
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#F4F2ED] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="space-y-12 sm:space-y-14">
          <div className="flex flex-col items-center text-center">
            <SplitHeadline
              text={services.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance"
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {services.items.map((item) => {
              const isHovered = hoveredCard === item.index;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div
                    onPointerEnter={() => setHoveredCard(item.index)}
                    onPointerLeave={() => setHoveredCard(null)}
                    className={`bg-[#FAF9F6] border rounded-md p-5 sm:p-6 h-full flex flex-col md:flex-row lg:flex-col gap-5 md:gap-7 lg:gap-6 md:items-center lg:items-stretch transition-colors duration-200 ${
                      isHovered ? "border-[#B8B4AA]" : "border-[#E6E3DC]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      data-svg-slot={item.index}
                      className="w-full md:w-[320px] md:shrink-0 lg:w-full aspect-[4/3] rounded-md bg-[#F4F2ED] border border-[#E6E3DC] flex items-center justify-center overflow-hidden"
                    >
                      {renderServiceViz(item.index, isHovered)}
                    </div>

                    <div className="space-y-2.5 flex-1 flex flex-col items-center text-center px-1">
                      <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug text-[#141413] text-balance">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[0.95rem] leading-relaxed text-[#2E2D2A] max-w-[34ch] text-balance">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
