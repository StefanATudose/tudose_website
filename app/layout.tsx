import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/app/components/motion/MotionPrimitives";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stefantudose.com"),
  title: "Ștefan Tudose | B2B Software & RFQ Automation",
  description:
    "Production software that turns customer emails and PDFs into verified quotes and ERP orders.",
  keywords: [
    "B2B Automation",
    "RFQ to Quote",
    "ERP Integration",
    "Software Engineer",
    "Production Web Apps",
    "Private RAG",
  ],
  authors: [{ name: "Ștefan Tudose" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className}`}
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html {
                visibility: hidden;
                opacity: 0;
                background-color: #FAF9F6;
              }
              html.ready {
                visibility: visible;
                opacity: 1;
                transition: opacity 0.15s ease-in;
              }
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function reveal() {
                  document.documentElement.classList.add('ready');
                }
                if (document.readyState === 'interactive' || document.readyState === 'complete') {
                  reveal();
                } else {
                  document.addEventListener('DOMContentLoaded', reveal);
                }
                setTimeout(reveal, 300);
              })();
            `,
          }}
        />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: `html { visibility: visible !important; opacity: 1 !important; }`,
            }}
          />
        </noscript>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className} antialiased bg-[#FAF9F6] text-[#141413] font-sans`}
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
