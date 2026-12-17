import Link from "next/link";
import { getAllPartners } from "@/components/lib/partners";
import PartnerWall from "@/components/sections/PartnerWall";

/**
 * The home page's partner block. It used to be a sideways-scrolling strip of
 * eighteen hand-listed logos, which showed a fraction of the roster and kept
 * moving while you tried to read it. It is now the same wall the partners
 * page uses, cut to the first two rows and linked through to the full set.
 *
 * The list is composed from the partner data rather than typed here, so a new
 * client or Suhba sponsor appears from the edit that added it.
 */
const PREVIEW = 12;

export default function LogoMarquee() {
  const entries = getAllPartners().slice(0, PREVIEW);
  const total = getAllPartners().length;

  return (
    <section
      className="section-light"
      style={{
        backgroundColor: "#f5f2ec",
        paddingTop: "clamp(4rem,8vw,6.5rem)",
        paddingBottom: "clamp(4rem,8vw,6.5rem)",
        isolation: "isolate",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          paddingLeft: "clamp(1.5rem,5vw,6rem)",
          paddingRight: "clamp(1.5rem,5vw,6rem)",
        }}
      >
        <p
          style={{
            textAlign: "center",
            fontFamily: "var(--font-body)",
            fontSize: "0.74rem",
            fontWeight: 600,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#750006",
            marginBottom: "clamp(2.2rem,4.5vw,3rem)",
          }}
        >
          Trusted by institutions, governments &amp; brands across Africa
        </p>

        <PartnerWall entries={entries} />

        <div style={{ textAlign: "center", marginTop: "clamp(2rem,4vw,2.8rem)" }}>
          <Link
            href="/partners"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#750006",
              textDecoration: "none",
              borderBottom: "1px solid rgba(117,0,6,0.4)",
              paddingBottom: "3px",
            }}
          >
            All {total} partners
          </Link>
        </div>
      </div>
    </section>
  );
}
