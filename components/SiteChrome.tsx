"use client";

import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import GrainOverlay from "@/components/GrainOverlay";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import GlobalImageParallax from "@/components/motion/GlobalImageParallax";
import IntroLoader from "@/components/IntroLoader";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "";
  // IntroLoader owns the intro and fires fid:intro-done when it finishes; this
  // only covers the case where it never mounts, so nothing waits forever.
  useEffect(() => {
    if (document.documentElement.dataset.intro) return;
    document.documentElement.dataset.intro = "done";
    window.dispatchEvent(new Event("fid:intro-done"));
  }, []);

  const isDetailRoute = pathname.startsWith("/services/") || pathname.startsWith("/work/");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:text-sm focus:font-body"
        style={{ backgroundColor: "#750006", color: "#FFFFFF" }}
      >
        Skip to content
      </a>
      <IntroLoader />
      <GlobalImageParallax />
      <ScrollProgress />
      <GrainOverlay />
      {!isDetailRoute && <Nav />}
      <main id="main-content">{children}</main>
    </>
  );
}
