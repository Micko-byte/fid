"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import FidLogoInline from "@/components/ui/FidLogoInline";

/**
 * Sets the FID & Co. wordmark letter by letter: each glyph lifts from just
 * below its baseline, slightly undersized, and settles into place left to
 * right — the way type is set, rather than a panel sliding off the artwork.
 *
 * The logo is 13 paths, and three of them are counters punched out of the "&"
 * and the "o". Those have to travel with the glyph they belong to or the holes
 * drift loose, so paths are grouped at runtime by whether their boxes overlap
 * horizontally, and each group moves as one letter.
 *
 * Reveals are CSS transitions with end states assigned from script, never
 * keyframes: both keyframes and requestAnimationFrame are frozen in some
 * embedded webviews, and an animation that never ticks would leave the mark
 * stuck on its opening frame. A settle drops the transition once the reveal is
 * due, so the finished wordmark always lands. Under reduced motion nothing
 * travels — the mark simply fades up.
 */

const VARIANTS = {
  maroon: { color: "#750006", counter: "#F5F2EC" },
  dark: { color: "#1C1C1C", counter: "#F5F2EC" },
  light: { color: "#F5F2EC", counter: "#5D0010" },
} as const;

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Group paths into glyphs: a path joins the run it overlaps horizontally.
 *  The artwork carries a few stray paths outside its own viewBox, which never
 *  render — they are dropped here so they do not eat a step of the stagger. */
function groupByGlyph(paths: SVGPathElement[]) {
  const svg = paths[0]?.ownerSVGElement;
  const vb = svg?.viewBox?.baseVal;
  const minX = vb ? vb.x : -Infinity;
  const maxX = vb ? vb.x + vb.width : Infinity;

  const boxed = paths
    .map((el) => {
      let box: DOMRect | null = null;
      try {
        box = el.getBBox();
      } catch {
        box = null;
      }
      return box && box.width > 0 ? { el, x: box.x, right: box.x + box.width } : null;
    })
    .filter((v): v is { el: SVGPathElement; x: number; right: number } => v !== null)
    .filter((v) => v.right > minX && v.x < maxX)
    .sort((a, b) => a.x - b.x);

  const groups: SVGPathElement[][] = [];
  let currentRight = -Infinity;
  for (const item of boxed) {
    if (item.x > currentRight) {
      groups.push([item.el]);
      currentRight = item.right;
    } else {
      groups[groups.length - 1].push(item.el);
      currentRight = Math.max(currentRight, item.right);
    }
  }
  return groups;
}

export default function LogoReveal({
  variant = "maroon",
  trigger = "inView",
  delay = 0,
  duration = 0.9,
  stagger = 0.075,
  style,
  className,
}: {
  variant?: "dark" | "light" | "maroon";
  trigger?: "load" | "inView";
  /** seconds */
  delay?: number;
  duration?: number;
  /** seconds between glyphs */
  stagger?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const paths = useRef<SVGPathElement[]>([]);
  const { color, counter } = VARIANTS[variant];

  useEffect(() => {
    const host = wrap.current;
    const all = paths.current.filter(Boolean);
    if (!host || !all.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = all[0].ownerSVGElement;

    const groups = reduced ? [] : groupByGlyph(all);

    if (reduced) {
      if (svg) {
        svg.style.transition = "none";
        svg.style.opacity = "0";
      }
    } else {
      groups.forEach((g) =>
        g.forEach((p) => {
          p.style.transition = "none";
          p.style.transformBox = "fill-box";
          p.style.transformOrigin = "center bottom";
          p.style.opacity = "0";
          p.style.transform = "translateY(26%) scaleY(0.9)";
        }),
      );
    }

    let played = false;
    let settle = 0;
    const play = () => {
      if (played) return;
      played = true;

      if (reduced) {
        if (svg) {
          svg.style.transition = `opacity ${duration}s ease-out ${delay}s`;
          svg.style.opacity = "1";
        }
      } else {
        groups.forEach((g, i) => {
          const d = delay + i * stagger;
          g.forEach((p) => {
            p.style.transition =
              `opacity ${duration * 0.7}s ${EASE} ${d}s, transform ${duration}s ${EASE} ${d}s`;
            p.style.opacity = "1";
            p.style.transform = "none";
          });
        });
      }

      const total = (delay + duration + groups.length * stagger) * 1000 + 400;
      settle = window.setTimeout(() => {
        if (svg) {
          svg.style.transition = "none";
          svg.style.opacity = "1";
        }
        all.forEach((p) => {
          p.style.transition = "none";
          p.style.opacity = "1";
          p.style.transform = "none";
        });
      }, total);
    };

    if (trigger === "load") {
      const t = window.setTimeout(play, 30);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(settle);
      };
    }

    if (typeof IntersectionObserver === "undefined") {
      play();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(host);
    // Backstop, so a dead observer can never leave a hole where the mark goes.
    const fallback = window.setTimeout(play, 2600);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
      window.clearTimeout(settle);
    };
  }, [trigger, delay, duration, stagger]);

  return (
    <div ref={wrap} className={className} style={style}>
      <FidLogoInline
        color={color}
        counter={counter}
        pathRef={(el, i) => {
          if (el) paths.current[i] = el;
        }}
      />
    </div>
  );
}
