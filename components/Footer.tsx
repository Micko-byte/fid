"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { InstagramLogo, FacebookLogo, YoutubeLogo, LinkedinLogo, TiktokLogo, Phone, Globe } from "@phosphor-icons/react";
import LogoMark from "@/components/graphics/LogoMark";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef<HTMLElement>(null);

  return (
    <footer ref={ref} className="section-red" data-nav-dark style={{ backgroundColor: "#5d0010", color: "#f5f2ec", position: "relative", overflow: "hidden", borderTop: "3px solid rgba(47,127,122,0.55)" }}>
      {/* ── Columns ── */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "1320px", margin: "0 auto", paddingLeft: "clamp(1.5rem,5vw,6rem)", paddingRight: "clamp(1.5rem,5vw,6rem)", paddingTop: "clamp(4rem,7vw,6rem)" }}>
        {/* Brand badge — the circular mark, transparent behind the circle so it
            sits straight on the maroon. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/fid-badge.png"
          alt="FID &amp; Co. — Insight. Strategy. Impact."
          loading="lazy"
          style={{ display: "block", width: "clamp(112px, 13vw, 168px)", height: "auto", marginBottom: "clamp(2rem,4vw,3rem)" }}
        />
        <div className="ft-grid" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "clamp(2rem,5vw,4rem)" }}>
          <div>
            <h5 style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#f5f2ec", marginBottom: "1.4rem", fontWeight: 700, fontFamily: "var(--font-body)" }}>Navigation</h5>
            {[{ label: "Expertise", href: "/#services" }, { label: "Work", href: "/#work" }, { label: "About", href: "/#about" }, { label: "Founder", href: "/#founder" }, { label: "Events", href: "/events" }, { label: "Partners", href: "/partners" }, { label: "Press & Articles", href: "/articles" }, { label: "Insights", href: "/#insights" }, { label: "Contact", href: "/#contact" }].map((l) => (
              <Link key={l.label} href={l.href} style={{ display: "block", color: "rgba(245,242,236,0.72)", fontSize: "0.9rem", marginBottom: "0.8rem", fontFamily: "var(--font-body)", textDecoration: "none", transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2f7f7a")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,242,236,0.72)")}>
                {l.label}
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "right" }}>
            <h5 style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#f5f2ec", marginBottom: "1.4rem", fontWeight: 700, fontFamily: "var(--font-body)" }}>Connect</h5>
            <a href="tel:+254797690609" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.6rem", color: "rgba(245,242,236,0.72)", fontSize: "0.9rem", marginBottom: "0.8rem", textDecoration: "none" }}>
              +254 797 690 609<Phone size={20} weight="bold" color="#2f7f7a" />
            </a>
            <a href="https://fidco.africa" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.6rem", color: "rgba(245,242,236,0.72)", fontSize: "0.9rem", marginBottom: "1.4rem", textDecoration: "none" }}>
              www.fidco.africa<Globe size={20} weight="bold" color="#2f7f7a" />
            </a>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
              {[
                { Icon: InstagramLogo, href: "https://www.instagram.com/fidpr/", label: "Instagram" },
                { Icon: FacebookLogo, href: "https://www.facebook.com/profile.php?id=100070330230678", label: "Facebook" },
                { Icon: YoutubeLogo, href: "https://www.youtube.com/@FIDPR", label: "YouTube" },
                { Icon: LinkedinLogo, href: "https://www.linkedin.com/company/fid-pr/", label: "LinkedIn" },
                { Icon: TiktokLogo, href: "https://www.tiktok.com/@fidpr", label: "TikTok" },
              ].map(({ Icon, href, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  initial={{ opacity: 0, y: 14, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE }}
                  style={{ width: "44px", height: "44px", border: "1px solid rgba(245,242,236,0.2)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "14px", color: "rgba(245,242,236,0.6)", textDecoration: "none", transition: "all 0.25s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#2f7f7a"; e.currentTarget.style.borderColor = "#2f7f7a"; e.currentTarget.style.color = "#f5f2ec"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.borderColor = "rgba(245,242,236,0.2)"; e.currentTarget.style.color = "rgba(245,242,236,0.6)"; }}
                >
                  <Icon size={22} weight="bold" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", paddingTop: "2.4rem", marginTop: "clamp(3rem,6vw,5rem)", borderTop: "1px solid rgba(245,242,236,0.15)" }}>
          <p style={{ color: "rgba(245,242,236,0.5)", fontSize: "0.78rem", fontFamily: "var(--font-body)" }}>© {year} FID &amp; Co. All rights reserved.</p>
          <p style={{ color: "rgba(245,242,236,0.5)", fontSize: "0.78rem", fontFamily: "var(--font-body)" }}>Nairobi · Kenya · Africa</p>
        </div>
      </div>

      {/* ── Big logo banner below the footer ── */}
      <div className="bg-brand-texture" style={{ position: "relative", zIndex: 2, width: "100%", padding: "clamp(2.5rem,6vw,4.5rem) clamp(1.5rem,5vw,6rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", overflow: "hidden" }}>
        {/* The block already carries the maroon maze from .bg-brand-texture at a
            60px pitch; this teal lattice runs at 80px. Two diagonal grids of
            different pitch beat against each other, and the sign-off lines
            below are 0.72rem — the lattice strokes ended up the same weight as
            the letterforms. Fade the decoration out of the middle so it frames
            the lockup instead of running underneath the words. */}
        <div
          aria-hidden
          className="brand-pattern-teal"
          style={{
            position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.34,
            maskImage: "radial-gradient(ellipse 72% 86% at 50% 54%, transparent 48%, #000 92%)",
            WebkitMaskImage: "radial-gradient(ellipse 72% 86% at 50% 54%, transparent 48%, #000 92%)",
          }}
        />
        {/* Draws itself when it is scrolled to, matching the intro. The
            lockup carries its own tagline, so the separate line that used to
            sit under it would have said Insight / Strategy / Impact twice. */}
        <LogoMark
          trigger="inView"
          speed={0.85}
          style={{ position: "relative", zIndex: 1, width: "min(100%, clamp(420px, 70vw, 940px))" }}
        />
        <span style={{ position: "relative", zIndex: 1, fontFamily: "var(--font-body)", fontSize: "clamp(0.86rem, 1.1vw, 0.98rem)", letterSpacing: "0.03em", color: "rgba(28,28,28,0.86)", textAlign: "center", maxWidth: "46ch", lineHeight: 1.6 }}>
          FID &amp; Co. is owned &amp; managed by FID Public Relations Ltd.
        </span>
        <span style={{ position: "relative", zIndex: 1, fontFamily: "var(--font-body)", fontSize: "clamp(0.82rem, 1vw, 0.92rem)", letterSpacing: "0.02em", color: "rgba(28,28,28,0.72)", marginTop: "0.25rem", textAlign: "center" }}>
          Built in Nairobi, for brands, institutions and cultural platforms across Africa.
        </span>
      </div>

      <style>{`
        @media (max-width:768px){
          .ft-grid{ flex-direction:column !important; }
          .ft-grid > div:last-child{ text-align:left !important; }
          .ft-grid > div:last-child a,
          .ft-grid > div:last-child > div{ justify-content:flex-start !important; }
        }
      `}</style>
    </footer>
  );
}
