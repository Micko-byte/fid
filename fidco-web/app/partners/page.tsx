import type { Metadata } from "next";
import Link from "next/link";
import { getPartnerGroups, getPartnerCount } from "@/components/lib/partners";

export const metadata: Metadata = {
  title: "Partners | FID & Co. — brands and institutions we build with",
  description:
    "The brands, institutions and sponsors who have stood alongside FID & Co. platforms and mandates — across the Suhba Series, national observances, global summits and sporting moments.",
};

/**
 * One static page carrying every partner, grouped by the platform or mandate
 * they backed. Deliberately a server component with no client JavaScript:
 * it is a wall of names, and nothing on it needs to react.
 *
 * Logos render where the artwork exists in /public/logos; everything else
 * falls back to the name set in the display face, which is the same treatment
 * the Suhba partner marquee already uses.
 */
export default function PartnersPage() {
  const groups = getPartnerGroups();
  const total = getPartnerCount();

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
            maxWidth: "16ch",
          }}
        >
          The brands in the room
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
          {total} brands and institutions have backed an FID &amp; Co. platform or sat behind one of
          our mandates. Sponsors of the Suhba Series, and the national and continental bodies whose
          communications we have carried.
        </p>
      </section>

      {/* ── One block per platform edition / mandate set ── */}
      {groups.map((g, gi) => (
        <section
          key={g.id}
          id={g.id}
          style={{
            borderTop: "1px solid rgba(117,0,6,0.16)",
            paddingTop: "clamp(2.5rem,5vw,3.6rem)",
            paddingBottom: gi === groups.length - 1 ? "clamp(4rem,8vw,6rem)" : "clamp(2.5rem,5vw,3.6rem)",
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
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "0.8rem 2rem",
                marginBottom: "clamp(1.8rem,3.5vw,2.6rem)",
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "#750006",
                  }}
                >
                  {g.kicker}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    fontSize: "clamp(1.6rem,3vw,2.3rem)",
                    letterSpacing: "-0.02em",
                    color: "#1c1c1c",
                    margin: "0.45rem 0 0",
                  }}
                >
                  {g.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.92rem",
                    lineHeight: 1.6,
                    color: "rgba(28,28,28,0.6)",
                    maxWidth: "52ch",
                    margin: "0.6rem 0 0",
                  }}
                >
                  {g.blurb}
                </p>
              </div>

              {g.href && (
                <Link
                  href={g.href}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#750006",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(117,0,6,0.4)",
                    paddingBottom: "2px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {g.id === "institutional" ? "See the work" : "The platform"}
                </Link>
              )}
            </div>

            <ul className="pw-grid">
              {g.entries.map((e) => (
                <li key={`${g.id}-${e.name}`} className="pw-cell">
                  <div className="pw-mark">
                    {e.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={e.logo} alt={`${e.name} logo`} loading="lazy" />
                    ) : (
                      <span className="pw-wordmark">{e.name}</span>
                    )}
                  </div>
                  <span className="pw-role">{e.note ? `${e.role} · ${e.note}` : e.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <style>{`
        .pw-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
          gap: 1px;
          background: rgba(117,0,6,0.14);
          border: 1px solid rgba(117,0,6,0.14);
        }
        .pw-cell {
          background: #f5f2ec;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.7rem;
          padding: clamp(1.4rem, 3vw, 2.1rem) 1rem;
          text-align: center;
          min-height: 150px;
        }
        .pw-mark {
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
        .pw-mark img {
          max-height: 100%;
          max-width: 150px;
          width: auto;
          object-fit: contain;
          /* The logo files are a mix of full-colour and mono artwork. Holding
             them all at one weight keeps the wall reading as a single set
             rather than a ransom note of competing brand palettes. */
          filter: grayscale(1);
          opacity: 0.78;
        }
        .pw-wordmark {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.02rem;
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: #750006;
          opacity: 0.9;
        }
        .pw-role {
          font-family: var(--font-body);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(28,28,28,0.45);
          line-height: 1.5;
        }
        @media (max-width: 520px) {
          .pw-grid { grid-template-columns: repeat(2, 1fr); }
          .pw-cell { min-height: 128px; padding: 1.2rem 0.7rem; }
          .pw-mark { height: 42px; }
          .pw-wordmark { font-size: 0.86rem; }
        }
      `}</style>
    </main>
  );
}
