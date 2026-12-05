"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Department } from "@/content/departments";

/**
 * The department photograph with its motion layer: a gentle pointer parallax and zoom,
 * a light sweep on hover, and a department-specific light effect (CSS only, see globals.css).
 * The photograph itself is never altered or cropped beyond its focus point.
 */
export default function DepartmentVisual({
  dept,
  sizes,
  className = "",
  priority = false,
  children,
}: {
  dept: Department;
  sizes: string;
  className?: string;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-fx={dept.fx}
      className={`dept-visual relative overflow-hidden bg-navy-900 ${className}`}
      style={{ "--fx-x": `${dept.fxX}%`, "--fx-y": `${dept.fxY}%` } as React.CSSProperties}
    >
      <div className="dept-visual__img absolute inset-0">
        <Image
          src={dept.image.src}
          alt={dept.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          draggable={false}
          className="select-none object-cover"
          style={{ objectPosition: dept.image.focus }}
        />
      </div>
      <span aria-hidden className="dept-fx"><i /><i /><i /></span>
      <span aria-hidden className="dept-sweep" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,12,0.35)_0%,transparent_28%,transparent_72%,rgba(4,16,12,0.25)_100%)]" />
      {children}
    </div>
  );
}
