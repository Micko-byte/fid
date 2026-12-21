export type EditionId = "I" | "II";

export interface PlatformEdition {
  id: EditionId;
  /** Roman numeral as shown, e.g. "Edition I" */
  label: string;
  title: string;
  /** Month and year the edition was held */
  held: string;
  venue?: string;
  blurb: string;
  /** Campaign slug in components/lib/articles.ts, for the press count */
  pressSlug?: string;
  gallery?: string[];
  /** Shown under the edition's photos where they need a word of context. */
  galleryNote?: string;
}

export interface OwnedPlatform {
  slug: string;
  num: string;
  name: string;
  tagline: string;
  shortDesc: string;
  intro: string;
  /** What the platform offers / scope */
  highlights: string[];
  /** Brand partnership opportunities */
  partnerships: string[];
  /** Featured partners (Suhba primarily, others left empty for now).
   *  `edition` groups them where a platform runs in numbered editions — Suhba
   *  has run twice, and a single merged wall read as one event. */
  partners?: { name: string; role: string; note?: string; logo?: string; edition?: EditionId }[];
  /** Numbered editions, newest last. Only set where a platform has run more
   *  than once and the editions are presented separately. */
  editions?: PlatformEdition[];
  /** Photo gallery — Google Drive direct URLs or local /public paths */
  gallery?: string[];
  image: string;
  accent: string;
  logo: string;
  logoDark?: boolean;
  /** Instagram page for this owned platform */
  instagram?: string;
  /** A few Instagram-style photos shown as a small carousel by the IG link */
  igPhotos?: string[];
  /** Optional JSON feed for Instagram posts (e.g. behold.so) */
  igFeedUrl?: string;
}

const CDN = "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/";

/** Edition I — Mother's Day, May 2026.
 *  The upload held 24 frames, almost all of them the step-and-repeat backdrop:
 *  the same woman in orange appears in six of them and the same group of four
 *  in another eight. These eight are the distinct moments — one frame per set
 *  of people. Listed explicitly rather than generated, so a repeat cannot
 *  creep back in. */
const SUHBA_I_GALLERY = [3, 7, 8, 12, 13, 18, 21, 23].map(
  (n) => `${CDN}shb-${String(n).padStart(2, "0")}`,
);

/** Twenty distinct people photos curated from the shared photo library. */
export const PEOPLE_PHOTOS = [
  "/photos/hero/hero-allso-01.jpg",
  "/photos/hero/hero-auf-01.jpg",
  "/photos/hero/hero-cafenbo-01.jpg",
  "/photos/hero/hero-cafenbo-02.jpg",
  "/photos/hero/hero-glam-01.jpg",
  "/photos/hero/hero-kingfisher-01.jpg",
  "/photos/hero/hero-kingfisher-02.jpg",
  "/photos/hero/hero-lcw-01.jpg",
  "/photos/hero/hero-lcw-02.jpg",
  "/photos/hero/hero-medigah-01.jpg",
  "/photos/hero/hero-medigah-02.jpg",
  "/photos/hero/hero-people-01.jpg",
  "/photos/hero/hero-people-02.jpg",
  "/photos/hero/hero-people-03.jpg",
  "/photos/hero/hero-people-04.jpg",
  "/photos/hero/hero-plascon-01.jpg",
  "/photos/hero/hero-plascon-02.jpg",
  "/photos/hero/hero-suhba-attendee.jpg",
  "/photos/hero/hero-suhba-two-women.jpg",
  "/photos/hero/hero-trust-summit-keynote.jpg",
];
const SUHBA_II_GALLERY = PEOPLE_PHOTOS;

export const platforms: OwnedPlatform[] = [
  {
    slug: "the-tribe-vibe",
    num: "01",
    name: "The Tribe Vibe",
    tagline: "Lifestyle · Music · Culture · Community",
    shortDesc:
      "FID & Co.'s flagship experiential lifestyle platform, bringing together music, hospitality, creator culture and socially engaged urban audiences through curated day experiences.",
    intro:
      "More than an event, The Tribe Vibe has evolved into a lifestyle-driven cultural platform where entertainment, digital storytelling and brand engagement intersect. Hosted across some of Nairobi's most sought-after lifestyle venues.",
    highlights: [
      "Music and live entertainment",
      "Influencer culture and creator visibility",
      "Hospitality experiences",
      "Fashion and lifestyle moments",
      "Social-first audience engagement",
    ],
    partnerships: [
      "Sponsored experiences and installations",
      "Beverage and hospitality partnerships",
      "Fashion and lifestyle integrations",
      "Creator-led campaigns",
      "Content collaborations",
      "Digital amplification partnerships",
    ],
    image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/tribe-vibe",
    accent: "#d98038",
    logo: "/logos/tribe-vibe.png",
    logoDark: false,
    instagram: "https://www.instagram.com/the_tribevibe/",
    igFeedUrl: "https://feeds.behold.so/NGGpSLRU9Jo83uvQnNhZ",
    igPhotos: [
      "/photos/platforms/tribe-vibe/tribe-talk-01.jpg",
      "/photos/platforms/tribe-vibe/tribe-talk-02.jpg",
      "/photos/platforms/tribe-vibe/tribe-talk-03.jpg",
    ],
  },
  {
    slug: "suhba-series",
    num: "02",
    name: "Suhba Series",
    tagline: "Curated Conversations · Modern Identity · Thoughtful Experiences",
    shortDesc:
      "An intimate conversation platform created to foster meaningful dialogue around identity, leadership, wellbeing, finance, faith and modern African experiences.",
    intro:
      "Set within refined and intentionally curated environments, the series combines conversation, community and lifestyle experiences to create moments that feel both personal and culturally relevant. Suhba is intentionally designed for audiences seeking more thoughtful and meaningful experiences beyond traditional networking.",
    highlights: [
      "Curated panel discussions",
      "High tea and networking experiences",
      "Storytelling and moderated conversations",
      "Wellness and empowerment themes",
      "Brand and community engagement",
    ],
    partnerships: [
      "Title sponsorships",
      "Financial and wellness partnerships",
      "Product integration and experiential sampling",
      "Thought-leadership positioning",
      "Branded conversation segments",
      "Content and digital storytelling collaborations",
    ],
    editions: [
      {
        id: "I",
        label: "Edition I",
        title: "Mother's Day",
        held: "May 2026",
        blurb:
          "The sold-out debut. A Mother's Day gathering built around faith, financial literacy and sisterhood — the edition that established what a Suhba room feels like.",
        pressSlug: "suhba-series",
        gallery: SUHBA_I_GALLERY,
      },
      {
        id: "II",
        label: "Edition II",
        title: "Becoming Her",
        held: "October 2026",
        blurb:
          "Attendance doubled: over 300 women on what it means to be becoming her. Leadership, ambition and the distance between filling a room and changing it.",
        pressSlug: "suhba-series-ii",
        gallery: SUHBA_II_GALLERY,
        galleryNote:
          "Moments and conversations from Suhba Series — Edition II.",
      },
    ],
    partners: [
      // ── Edition I — Mother's Day, May 2026 ──
      { name: "ABSA La Riba", role: "Financial Partner", logo: "/logos/suhba-partners/absa.png", edition: "I" },
      { name: "Gulf Bank", role: "Banking Partner", logo: "/logos/suhba-partners/gulf-bank.png", edition: "I" },
      { name: "Luton Hospital Foundation", role: "Wellness & Community Partner", logo: "/logos/suhba-partners/luton-hospital-foundation.svg", edition: "I" },
      { name: "Kingfisher Nest Hotel", role: "Hospitality Partner", logo: "/logos/suhba-partners/kingfisher-nest-hotel.png", edition: "I" },
      { name: "Goodlife Pharmacy", role: "Wellness Partner", logo: "/logos/suhba-partners/goodlife-pharmacy.png", edition: "I" },
      { name: "Allso Beauty", role: "Beauty Partner", logo: "/logos/suhba-partners/allso-beauty.png", edition: "I" },
      { name: "Dessert Galore", role: "Experience Partner", edition: "I" },

      // ── Edition II — Becoming Her, October 2026 ──
      // Read off the branded activations in the Edition II build-out set
      // (FID/shb2-*). Where a partner has no logo here, no usable artwork was
      // reachable and the name is set in the display face instead.
      { name: "Safaricom Emerald", role: "Connectivity Partner", logo: "/logos/suhba-partners/safaricom.png", edition: "II" },
      { name: "Takaful Insurance of Africa", role: "Insurance Partner", logo: "/logos/suhba-partners/takaful-insurance-africa.png", edition: "II" },
      { name: "SIB Najah", role: "Ethical Investing Partner", logo: "/logos/suhba-partners/sib-najah.svg", edition: "II" },
      { name: "Mansa X Shariah", role: "Investment Partner", note: "SIB Najah", logo: "/logos/suhba-partners/mansa-x-shariah.png", edition: "II" },
      { name: "Shell V-Power", role: "Mobility Partner", note: "Vivo Energy Kenya", logo: "/logos/suhba-partners/shell-v-power.png", edition: "II" },
      { name: "Skyward Airlines", role: "Travel Partner", logo: "/logos/suhba-partners/skyward-airlines.png", edition: "II" },
      { name: "Taria Health", role: "Health Partner", logo: "/logos/suhba-partners/taria-health.png", edition: "II" },
      { name: "Allso Beauty", role: "Beauty Partner", logo: "/logos/suhba-partners/allso-beauty.png", edition: "II" },
      { name: "Lumiere Glow by Nimo", role: "Beauty Partner", edition: "II" },
      { name: "Melvins Tea", role: "Refreshment Partner", logo: "/logos/suhba-partners/melvins-tea.png", edition: "II" },
    ],
    gallery: SUHBA_I_GALLERY,
    image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/suhba-01",
    accent: "#750006",
    logo: "/logos/suhba-series.png",
    logoDark: false,
    instagram: "https://www.instagram.com/suhbaseries/",
    igFeedUrl: "https://feeds.behold.so/jaz3mTtJDWN6zqEY4rrx",
  },
  {
    slug: "the-capital-room",
    num: "03",
    name: "The Capital Room",
    tagline: "Leadership · Business · Influence · African Perspectives",
    shortDesc:
      "A conversation-led platform focused on leadership, entrepreneurship, business and the realities of building within African markets — bringing together founders, executives and changemakers.",
    intro:
      "Positioned at the intersection of business and culture, The Capital Room explores entrepreneurship, leadership, African business and investment, innovation, personal growth and modern influence. Unlike traditional business forums, it is designed to feel conversational, culturally grounded and accessible, while still maintaining depth and credibility.",
    highlights: [
      "Entrepreneurship and leadership journeys",
      "African business and investment conversations",
      "Innovation and market-building",
      "Personal growth and resilience",
      "Modern influence and cultural shifts",
    ],
    partnerships: [
      "Executive and leadership positioning",
      "Corporate and investment partnerships",
      "Thought leadership integrations",
      "Sponsored conversations and panels",
      "Business audience engagement",
      "Premium networking experiences",
    ],
    image: "https://res.cloudinary.com/dnrj0hbpy/image/upload/f_auto,q_auto,w_1800,c_limit/FID/podcast-set",
    accent: "#1c1c1c",
    logo: "/logos/capital-room.png",
    logoDark: true,
  },
];

export function getPlatformBySlug(slug: string): OwnedPlatform | undefined {
  return platforms.find((p) => p.slug === slug);
}
