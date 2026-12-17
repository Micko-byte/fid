import type { Metadata } from "next";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import SiteChrome from "@/components/SiteChrome";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import FloatingAbout from "@/components/ui/FloatingAbout";
import CustomCursor from "@/components/motion/CustomCursor";

export const metadata: Metadata = {
  title: "FID & Co. | Strategic Communications & Brand Experience Agency | Nairobi, Kenya",
  description:
    "FID & Co. is a full-service strategic communications and brand experience firm delivering PR, media strategy, digital storytelling, influencer marketing and experiential activations across Kenya and Africa.",
  keywords: [
    "FID PR", "FID Public Relations", "FID and Co", "FID & Co Kenya",
    "strategic communications agency Nairobi", "360 agency Kenya",
    "brand experience agency Africa", "PR agency Nairobi",
    "experiential marketing Kenya", "media buying Kenya",
  ],
  openGraph: {
    title: "FID & Co. | Strategic Communications & Brand Experience",
    description: "Insight. Strategy. Impact. A 360 communications and brand experience agency operating across Africa.",
    url: "https://fidco.africa",
    siteName: "FID & Co.",
    locale: "en_KE",
    type: "website",
    images: [{ url: "https://fidco.africa/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FID & Co. | Strategic Communications",
    description: "Insight. Strategy. Impact.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://fidco.africa" },
  icons: {
    // The circular brand badge. Several raster sizes so the browser picks a
    // clean one rather than downscaling a big PNG itself.
    icon: [
      { url: "/brand/fid-badge-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/fid-badge-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/fid-badge-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/fid-badge-192.png",
    apple: "/brand/fid-badge-180.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Play the site's motion whatever the operating system says.
         *
         *  Windows reports prefers-reduced-motion whenever "Show animations in
         *  Windows" is off, which most people switch off for the desktop
         *  without meaning anything by it about the web — so the reveals were
         *  being suppressed for visitors who never asked for that.
         *
         *  This runs before paint, so nothing flashes: it marks the document
         *  (the CSS blocks are scoped to the absence of that class) and makes
         *  matchMedia answer "no preference", which is what framer-motion's
         *  useReducedMotion and the hand-rolled checks both read.
         *
         *  ?motion=off restores the operating system's answer. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
if(location.search.indexOf('motion=off')>-1)return;
document.documentElement.classList.add('fid-force-motion');
var mm=window.matchMedia.bind(window);
window.matchMedia=function(q){
  if(typeof q==='string'&&q.indexOf('prefers-reduced-motion')>-1){
    var want=q.indexOf('no-preference')>-1;
    return {media:q,matches:want,onchange:null,
      addEventListener:function(){},removeEventListener:function(){},
      addListener:function(){},removeListener:function(){},
      dispatchEvent:function(){return false;}};
  }
  return mm(q);
};
}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <LenisProvider>
          <SiteChrome>{children}</SiteChrome>
          <WhatsAppButton />
          <FloatingAbout />
          <CustomCursor />
        </LenisProvider>
      </body>
    </html>
  );
}
