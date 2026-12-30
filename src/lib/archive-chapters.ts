import { studioImage } from "./studio-image";

/**
 * Private Wardrobe archive chapters from the Archive Lookbook (Nov 15, 2026).
 * Chapter titles are editorial names, not evidence of a shoot location.
 * Source IDs locate assets; they are not customer copy.
 */

export type ArchiveView = {
  src: string;
  alt: string;
  label: string;
  width?: number;
  height?: number;
  /** CSS object-position for cover crops, e.g. "82% 50%" to keep a subject in frame. */
  position?: string;
};

export type ArchiveChapter = {
  slug: string;
  title: string;
  number: string;
  palette: string;
  /** Customer-facing card line */
  line: string;
  action: string;
  primary: ArchiveView;
  alternates: ArchiveView[];
  /** Piece refs available to discuss (line register where known) */
  pieceNotes: string[];
  /** Prefer this runner when linking footwear from the look */
  runnerId?: string;
  /** Launch entrance on Private Wardrobe */
  featured?: boolean;
  /** Single look used on the homepage wardrobe invitation (not repeated in home archive strip) */
  homeInvite?: boolean;
  /** Current footwear pictured in the look, linked from the chapter page. */
  footwear?: { label: string; href: string };
};

export const ARCHIVE_CHAPTERS: ArchiveChapter[] = [
  {
    slug: "miami-arrival",
    title: "Miami Arrival",
    number: "01",
    palette: "Pale sage / Butter / Warm white",
    line: "Pale sage, a butter layer and a clean, full-length silhouette.",
    action: "Explore Miami Arrival",
    primary: {
      src: "/wardrobe/archive/miami-arrival-travertine.webp",
      alt: "A man walks past a travertine arcade by the sea in a pale sage zip jacket and trouser, butter turtleneck and butter 0101 Genesis, carrying an ivory and tan holdall",
      label: "Primary look",
      position: "70% 40%",
    },
    alternates: [
      {
        src: "/wardrobe/archive/miami-arrival-afternoon.webp",
        width: 1672,
        height: 941,
        alt: "Afternoon: ivory open-knit polo, chocolate pleated trousers and butter 0101 Genesis, with the ivory and tan holdall",
        label: "Afternoon",
      },
      {
        src: "/wardrobe/archive/miami-arrival-evening.webp",
        width: 2576,
        height: 1449,
        alt: "Evening: navy half-zip knit, stone drawstring trousers and butter 0101 Genesis, leaning on a travertine wall above the sea",
        label: "Evening",
      },
      {
        src: "/wardrobe/archive/miami-arrival-genesis-detail.webp",
        width: 1672,
        height: 941,
        alt: "0101 Genesis in Butter Yellow, close up: gathered collar and sculpted wave sole",
        label: "0101 Genesis · Butter Yellow",
      },
      {
        src: "/wardrobe/archive/miami-arrival-label-detail.webp",
        width: 1479,
        height: 1063,
        alt: "The woven MADE SAiNT label at the hem of the navy half-zip knit",
        label: "The house label",
      },
    ],
    pieceNotes: ["Pale sage zip jacket", "Matching pleated trouser", "Butter turtleneck", "0101 Genesis, Butter Yellow"],
    footwear: { label: "View 0101 Genesis, Butter Yellow", href: "/collection/0101-genesis-leather" },
    featured: true,
    homeInvite: true,
  },
  {
    slug: "brooklyn-after-dark",
    title: "Brooklyn After Dark",
    number: "02",
    palette: "Black / Butter / Denim",
    line: "Black wool zip jacket, a butter turtleneck and a generous black trouser. The denim duffel in hand.",
    action: "Explore Brooklyn After Dark",
    primary: {
      src: "/wardrobe/archive/brooklyn-after-dark-corridor.webp",
      alt: "A woman walks a backstage corridor in a black wool zip jacket, butter turtleneck and wide black trouser, carrying a MADE SAiNT denim-trim duffel",
      label: "Primary look",
      position: "79% 50%",
    },
    alternates: [
      {
        src: "/wardrobe/archive/brooklyn-after-dark-primary.webp",
        alt: "Black outerwear with grey at the neck and a generous trouser, full length",
        label: "Earlier styling",
      },
      {
        src: "/wardrobe/archive/brooklyn-after-dark-alt.webp",
        alt: "A woman in a black wool zip jacket, grey roll neck and wide black trouser",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Black wool zip jacket", "Butter turtleneck", "Generous black trouser", "Denim-trim duffel"],
    featured: true,
  },
  {
    slug: "course-to-club",
    title: "Course to Club",
    number: "03",
    palette: "Blue jersey / White shirt / Denim",
    line: "The blue jersey over a shirt and tie. Denim changes the register.",
    action: "Explore Course to Club",
    primary: {
      src: "/wardrobe/archive/course-to-club-primary.webp",
      alt: "Blue printed jersey over a white shirt and navy tie with light wash denim",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/course-to-club-alt.webp",
        alt: "A man in a blue printed football jersey over a shirt and tie, with mineral blue suede shorts",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Blue printed jersey", "Shirt and tie as styling", "Denim", "Runner as pictured"],
    runnerId: "ms-runner-1101-navy",
    featured: true,
  },
  {
    slug: "camel-residence",
    title: "Camel Residence",
    number: "04",
    palette: "Camel / Ochre / Black",
    line: "Camel tailoring with ochre depth and a black accent.",
    action: "Explore Camel Residence",
    primary: {
      src: "/wardrobe/archive/camel-residence-primary.webp",
      alt: "Camel Forerunner jacket and trouser laid flat, front and back, with Saint John across the back",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/camel-residence-alt.webp",
        alt: "A woman in the camel Forerunner jacket by the sea, Saint John the Baptist artwork across the back",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Camel jacket", "Matching trouser", "Accent pieces as pictured"],
  },
  {
    slug: "olive-saint",
    title: "Olive Saint",
    number: "05",
    palette: "Olive / Chocolate",
    line: "Olive against chocolate — a quiet, grounded register.",
    action: "Explore Olive Saint",
    primary: {
      src: "/wardrobe/archive/olive-saint-primary.webp",
      alt: "A man in an olive green overshirt jacket and matching tailored trouser against a stone wall",
      label: "Primary look",
    },
    alternates: [
      {
        src: studioImage("/wardrobe/archive/olive-saint-alt.webp"),
        width: 1536,
        height: 1024,
        alt: "A man seated in a matching olive green jacket and trouser",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Olive outer layer", "Chocolate accents", "Trouser as pictured"],
  },
  {
    slug: "blue-hour",
    title: "Blue Hour",
    number: "06",
    palette: "Slate blue / Charcoal / Black",
    line: "Slate blue into charcoal — evening weight without ceremony.",
    action: "Explore Blue Hour",
    primary: {
      src: "/wardrobe/archive/blue-hour-primary.webp",
      alt: "A man walking in a slate blue jacket and matching trouser with black shoes",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/blue-hour-alt.webp",
        alt: "The slate blue jacket from behind, with saint artwork across the back",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Slate blue layer", "Charcoal pieces", "Black accents as pictured"],
  },
  {
    slug: "private-departure",
    title: "Private Departure",
    number: "07",
    palette: "Ivory / Butter / Burgundy / Chestnut",
    line: "Ivory nylon and suede slings, grounded by Chestnut Saint Fold sneakers.",
    action: "Explore Private Departure",
    primary: {
      src: "/wardrobe/archive/private-departure-chestnut-butter.webp",
      alt: "Seated in an ivory nylon set with a butter suede sling and Chestnut Saint Fold sneakers",
      label: "Butter sling",
      position: "50% 50%",
    },
    alternates: [
      {
        src: "/wardrobe/archive/private-departure-chestnut-burgundy.webp",
        alt: "Seated in an ivory nylon set with a burgundy suede sling and Chestnut Saint Fold sneakers",
        label: "Burgundy sling",
      },
      {
        src: "/wardrobe/archive/private-departure-chestnut-standing.webp",
        alt: "Full-length standing look with an ivory zip set, butter suede sling, and Chestnut Saint Fold sneakers",
        label: "Standing look",
      },
    ],
    pieceNotes: [
      "Ivory crinkled nylon zip jacket with a stand collar and tonal embroidery",
      "Matching trousers with a pressed crease and a gentle taper",
      "Suede sling in butter or burgundy",
      "Chestnut Saint Fold leather sneakers with cream waves, burgundy insets, and brown soles",
    ],
    footwear: { label: "Explore the Saint Fold Sneaker", href: "/collection/saint-fold-sneaker?color=Espresso" },
  },
  {
    slug: "gallery-opening",
    title: "Gallery Opening",
    number: "08",
    palette: "Dusty rose / Petrol / Chocolate",
    line: "Dusty rose against petrol. A close view of color and proportion.",
    action: "Explore Gallery Opening",
    primary: {
      src: "/wardrobe/archive/gallery-opening-primary.webp",
      alt: "Dusty rose set over a petrol turtleneck with chocolate runners, full length",
      label: "Primary look",
    },
    alternates: [
      {
        src: studioImage("/wardrobe/archive/gallery-opening-alt.webp"),
        width: 1536,
        height: 1024,
        alt: "A man seated in a dusty rose zip blouson and matching trouser",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Dusty rose zip set", "Petrol turtleneck", "Chocolate runner as pictured"],
    runnerId: "ms-runner-1101-butter",
    featured: true,
  },
  {
    slug: "downtown-denim",
    title: "Downtown Denim",
    number: "09",
    palette: "Washed black / Cream / Butter",
    line: "Washed black denim with cream and butter against the city grain.",
    action: "Explore Downtown Denim",
    primary: {
      src: "/wardrobe/archive/downtown-denim-primary.webp",
      alt: "A man in a boxy washed black denim zip jacket over an ivory T-shirt",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/downtown-denim-alt.webp",
        alt: "A man in a black oversized jacket with a butter yellow suede crossbody and slim black trouser",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Washed black denim", "Cream layer", "Butter accent as pictured"],
  },
  {
    slug: "winter-tunnel",
    title: "Winter Tunnel",
    number: "10",
    palette: "Taupe / Butter / Grey",
    line: "Taupe, butter and grey — warmth for the in-between hours.",
    action: "Explore Winter Tunnel",
    primary: {
      src: "/wardrobe/archive/winter-tunnel-primary.webp",
      alt: "A man in a taupe velour tracksuit with butter yellow piping",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/winter-tunnel-alt.webp",
        alt: "Taupe velour track jacket with butter yellow piping and a crest at the chest",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Taupe outer layer", "Butter knit", "Grey accents as pictured"],
  },
  {
    slug: "clubhouse-social",
    title: "Clubhouse Social",
    number: "11",
    palette: "Cream jersey / Brown / Light blue",
    line: "A cream jersey with brown and light blue — social without noise.",
    action: "Explore Clubhouse Social",
    primary: {
      src: "/wardrobe/archive/clubhouse-social-primary.webp",
      alt: "A man in a cream printed football jersey over a blue shirt and tie, with wide charcoal trousers",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/clubhouse-social-alt.webp",
        alt: "Two men on the steps in cream printed football jerseys over shirts and ties, with brown shorts",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Cream printed jersey", "Brown accents", "Light blue layer as pictured"],
  },
  {
    slug: "weekend-residence",
    title: "Weekend Residence",
    number: "12",
    palette: "Petrol teal / Chocolate / Charcoal",
    line: "Petrol teal into chocolate and charcoal — the weekend at ease.",
    action: "Explore Weekend Residence",
    primary: {
      src: "/wardrobe/archive/weekend-residence-primary.webp",
      alt: "A man in a petrol green velour tracksuit with rust piping",
      label: "Primary look",
    },
    alternates: [
      {
        src: "/wardrobe/archive/weekend-residence-alt.webp",
        alt: "A man walking in a petrol green velour tracksuit",
        label: "Alternate styling",
      },
    ],
    pieceNotes: ["Petrol teal layer", "Chocolate pieces", "Charcoal accents as pictured"],
  },
];

export const FEATURED_ARCHIVE_CHAPTERS = ARCHIVE_CHAPTERS.filter((chapter) => chapter.featured);

/** Homepage wardrobe invitation look — one full archive silhouette. */
export const HOME_INVITE_CHAPTER =
  ARCHIVE_CHAPTERS.find((chapter) => chapter.homeInvite) ?? FEATURED_ARCHIVE_CHAPTERS[0]!;

/** Selected chapters on the homepage strip — excludes the invite look so it is not duplicated. */
export const HOME_ARCHIVE_CHAPTERS = FEATURED_ARCHIVE_CHAPTERS.filter((chapter) => !chapter.homeInvite).concat(
  ARCHIVE_CHAPTERS.filter((chapter) => chapter.slug === "camel-residence"),
).slice(0, 4);

export function archiveChapterBySlug(slug: string) {
  return ARCHIVE_CHAPTERS.find((chapter) => chapter.slug === slug);
}
