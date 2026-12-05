"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { sfx } from "@/lib/sfx";

const AUTO_SPEED = 60; // px per second, leftwards
const FRICTION = 2.6; // how quickly a flick settles back to the auto drift (per second)
const MAX_FLICK = 4200; // px per second
const DRAG_THRESHOLD = 6; // px before a press becomes a drag (so taps still click)

export type MomentumTrackHandle = { nudge: (direction: 1 | -1) => void };

/**
 * An endlessly looping horizontal track with physics: continuous drift, mouse drag, finger swipe,
 * fast flicks with momentum and smooth deceleration, horizontal wheel / trackpad, and keyboard focus.
 * Renders its children three times (the outer copies are inert and hidden from assistive tech).
 * One requestAnimationFrame loop, only while on screen. No libraries.
 */
const MomentumTrack = forwardRef<MomentumTrackHandle, { children: React.ReactNode; paused?: boolean; label: string; step?: number }>(
  function MomentumTrack({ children, paused = false, label, step = 340 }, ref) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const s = useRef({
      x: 0, // unbounded offset
      v: -AUTO_SPEED,
      setW: 0,
      dragging: false,
      pressed: false,
      moved: false,
      startX: 0,
      startY: 0,
      lastX: 0,
      samples: [] as { t: number; x: number }[],
      hover: false,
      focus: false,
      paused,
      reduced: false,
      running: false,
      last: 0,
      raf: 0,
      pointerId: -1,
    });

    s.current.paused = paused;

    const render = useCallback(() => {
      const st = s.current;
      const W = st.setW;
      if (!trackRef.current || !W) return;
      const off = (((st.x % W) + W) % W) - W; // (-W, 0]
      trackRef.current.style.transform = `translate3d(${off - W}px,0,0)`;
    }, []);

    const loop = useCallback(
      (t: number) => {
        const st = s.current;
        const dt = Math.min(0.05, (t - (st.last || t)) / 1000);
        st.last = t;
        if (!st.dragging) {
          const target = st.paused || st.hover || st.focus || st.reduced ? 0 : -AUTO_SPEED;
          st.v = target + (st.v - target) * Math.exp(-dt * FRICTION);
          st.x += st.v * dt;
        }
        render();
        st.raf = requestAnimationFrame(loop);
      },
      [render]
    );

    const start = useCallback(() => {
      const st = s.current;
      if (st.running) return;
      st.running = true;
      st.last = 0;
      st.raf = requestAnimationFrame(loop);
    }, [loop]);
    const stop = useCallback(() => {
      const st = s.current;
      st.running = false;
      cancelAnimationFrame(st.raf);
    }, []);

    useImperativeHandle(ref, () => ({
      nudge(direction) {
        // A flick worth roughly one card: distance travelled ≈ v / FRICTION.
        s.current.v = -direction * step * FRICTION + (s.current.v < 0 ? s.current.v * 0.2 : 0);
        sfx.whoosh(0.8, direction);
        start();
      },
    }), [start, step]);

    useEffect(() => {
      const st = s.current;
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr) return;
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMq = () => (st.reduced = mq.matches);
      onMq();
      mq.addEventListener("change", onMq);

      const measure = () => {
        const first = tr.children[0] as HTMLElement | undefined;
        const second = tr.children[1] as HTMLElement | undefined;
        st.setW = first && second ? second.offsetLeft - first.offsetLeft : tr.scrollWidth / 3;
        render();
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(tr);

      const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { rootMargin: "100px" });
      io.observe(vp);
      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVis);

      // Horizontal wheel / trackpad swipes
      const onWheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        st.x -= e.deltaX;
        st.v = -e.deltaX * 6;
      };
      vp.addEventListener("wheel", onWheel, { passive: false });

      return () => {
        mq.removeEventListener("change", onMq);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        vp.removeEventListener("wheel", onWheel);
        stop();
      };
    }, [render, start, stop]);

    const onPointerDown = (e: React.PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const st = s.current;
      st.pressed = true;
      st.moved = false;
      st.startX = st.lastX = e.clientX;
      st.startY = e.clientY;
      st.pointerId = e.pointerId;
      st.samples = [{ t: performance.now(), x: st.x }];
    };
    const onPointerMove = (e: React.PointerEvent) => {
      const st = s.current;
      if (!st.pressed || e.pointerId !== st.pointerId) return;
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      if (!st.dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD || Math.abs(dx) < Math.abs(dy)) {
          if (Math.abs(dy) > DRAG_THRESHOLD * 2) st.pressed = false; // vertical scroll wins
          return;
        }
        st.dragging = true;
        st.moved = true;
        st.v = 0;
        try { viewportRef.current?.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
        viewportRef.current?.classList.add("is-dragging");
      }
      st.x += e.clientX - st.lastX;
      st.lastX = e.clientX;
      const now = performance.now();
      st.samples.push({ t: now, x: st.x });
      while (st.samples.length > 2 && now - st.samples[0].t > 90) st.samples.shift();
      render();
    };
    const endDrag = (e: React.PointerEvent) => {
      const st = s.current;
      if (e.pointerId !== st.pointerId) return;
      st.pressed = false;
      if (!st.dragging) return;
      st.dragging = false;
      viewportRef.current?.classList.remove("is-dragging");
      const a = st.samples[0];
      const b = st.samples[st.samples.length - 1];
      const dt = (b.t - a.t) / 1000;
      const vel = dt > 0.005 ? (b.x - a.x) / dt : 0;
      st.v = Math.max(-MAX_FLICK, Math.min(MAX_FLICK, vel));
      if (Math.abs(st.v) > 300) sfx.whoosh(Math.abs(st.v) / 2500, st.v < 0 ? 1 : -1);
      start();
    };
    // A drag must never also "click" the card under the finger.
    const onClickCapture = (e: React.MouseEvent) => {
      if (s.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        s.current.moved = false;
      }
    };

    // Keyboard: pause while focus is inside, and bring the focused card fully into view.
    const onFocus = (e: React.FocusEvent) => {
      const st = s.current;
      st.focus = true;
      const vp = viewportRef.current;
      const card = (e.target as HTMLElement).closest("[data-card]") as HTMLElement | null;
      if (!vp || !card) return;
      const vr = vp.getBoundingClientRect();
      const cr = card.getBoundingClientRect();
      const pad = 24;
      if (cr.left < vr.left + pad) st.x += vr.left + pad - cr.left;
      else if (cr.right > vr.right - pad) st.x -= cr.right - (vr.right - pad);
      st.v = 0;
      render();
    };
    const onBlur = (e: React.FocusEvent) => {
      if (!viewportRef.current?.contains(e.relatedTarget as Node)) s.current.focus = false;
    };

    return (
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        dir="ltr"
        className="momentum-viewport relative overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") s.current.hover = true; }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") s.current.hover = false; }}
        onClickCapture={onClickCapture}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1, 2].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy !== 1 || undefined} inert={copy !== 1}>
              {children}
            </div>
          ))}
        </div>
      </div>
    );
  }
);

export default MomentumTrack;
