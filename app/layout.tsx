import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Tudose | AI Solutions & Custom Chatbots",
  description: "Freelancer specializing in custom AI Chatbots, RAG implementations, and AI Agents for business solutions. Creator of FocusFlow - a screen-time reduction app.",
  keywords: ["AI Chatbots", "RAG", "AI Agents", "Business Solutions", "Freelancer", "Machine Learning"],
  authors: [{ name: "Tudose" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} ${geistSans.className}`}>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html {
                visibility: hidden;
                opacity: 0;
                background-color: #0a1628;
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
        className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className} antialiased bg-[#0a1628] text-white font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
