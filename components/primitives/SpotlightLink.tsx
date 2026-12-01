"use client";
import Link from "next/link";
import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Sets local --mx/--my (cursor position within the element, as a %) so the
 * `.spotlight-card` brass glow can follow the pointer. Fires only while the
 * element is hovered — no global listeners, no per-card style injection.
 */
export function spotlightMove(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty(
    "--mx",
    `${((e.clientX - r.left) / r.width) * 100}%`,
  );
  e.currentTarget.style.setProperty(
    "--my",
    `${((e.clientY - r.top) / r.height) * 100}%`,
  );
}

/** A Next <Link> card that carries the brass spotlight glow on its border. */
export function SpotlightLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onPointerMove={spotlightMove}
      className={cn("spotlight-card", className)}
    />
  );
}
