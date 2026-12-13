"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  MECHANICAL_EASE,
  SplitHeadline,
} from "@/app/components/motion/MotionPrimitives";

export default function HeroSection({ lang = "en" }: { lang?: Lang }) {
  const hero = SITE_CONTENT[lang].hero;

  return (
    <section
      id="hero"
      className="min-h-[100dvh] bg-[#FAF9F6] pt-[72px] flex flex-col"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex-1 w-full flex flex-col justify-center py-6 sm:py-10 lg:py-16">
        <div className="flex flex-col flex-1 justify-evenly gap-6 lg:flex-none lg:grid lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Left column: centered, uncluttered editorial typography */}
          <div className="lg:col-span-7 flex flex-col items-center text-center gap-6 sm:gap-7">
            <div className="space-y-4 sm:space-y-5 flex flex-col items-center">
              <SplitHeadline
                as="h1"
                immediate
                text={hero.headline}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#141413] max-w-[18ch] text-balance"
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: MECHANICAL_EASE }}
                className="text-lg sm:text-xl leading-relaxed text-[#2E2D2A] max-w-[44ch] text-balance"
              >
                {hero.subcopy}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: MECHANICAL_EASE }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 pt-1 w-full sm:w-auto"
            >
              <Link
                href={lang === "ro" ? "/ro#rfq-demo" : "#rfq-demo"}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-md bg-[#141413] hover:bg-[#2B2A28] text-[#FAF9F6] font-medium text-base sm:text-[17px] transition-colors"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href={lang === "ro" ? "/ro#contact" : "#contact"}
                className="inline-flex items-center justify-center gap-1.5 h-[48px] sm:h-[54px] px-3 text-base sm:text-[17px] font-medium text-[#141413] hover:opacity-70 transition-opacity underline underline-offset-4 decoration-[#A8A399] hover:decoration-[#141413]"
              >
                <span>{hero.secondaryCta}</span>
              </Link>
            </motion.div>
          </div>

          {/* Right column: circular LinkedIn-style portrait (first on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="order-first lg:order-last lg:col-span-5 flex justify-center w-full"
          >
            <div className="relative aspect-square w-[220px] sm:w-[290px] lg:w-[380px] xl:w-[420px] rounded-full overflow-hidden border border-[#E6E3DC] bg-[#F4F2ED]">
              <Image
                src="/images/stefan-portrait.webp"
                alt={hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 290px, 420px"
                className="object-cover object-[60%_50%] select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
