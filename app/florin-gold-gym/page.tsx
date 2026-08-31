"use client";

import React, { useState } from "react";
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
    desc: "Members purchase credit packs and reserve 1-on-1 coaching sessions seamlessly.",
    src: "/images/app_5.jpeg",
    isMobile: true,
  },

  // Admin Dashboard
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
];

export default function FlorinGoldGymCaseStudy() {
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
            href="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Main Page</span>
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
            Replacing handwritten paper chaos with a touchless, turnstile-connected operating system.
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
            A premier facility trapped in the 1990s.
          </h2>
          <div className="space-y-4 text-white/80 text-base sm:text-lg md:text-xl font-normal leading-relaxed">
            <p>
              For {new Date().getFullYear() - 2013} solid years, Florin reinvested every profit into building Dorohoi&apos;s most advanced gym—rivaling national chains with rare classes, saunas, and elite gear.
            </p>
            <p>
              Yet behind all that high-end equipment, every single membership was recorded by hand onto small cardboard cards.
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. AGITATE (Big Cardboard Visual & Real-World Friction)      */}
        {/* ============================================================ */}
        <section className="space-y-8 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Cardboard passes were draining revenue.
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light">
              No ID checks. No access records. No accountability.
            </p>
          </div>

          {/* Large High-Impact Image Showcase */}
          <div className="relative w-full max-w-3xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-black/60 group">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full">
              <Image
                src="/images/abonament_cartonas.jpeg"
                alt="Handwritten cardboard membership pass"
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
            <div className="p-4 sm:p-6 bg-gradient-to-t from-black via-black/80 to-transparent text-center">
              <p className="text-white/90 text-sm sm:text-base md:text-lg font-medium">
                The original handwritten pass: easily shared with friends, completely untracked.
              </p>
            </div>
          </div>

          {/* Punchy 3-Column Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto text-center pt-2 sm:pt-4">
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">01</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Rampant Pass Sharing</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Workouts happened off the books because anyone could walk in with a borrowed card.
              </p>
            </div>
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">02</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Front Desk Gridlock</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Peak hours created instant reception lines while staff flipped through paper records.
              </p>
            </div>
            <div className="space-y-2 p-4 sm:p-0 rounded-2xl bg-white/[0.02] md:bg-transparent border border-white/5 md:border-0">
              <div className="text-[#DB5F32] text-xl sm:text-2xl font-bold">03</div>
              <h3 className="text-base sm:text-lg font-bold text-white">Zero Remote Visibility</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Florin had no way to track attendance, manage classes, or sell memberships online.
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
              A fully customized mobile app &amp; real-time dashboard.
            </h2>
            <p className="text-white/80 text-base sm:text-lg md:text-xl font-light leading-relaxed">
              We paired a Flutter mobile app for members with a Next.js admin portal linked straight to the gym&apos;s physical turnstiles.
            </p>
          </div>

          {/* Interactive Showcase Container */}
          <div className="bg-[#14171E] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 shadow-2xl space-y-6 sm:space-y-8">
            {/* Minimal Category Switcher (Fully responsive on phone & tablet) */}
            <div className="flex justify-center">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto bg-black/50 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-white/10 gap-1 sm:gap-0">
                <button
                  onClick={() => handleTabChange("app")}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                    activeTab === "app"
                      ? "bg-[#DB5F32] text-white shadow-lg"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Mobile App (5 Screens)
                </button>
                <button
                  onClick={() => handleTabChange("dashboard")}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                    activeTab === "dashboard"
                      ? "bg-[#DB5F32] text-white shadow-lg"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Admin Dashboard (4 Screens)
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
                      className={`object-cover transition-opacity duration-300 ${
                        isImageLoaded ? "opacity-100" : "opacity-0"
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
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto max-w-[180px] sm:max-w-none py-1">
                  {filteredSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlideIndex(idx)}
                      className={`h-2 sm:h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === currentSlideIndex
                          ? "bg-[#DB5F32] w-6 sm:w-8"
                          : "bg-white/20 w-2 sm:w-2.5 hover:bg-white/40"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    ></button>
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#DB5F32] hover:bg-[#c25026] flex items-center justify-center text-white transition-all shadow-lg hover:scale-105 cursor-pointer shrink-0"
                  aria-label="Next slide"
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
              Client Testimonial
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light">
              Hear directly from Florin about our collaboration.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#14171E] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 shadow-2xl space-y-6 sm:space-y-8">
            {/* Cinematic Video Player */}
            <div className="w-full aspect-video bg-black rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <video
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              >
                <source src="/interviu_engleza.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>

            {/* Testimonial Quote */}
            <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 px-2">
              <p className="text-white/95 text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed">
                &ldquo;I learned a lot from you because you were very patient throughout our collaboration. Even when you saw that I didn’t know something, you showed me step by step how it should be done.&rdquo;
              </p>
              <div>
                <p className="text-sm sm:text-base font-bold text-white">Florin</p>
                <p className="text-xs sm:text-sm text-[#DB5F32] font-medium">Founder &amp; Owner, Florin Gold Gym</p>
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
              Ready to automate your operations?
            </h2>
            <p className="text-white/70 text-base sm:text-lg font-light">
              Let&apos;s build software that eliminates manual headaches and scales your business.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full sm:w-auto max-w-sm sm:max-w-none mx-auto">
            <a
              href="mailto:contact@stefantudose.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#DB5F32] text-white rounded-full font-semibold hover:bg-[#c25026] transition-all shadow-lg hover:shadow-xl text-center"
            >
              <span>Get in Touch</span>
              <Mail className="w-4 h-4" />
            </a>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/15 hover:border-white/35 text-white rounded-full font-semibold hover:bg-white/10 transition-all text-center"
            >
              <span>Return Home</span>
              <Home className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
