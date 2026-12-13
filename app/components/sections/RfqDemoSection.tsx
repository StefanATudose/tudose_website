"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, ExternalLink, X } from "lucide-react";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  MECHANICAL_EASE,
  Reveal,
  SplitHeadline,
} from "@/app/components/motion/MotionPrimitives";

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com") && parsed.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${parsed.searchParams.get("v")}?autoplay=1&rel=0`;
    }
    if (parsed.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}?autoplay=1&rel=0`;
    }
    if (parsed.hostname.includes("loom.com") && parsed.pathname.includes("/share/")) {
      const id = parsed.pathname.split("/share/")[1]?.split("/")[0];
      if (id) return `https://www.loom.com/embed/${id}?autoplay=1`;
    }
  } catch {
    return null;
  }
  return null;
}

export default function RfqDemoSection({ lang = "en" }: { lang?: Lang }) {
  const demo = SITE_CONTENT[lang].rfqDemo;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const envVideoUrl =
    lang === "ro"
      ? process.env.NEXT_PUBLIC_RFQ_VIDEO_RO_URL
      : process.env.NEXT_PUBLIC_RFQ_VIDEO_EN_URL;
  const liveDemoUrl = process.env.NEXT_PUBLIC_RFQ_DEMO_URL;

  const videoSource = envVideoUrl || demo.videoSrc;
  const embedUrl = envVideoUrl ? getEmbedUrl(envVideoUrl) : null;

  const openModal = () => {
    setVideoError(false);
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
      id="rfq-demo"
      className="scroll-mt-20 bg-[#F4F2ED] border-t border-[#E6E3DC] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10">
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center">
            <SplitHeadline
              text={demo.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance"
            />
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#2E2D2A] max-w-[46ch] text-balance">
              {demo.intro}
            </p>
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-label={demo.playLabel}
            onClick={openModal}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal();
              }
            }}
            className="aspect-video w-full rounded-md overflow-hidden border border-[#E6E3DC] bg-[#141413] relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F2ED]"
          >
            <video
              preload="none"
              poster={demo.posterSrc}
              playsInline
              muted
              className="w-full h-full object-cover pointer-events-none"
            >
              <source src={videoSource} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors duration-200 flex items-center justify-center p-6">
              <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-[#FAF9F6] group-hover:bg-white text-[#141413] font-medium text-sm sm:text-base transition-all duration-200 group-hover:scale-[1.03]">
                <Play className="w-4 h-4 fill-current" />
                <span>{demo.playLabel}</span>
              </span>
            </div>
          </div>

          {liveDemoUrl && (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#141413] hover:opacity-70 transition-opacity underline underline-offset-4 decoration-[#A8A399] hover:decoration-[#141413]"
            >
              <span>{demo.liveDemoLabel}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </Reveal>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={demo.title}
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
                  aria-label={demo.closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#FAF9F6] hover:bg-white text-[#141413] text-sm font-medium transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{demo.closeLabel}</span>
                </button>
              </div>

              <div className="aspect-video w-full rounded-md overflow-hidden border border-white/15 bg-[#141413] relative">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={demo.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <video
                    ref={modalVideoRef}
                    controls={!videoError}
                    autoPlay
                    poster={demo.posterSrc}
                    playsInline
                    onError={() => setVideoError(true)}
                    className="w-full h-full object-cover"
                  >
                    <source src={videoSource} type="video/mp4" />
                  </video>
                )}

                {videoError && (
                  <div className="absolute inset-0 bg-[#141413]/90 flex items-center justify-center p-6 text-center">
                    <div className="max-w-md bg-[#FAF9F6] border border-[#E6E3DC] rounded-md px-5 py-4">
                      <p className="text-sm text-[#2E2D2A]">{demo.videoPendingNote}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
