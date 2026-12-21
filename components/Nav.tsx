"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import BrandWordmark from "@/components/ui/BrandWordmark";
import LineSidebar from "@/components/ui/LineSidebar";
import LogoMark from "@/components/graphics/LogoMark";

const navLinks = [
  { label: "About",     href: "/#about" },
  { label: "Expertise", href: "/#services" },
  { label: "Work",      href: "/work" },
  { label: "Partners",  href: "/partners" },
  { label: "Events",    href: "/events" },
  { label: "Insights",  href: "/insights" },
  { label: "Contact",   href: "/#contact" },
];

export default function Nav() {
  const navRef   = useRef<HTMLElement>(null);
  const router   = useRouter();
  const pathname = usePathname();
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const [isMobile,  setIsMobile]  = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 900);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });

    type LenisLike = {
      scroll: number;
      on: (e: string, cb: () => void) => void;
      off: (e: string, cb: () => void) => void;
    };
    const getY = () => {
      const l = (window as unknown as { __lenis?: LenisLike }).__lenis;
      return l ? l.scroll : window.scrollY;
    };
    const onScroll = () => {
      if (pathname === "/") {
        const hero = document.querySelector(".brand-hero-section");
        setScrolled(hero ? hero.getBoundingClientRect().bottom <= 0 : getY() > window.innerHeight);
      } else {
        setScrolled(getY() > 24);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    let poll: ReturnType<typeof setInterval> | null = null;
    if (lenis) {
      lenis.on("scroll", onScroll);
    } else {
      poll = setInterval(() => {
        lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
        if (lenis) { lenis.on("scroll", onScroll); if (poll) clearInterval(poll); poll = null; }
      }, 100);
      setTimeout(() => { if (poll) clearInterval(poll); }, 3000);
    }
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", checkMobile);
      if (poll) clearInterval(poll);
      if (lenis) lenis.off("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <>
      {/* ── Full-width sticky header ── */}
      <nav
  ref={navRef}
  className="brand-nav-container"
  data-hero={pathname === "/" && !scrolled ? "true" : undefined}
  aria-label="Main navigation"
  style={{
    position: "fixed",
    top: "1.1rem",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 8000,
    width: "min(calc(100% - 1.5rem), 1240px)",
    maxWidth: "calc(100vw - 1.5rem)",
    boxSizing: "border-box",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.68)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(0,0,0,0.08)",
    boxShadow: "0 2px 12px rgba(0,0,0,.08)",
    transition: "top 0.55s cubic-bezier(0.22,1,0.36,1), width 0.55s cubic-bezier(0.22,1,0.36,1), max-width 0.55s cubic-bezier(0.22,1,0.36,1), border-radius 0.45s ease, background-color 0.4s ease, backdrop-filter 0.45s ease, box-shadow 0.45s ease, border-color 0.45s ease, transform 0.45s ease",
  }}
>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1.2rem,3vw,2.4rem)",
            height: "78px",                    
        }}
      >
          {/* ── Wordmark ── */}
          <Link
            href="/"
            aria-label="FID & Co. - Insight. Strategy. Impact. - home"
            className="nav-logo-link"
            style={{ display: "flex", alignItems: "center", gap: "0.85rem", textDecoration: "none" }}
          >
            {/* The wordmark half of the 2026 lockup, drawn from the same
                vectors as the intro and the footer. Sized off the 78px bar
                rather than the available width, so AFRICA and the rule sit
                inside the header instead of spilling onto the hero. */}
            <LogoMark
              parts="word"
              trigger="load"
              speed={0.5}
              className="nav-logo"
              title="FID &amp; Co. Africa"
              style={{ width: "clamp(118px, 12vw, 136px)", flex: "0 0 auto" }}
            />
          </Link>

          {/* ── Desktop links ── */}
          <div className="nav-links-desktop"  style={{ display: "flex", alignItems: "center", gap: "2.2rem" }}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  fontSize: "0.9rem",
                  letterSpacing: "0.04em",
                  fontWeight: 500,
                  color: "#000000",
                  padding: "0.3rem 0",
                  transition: "color 0.25s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#770006")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#000000")}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              style={{
                fontSize: "0.76rem",
                letterSpacing: "0.08em",
                fontWeight: 700,
                padding: "0.75em 1.6em",
                background: "#770006",
                color: "#FFFFFF",
                textDecoration: "none",
                borderRadius: "999px",
                boxShadow: "0 6px 18px rgba(117,0,6,0.3)",
                transition: "background 0.3s, color 0.3s, transform 0.2s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#5d0005";
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#770006";
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Book us
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="nav-burger-btn"
            style={{ color: "#770006", background: "none", border: "none", cursor: "pointer", width: "34px", height: "34px", display: "flex", alignItems: "center", justifyContent: "center" }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: "24px", height: "24px" }}>
              <line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile fullscreen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 8500,
              backgroundColor: "#f5f2ec",
              display: "flex", flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.4rem clamp(1.5rem,5vw,3rem)", borderBottom: "1px solid rgba(117,0,6,0.12)" }}>
                            <div style={{ display: "flex", alignItems: "center" }}>
                <BrandWordmark variant="dark" style={{ height: "34px", width: "auto" }} />
              </div>
              <button onClick={() => setMenuOpen(false)} style={{ color: "#260000", background: "none", border: "none", cursor: "pointer" }} aria-label="Close menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: "26px", height: "26px" }}>
                  <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.2rem", padding: "0 clamp(1.5rem,5vw,3rem)" }}>
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <LineSidebar
                  items={navLinks.map((l) => l.label)}
                  accentColor="#750006"
                  textColor="#1c1c1c"
                  markerColor="rgba(117,0,6,0.35)"
                  proximityRadius={90}
                  maxShift={18}
                  markerLength={40}
                  itemGap={16}
                  fontSize={2}
                  smoothing={90}
                  onItemClick={(i) => {
                    setMenuOpen(false);
                    router.push(navLinks[i].href);
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ y: 32, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: navLinks.length * 0.06 + 0.08 }}
                style={{ marginTop: "2rem" }}
              >
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "0.6rem",
                    background: "#770006", color: "#FFFFFF",
                    fontFamily: "var(--font-body)", fontWeight: 700,
                    fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "1rem 2rem", borderRadius: "999px", textDecoration: "none",
                  }}
                >
                  Book us
                </Link>
              </motion.div>
            </div>

            <div style={{ padding: "1.6rem clamp(1.5rem,5vw,3rem)", borderTop: "1px solid rgba(117,0,6,0.1)", color: "rgba(117,0,6,0.65)", fontSize: "0.78rem", fontFamily: "var(--font-body)" }}>
              info@fidco.africa · +254 797 690 609
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .brand-nav-container[data-hero="true"] {
          top: 0 !important;
          width: 100% !important;
          max-width: 100vw !important;
          border-radius: 0 !important;
          background: rgba(38,0,0,0.16) !important;
          backdrop-filter: blur(2px) !important;
          -webkit-backdrop-filter: blur(2px) !important;
          border-bottom-color: rgba(255,255,255,0.12) !important;
          box-shadow: none !important;
        }
        .brand-nav-container[data-hero="true"] .nav-links-desktop > a:nth-child(-n+7) {
          color: #fff !important;
        }
        .brand-nav-container[data-hero="true"] .nav-links-desktop > a:nth-child(-n+7):hover {
          color: #e6b47e !important;
        }
        @media (min-width: 901px) { .nav-burger-btn { display: none !important; } }
        /* Seven links plus Book us need more room than six did. Between the
           mobile breakpoint and 1100px the row ran past the bar, so the
           spacing tightens there rather than the bar growing. */
        @media (min-width: 901px) and (max-width: 1100px) {
          .nav-links-desktop { gap: 1.35rem !important; }
        }
       @media (max-width: 900px) {
  .nav-links-desktop { display: none !important; }
  .brand-nav-container {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    transform: none !important;
    width: 100% !important;
    max-width: 100vw !important;
    border-radius: 0 !important;
    margin: 0 !important;
    border: none !important;
    border-bottom: 1px solid rgba(0,0,0,0.08) !important;
    background: rgba(255,255,255,0.68) !important;
    backdrop-filter: blur(16px) !important;
    -webkit-backdrop-filter: blur(16px) !important;
    box-shadow: 0 2px 12px rgba(0,0,0,.08) !important;
    opacity: 1 !important;
    pointer-events: auto !important;
  }
  .brand-nav-container[data-hero="true"] {
    top: 0 !important;
    width: 100% !important;
    max-width: 100vw !important;
    border-radius: 0 !important;
    background: rgba(38,0,0,0.16) !important;
    backdrop-filter: blur(2px) !important;
    -webkit-backdrop-filter: blur(2px) !important;
    border-bottom-color: rgba(255,255,255,0.12) !important;
    box-shadow: none !important;
  }
  .brand-nav-container > div {
    height: 64px !important;
    padding-left: clamp(1rem, 4vw, 1.5rem) !important;
    padding-right: clamp(1rem, 4vw, 1.5rem) !important;
  }
  .nav-logo { width: 108px !important; }
}
      `}</style>
    </>
  );
}
