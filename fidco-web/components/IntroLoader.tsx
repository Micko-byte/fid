"use client";

import { useEffect, useState } from "react";
import LogoMark from "@/components/graphics/LogoMark";

// Long enough for the lockup to finish drawing and be read, and no longer —
// the reveal was tightened, so holding the old 3.25s left it sitting finished.
const DURATION_MS = 2800;
const FADE_MS = 550;

/**
 * First-load intro: the Africa lockup draws itself — coastline, silhouette,
 * the network lighting out of Nairobi, then the name set letter by letter.
 * Runs once per full page load; it is mounted in SiteChrome, which survives
 * client-side route changes.
 *
 * Deliberately free of animation libraries. The exit is a CSS transition and
 * the unmount is on a timer, so a webview that never fires requestAnimationFrame
 * still dismisses the overlay instead of trapping the site behind it.
 */
export default function IntroLoader() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.intro = "playing";

    const done = () => {
      document.documentElement.dataset.intro = "done";
      window.dispatchEvent(new Event("fid:intro-done"));
    };
    const startExit = window.setTimeout(() => setLeaving(true), DURATION_MS);
    const unmount = window.setTimeout(() => {
      setMounted(false);
      done();
    }, DURATION_MS + FADE_MS);

    return () => {
      window.clearTimeout(startExit);
      window.clearTimeout(unmount);
      done();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="presentation"
      className="fid-intro"
      data-leaving={leaving ? "true" : undefined}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        overflow: "hidden",
        backgroundColor: "#f5f2ec",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(1.2rem, 3vw, 2rem)",
        paddingLeft: "max(16px, env(safe-area-inset-left, 0px))",
        paddingRight: "max(16px, env(safe-area-inset-right, 0px))",
        transition: `opacity ${FADE_MS}ms cubic-bezier(0.16,1,0.3,1)`,
        opacity: leaving ? 0 : 1,
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(60% 50% at 50% 45%, rgba(217,128,56,0.07) 0%, transparent 70%)",
        }}
      />

      {/* The whole lockup draws itself: coastline, fill, the network out of
          Nairobi, then the name. One drawing, not a mark beside a wordmark. */}
      <LogoMark
        trigger="load"
        speed={0.92}
        style={{ position: "relative", width: "min(86vw, 620px)" }}
      />

      <div
        aria-hidden
        style={{
          position: "relative",
          width: "clamp(120px, 24vw, 200px)",
          height: "1px",
          background: "rgba(117,0,6,0.35)",
          overflow: "hidden",
        }}
      >
        <span className="fid-intro__bar" style={{ display: "block", width: "100%", height: "100%", background: "#750006" }} />
      </div>

      <style>{`
        .fid-intro__bar {
          transform-origin: left;
          animation: fidIntroBar ${DURATION_MS}ms linear both;
        }
        @keyframes fidIntroBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        /* No travelling bar under reduced motion — it just rests at full width. */
        @media (prefers-reduced-motion: reduce) {
          html:not(.fid-force-motion) .fid-intro__bar{ animation: none; transform: scaleX(1); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
