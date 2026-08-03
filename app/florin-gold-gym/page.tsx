"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar, Footer } from "@/app/components/sections";

interface Screenshot {
  title: string;
  desc: string;
  icon: string;
  src: string;
  isMobile: boolean;
}

export default function FlorinGoldGymCaseStudy() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Screenshots data for the carousel
  const screenshots: Screenshot[] = [
    {
      title: "Mobile App: Check-in QR & Capacity",
      desc: "Members scan their dynamic QR code at the reception turnstile. Includes estimated occupancy and duration prompt.",
      icon: "fa-qrcode",
      src: "/images/gym-0.jpeg",
      isMobile: true
    },
    {
      title: "Mobile App: Class Scheduling & Bookings",
      desc: "Interactive schedule navigation for Aerobic and Kickboxing classes with real-time capacity and credit verification.",
      icon: "fa-calendar-alt",
      src: "/images/gym-1.png",
      isMobile: true
    },
    {
      title: "Admin Dashboard: Operations Center",
      desc: "Web management interface for receptionist scans, member rosters, subscription plans, and Netopia cashflow audit logs.",
      icon: "fa-chart-line",
      src: "/images/gym-2.png",
      isMobile: false
    }
  ];

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#121318] text-white font-sans selection:bg-[#DB5F32]/30 selection:text-white relative">
      {/* Navbar */}
      <Navbar />

      {/* Background patterns */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#DB5F32]/10 to-transparent pointer-events-none z-0"></div>

      {/* Spacer for navbar */}
      <div className="h-24"></div>

      {/* Case Study Content */}
      <main className="container mx-auto px-6 py-12 max-w-5xl relative z-10">
        
        {/* Back navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium group"
          >
            <i className="fas fa-arrow-left text-xs group-hover:-translate-x-1 transition-transform"></i>
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Title / Hero */}
        <section className="mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-block px-4 py-1.5 bg-[#DB5F32]/10 border border-[#DB5F32]/25 rounded-full text-[#DB5F32] text-xs font-semibold uppercase tracking-wider">
              Operational Backbone System
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span>Page in Progress</span>
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Florin Gold Gym: Building a System an Entire Business Bets Its Life On.
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl font-light leading-relaxed">
            A custom digital infrastructure managing check-ins, automated access control, subscription purchases, and scheduling for a high-traffic fitness center.
          </p>
        </section>

        {/* Challenge & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 border-t border-white/5 pt-12">
          {/* Left Column (Copy) */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              The Stakes: Real-World Dependency
            </h2>
            <div className="space-y-6 text-white/90 font-medium leading-relaxed text-lg md:text-xl">
              <p>
                Florin Gold Gym handles <strong>500+ active members</strong> checking in daily for personal workouts, aerobics, and kickboxing.
              </p>
              <p>
                Before this system, operations were drowning in manual validation, paper cards, and cash-based bookings.
              </p>
              <p>
                I built a custom <strong>Next.js admin portal</strong> and native-feeling <strong>iOS and Android mobile apps</strong> linked to automated entry turnstiles.
              </p>
              <p>
                Because access gates are connected directly to database state, this software is the <strong>physical front door</strong> of the business.
              </p>
              <p>
                If the server goes down, <strong>entry halts, checking in stops, and the gym stalls</strong>.
              </p>
              <p>
                That is why I designed the entire infrastructure for <strong>100% uptime</strong> from day one.
              </p>
            </div>
          </div>

          {/* Right Column (Highlights Box) */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white/60 mb-6">Project Highlights</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#DB5F32]/10 flex items-center justify-center text-[#DB5F32] shrink-0">
                    <i className="fas fa-users text-sm"></i>
                  </div>
                  <div>
                    <p className="text-base font-bold">500+ Active Members</p>
                    <p className="text-sm text-white/50">Daily check-ins & bookings</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#DB5F32]/10 flex items-center justify-center text-[#DB5F32] shrink-0">
                    <i className="fas fa-shield-alt text-sm"></i>
                  </div>
                  <div>
                    <p className="text-base font-bold">Zero-Downtime Design</p>
                    <p className="text-sm text-white/50">Fully idempotent API checkout</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#DB5F32]/10 flex items-center justify-center text-[#DB5F32] shrink-0">
                    <i className="fas fa-door-open text-sm"></i>
                  </div>
                  <div>
                    <p className="text-base font-bold">100% Automated Access</p>
                    <p className="text-sm text-white/50">Turnstile trigger via dynamic QR</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#DB5F32]/10 flex items-center justify-center text-[#DB5F32] shrink-0">
                    <i className="fas fa-credit-card text-sm"></i>
                  </div>
                  <div>
                    <p className="text-base font-bold">Netopia Integration</p>
                    <p className="text-sm text-white/50">Secure subscription processing</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Interactive Screenshots Carousel */}
        <section className="mb-24 border-t border-white/5 pt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
              Software Screenshots & Interface
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
              Explore the interface designs built to handle mobile memberships and administrative flows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-xl">
            {/* Carousel navigation & details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DB5F32]/10 border border-[#DB5F32]/30 flex items-center justify-center text-[#DB5F32]">
                  <i className={`fas ${screenshots[activeSlide].icon} text-lg`}></i>
                </div>
                <span className="text-xs font-bold text-white/50 uppercase tracking-widest">
                  Screen {activeSlide + 1} of {screenshots.length}
                </span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                {screenshots[activeSlide].title}
              </h3>
              
              <p className="text-base text-white/70 leading-relaxed font-light">
                {screenshots[activeSlide].desc}
              </p>

              {/* Controls */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={handlePrevSlide}
                  className="w-12 h-12 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 flex items-center justify-center text-white transition-all"
                  aria-label="Previous slide"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button
                  onClick={handleNextSlide}
                  className="w-12 h-12 rounded-full bg-[#DB5F32] hover:bg-[#c25026] flex items-center justify-center text-white transition-all shadow-lg"
                  aria-label="Next slide"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
                <div className="flex gap-1.5 ml-4">
                  {screenshots.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${idx === activeSlide ? 'bg-[#DB5F32] w-6' : 'bg-white/20'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    ></button>
                  ))}
                </div>
              </div>
            </div>

            {/* Device Mockup Display */}
            <div className="lg:col-span-7 flex justify-center items-center w-full min-h-[480px]">
              {screenshots[activeSlide].isMobile ? (
                /* Mobile Phone Frame */
                <div className="relative w-64 md:w-72 aspect-[9/19] bg-[#0F1115] rounded-[2.5rem] p-3 shadow-2xl border-4 border-white/10 shrink-0">
                  <div className="w-full h-full rounded-[2rem] overflow-hidden relative bg-[#191A1F]">
                    <Image
                      src={screenshots[activeSlide].src}
                      alt={screenshots[activeSlide].title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 30vw"
                      priority
                    />
                  </div>
                  {/* Device camera cutout */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20"></div>
                </div>
              ) : (
                /* Admin Dashboard / Desktop Frame */
                <div className="relative w-full max-w-lg md:max-w-xl aspect-video bg-[#0F1115] rounded-2xl p-2.5 shadow-2xl border-4 border-white/10">
                  <div className="w-full h-full rounded-lg overflow-hidden relative bg-gray-900">
                    <Image
                      src={screenshots[activeSlide].src}
                      alt={screenshots[activeSlide].title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Engineering Highlights */}
        <section className="mb-24 border-t border-white/5 pt-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-12 text-center">
            Behind the Scenes: The Technical Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-[#DB5F32] mb-6">
                <i className="fas fa-sync text-lg"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Real-time Check-ins & Occupancy</h3>
              <div className="space-y-4 text-white/70 leading-relaxed font-light text-base">
                <p>
                  Reception scanning triggers database updates in milliseconds.
                </p>
                <p>
                  Members enter stay durations upon check-in to provide real-time capacity estimates.
                </p>
                <p>
                  This helps members avoid busy peak hours and keeps traffic distributed.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-[#DB5F32] mb-6">
                <i className="fas fa-credit-card text-lg"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Idempotent Webhook Payments</h3>
              <div className="space-y-4 text-white/70 leading-relaxed font-light text-base">
                <p>
                  Netopia checkout endpoints are built to be fully idempotent.
                </p>
                <p>
                  The backend handles duplicate payment notifications gracefully under high volume.
                </p>
                <p>
                  This prevents duplicate credits, transaction conflicts, and database corruption.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-[#DB5F32] mb-6">
                <i className="fas fa-calendar-check text-lg"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">2-Hour Booking Constraints</h3>
              <div className="space-y-4 text-white/70 leading-relaxed font-light text-base">
                <p>
                  A rigid cancellation engine enforces a strict 2-hour minimum window.
                </p>
                <p>
                  Attempting to withdraw from a class too late blocks actions on both client and server levels.
                </p>
                <p>
                  This keeps scheduling stable and ensures trainers are not left with empty slots.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-[#DB5F32] mb-6">
                <i className="fas fa-user-shield text-lg"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Trainer-Specific Permissions</h3>
              <div className="space-y-4 text-white/70 leading-relaxed font-light text-base">
                <p>
                  Trainers manage their own personal training sessions via dedicated roles.
                </p>
                <p>
                  Security rules restrict them from booking client slots or altering billing plans.
                </p>
                <p>
                  This maintains strict operational boundaries and secures administrative settings.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Video Testimonial Section */}
        <section className="mb-24 border-t border-white/5 pt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
              Client Testimonial Video
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
              Hear directly from the founder on how this system transformed their daily business operations.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-6 lg:p-8 flex flex-col items-center backdrop-blur-md shadow-xl">
            {/* Video Container Mockup */}
            <div className="w-full aspect-video bg-[#191A1F] rounded-2xl overflow-hidden relative flex flex-col items-center justify-center border border-white/10 group">
              {/* Video placeholder display */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-6 z-10">
                <h4 className="text-lg font-bold text-white mb-1">Florin Gold Gym Testimonial</h4>
                <p className="text-xs text-white/60 font-light flex items-center gap-1.5">
                  <i className="fas fa-user text-[#DB5F32]"></i>
                  <span>Florin, Owner & Founder of Florin Gold Gym</span>
                </p>
              </div>

              {/* Play symbol mockup */}
              <div className="w-16 h-16 rounded-full bg-[#DB5F32] hover:scale-105 transition-all flex items-center justify-center text-white text-xl cursor-pointer shadow-lg z-20">
                <i className="fas fa-play ml-1"></i>
              </div>

              <div className="absolute top-4 left-4 bg-white/10 border border-white/10 px-3 py-1 rounded-full text-[10px] text-white/80 z-20">
                <i className="fas fa-video mr-1.5 text-orange-400 animate-pulse"></i>
                Video Section Placeholder
              </div>

              <div className="absolute top-4 right-4 text-xs text-white/40 z-20">
                16:9 Player Layout
              </div>
            </div>

            <div className="mt-8 text-center max-w-2xl">
              <p className="text-white/90 italic font-light leading-relaxed text-base">
                &quot;Our entire business runs on Stefan&apos;s platform. Check-ins, class schedules, subscription payments, trainer calendars—if it goes down, we are dead in the water. But it runs flawlessly. He didn&apos;t just build an app; he automated our operations.&quot;
              </p>
              <p className="text-xs text-[#DB5F32] font-semibold uppercase tracking-widest mt-4">
                — Florin, Owner
              </p>
            </div>
          </div>
        </section>

        {/* Footer Call to Action */}
        <section className="text-center py-16 border-t border-white/5">
          <h2 className="text-3xl font-extrabold mb-4 text-white">Ready to automate your operations?</h2>
          <div className="text-lg text-white/70 mb-10 max-w-xl mx-auto space-y-4 font-light leading-relaxed">
            <p>I partner with businesses to build robust, zero-downtime platforms.</p>
            <p>Let&apos;s discuss how we can streamline your workflow.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:contact@stefantudose.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#DB5F32] text-white rounded-full font-semibold hover:bg-[#c25026] transition-all shadow-lg hover:shadow-xl text-center"
            >
              <span>Get in Touch</span>
              <i className="fas fa-envelope text-sm"></i>
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-white/30 text-white rounded-full font-semibold hover:bg-white/5 transition-all text-center"
            >
              <span>Return Home</span>
              <i className="fas fa-home text-sm"></i>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
