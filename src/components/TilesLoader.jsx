/* eslint-disable */
// Tiles Loader — Originkit

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const RenderTarget = {
  current: () => "preview",
  hasRestrictions: () => false,
  canvas: "canvas",
  export: "export",
  preview: "preview",
  thumbnail: "thumbnail",
};

const ED_HOLD_S = 1.8;
const ED_FADE_S = 0.45;
const ED_SANS = "'Plus Jakarta Sans', Inter, -apple-system, sans-serif";

function edRand(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Simulated load: seeded asset chunks landing at uneven times; reaches 1 at loadS */
function edLoadCurve(seed, loadS) {
  const r = edRand(seed);
  const k = Math.min(1, loadS / 4.4);
  const chunks = [];
  let total = 0;
  for (let i = 0; i < 7; i++) {
    const size = 0.4 + r() * 1.2;
    chunks.push({ size, start: r() * 0.78 * loadS, len: (0.25 + r() * 0.9) * k });
    total += size;
  }
  chunks.push({ size: total * 0.12, start: loadS - 0.45 * k, len: 0.45 * k });
  total *= 1.12;
  return (t) => {
    if (t >= loadS) return 1;
    let p = 0;
    for (const c of chunks) {
      const x = Math.min(1, Math.max(0, (t - c.start) / Math.max(1e-3, c.len)));
      p += c.size * x * x * (3 - 2 * x);
    }
    return Math.min(0.999, p / total);
  };
}

/** Real document load, 0..1. Images and fonts pull it up; window load finishes it */
function edRealLoad() {
  if (typeof document === "undefined") return 1;
  if (document.readyState === "complete") return 1;
  const imgs = document.images;
  let done = 0;
  for (let i = 0; i < imgs.length; i++) if (imgs[i].complete) done++;
  const frac = imgs.length ? done / imgs.length : 1;
  const fonts = document.fonts && document.fonts.status === "loaded" ? 1 : 0;
  return Math.min(0.95, 0.15 + 0.6 * frac + 0.2 * fonts);
}

const edClamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const edSeg = (x, a, b) => edClamp((x - a) / Math.max(1e-6, b - a));
const edOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const edInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const useEdLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useEditorialLoader(rootRef, sceneRef, optsRef) {
  useEdLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onCanvas = RenderTarget.current() === RenderTarget.canvas;
    const reduced =
      typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = root.offsetWidth;
    let h = root.offsetHeight;
    let t = 0;
    let progress = 0;
    let revealAt = -1;
    let finished = false;
    let loadS = 1.8;
    let curve = edLoadCurve(7, 1.8);

    const draw = (dt) => {
      const revealS = reduced ? 0.4 : sceneRef.current.revealS;
      const reveal = revealAt < 0 ? 0 : edClamp((t - revealAt) / revealS);
      const phase = revealAt < 0 ? "loading" : reveal < 1 ? "reveal" : "page";
      try {
        sceneRef.current.frame({ t, dt, progress, reveal, phase, w, h });
      } catch (e) {
        console.error(e);
      }
    };
    const restart = () => {
      loadS = reduced ? 0.6 : Math.max(0.5, optsRef.current.minTime || 1.8);
      curve = edLoadCurve(7, loadS);
      t = 0;
      progress = 0;
      revealAt = -1;
      const s = sceneRef.current;
      s.reset && s.reset();
    };
    restart();
    draw(0);

    const ro = new ResizeObserver(() => {
      w = root.offsetWidth;
      h = root.offsetHeight;
      if (!finished) draw(0);
    });
    ro.observe(root);

    let raf = 0;
    let last = -1;
    const tick = (now) => {
      const dt = last < 0 ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      const revealS = reduced ? 0.4 : sceneRef.current.revealS;
      if (revealAt < 0) {
        const target = curve(t);
        progress = target >= 1 ? 1 : Math.min(target, progress + dt * 2.0);
        if (progress >= 1 && t >= loadS) revealAt = t;
      }
      draw(dt);
      if (revealAt >= 0 && t - revealAt >= revealS) {
        if (onCanvas) {
          if (t - revealAt >= revealS + ED_HOLD_S) {
            restart();
            draw(0);
          }
        } else {
          finished = true;
          root.style.transition = `opacity ${ED_FADE_S}s cubic-bezier(0.16, 1, 0.3, 1)`;
          root.style.opacity = "0";
          root.style.pointerEvents = "none";
          window.setTimeout(() => {
            if (root) root.style.visibility = "hidden";
            optsRef.current.onComplete && optsRef.current.onComplete();
          }, ED_FADE_S * 1000);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
}

const REVEAL_S = 1.4;
const SHORT_SIDE = 7;
const INK_WINDOW = 0.04;

export default function TilesLoader({
  minTime = 2.0,
  font,
  background = "#FAF9F6", // Elegant clean off-white / paper background
  accent = "var(--color-primary-red)",
  onComplete,
  style = {},
}) {
  const [grid, setGrid] = useState({ cols: 11, rows: 7 });
  const { cols, rows } = grid;
  const count = cols * rows;

  const rootRef = useRef(null);
  const tileRefs = useRef([]);
  const paperRefs = useRef([]);
  const countRef = useRef(null);
  const numRef = useRef(null);
  tileRefs.current.length = paperRefs.current.length = count;

  const order = useRef([]);
  if (order.current.length !== count) {
    const r = edRand(count * 7919 + 13);
    order.current = Array.from({ length: count }, () => r() * (1 - INK_WINDOW));
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const fit = () => {
      const w = root.offsetWidth;
      const h = root.offsetHeight;
      if (!w || !h) return;
      const cell = Math.min(w, h) / SHORT_SIDE;
      const next = {
        cols: Math.max(1, Math.round(w / cell)),
        rows: Math.max(1, Math.round(h / cell)),
      };
      setGrid((g) => (g.cols === next.cols && g.rows === next.rows ? g : next));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const optsRef = useRef({ minTime });
  optsRef.current = { minTime, onComplete };
  const sceneRef = useRef({ revealS: REVEAL_S, frame() {} });
  sceneRef.current = {
    revealS: REVEAL_S,
    frame({ t, progress, reveal }) {
      const u = order.current;
      for (let i = 0; i < count; i++) {
        const paper = paperRefs.current[i];
        if (paper) paper.style.opacity = String(1 - edSeg(progress, u[i], u[i] + INK_WINDOW));
        const tile = tileRefs.current[i];
        if (!tile) continue;
        const c = i % cols;
        const r = Math.floor(i / cols);
        const d = 0.5 * (cols > 1 ? c / (cols - 1) : 0) + 0.5 * (rows > 1 ? (rows - 1 - r) / (rows - 1) : 0);
        const e = edInOutCubic(edSeg(reveal, d * 0.55, d * 0.55 + 0.45));
        tile.style.transform = `scale(${1 - e})`;
      }
      const num = numRef.current;
      const digits = String(Math.round(progress * 100));
      if (num && num.textContent !== digits) num.textContent = digits;
      const label = countRef.current;
      if (label) label.style.opacity = String(edOutCubic(edSeg(t, 0.1, 0.8)) * (1 - edSeg(reveal, 0, 0.15)));
    },
  };
  useEditorialLoader(rootRef, sceneRef, optsRef);

  return (
    <div
      ref={rootRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 99999,
        overflow: "hidden",
        containerType: "size",
        isolation: "isolate",
        backgroundColor: background,
        ...style,
      }}
    >
      {Array.from({ length: count }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        return (
          <div
            key={`${cols}x${rows}-${i}`}
            ref={(el) => {
              tileRefs.current[i] = el;
            }}
            style={{
              position: "absolute",
              left: `${(c * 100) / cols}%`,
              top: `${(r * 100) / rows}%`,
              width: `calc(${100 / cols}% + 1px)`,
              height: `calc(${100 / rows}% + 1px)`,
              background: accent,
              transformOrigin: "center center",
            }}
          >
            <div
              ref={(el) => {
                paperRefs.current[i] = el;
              }}
              style={{
                position: "absolute",
                inset: 0,
                background,
              }}
            />
          </div>
        );
      })}

      {/* Difference blend counter so it reads with stunning contrast over both bare & primary-inked tiles */}
      <div
        ref={countRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mixBlendMode: "difference",
          color: "#ffffff",
          pointerEvents: "none",
          whiteSpace: "nowrap",
          fontFamily: font?.fontFamily || ED_SANS,
          fontWeight: font?.fontWeight || 800,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          fontSize: "min(32cqh, 38cqw, 28vh, 34vw)",
          fontVariantNumeric: "tabular-nums",
          opacity: 0,
          userSelect: "none",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "flex-start" }}>
          <span ref={numRef}>0</span>
          <span
            style={{
              fontSize: "0.32em",
              fontWeight: 600,
              fontStyle: "normal",
              marginTop: "0.85em",
              marginLeft: "0.08em",
            }}
          >
            %
          </span>
        </span>
      </div>
    </div>
  );
}
