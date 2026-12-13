"use client";

import { ReactNode, RefObject, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function useActiveAnimation(ref: RefObject<Element | null>) {
  const isInView = useInView(ref, { margin: "120px 0px", once: false });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return {
    isActive: isInView && isVisible && !prefersReducedMotion,
    prefersReducedMotion,
  };
}

interface ReticleLockProps {
  x: number;
  y: number;
  width: number;
  height: number;
  pad?: number;
  arm?: number;
  stroke?: string;
  visible?: boolean;
}

export function ReticleLock({
  x,
  y,
  width,
  height,
  pad = 5,
  arm = 7,
  stroke = "#15803D",
  visible = true,
}: ReticleLockProps) {
  const x1 = x - pad;
  const y1 = y - pad;
  const x2 = x + width + pad;
  const y2 = y + height + pad;

  const d = [
    `M ${x1} ${y1 + arm} L ${x1} ${y1} L ${x1 + arm} ${y1}`,
    `M ${x2 - arm} ${y1} L ${x2} ${y1} L ${x2} ${y1 + arm}`,
    `M ${x1} ${y2 - arm} L ${x1} ${y2} L ${x1 + arm} ${y2}`,
    `M ${x2 - arm} ${y2} L ${x2} ${y2} L ${x2} ${y2 - arm}`,
  ].join(" ");

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={1.6}
      strokeLinecap="square"
      vectorEffect="non-scaling-stroke"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: "none",
      }}
    />
  );
}

interface VizStageProps {
  children: ReactNode;
  className?: string;
  maskEdges?: boolean;
}

export function VizStage({
  children,
  className = "",
  maskEdges = true,
}: VizStageProps) {
  const maskStyle = maskEdges
    ? {
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 9%, #000 91%, transparent 100%)",
        WebkitMaskComposite: "source-in" as const,
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 9%, #000 91%, transparent 100%)",
        maskComposite: "intersect" as const,
      }
    : undefined;

  return (
    <div
      className={`relative w-full h-full select-none touch-manipulation ${className}`}
      style={maskStyle}
    >
      {children}
    </div>
  );
}
