"use client";

import BrandBackdrop, { seededPatternStyle } from "@/components/graphics/BrandBackdrop";
import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, House } from "@phosphor-icons/react";
import Footer from "@/components/Footer";
import { getPlatformsForWorkSector, getProjectsForWorkSector, getWorkSectorMeta, type WorkSectorSlug } from "@/components/lib/work-sectors";
import { projectGalleryImages } from "@/lib/work-gallery";
import PressLinks from "@/components/articles/PressLinks";
import { STOCK } from "@/lib/stock-photos";

/* Projects with no photos of their own used to all fall back to meta.cover, so
   several panels in a sector showed the *same* picture as you scrolled (Luxury
   Body Spa and RukyBeau, for one). Each sector gets a pool of topic-appropriate
   stock so those panels can be filled with distinct images instead. */
const SECTOR_STOCK: Partial<Record<WorkSectorSlug, string[]>> = {
  lifestyle: (STOCK.beauty ?? []).map((s) => s.src),
  hospitality: (STOCK.hospitality ?? []).map((s) => s.src),
  government: (STOCK.government ?? []).map((s) => s.src),
  corporate: (STOCK.corporate ?? []).map((s) => s.src),
  finance: (STOCK.corporate ?? []).map((s) => s.src),
  "retail-fashion": (STOCK.digital ?? []).map((s) => s.src),
  healthcare: (STOCK.about ?? []).map((s) => s.src),
  "social-impact": (STOCK.pressConf ?? []).map((s) => s.src),
  "sports-tourism": (STOCK.experiential ?? []).map((s) => s.src),
  "culture-entertainment": (STOCK.experiential ?? []).map((s) => s.src),
  "owned-ips": (STOCK.experiential ?? []).map((s) => s.src),
};

/* Guarantee every panel in a sector shows a different image. */
function dedupeEntryImages(list: Entry[], sector: WorkSectorSlug): Entry[] {
  const pool = SECTOR_STOCK[sector] ?? [];
  const used = new Set<string>();
  let p = 0;
  return list.map((e) => {
    if (e.image && !used.has(e.image)) {
      used.add(e.image);
      return e;
    }
    while (p < pool.length && used.has(pool[p])) p += 1;
    const replacement = pool[p];
    if (!replacement) return e; // nothing left to swap in — keep as-is
    used.add(replacement);
    return { ...e, image: replacement };
  });
}

// Press campaigns that belong to each sector page.
// Thrive Hospitality venues — each gets its own panel with its own identity.
const cld = (id: string) => `https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/${id}`;
const seq = (dir: string, prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/photos/projects/${dir}/${prefix}-${String(i + 1).padStart(2, "0")}.jpg`);

const GLAM_GALLERY = [...seq("glam-hotel", "glam-h", 8), cld("glam-rooftop-01")];
// Café NBO: the two venue interiors already on Cloudinary + the launch shoot.
const CAFENBO_GALLERY = [cld("cafenbo-01"), cld("cafenbo-02"), ...seq("cafe-nbo", "cafenbo-l", 8)];
// Kingfisher Nest: the Drive folder is The Perch launch — The Perch is its restaurant.
// The Perch relaunch album — people rather than the empty-room shots
// Farida objected to on the call.
// Chaii Republic launch at Social 8, from the fidpr.ke case-study page.
const CHAII_GALLERY = Array.from({ length: 18 }, (_, i) => cld(`chr-${String(i + 1).padStart(2, "0")}`));
const PERCH_GALLERY = Array.from({ length: 24 }, (_, i) => cld(`prch-${String(i + 1).padStart(2, "0")}`));
const KINGFISHER_GALLERY = [cld("kingfisher-01"), cld("kingfisher-02"), ...PERCH_GALLERY, ...seq("kingfisher", "kingfisher-p", 8)];

const THRIVE_VENUES: Record<string, { logo?: string; logoDark?: boolean; image: string; inset?: string; gallery?: string[] }> = {
  "Café NBO": { logo: "/logos/cafe-nbo.png", image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/cafenbo-01", inset: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/cafenbo-02", gallery: CAFENBO_GALLERY },
  "Glam Hotel – Westlands": { logo: "/logos/thrive-hospitality.png", image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/glam-hotel", inset: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/glam-rooftop-01", gallery: GLAM_GALLERY },
  "Social 8": { logo: "/logos/social8.png", image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/social8-01" },
  "Chaii Republic": { logo: "/logos/chaii-republic.png", image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/chaii-02", inset: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/chaii-03", gallery: CHAII_GALLERY },
  "Kingfisher Nest Hotel": { logo: "/logos/kingfisher-nest.png", image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/kingfisher-01", inset: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/kingfisher-02", gallery: KINGFISHER_GALLERY },
};

const SECTOR_PRESS: Partial<Record<WorkSectorSlug, string[]>> = {
  hospitality: ["chaii-republic", "cafe-nbo", "glam-hotel", "the-perch"],
  "owned-ips": ["suhba-series"],
  lifestyle: ["allso-beauty"],
};

const EASE = [0.16, 1, 0.3, 1] as const;

function toSrc(src: string) {
  if (src.startsWith("http") || src.startsWith("/")) return src;
  return `/${src.replace(/^public\//, "")}`;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function projectImages(slug: string) {
  return projectGalleryImages[slug] ?? [];
}

type Entry = {
  key: string;
  slug: string;
  title: string;
  eyebrow: string;
  years?: string;
  body: string;
  bullets: string[];
  image: string;
  inset?: string;
  logo?: string;
  logoDark?: boolean;
  href?: string;
  caseStudyHref?: string;
  gallery: string[];
};

/* Full-screen gallery — opens as a grid album (Farida's brief: "in a form of a
   grid instead of swiping… all of them there"). Click any photo to zoom it to a
   full view with prev/next; back returns to the grid. */
function Lightbox({ images, title, start, onClose }: { images: string[]; title: string; start: number; onClose: () => void }) {
  const [zoom, setZoom] = useState<number | null>(start); // opens zoomed at the clicked photo; "All photos" drops to the grid
  const prev = useCallback(() => setZoom((n) => (n === null ? n : (n - 1 + images.length) % images.length)), [images.length]);
  const next = useCallback(() => setZoom((n) => (n === null ? n : (n + 1) % images.length)), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (zoom !== null) setZoom(null); else onClose(); }
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose, prev, next, zoom]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
      className="lb-root"
      role="dialog" aria-modal="true" aria-label={`${title} gallery`}
    >
      <div aria-hidden className="lb-pattern brand-pattern-light" />
      <div aria-hidden className="lb-glow" />

      {/* header rail — title, count, close */}
      <div className="lb-head">
        <div>
          <span className="lb-title">{title}</span>
          <span className="lb-count">{images.length} photo{images.length === 1 ? "" : "s"}</span>
        </div>
        <button onClick={onClose} aria-label="Close gallery" className="lb-close"><X size={17} weight="bold" /></button>
      </div>

      {/* GRID ALBUM */}
      <div className="lb-grid" role="list">
        {images.map((src, idx) => (
          <motion.button
            key={idx} type="button" role="listitem" onClick={() => setZoom(idx)} aria-label={`View photo ${idx + 1}`}
            className="lb-tile"
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: Math.min(idx, 12) * 0.035, ease: EASE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${title} — photo ${idx + 1}`} loading={idx < 6 ? "eager" : "lazy"} />
          </motion.button>
        ))}
      </div>

      {/* ZOOM — single full view over the grid */}
      {zoom !== null && (
        <div className="lb-zoom" onClick={() => setZoom(null)}>
          <button onClick={(e) => { e.stopPropagation(); setZoom(null); }} aria-label="Back to grid" className="lb-back">
            <ArrowLeft size={16} weight="bold" /> All photos
          </button>
          {images.length > 1 && <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="lb-nav lb-nav-prev"><ArrowLeft size={19} weight="bold" /></button>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            key={zoom} src={images[zoom]} alt={`${title} — photo ${zoom + 1}`} onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease: EASE }}
            className="lb-zoom-img"
          />
          {images.length > 1 && <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="lb-nav lb-nav-next"><ArrowRight size={19} weight="bold" /></button>}
          <span className="lb-zoom-count">{String(zoom + 1).padStart(2, "0")} <em>/</em> {String(images.length).padStart(2, "0")}</span>
        </div>
      )}

      <style>{`
        .lb-root { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; background: #260000; overflow: hidden; }
        .lb-pattern { position: absolute; inset: 0; opacity: 0.5; pointer-events: none; }
        .lb-glow { position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(ellipse 55% 55% at 88% 6%, rgba(217,128,56,0.15) 0%, transparent 58%), radial-gradient(ellipse 45% 45% at 5% 98%, rgba(117,0,6,0.42) 0%, transparent 55%); }

        .lb-head {
          position: relative; z-index: 3; flex: 0 0 auto;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          padding: clamp(1.1rem,3vw,1.8rem) clamp(1.2rem,4vw,2.6rem);
          border-bottom: 1px solid rgba(245,242,236,0.12);
        }
        .lb-title { font-family: var(--font-heading); font-weight: 700; font-size: clamp(1.1rem,2.2vw,1.6rem); letter-spacing: -0.01em; color: #f5f2ec; }
        .lb-count { font-family: var(--font-body); font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase; color: #d98038; font-weight: 700; margin-left: 0.9rem; }
        .lb-close { flex-shrink: 0; width: 42px; height: 42px; border-radius: 999px; cursor: pointer;
          border: 1px solid rgba(245,242,236,0.28); background: rgba(245,242,236,0.06); color: #f5f2ec;
          display: flex; align-items: center; justify-content: center; transition: background 0.25s, border-color 0.25s; }
        .lb-close:hover { background: #750006; border-color: #750006; }

        .lb-grid {
          position: relative; z-index: 2; flex: 1; min-height: 0; overflow-y: auto;
          display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(0.5rem,1.2vw,1rem);
          padding: clamp(1rem,3vw,2rem) clamp(1.2rem,4vw,2.6rem) clamp(2rem,5vw,3.5rem);
          align-content: start;
        }
        .lb-tile {
          position: relative; padding: 0; border: none; cursor: pointer; background: #1c1208;
          aspect-ratio: 4/3; border-radius: 8px; overflow: hidden;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3); transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s;
        }
        .lb-tile img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.16,1,0.3,1), filter 0.4s; filter: saturate(0.96); }
        .lb-tile:hover { transform: translateY(-4px); box-shadow: 0 18px 46px rgba(0,0,0,0.45); }
        .lb-tile:hover img { transform: scale(1.06); filter: saturate(1.05); }
        .lb-tile::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 1px rgba(245,242,236,0.08); border-radius: 8px; pointer-events: none; }

        .lb-zoom {
          position: absolute; inset: 0; z-index: 5; display: flex; align-items: center; justify-content: center;
          gap: clamp(0.5rem,2vw,1.5rem); padding: clamp(3.5rem,8vh,5.5rem) clamp(1rem,5vw,4.5rem);
          background: rgba(18,8,4,0.94); backdrop-filter: blur(8px);
        }
        .lb-zoom-img { max-width: 100%; max-height: 78vh; object-fit: contain; border-radius: 3px; box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,242,236,0.08); }
        .lb-back {
          position: absolute; top: clamp(1rem,2.5vw,1.7rem); left: clamp(1rem,4vw,2.4rem); z-index: 6;
          display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer;
          font-family: var(--font-body); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
          color: #f5f2ec; background: rgba(245,242,236,0.08); border: 1px solid rgba(245,242,236,0.24);
          border-radius: 999px; padding: 0.6rem 1.1rem; transition: background 0.25s, border-color 0.25s;
        }
        .lb-back:hover { background: #750006; border-color: #750006; }
        .lb-nav { flex-shrink: 0; width: clamp(42px,4.5vw,52px); height: clamp(42px,4.5vw,52px); border-radius: 999px; cursor: pointer;
          border: 1px solid rgba(245,242,236,0.22); background: rgba(38,0,0,0.4); color: #f5f2ec;
          display: flex; align-items: center; justify-content: center; backdrop-filter: blur(6px); transition: background 0.25s, border-color 0.25s; }
        .lb-nav:hover { background: #750006; border-color: #750006; }
        .lb-nav-prev { position: absolute; left: clamp(0.5rem,2vw,1.6rem); top: 50%; transform: translateY(-50%); }
        .lb-nav-next { position: absolute; right: clamp(0.5rem,2vw,1.6rem); top: 50%; transform: translateY(-50%); }
        .lb-zoom-count { position: absolute; bottom: clamp(1rem,3vh,2rem); left: 50%; transform: translateX(-50%);
          font-family: var(--font-body); font-size: 0.78rem; letter-spacing: 0.18em; color: rgba(245,242,236,0.7); font-weight: 700; }
        .lb-zoom-count em { font-style: normal; color: #d98038; margin: 0 0.15em; }

        @media (max-width: 900px) { .lb-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 560px) { .lb-grid { grid-template-columns: repeat(2, 1fr); } .lb-zoom-img { max-height: 66vh; } .lb-nav { display: none; } }
      `}</style>
    </motion.div>
  );
}

/* One scrolling editorial panel — reports itself active when centred */
function Panel({
  entry,
  i,
  accent,
  onActive,
  onOpenGallery,
}: {
  entry: Entry;
  i: number;
  accent: string;
  onActive: (i: number) => void;
  onOpenGallery: (images: string[], title: string, start?: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });

  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  const logoBadge = entry.logo ? (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0.85rem 1.2rem",
        borderRadius: "16px",
        background: entry.logoDark ? "#1c1c1c" : "#fff",
        border: "1px solid rgba(28,28,28,0.08)",
        marginTop: "1.8rem",
        boxShadow: "0 10px 30px rgba(38,0,0,0.07)",
      }}
    >
      <img src={entry.logo} alt={`${entry.title} logo`} loading="lazy" style={{ height: "46px", maxWidth: "180px", objectFit: "contain" }} />
    </span>
  ) : null;

  return (
    <div
      ref={ref}
      id={`wsp-panel-${entry.key}`}
      className="wsp-panel"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "clamp(4rem,10vh,7rem) clamp(1.5rem,4.5vw,4rem)",
        // Each work starts on its own patterned ground — the page-level
        // backdrop is painted over by these panels, so the pattern is blended
        // into the panel colour instead.
        backgroundColor: i % 2 ? "#efe8dc" : "#f5f2ec",
        ...seededPatternStyle(entry.key),
        position: "relative",
      }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        style={{ fontFamily: "var(--font-body)", fontSize: "0.68rem", letterSpacing: "0.26em", color: "rgba(28,28,28,0.45)", fontWeight: 600 }}
      >
        ({String(i + 1).padStart(2, "0")})
      </motion.span>

      {/* mobile-only main image (the sticky pane hides on small screens) */}

      {entry.logo && entry.href ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          <Link href={entry.href} aria-label={`Open ${entry.title}`} style={{ textDecoration: "none", display: "inline-block" }}>
            {logoBadge}
          </Link>
        </motion.div>
      ) : entry.logo ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          {logoBadge}
        </motion.div>
      ) : null}

      <motion.h3
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: EASE }}
        style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.9rem,3.6vw,3.2rem)", lineHeight: 1.04, letterSpacing: "-0.015em", color: "#1c1c1c", margin: "1.6rem 0 0", maxWidth: "18ch", textTransform: "uppercase" }}
      >
        {entry.title}
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.12 }}
        style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", color: accent, fontWeight: 700, margin: "1rem 0 0" }}
      >
        {entry.eyebrow}
        {entry.years ? ` · ${entry.years}` : ""}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
        style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", lineHeight: 1.8, color: entry.slug === "national-minorities-day" ? "#1c1c1c" : "rgba(28,28,28,0.72)", maxWidth: "52ch", margin: "1.8rem 0 0" }}
      >
        {entry.body}
      </motion.p>

      {entry.bullets.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", letterSpacing: "0.08em", lineHeight: 2, color: "rgba(28,28,28,0.5)", maxWidth: "56ch", margin: "1.6rem 0 0", textTransform: "uppercase" }}
        >
          {entry.bullets.slice(0, 4).join("  ·  ")}
        </motion.p>
      )}

      {/* Lead image, then the photo grid — the Suhba pattern: heading first,
          then the images, full width. */}
      <img src={entry.image} alt={entry.title} loading="lazy" className="wsp-inline-img" style={{ display: "none", width: "100%", maxWidth: "1040px", aspectRatio: "16/9", objectFit: "cover", borderRadius: "14px", margin: "2.2rem 0 0" }} />

      {/* Inline photo grid — arranged like the reference (fidpr.ke/medigah): all
          photos laid out in a 3-up grid on the page, each opening the lightbox. */}
      {entry.gallery.length >= 2 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="wsp-gallery-grid"
          style={{ marginTop: "1.4rem", width: "100%", maxWidth: "1040px" }}
        >
          {entry.gallery.map((src, gi) => (
            <button
              key={src + gi}
              type="button"
              onClick={() => onOpenGallery(entry.gallery, entry.title, gi)}
              aria-label={`${entry.title} — open photo ${gi + 1}`}
              className="wsp-gallery-tile"
              style={{ ["--accent" as string]: accent }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${entry.title} — photo ${gi + 1}`} loading={gi < 3 ? "eager" : "lazy"} />
            </button>
          ))}
        </motion.div>
      ) : entry.inset ? (
        <motion.img
          src={entry.inset}
          alt=""
          loading="lazy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          style={{ width: "min(240px, 52vw)", aspectRatio: "1/1", objectFit: "cover", borderRadius: "6px", marginTop: "1.8rem", boxShadow: "0 18px 50px rgba(38,0,0,0.14)" }}
        />
      ) : null}

      {entry.caseStudyHref ? (
        <Link
          href={entry.caseStudyHref}
          className="wsp-case-study-link"
          aria-label={`Open ${entry.title} case study`}
        >
          Open case study <ArrowUpRight size={15} weight="bold" />
        </Link>
      ) : null}

      <style>{`
        .wsp-gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(0.4rem, 1vw, 0.7rem); }
        .wsp-case-study-link {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          margin-top: 1.4rem; padding: 0.85rem 1.25rem; border-radius: 999px;
          background: #750006; color: #f5f2ec; text-decoration: none;
          font: 700 0.68rem/1 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .wsp-case-study-link:hover { background: #520004; transform: translateY(-2px); }
        .wsp-gallery-tile {
          position: relative; padding: 0; border: none; cursor: pointer; background: #e8e0d8;
          aspect-ratio: 1/1; border-radius: 6px; overflow: hidden; box-shadow: 0 8px 22px rgba(38,0,0,0.1);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s;
        }
        .wsp-gallery-tile img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.16,1,0.3,1); }
        .wsp-gallery-tile::after { content: ""; position: absolute; inset: 0; border-radius: 6px; box-shadow: inset 0 0 0 0 var(--accent); transition: box-shadow 0.3s; }
        .wsp-gallery-tile:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(38,0,0,0.2); }
        .wsp-gallery-tile:hover img { transform: scale(1.07); }
        .wsp-gallery-tile:hover::after { box-shadow: inset 0 0 0 2px var(--accent); }
        @media (max-width: 560px) { .wsp-gallery-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}

export default function WorkSectorPageClient({ sector, clientSlug = "" }: { sector: WorkSectorSlug; clientSlug?: string }) {
  const router = useRouter();
  const meta = getWorkSectorMeta(sector);
  const projects = getProjectsForWorkSector(sector);
  const platforms = getPlatformsForWorkSector(sector);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);
  const onActive = useCallback((i: number) => setActive(i), []);
  const [gallery, setGallery] = useState<{ images: string[]; title: string; start: number } | null>(null);
  const onOpenGallery = useCallback((images: string[], title: string, start = 0) => setGallery({ images, title, start }), [setGallery]);

  // Entrance — the shared image travels from its card position on the previous
  // page directly into the hero slot here (no fullscreen in between).
  type Rect = { left: number; top: number; width: number; height: number };
  const [entrance, setEntrance] = useState<null | { from: Rect; target: Rect }>(null);
  useEffect(() => {
    let payload: { slug: string; rect: Rect | null } | null = null;
    try {
      const raw = sessionStorage.getItem("fid-sector-entrance");
      if (raw) {
        sessionStorage.removeItem("fid-sector-entrance");
        payload = JSON.parse(raw);
      }
    } catch {}
    if (!payload || payload.slug !== sector || !payload.rect) return;
    const from = payload.rect;
    requestAnimationFrame(() => {
      const el = heroImgRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setEntrance({ from, target: { left: r.left, top: r.top, width: r.width, height: r.height } });
    });
  }, [sector]);

  useEffect(() => {
    if (!entrance) return;
    const t = setTimeout(() => setEntrance(null), 1400);
    return () => clearTimeout(t);
  }, [entrance]);

  const goBack = () => {
    router.push("/");
  };

  if (!meta) return null;

  const rawEntries: Entry[] = [
    ...projects.flatMap((p): Entry[] => {
      // Thrive expands into one panel per venue, each with its own logo/photos.
      if (p.slug === "thrive-hospitality-group" && p.properties?.length) {
        return p.properties.map((prop) => {
          const v = THRIVE_VENUES[prop.name] ?? { image: meta.cover };
          return {
            key: `thrive-${prop.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            slug: slugify(prop.name),
            title: prop.name,
            eyebrow: "Thrive Hospitality Group",
            years: p.years,
            body: prop.desc,
            bullets: [],
            image: v.image,
            inset: v.inset,
            logo: v.logo,
            logoDark: v.logoDark,
            caseStudyHref: `/work/${p.slug}`,
            gallery: v.gallery ?? [v.image, v.inset].filter((s): s is string => Boolean(s)),
          };
        });
      }
      const imgs = projectImages(p.slug);
      return [{
        key: p.slug,
        slug: p.slug,
        title: p.client,
        eyebrow: p.title,
        years: p.years,
        body: p.body || p.desc,
        bullets: p.scope,
        image: imgs[0] ? toSrc(imgs[0].src) : meta.cover,
        inset: imgs[1] ? toSrc(imgs[1].src) : undefined,
        logo: p.logo,
        logoDark: p.logoDark,
        caseStudyHref: `/work/${p.slug}`,
        gallery: imgs.map((im) => toSrc(im.src)),
      }];
    }),
    ...platforms.map((pl) => ({
      key: pl.slug,
      slug: pl.slug,
      title: pl.name,
      eyebrow: pl.tagline,
      body: pl.intro || pl.shortDesc,
      bullets: pl.highlights,
      image: pl.image,
      inset: undefined,
      logo: pl.slug === "suhba-series" ? "/logos/suhba-series.png" : undefined,
      gallery: (pl.gallery ?? []).map(toSrc),
    })),
  ];

  const entries = dedupeEntryImages(rawEntries, sector);
  const filteredEntries = clientSlug
    ? entries.filter((entry) => entry.slug === clientSlug)
    : entries;
  const visibleEntries = filteredEntries.length ? filteredEntries : entries;

  const activeEntry = visibleEntries[Math.min(active, visibleEntries.length - 1)];
  const heroImage = meta.cover || visibleEntries[0]?.image || "";

  return (
    <main style={{ minHeight: "100vh", background: "#f5f2ec", color: "#1c1c1c", position: "relative" }}>
      <BrandBackdrop variant="cream" opacity={0.42} seed={sector} />
      <section style={{ position: "relative", overflow: "hidden", padding: "clamp(1rem,2.5vw,1.5rem) 0 0" }}>
        <div className="section-shell" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", position: "relative", zIndex: 1 }}>
          <button
            onClick={goBack}
            style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#750006", background: "none", border: "none", padding: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 700 }}
          >
            <ArrowLeft size={14} weight="bold" />
            Back
          </button>
          <Link
            href="/"
            aria-label="FID & Co. — home"
            className="wsp-home-link"
            style={{ fontFamily: "var(--font-body)", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(28,28,28,0.55)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.45rem", fontWeight: 600, transition: "color 0.25s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = meta.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(28,28,28,0.55)"; }}
          >
            <House size={14} weight="bold" />
            FID &amp; Co. · Work
          </Link>
        </div>

        {/* Full-bleed hero with the sector title over it, matching the
            case-study pages and fidpr.ke. */}
        <div ref={heroRef} className="wsp-hero-full" style={{ position: "relative", width: "100%", height: "clamp(400px, 62vh, 700px)", overflow: "hidden", background: "#1c1c1c", marginTop: "clamp(1.2rem,3vw,2rem)" }}>
          <div ref={heroImgRef} style={{ position: "absolute", inset: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImage} alt={meta.title} loading="eager" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%" }} />
          </div>
          <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.06) 38%, rgba(0,0,0,0.74) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end" }}>
            <div className="section-shell" style={{ width: "100%", paddingBottom: "clamp(2.2rem,5vw,4rem)" }}>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={heroInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
                style={{ transformOrigin: "left", height: "3px", width: "68px", background: meta.accent, borderRadius: "999px", marginBottom: "1.3rem" }}
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55 }}
                style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "#f0c9a8", margin: "0 0 0.9rem", fontWeight: 700 }}
              >
                {visibleEntries.length} {visibleEntries.length === 1 ? "engagement" : "engagements"}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
                style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem, 5.6vw, 5rem)", lineHeight: 1.0, letterSpacing: "-0.035em", color: "#ffffff", margin: 0, maxWidth: "16ch", textShadow: "0 2px 24px rgba(0,0,0,0.45)" }}
              >
                {meta.title}
              </motion.h1>
            </div>
          </div>
        </div>

        {/* Sector intro, below the hero */}
        <div className="section-shell" style={{ position: "relative", zIndex: 1, marginTop: "clamp(2rem,4vw,3rem)" }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            style={{ fontFamily: "var(--font-body)", fontSize: "clamp(1rem,1.3vw,1.12rem)", lineHeight: 1.75, color: "rgba(28,28,28,0.72)", maxWidth: "62ch", margin: 0 }}
          >
            {meta.intro}
            {clientSlug ? (
              <span style={{ display: "block", marginTop: "0.9rem", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: meta.accent, fontWeight: 700 }}>
                Client palette: {visibleEntries[0]?.title ?? clientSlug}
              </span>
            ) : null}
          </motion.p>
        </div>

        {/* numbered index strip, like the reference */}
        <div className="section-shell" style={{ marginTop: "clamp(2.5rem,5vw,4rem)", borderTop: "1px solid rgba(28,28,28,0.1)", paddingTop: "1rem", display: "flex", flexWrap: "wrap", gap: "0.4rem 2rem" }}>
          {visibleEntries.map((e, i) => (
            <button
              key={e.key}
              onClick={() => document.getElementById(`wsp-panel-${e.key}`)?.scrollIntoView({ behavior: "smooth" })}
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "0.66rem", letterSpacing: "0.18em", textTransform: "uppercase", color: i === active ? meta.accent : "rgba(28,28,28,0.5)", fontWeight: i === active ? 700 : 600, transition: "color 0.3s" }}
            >
              ({String(i + 1).padStart(2, "0")}) {e.title}
            </button>
          ))}
        </div>
      </section>

      {/* split-screen editorial — sticky media left, scrolling panels right */}
      <section className="wsp-split" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", marginTop: "clamp(2rem,4vw,3rem)" }}>
        <div className="wsp-sticky" style={{ position: "relative" }}>
          <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", background: "#1c1208" }}>
            <AnimatePresence mode="sync">
              <motion.img
                key={activeEntry?.key ?? "none"}
                src={activeEntry?.image}
                alt={activeEntry?.title ?? ""}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.8, ease: "easeInOut" }, scale: { duration: 4.5, ease: "linear" } }}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
            </AnimatePresence>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(18,8,4,0.2) 0%, transparent 40%, rgba(18,8,4,0.55) 100%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", left: "clamp(1.2rem,3vw,2.4rem)", bottom: "clamp(1.2rem,3.5vh,2.4rem)", right: "clamp(1.2rem,3vw,2.4rem)" }}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeEntry?.key ?? "none"}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.4rem,2.4vw,2.1rem)", fontStyle: "italic", color: "#f5f2ec", margin: 0, textShadow: "0 4px 26px rgba(0,0,0,0.5)" }}
                >
                  ({String(active + 1).padStart(2, "0")}) {activeEntry?.title}
                </motion.p>
              </AnimatePresence>
              <div style={{ height: "2px", width: "56px", background: meta.accent, marginTop: "0.8rem", borderRadius: "999px" }} />
            </div>
          </div>
        </div>

        <div>
          {visibleEntries.map((entry, i) => (
            <Panel key={entry.key} entry={entry} i={i} accent={meta.accent} onActive={onActive} onOpenGallery={onOpenGallery} />
          ))}
        </div>
      </section>

      <section className="section-shell" style={{ padding: "clamp(2rem,4vw,3rem) 0 clamp(4rem, 8vw, 6rem)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", borderTop: "1px solid rgba(117,0,6,0.12)", paddingTop: "1.4rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#750006", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
            <ArrowLeft size={14} weight="bold" />
            All sectors
          </Link>
          <Link href="/#contact" style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#750006", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
            Work with us
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
      </section>

      {/* entrance overlay — the cover travels from the card's position on the
          previous page straight into the hero slot. FLIP: outer scales while
          the inner image counter-scales — GPU-only, no distortion. */}
      {entrance && (() => {
        const sx = entrance.from.width / entrance.target.width;
        const sy = entrance.from.height / entrance.target.height;
        return (
          <motion.div
            initial={{ x: entrance.from.left - entrance.target.left, y: entrance.from.top - entrance.target.top, scaleX: sx, scaleY: sy }}
            animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
            transition={{ duration: 1.05, ease: EASE }}
            onAnimationComplete={() => setEntrance(null)}
            style={{
              position: "fixed",
              left: entrance.target.left,
              top: entrance.target.top,
              width: entrance.target.width,
              height: entrance.target.height,
              transformOrigin: "top left",
              borderRadius: 16,
              zIndex: 80,
              overflow: "hidden",
              pointerEvents: "none",
              willChange: "transform",
            }}
          >
            <motion.div
              initial={{ scaleX: 1 / sx, scaleY: 1 / sy }}
              animate={{ scaleX: 1, scaleY: 1 }}
              transition={{ duration: 1.05, ease: EASE }}
              style={{ width: "100%", height: "100%", transformOrigin: "top left", willChange: "transform" }}
            >
              <img src={heroImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, rgba(38,0,0,0.18) 0%, rgba(38,0,0,0.34) 44%, ${meta.accent}cc 100%)` }} />
            </motion.div>
          </motion.div>
        );
      })()}

      {SECTOR_PRESS[sector] ? <PressLinks campaigns={SECTOR_PRESS[sector]!} /> : null}

      {gallery && (
        <Lightbox images={gallery.images} title={gallery.title} start={gallery.start} onClose={() => setGallery(null)} />
      )}

      <Footer />

      <style>{`
        /* Every work section reads like the Suhba page: a heading, then the
           images — full width, stacked. No sticky split pane. */
        .wsp-split { grid-template-columns: 1fr !important; }
        .wsp-sticky { display: none !important; }
        .wsp-inline-img { display: block !important; }
        .wsp-panel { min-height: 0 !important; }

      `}</style>
    </main>
  );
}
