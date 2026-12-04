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

/** Mandates delivered with or for an institution. These are clients rather
 *  than sponsors, so the group is labelled as collaborations — calling them
 *  partners would overstate the relationship. */
const INSTITUTIONAL_SLUGS = [
  "national-minorities-day",
  "utamaduni-day",
  "africa-urban-forum-2026",
  "africa-forum-on-displacements",
  "bomas-of-kenya",
  "wrc-safari-rally",
  "gor-mahia-launch",
  "gertrudes-foundation",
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

function institutionalGroup(): PartnerGroup {
  const entries = INSTITUTIONAL_SLUGS.map((slug): PartnerEntry | null => {
    const p = projects.find((pr) => pr.slug === slug);
    if (!p) return null;
    return { name: p.client, role: p.sector, note: p.years, logo: p.logo };
  }).filter((e): e is PartnerEntry => e !== null);

  return {
    id: "institutional",
    kicker: "Institutions & Events",
    title: "Mandates delivered alongside",
    blurb:
      "National observances, global summits and sporting moments where FID & Co. held the communications mandate.",
    href: "/work",
    entries: [...entries, ...EXTRA_INSTITUTIONAL],
  };
}

export function getPartnerGroups(): PartnerGroup[] {
  return [...suhbaGroups(), institutionalGroup()].filter((g) => g.entries.length > 0);
}

export function getPartnerCount(): number {
  const seen = new Set(getPartnerGroups().flatMap((g) => g.entries.map((e) => e.name)));
  return seen.size;
}
