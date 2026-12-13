"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Lang, SITE_CONTENT } from "@/app/data/content";
import {
  Reveal,
  SplitHeadline,
} from "@/app/components/motion/MotionPrimitives";

export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const footer = SITE_CONTENT[lang].footer;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const bookingUrl =
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    `mailto:${footer.email}?subject=15-Min%20Workflow%20Audit`;
  const isExternalBooking = bookingUrl.startsWith("http");

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 2000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(footer.email);
      setCopied(true);
      scheduleReset();
    } catch {
      const input = document.createElement("textarea");
      input.value = footer.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      scheduleReset();
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 bg-[#FAF9F6] border-t border-[#E6E3DC] pt-24 pb-10 lg:pt-32 lg:pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mx-auto text-center flex flex-col items-center">
            <SplitHeadline
              text={footer.title}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] max-w-lg text-balance"
            />

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#2E2D2A] max-w-[44ch] text-balance">
              {footer.subcopy}
            </p>

            <a
              href={bookingUrl}
              target={isExternalBooking ? "_blank" : undefined}
              rel={isExternalBooking ? "noopener noreferrer" : undefined}
              className="group mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-md bg-[#141413] hover:bg-[#2B2A28] text-[#FAF9F6] font-medium text-base transition-colors"
            >
              <span>{footer.primaryCta}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 lg:mt-24 pt-6 border-t border-[#E6E3DC] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#52504C]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {footer.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center font-mono text-xs sm:text-sm text-[#52504C] hover:text-[#141413] transition-colors cursor-pointer"
              aria-label={copied ? footer.copiedLabel : `Copy ${footer.email}`}
              aria-live="polite"
            >
              <span className="grid place-items-center">
                <span
                  className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-opacity duration-150 ${
                    copied ? "invisible opacity-0" : "visible opacity-100"
                  }`}
                  aria-hidden={copied}
                >
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{footer.copyLabel}</span>
                </span>
                <span
                  className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-opacity duration-150 ${
                    copied ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                  aria-hidden={!copied}
                >
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{footer.copiedLabel}</span>
                </span>
              </span>
            </button>

            <a
              href="https://www.linkedin.com/in/alexandru-stefan-tudose"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors"
            >
              {footer.linkedinLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
