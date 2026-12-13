"use client";

import { useEffect, useRef, useState } from "react";
import { ReticleLock, VizStage, useActiveAnimation } from "./SvgPrimitives";

interface OrbitSource {
  id: number;
  orbit: "inner" | "outer";
  baseAngle: number;
  icon: "doc" | "db" | "table" | "code" | "shield" | "terminal";
}

const SOURCES: OrbitSource[] = [
  { id: 0, orbit: "inner", baseAngle: 0.35, icon: "doc" },
  { id: 1, orbit: "inner", baseAngle: 2.45, icon: "db" },
  { id: 2, orbit: "inner", baseAngle: 4.55, icon: "table" },
  { id: 3, orbit: "outer", baseAngle: 1.1, icon: "code" },
  { id: 4, orbit: "outer", baseAngle: 3.2, icon: "shield" },
  { id: 5, orbit: "outer", baseAngle: 5.3, icon: "terminal" },
];

const CX = 200;
const CY = 150;
const TILT_RAD = (-13 * Math.PI) / 180;
const COS_T = Math.cos(TILT_RAD);
const SIN_T = Math.sin(TILT_RAD);

function orbitPoint(orbit: "inner" | "outer", theta: number) {
  const rx = orbit === "inner" ? 94 : 144;
  const ry = orbit === "inner" ? 40 : 62;
  const lx = rx * Math.cos(theta);
  const ly = ry * Math.sin(theta);
  return {
    x: CX + lx * COS_T - ly * SIN_T,
    y: CY + lx * SIN_T + ly * COS_T,
    z: Math.sin(theta),
  };
}

function renderSourceIcon(icon: OrbitSource["icon"], stroke: string) {
  switch (icon) {
    case "doc":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.45}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M -5 -7 L 2 -7 L 6 -3 L 6 7 L -5 7 Z" />
          <line x1={-2} y1={-1} x2={3} y2={-1} />
          <line x1={-2} y1={3} x2={3} y2={3} />
        </g>
      );
    case "db":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.45}
          strokeLinecap="round"
        >
          <ellipse cx={0} cy={-5} rx={6} ry={2.4} />
          <path d="M -6 -5 L -6 5 C -6 6.4 6 6.4 6 5 L 6 -5" />
          <path d="M -6 0 C -6 1.4 6 1.4 6 0" />
        </g>
      );
    case "table":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.45}
          strokeLinecap="round"
        >
          <rect x={-6.5} y={-5.5} width={13} height={11} rx={1.5} />
          <line x1={-6.5} y1={-1} x2={6.5} y2={-1} />
          <line x1={-1} y1={-1} x2={-1} y2={5.5} />
        </g>
      );
    case "code":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M -3 -4.5 L -7 0 L -3 4.5" />
          <path d="M 3 -4.5 L 7 0 L 3 4.5" />
          <line x1={1} y1={-5} x2={-1} y2={5} />
        </g>
      );
    case "shield":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.45}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 0 -7 L 6 -4 L 6 1 C 6 4.5 3 6.5 0 7.5 C -3 6.5 -6 4.5 -6 1 L -6 -4 Z" />
        </g>
      );
    case "terminal":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M -6 -3.5 L -2 0 L -6 3.5" />
          <line x1={1} y1={3.5} x2={6.5} y2={3.5} />
        </g>
      );
  }
}

export default function PrivateRagViz({
  cardHovered = false,
}: {
  cardHovered?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<number, SVGGElement | null>>({});
  const waveRefs = useRef<(SVGCircleElement | null)[]>([]);
  const coreRef = useRef<SVGGElement>(null);
  const beamRef = useRef<SVGLineElement>(null);
  const lockGroupRef = useRef<SVGGElement>(null);

  const { isActive, prefersReducedMotion } = useActiveAnimation(containerRef);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [backMask, setBackMask] = useState<number>(() => {
    let mask = 0;
    for (const src of SOURCES) {
      if (Math.sin(src.baseAngle) < 0) mask |= 1 << src.id;
    }
    return mask;
  });

  const backMaskRef = useRef(backMask);
  backMaskRef.current = backMask;

  const hoveredIdRef = useRef<number | null>(null);
  hoveredIdRef.current = hoveredId;

  const cardHoveredRef = useRef(cardHovered);
  cardHoveredRef.current = cardHovered;

  const phaseRef = useRef(0);
  const wavePhaseRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const updateFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isActive) {
        const orbitSpeed =
          hoveredIdRef.current !== null
            ? 0.06
            : cardHoveredRef.current
            ? 0.22
            : 0.34;
        phaseRef.current += dt * orbitSpeed;
        wavePhaseRef.current = (wavePhaseRef.current + dt * 0.38) % 1;
      }

      // Update expanding query rings
      for (let i = 0; i < 3; i++) {
        const wave = waveRefs.current[i];
        if (!wave) continue;
        const t = (wavePhaseRef.current + i / 3) % 1;
        const r = 24 + t * 88;
        const opacity = prefersReducedMotion ? (i === 0 ? 0.35 : 0) : (1 - t) * 0.42;
        wave.setAttribute("r", r.toFixed(1));
        wave.setAttribute("opacity", opacity.toFixed(3));
      }

      // Gentle core breathing
      if (coreRef.current && !prefersReducedMotion) {
        const pulse = 1 + Math.sin(now * 0.0024) * 0.035;
        coreRef.current.setAttribute(
          "transform",
          `translate(${CX} ${CY}) scale(${pulse.toFixed(4)})`
        );
      }

      // Compute all orbiting positions and depth-sort via bitmask when z crosses 0
      let bestFrontId = 0;
      let bestFrontZ = -2;
      let nextBackMask = 0;
      const coords: Record<number, { x: number; y: number; z: number; scale: number }> =
        {};

      for (const src of SOURCES) {
        const dir = src.orbit === "inner" ? 1 : -0.72;
        const theta = src.baseAngle + phaseRef.current * dir;
        const pt = orbitPoint(src.orbit, theta);
        const scale = 0.8 + ((pt.z + 1) / 2) * 0.24;
        const opacity = 0.44 + ((pt.z + 1) / 2) * 0.56;

        coords[src.id] = { ...pt, scale };

        if (pt.z < 0) {
          nextBackMask |= 1 << src.id;
        }

        if (pt.z > bestFrontZ) {
          bestFrontZ = pt.z;
          bestFrontId = src.id;
        }

        const el = itemRefs.current[src.id];
        if (!el) continue;

        el.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) scale(${scale.toFixed(3)})`
        );
        const locked = hoveredIdRef.current;
        const finalOpacity =
          locked !== null && locked !== src.id ? opacity * 0.35 : opacity;
        el.setAttribute("opacity", finalOpacity.toFixed(3));
      }

      if (nextBackMask !== backMaskRef.current) {
        backMaskRef.current = nextBackMask;
        setBackMask(nextBackMask);
      }

      // Citation lock beam + reticle onto hovered node or foremost orbiting node
      const targetId = hoveredIdRef.current ?? bestFrontId;
      const target = coords[targetId];
      if (target && beamRef.current && lockGroupRef.current) {
        beamRef.current.setAttribute("x1", String(CX));
        beamRef.current.setAttribute("y1", String(CY));
        beamRef.current.setAttribute("x2", target.x.toFixed(2));
        beamRef.current.setAttribute("y2", target.y.toFixed(2));
        beamRef.current.setAttribute("opacity", hoveredIdRef.current !== null ? "0.95" : "0.55");

        lockGroupRef.current.setAttribute(
          "transform",
          `translate(${target.x.toFixed(2)} ${target.y.toFixed(2)}) scale(${target.scale.toFixed(3)})`
        );
      }

      if (isActive) {
        rafId = requestAnimationFrame(updateFrame);
      }
    };

    if (isActive) {
      rafId = requestAnimationFrame(updateFrame);
    } else {
      updateFrame(performance.now());
    }

    return () => cancelAnimationFrame(rafId);
  }, [isActive, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      onPointerLeave={() => setHoveredId(null)}
      onClick={() => setHoveredId(null)}
    >
      <VizStage>
        <svg viewBox="0 0 400 300" className="w-full h-full block">
          <defs>
            <pattern
              id="rag-cross-grid"
              width={36}
              height={36}
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 18 15 L 18 21 M 15 18 L 21 18"
                stroke="rgba(20, 20, 19, 0.12)"
                strokeWidth={1}
              />
            </pattern>
          </defs>

          <rect width={400} height={300} fill="url(#rag-cross-grid)" />

          {/* Tilted elliptical orbit tracks */}
          <g transform={`rotate(-13 ${CX} ${CY})`}>
            <ellipse
              cx={CX}
              cy={CY}
              rx={94}
              ry={40}
              fill="none"
              stroke="rgba(20, 20, 19, 0.14)"
              strokeWidth={1}
            />
            <ellipse
              cx={CX}
              cy={CY}
              rx={144}
              ry={62}
              fill="none"
              stroke="rgba(20, 20, 19, 0.14)"
              strokeWidth={1}
              strokeDasharray="3 5"
            />
          </g>

          {/* Back-hemisphere orbiting nodes */}
          <g>
            {SOURCES.filter((s) => (backMask & (1 << s.id)) !== 0).map((src) => {
              const isLocked = hoveredId === src.id;
              return (
                <g
                  key={src.id}
                  ref={(el) => {
                    itemRefs.current[src.id] = el;
                  }}
                  className="cursor-pointer"
                  onPointerEnter={() => setHoveredId(src.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredId((prev) => (prev === src.id ? null : src.id));
                  }}
                >
                  <rect
                    x={-15}
                    y={-15}
                    width={30}
                    height={30}
                    rx={6}
                    fill="#FAF9F6"
                    stroke={isLocked ? "#15803D" : "#D0CCC3"}
                    strokeWidth={isLocked ? 1.6 : 1.2}
                  />
                  {renderSourceIcon(src.icon, isLocked ? "#15803D" : "#141413")}
                </g>
              );
            })}
          </g>

          {/* Expanding query signal waves */}
          <g>
            {[0, 1, 2].map((i) => (
              <circle
                key={`wave-${i}`}
                ref={(el) => {
                  waveRefs.current[i] = el;
                }}
                cx={CX}
                cy={CY}
                r={24}
                fill="none"
                stroke="#15803D"
                strokeWidth={1.1}
                opacity={0}
              />
            ))}
          </g>

          {/* Direct citation vector beam */}
          <line
            ref={beamRef}
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY}
            stroke="#15803D"
            strokeWidth={1.4}
            strokeDasharray="3 3"
            opacity={0}
            vectorEffect="non-scaling-stroke"
          />

          {/* Central Query Core */}
          <g ref={coreRef} transform={`translate(${CX} ${CY})`}>
            <circle cx={0} cy={0} r={22} fill="#141413" />
            <circle
              cx={0}
              cy={0}
              r={16}
              fill="none"
              stroke="rgba(250, 249, 246, 0.22)"
              strokeWidth={1}
            />
            {/* Crisp retrieval lens glyph */}
            <circle
              cx={-1.5}
              cy={-1.5}
              r={5.5}
              fill="none"
              stroke="#FAF9F6"
              strokeWidth={1.6}
            />
            <line
              x1={2.8}
              y1={2.8}
              x2={6.8}
              y2={6.8}
              stroke="#FAF9F6"
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          </g>

          {/* Front-hemisphere orbiting nodes */}
          <g>
            {SOURCES.filter((s) => (backMask & (1 << s.id)) === 0).map((src) => {
              const isLocked = hoveredId === src.id;
              return (
                <g
                  key={src.id}
                  ref={(el) => {
                    itemRefs.current[src.id] = el;
                  }}
                  className="cursor-pointer"
                  onPointerEnter={() => setHoveredId(src.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredId((prev) => (prev === src.id ? null : src.id));
                  }}
                >
                  <rect
                    x={-15}
                    y={-15}
                    width={30}
                    height={30}
                    rx={6}
                    fill="#FAF9F6"
                    stroke={isLocked ? "#15803D" : "#D0CCC3"}
                    strokeWidth={isLocked ? 1.6 : 1.2}
                  />
                  {renderSourceIcon(src.icon, isLocked ? "#15803D" : "#141413")}
                </g>
              );
            })}
          </g>

          {/* 4-corner reticle lock tracking the cited document */}
          <g ref={lockGroupRef} pointerEvents="none">
            <ReticleLock
              x={-15}
              y={-15}
              width={30}
              height={30}
              pad={5}
              arm={6}
              stroke="#15803D"
            />
          </g>
        </svg>
      </VizStage>
    </div>
  );
}
