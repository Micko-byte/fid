import { platforms } from "@/components/lib/platforms";
import { projects } from "@/components/lib/projects";

/**
 * The partner wall — every brand and institution that has stood alongside an
 * FID & Co. platform or mandate, on one page.
 *
 * Composed from the platform and project data rather than retyped, so a new
 * Suhba partner or a new mandate shows up here from the edit that added it.
 * Nothing here is a separate list to keep in sync.
 */

export interface PartnerEntry {
  name: string;
  role: string;
  note?: string;
  logo?: string;
}

export interface PartnerGroup {
  id: string;
  /** Section eyebrow, e.g. "Suhba Series" */
  kicker: string;
  title: string;
  /** One line on what the relationship was */
  blurb: string;
  href?: string;
  entries: PartnerEntry[];
}

/** The order the mandate groups run in, and the words used for each. Keyed on
 *  the sector set in projects.ts, so a new project joins the right group from
 *  the edit that added it and nothing here needs touching. A sector with no
 *  logo-bearing project simply does not appear. */
const SECTORS: {
  /** One sector, or several where they read better as one wall. */
  sector: string | string[];
  id: string;
  kicker: string;
  title: string;
  blurb: string;
}[] = [
  {
    sector: "Government & Public Institutions",
    id: "government",
    kicker: "Government & Public Institutions",
    title: "National mandates",
    blurb: "State observances, ministries and public bodies whose communications we have carried.",
  },
  {
    sector: "Social Impact & Multilateral Partnerships",
    id: "multilateral",
    kicker: "Multilateral & Social Impact",
    title: "Continental convenings",
    blurb: "Global summits and the agencies behind them.",
  },
  {
    sector: "Sports, Tourism & Mass-Audience Platforms",
    id: "sport",
    kicker: "Sport & Mass Audience",
    title: "Moments the country watched",
    blurb: "Rally weekends, club launches and the platforms that carry a national audience.",
  },
  {
    sector: "Healthcare & Medical Institutions",
    id: "health",
    kicker: "Healthcare",
    title: "Health and care",
    blurb: "Hospitals, foundations and the institutions that look after people.",
  },
  {
    sector: [
      "Finance, Investment & Advisory",
      "Manufacturing & Corporate Brands",
      "Retail & Fashion",
      "Hospitality, Lifestyle & Destination Brands",
      "Beauty, Wellness & Lifestyle",
      "Culture, Entertainment & Experiential Platforms",
    ],
    id: "brands",
    kicker: "Brands & Corporates",
    title: "Brands we have built for",
    blurb:
      "Banks and funds, manufacturers, retail and fashion, hospitality, beauty and the cultural platforms around them.",
  },
];

function suhbaGroups(): PartnerGroup[] {
  const suhba = platforms.find((p) => p.slug === "suhba-series");
  if (!suhba?.editions || !suhba.partners) return [];

  return suhba.editions.map((ed) => ({
    id: `suhba-${ed.id.toLowerCase()}`,
    kicker: `Suhba Series · ${ed.label}`,
    title: ed.title,
    blurb: `${ed.held} — partners who built the room.`,
    href: "/platforms/suhba-series",
    entries: suhba.partners!.filter((pt) => pt.edition === ed.id),
  }));
}

/** Partners that are not case studies in projects.ts and so have no entry to
 *  compose from. Kept here rather than invented into the project data. */
const EXTRA_INSTITUTIONAL: PartnerEntry[] = [
  { name: "Global Trust Summit", role: "Summit Partner", logo: "/logos/global-trust-summit.png" },
];

/** Every client whose logo we hold, grouped by the sector it sits in. A project
 *  without logo artwork is left out — a mandate wall is a wall of marks, and a
 *  name set in type beside fifteen logos reads as a gap rather than a partner. */
function mandateGroups(): PartnerGroup[] {
  return SECTORS.map((s) => {
    const wanted = Array.isArray(s.sector) ? s.sector : [s.sector];
    const entries = projects
      .filter((p) => wanted.includes(p.sector) && p.logo)
      .map((p): PartnerEntry => ({ name: p.client, role: p.sector, note: p.years, logo: p.logo }));
    if (s.id === "multilateral") entries.push(...EXTRA_INSTITUTIONAL);
    return { id: s.id, kicker: s.kicker, title: s.title, blurb: s.blurb, href: "/work", entries };
  });
}

export function getPartnerGroups(): PartnerGroup[] {
  return [...suhbaGroups(), ...mandateGroups()].filter((g) => g.entries.length > 0);
}

/**
 * Every partner on the books as one flat wall — Suhba sponsors and client
 * mandates together, deduped by name, with nothing held back for want of a
 * logo. This is what /partners renders: one list, not seven sections.
 *
 * Marks lead and wordmarks follow. Interleaving them scatters gaps of type
 * through the grid; grouping them keeps the wall reading as a wall and puts
 * the names that still need artwork in one place where they are easy to spot.
 */
export function getAllPartners(): PartnerEntry[] {
  const suhba = platforms.find((p) => p.slug === "suhba-series");
  const all: PartnerEntry[] = [
    ...(suhba?.partners ?? []).map((pt) => ({
      name: pt.name,
      role: pt.role,
      note: pt.note,
      logo: pt.logo,
    })),
    ...projects.map((p) => ({
      name: p.client,
      role: p.sector,
      note: p.years,
      logo: p.logo,
    })),
    ...EXTRA_INSTITUTIONAL,
  ];

  // A name can appear as both a Suhba sponsor and a client mandate (Allso
  // Beauty is both). Keep the first mention, but let a later one supply the
  // logo if the first had none.
  const byName = new Map<string, PartnerEntry>();
  for (const e of all) {
    const prev = byName.get(e.name);
    if (!prev) byName.set(e.name, { ...e });
    else if (!prev.logo && e.logo) prev.logo = e.logo;
  }

  const entries = [...byName.values()];
  return [...entries.filter((e) => e.logo), ...entries.filter((e) => !e.logo)];
}

export function getPartnerCount(): number {
  const seen = new Set(getPartnerGroups().flatMap((g) => g.entries.map((e) => e.name)));
  return seen.size;
}
