"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/LangProvider";

/** Base timeline end (seconds at speed 1). The visual sequence is defined in src/app/intro.css. */
const SEQUENCE_END = 4.0;
const MAX_WAIT = 10; // never hold visitors longer than this, even on a very slow network
const LOGO = "/brand/jt-mark.svg"; // placeholder monogram, replace with the real logo

/**
 * Brand intro. The markup is server-rendered and the sequence runs in CSS from first paint.
 * An inline script in <head> decides before paint whether it plays (first visit per browser session).
 * This component adds particles, real loading progress, skip, and the exit.
 */
export default function Preloader() {
  const { lang, tr } = useI18n();
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const exitingRef = useRef(false);
  const exitStartRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  /** Seconds elapsed on the base timeline, read from the CSS clock animation. */
  const elapsedBase = useCallback(() => {
    const clock = rootRef.current?.getAnimations?.().find((a) => (a as CSSAnimation).animationName === "an-i-clock");
    const ms = clock && typeof clock.currentTime === "number" ? clock.currentTime : performance.now();
    return ms / 1000 / speedRef.current;
  }, []);

  const exit = useCallback(() => {
    if (exitingRef.current || !rootRef.current) return;
    exitingRef.current = true;
    exitStartRef.current = performance.now();
    const html = document.documentElement;
    const reduced = html.classList.contains("an-intro-reduced");
    rootRef.current.classList.add("an-intro--exit");
    window.setTimeout(() => {
      html.classList.remove("an-intro-active", "an-intro-short", "an-intro-reduced");
      document.getElementById("main")?.removeAttribute("inert");
    }, reduced ? 300 : 600);
    window.setTimeout(() => setDone(true), reduced ? 420 : 1400);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    // If hydration has to re-render <html> (e.g. a host-injected script changed the DOM mid-hydration),
    // React drops the classes set by the head script. Restore them from the saved decision.
    const decided = (window as unknown as { __anIntro?: string }).__anIntro;
    if (decided && !html.classList.contains("an-intro-active")) {
      try {
        if (!sessionStorage.getItem("anIntro")) html.classList.add(...decided.split(" "));
      } catch {}
    }
    if (!html.classList.contains("an-intro-active")) {
      setDone(true);
      return;
    }
    const reduced = html.classList.contains("an-intro-reduced");
    speedRef.current = html.classList.contains("an-intro-short") ? 0.55 : 1;
    try {
      sessionStorage.setItem("anIntro", "1");
      localStorage.setItem("anIntroSeen", String(Date.now()));
    } catch {}
    document.getElementById("main")?.setAttribute("inert", "");

    // ---- real loading progress: fonts + eager images + window load ----
    let pageLoaded = document.readyState === "complete";
    const imgs = Array.from(document.images).filter((i) => i.loading !== "lazy" && !i.closest(".an-intro"));
    let fontsReady = false;
    const update = () => {
      const total = imgs.length + 2;
      const loaded = imgs.filter((i) => i.complete).length + (fontsReady ? 1 : 0) + (pageLoaded ? 1 : 0);
      const p = Math.max(0.04, Math.min(1, loaded / total));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    document.fonts?.ready.then(() => { fontsReady = true; update(); }).catch(() => { fontsReady = true; });
    const onImg = () => update();
    imgs.forEach((i) => { if (!i.complete) { i.addEventListener("load", onImg); i.addEventListener("error", onImg); } });
    const onLoad = () => { pageLoaded = true; update(); };
    window.addEventListener("load", onLoad);
    update();

    // ---- exit: after the sequence, once the page has loaded (never later than MAX_WAIT) ----
    const endAt = reduced ? 0.9 : SEQUENCE_END * speedRef.current;
    const checkEnd = window.setInterval(() => {
      if (exitingRef.current) return;
      const t = elapsedBase() * speedRef.current;
      if ((t >= endAt && (pageLoaded || document.readyState === "complete")) || t >= MAX_WAIT) exit();
    }, 100);

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") exit(); };
    window.addEventListener("keydown", onKey);

    // ---- emerald dust: drifts, gathers around the monogram, then disperses ----
    let raf = 0;
    let removeResize = () => {};
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx && !reduced) {
      const mobile = window.matchMedia("(max-width: 640px)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      const resize = () => {
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);
      removeResize = () => window.removeEventListener("resize", resize);
      const W = () => canvas.clientWidth;
      const H = () => canvas.clientHeight;
      const ps = Array.from({ length: mobile ? 40 : 90 }, () => ({
        x: Math.random() * W(),
        y: Math.random() * H(),
        vx: 0,
        vy: 0,
        a: Math.random() * Math.PI * 2,
        r: 0.55 + Math.random() * 0.55,
        w: (Math.random() * 0.5 + 0.2) * (Math.random() < 0.5 ? 1 : -1),
        size: Math.random() * 1.6 + 0.5,
        tw: Math.random() * Math.PI * 2,
      }));
      const tick = () => {
        const t = elapsedBase();
        const w = W(), h = H();
        const cx = w / 2, cy = h * 0.4;
        const R = Math.min(w * (mobile ? 0.42 : 0.24), 240);
        const exiting = exitingRef.current;
        const exitT = exiting && exitStartRef.current ? (performance.now() - exitStartRef.current) / 1000 : 0;
        const fadeIn = Math.min(1, Math.max(0, (t - 0.2) / 0.8));
        ctx.clearRect(0, 0, w, h);
        for (const p of ps) {
          if (exiting) {
            const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy) || 1;
            p.vx += (dx / d) * 0.1;
            p.vy += (dy / d) * 0.1;
            p.x += p.vx;
            p.y += p.vy;
          } else if (t < 0.6) {
            p.x += Math.sin(p.tw + t) * 0.15;
            p.y -= 0.12;
          } else {
            p.a += p.w * 0.004;
            const tx = cx + Math.cos(p.a) * R * p.r;
            const ty = cy + Math.sin(p.a) * R * p.r * 0.7;
            const pull = Math.min(0.05, 0.01 + (t - 0.6) * 0.01);
            p.x += (tx - p.x) * pull;
            p.y += (ty - p.y) * pull;
          }
          const twinkle = 0.55 + 0.45 * Math.sin(t * 2.2 + p.tw);
          const alpha = fadeIn * twinkle * (exiting ? Math.max(0, 1 - exitT / 0.8) : 1) * 0.85;
          if (alpha <= 0.01) continue;
          ctx.fillStyle = `rgba(31,191,132, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!exiting || exitT < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      removeResize();
      window.clearInterval(checkEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("load", onLoad);
      imgs.forEach((i) => { i.removeEventListener("load", onImg); i.removeEventListener("error", onImg); });
    };
  }, [elapsedBase, exit]);

  if (done) return null;

  return (
    <div ref={rootRef} className="an-intro" role="status" aria-live="polite" aria-label={tr("Loading Jassim Al Hajri Technologies", "جارٍ تحميل جاسم الهاجري للتقنيات")}>
      <div aria-hidden className="an-intro__panel an-intro__panel--top" />
      <div aria-hidden className="an-intro__panel an-intro__panel--bottom" />

      <div className="an-intro__stage">
        <div aria-hidden className="an-intro__light" />
        <canvas ref={canvasRef} aria-hidden className="an-intro__particles" />

        <div className="an-intro__emblem">
          <svg aria-hidden viewBox="0 0 102 102" className="an-intro__ring">
            <defs>
              <linearGradient id="an-ring-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#d4f3e4" />
                <stop offset="0.5" stopColor="#1fbf84" />
                <stop offset="1" stopColor="#0e8a5f" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="51" cy="51" r="50" transform="rotate(-90 51 51)" />
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt={tr("Jassim Al Hajri Technologies monogram", "شعار جاسم الهاجري للتقنيات")} className="an-intro__logo" width={200} height={200} />
          <div aria-hidden className="an-intro__sheen" />
        </div>

        <div className="an-intro__type">
          <p className="an-intro__word">{lang === "ar" ? <><span className="al">جاسم</span> <span className="noor">الهاجري</span></> : <><span className="al">JASSIM</span> <span className="noor">AL HAJRI</span></>}</p>
          <p className="an-intro__sub">
            <span aria-hidden className="an-intro__rule" />
            {tr("TECHNOLOGIES", "للتقنيات")}
            <span aria-hidden className="an-intro__rule an-intro__rule--r" />
          </p>
          <p className="an-intro__doctor"><strong>{tr("Web Design", "تصميم المواقع")}</strong> · {tr("Development", "التطوير")} · {tr("Support", "الدعم")}</p>
        </div>
      </div>

      <div aria-hidden className="an-intro__progress"><span ref={barRef} /></div>
      <div className="an-intro__skip">
        <button type="button" className="an-intro__btn" onClick={exit}>{tr("Skip intro", "تخطي المقدمة")}</button>
      </div>
      <span className="sr-only-live">{tr("Loading the website…", "جارٍ تحميل الموقع…")}</span>
    </div>
  );
}
