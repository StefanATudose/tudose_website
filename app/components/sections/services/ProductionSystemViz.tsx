"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReticleLock, VizStage, useActiveAnimation } from "./SvgPrimitives";

type PairIndex = 0 | 1 | 2;

const DESKTOP_RECTS: Record<
  PairIndex,
  { x: number; y: number; w: number; h: number }
> = {
  0: { x: 88, y: 74, w: 174, h: 42 },
  1: { x: 88, y: 126, w: 174, h: 42 },
  2: { x: 88, y: 178, w: 174, h: 42 },
};

const PHONE_RECTS: Record<
  PairIndex,
  { x: number; y: number; w: number; h: number }
> = {
  0: { x: 274, y: 100, w: 84, h: 66 },
  1: { x: 274, y: 176, w: 84, h: 38 },
  2: { x: 274, y: 222, w: 84, h: 28 },
};

const SYNC_PATHS: Record<PairIndex, string> = {
  0: "M 262 95 C 268 95, 268 133, 274 133",
  1: "M 262 147 C 268 147, 268 195, 274 195",
  2: "M 262 199 C 268 199, 268 236, 274 236",
};

export default function ProductionSystemViz({
  cardHovered = false,
}: {
  cardHovered?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isActive, prefersReducedMotion } = useActiveAnimation(containerRef);

  const [autoPair, setAutoPair] = useState<PairIndex>(0);
  const [hoveredPair, setHoveredPair] = useState<PairIndex | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 22 });

  useEffect(() => {
    if (!isActive || hoveredPair !== null) return;
    const interval = window.setInterval(
      () => {
        setAutoPair((prev) => ((prev + 1) % 3) as PairIndex);
      },
      cardHovered ? 2100 : 2600
    );
    return () => window.clearInterval(interval);
  }, [isActive, hoveredPair, cardHovered]);

  const activePair: PairIndex = hoveredPair ?? autoPair;
  const deskTarget = DESKTOP_RECTS[activePair];
  const phoneTarget = PHONE_RECTS[activePair];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawRotateY.set(nx * 6.5);
    rawRotateX.set(-ny * 5);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setHoveredPair(null);
  };

  const dimStyle = (idx: PairIndex) => ({
    opacity: activePair === idx ? 1 : 0.28,
    transition: "opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)",
  });

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{ perspective: "1100px" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => setHoveredPair(null)}
    >
      <VizStage maskEdges={false}>
        <motion.div
          className="w-full h-full"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
        >
          <svg viewBox="0 0 400 300" className="w-full h-full block">
            <defs>
              <pattern
                id="prod-grid"
                width={20}
                height={20}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(20, 20, 19, 0.05)"
                  strokeWidth={1}
                />
              </pattern>
            </defs>

            <rect width={400} height={300} fill="url(#prod-grid)" />

            {/* Desktop Dashboard Window */}
            <g>
              <rect
                x={24}
                y={30}
                width={260}
                height={212}
                rx={6}
                fill="#FAF9F6"
                stroke="#D0CCC3"
                strokeWidth={1.25}
              />

              {/* Window Header */}
              <line
                x1={24}
                y1={56}
                x2={284}
                y2={56}
                stroke="#E6E3DC"
                strokeWidth={1}
              />
              <circle cx={38} cy={43} r={2.6} fill="#D0CCC3" />
              <circle cx={48} cy={43} r={2.6} fill="#D0CCC3" />
              <circle cx={58} cy={43} r={2.6} fill="#D0CCC3" />

              {/* URL Pill */}
              <rect
                x={86}
                y={37}
                width={116}
                height={12}
                rx={3}
                fill="#F4F2ED"
                stroke="#E6E3DC"
                strokeWidth={1}
              />

              {/* Top fast-load indicator */}
              <motion.rect
                x={24}
                y={55}
                height={1.6}
                fill="#15803D"
                initial={{ width: 64 }}
                animate={
                  prefersReducedMotion
                    ? { width: 220 }
                    : { width: activePair === 0 ? 120 : activePair === 1 ? 190 : 260 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Compact Sidebar */}
              <line
                x1={76}
                y1={56}
                x2={76}
                y2={242}
                stroke="#E6E3DC"
                strokeWidth={1}
              />
              {[0, 1, 2].map((idx) => (
                <rect
                  key={`nav-${idx}`}
                  x={36}
                  y={84 + idx * 24}
                  width={28}
                  height={6}
                  rx={2}
                  fill={activePair === idx ? "#141413" : "#D0CCC3"}
                  style={{ transition: "fill 260ms ease" }}
                />
              ))}

              {/* Desktop Row 0: Live Turnstile Check-in */}
              <g
                className="cursor-pointer"
                style={dimStyle(0)}
                onPointerEnter={() => setHoveredPair(0)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 0 ? null : 0));
                }}
              >
                <rect
                  x={88}
                  y={74}
                  width={174}
                  height={42}
                  rx={4}
                  fill="#F4F2ED"
                  stroke={activePair === 0 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                <circle
                  cx={103}
                  cy={95}
                  r={4.5}
                  fill={activePair === 0 ? "#15803D" : "#A8A399"}
                />
                <rect x={116} y={87} width={72} height={6} rx={2} fill="#141413" />
                <rect x={116} y={98} width={48} height={4.5} rx={2} fill="#85827B" />
                <rect
                  x={216}
                  y={87}
                  width={34}
                  height={16}
                  rx={3}
                  fill="#FAF9F6"
                  stroke={activePair === 0 ? "#15803D" : "#D0CCC3"}
                  strokeWidth={1}
                />
                <path
                  d="M 228 95 L 231.5 98.5 L 238 91.5"
                  fill="none"
                  stroke="#15803D"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Desktop Row 1: Billing / Payments */}
              <g
                className="cursor-pointer"
                style={dimStyle(1)}
                onPointerEnter={() => setHoveredPair(1)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 1 ? null : 1));
                }}
              >
                <rect
                  x={88}
                  y={126}
                  width={174}
                  height={42}
                  rx={4}
                  fill="#F4F2ED"
                  stroke={activePair === 1 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                <rect x={100} y={139} width={58} height={6} rx={2} fill="#141413" />
                <rect x={100} y={150} width={38} height={4.5} rx={2} fill="#85827B" />
                {/* Mini bar chart */}
                <rect x={196} y={148} width={7} height={10} rx={1.5} fill="#D0CCC3" />
                <rect x={207} y={143} width={7} height={15} rx={1.5} fill="#A8A399" />
                <rect x={218} y={138} width={7} height={20} rx={1.5} fill="#141413" />
                <rect
                  x={229}
                  y={134}
                  width={7}
                  height={24}
                  rx={1.5}
                  fill={activePair === 1 ? "#15803D" : "#141413"}
                />
                <rect x={240} y={140} width={7} height={18} rx={1.5} fill="#D0CCC3" />
              </g>

              {/* Desktop Row 2: Active Member Controls */}
              <g
                className="cursor-pointer"
                style={dimStyle(2)}
                onPointerEnter={() => setHoveredPair(2)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 2 ? null : 2));
                }}
              >
                <rect
                  x={88}
                  y={178}
                  width={174}
                  height={42}
                  rx={4}
                  fill="#F4F2ED"
                  stroke={activePair === 2 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                <rect x={100} y={191} width={64} height={6} rx={2} fill="#141413" />
                <rect x={100} y={202} width={86} height={4.5} rx={2} fill="#85827B" />
                <rect
                  x={210}
                  y={191}
                  width={40}
                  height={16}
                  rx={3}
                  fill={activePair === 2 ? "#141413" : "#E6E3DC"}
                />
              </g>
            </g>

            {/* Overlapping Mobile App Frame */}
            <g>
              {/* Soft matte offset shadow */}
              <rect
                x={256}
                y={74}
                width={116}
                height={198}
                rx={12}
                fill="rgba(20, 20, 19, 0.08)"
              />
              {/* Device bezel */}
              <rect
                x={262}
                y={68}
                width={108}
                height={196}
                rx={11}
                fill="#141413"
              />
              {/* Screen */}
              <rect
                x={267}
                y={74}
                width={98}
                height={184}
                rx={7}
                fill="#FAF9F6"
              />
              {/* Speaker notch */}
              <rect
                x={302}
                y={80}
                width={28}
                height={4}
                rx={2}
                fill="#141413"
              />

              {/* Mobile Block 0: Dynamic QR Check-In */}
              <g
                className="cursor-pointer"
                style={dimStyle(0)}
                onPointerEnter={() => setHoveredPair(0)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 0 ? null : 0));
                }}
              >
                <rect
                  x={274}
                  y={100}
                  width={84}
                  height={66}
                  rx={4}
                  fill="#F4F2ED"
                  stroke={activePair === 0 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                {/* Crisp geometric QR motif */}
                <g transform="translate(298 114)">
                  <rect
                    x={0}
                    y={0}
                    width={12}
                    height={12}
                    fill="none"
                    stroke="#141413"
                    strokeWidth={2}
                  />
                  <rect x={4} y={4} width={4} height={4} fill="#141413" />
                  <rect
                    x={24}
                    y={0}
                    width={12}
                    height={12}
                    fill="none"
                    stroke="#141413"
                    strokeWidth={2}
                  />
                  <rect x={28} y={4} width={4} height={4} fill="#141413" />
                  <rect
                    x={0}
                    y={24}
                    width={12}
                    height={12}
                    fill="none"
                    stroke="#141413"
                    strokeWidth={2}
                  />
                  <rect x={4} y={28} width={4} height={4} fill="#141413" />
                  <rect x={16} y={16} width={5} height={5} fill="#15803D" />
                  <rect x={24} y={18} width={5} height={5} fill="#141413" />
                  <rect x={31} y={24} width={5} height={5} fill="#141413" />
                  <rect x={18} y={28} width={6} height={6} fill="#141413" />
                  <rect x={28} y={31} width={8} height={5} fill="#141413" />
                </g>
              </g>

              {/* Mobile Block 1: Subscription Status */}
              <g
                className="cursor-pointer"
                style={dimStyle(1)}
                onPointerEnter={() => setHoveredPair(1)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 1 ? null : 1));
                }}
              >
                <rect
                  x={274}
                  y={176}
                  width={84}
                  height={38}
                  rx={4}
                  fill="#F4F2ED"
                  stroke={activePair === 1 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                <circle
                  cx={286}
                  cy={195}
                  r={4}
                  fill={activePair === 1 ? "#15803D" : "#A8A399"}
                />
                <rect x={296} y={189} width={48} height={5} rx={2} fill="#141413" />
                <rect x={296} y={198} width={34} height={4} rx={2} fill="#85827B" />
              </g>

              {/* Mobile Block 2: Action / Nav Bar */}
              <g
                className="cursor-pointer"
                style={dimStyle(2)}
                onPointerEnter={() => setHoveredPair(2)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredPair((p) => (p === 2 ? null : 2));
                }}
              >
                <rect
                  x={274}
                  y={222}
                  width={84}
                  height={28}
                  rx={4}
                  fill={activePair === 2 ? "#141413" : "#F4F2ED"}
                  stroke={activePair === 2 ? "#141413" : "#E6E3DC"}
                  strokeWidth={1.1}
                />
                <rect
                  x={292}
                  y={233}
                  width={48}
                  height={5}
                  rx={2}
                  fill={activePair === 2 ? "#FAF9F6" : "#85827B"}
                />
              </g>
            </g>

            {/* Live sync connector between paired desktop & mobile blocks */}
            <path
              d={SYNC_PATHS[activePair]}
              fill="none"
              stroke="#15803D"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />

            {/* Dual reticle locks framing the active pair */}
            <ReticleLock
              x={deskTarget.x}
              y={deskTarget.y}
              width={deskTarget.w}
              height={deskTarget.h}
              pad={4}
              arm={6}
              stroke="#15803D"
            />
            <ReticleLock
              x={phoneTarget.x}
              y={phoneTarget.y}
              width={phoneTarget.w}
              height={phoneTarget.h}
              pad={4}
              arm={6}
              stroke="#15803D"
            />
          </svg>
        </motion.div>
      </VizStage>
    </div>
  );
}
