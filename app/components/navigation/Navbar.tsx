"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/app/data/content";
import { ScrollProgressBar } from "@/app/components/motion/MotionPrimitives";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isRo = pathname.startsWith("/ro");
  const content = SITE_CONTENT[isRo ? "ro" : "en"].nav;

  const isCaseStudy = pathname.includes("/florin-gold-gym");
  const enPath = isCaseStudy ? "/florin-gold-gym" : "/";
  const roPath = isCaseStudy ? "/ro/florin-gold-gym" : "/ro";
  const homeHref = isRo ? "/ro" : "/";

  const navBg = isCaseStudy
    ? "bg-[#0A0D11]/90 border-b border-[#1F2733]"
    : "bg-[#FAF9F6]/90 border-b border-[#E6E3DC]";
  const brandCls = isCaseStudy
    ? "text-[#F2F4F7] hover:text-white"
    : "text-[#141413] hover:opacity-75";
  const linkCls = isCaseStudy
    ? "text-[#9AA5B4] hover:text-[#F2F4F7]"
    : "text-[#52504C] hover:text-[#141413]";
  const activeLangCls = isCaseStudy
    ? "text-[#F2F4F7] font-semibold"
    : "text-[#141413] font-semibold";
  const inactiveLangCls = isCaseStudy
    ? "text-[#6E7B8B] hover:text-[#F2F4F7]"
    : "text-[#85827B] hover:text-[#141413]";
  const dividerCls = isCaseStudy ? "text-[#303B4C]" : "text-[#D0CCC3]";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md ${navBg}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link
            href={homeHref}
            className={`text-base font-semibold tracking-[-0.015em] transition-opacity whitespace-nowrap ${brandCls}`}
          >
            {content.brand}
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {content.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors whitespace-nowrap ${linkCls}`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href={content.contactHref}
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isCaseStudy
                  ? "text-[#F2F4F7] hover:text-white"
                  : "text-[#141413] hover:opacity-70"
              }`}
            >
              {content.contact}
            </Link>

            <span className={`select-none text-xs ${dividerCls}`}>|</span>

            <div
              className="inline-flex items-center gap-2 text-xs font-mono"
              role="group"
              aria-label="Language switcher"
            >
              <Link
                href={enPath}
                aria-label={content.switchToEnLabel}
                aria-current={!isRo ? "page" : undefined}
                className={`transition-colors ${!isRo ? activeLangCls : inactiveLangCls}`}
              >
                EN
              </Link>
              <span className={dividerCls}>/</span>
              <Link
                href={roPath}
                aria-label={content.switchToRoLabel}
                aria-current={isRo ? "page" : undefined}
                className={`transition-colors ${isRo ? activeLangCls : inactiveLangCls}`}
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
                className={!isRo ? activeLangCls : inactiveLangCls}
              >
                EN
              </Link>
              <span className={dividerCls}>/</span>
              <Link
                href={roPath}
                aria-label={content.switchToRoLabel}
                aria-current={isRo ? "page" : undefined}
                className={isRo ? activeLangCls : inactiveLangCls}
              >
                RO
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? content.closeMenuLabel : content.openMenuLabel}
              aria-expanded={mobileMenuOpen}
              className={`p-2 rounded-md border transition-colors ${
                isCaseStudy
                  ? "border-[#1F2733] text-[#F2F4F7]"
                  : "border-[#E6E3DC] text-[#141413]"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t ${
            isCaseStudy
              ? "bg-[#0A0D11] border-[#1F2733]"
              : "bg-[#FAF9F6] border-[#E6E3DC]"
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {content.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 text-sm border-b last:border-b-0 ${
                  isCaseStudy
                    ? "text-[#9AA5B4] hover:text-[#F2F4F7] border-[#1F2733]/60"
                    : "text-[#52504C] hover:text-[#141413] border-[#E6E3DC]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={content.contactHref}
              onClick={() => setMobileMenuOpen(false)}
              className={`mt-3 w-full text-center px-4 py-3 rounded-md font-medium text-sm transition-colors ${
                isCaseStudy
                  ? "bg-[#F2F4F7] text-[#0A0D11]"
                  : "bg-[#141413] text-[#FAF9F6]"
              }`}
            >
              {content.contact}
            </Link>
          </div>
        </div>
      )}

      <ScrollProgressBar dark={isCaseStudy} />
    </nav>
  );
}
