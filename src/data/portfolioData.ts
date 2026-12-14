export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: "Brand & Logo" | "Motion & Video" | "Packaging & Print" | "Digital & Code";
  year: string;
  description: string;
  tags: string[];
  deliverables: string[];
  accent: string;
  bg: string;
  border: string;
  image?: string;
  artType: "statue" | "waves" | "astronaut" | "cube" | "collage" | "geo" | "circuit" | "bloom" | "neon" | "reel";
  play?: boolean;
  client?: string;
  duration?: string;
}

export interface OrbitTool {
  slug: string;
  name: string;
  color: string;
  tileBg: string;
  angleOffset: number;
}

export const ORBIT_TOOLS: OrbitTool[] = [
  { slug: "premiere-pro", name: "Premiere Pro", color: "#FF4D9D", tileBg: "#2A1020", angleOffset: 0 },
  { slug: "illustrator", name: "Illustrator", color: "#DDF35B", tileBg: "#1F240D", angleOffset: 33 },
  { slug: "coreldraw", name: "CorelDRAW", color: "#4ADE80", tileBg: "#0D2315", angleOffset: 66 },
  { slug: "davinci-resolve", name: "DaVinci Resolve", color: "#A9E6FF", tileBg: "#10212B", angleOffset: 99 },
  { slug: "github", name: "GitHub", color: "#FFFBF5", tileBg: "#1F1E1D", angleOffset: 132 },
  { slug: "docker", name: "Docker", color: "#A9E6FF", tileBg: "#0D202C", angleOffset: 165 },
  { slug: "vercel", name: "Vercel", color: "#DDF35B", tileBg: "#1A1C12", angleOffset: 198 },
  { slug: "react", name: "React", color: "#A9E6FF", tileBg: "#0B1D2C", angleOffset: 231 },
  { slug: "photoshop", name: "Photoshop", color: "#6A45FF", tileBg: "#171233", angleOffset: 264 },
  { slug: "after-effects", name: "After Effects", color: "#FF4D9D", tileBg: "#230F21", angleOffset: 297 },
  { slug: "lightroom", name: "Lightroom", color: "#A9E6FF", tileBg: "#0E212E", angleOffset: 330 },
];

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: "branding",
    title: "Neon Market Co.",
    subtitle: "Complete Visual Identity & Brand System",
    category: "Brand Identity",
    filterGroup: "Brand & Logo",
    year: "2026",
    client: "Neon Market Streetwear",
    duration: "6 Weeks",
    description:
      "Full visual identity system with custom geometric wordmark, modular packaging stickers, neon color tokens, and social launch templates.",
    tags: ["Wordmark", "Brand Book", "Apparel"],
    deliverables: [
      "Primary & Stacked Wordmarks",
      "Typography & Color Token System",
      "Lookbook & Packaging Mockups",
      "Social Launch Kit (24 Templates)",
    ],
    accent: "#FF4D9D",
    bg: "#161415",
    border: "#FF4D9D",
    image: "/src/assets/images/neon_market_identity_1796837837172.jpg",
    artType: "statue",
  },
  {
    id: "motion",
    title: "Acid Series Vol. 2",
    subtitle: "Kinetic Typography & Experimental Motion",
    category: "2D Animation",
    filterGroup: "Motion & Video",
    year: "2026",
    client: "Chennai Sound Collective",
    duration: "4 Weeks",
    description:
      "High-contrast kinetic wave posters, rhythmic type loops, and audio-reactive stage visuals crafted for an underground electronic showcase.",
    tags: ["Kinetic Type", "After Effects", "Print"],
    deliverables: [
      "12 Animated Stage Loops (4K)",
      "A2 Risograph Poster Series",
      "Instagram Reel Teasers",
      "Motion Style Guidelines",
    ],
    accent: "#DDF35B",
    bg: "#12151C",
    border: "#DDF35B",
    image: "/src/assets/images/acid_series_motion_1796837838728.jpg",
    artType: "waves",
  },
  {
    id: "video-editing",
    title: "Motion Cut Reel",
    subtitle: "Commercial Showreel, Grading & VFX",
    category: "Video Editing",
    filterGroup: "Motion & Video",
    year: "2026",
    client: "SPIKEY Studio Reel",
    duration: "2024–2026",
    description:
      "90-second high-tempo commercial edit blending dynamic speed ramps, DaVinci Resolve film grading, and seamless 3D camera projections.",
    tags: ["Premiere Pro", "DaVinci Resolve", "VFX"],
    deliverables: [
      "90s 4K Master Showreel",
      "Custom Sound Design & Mix",
      "Kinetic Lower-Thirds Pack",
      "Vertical 9:16 Social Cuts",
    ],
    accent: "#A9E6FF",
    bg: "#12131A",
    border: "#A9E6FF",
    image: "/src/assets/images/motion_cut_showreel_1796837839218.jpg",
    artType: "astronaut",
    play: true,
  },
  {
    id: "packaging",
    title: "Spice Route Box",
    subtitle: "Structural Dielines & Foil Packaging",
    category: "Packaging Design",
    filterGroup: "Packaging & Print",
    year: "2025",
    client: "Spice Route Roasters",
    duration: "5 Weeks",
    description:
      "Tactile rigid box architecture with custom isometric iconography, hot-foil accents, and shelf-ready retail typography.",
    tags: ["Dielines", "Foil Stamp", "3D Mockups"],
    deliverables: [
      "Custom CAD Box Dielines",
      "3 SKU Label Variations",
      "Gold Foil & Emboss Plates",
      "Photorealistic 3D Packshots",
    ],
    accent: "#FF4D9D",
    bg: "#171412",
    border: "#FF4D9D",
    image: "/src/assets/images/spice_route_packaging_1796837838552.jpg",
    artType: "cube",
  },
  {
    id: "social-media",
    title: "Circuit UI System",
    subtitle: "Interactive Web & Campaign Visuals",
    category: "Digital & Code",
    filterGroup: "Digital & Code",
    year: "2026",
    client: "Circuit Dev Studio",
    duration: "4 Weeks",
    description:
      "Design-engineered campaign landing pages, interactive React micro-interactions, and cohesive launch graphics built for speed.",
    tags: ["React", "Tailwind", "Campaign Kit"],
    deliverables: [
      "Interactive React Landing Page",
      "Custom SVG Icon Library",
      "Dark-Mode Design System",
      "Product Launch Carousels",
    ],
    accent: "#6A45FF",
    bg: "#13141C",
    border: "#6A45FF",
    image: "/src/assets/images/circuit_ui_system_1796837837327.jpg",
    artType: "collage",
  },
];

export const SERVICE_CATEGORIES = [
  "Logo Design",
  "Brand Identity",
  "Business Card Design",
  "Brochures & Pamphlets",
  "Catalog Design",
  "Video Editing",
  "2D Animation",
  "Illustration",
  "Packaging Design",
  "Product Design",
  "Social Media Content",
  "Print Media",
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export const CATEGORY_PROJECTS: Record<ServiceCategory, PortfolioProject[]> = {
  "Logo Design": [
    {
      id: "logo-1",
      title: "Spice Route Mark",
      subtitle: "Geometric Monogram & Grid System",
      category: "Logo Design",
      filterGroup: "Brand & Logo",
      year: "2026",
      description: "A minimal geometric wordmark built on golden-ratio grid principles for a Chennai-based artisan brand.",
      tags: ["Mark System", "Grid Construction", "Color Token"],
      deliverables: ["Primary & Secondary Marks", "Grid Construction Sheet", "Monochrome & Reversed Exports"],
      accent: "#FF4D9D",
      bg: "#171316",
      border: "#FF4D9D",
      artType: "geo",
    },
    {
      id: "logo-2",
      title: "Circuit Studio ID",
      subtitle: "Dark-Mode Developer Monogram",
      category: "Logo Design",
      filterGroup: "Brand & Logo",
      year: "2026",
      description: "Dark-mode icon-first identity for an independent engineering studio — monogram, motion variant, and favicon suite.",
      tags: ["Monogram", "Dark Mode", "Motion Variant"],
      deliverables: ["SVG Vector Master", "Animated App Loader", "Favicon & OpenGraph Badges"],
      accent: "#A9E6FF",
      bg: "#11161C",
      border: "#A9E6FF",
      artType: "circuit",
    },
    {
      id: "logo-3",
      title: "Pop Bloom Identity",
      subtitle: "Botanical Ink-Stroke Wordmark",
      category: "Logo Design",
      filterGroup: "Brand & Logo",
      year: "2025",
      description: "Hand-lettered logo paired with crisp ink-stroke petals for an independent florist pop-up brand.",
      tags: ["Hand-Lettered", "Petal Motif", "Ink Stroke"],
      deliverables: ["Custom Calligraphic Wordmark", "Sticker & Stamp Kit", "Bag Print Templates"],
      accent: "#DDF35B",
      bg: "#161812",
      border: "#DDF35B",
      artType: "bloom",
    },
    {
      id: "logo-4",
      title: "Neon Grid Logotype",
      subtitle: "Streetwear Custom Bezier Type",
      category: "Logo Design",
      filterGroup: "Brand & Logo",
      year: "2026",
      description: "High-contrast modular typographic mark for a streetwear label — custom bezier letterforms built for embroidery and screen print.",
      tags: ["Custom Type", "Streetwear", "Embroidery"],
      deliverables: ["Custom Vector Lettering", "Woven Neck Label Spec", "Screen-Print Separations"],
      accent: "#6A45FF",
      bg: "#13121E",
      border: "#6A45FF",
      artType: "neon",
    },
  ],
  "Brand Identity": [
    FEATURED_PROJECTS[0],
    {
      id: "brand-2",
      title: "Drift Skate Collective",
      subtitle: "Apparel, Zine & Sticker Identity",
      category: "Brand Identity",
      filterGroup: "Brand & Logo",
      year: "2025",
      description: "Raw concrete-and-chrome identity for a skate collective — includes deck graphics, editorial zine, and die-cut stickers.",
      tags: ["Zine", "Apparel", "Sticker Sheet"],
      deliverables: ["Skate Deck Graphics (4x)", "24-Page Lookbook Zine", "Die-Cut Sticker Sheet"],
      accent: "#A9E6FF",
      bg: "#11161C",
      border: "#A9E6FF",
      artType: "geo",
    },
    {
      id: "brand-3",
      title: "Bloom Tea House",
      subtitle: "Soft-Luxe Botanical System",
      category: "Brand Identity",
      filterGroup: "Brand & Logo",
      year: "2025",
      description: "Artisanal tea house identity with botanical illustrations, gold foil stamp guides, and retail tin packaging.",
      tags: ["Botanical", "Foil Guide", "Tin System"],
      deliverables: ["Brand Guidelines PDF", "Custom Tin Artwork", "Menu & Coaster Print Files"],
      accent: "#DDF35B",
      bg: "#161812",
      border: "#DDF35B",
      artType: "bloom",
    },
    {
      id: "brand-4",
      title: "Veloce Mobility",
      subtitle: "Electric Micro-Transit Identity",
      category: "Brand Identity",
      filterGroup: "Brand & Logo",
      year: "2026",
      description: "Precision geometric identity and digital HUD language for an urban e-bike startup.",
      tags: ["HUD UI", "Wordmark", "Fleet Livery"],
      deliverables: ["Vehicle Decal Specs", "Mobile App UI Kit", "Brand Motion Stings"],
      accent: "#FF4D9D",
      bg: "#171316",
      border: "#FF4D9D",
      artType: "circuit",
    },
  ],
  "Business Card Design": createFallbackProjects("Business Card Design", "Brand & Logo", ["Spot UV Finish", "Double-Sided Layout", "QR vCard"]),
  "Brochures & Pamphlets": createFallbackProjects("Brochures & Pamphlets", "Packaging & Print", ["Tri-Fold Grid", "CMYK Print Ready", "Editorial Type"]),
  "Catalog Design": createFallbackProjects("Catalog Design", "Packaging & Print", ["Multi-Page InDesign", "Product Spec Tables", "Print & PDF"]),
  "Video Editing": [
    FEATURED_PROJECTS[2],
    {
      id: "vid-2",
      title: "Brand Launch Film",
      subtitle: "Color-Graded Product Reveal",
      category: "Video Editing",
      filterGroup: "Motion & Video",
      year: "2026",
      description: "Product launch film featuring calibrated DaVinci color grading, custom lower-thirds, and rhythmic sound design.",
      tags: ["Color Grade", "Lower-Thirds", "4K Master"],
      deliverables: ["60s Hero Film", "15s Cutdowns (3x)", "Clean SRT Subtitles"],
      accent: "#A9E6FF",
      bg: "#11161C",
      border: "#A9E6FF",
      artType: "reel",
      play: true,
    },
    {
      id: "vid-3",
      title: "Social Cut Series",
      subtitle: "Vertical Hook-First Reels",
      category: "Video Editing",
      filterGroup: "Motion & Video",
      year: "2026",
      description: "Six-part vertical video series engineered for retention — punchy hook edits, animated captions, and beat-locked transitions.",
      tags: ["Reels", "Hook Cuts", "Music Sync"],
      deliverables: ["6 Vertical 9:16 Edits", "Animated Caption Templates", "Thumbnail Frames"],
      accent: "#FF4D9D",
      bg: "#171316",
      border: "#FF4D9D",
      artType: "circuit",
      play: true,
    },
    {
      id: "vid-4",
      title: "Festival Aftermovie",
      subtitle: "Multicam Event Recap",
      category: "Video Editing",
      filterGroup: "Motion & Video",
      year: "2025",
      description: "Single-day design conference condensed into a 3-minute cinematic recap with multicam sync and branded title cards.",
      tags: ["Multicam", "Sound Mix", "Title Cards"],
      deliverables: ["3-Minute Recap Film", "Speaker Teaser Clips", "Sponsor Bumper Pack"],
      accent: "#DDF35B",
      bg: "#161812",
      border: "#DDF35B",
      artType: "geo",
      play: true,
    },
  ],
  "2D Animation": [
    FEATURED_PROJECTS[1],
    {
      id: "anim-2",
      title: "Fintech Explainer Loop",
      subtitle: "60s Isometric Icon Motion",
      category: "2D Animation",
      filterGroup: "Motion & Video",
      year: "2026",
      description: "Crisp 60-second looping product explainer built with custom vector rigs and seamless UI transitions.",
      tags: ["After Effects", "Lottie", "Fintech"],
      deliverables: ["60s Master MP4", "Lottie JSON Micro-Animations", "Storyboard Frames"],
      accent: "#DDF35B",
      bg: "#161812",
      border: "#DDF35B",
      artType: "reel",
      play: true,
    },
    {
      id: "anim-3",
      title: "Studio Logo Sting",
      subtitle: "3-Second Sonic Logo Reveal",
      category: "2D Animation",
      filterGroup: "Motion & Video",
      year: "2026",
      description: "Three-second logo sting combining path-drawn geometry, subtle chromatic flare, and bespoke audio hit.",
      tags: ["Logo Reveal", "Path Draw", "Audio Hit"],
      deliverables: ["ProRes 4444 Alpha Export", "MP4 YouTube Bumper", "GIF Loop"],
      accent: "#A9E6FF",
      bg: "#11161C",
      border: "#A9E6FF",
      artType: "neon",
    },
    {
      id: "anim-4",
      title: "Social Motion Kit",
      subtitle: "20-Asset Reusable Story Pack",
      category: "2D Animation",
      filterGroup: "Motion & Video",
      year: "2025",
      description: "Modular After Effects & Premiere MOGRT pack: animated story frames, lower-thirds, and looping grid backgrounds.",
      tags: ["MOGRT", "Story Frames", "Templates"],
      deliverables: ["20 Editable MOGRT Files", "Usage Guide Video", "Font & Color Controls"],
      accent: "#FF4D9D",
      bg: "#171316",
      border: "#FF4D9D",
      artType: "circuit",
    },
  ],
  "Illustration": createFallbackProjects("Illustration", "Brand & Logo", ["Vector Line Art", "Editorial Color", "High-Res Print"]),
  "Packaging Design": [
    FEATURED_PROJECTS[3],
    ...createFallbackProjects("Packaging Design", "Packaging & Print", ["Die-Cut Spec", "Pantone Match", "3D Packshot"]).slice(0, 3),
  ],
  "Product Design": [
    FEATURED_PROJECTS[4],
    ...createFallbackProjects("Product Design", "Digital & Code", ["React & TypeScript", "Figma System", "Responsive UI"]).slice(0, 3),
  ],
  "Social Media Content": createFallbackProjects("Social Media Content", "Digital & Code", ["Carousel Kit", "Campaign Grid", "Story Templates"]),
  "Print Media": createFallbackProjects("Print Media", "Packaging & Print", ["CMYK Pre-Press", "Bleed & Trim", "Editorial Grid"]),
};

function createFallbackProjects(
  categoryName: string,
  filterGroup: PortfolioProject["filterGroup"],
  tags: string[]
): PortfolioProject[] {
  const arts: PortfolioProject["artType"][] = ["geo", "circuit", "bloom", "neon"];
  const accents = ["#FF4D9D", "#DDF35B", "#A9E6FF", "#6A45FF"];
  const subtitles = [
    "Concept System & Visual Craft",
    "Production Layout & Asset Suite",
    "Editorial Direction & Execution",
    "Custom Strategy & Final Deliverables",
  ];
  return arts.map((artType, idx) => {
    const accent = accents[idx % accents.length];
    return {
      id: `${categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${idx + 1}`,
      title: `${categoryName} 0${idx + 1}`,
      subtitle: subtitles[idx],
      category: categoryName,
      filterGroup,
      year: idx === 3 ? "2025" : "2026",
      description: `Purpose-built ${categoryName.toLowerCase()} deliverables crafted for clarity, visual impact, and seamless print or digital production.`,
      tags,
      deliverables: [
        `${categoryName} Master Files`,
        "Color & Typography Spec",
        "Production-Ready Exports",
        "Client Review Mockups",
      ],
      accent,
      bg: "#151416",
      border: accent,
      artType,
    };
  });
}

export const ALL_PROJECTS: PortfolioProject[] = [
  ...FEATURED_PROJECTS,
  ...CATEGORY_PROJECTS["Logo Design"].slice(0, 3),
  ...CATEGORY_PROJECTS["Brand Identity"].slice(1, 3),
  ...CATEGORY_PROJECTS["Video Editing"].slice(1, 3),
  ...CATEGORY_PROJECTS["2D Animation"].slice(1, 3),
];

export const ABOUT_SERVICES = [
  {
    num: "01",
    tag: "DISCOVER",
    title: "Brand Identity & Logo Design",
    subtitle: "Make the right mark before making it loud.",
    desc: "Visual identity systems — geometric logotypes, typography pairings, color tokens, and comprehensive brand books.",
    points: "Wordmarks · Brand Books · Color Tokens",
  },
  {
    num: "02",
    tag: "DESIGN",
    title: "Packaging & Print Systems",
    subtitle: "Tactile craft built for physical shelves.",
    desc: "Structural box dielines, foil stamp specs, editorial print layouts, brochures, and photorealistic 3D mockups.",
    points: "CAD Dielines · CMYK Pre-Press · Foil Specs",
  },
  {
    num: "03",
    tag: "INTERACT",
    title: "Video Editing & 2D Motion",
    subtitle: "Bring stories to life with rhythm and frame precision.",
    desc: "Commercial cuts, After Effects kinetic typography, Premiere Pro timelines, and calibrated DaVinci Resolve grading.",
    points: "4K Reels · Kinetic Type · Color Grading",
  },
  {
    num: "04",
    tag: "BUILD",
    title: "Interactive Design & Modern Code",
    subtitle: "Turn visual craft into responsive, living interfaces.",
    desc: "Design-engineered web experiences in React, TypeScript, and Tailwind CSS that bridge brand and product.",
    points: "React · TypeScript · Motion Systems",
  },
];

export const STUDIO_TIMELINE = [
  {
    num: "01",
    period: "2026 · CURRENT",
    title: "Independent Graphic Designer & Creative Technologist",
    desc: "Partnering with startups, streetwear labels, and music collectives worldwide across brand identity, packaging systems, 4K motion reels, and interactive React web builds.",
  },
  {
    num: "02",
    period: "2024–2025",
    title: "Motion Direction & Commercial Post-Production",
    desc: "Edited and color-graded brand launch films, kinetic typography stage visuals, and vertical retention series in Premiere Pro, After Effects, and DaVinci Resolve.",
  },
  {
    num: "03",
    period: "2022–2024",
    title: "Brand Identity, Print & Structural Packaging",
    desc: "Designed 40+ visual identity systems, print catalogs, and custom foil-stamped rigid box dielines using Illustrator, Photoshop, and CorelDRAW.",
  },
  {
    num: "04",
    period: "ONGOING",
    title: "Experimental Type & Interactive Code Studies",
    desc: "Exploring generative canvas typography, playful micro-interactions, and expressive creative tooling through self-initiated studio experiments.",
  },
];

export const STUDIO_PRINCIPLES = [
  {
    num: "01",
    symbol: "◎",
    title: "Keep it clear",
    desc: "Remove visual noise so the core message hits immediately—whether on a billboard, bottle label, or browser viewport.",
  },
  {
    num: "02",
    symbol: "✳",
    title: "Start with intent",
    desc: "Understand the audience, mood, and medium before opening Illustrator or writing a single line of React.",
  },
  {
    num: "03",
    symbol: "✦",
    title: "Make it tactile",
    desc: "Digital products feel memorable when they carry the warmth, rhythm, and deliberate craft of physical print and film.",
  },
  {
    num: "04",
    symbol: "▤",
    title: "Ship production-ready",
    desc: "Every handoff arrives organized—clean CMYK separations, ProRes masters, or typed React components ready for launch.",
  },
];

export const STUDIO_FAQ = [
  {
    num: "01",
    question: "What kind of creative work do you take on?",
    answer:
      "My practice spans four connected pillars: brand identity & logo systems, packaging & print media, commercial video editing & 2D motion graphics, and interactive React web experiences.",
  },
  {
    num: "02",
    question: "Can you handle both visual design and modern code?",
    answer:
      "Yes. Because I design in Illustrator/Photoshop/After Effects and build in React + TypeScript, your visual identity, motion assets, and live website stay 100% cohesive from concept to deployment.",
  },
  {
    num: "03",
    question: "What deliverables are included in a project?",
    answer:
      "Depending on scope, you receive structured vector masters (AI/SVG), print-ready CMYK dielines, 4K ProRes/MP4 video exports, brand guideline tokens, or clean production-ready React code.",
  },
  {
    num: "04",
    question: "Where are you based and how do we start?",
    answer:
      "I’m based in Chennai, India and collaborate remotely with clients worldwide. Click 'Let’s talk' to share your goals and timeline—I respond to every brief within 24 hours.",
  },
];

export const STUDIO_TOOLKIT = [
  { abbr: "Ai", name: "Illustrator", accent: "#DDF35B", bg: "#1B1E0D" },
  { abbr: "Ps", name: "Photoshop", accent: "#A9E6FF", bg: "#0E1D26" },
  { abbr: "Ae", name: "After Effects", accent: "#FF4D9D", bg: "#24101B" },
  { abbr: "Pr", name: "Premiere Pro", accent: "#C084FC", bg: "#1D1029" },
  { abbr: "Lr", name: "Lightroom", accent: "#A9E6FF", bg: "#0E1D26" },
  { abbr: "CD", name: "CorelDRAW", accent: "#4ADE80", bg: "#0C2014" },
  { abbr: "DV", name: "DaVinci Resolve", accent: "#DDF35B", bg: "#1B1E0D" },
  { abbr: "Re", name: "React & Code", accent: "#6A45FF", bg: "#161229" },
];
