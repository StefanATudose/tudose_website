import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@/app/components/ui/Icons";

interface GymSectionProps {
  lang?: "en" | "ro";
}

export function GymSection({ lang = "en" }: GymSectionProps) {
  const isRo = lang === "ro";

  return (
    <section id="gym" className="py-24 bg-[#121318] text-white relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#db5f32]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Mockup Side (Left on desktop) */}
          <div className="lg:col-span-5 lg:order-1 order-2 flex flex-col items-center justify-center">
            <div className="relative w-64 md:w-72 aspect-[9/19] bg-gray-950 rounded-[2.5rem] p-3 shadow-2xl border-4 border-white/10">
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                <Image
                  src="/images/gym-0.jpeg"
                  alt="Florin Gold Gym mobile application screenshot"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              {/* Device camera cutout */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20"></div>
            </div>
            {/* Description underneath */}
            <p className="text-white text-xs text-center mt-6 max-w-xs leading-relaxed">
              {isRo
                ? "Aplicația mobilă personalizată folosită de membrii sălii pentru achiziționarea abonamentelor, programarea claselor și deschiderea turnichetilor."
                : "The custom-built mobile app used by gym members to purchase subscriptions, book classes, and trigger entry turnstiles."}
            </p>
          </div>

          {/* Copy Side (Right on desktop) */}
          <div className="lg:col-span-7 lg:order-2 order-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {isRo
                ? "De ce poți avea încredere în mine: Software-ul meu nu își permite să eșueze."
                : "Why you can trust me: My software can't afford to fail."}
            </h2>

            {isRo ? (
              <div className="space-y-6 text-white/90 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  Oricine poate crea un prototip folosind AI.
                </p>
                <p>
                  Eu construiesc <strong>software fiabil</strong> pe care afacerile se bazează în fiecare zi.
                </p>
                <p>
                  Pentru <strong>Florin Gold Gym</strong>, am dezvoltat întreaga platformă digitală: portalul de administrare, aplicațiile mobile, plățile, rezervările și controlul accesului.
                </p>
                <p>
                  Peste <strong>500 de membri</strong> se bazează pe acest sistem lunar.
                </p>
                <p>
                  Dacă sistemul pică, <strong>plățile se opresc, operațiunile se blochează</strong> și membrii nu pot intra în sală.
                </p>
                <p>
                  De aceea, l-am proiectat pentru <strong>stabilitate absolută încă din prima zi</strong>.
                </p>
                <p>
                  Acesta este <strong>standardul pe care îl aduc în fiecare proiect</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-6 text-white/90 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  Anyone can make a prototype with AI.
                </p>
                <p>
                  I build <strong>reliable software</strong> that businesses depend on every day.
                </p>
                <p>
                  For <strong>Florin Gold Gym</strong>, I built the entire digital platform: the admin portal, mobile apps, payments, bookings, and access control.
                </p>
                <p>
                  <strong>500+ members</strong> rely on it every month.
                </p>
                <p>
                  If it goes down, <strong>payments stop, operations stall</strong>, and members can&apos;t get inside.
                </p>
                <p>
                  So I built it for <strong>reliability from day one</strong>.
                </p>
                <p>
                  That&apos;s the <strong>standard I bring to every project</strong>.
                </p>
              </div>
            )}

            <div className="pt-6">
              <Link
                href={isRo ? "/ro/florin-gold-gym" : "/florin-gold-gym"}
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl text-center"
              >
                <span>{isRo ? "Citește studiul de caz" : "Read the case study"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
