"use client";

import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import {
  AFRICA,
  COLORS,
  DOTS,
  EDGES,
  FID,
  LAND,
  MAP_BOX,
  NAIROBI,
  RULE,
  TAGLINE,
  VB_H,
  VB_W,
  VIEWBOX,
} from "@/components/lib/logo-mark";

/**
 * The FID & Co. Africa lockup, drawing itself.
 *
 * The order is the order the logo was built in: the coastline is struck as a
 * single stroke, the silhouette fills behind it, the network lights out of
 * Nairobi hop by hop, then the name is set letter by letter, the rule wipes
 * under it and AFRICA arrives.
 *
 * Every shape here is measured off the artwork (see components/lib/logo-mark.ts),
 * so the thing that animates and the thing that sits still are one drawing.
 *
 * Timing is CSS transitions with the end states assigned from script, never
 * keyframes: both keyframes and requestAnimationFrame are frozen in some
 * embedded webviews, and an intro that never ticks would hold the site behind
 * a half-drawn logo. A settle timer drops the transitions once the reveal is
 * due, so the finished lockup always lands. Under reduced motion nothing
 * travels — the lockup is simply there.
 */

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Hops from Nairobi, breadth-first, so the signal spreads rather than fades. */
function hopDepths(): number[] {
  const adj: number[][] = Array.from({ length: DOTS.length }, () => []);
  for (const [a, b] of EDGES) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const depth = new Array<number>(DOTS.length).fill(-1);
  const q = [NAIROBI];
  depth[NAIROBI] = 0;
  for (let i = 0; i < q.length; i++) {
    const n = q[i];
    for (const m of adj[n]) {
      if (depth[m] === -1) {
        depth[m] = depth[n] + 1;
        q.push(m);
      }
    }
  }
  // An unreachable node (Madagascar carries one) still has to arrive.
  const max = Math.max(...depth);
  return depth.map((d) => (d === -1 ? max : d));
}

/** The wordmark's own box, measured off the glyph geometry so the nav can crop
 *  to "FID & Co. / AFRICA" without a second set of numbers to keep in step.
 *  The tagline is left out: in a 78px header the lockup has to be about 50px
 *  tall, and at that size Insight / Strategy / Impact is a smudge rather than
 *  a line anyone can read. It still sets in the intro and the footer. */
function wordBox(): [number, number, number, number] {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const d of [...FID, ...AFRICA, RULE]) {
    for (const m of d.matchAll(/[ML]\s*(-?[\d.]+)\s+(-?[\d.]+)/g)) {
      const x = Number(m[1]), y = Number(m[2]);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  const pad = 6;
  return [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2];
}

export type LogoMarkParts = "full" | "mark" | "word";

export default function LogoMark({
  parts = "full",
  trigger = "inView",
  delay = 0,
  speed = 1,
  title = "FID & Co. Africa — Insight. Strategy. Impact.",
  className,
  style,
}: {
  /** "mark" draws Africa alone, cropped to the map; "word" draws the
   *  FID & Co. / AFRICA lockup alone, cropped to the type — for the nav. */
  parts?: LogoMarkParts;
  trigger?: "load" | "inView";
  /** seconds before the first stroke */
  delay?: number;
  /** >1 is slower */
  speed?: number;
  title?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const host = useRef<HTMLDivElement>(null);
  const depths = useMemo(hopDepths, []);
  const maxDepth = useMemo(() => Math.max(...depths), [depths]);

  const markOnly = parts === "mark";
  const wordOnly = parts === "word";
  const WORD_BOX = useMemo(wordBox, []);
  const viewBox = markOnly
    ? `${MAP_BOX[0]} ${MAP_BOX[1]} ${MAP_BOX[2]} ${MAP_BOX[3]}`
    : wordOnly
      ? WORD_BOX.join(" ")
      : VIEWBOX;

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    // Windows reports prefers-reduced-motion whenever "Show animations in
    // Windows" is off, which is a display setting rather than a stated
    // preference about the web. ?motion=on plays the full reveal anyway, so
    // the sequence can be reviewed on a machine that has it switched off.
    const forced = window.location.search.includes("motion=on");
    // globals.css crushes every transition to nothing under reduced motion.
    // Bypassing only the check below would leave the delays running against
    // tweens of zero length, which is a pause followed by a pop rather than
    // a reveal — so the stylesheet has to be told as well.
    if (forced) document.documentElement.classList.add("fid-force-motion");
    const reduced =
      !forced && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = el.querySelector("svg");
    if (!svg) return;

    const q = <T extends Element>(sel: string) => Array.from(svg.querySelectorAll<T>(sel));
    const coast = q<SVGPathElement>(".lm-coast");
    const fills = q<SVGPathElement>(".lm-fill");
    const lines = q<SVGLineElement>(".lm-edge");
    const nodes = q<SVGCircleElement>(".lm-node");
    const glyphs = q<SVGPathElement>(".lm-glyph");
    const rule = svg.querySelector<SVGPathElement>(".lm-rule");
    const tag = svg.querySelector<SVGPathElement>(".lm-tagline");

    const all: SVGElement[] = [...coast, ...fills, ...lines, ...nodes, ...glyphs];
    if (rule) all.push(rule);
    if (tag) all.push(tag);

    if (reduced) {
      // No travel. The lockup fades up as one piece and that is the whole show.
      svg.style.transition = "none";
      svg.style.opacity = "0";
    } else {
      for (const n of all) {
        n.style.transition = "none";
      }
      for (const c of [...coast]) {
        c.style.strokeDashoffset = "1";
        c.style.opacity = "1";
      }
      for (const f of fills) f.style.opacity = "0";
      for (const l of lines) l.style.strokeDashoffset = "1";
      for (const n of nodes) {
        n.style.transform = "scale(0)";
        n.style.opacity = "0";
      }
      for (const g of glyphs) {
        g.style.opacity = "0";
        g.style.transform = "translateY(16%) scaleY(0.92)";
      }
      if (rule) rule.style.transform = "scaleX(0)";
      if (tag) tag.style.opacity = "0";
    }

    // ── the score, in seconds ──
    // The phases overlap rather than queue: the fill starts while the coast is
    // still being struck and the network starts before the fill has settled,
    // so the lockup reads as one move arriving instead of four waiting turns.
    const s = (v: number) => v * speed;
    const COAST = s(0.82);
    const FILL_AT = delay + s(0.44);
    const NET_AT = delay + s(0.72);
    const HOP = s(0.03);
    const netEnd = NET_AT + maxDepth * HOP + s(0.38);
    // On its own the wordmark has no coastline or network to wait for, so it
    // sets straight away instead of holding for a map that is not there.
    const FID_AT = wordOnly ? delay : Math.max(delay + s(1.1), netEnd - s(0.6));
    const GLYPH = s(0.055);
    const RULE_AT = FID_AT + FID.length * GLYPH + s(0.06);
    const AFRICA_AT = RULE_AT + s(0.2);
    const TAG_AT = AFRICA_AT + AFRICA.length * s(0.04) + s(0.16);
    const total = (TAG_AT + s(0.8)) * 1000 + 400;

    let played = false;
    let settle = 0;

    const play = () => {
      if (played) return;
      played = true;

      if (reduced) {
        svg.style.transition = `opacity ${0.7 * speed}s ease-out ${delay}s`;
        svg.style.opacity = "1";
        return;
      }

      coast.forEach((c, i) => {
        const d = delay + i * s(0.3);
        c.style.transition = `stroke-dashoffset ${COAST}s ${EASE_OUT} ${d}s`;
        c.style.strokeDashoffset = "0";
      });

      fills.forEach((f, i) => {
        const d = FILL_AT + i * s(0.3);
        f.style.transition = `opacity ${s(0.55)}s ${EASE} ${d}s`;
        f.style.opacity = "1";
      });

      lines.forEach((l) => {
        const hop = Number(l.dataset.hop ?? 0);
        const d = NET_AT + hop * HOP;
        l.style.transition = `stroke-dashoffset ${s(0.4)}s ${EASE_OUT} ${d}s`;
        l.style.strokeDashoffset = "0";
      });

      nodes.forEach((n) => {
        const hop = Number(n.dataset.hop ?? 0);
        const d = NET_AT + hop * HOP + s(0.06);
        n.style.transition =
          `transform ${s(0.42)}s ${EASE} ${d}s, opacity ${s(0.26)}s linear ${d}s`;
        n.style.transform = "scale(1)";
        n.style.opacity = "1";
      });

      if (!markOnly) {
        glyphs.forEach((g) => {
          const set = g.dataset.set;
          const i = Number(g.dataset.i ?? 0);
          const d = set === "africa" ? AFRICA_AT + i * s(0.05) : FID_AT + i * GLYPH;
          g.style.transition =
            `opacity ${s(0.5)}s ${EASE} ${d}s, transform ${s(0.75)}s ${EASE} ${d}s`;
          g.style.opacity = "1";
          g.style.transform = "none";
        });

        if (rule) {
          rule.style.transition = `transform ${s(0.6)}s ${EASE_OUT} ${RULE_AT}s`;
          rule.style.transform = "none";
        }
        if (tag) {
          tag.style.transition = `opacity ${s(0.7)}s ease-out ${TAG_AT}s`;
          tag.style.opacity = "1";
        }
      }

      settle = window.setTimeout(() => {
        svg.style.transition = "none";
        svg.style.opacity = "1";
        for (const n of all) {
          n.style.transition = "none";
          n.style.opacity = "1";
          n.style.transform = "none";
          n.style.strokeDashoffset = "0";
        }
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
      { threshold: 0.2 },
    );
    io.observe(el);
    // Backstop, so a dead observer can never leave a hole where the logo goes.
    const fallback = window.setTimeout(play, 2800);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
      window.clearTimeout(settle);
    };
  }, [trigger, delay, speed, markOnly, wordOnly, maxDepth, depths]);

  return (
    <div ref={host} className={className} style={style}>
      <svg
        viewBox={viewBox}
        role="img"
        aria-label={title}
        style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
      >
        {/* coastline, struck as one stroke */}
        {!wordOnly && LAND.map((d, i) => (
          <path
            key={`c${i}`}
            className="lm-coast"
            d={d}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={markOnly ? 2.4 : 1.8}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* the silhouette, arriving behind it */}
        {!wordOnly && LAND.map((d, i) => (
          <path key={`f${i}`} className="lm-fill" d={d} fill={COLORS.maroon} />
        ))}

        {/* the network, lighting out of Nairobi */}
        {!wordOnly && <g>
          {EDGES.map(([a, b], i) => (
            <line
              key={`e${i}`}
              className="lm-edge"
              data-hop={Math.min(depths[a], depths[b])}
              x1={DOTS[a][0]}
              y1={DOTS[a][1]}
              x2={DOTS[b][0]}
              y2={DOTS[b][1]}
              stroke={COLORS.gold}
              strokeWidth={1.6}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {DOTS.map(([x, y, r], i) => (
            <circle
              key={`n${i}`}
              className="lm-node"
              data-hop={depths[i]}
              cx={x}
              cy={y}
              r={r}
              fill={COLORS.gold}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          ))}
        </g>}

        {!markOnly && (
          <g>
            {FID.map((d, i) => (
              <path
                key={`fid${i}`}
                className="lm-glyph"
                data-set="fid"
                data-i={i}
                d={d}
                fill={COLORS.ink}
                fillRule="evenodd"
                style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
              />
            ))}
            <path
              className="lm-rule"
              d={RULE}
              fill={COLORS.maroon}
              style={{ transformBox: "fill-box", transformOrigin: "left center" }}
            />
            {AFRICA.map((d, i) => (
              <path
                key={`af${i}`}
                className="lm-glyph"
                data-set="africa"
                data-i={i}
                d={d}
                fill={COLORS.gold}
                fillRule="evenodd"
                style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
              />
            ))}
            {!wordOnly && <path className="lm-tagline" d={TAGLINE} fill={COLORS.ink} fillRule="evenodd" />}
          </g>
        )}
      </svg>
    </div>
  );
}

export { VB_W, VB_H };
