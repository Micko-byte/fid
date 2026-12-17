import type { Metadata } from "next";
import { getAllPartners } from "@/components/lib/partners";
import PartnerWall from "@/components/sections/PartnerWall";

export const metadata: Metadata = {
  title: "Partners | FID & Co. — brands and institutions we build with",
  description:
    "The brands, institutions and sponsors who have stood alongside FID & Co. platforms and mandates — across the Suhba Series, national observances, global summits and sporting moments.",
};

/**
 * One page, one wall: every partner in a single grid with no section breaks.
 * It was seven grouped blocks, which read as seven short lists rather than
 * the full roster, and it hid anyone without logo artwork.
 *
 * Logos render where the artwork exists in /public/logos; the rest fall back
 * to the name set in the display face and sort to the end of the wall.
 */
export default function PartnersPage() {
  const entries = getAllPartners();
  const total = entries.length;

  return (
    <main style={{ backgroundColor: "#f5f2ec", paddingTop: "clamp(7rem,14vw,10rem)" }}>
      {/* ── Masthead ── */}
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          paddingLeft: "clamp(1.5rem,5vw,6rem)",
          paddingRight: "clamp(1.5rem,5vw,6rem)",
          paddingBottom: "clamp(3rem,6vw,5rem)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.7rem",
            fontFamily: "var(--font-body)",
            fontSize: "0.72rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#750006",
          }}
        >
          <span aria-hidden style={{ width: "26px", height: "1px", background: "#750006", opacity: 0.7 }} />
          Partners
        </span>

        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "clamp(2.4rem,6vw,4.4rem)",
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
            color: "#1c1c1c",
            margin: "1rem 0 0",
            maxWidth: "20ch",
          }}
        >
          Trusted by institutions, governments &amp; brands across Africa
        </h1>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem,1.4vw,1.12rem)",
            lineHeight: 1.7,
            color: "rgba(28,28,28,0.72)",
            maxWidth: "58ch",
            margin: "1.6rem 0 0",
          }}
        >
          {total}{" "}brands and institutions have backed an FID &amp; Co. platform or sat behind one of
          our mandates. Sponsors of the Suhba Series, and the national and continental bodies whose
          communications we have carried.
        </p>
      </section>

      {/* ── One wall, every partner ── */}
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          paddingLeft: "clamp(1.5rem,5vw,6rem)",
          paddingRight: "clamp(1.5rem,5vw,6rem)",
          paddingBottom: "clamp(5rem,9vw,7rem)",
        }}
      >
        <PartnerWall entries={entries} />
      </section>

    </main>
  );
}
