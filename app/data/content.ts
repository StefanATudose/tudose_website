export type Lang = "en" | "ro";

export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ServiceCardContent {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface WorkSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface SiteContent {
  nav: {
    brand: string;
    links: NavItem[];
    contact: string;
    contactHref: string;
    switchToEnLabel: string;
    switchToRoLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    headline: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
  };
  rfqDemo: {
    title: string;
    intro: string;
    playLabel: string;
    closeLabel: string;
    videoSrc: string;
    posterSrc: string;
    liveDemoLabel: string;
    videoPendingNote: string;
  };
  testimonial: {
    title: string;
    playLabel: string;
    closeLabel: string;
    videoSrc: string;
    posterSrc: string;
    quote: string;
    authorName: string;
    authorRole: string;
    caseStudyLabel: string;
    caseStudyHref: string;
  };
  services: {
    title: string;
    items: ServiceCardContent[];
  };
  work: {
    title: string;
    tabs: {
      gym: {
        id: "gym";
        label: string;
        subtitle: string;
        headline: string;
        summary: string;
        bullets: string[];
        ctaLabel: string;
        ctaHref: string;
        dashboardLabel: string;
        mobileLabel: string;
        dashboardCaption: string;
        mobileCaption: string;
      };
      techvector: {
        id: "techvector";
        label: string;
        subtitle: string;
        headline: string;
        summary: string;
        bullets: string[];
        ctaLabel: string;
        ctaHref: string;
        prevLabel: string;
        nextLabel: string;
        slides: WorkSlide[];
      };
      kaizen: {
        id: "kaizen";
        label: string;
        subtitle: string;
        headline: string;
        summary: string;
        bullets: string[];
        ctaLabel: string;
        ctaHref: string;
        imageAlt: string;
        imageCaption: string;
      };
    };
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  footer: {
    title: string;
    subcopy: string;
    primaryCta: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    linkedinLabel: string;
    leftCredit: string;
    copyright: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  en: {
    nav: {
      brand: "Ștefan Tudose",
      links: [
        { label: "Demo", href: "/#rfq-demo" },
        { label: "Testimonial", href: "/#proof" },
        { label: "Services", href: "/#services" },
        { label: "Work", href: "/#work" },
      ],
      contact: "Contact",
      contactHref: "/#contact",
      switchToEnLabel: "Switch to English",
      switchToRoLabel: "Schimbă în Română",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
    },
    hero: {
      headline: "Automated quoting for B2B distributors.",
      subcopy:
        "I build production software that turns customer emails and PDFs into verified quotes and ERP orders.",
      primaryCta: "Watch 90s demo",
      secondaryCta: "Book a 15-min call",
      portraitAlt: "Ștefan Tudose",
    },
    rfqDemo: {
      title: "How it works in 90 seconds.",
      intro:
        "A real inquiry processed end to end: extraction, stock check, and ERP export.",
      playLabel: "Play 90s demo",
      closeLabel: "Close video",
      videoSrc: "/rfq_demo_en.mp4",
      posterSrc: "/images/rfq-demo-poster-en.jpg",
      liveDemoLabel: "Open live workbench",
      videoPendingNote:
        "Local walkthrough recording (rfq_demo_en.mp4) is ready to be mounted here.",
    },
    testimonial: {
      title: "Built to stay up in production.",
      playLabel: "Play interview",
      closeLabel: "Close video",
      videoSrc: "/interviu_engleza.mp4",
      posterSrc: "/images/florin-video-poster-en.jpg",
      quote:
        "\"I learned a lot from you because you were very patient throughout our collaboration. Even when you saw that I didn't know something, you showed me step by step how it should be done.\"",
      authorName: "Florin",
      authorRole: "Founder & Owner, Florin Gold Gym",
      caseStudyLabel: "Read case study",
      caseStudyHref: "/florin-gold-gym",
    },
    services: {
      title: "Three problems I solve.",
      items: [
        {
          index: "01",
          title: "RFQ & Order Automation",
          description:
            "Turn customer emails, PDFs, and spreadsheets into verified quotes and ERP orders. Edge cases go to human review.",
          tags: ["LLM Extraction", "SKU Matching", "ERP Sync"],
        },
        {
          index: "02",
          title: "Production Web & Mobile",
          description:
            "Full-stack portals, mobile apps, payment flows, and hardware integrations built for daily operations.",
          tags: ["Next.js & Flutter", "Payments", "Hardware / IoT"],
        },
        {
          index: "03",
          title: "Technical & AI Advisory",
          description:
            "Architecture reviews and private internal search systems so you invest in software that pays back.",
          tags: ["Private RAG", "Architecture", "Zero Lock-In"],
        },
      ],
    },
    work: {
      title: "Systems built and shipped.",
      tabs: {
        gym: {
          id: "gym",
          label: "Florin Gold Gym",
          subtitle: "Production Ops & Hardware",
          headline: "500+ paying members, physical turnstiles, zero paper cards.",
          summary:
            "Replaced handwritten cardboard memberships with a Flutter member app, Next.js admin dashboard, Netopia billing, and live physical turnstile control.",
          bullets: [
            "Sub-second QR turnstile access control",
            "Automated Netopia subscriptions",
            "Live class capacity and trainer credits",
          ],
          ctaLabel: "Read full case study",
          ctaHref: "/florin-gold-gym",
          dashboardLabel: "Dashboard",
          mobileLabel: "Mobile App",
          dashboardCaption: "Next.js admin panel showing real-time turnstile scans and member directory.",
          mobileCaption: "Flutter member app displaying the dynamic QR check-in code.",
        },
        techvector: {
          id: "techvector",
          label: "TechVector",
          subtitle: "Private RAG & AI Search",
          headline: "Search thousands of internal documents in seconds.",
          summary:
            "A live agentic RAG search engine over TechCrunch's 2026+ archive showing how private company docs can answer complex questions with direct source links.",
          bullets: [
            "PostgreSQL + pgvector indexing",
            "LangChain retrieval workflows",
            "Direct citations on every answer",
          ],
          ctaLabel: "Try live assistant",
          ctaHref: "https://techvector.stefantudose.com",
          prevLabel: "Previous slide",
          nextLabel: "Next slide",
          slides: [
            {
              src: "/images/techvector-1.png",
              alt: "TechVector search interface",
              caption: "Natural-language search over indexed TechCrunch articles.",
            },
            {
              src: "/images/techvector-2.png",
              alt: "TechVector cited answer view",
              caption: "Synthesized responses backed by verifiable source links.",
            },
            {
              src: "/images/techvector-3.png",
              alt: "TechVector retrieval workflow",
              caption: "Agentic query routing and semantic document retrieval.",
            },
            {
              src: "/images/techvector-4.png",
              alt: "TechVector archive overview",
              caption: "Vector-indexed archive structured for fast daily queries.",
            },
          ],
        },
        kaizen: {
          id: "kaizen",
          label: "Kaizen",
          subtitle: "Startup & Product Lessons",
          headline: "Why I validate business value before writing code.",
          summary:
            "Built a system-level Android distraction blocker that reached tens of thousands of viewers but failed to convert. It taught me to validate demand before writing code.",
          bullets: [
            "Android Kotlin system-level APIs",
            "Hard lessons in distribution and demand",
            "ROI-first scoping on every client build",
          ],
          ctaLabel: "Visit Kaizen",
          ctaHref: "https://kaizen.stefantudose.com",
          imageAlt: "Kaizen Android distraction blocker interface",
          imageCaption: "Kaizen product preview showing system-level Android focus controls.",
        },
      },
    },
    process: {
      title: "How an engagement works.",
      steps: [
        {
          index: "1",
          title: "Free consultation & fixed quote",
          description:
            "We review your ERP and inbound channels, then agree on one transparent fixed price for the whole project upfront.",
        },
        {
          index: "2",
          title: "Build with regular updates",
          description:
            "You get steady progress demos along the way. Any scope addition is priced upfront so you approve it before we build.",
        },
        {
          index: "3",
          title: "Deployment & handoff",
          description:
            "We connect the system to your ERP, launch it into daily operations, and hand off documentation to your team.",
        },
      ],
    },
    footer: {
      title: "Ready to automate your quoting?",
      subcopy:
        "Book a free 15-minute consultation. We review your ERP setup and give you a fixed price for the full project.",
      primaryCta: "Book a 15-min call",
      email: "contact@stefantudose.com",
      copyLabel: "contact@stefantudose.com",
      copiedLabel: "Copied",
      linkedinLabel: "LinkedIn",
      leftCredit: "Ștefan Tudose / Software Engineering & B2B Automation",
      copyright: "Ștefan Tudose",
    },
  },
  ro: {
    nav: {
      brand: "Ștefan Tudose",
      links: [
        { label: "Demo", href: "/ro#rfq-demo" },
        { label: "Testimonial", href: "/ro#proof" },
        { label: "Servicii", href: "/ro#services" },
        { label: "Proiecte", href: "/ro#work" },
      ],
      contact: "Contact",
      contactHref: "/ro#contact",
      switchToEnLabel: "Switch to English",
      switchToRoLabel: "Schimbă în Română",
      openMenuLabel: "Deschide meniul",
      closeMenuLabel: "Închide meniul",
    },
    hero: {
      headline: "Ofertare automată pentru distribuitori B2B.",
      subcopy:
        "Construiesc software de producție care transformă cererile din email și PDF direct în oferte verificate și comenzi ERP.",
      primaryCta: "Vezi demo-ul (90s)",
      secondaryCta: "Programează o discuție",
      portraitAlt: "Ștefan Tudose",
    },
    rfqDemo: {
      title: "Cum funcționează în 90 de secunde.",
      intro:
        "O cerere reală procesată cap-coadă: extragere, verificare stoc și export ERP.",
      playLabel: "Pornește demo-ul (90s)",
      closeLabel: "Închide video",
      videoSrc: "/rfq_demo_ro.mp4",
      posterSrc: "/images/rfq-demo-poster-ro.jpg",
      liveDemoLabel: "Deschide demo-ul live",
      videoPendingNote:
        "Înregistrarea video locală (rfq_demo_ro.mp4) poate fi adăugată aici.",
    },
    testimonial: {
      title: "Construit să reziste în producție.",
      playLabel: "Redă interviul",
      closeLabel: "Închide video",
      videoSrc: "/interviu_romana.mp4",
      posterSrc: "/images/florin-video-poster-ro.jpg",
      quote:
        "\"Am învățat multe de la tine pentru că ai avut multă răbdare pe tot parcursul colaborării. Chiar și atunci când ai văzut că nu știam ceva, mi-ai arătat pas cu pas cum trebuie făcut.\"",
      authorName: "Florin",
      authorRole: "Fondator & Proprietar, Florin Gold Gym",
      caseStudyLabel: "Vezi studiul de caz",
      caseStudyHref: "/ro/florin-gold-gym",
    },
    services: {
      title: "Trei probleme pe care le rezolv.",
      items: [
        {
          index: "01",
          title: "Automatizare Oferte & Comenzi",
          description:
            "Transformă emailuri, PDF-uri și fișiere Excel în oferte verificate și comenzi ERP, cu revizie umană pe excepții.",
          tags: ["Extragere LLM", "Potrivire SKU", "Integrare ERP"],
        },
        {
          index: "02",
          title: "Aplicații Web & Mobile Critice",
          description:
            "Portaluri web, aplicații mobile, plăți online și integrări hardware construite pentru operare zilnică.",
          tags: ["Next.js & Flutter", "Plăți Online", "Hardware / IoT"],
        },
        {
          index: "03",
          title: "Consultanță Tehnică & AI",
          description:
            "Audituri de arhitectură și sisteme private de căutare internă, ca să investești în software rentabil.",
          tags: ["RAG Privat", "Arhitectură", "Fără Lock-In"],
        },
      ],
    },
    work: {
      title: "Sisteme construite și livrate.",
      tabs: {
        gym: {
          id: "gym",
          label: "Florin Gold Gym",
          subtitle: "Operațiuni & Hardware",
          headline: "500+ membri plătitori, turnicheți fizici, zero cartonașe.",
          summary:
            "Am înlocuit abonamentele scrise de mână pe carton cu o aplicație Flutter pentru membri, panou de administrare Next.js, plăți Netopia și control live al turnicheților.",
          bullets: [
            "Acces la turnichet prin QR sub o secundă",
            "Abonamente automatizate prin Netopia",
            "Capacitate live la clase și credite antrenori",
          ],
          ctaLabel: "Citește studiul de caz complet",
          ctaHref: "/ro/florin-gold-gym",
          dashboardLabel: "Dashboard",
          mobileLabel: "Aplicație Mobilă",
          dashboardCaption: "Panou de administrare Next.js cu scanări live la turnicheți și lista membrilor.",
          mobileCaption: "Aplicația mobilă Flutter cu codul QR dinamic pentru acces.",
        },
        techvector: {
          id: "techvector",
          label: "TechVector",
          subtitle: "RAG Privat & Căutare AI",
          headline: "Caută în mii de documente interne în câteva secunde.",
          summary:
            "Un motor de căutare RAG pe arhiva TechCrunch 2026+ care arată cum documentele interne ale unei companii pot răspunde la întrebări complexe cu surse directe.",
          bullets: [
            "Indexare PostgreSQL + pgvector",
            "Fluxuri de căutare LangChain",
            "Citări directe la fiecare răspuns",
          ],
          ctaLabel: "Încearcă asistentul live",
          ctaHref: "https://techvector.stefantudose.com",
          prevLabel: "Slide anterior",
          nextLabel: "Slide următor",
          slides: [
            {
              src: "/images/techvector-1.png",
              alt: "Interfața de căutare TechVector",
              caption: "Căutare în limbaj natural peste articolele TechCrunch indexate.",
            },
            {
              src: "/images/techvector-2.png",
              alt: "Răspunsuri TechVector cu surse citate",
              caption: "Răspunsuri sintetizate cu linkuri verificabile către sursă.",
            },
            {
              src: "/images/techvector-3.png",
              alt: "Flux de căutare TechVector",
              caption: "Rutare inteligentă a întrebărilor și căutare semantică.",
            },
            {
              src: "/images/techvector-4.png",
              alt: "Prezentare arhivă TechVector",
              caption: "Arhivă indexată vectorial structurată pentru interogări rapide.",
            },
          ],
        },
        kaizen: {
          id: "kaizen",
          label: "Kaizen",
          subtitle: "Lecții de Produs & Startup",
          headline: "De ce validez valoarea de business înainte de a scrie cod.",
          summary:
            "Am construit o aplicație Android de blocare a distragerilor care a strâns zeci de mii de vizualizări, dar nu a convertit. M-a învățat să validez cererea înainte de a scrie cod.",
          bullets: [
            "API-uri Android Kotlin la nivel de sistem",
            "Lecții concrete despre distribuție și cerere",
            "Analiză ROI înainte de fiecare proiect",
          ],
          ctaLabel: "Vizitează Kaizen",
          ctaHref: "https://kaizen.stefantudose.com",
          imageAlt: "Interfața aplicației Kaizen Android",
          imageCaption: "Previzualizare Kaizen cu funcțiile Android de focus la nivel de sistem.",
        },
      },
    },
    process: {
      title: "Cum decurge colaborarea.",
      steps: [
        {
          index: "1",
          title: "Consultație gratuită și preț fix",
          description:
            "Analizăm ERP-ul și canalele prin care primești cererile, apoi stabilim un preț fix pe tot proiectul din start.",
        },
        {
          index: "2",
          title: "Construcție și update-uri periodice",
          description:
            "Primești actualizări constante cu progresul. Dacă apare o cerință nouă pe parcurs, o evaluăm separat și decizi înainte.",
        },
        {
          index: "3",
          title: "Livrare în producție și predare",
          description:
            "Conectăm sistemul la ERP-ul și fluxurile tale, îl punem în producție și predăm documentația completă echipei.",
        },
      ],
    },
    footer: {
      title: "Vrei să automatizezi ofertarea?",
      subcopy:
        "Programează o consultație gratuită de 15 minute. Analizăm ERP-ul tău și primești un preț fix pentru tot proiectul.",
      primaryCta: "Programează o discuție",
      email: "contact@stefantudose.com",
      copyLabel: "contact@stefantudose.com",
      copiedLabel: "Copiat",
      linkedinLabel: "LinkedIn",
      leftCredit: "Ștefan Tudose / Inginerie Software & Automatizări B2B",
      copyright: "Ștefan Tudose",
    },
  },
};
