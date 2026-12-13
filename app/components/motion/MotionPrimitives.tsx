"use client";

import { ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export const MECHANICAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar({ dark = false }: { dark?: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`h-[1.5px] w-full origin-left ${dark ? "bg-[#F2F4F7]" : "bg-[#141413]"}`}
    />
  );
}

interface SplitHeadlineProps {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  immediate?: boolean;
}

export function SplitHeadline({
  text,
  as = "h2",
  className = "",
  immediate = false,
}: SplitHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = as === "h1" ? motion.h1 : motion.h2;
  const words = text.split(" ");

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, amount: "some" },
          })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.028,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            variants={{
              hidden: { y: "105%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 0.5,
                  ease: MECHANICAL_EASE,
                },
              },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? (
            <span aria-hidden="true">{"\u00A0"}</span>
          ) : null}
        </span>
      ))}
    </MotionTag>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: MECHANICAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
}

export function StaggerContainer({ children, className }: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: MECHANICAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ProcessTrackLine({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`h-px w-full origin-left bg-[#141413] ${className ?? ""}`}
    />
  );
}
