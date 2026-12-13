"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  MECHANICAL_EASE,
  Reveal,
  SplitHeadline,
} from "@/app/components/motion/MotionPrimitives";

export default function TestimonialSection({ lang = "en" }: { lang?: Lang }) {
  const proof = SITE_CONTENT[lang].testimonial;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section
      id="proof"
      className="scroll-mt-20 bg-[#FAF9F6] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12 sm:space-y-14">
          <div className="flex flex-col items-center text-center">
            <SplitHeadline
              text={proof.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance"
            />
          </div>

          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={proof.playLabel}
                  onClick={openModal}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal();
                    }
                  }}
                  className="aspect-video w-full rounded-md overflow-hidden border border-[#E6E3DC] bg-[#141413] relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
                >
                  <video
                    preload="none"
                    poster={proof.posterSrc}
                    playsInline
                    muted
                    className="w-full h-full object-cover pointer-events-none"
                  >
                    <source src={proof.videoSrc} type="video/mp4" />
                  </video>

                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-200" />

                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FAF9F6] group-hover:bg-white text-[#141413] font-medium text-sm transition-all duration-200 group-hover:scale-[1.03] border border-[#E6E3DC]">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{proof.playLabel}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center text-center space-y-6 sm:space-y-7">
                <blockquote className="text-lg sm:text-[1.15rem] text-[#141413] leading-relaxed max-w-[36ch] text-balance">
                  {proof.quote}
                </blockquote>

                <div className="flex items-center justify-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-md bg-[#141413] p-1.5 shrink-0 flex items-center justify-center">
                    <Image
                      src="/images/gym_logo.png"
                      alt="Florin Gold Gym logo"
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#141413]">
                      {proof.authorName}
                    </div>
                    <div className="text-sm text-[#52504C]">
                      {proof.authorRole}
                    </div>
                  </div>
                </div>

                <div>
                  <Link
                    href={proof.caseStudyHref}
                    className="inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-md border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] font-medium text-sm sm:text-base transition-colors group"
                  >
                    <span>{proof.caseStudyLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={proof.title}
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MECHANICAL_EASE }}
            className="fixed inset-0 z-50 bg-[#141413]/85 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 lg:p-10"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.24, ease: MECHANICAL_EASE }}
              className="w-full max-w-5xl space-y-3"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label={proof.closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#FAF9F6] hover:bg-white text-[#141413] text-sm font-medium transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{proof.closeLabel}</span>
                </button>
              </div>

              <div className="aspect-video w-full rounded-md overflow-hidden border border-white/15 bg-[#141413]">
                <video
                  ref={modalVideoRef}
                  controls
                  autoPlay
                  poster={proof.posterSrc}
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={proof.videoSrc} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
