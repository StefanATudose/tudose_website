"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Close } from "@/app/components/ui/Icons";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const pathname = usePathname() || "/";

  const isRo = pathname.startsWith("/ro");

  const homeHref = isRo ? "/ro" : "/";
  const servicesHref = isRo ? "/ro#services" : "/#services";
  const techvectorHref = isRo ? "/ro#techvector" : "/#techvector";
  const gymHref = isRo ? "/ro#gym" : "/#gym";
  const kaizenHref = isRo ? "/ro#kaizen" : "/#kaizen";
  const contactHref = isRo ? "/ro#contact" : "/#contact";

  // Calculate target language paths
  const targetEnHref = isRo
    ? pathname === "/ro" || pathname === "/ro/"
      ? "/"
      : pathname.replace(/^\/ro/, "")
    : pathname;

  const targetRoHref = isRo
    ? pathname
    : pathname === "/"
    ? "/ro"
    : `/ro${pathname}`;

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let overlapsLight = false;
      const navbarHeight = 80;

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section.classList.contains("bg-white")) {
          const rect = section.getBoundingClientRect();
          // If the section overlaps the navbar area (y=0 to y=80)
          if (rect.top <= navbarHeight && rect.bottom >= 0) {
            overlapsLight = true;
            break;
          }
        }
      }
      setIsLight(overlapsLight);
    };

    window.addEventListener("scroll", handleScroll);
    // Run initially
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-6 px-6 md:px-8 transition-all duration-300 ${isLight ? 'bg-white/10 backdrop-blur-md border-b border-black/5' : 'bg-transparent backdrop-blur-sm border-b border-white/5'}`}>
      <div className="container mx-auto flex items-center justify-between">
        <Link href={homeHref} className={`text-xl font-bold tracking-tight transition-colors duration-300 ${isLight ? 'text-black' : 'text-white'}`}>
          TUDOSE
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          <Link href={servicesHref} className={`text-sm font-medium transition-colors duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}>
            {isRo ? "Servicii" : "Services"}
          </Link>
          <Link href={techvectorHref} className={`text-sm font-medium transition-colors duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}>
            {isRo ? "Soluții AI" : "AI Solutions"}
          </Link>
          <Link href={gymHref} className={`text-sm font-medium transition-colors duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}>
            {isRo ? "Studiu de Caz" : "Case Study"}
          </Link>
          <Link href={kaizenHref} className={`text-sm font-medium transition-colors duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}>
            {isRo ? "Startup-ul meu" : "My startup"}
          </Link>
          <Link
            href={contactHref}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 backdrop-blur-md border ${isLight ? 'text-black bg-black/10 hover:bg-black/20 border-black/10' : 'text-white bg-white/10 hover:bg-white/20 border-white/10'}`}
          >
            Contact
          </Link>

          {/* Language Selector */}
          <div className={`flex items-center rounded-full p-0.5 text-xs font-semibold border backdrop-blur-md transition-all duration-300 ml-2 ${
            isLight
              ? 'bg-black/5 border-black/10 text-black'
              : 'bg-white/10 border-white/15 text-white'
          }`}>
            <Link
              href={targetEnHref}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                !isRo
                  ? isLight ? 'bg-black text-white shadow-xs' : 'bg-white text-black shadow-xs'
                  : isLight ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
              }`}
              aria-label="Switch to English"
            >
              EN
            </Link>
            <Link
              href={targetRoHref}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                isRo
                  ? isLight ? 'bg-black text-white shadow-xs' : 'bg-white text-black shadow-xs'
                  : isLight ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
              }`}
              aria-label="Schimbă în Română"
            >
              RO
            </Link>
          </div>
        </div>

        {/* Mobile menu and language toggle */}
        <div className="md:hidden flex items-center gap-3">
          <div className={`flex items-center rounded-full p-0.5 text-xs font-semibold border backdrop-blur-md transition-all duration-300 ${
            isLight
              ? 'bg-black/5 border-black/10 text-black'
              : 'bg-white/10 border-white/15 text-white'
          }`}>
            <Link
              href={targetEnHref}
              className={`px-2 py-0.5 rounded-full transition-all duration-200 ${
                !isRo
                  ? isLight ? 'bg-black text-white shadow-xs' : 'bg-white text-black shadow-xs'
                  : isLight ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              EN
            </Link>
            <Link
              href={targetRoHref}
              className={`px-2 py-0.5 rounded-full transition-all duration-200 ${
                isRo
                  ? isLight ? 'bg-black text-white shadow-xs' : 'bg-white text-black shadow-xs'
                  : isLight ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              RO
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none transition-colors duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <Close className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className={`md:hidden absolute top-full left-0 right-0 backdrop-blur-lg border-b py-4 px-6 flex flex-col gap-4 transition-all duration-300 ${isLight ? 'bg-white/95 border-black/5' : 'bg-[#0a1628]/95 border-white/5'}`}>
          <Link
            href={servicesHref}
            onClick={() => setIsOpen(false)}
            className={`text-sm font-medium transition-colors py-2 border-b duration-300 ${isLight ? 'text-black/70 hover:text-black border-black/5' : 'text-white/70 hover:text-white border-white/5'}`}
          >
            {isRo ? "Servicii" : "Services"}
          </Link>
          <Link
            href={techvectorHref}
            onClick={() => setIsOpen(false)}
            className={`text-sm font-medium transition-colors py-2 border-b duration-300 ${isLight ? 'text-black/70 hover:text-black border-black/5' : 'text-white/70 hover:text-white border-white/5'}`}
          >
            {isRo ? "Soluții AI" : "AI Solutions"}
          </Link>
          <Link
            href={gymHref}
            onClick={() => setIsOpen(false)}
            className={`text-sm font-medium transition-colors py-2 border-b duration-300 ${isLight ? 'text-black/70 hover:text-black border-black/5' : 'text-white/70 hover:text-white border-white/5'}`}
          >
            {isRo ? "Studiu de Caz" : "Case Study"}
          </Link>
          <Link
            href={kaizenHref}
            onClick={() => setIsOpen(false)}
            className={`text-sm font-medium transition-colors py-2 border-b duration-300 ${isLight ? 'text-black/70 hover:text-black border-black/5' : 'text-white/70 hover:text-white border-white/5'}`}
          >
            {isRo ? "Startup-ul meu" : "My startup"}
          </Link>
          <Link
            href={contactHref}
            onClick={() => setIsOpen(false)}
            className={`text-sm font-medium transition-colors py-2 duration-300 ${isLight ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'}`}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
