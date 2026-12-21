"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PlexusGeodesicSphere } from "./PlexusGeodesicSphere";

export function ScrollProgressRibbon() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 h-[3px] w-full bg-slate-900/40"
    >
      <div
        className="h-full bg-gradient-to-r from-emerald-500 via-emerald-300 to-lime-300 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transform transition-all duration-700 ease-out ${
        visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-7 scale-[0.985] opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="plexus-sphere-backdrop relative min-h-[70vh] overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 z-[1] h-screen w-screen opacity-65">
        <PlexusGeodesicSphere variant="background" className="h-full w-full" />
      </div>
      <div className="relative z-10 animate-page-enter">{children}</div>
    </div>
  );
}

export function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200/70 bg-emerald-400 text-lg font-bold text-slate-950 shadow-xl shadow-emerald-950/60 transition hover:-translate-y-1 hover:bg-emerald-300"
    >
      ↑
    </button>
  );
}