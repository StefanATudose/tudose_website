import React from "react";
import Image from "next/image";
import { ArrowRight } from "@/app/components/ui/Icons";

interface KaizenSectionProps {
  lang?: "en" | "ro";
}

export function KaizenSection({ lang = "en" }: KaizenSectionProps) {
  const isRo = lang === "ro";

  return (
    <section id="kaizen" className="py-24 bg-linear-to-r from-[#0a1628] via-[#1e3a5f] to-[#6b21a8] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Content Side */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {isRo
                ? "De ce ai nevoie de un consultant cu experiență reală în afaceri."
                : "Why you need a consultant with real business experience."}
            </h2>

            {isRo ? (
              <div className="space-y-6 text-white/90 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  Propriul meu startup m-a învățat o <strong>lecție pe care mi-aș fi dorit să o învăț mai devreme</strong>.
                </p>
                <p>
                  Am construit un produs impecabil din punct de vedere tehnic <strong>înainte de a valida dacă oamenii chiar au nevoie de el</strong>.
                </p>
                <p>
                  Marketingul nostru a ajuns la zeci de mii de oameni.
                </p>
                <p>
                  <strong>Aproape nimeni nu a descărcat aplicația.</strong>
                </p>
                <p>
                  Atunci am înțeles că un <strong>software excepțional nu poate salva o idee nepotrivită</strong>.
                </p>
                <p>
                  De atunci, abordez fiecare proiect dintr-o perspectivă diferită.
                </p>
                <p>
                  Testez ipotezele, pun la îndoială funcționalitățile inutile și mă concentrez pe ceea ce aduce <strong>valoare reală afacerii</strong> înainte de a scrie cod.
                </p>
                <p>
                  Pentru că fiecare funcționalitate nenecesară <strong>costă timp, bani și energie</strong>.
                </p>
                <p>
                  Nu construiesc doar ceea ce mi se cere.
                </p>
                <p>
                  Te ajut să construiești <strong>ceea ce are cu adevărat nevoie afacerea ta</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-6 text-white/90 font-medium leading-relaxed text-lg md:text-xl">
                <p>
                  Building my own startup taught me a <strong>lesson I wish I&apos;d learned sooner</strong>.
                </p>
                <p>
                  We built a polished product <strong>before proving anyone actually wanted it</strong>.
                </p>
                <p>
                  Our marketing reached tens of thousands of people.
                </p>
                <p>
                  <strong>Almost nobody downloaded the app.</strong>
                </p>
                <p>
                  That&apos;s when I realized <strong>great software can&apos;t fix the wrong idea</strong>.
                </p>
                <p>
                  Since then, I&apos;ve approached every project differently.
                </p>
                <p>
                  I challenge assumptions, question features, and focus on what creates <strong>real business value</strong> before writing more code.
                </p>
                <p>
                  Because every unnecessary feature <strong>costs time, money, and momentum</strong>.
                </p>
                <p>
                  I don&apos;t just build what you ask for.
                </p>
                <p>
                  I help you build <strong>what your business actually needs</strong>.
                </p>
              </div>
            )}

            <div className="pt-6">
              <a
                href="https://kaizen.stefantudose.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl text-center"
              >
                <span>{isRo ? "Vizitează-mi startup-ul" : "Visit my startup"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Browser Mockup Side */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
            <div className="w-full aspect-video bg-gray-950 rounded-2xl p-2 shadow-2xl border border-white/10 relative flex flex-col">
              {/* Browser header with window controls */}
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-[#0f1115] rounded-t-xl shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                <div className="flex-grow flex justify-center text-[10px] text-white/30 font-mono select-none">
                  kaizen.stefantudose.com
                </div>
              </div>
              {/* Screen viewport */}
              <div className="w-full flex-grow rounded-b-xl overflow-hidden relative">
                <Image
                  src="/images/kaizen-1.png"
                  alt="Kaizen desktop landing page hero"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            {/* Description underneath */}
            <p className="text-white text-xs text-center mt-6 max-w-sm leading-relaxed">
              {isRo
                ? "Pagina principală a proiectului Kaizen, construit pe baza principiilor de startup, unit economics și distribuție reală."
                : "The homepage of Kaizen, a project built with startup principles, unit economics, and real-world distribution in mind."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
