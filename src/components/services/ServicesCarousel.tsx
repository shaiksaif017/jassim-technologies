"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSite, type Service } from "@/content/site";
import { useI18n } from "@/i18n/LangProvider";
import { ArrowIcon } from "../ui/Icons";
import SoundToggle from "../ui/SoundToggle";
import { sfx } from "@/lib/sfx";

const N = getSite("en").services.length;
const STEP = 360 / N;
const AUTOPLAY_MS = 2200;
const RESUME_AFTER_MS = 4000;

/**
 * Phone layout for the services: the eight treatments sit on a slowly turning 3D ring of liquid-glass
 * cards over moving navy-and-gold "liquid". It advances one card at a time; swipe, tap or use the arrows.
 */
export default function ServicesCarousel({ onOpen, className = "" }: { onOpen: (s: Service) => void; className?: string }) {
  const { lang, tr } = useI18n();
  const { services } = getSite(lang);
  const [index, setIndex] = useState(0); // unbounded, so the ring always turns the short way and never "rewinds"
  const [radius, setRadius] = useState(250);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const visible = useRef(false);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const front = ((index % N) + N) % N;

  const go = useCallback((delta: number, user = true) => {
    if (user) pausedUntil.current = Date.now() + RESUME_AFTER_MS;
    if (delta) sfx.whoosh(user ? Math.min(1, 0.75 + Math.abs(delta) * 0.1) : 0.45, delta > 0 ? 1 : -1);
    setIndex((i) => i + delta);
  }, []);
  const goTo = (target: number) => {
    let d = target - front;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    go(d);
  };

  // Ring radius from the card width, so the cards just touch at any phone width.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const card = el.querySelector<HTMLElement>(".lq-card");
      const w = card?.offsetWidth ?? 190;
      setRadius(Math.round(w / 2 / Math.tan(Math.PI / N) + 18));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Autoplay: only while on screen, tab visible, no dialog open, no recent interaction, motion allowed.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const t = window.setInterval(() => {
      if (!visible.current || document.hidden || reduced.matches) return;
      if (Date.now() < pausedUntil.current) return;
      if (document.querySelector("dialog[open]") || document.documentElement.classList.contains("an-intro-active")) return;
      go(1, false);
    }, AUTOPLAY_MS);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, [go]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
    pausedUntil.current = Date.now() + RESUME_AFTER_MS;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d && Math.abs(e.clientX - d.x) > 10 && Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y)) d.moved = true;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d?.moved) {
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 35) go(dx < 0 ? 1 : -1);
    }
  };
  const onCardClick = (i: number) => {
    if (drag.current?.moved) { drag.current = null; return; }
    drag.current = null;
    if (i === front) { sfx.select(); onOpen(services[i]); }
    else goTo(i);
  };

  const active = services[front];

  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label={tr("Our services", "خدماتنا")} dir="ltr">
      <div
        ref={stageRef}
        className="lq-stage relative overflow-hidden rounded-[32px] bg-navy-950"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {/* Liquid: soft navy and gold masses that slowly flow behind the glass */}
        <div aria-hidden className="lq-liquid">
          <span className="lq-blob lq-blob--gold" />
          <span className="lq-blob lq-blob--navy" />
          <span className="lq-blob lq-blob--light" />
        </div>
        <div aria-hidden className="lq-halo" />
        <SoundToggle tone="light" className="absolute right-3 top-3 z-20 bg-navy-950/40 backdrop-blur-sm" />

        <div className="lq-scene">
          <div className="lq-ring" style={{ transform: `translateZ(${-radius}px) rotateY(${-index * STEP}deg)` }}>
            {services.map((s, i) => {
              let dist = Math.abs(i - front);
              dist = Math.min(dist, N - dist);
              const isFront = i === front;
              return (
                <button
                  key={s.slug}
                  type="button"
                  className={`lq-card ${isFront ? "is-front" : ""}`}
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`, opacity: isFront ? 1 : dist === 1 ? 0.6 : 0.25 }}
                  onClick={() => onCardClick(i)}
                  tabIndex={isFront ? 0 : -1}
                  aria-hidden={!isFront}
                  aria-label={isFront ? tr(`${s.name}: view details`, `${s.name}: عرض التفاصيل`) : undefined}
                  aria-haspopup={isFront ? "dialog" : undefined}
                >
                  <span aria-hidden className="lq-card__border" />
                  <span aria-hidden className="lq-card__gloss" />
                  {isFront && <span aria-hidden key={index} className="lq-card__sheen" />}
                  <span className="lq-card__img">
                    <Image src={s.image} alt="" fill sizes="200px" className="rounded-2xl object-contain" />
                  </span>
                  <span className="lq-card__num">{String(i + 1).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Caption for the card in front */}
        <div className="relative z-10 px-6 pb-7 text-center">
          <p key={front} className="lq-caption" aria-live="polite" dir={lang === "ar" ? "rtl" : "ltr"}>
            <span className="block font-[family-name:var(--an-font-display)] text-[1.35rem] font-semibold leading-tight text-ivory">{active.name}</span>
            <span className="mt-1.5 block text-sm text-ivory/70">{active.short}</span>
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={tr("Previous service", "الخدمة السابقة")} className="lq-arrow"><ArrowIcon className="h-4 w-4 rotate-180" /></button>
            <button type="button" onClick={() => { sfx.select(); onOpen(active); }} className="btn btn-gold btn-sm">{tr("View details", "عرض التفاصيل")}</button>
            <button type="button" onClick={() => go(1)} aria-label={tr("Next service", "الخدمة التالية")} className="lq-arrow"><ArrowIcon className="h-4 w-4" /></button>
          </div>
          <div className="mt-5 flex justify-center gap-1.5" role="group" aria-label={tr("Choose a service", "اختر خدمة")}>
            {services.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={s.name}
                aria-current={i === front ? "true" : undefined}
                className="flex h-6 items-center justify-center px-0.5"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === front ? "w-6 bg-gold-light" : "w-1.5 bg-ivory/30"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
