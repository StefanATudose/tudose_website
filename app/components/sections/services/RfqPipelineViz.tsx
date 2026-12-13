"use client";

import { useEffect, useRef, useState } from "react";
import { ReticleLock, VizStage, useActiveAnimation } from "./SvgPrimitives";

interface PipelineNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  icon: "rfq" | "parse" | "sku" | "stock" | "merge" | "erp";
}

interface PipelineEdge {
  id: string;
  from: string;
  to: string;
  d: string;
  startAt: number;
  endAt: number;
  accent?: boolean;
}

const NODES: PipelineNode[] = [
  { id: "a", x: 56, y: 150, w: 46, h: 42, icon: "rfq" },
  { id: "b", x: 176, y: 150, w: 46, h: 42, icon: "parse" },
  { id: "c1", x: 306, y: 88, w: 46, h: 42, icon: "sku" },
  { id: "c2", x: 306, y: 212, w: 46, h: 42, icon: "stock" },
  { id: "d", x: 436, y: 150, w: 46, h: 42, icon: "merge" },
  { id: "e", x: 556, y: 150, w: 46, h: 42, icon: "erp" },
];

const EDGES: PipelineEdge[] = [
  {
    id: "a-b",
    from: "a",
    to: "b",
    d: "M 79 150 C 110 150, 122 150, 153 150",
    startAt: 0.08,
    endAt: 0.24,
  },
  {
    id: "b-c1",
    from: "b",
    to: "c1",
    d: "M 199 150 C 236 150, 246 88, 283 88",
    startAt: 0.28,
    endAt: 0.48,
  },
  {
    id: "b-c2",
    from: "b",
    to: "c2",
    d: "M 199 150 C 236 150, 246 212, 283 212",
    startAt: 0.28,
    endAt: 0.48,
  },
  {
    id: "c1-d",
    from: "c1",
    to: "d",
    d: "M 329 88 C 366 88, 376 150, 413 150",
    startAt: 0.54,
    endAt: 0.72,
  },
  {
    id: "c2-d",
    from: "c2",
    to: "d",
    d: "M 329 212 C 366 212, 376 150, 413 150",
    startAt: 0.54,
    endAt: 0.72,
  },
  {
    id: "d-e",
    from: "d",
    to: "e",
    d: "M 459 150 C 490 150, 502 150, 533 150",
    startAt: 0.76,
    endAt: 0.90,
    accent: true,
  },
];

const NODE_WINDOWS: Record<string, [number, number]> = {
  a: [0.0, 0.14],
  b: [0.22, 0.34],
  c1: [0.46, 0.58],
  c2: [0.46, 0.58],
  d: [0.7, 0.8],
  e: [0.88, 1.0],
};

function renderNodeIcon(icon: PipelineNode["icon"], stroke: string) {
  switch (icon) {
    case "rfq":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x={-10} y={-7} width={20} height={14} rx={2} />
          <path d="M -9 -5 L 0 2 L 9 -5" />
        </g>
      );
    case "parse":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M -9 -6 L -12 0 L -9 6" />
          <path d="M 9 -6 L 12 0 L 9 6" />
          <line x1={-4} y1={-3} x2={4} y2={-3} />
          <line x1={-5} y1={2} x2={3} y2={2} />
        </g>
      );
    case "sku":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
        >
          <line x1={-9} y1={-6} x2={-9} y2={6} />
          <line x1={-5} y1={-6} x2={-5} y2={6} />
          <line x1={0} y1={-6} x2={0} y2={6} />
          <line x1={5} y1={-6} x2={5} y2={6} />
          <line x1={9} y1={-6} x2={9} y2={6} />
        </g>
      );
    case "stock":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 0 -9 L 8 -5 L 8 1 C 8 6 4 9 0 10 C -4 9 -8 6 -8 1 L -8 -5 Z" />
          <path d="M -3 1 L -1 3 L 4 -2" />
        </g>
      );
    case "merge":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx={-7} cy={-5} r={2} />
          <circle cx={-7} cy={5} r={2} />
          <circle cx={8} cy={0} r={2.2} />
          <path d="M -5 -5 C 0 -5 1 0 5.5 0" />
          <path d="M -5 5 C 0 5 1 0 5.5 0" />
        </g>
      );
    case "erp":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M -7 0.5 L -2 5.5 L 8 -5" />
        </g>
      );
  }
}

export default function RfqPipelineViz({
  cardHovered = false,
}: {
  cardHovered?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<SVGGElement>(null);
  const flowRefs = useRef<Record<string, SVGPathElement | null>>({});
  const dotRefs = useRef<Record<string, SVGCircleElement | null>>({});
  const nodeBodyRefs = useRef<Record<string, SVGRectElement | null>>({});

  const { isActive, prefersReducedMotion } = useActiveAnimation(containerRef);
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [activeWaveNode, setActiveWaveNode] = useState<string>("c1");

  const inspectedRef = useRef<string | null>(null);
  inspectedRef.current = inspectedId;

  const cardHoveredRef = useRef(cardHovered);
  cardHoveredRef.current = cardHovered;

  const pointerHoveringRef = useRef(false);
  const pointerXNormRef = useRef(0.5);
  const progressRef = useRef(0.45);
  const panRef = useRef(-106);

  useEffect(() => {
    const lengths: Record<string, number> = {};
    for (const edge of EDGES) {
      const path = flowRefs.current[edge.id];
      if (path) {
        const len = path.getTotalLength();
        lengths[edge.id] = len;
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      }
    }

    if (prefersReducedMotion) {
      if (worldRef.current) {
        worldRef.current.setAttribute("transform", "translate(-108 0)");
      }
      for (const edge of EDGES) {
        const path = flowRefs.current[edge.id];
        if (path) path.style.strokeDashoffset = "0";
      }
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportedNode = "";

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const inspected = inspectedRef.current;

      if (isActive && !inspected) {
        const speed = cardHoveredRef.current ? 0.21 : 0.16;
        progressRef.current = (progressRef.current + dt * speed) % 1;
      }

      const p = progressRef.current;

      // Determine active wave node for reticle when not manually inspecting
      let currentWave = "a";
      for (const [id, [s, e]] of Object.entries(NODE_WINDOWS)) {
        if (p >= s && p <= e) {
          currentWave = id;
          break;
        }
      }
      if (!inspected && currentWave !== lastReportedNode) {
        lastReportedNode = currentWave;
        setActiveWaveNode(currentWave);
      }

      // Compute smooth target horizontal pan inside 612px world -> 400px viewport
      let targetPan = -108;
      if (pointerHoveringRef.current) {
        targetPan = -pointerXNormRef.current * 212;
      } else {
        const waveX = 56 + p * 500;
        const desired = 200 - waveX;
        targetPan = Math.max(-212, Math.min(0, desired));
      }

      panRef.current += (targetPan - panRef.current) * Math.min(1, dt * 8.5);
      if (worldRef.current) {
        worldRef.current.setAttribute(
          "transform",
          `translate(${panRef.current.toFixed(2)} 0)`
        );
      }

      // Update edges and traveling signal dots
      for (const edge of EDGES) {
        const path = flowRefs.current[edge.id];
        const dot = dotRefs.current[edge.id];
        const len = lengths[edge.id] || 110;
        if (!path || !dot) continue;

        if (inspected) {
          const connected = edge.from === inspected || edge.to === inspected;
          path.style.strokeDashoffset = connected ? "0" : `${len}`;
          path.style.opacity = connected ? "1" : "0";
          dot.setAttribute("opacity", "0");
          continue;
        }

        const local = Math.max(
          0,
          Math.min(1, (p - edge.startAt) / (edge.endAt - edge.startAt))
        );

        if (local <= 0) {
          path.style.strokeDashoffset = `${len}`;
          path.style.opacity = "0";
          dot.setAttribute("opacity", "0");
        } else if (local < 1) {
          path.style.strokeDashoffset = `${(len * (1 - local)).toFixed(2)}`;
          path.style.opacity = "1";
          const pt = path.getPointAtLength(len * local);
          dot.setAttribute("cx", pt.x.toFixed(2));
          dot.setAttribute("cy", pt.y.toFixed(2));
          dot.setAttribute("opacity", "1");
        } else {
          // Hold completed trail briefly until cycle resets
          const fadeOut = p > 0.94 ? Math.max(0, 1 - (p - 0.94) / 0.06) : 0.72;
          path.style.strokeDashoffset = "0";
          path.style.opacity = fadeOut.toFixed(2);
          dot.setAttribute("opacity", "0");
        }
      }

      // Update node active border highlights smoothly
      for (const node of NODES) {
        const rect = nodeBodyRefs.current[node.id];
        if (!rect) continue;
        const [s, e] = NODE_WINDOWS[node.id];
        const isCurrent = inspected ? inspected === node.id : p >= s && p <= e;
        const isDone = !inspected && p > e && p < 0.96;

        if (isCurrent) {
          rect.setAttribute("stroke", node.id === "e" ? "#15803D" : "#141413");
          rect.setAttribute("stroke-width", "1.7");
        } else if (isDone) {
          rect.setAttribute("stroke", "#15803D");
          rect.setAttribute("stroke-width", "1.25");
        } else {
          rect.setAttribute("stroke", "#D0CCC3");
          rect.setAttribute("stroke-width", "1.2");
        }
      }

      if (isActive) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isActive) {
      rafId = requestAnimationFrame(tick);
    } else {
      tick(performance.now());
    }

    return () => cancelAnimationFrame(rafId);
  }, [isActive, prefersReducedMotion, inspectedId]);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointerHoveringRef.current = true;
    pointerXNormRef.current = t;
  };

  const handlePointerLeave = () => {
    pointerHoveringRef.current = false;
    setInspectedId(null);
  };

  const lockedNode =
    NODES.find((n) => n.id === (inspectedId ?? activeWaveNode)) ?? NODES[0];

  return (
    <div ref={containerRef} className="w-full h-full">
      <VizStage>
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full block"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={() => setInspectedId(null)}
        >
          <defs>
            <pattern
              id="rfq-dot-grid"
              width={16}
              height={16}
              patternUnits="userSpaceOnUse"
            >
              <circle cx={8} cy={8} r={0.95} fill="rgba(20, 20, 19, 0.13)" />
            </pattern>
          </defs>

          <rect width={400} height={300} fill="url(#rfq-dot-grid)" />

          <g ref={worldRef} transform="translate(-108 0)">
            {/* Base cables */}
            {EDGES.map((edge) => {
              const dimmed =
                inspectedId !== null &&
                edge.from !== inspectedId &&
                edge.to !== inspectedId;
              return (
                <path
                  key={`base-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke="#D0CCC3"
                  strokeWidth={1.4}
                  vectorEffect="non-scaling-stroke"
                  style={{
                    opacity: dimmed ? 0.25 : 0.9,
                    transition: "opacity 220ms ease",
                  }}
                />
              );
            })}

            {/* Animated signal cables */}
            {EDGES.map((edge) => (
              <path
                key={`flow-${edge.id}`}
                ref={(el) => {
                  flowRefs.current[edge.id] = el;
                }}
                d={edge.d}
                fill="none"
                stroke={edge.accent ? "#15803D" : "#141413"}
                strokeWidth={1.8}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Traveling signal pulses */}
            {EDGES.map((edge) => (
              <circle
                key={`dot-${edge.id}`}
                ref={(el) => {
                  dotRefs.current[edge.id] = el;
                }}
                r={3.2}
                fill={edge.accent ? "#15803D" : "#141413"}
                opacity={0}
              />
            ))}

            {/* Nodes */}
            {NODES.map((node) => {
              const isConnected =
                inspectedId === null ||
                inspectedId === node.id ||
                EDGES.some(
                  (e) =>
                    (e.from === inspectedId && e.to === node.id) ||
                    (e.to === inspectedId && e.from === node.id)
                );

              const isFinal = node.id === "e";
              const iconStroke = isFinal ? "#15803D" : "#141413";

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x} ${node.y})`}
                  className="cursor-pointer"
                  style={{
                    opacity: isConnected ? 1 : 0.28,
                    transition: "opacity 220ms ease",
                  }}
                  onPointerEnter={() => setInspectedId(node.id)}
                  onPointerLeave={() => setInspectedId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectedId((prev) =>
                      prev === node.id ? null : node.id
                    );
                  }}
                >
                  {/* Input / output ports */}
                  {node.id !== "a" && (
                    <circle
                      cx={-node.w / 2}
                      cy={0}
                      r={2.5}
                      fill="#FAF9F6"
                      stroke="#A8A399"
                      strokeWidth={1}
                    />
                  )}
                  {node.id !== "e" && (
                    <circle
                      cx={node.w / 2}
                      cy={0}
                      r={2.5}
                      fill="#FAF9F6"
                      stroke="#A8A399"
                      strokeWidth={1}
                    />
                  )}

                  <rect
                    ref={(el) => {
                      nodeBodyRefs.current[node.id] = el;
                    }}
                    x={-node.w / 2}
                    y={-node.h / 2}
                    width={node.w}
                    height={node.h}
                    rx={6}
                    fill="#FAF9F6"
                    stroke="#D0CCC3"
                    strokeWidth={1.2}
                  />

                  {renderNodeIcon(node.icon, iconStroke)}
                </g>
              );
            })}

            {/* 4-corner reticle lock */}
            <ReticleLock
              x={lockedNode.x - lockedNode.w / 2}
              y={lockedNode.y - lockedNode.h / 2}
              width={lockedNode.w}
              height={lockedNode.h}
              pad={6}
              arm={7}
              stroke={lockedNode.id === "e" || inspectedId ? "#15803D" : "#141413"}
            />
          </g>
        </svg>
      </VizStage>
    </div>
  );
}
