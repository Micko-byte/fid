"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { InstagramLogo } from "@phosphor-icons/react";
import IgCarousel from "@/components/platforms/IgCarousel";

const HANDLE = "fidpr";
const PROFILE = "https://instagram.com/fidpr/";
const BIO = "Strategic communications, brand experience and cultural platforms. Nairobi.";

/**
 * The @fidpr grid, laid out the same way the owned platforms lay theirs out —
 * profile header over a dense square grid. It used to be a fan of five small
 * cards, which showed less of the work than the Suhba page does and read as a
 * different site. IgCarousel does the fetching, the carousel expansion and the
 * breakpoints, so there is one Instagram panel on the site rather than two.
 *
 * Behold setup: behold.so -> connect @fidpr -> copy the JSON feed URL ->
 * add NEXT_PUBLIC_INSTAGRAM_FEED_URL=... to .env.local / Vercel env.
 */

// Shown until the live feed answers.
const FALLBACK = [
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/tribe-vibe",
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/lc-waikiki-influencer",
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/kansai-gor-mahia",
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/utamaduni-day",
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/africa-forum-displacement",
  "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/cultural-festival",
];

export default function InstagramFeed() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Use `||` (not `??`) so a blank Vercel env var also falls back to the live
  // @fidpr Behold feed — an empty string would otherwise skip the fetch.
  const feedUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_FEED_URL || "https://feeds.behold.so/yZp6UeHFmPs6YRRfXoGV";

  return (
    <section style={{ backgroundColor: "#f5f2ec", paddingTop: "clamp(5rem,10vw,9rem)", paddingBottom: "clamp(5rem,10vw,9rem)" }}>
      <div ref={ref} style={{ maxWidth: "1320px", margin: "0 auto", paddingLeft: "clamp(1.5rem,5vw,6rem)", paddingRight: "clamp(1.5rem,5vw,6rem)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", marginBottom: "clamp(2rem,4vw,3rem)" }}>
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.28em", textTransform: "uppercase", color: "#750006" }}
            >
              <span style={{ width: "26px", height: "1px", background: "#750006", opacity: 0.6 }} />
              On the grid
            </motion.span>
            <motion.h2
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
              animate={inView ? { clipPath: "inset(0 0 0% 0)", opacity: 1 } : {}}
              transition={{ duration: 1.0, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(1.8rem,3.6vw,2.8rem)", color: "#1c1c1c", marginTop: "0.7rem", letterSpacing: "-0.01em" }}
            >
              Follow the work in motion.
            </motion.h2>
          </div>

          <a
            href={PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Follow"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", backgroundColor: "#750006", color: "#fff", padding: "0.8rem 1.4rem", fontFamily: "var(--font-body)", fontSize: "0.74rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, textDecoration: "none", borderRadius: "2px", transition: "background 0.25s" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#8a0007")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#750006")}
          >
            <InstagramLogo size={18} weight="fill" /> @{HANDLE}
          </a>
        </div>

        <IgCarousel
          href={PROFILE}
          accent="#750006"
          feedUrl={feedUrl}
          photos={FALLBACK}
          bio={BIO}
          maxWidth="100%"
        />
        <style>{`
          /* The home grid is the widest on the site, so it runs full width
             rather than the 1080px the in-hero platform grids are capped at. */
          .ig-grid { gap: clamp(0.6rem, 1.1vw, 1rem) !important; }
        `}</style>
      </div>
    </section>
  );
}
