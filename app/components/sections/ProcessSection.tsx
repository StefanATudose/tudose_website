"use client";

import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  SplitHeadline,
  StaggerContainer,
  StaggerItem,
} from "@/app/components/motion/MotionPrimitives";

export default function ProcessSection({ lang = "en" }: { lang?: Lang }) {
  const process = SITE_CONTENT[lang].process;

  return (
    <section
      id="process"
      className="scroll-mt-24 bg-[#F4F2ED] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
          <div className="flex flex-col items-center text-center">
            <SplitHeadline
              text={process.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance"
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
            {process.steps.map((step) => (
              <StaggerItem key={step.index}>
                <div className="group flex flex-col items-center text-center space-y-3 max-w-sm mx-auto">
                  <span className="text-5xl sm:text-6xl font-semibold tracking-[-0.04em] leading-none text-[#141413]/20 group-hover:text-[#141413]/55 transition-colors duration-200 tabular-nums select-none">
                    {step.index}
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug text-[#141413] text-balance pt-1">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#2E2D2A] max-w-[30ch] text-balance">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
