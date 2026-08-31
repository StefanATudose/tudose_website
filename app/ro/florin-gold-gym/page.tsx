"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar, Footer } from "@/app/components/sections";
import { ArrowLeft, ChevronLeft, ChevronRight, Mail, Home } from "@/app/components/ui/Icons";
import { CircularProgress } from "@/app/components/ui/CircularProgress";

type MediaCategory = "app" | "dashboard";

interface SlideItem {
  id: string;
  category: MediaCategory;
  categoryLabel: string;
  title: string;
  desc: string;
  src: string;
  isMobile: boolean;
}

const slides: SlideItem[] = [
  // Mobile App
  {
    id: "app-1",
    category: "app",
    categoryLabel: "Aplicație Mobilă",
    title: "Acces Turnichet prin Cod QR Dinamic",
    desc: "Membrii își scanează telefonul pentru a debloca turnichetul fizic în mai puțin de o secundă.",
    src: "/images/app_1.jpeg",
    isMobile: true,
  },
  {
    id: "app-2",
    category: "app",
    categoryLabel: "Aplicație Mobilă",
    title: "Selectare Abonament & Înregistrare",
    desc: "Membrii își aleg tipul de abonament, data de începere și introduc datele de facturare direct din aplicație.",
    src: "/images/app_2.jpeg",
    isMobile: true,
  },
  {
    id: "app-3",
    category: "app",
    categoryLabel: "Aplicație Mobilă",
    title: "Plăți Digitale Instantanee",
    desc: "Procesarea integrată prin Netopia activează automat drepturile de acces imediat după confirmarea plății.",
    src: "/images/app_3.jpeg",
    isMobile: true,
  },
  {
    id: "app-4",
    category: "app",
    categoryLabel: "Aplicație Mobilă",
    title: "Programul Claselor în Timp Real",
    desc: "Orare actualizate live cu disponibilitatea locurilor pentru aerobic, kickboxing și aerial yoga.",
    src: "/images/app_4.jpeg",
    isMobile: true,
  },
  {
    id: "app-5",
    category: "app",
    categoryLabel: "Aplicație Mobilă",
    title: "Rezervare Antrenori & Credite Activități",
    desc: "Membrii achiziționează pachete de credite și rezervă ședințe individuale cu antrenorii fără efort.",
    src: "/images/app_5.jpeg",
    isMobile: true,
  },

  // Admin Dashboard
  {
    id: "dash-1",
    category: "dashboard",
    categoryLabel: "Panou Administrare",
    title: "Centru de Comandă: Turnicheți & Membri Live",
    desc: "Jurnal de scanări în timp real în stânga și căutare rapidă în directorul membrilor în dreapta. (toate datele afișate sunt fictive)",
    src: "/images/dash_1.png",
    isMobile: false,
  },
  {
    id: "dash-2",
    category: "dashboard",
    categoryLabel: "Panou Administrare",
    title: "Profil Membru 360°",
    desc: "Vizualizare instantanee a abonamentelor active, creditelor rămase, istoricului de prezență și plăților.",
    src: "/images/dash_2.png",
    isMobile: false,
  },
  {
    id: "dash-3",
    category: "dashboard",
    categoryLabel: "Panou Administrare",
    title: "Gestiune Servicii & Antrenori",
    desc: "Control administrativ complet asupra tipurilor de clase, tarifelor și profilurilor instructorilor.",
    src: "/images/dash_3.png",
    isMobile: false,
  },
  {
    id: "dash-4",
    category: "dashboard",
    categoryLabel: "Panou Administrare",
    title: "Programare Grupe & Capacitate Săli",
    desc: "Programarea claselor săptămânale, alocarea instructorilor și limitarea strictă a locurilor în doar câteva secunde.",
    src: "/images/dash_4.png",
    isMobile: false,
  },
];

export default function RomanianFlorinGoldGymCaseStudy() {
  const [activeTab, setActiveTab] = useState<MediaCategory>("app");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const filteredSlides = slides.filter((slide) => slide.category === activeTab);
  const currentSlide = filteredSlides[currentSlideIndex] || filteredSlides[0];
  const isImageLoaded = !!loadedImages[currentSlide.src];

  const handleImageLoad = (src: string) => {
    setLoadedImages((prev) => ({ ...prev, [src]: true }));
  };

  const handleTabChange = (tab: MediaCategory) => {
    setActiveTab(tab);
    setCurrentSlideIndex(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) =>
      prev === 0 ? filteredSlides.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) =>
      prev === filteredSlides.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen bg-[#0E1015] text-white font-sans selection:bg-[#DB5F32]/30 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Ambient Glow */}
      <div className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] md:w-[600px] h-[200px] sm:h-[300px] md:h-[350px] bg-[#DB5F32]/10 blur-[90px] sm:blur-[130px] rounded-full pointer-events-none"></div>

        {/* Back Link */}
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl mb-8 sm:mb-12">
          <Link
            href="/ro"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Înapoi la Pagina Principală</span>
          </Link>
        </div>

        {/* ============================================================ */}
        {/* 1. HERO (Startup Minimalist, Generous Whitespace)             */}
        {/* ============================================================ */}
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center relative z-10">
          <div className="inline-block mb-6 sm:mb-8 transition-transform hover:scale-105 duration-300">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto">
              <Image
                src="/images/gym_logo.png"
                alt="Florin Gold Gym Logo"
                fill
                className="object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                priority
              />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 sm:mb-8">
            Florin Gold Gym
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/70 font-light leading-relaxed max-w-3xl mx-auto">
            Înlocuirea haosului foilor scrise de mână cu un sistem de operare digital, conectat direct la turnicheți.
          </p>
        </div>
      </div>

      {/* Main Narrative Container */}
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl space-y-20 sm:space-y-28 md:space-y-36 pb-24 sm:pb-32">

        {/* ============================================================ */}
        {/* 2. THE STORY / EXPOSITION (Witty, Minimal, Punchy)           */}
        {/* ============================================================ */}
        <section className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            O sală de top blocată în anii 1990.
          </h2>
          <div className="space-y-4 text-white/80 text-base sm:text-lg md:text-xl font-normal leading-relaxed">
            <p>
              Timp de {new Date().getFullYear() - 2013} ani la rând, Florin a reinvestit fiecare profit pentru a construi cea mai modernă sală din Dorohoi—rivalizând cu marile lanțuri naționale prin clase rare, saune și echipamente de elită.
            </p>
            <p>
              Cu toate acestea, în spatele echipamentelor de top, fiecare abonament era notat manual pe mici cartonașe de hârtie.
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. AGITATE (Big Cardboard Visual & Real-World Friction)      */}
        {/* ============================================================ */}
        <section className="space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Abonamentele pe carton produceau pierderi financiare.
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light">
              Fără verificare de identitate. Fără istoric de acces. Fără responsabilitate.
            </p>
          </div>

          {/* Large High-Impact Image Showcase */}
          <div className="relative w-full max-w-3xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-black/60 group">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full">
              <Image
                src="/images/abonament_cartonas.jpeg"
                alt="Abonament pe cartonaș scris de mână"
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
            <div className="p-4 sm:p-6 bg-gradient-to-t from-black via-black/80 to-transparent text-center">
              <p className="text-white/90 text-sm sm:text-base md:text-lg font-medium">
                Cartonașul original scris de mână: ușor de împrumutat prietenilor, complet neînregistrat.
              </p>
            </div>
          </div>

          {/* Punchy 3-Column Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto text-center pt-2 sm:pt-4">
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">01</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Împrumutarea Abonamentelor</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Intrările aveau loc fără evidență, deoarece oricine putea intra cu un cartonaș împrumutat.
              </p>
            </div>
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">02</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Blocaje la Recepție</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Orele de vârf creau cozi instantanee în timp ce personalul căuta prin teancul de hârtii.
              </p>
            </div>
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">03</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Zero Vizibilitate de la Distanță</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Florin nu avea cum să urmărească prezența, să gestioneze clasele sau să vândă abonamente online.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. THE SOLUTION & EXPANSIVE INTERACTIVE SHOWCASE             */}
        {/* ============================================================ */}
        <section className="space-y-8 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Aplicație mobilă dedicată &amp; panou de administrare în timp real.
            </h2>
            <p className="text-white/80 text-base sm:text-lg md:text-xl font-light leading-relaxed">
              Am combinat o aplicație mobilă Flutter pentru membri cu un portal de administrare Next.js conectat direct la turnicheții fizici ai sălii.
            </p>
          </div>

          {/* Interactive Showcase Container */}
          <div className="bg-[#14171E] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 shadow-2xl space-y-6 sm:space-y-8">
            {/* Minimal Category Switcher */}
            <div className="flex justify-center">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto bg-black/50 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-white/10 gap-1 sm:gap-0">
                <button
                  onClick={() => handleTabChange("app")}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${activeTab === "app"
                    ? "bg-[#DB5F32] text-white shadow-lg"
                    : "text-white/60 hover:text-white"
                    }`}
                >
                  Aplicație Mobilă (5 Ecrane)
                </button>
                <button
                  onClick={() => handleTabChange("dashboard")}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${activeTab === "dashboard"
                    ? "bg-[#DB5F32] text-white shadow-lg"
                    : "text-white/60 hover:text-white"
                    }`}
                >
                  Panou Administrare (4 Ecrane)
                </button>
              </div>
            </div>

            {/* Large Visual Display Area */}
            <div className="flex justify-center items-center py-4 sm:py-6">
              {currentSlide.isMobile ? (
                /* Phone Frame (Responsive scaling) */
                <div className="relative w-56 sm:w-68 md:w-80 aspect-[9/19] bg-black rounded-[2.5rem] sm:rounded-[3rem] p-2.5 sm:p-3.5 shadow-[0_20px_60px_rgba(0,0,0,0.9)] border-3 sm:border-4 border-white/15">
                  <div className="w-full h-full rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden relative bg-neutral-950">
                    {!isImageLoaded && (
                      <div
                        data-testid="carousel-loading-spinner"
                        className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
                      >
                        <div className="p-3 rounded-full bg-black/70 border border-white/10 shadow-2xl backdrop-blur-md">
                          <CircularProgress size={36} color="#DB5F32" />
                        </div>
                      </div>
                    )}
                    <Image
                      key={currentSlide.src}
                      src={currentSlide.src}
                      alt={currentSlide.title}
                      fill
                      className={`object-cover transition-opacity duration-300 ${isImageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                      sizes="(max-width: 640px) 240px, (max-width: 768px) 300px, 340px"
                      onLoad={() => handleImageLoad(currentSlide.src)}
                      onError={() => handleImageLoad(currentSlide.src)}
                    />
                  </div>
                  <div className="absolute top-4 sm:top-5 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-3.5 sm:h-4 bg-black rounded-full z-20 border border-white/5"></div>
                </div>
              ) : (
                /* Wide Desktop Frame (Responsive scaling) */
                <div className="relative w-full max-w-4xl aspect-[16/10] bg-black rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-[0_20px_60px_rgba(0,0,0,0.9)] border-2 sm:border-4 border-white/15">
                  <div className="w-full h-full rounded-lg sm:rounded-xl overflow-hidden relative bg-neutral-950">
                    {!isImageLoaded && (
                      <div
                        data-testid="carousel-loading-spinner"
                        className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
                      >
                        <div className="p-3.5 rounded-full bg-black/70 border border-white/10 shadow-2xl backdrop-blur-md">
                          <CircularProgress size={42} color="#DB5F32" />
                        </div>
                      </div>
                    )}
                    <Image
                      key={currentSlide.src}
                      src={currentSlide.src}
                      alt={currentSlide.title}
                      fill
                      className={`object-contain transition-opacity duration-300 ${isImageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                      sizes="(max-width: 768px) 100vw, 85vw"
                      onLoad={() => handleImageLoad(currentSlide.src)}
                      onError={() => handleImageLoad(currentSlide.src)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Feature Description & Slide Navigation */}
            <div className="max-w-2xl mx-auto text-center space-y-4 sm:space-y-6">
              <div className="space-y-1.5 sm:space-y-2">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                  {currentSlide.title}
                </h3>
                <p className="text-white/75 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                  {currentSlide.desc}
                </p>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 pt-2">
                <button
                  onClick={handlePrevSlide}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 hover:border-white hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shrink-0"
                  aria-label="Slide-ul anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto max-w-[180px] sm:max-w-none py-1">
                  {filteredSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlideIndex(idx)}
                      className={`h-2 sm:h-2.5 rounded-full transition-all cursor-pointer ${idx === currentSlideIndex
                          ? "bg-[#DB5F32] w-6 sm:w-8"
                          : "bg-white/20 w-2 sm:w-2.5 hover:bg-white/40"
                        }`}
                      aria-label={`Mergi la slide-ul ${idx + 1}`}
                    ></button>
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#DB5F32] hover:bg-[#c25026] flex items-center justify-center text-white transition-all shadow-lg hover:scale-105 cursor-pointer shrink-0"
                  aria-label="Slide-ul următor"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. LARGE TESTIMONIAL VIDEO & QUOTE                           */}
        {/* ============================================================ */}
        <section className="space-y-6 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Testimonial Client
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light">
              Află direct de la Florin cum a decurs colaborarea noastră.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#14171E] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 shadow-2xl space-y-6 sm:space-y-8">
            {/* Cinematic Video Player with Romanian Video */}
            <div className="w-full aspect-video bg-black rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <video
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              >
                <source src="/interviu_romana.mp4" type="video/mp4" />
                Browserul tău nu suportă redarea video.
              </video>
            </div>

            {/* Testimonial Quote */}
            <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 px-2">
              <p className="text-white/95 text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed">
                &ldquo;Am învățat multe de la tine pentru că ai avut multă răbdare pe tot parcursul colaborării. Chiar și atunci când ai văzut că nu știam ceva, mi-ai arătat pas cu pas cum trebuie făcut.&rdquo;
              </p>
              <div>
                <p className="text-sm sm:text-base font-bold text-white">Florin</p>
                <p className="text-xs sm:text-sm text-[#DB5F32] font-medium">Fondator &amp; Proprietar, Florin Gold Gym</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 6. CALL TO ACTION                                            */}
        {/* ============================================================ */}
        <section className="text-center pt-4 sm:pt-8 space-y-6 sm:space-y-8">
          <div className="space-y-2 sm:space-y-3 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Ești gata să-ți automatizezi operațiunile?
            </h2>
            <p className="text-white/70 text-base sm:text-lg font-light">
              Hai să construim software care elimină munca manuală și ajută afacerea ta să scaleze.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full sm:w-auto max-w-sm sm:max-w-none mx-auto">
            <a
              href="mailto:contact@stefantudose.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#DB5F32] text-white rounded-full font-semibold hover:bg-[#c25026] transition-all shadow-lg hover:shadow-xl text-center"
            >
              <span>Contactează-mă</span>
              <Mail className="w-4 h-4" />
            </a>
            <Link
              href="/ro"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/15 hover:border-white/35 text-white rounded-full font-semibold hover:bg-white/10 transition-all text-center"
            >
              <span>Înapoi Acasă</span>
              <Home className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>

      {/* Global Footer */}
      <Footer lang="ro" />
    </div>
  );
}
