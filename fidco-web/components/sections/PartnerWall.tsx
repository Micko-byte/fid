"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PartnerEntry } from "@/components/lib/partners";
import { LIGHT_INK_LOGOS } from "@/components/lib/logo-polarity";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The partner wall: one continuous grid of every mark, no section breaks.
 *
 * The movement is in the arrival, not in a loop. Tiles settle in a diagonal
 * sweep — the delay is driven by row + column rather than index, so the wall
 * comes in as a wave across the grid instead of a line reading left to right.
 * It plays once; a wall that keeps moving competes with the logos on it.
 */
export default function PartnerWall({
  entries,
  columns = 6,
}: {
  entries: PartnerEntry[];
  /** Widest-breakpoint column count, used to work out the diagonal delay. */
  columns?: number;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <ul className="pwall" ref={ref}>
        {entries.map((e, i) => {
          const row = Math.floor(i / columns);
          const col = i % columns;
          return (
            <motion.li
              key={e.name}
              className="pwall-cell"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.62,
                ease: EASE,
                delay: (row + col) * 0.045,
              }}
            >
              <div
                className={
                  e.logo && LIGHT_INK_LOGOS.has(e.logo)
                    ? "pwall-mark pwall-mark-dark"
                    : "pwall-mark"
                }
              >
                {e.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={e.logo} alt={`${e.name} logo`} loading="lazy" />
                ) : (
                  <span className="pwall-word">{e.name}</span>
                )}
              </div>
              <span className="pwall-role">{e.role}</span>
            </motion.li>
          );
        })}
      </ul>

      <style>{`
        .pwall {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(${columns}, 1fr);
          /* Dividers are drawn on the cells, not as a coloured gap: a partial
             last row would leave the gap colour showing as an empty block
             where the next logo would have gone. */
          border-top: 1px solid rgba(117,0,6,0.14);
          border-left: 1px solid rgba(117,0,6,0.14);
        }
        .pwall-cell {
          border-right: 1px solid rgba(117,0,6,0.14);
          border-bottom: 1px solid rgba(117,0,6,0.14);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.7rem;
          padding: clamp(1.3rem, 2.6vw, 2rem) 1rem;
          text-align: center;
          min-height: 148px;
          transition: background-color 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .pwall-cell:hover {
          background: rgba(117,0,6,0.035);
        }
        .pwall-mark {
          height: 52px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pwall-mark img {
          max-height: 100%;
          max-width: 148px;
          width: auto;
          object-fit: contain;
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
        }
        /* White-ink logos are drawn for dark backgrounds and disappear on the
           cream. They get the chip they were designed against rather than a
           filter — inverting a logo changes a brand's colours, which is the
           one thing a partner wall must not do. */
        .pwall-mark-dark {
          background: #1c1c1c;
          border-radius: 6px;
          padding: 0.55rem 0.8rem;
          height: 56px;
          width: auto;
          max-width: 100%;
          align-self: center;
        }
        .pwall-mark-dark img { max-width: 124px; }
        .pwall-cell:hover .pwall-mark img { transform: scale(1.06); }
        .pwall-word {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: #750006;
          opacity: 0.9;
        }
        .pwall-role {
          font-family: var(--font-body);
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(28,28,28,0.42);
          line-height: 1.5;
        }
        @media (max-width: 1100px) { .pwall { grid-template-columns: repeat(4, 1fr); } }
        @media (max-width: 760px)  { .pwall { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 520px) {
          .pwall { grid-template-columns: repeat(2, 1fr); }
          .pwall-cell { min-height: 124px; padding: 1.1rem 0.7rem; }
          .pwall-mark { height: 40px; }
          .pwall-word { font-size: 0.84rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          html:not(.fid-force-motion) .pwall-cell, html:not(.fid-force-motion) .pwall-mark img{ transition: none; }
        }
      `}</style>
    </>
  );
}
