"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Navbar, Footer } from "@/app/components/sections";
import { ArrowLeft, ChevronLeft, ChevronRight } from "@/app/components/ui/Icons";
import { CircularProgress } from "@/app/components/ui/CircularProgress";
import {
  MECHANICAL_EASE,
  Reveal,
  SplitHeadline,
  StaggerContainer,
  StaggerItem,
} from "@/app/components/motion/MotionPrimitives";

type MediaCategory = "app" | "dashboard";
type Lang = "en" | "ro";

interface SlideItem {
  id: string;
  category: MediaCategory;
  categoryLabel: string;
  title: string;
  desc: string;
  src: string;
  isMobile: boolean;
}

interface PainPoint {
  title: string;
  desc: string;
}

interface CaseStudyCopy {
  backHref: string;
  backLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  storyTitle: string;
  storyParagraph1: (years: number) => string;
  storyParagraph2: string;
  problemTitle: string;
  problemSubtitle: string;
  cardboardAlt: string;
  cardboardCaption: string;
  painPoints: PainPoint[];
  solutionTitle: string;
  solutionSubtitle: string;
  appTabShortLabel: string;
  appTabCountLabel: string;
  dashboardTabShortLabel: string;
  dashboardTabCountLabel: string;
  prevSlideLabel: string;
  nextSlideLabel: string;
  goToSlideLabel: (index: number) => string;
  testimonialTitle: string;
  testimonialSubtitle: string;
  playVideoLabel: string;
  videoFallback: string;
  quote: string;
  authorName: string;
  authorRole: string;
  slides: SlideItem[];
}

const CASE_STUDY_CONTENT: Record<Lang, CaseStudyCopy> = {
  en: {
    backHref: "/",
    backLabel: "Back to Main Page",
    heroTitle: "Florin Gold Gym",
    heroSubtitle:
      "Replacing handwritten paper chaos with a touchless, turnstile-connected operating system.",
    storyTitle: "A premier facility trapped in the 1990s.",
    storyParagraph1: (years) =>
      `For ${years} solid years, Florin reinvested every profit into building Dorohoi's most advanced gym, rivaling national chains with rare classes, saunas, and elite gear.`,
    storyParagraph2:
      "Yet behind all that high-end equipment, every single membership was recorded by hand onto small cardboard cards.",
    problemTitle: "Cardboard passes were draining revenue.",
    problemSubtitle: "No ID checks. No access records. No accountability.",
    cardboardAlt: "Handwritten cardboard membership pass",
    cardboardCaption:
      "The original handwritten pass: easily shared with friends, completely untracked.",
    painPoints: [
      {
        title: "Rampant Pass Sharing",
        desc: "Workouts happened off the books because anyone could walk in with a borrowed card.",
      },
      {
        title: "Front Desk Gridlock",
        desc: "Peak hours created instant reception lines while staff flipped through paper records.",
      },
      {
        title: "Zero Remote Visibility",
        desc: "Florin had no way to track attendance, manage classes, or sell memberships online.",
      },
    ],
    solutionTitle: "A fully customized mobile app & real-time dashboard.",
    solutionSubtitle:
      "We paired a Flutter mobile app for members with a Next.js admin portal linked straight to the gym's physical turnstiles.",
    appTabShortLabel: "Mobile App",
    appTabCountLabel: "(5 Screens)",
    dashboardTabShortLabel: "Admin Dashboard",
    dashboardTabCountLabel: "(4 Screens)",
    prevSlideLabel: "Previous slide",
    nextSlideLabel: "Next slide",
    goToSlideLabel: (index) => `Go to slide ${index}`,
    testimonialTitle: "Client Testimonial",
    testimonialSubtitle: "Hear directly from Florin about our collaboration.",
    playVideoLabel: "Play interview",
    videoFallback: "Your browser does not support video playback.",
    quote:
      "I learned a lot from you because you were very patient throughout our collaboration. Even when you saw that I didn't know something, you showed me step by step how it should be done.",
    authorName: "Florin",
    authorRole: "Founder & Owner, Florin Gold Gym",
    slides: [
      {
        id: "app-1",
        category: "app",
        categoryLabel: "Mobile App",
        title: "Dynamic QR Turnstile Check-In",
        desc: "Members scan their phone to unlock the physical turnstile in under a second.",
        src: "/images/app_1.jpeg",
        isMobile: true,
      },
      {
        id: "app-2",
        category: "app",
        categoryLabel: "Mobile App",
        title: "Plan Selection & Onboarding",
        desc: "Members choose their tier, set start dates, and enter billing details directly.",
        src: "/images/app_2.jpeg",
        isMobile: true,
      },
      {
        id: "app-3",
        category: "app",
        categoryLabel: "Mobile App",
        title: "Instant Digital Payments",
        desc: "Integrated Netopia checkout activates access permissions automatically upon payment.",
        src: "/images/app_3.jpeg",
        isMobile: true,
      },
      {
        id: "app-4",
        category: "app",
        categoryLabel: "Mobile App",
        title: "Live Class Timetable",
        desc: "Real-time schedules with live seat availability for aerobics, kickboxing, and aerial yoga.",
        src: "/images/app_4.jpeg",
        isMobile: true,
      },
      {
        id: "app-5",
        category: "app",
        categoryLabel: "Mobile App",
        title: "Trainer Bookings & Activity Credits",
        desc: "Members purchase credit packs and reserve 1-on-1 coaching sessions in the app.",
        src: "/images/app_5.jpeg",
        isMobile: true,
      },
      {
        id: "dash-1",
        category: "dashboard",
        categoryLabel: "Admin Dashboard",
        title: "Live Turnstile & Member Command Center",
        desc: "Real-time scan logs on the left with instant member search and directory on the right. (all personal data displayed is fictional)",
        src: "/images/dash_1.png",
        isMobile: false,
      },
      {
        id: "dash-2",
        category: "dashboard",
        categoryLabel: "Admin Dashboard",
        title: "360° Member Profile",
        desc: "Instant view of active plans, remaining credits, attendance records, and payment audits.",
        src: "/images/dash_2.png",
        isMobile: false,
      },
      {
        id: "dash-3",
        category: "dashboard",
        categoryLabel: "Admin Dashboard",
        title: "Service & Trainer Management",
        desc: "Full administrative control over class types, pricing tiers, and instructor profiles.",
        src: "/images/dash_3.png",
        isMobile: false,
      },
      {
        id: "dash-4",
        category: "dashboard",
        categoryLabel: "Admin Dashboard",
        title: "Group Scheduling & Room Capacity",
        desc: "Schedule weekly classes, assign instructors, and set rigid capacity caps in seconds.",
        src: "/images/dash_4.png",
        isMobile: false,
      },
    ],
  },
  ro: {
    backHref: "/ro",
    backLabel: "Înapoi la Pagina Principală",
    heroTitle: "Florin Gold Gym",
    heroSubtitle:
      "Înlocuirea haosului foilor scrise de mână cu un sistem de operare digital, conectat direct la turnicheți.",
    storyTitle: "O sală de top blocată în anii 1990.",
    storyParagraph1: (years) =>
      `Timp de ${years} ani la rând, Florin a reinvestit fiecare profit pentru a construi cea mai modernă sală din Dorohoi, rivalizând cu marile lanțuri naționale prin clase rare, saune și echipamente de elită.`,
    storyParagraph2:
      "Cu toate acestea, în spatele echipamentelor de top, fiecare abonament era notat manual pe mici cartonașe de hârtie.",
    problemTitle: "Abonamentele pe carton produceau pierderi financiare.",
    problemSubtitle:
      "Fără verificare de identitate. Fără istoric de acces. Fără responsabilitate.",
    cardboardAlt: "Abonament pe cartonaș scris de mână",
    cardboardCaption:
      "Cartonașul original scris de mână: ușor de împrumutat prietenilor, complet neînregistrat.",
    painPoints: [
      {
        title: "Împrumutarea Abonamentelor",
        desc: "Intrările aveau loc fără evidență, deoarece oricine putea intra cu un cartonaș împrumutat.",
      },
      {
        title: "Blocaje la Recepție",
        desc: "Orele de vârf creau cozi instantanee în timp ce personalul căuta prin teancul de hârtii.",
      },
      {
        title: "Zero Vizibilitate de la Distanță",
        desc: "Florin nu avea cum să urmărească prezența, să gestioneze clasele sau să vândă abonamente online.",
      },
    ],
    solutionTitle: "Aplicație mobilă dedicată & panou de administrare în timp real.",
    solutionSubtitle:
      "Am combinat o aplicație mobilă Flutter pentru membri cu un portal de administrare Next.js conectat direct la turnicheții fizici ai sălii.",
    appTabShortLabel: "Aplicație Mobilă",
    appTabCountLabel: "(5 Ecrane)",
    dashboardTabShortLabel: "Panou Administrare",
    dashboardTabCountLabel: "(4 Ecrane)",
    prevSlideLabel: "Slide-ul anterior",
    nextSlideLabel: "Slide-ul următor",
    goToSlideLabel: (index) => `Mergi la slide-ul ${index}`,
    testimonialTitle: "Testimonial Client",
    testimonialSubtitle: "Află direct de la Florin cum a decurs colaborarea noastră.",
    playVideoLabel: "Redă interviul",
    videoFallback: "Browserul tău nu suportă redarea video.",
    quote:
      "Am învățat multe de la tine pentru că ai avut multă răbdare pe tot parcursul colaborării. Chiar și atunci când ai văzut că nu știam ceva, mi-ai arătat pas cu pas cum trebuie făcut.",
    authorName: "Florin",
    authorRole: "Fondator & Proprietar, Florin Gold Gym",
    slides: [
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
        desc: "Membrii achiziționează pachete de credite și rezervă ședințe individuale cu antrenorii direct din aplicație.",
        src: "/images/app_5.jpeg",
        isMobile: true,
      },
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
    ],
  },
};

export default function FlorinCaseStudyView({ lang = "en" }: { lang?: Lang }) {
  const copy = CASE_STUDY_CONTENT[lang];
  const yearsOperating = new Date().getFullYear() - 2013;

  const [activeTab, setActiveTab] = useState<MediaCategory>("app");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  const filteredSlides = copy.slides.filter((slide) => slide.category === activeTab);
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

  const videoSrc = lang === "ro" ? "/interviu_romana.mp4" : "/interviu_engleza.mp4";
  const videoPoster =
    lang === "ro"
      ? "/images/florin-video-poster-ro.jpg"
      : "/images/florin-video-poster-en.jpg";

  const renderCarouselStage = (stageHeightClass: string) => (
    <div className={`${stageHeightClass} flex items-center justify-center`}>
      {currentSlide.isMobile ? (
        <div className="relative aspect-[9/19] h-full max-h-[490px] bg-[#141413] rounded-md p-2 border border-[#141413]">
          <div className="relative w-full h-full rounded-[4px] overflow-hidden bg-[#141413]">
            {!isImageLoaded && (
              <div
                data-testid="carousel-loading-spinner"
                className="absolute inset-0 z-10 flex items-center justify-center bg-[#141413]/80"
              >
                <div className="p-3 rounded-md bg-[#141413] border border-white/15">
                  <CircularProgress size={36} color="#FAF9F6" />
                </div>
              </div>
            )}
            <Image
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.title}
              fill
              className={`object-cover transition-opacity duration-300 ${
                isImageLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 640px) 240px, (max-width: 768px) 300px, 340px"
              onLoad={() => handleImageLoad(currentSlide.src)}
              onError={() => handleImageLoad(currentSlide.src)}
            />
          </div>
        </div>
      ) : (
        <div className="relative w-full max-w-3xl aspect-video max-h-full bg-[#141413] rounded-md p-1.5 border border-[#141413]">
          <div className="relative w-full h-full rounded-[4px] overflow-hidden bg-[#141413]">
            {!isImageLoaded && (
              <div
                data-testid="carousel-loading-spinner"
                className="absolute inset-0 z-10 flex items-center justify-center bg-[#141413]/80"
              >
                <div className="p-3.5 rounded-md bg-[#141413] border border-white/15">
                  <CircularProgress size={42} color="#FAF9F6" />
                </div>
              </div>
            )}
            <Image
              key={currentSlide.src}
              src={currentSlide.src}
              alt={currentSlide.title}
              fill
              className={`object-contain transition-opacity duration-300 ${
                isImageLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 768px) 100vw, 85vw"
              onLoad={() => handleImageLoad(currentSlide.src)}
              onError={() => handleImageLoad(currentSlide.src)}
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413] font-sans">
      <Navbar />

      <main>
        {/* 1. HERO */}
        <section className="bg-[#FAF9F6] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="mb-10 sm:mb-12">
              <Link
                href={copy.backHref}
                className="inline-flex items-center gap-2 text-[#52504C] hover:text-[#141413] transition-colors text-sm font-medium group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>{copy.backLabel}</span>
              </Link>
            </div>

            <div className="max-w-3xl mx-auto text-center space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: MECHANICAL_EASE }}
                className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-md bg-[#141413] border border-[#141413] p-3 mx-auto"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/images/gym_logo.png"
                    alt="Florin Gold Gym Logo"
                    fill
                    sizes="96px"
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>

              <SplitHeadline
                as="h1"
                immediate
                text={copy.heroTitle}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#141413]"
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: MECHANICAL_EASE }}
                className="text-lg sm:text-xl text-[#2E2D2A] leading-relaxed max-w-2xl mx-auto"
              >
                {copy.heroSubtitle}
              </motion.p>
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM (Unboxed editorial on #F4F2ED) */}
        <section className="bg-[#F4F2ED] border-t border-[#E6E3DC] py-16 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <SplitHeadline
                text={copy.storyTitle}
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#141413]"
              />
              <Reveal delay={0.06} className="space-y-4 text-base sm:text-lg text-[#2E2D2A] leading-relaxed">
                <p>{copy.storyParagraph1(yearsOperating)}</p>
                <p>{copy.storyParagraph2}</p>
              </Reveal>
            </div>

            <div className="border-t border-[#E6E3DC] pt-14 sm:pt-16 space-y-10 sm:space-y-12">
              <div className="max-w-2xl mx-auto text-center space-y-3">
                <SplitHeadline
                  text={copy.problemTitle}
                  className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#141413]"
                />
                <Reveal delay={0.05}>
                  <p className="text-base sm:text-lg text-[#2E2D2A] leading-relaxed">
                    {copy.problemSubtitle}
                  </p>
                </Reveal>
              </div>

              <Reveal>
                <figure className="w-full max-w-3xl mx-auto space-y-3">
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-md overflow-hidden bg-[#141413]">
                    <Image
                      src="/images/abonament_cartonas.jpeg"
                      alt={copy.cardboardAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 80vw"
                    />
                  </div>
                  <figcaption className="text-center">
                    <p className="text-sm sm:text-base text-[#52504C]">
                      {copy.cardboardCaption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>

              <StaggerContainer className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 divide-[#E6E3DC] lg:gap-10">
                {copy.painPoints.map((point) => (
                  <StaggerItem
                    key={point.title}
                    className="py-5 first:pt-0 last:pb-0 lg:py-0 space-y-2"
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-[#141413]">
                      {point.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#2E2D2A] leading-relaxed">
                      {point.desc}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* 3. THE SOLUTION & INTERACTIVE CAROUSEL (Unboxed on #FAF9F6) */}
        <section className="bg-[#FAF9F6] border-t border-[#E6E3DC] py-16 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <SplitHeadline
                text={copy.solutionTitle}
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#141413]"
              />
              <Reveal delay={0.05}>
                <p className="text-base sm:text-lg text-[#2E2D2A] leading-relaxed">
                  {copy.solutionSubtitle}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="max-w-4xl mx-auto space-y-7 sm:space-y-8">
              {/* Category Switcher — 1 row on 390px mobile */}
              <div className="flex justify-center">
                <div className="inline-flex flex-nowrap items-center bg-[#F4F2ED] p-1 rounded-md border border-[#E6E3DC] gap-1 max-w-full">
                  <button
                    type="button"
                    onClick={() => handleTabChange("app")}
                    className={`relative px-3 sm:px-5 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer text-center ${
                      activeTab === "app"
                        ? "text-[#FAF9F6]"
                        : "text-[#52504C] hover:text-[#141413]"
                    }`}
                  >
                    {activeTab === "app" && (
                      <motion.span
                        layoutId="case-study-tab-bg"
                        transition={{ duration: 0.26, ease: MECHANICAL_EASE }}
                        className="absolute inset-0 rounded-md bg-[#141413]"
                      />
                    )}
                    <span className="relative z-10">
                      {copy.appTabShortLabel}
                      <span className="hidden sm:inline"> {copy.appTabCountLabel}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange("dashboard")}
                    className={`relative px-3 sm:px-5 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer text-center ${
                      activeTab === "dashboard"
                        ? "text-[#FAF9F6]"
                        : "text-[#52504C] hover:text-[#141413]"
                    }`}
                  >
                    {activeTab === "dashboard" && (
                      <motion.span
                        layoutId="case-study-tab-bg"
                        transition={{ duration: 0.26, ease: MECHANICAL_EASE }}
                        className="absolute inset-0 rounded-md bg-[#141413]"
                      />
                    )}
                    <span className="relative z-10">
                      {copy.dashboardTabShortLabel}
                      <span className="hidden sm:inline"> {copy.dashboardTabCountLabel}</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Zero-Layout-Shift Stage */}
              {renderCarouselStage("h-[440px] sm:h-[480px] lg:h-[500px]")}

              {/* Caption & Controls */}
              <div className="max-w-2xl mx-auto text-center space-y-5">
                <div className="min-h-[84px] sm:min-h-[88px] space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#141413]">
                    {currentSlide.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#2E2D2A] leading-relaxed">
                    {currentSlide.desc}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    className="w-10 h-10 rounded-md border border-[#141413] bg-[#FAF9F6] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label={copy.prevSlideLabel}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2 py-1">
                    {filteredSlides.map((slide, idx) => (
                      <button
                        type="button"
                        key={slide.id}
                        onClick={() => setCurrentSlideIndex(idx)}
                        className={`h-1.5 rounded-[2px] transition-all cursor-pointer ${
                          idx === currentSlideIndex
                            ? "w-6 bg-[#141413]"
                            : "w-2 bg-[#D0CCC3] hover:bg-[#85827B]"
                        }`}
                        aria-label={copy.goToSlideLabel(idx + 1)}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="w-10 h-10 rounded-md border border-[#141413] bg-[#FAF9F6] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label={copy.nextSlideLabel}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. CLIENT TESTIMONIAL */}
        <section className="bg-[#F4F2ED] border-t border-[#E6E3DC] py-16 sm:py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
            <div className="max-w-2xl mx-auto text-center space-y-3">
              <SplitHeadline
                text={copy.testimonialTitle}
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#141413]"
              />
              <Reveal delay={0.05}>
                <p className="text-base sm:text-lg text-[#2E2D2A] leading-relaxed">
                  {copy.testimonialSubtitle}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="max-w-4xl mx-auto space-y-8">
              <div className="relative w-full aspect-video bg-[#141413] rounded-md overflow-hidden border border-[#E6E3DC] group">
                <video
                  ref={videoRef}
                  controls={isVideoPlaying}
                  playsInline
                  preload="metadata"
                  poster={videoPoster}
                  className="w-full h-full object-contain bg-[#141413]"
                >
                  <source src={videoSrc} type="video/mp4" />
                  {copy.videoFallback}
                </video>
                {!isVideoPlaying && (
                  <button
                    type="button"
                    onClick={handlePlayVideo}
                    aria-label={copy.playVideoLabel}
                    className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors cursor-pointer"
                  >
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FAF9F6] group-hover:bg-white text-[#141413] border border-[#E6E3DC] font-medium text-sm transition-all duration-200 group-hover:scale-[1.03]">
                      <Play className="w-4 h-4 fill-current" />
                      <span>{copy.playVideoLabel}</span>
                    </span>
                  </button>
                )}
              </div>

              <div className="max-w-2xl mx-auto text-center space-y-4">
                <blockquote className="text-lg sm:text-xl text-[#141413] leading-relaxed">
                  &ldquo;{copy.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-[#141413]">
                    {copy.authorName}
                  </p>
                  <p className="text-sm text-[#52504C]">{copy.authorRole}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
