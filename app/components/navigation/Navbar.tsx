"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/app/data/content";
import {
  MECHANICAL_EASE,
  ScrollProgressBar,
} from "@/app/components/motion/MotionPrimitives";

const SECTION_IDS = ["rfq-demo", "proof", "services", "work", "contact"] as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname() || "/";
  const isRo = pathname.startsWith("/ro");
  const content = SITE_CONTENT[isRo ? "ro" : "en"].nav;

  const isCaseStudy = pathname.includes("/florin-gold-gym");
  const enPath = isCaseStudy ? "/florin-gold-gym" : "/";
  const roPath = isCaseStudy ? "/ro/florin-gold-gym" : "/ro";
  const homeHref = isRo ? "/ro" : "/";

  useEffect(() => {
    if (isCaseStudy) {
      setActiveSection(null);
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }

        if (visible.size === 0) {
          if (window.scrollY < 260) {
            setActiveSection(null);
          }
          return;
        }

        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visible.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveSection(bestId);
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isCaseStudy, pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#FAF9F6]/90 border-b border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link
            href={homeHref}
            className="text-base font-semibold tracking-[-0.015em] transition-opacity whitespace-nowrap text-[#141413] hover:opacity-75"
          >
            {content.brand}
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {content.links.map((link) => {
              const targetId = link.href.split("#")[1] ?? "";
              const isActive = activeSection === targetId;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#141413] font-medium"
                      : "text-[#52504C] hover:text-[#141413]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: MECHANICAL_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#141413]"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              href={content.contactHref}
              className="relative py-1 text-sm font-medium transition-colors whitespace-nowrap text-[#141413] hover:opacity-70"
            >
              <span>{content.contact}</span>
              {activeSection === "contact" && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.28, ease: MECHANICAL_EASE }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#141413]"
                />
              )}
            </Link>

            <span className="select-none text-xs text-[#D0CCC3]">|</span>

            <div
              className="inline-flex items-center gap-2 text-xs font-mono"
              role="group"
              aria-label="Language switcher"
            >
              <Link
                href={enPath}
                aria-label={content.switchToEnLabel}
                aria-current={!isRo ? "page" : undefined}
                className={`transition-colors ${
                  !isRo
                    ? "text-[#141413] font-semibold"
                    : "text-[#85827B] hover:text-[#141413]"
                }`}
              >
                EN
              </Link>
              <span className="text-[#D0CCC3]">/</span>
              <Link
                href={roPath}
                aria-label={content.switchToRoLabel}
                aria-current={isRo ? "page" : undefined}
                className={`transition-colors ${
                  isRo
                    ? "text-[#141413] font-semibold"
                    : "text-[#85827B] hover:text-[#141413]"
                }`}
              >
                RO
              </Link>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-4">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-mono"
              role="group"
              aria-label="Language switcher"
            >
              <Link
                href={enPath}
                aria-label={content.switchToEnLabel}
                aria-current={!isRo ? "page" : undefined}
                className={
                  !isRo
                    ? "text-[#141413] font-semibold"
                    : "text-[#85827B] hover:text-[#141413]"
                }
              >
                EN
              </Link>
              <span className="text-[#D0CCC3]">/</span>
              <Link
                href={roPath}
                aria-label={content.switchToRoLabel}
                aria-current={isRo ? "page" : undefined}
                className={
                  isRo
                    ? "text-[#141413] font-semibold"
                    : "text-[#85827B] hover:text-[#141413]"
                }
              >
                RO
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? content.closeMenuLabel : content.openMenuLabel
              }
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-md border border-[#E6E3DC] text-[#141413] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: MECHANICAL_EASE }}
            className="md:hidden border-t bg-[#FAF9F6] border-[#E6E3DC] overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {content.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm border-b last:border-b-0 text-[#52504C] hover:text-[#141413] border-[#E6E3DC]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={content.contactHref}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 w-full text-center px-4 py-3 rounded-md font-medium text-sm transition-colors bg-[#141413] text-[#FAF9F6]"
              >
                {content.contact}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgressBar />
    </nav>
  );
}
