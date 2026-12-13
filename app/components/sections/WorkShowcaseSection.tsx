"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  MECHANICAL_EASE,
  SplitHeadline,
} from "@/app/components/motion/MotionPrimitives";

type WorkTabId = "gym" | "techvector" | "kaizen";
type GymView = "dashboard" | "mobile";

interface LightboxImage {
  src: string;
  alt: string;
}

export default function WorkShowcaseSection({ lang = "en" }: { lang?: Lang }) {
  const work = SITE_CONTENT[lang].work;
  const [activeTab, setActiveTab] = useState<WorkTabId>("gym");
  const [gymView, setGymView] = useState<GymView>("dashboard");
  const [tvSlideIndex, setTvSlideIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const tabList = [work.tabs.gym, work.tabs.techvector, work.tabs.kaizen];
  const tvSlides = work.tabs.techvector.slides;
  const activeTvSlide = tvSlides[tvSlideIndex] || tvSlides[0];

  const closeLabel = lang === "ro" ? "Închide" : "Close";
  const expandLabel = lang === "ro" ? "Mărește imaginea" : "Expand preview";

  const handlePrevTv = () => {
    setTvSlideIndex((prev) => (prev === 0 ? tvSlides.length - 1 : prev - 1));
  };

  const handleNextTv = () => {
    setTvSlideIndex((prev) => (prev === tvSlides.length - 1 ? 0 : prev + 1));
  };

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  useEffect(() => {
    if (!lightboxImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxImage]);

  const gymActiveImage: LightboxImage =
    gymView === "dashboard"
      ? {
          src: "/images/dash_1.png",
          alt: "Florin Gold Gym admin dashboard",
        }
      : {
          src: "/images/app_1.jpeg",
          alt: "Florin Gold Gym mobile QR check-in app",
        };

  return (
    <section
      id="work"
      className="scroll-mt-24 bg-[#FAF9F6] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <SplitHeadline
              text={work.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance"
            />
          </div>

          <div
            role="tablist"
            aria-label={work.title}
            className="flex items-center justify-center gap-6 sm:gap-8 border-b border-[#E6E3DC] overflow-x-auto max-w-full"
          >
            {tabList.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-sm sm:text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[#141413]"
                      : "text-[#52504C] hover:text-[#141413]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="work-tab-underline"
                      transition={{ duration: 0.28, ease: MECHANICAL_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#141413]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:min-h-[420px]">
            <AnimatePresence mode="wait">
              {activeTab === "gym" && (
                <motion.div
                  key="gym"
                  role="tabpanel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="order-last lg:order-first lg:col-span-5 max-w-xl mx-auto lg:mx-0 text-center lg:text-left flex flex-col items-center lg:items-start space-y-5">
                    <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.2] text-[#141413] text-balance">
                      {work.tabs.gym.headline}
                    </h3>
                    <p className="text-base leading-relaxed text-[#2E2D2A]">
                      {work.tabs.gym.summary}
                    </p>
                    <div className="pt-1">
                      <Link
                        href={work.tabs.gym.ctaHref}
                        className="inline-flex items-center gap-2 h-[48px] px-6 rounded-md border border-[#141413] text-sm sm:text-base font-medium text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors"
                      >
                        <span>{work.tabs.gym.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="order-first lg:order-last lg:col-span-7 space-y-3">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`${expandLabel}: ${gymActiveImage.alt}`}
                      onClick={() =>
                        openLightbox(gymActiveImage.src, gymActiveImage.alt)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openLightbox(gymActiveImage.src, gymActiveImage.alt);
                        }
                      }}
                      className="relative w-full aspect-[16/10] rounded-md border border-[#E6E3DC] bg-[#141413] overflow-hidden group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
                    >
                      {gymView === "dashboard" ? (
                        <Image
                          src="/images/dash_1.png"
                          alt="Florin Gold Gym admin dashboard"
                          fill
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-contain object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-3 sm:p-4">
                          <div className="relative h-full aspect-[9/19] rounded-md border border-white/15 bg-black overflow-hidden">
                            <Image
                              src="/images/app_1.jpeg"
                              alt="Florin Gold Gym mobile QR check-in app"
                              fill
                              sizes="240px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 z-10 rounded-md bg-[#FAF9F6]/90 text-[#141413] p-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="flex items-center justify-center min-h-[36px]">
                      <div className="flex items-center justify-center gap-6 text-sm font-medium">
                        <button
                          type="button"
                          onClick={() => setGymView("dashboard")}
                          className={`relative pb-1 transition-colors cursor-pointer ${
                            gymView === "dashboard"
                              ? "text-[#141413]"
                              : "text-[#52504C] hover:text-[#141413]"
                          }`}
                        >
                          <span>{work.tabs.gym.dashboardLabel}</span>
                          {gymView === "dashboard" && (
                            <motion.span
                              layoutId="gym-view-underline"
                              transition={{ duration: 0.24, ease: MECHANICAL_EASE }}
                              className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#141413]"
                            />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setGymView("mobile")}
                          className={`relative pb-1 transition-colors cursor-pointer ${
                            gymView === "mobile"
                              ? "text-[#141413]"
                              : "text-[#52504C] hover:text-[#141413]"
                          }`}
                        >
                          <span>{work.tabs.gym.mobileLabel}</span>
                          {gymView === "mobile" && (
                            <motion.span
                              layoutId="gym-view-underline"
                              transition={{ duration: 0.24, ease: MECHANICAL_EASE }}
                              className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#141413]"
                            />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "techvector" && (
                <motion.div
                  key="techvector"
                  role="tabpanel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="order-last lg:order-first lg:col-span-5 max-w-xl mx-auto lg:mx-0 text-center lg:text-left flex flex-col items-center lg:items-start space-y-5">
                    <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.2] text-[#141413] text-balance">
                      {work.tabs.techvector.headline}
                    </h3>
                    <p className="text-base leading-relaxed text-[#2E2D2A]">
                      {work.tabs.techvector.summary}
                    </p>
                    <div className="pt-1">
                      <a
                        href={work.tabs.techvector.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-[48px] px-6 rounded-md border border-[#141413] text-sm sm:text-base font-medium text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors"
                      >
                        <span>{work.tabs.techvector.ctaLabel}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="order-first lg:order-last lg:col-span-7 space-y-3">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`${expandLabel}: ${activeTvSlide.alt}`}
                      onClick={() =>
                        openLightbox(activeTvSlide.src, activeTvSlide.alt)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openLightbox(activeTvSlide.src, activeTvSlide.alt);
                        }
                      }}
                      className="relative w-full aspect-[16/10] rounded-md border border-[#E6E3DC] bg-[#141413] overflow-hidden group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
                    >
                      <Image
                        src={activeTvSlide.src}
                        alt={activeTvSlide.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-contain object-center"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 z-10 rounded-md bg-[#FAF9F6]/90 text-[#141413] p-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="flex items-center justify-center min-h-[36px]">
                      <div className="flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={handlePrevTv}
                          aria-label={work.tabs.techvector.prevLabel}
                          className="w-8 h-8 rounded-md bg-white border border-[#E6E3DC] hover:border-[#141413] flex items-center justify-center text-[#141413] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-mono tabular-nums text-[#52504C]">
                          {String(tvSlideIndex + 1).padStart(2, "0")} /{" "}
                          {String(tvSlides.length).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextTv}
                          aria-label={work.tabs.techvector.nextLabel}
                          className="w-8 h-8 rounded-md bg-white border border-[#E6E3DC] hover:border-[#141413] flex items-center justify-center text-[#141413] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "kaizen" && (
                <motion.div
                  key="kaizen"
                  role="tabpanel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="order-last lg:order-first lg:col-span-5 max-w-xl mx-auto lg:mx-0 text-center lg:text-left flex flex-col items-center lg:items-start space-y-5">
                    <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.2] text-[#141413] text-balance">
                      {work.tabs.kaizen.headline}
                    </h3>
                    <p className="text-base leading-relaxed text-[#2E2D2A]">
                      {work.tabs.kaizen.summary}
                    </p>
                    <div className="pt-1">
                      <a
                        href={work.tabs.kaizen.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-[48px] px-6 rounded-md border border-[#141413] text-sm sm:text-base font-medium text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors"
                      >
                        <span>{work.tabs.kaizen.ctaLabel}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="order-first lg:order-last lg:col-span-7 space-y-3">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`${expandLabel}: ${work.tabs.kaizen.imageAlt}`}
                      onClick={() =>
                        openLightbox(
                          "/images/kaizen-1.png",
                          work.tabs.kaizen.imageAlt
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openLightbox(
                            "/images/kaizen-1.png",
                            work.tabs.kaizen.imageAlt
                          );
                        }
                      }}
                      className="relative w-full aspect-[16/10] rounded-md border border-[#E6E3DC] bg-[#141413] overflow-hidden group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
                    >
                      <Image
                        src="/images/kaizen-1.png"
                        alt={work.tabs.kaizen.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-contain object-center"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 z-10 rounded-md bg-[#FAF9F6]/90 text-[#141413] p-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="flex items-center justify-center min-h-[36px]" aria-hidden="true" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt}
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MECHANICAL_EASE }}
            className="fixed inset-0 z-50 bg-[#141413]/90 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 lg:p-10"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.24, ease: MECHANICAL_EASE }}
              className="w-full max-w-6xl space-y-3"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#FAF9F6] hover:bg-white text-[#141413] text-sm font-medium transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{closeLabel}</span>
                </button>
              </div>
              <div className="relative w-full h-[80vh]">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
