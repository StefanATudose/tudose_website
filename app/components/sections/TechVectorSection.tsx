"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "@/app/components/ui/Icons";

interface CarouselSlide {
  src: string;
  description: string;
}

interface TechVectorSectionProps {
  lang?: "en" | "ro";
}

export function TechVectorSection({ lang = "en" }: TechVectorSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const isRo = lang === "ro";

  const slidesEn: CarouselSlide[] = [
    {
      src: "/images/techvector-1.png",
      description: "The homepage of TechVector, my custom AI research assistant which answers questions based on all Techcrunch articles posted since 2026.",
    },
    {
      src: "/images/techvector-2.png",
      description: "Search directly for the article you need, in plain English. Techvector will find it for you in seconds.",
    },
    {
      src: "/images/techvector-3.png",
      description: "Read through summaries of the latest Techcrunch articles and ask questions for more details.",
    },
    {
      src: "/images/techvector-4.png",
      description: "Ask general questions over the whole dataset, and get a direct answer with links to the articles it used to generate it.",
    }
  ];

  const slidesRo: CarouselSlide[] = [
    {
      src: "/images/techvector-1.png",
      description: "Pagina principală TechVector, asistentul meu AI care răspunde la întrebări pe baza tuturor articolelor TechCrunch publicate din 2026 până în prezent.",
    },
    {
      src: "/images/techvector-2.png",
      description: "Caută direct articolul de care ai nevoie, în limbaj natural. TechVector îl va găsi pentru tine în câteva secunde.",
    },
    {
      src: "/images/techvector-3.png",
      description: "Citește rezumate ale celor mai recente articole TechCrunch și adresează întrebări pentru detalii suplimentare.",
    },
    {
      src: "/images/techvector-4.png",
      description: "Adresează întrebări generale asupra întregului set de date și primește un răspuns direct cu link-uri către articolele sursă.",
    }
  ];

  const slides = isRo ? slidesRo : slidesEn;

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="techvector" className="py-24 bg-white border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Copy Side */}
          <div className="lg:col-span-6 space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-black tracking-tight leading-tight mb-8">
              {isRo ? "Cum te pot ajuta: Integrează AI în afacerea ta." : "How I can help: Bring AI into your business."}
            </h2>

            {isRo ? (
              <div className="space-y-6 text-gray-900 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  Inteligența Artificială nu este despre înlocuirea oamenilor.
                </p>
                <p>
                  Este despre <strong>eliminarea muncii repetitive</strong>.
                </p>
                <p>
                  Construiesc sisteme AI care <strong>automatizează fluxurile de lucru</strong>, conectează instrumentele existente și oferă echipei tale <strong>răspunsuri în câteva secunde</strong>.
                </p>
                <p>
                  Gândește-te la gestionarea automată a <strong>facturilor, tichetelor de suport și actualizărilor din CRM</strong>.
                </p>
                <p>
                  Sau la căutarea prin <strong>mii de pagini de documente interne</strong> printr-o simplă întrebare.
                </p>
                <p>
                  <strong>Privat. Securizat. Construit special pentru afacerea ta.</strong>
                </p>
                <p>
                  <strong>TechVector</strong> este un exemplu live a ceea ce este posibil.
                </p>
              </div>
            ) : (
              <div className="space-y-6 text-gray-900 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  AI isn&apos;t about replacing people.
                </p>
                <p>
                  It&apos;s about <strong>removing repetitive work</strong>.
                </p>
                <p>
                  I build AI systems that <strong>automate workflows</strong>, connect your existing tools, and give your team <strong>answers in seconds</strong>.
                </p>
                <p>
                  Think handling <strong>invoices, support tickets, CRM updates automatically</strong>.
                </p>
                <p>
                  Or even searching <strong>thousands of pages of internal documents</strong> with a simple question.
                </p>
                <p>
                  <strong>Private. Secure. Built around your business.</strong>
                </p>
                <p>
                  <strong>TechVector</strong> is a live example of what&apos;s possible.
                </p>
              </div>
            )}

            <div className="pt-6">
              <a
                href="https://techvector.stefantudose.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl text-center"
              >
                <span>{isRo ? "Testează asistentul live" : "Try the live assistant"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Carousel Side */}
          <div className="lg:col-span-6">
            <div className="bg-gray-50 rounded-3xl p-6 md:p-8 shadow-xl border border-gray-200 flex flex-col items-center">

              {/* Carousel Viewport */}
              <div className="w-full aspect-video bg-gray-900 rounded-xl overflow-hidden relative border border-gray-300 shadow-inner mb-6">
                <Image
                  src={slides[activeSlide].src}
                  alt={`TechVector feature ${activeSlide + 1}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Description */}
              <div className="h-20 flex items-center justify-center text-center w-full px-2 mb-4">
                <p className="text-gray-800 font-medium text-sm md:text-base leading-relaxed">
                  {slides[activeSlide].description}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6 mt-2">
                <button
                  onClick={handlePrevSlide}
                  className="w-12 h-12 rounded-full border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-800 transition-all shadow-sm"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2.5 rounded-full transition-all ${idx === activeSlide ? 'bg-black w-8' : 'bg-gray-300 w-2.5 hover:bg-gray-400'}`}
                      aria-label={`Go to image ${idx + 1}`}
                    ></button>
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  className="w-12 h-12 rounded-full border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-800 transition-all shadow-sm"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
