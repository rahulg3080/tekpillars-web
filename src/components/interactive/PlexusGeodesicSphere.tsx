"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function buildGeodesicSphere(subdivisions = 2): {
  vertices: Vec3[];
  edges: [number, number][];
} {
  const t = (1 + Math.sqrt(5)) / 2;
  const baseVerts: Vec3[] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const baseFaces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const vertices: Vec3[] = [...baseVerts];
  const midpointCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    const cached = midpointCache.get(key);
    if (cached !== undefined) return cached;

    const v1 = vertices[i1];
    const v2 = vertices[i2];
    const mx = (v1.x + v2.x) / 2;
    const my = (v1.y + v2.y) / 2;
    const mz = (v1.z + v2.z) / 2;
    const len = Math.hypot(mx, my, mz) || 1;
    const idx = vertices.length;
    vertices.push({ x: mx / len, y: my / len, z: mz / len });
    midpointCache.set(key, idx);
    return idx;
  };

  let faces = baseFaces;
  for (let s = 0; s < subdivisions; s++) {
    const nextFaces: [number, number, number][] = [];
    for (const [a, b, c] of faces) {
      const ab = getMidpoint(a, b);
      const bc = getMidpoint(b, c);
      const ca = getMidpoint(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([a, b]);
    }
  };

  for (const [a, b, c] of faces) {
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  return { vertices, edges };
}

export function PlexusGeodesicSphere({
  className = "",
  variant = "background",
}: {
  className?: string;
  variant?: "background" | "hero";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { vertices, edges } = buildGeodesicSphere(variant === "hero" ? 2 : 1);
    let rafId = 0;
    let angleY = 0;
    const angleX = 0.28;
    let scrollOffset = 0;
    let cssW = window.innerWidth || 1280;
    let cssH = window.innerHeight || 720;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      scrollOffset = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      cssW = Math.max(1, Math.floor(rect?.width || window.innerWidth || 1280));
      cssH = Math.max(1, Math.floor(rect?.height || window.innerHeight || 720));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro =
      typeof ResizeObserver !== "undefined" && canvas.parentElement
        ? new ResizeObserver(resize)
        : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);

    const render = () => {
      ctx.clearRect(0, 0, cssW, cssH);

      if (!prefersReduced) {
        angleY += variant === "hero" ? 0.0055 : 0.0028;
      }

      const rotY = angleY + scrollOffset * Math.PI * 1.3;
      const rotX = angleX + (scrollOffset - 0.5) * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const radius =
        variant === "hero"
          ? Math.min(cssW, cssH) * 0.46
          : Math.min(cssW, cssH) * 0.44;
      const fov = radius * 2.7;
      const cx = variant === "background" ? cssW * 0.84 : cssW * 0.54;
      const cy = variant === "background" ? cssH * 0.46 : cssH * 0.5;

      const projected = vertices.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        const scale = fov / (fov + z2 * radius + radius * 0.6);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      ctx.lineWidth = variant === "hero" ? 1.3 : 1;
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depth = (pa.z + pb.z) * 0.5;
        const alpha = Math.max(
          0.08,
          Math.min(variant === "hero" ? 0.72 : 0.38, (depth + 1) * (variant === "hero" ? 0.36 : 0.2))
        );
        ctx.strokeStyle =
          variant === "hero"
            ? `rgba(16, 185, 129, ${alpha.toFixed(3)})`
            : `rgba(110, 231, 183, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      for (const p of projected) {
        const alpha = Math.max(0.2, Math.min(0.95, (p.z + 1) * 0.48));
        const r = (variant === "hero" ? 2.5 : 1.9) * p.scale;
        ctx.fillStyle =
          variant === "hero"
            ? `rgba(5, 150, 105, ${alpha.toFixed(3)})`
            : `rgba(167, 243, 208, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-plexus-sphere={variant}
      className={`pointer-events-none block h-full w-full select-none ${className}`}
    />
  );
}