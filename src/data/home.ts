import type { Belief, Client, OdoStat, Product, Testimonial } from "./types";

export const intro = {
  kickerBefore: "Inside the ",
  kickerW: "W",
  kickerAfter: "orkshop of",
  name: "THOMAS BRANDON",
  inspectTag: "h1.thomas-brandon",
  inspectDim: "1240 × 134",
  split: ["designing", "products"],
  hint: "Scroll to explore",
  portrait: { src: "/images/hero-wide.webp", alt: "Portrait of Thomas Brandon smiling" },
  role: "Product designer · Founder · Code lover",
  line: "I design and build digital products, tools and the small companies behind them.",
};

/** Letters of the hello word. Groups wrap together; classes cycle tb_w1…tb_w7 as in the original. */
export const hello = {
  label: "Hi, I’m Thomas.",
  groups: [
    ["H", "i", ","],
    ["I", "’", "m"],
    ["T", "h", "o", "m", "a", "s", "."],
  ],
  /** Tilt class per letter, in order (matches the original markup). */
  classes: ["tb_w1", "tb_w2", "tb_w3", "tb_w4", "tb_w5", "tb_w6", "tb_w7", "tb_w1", "tb_w2", "tb_w3", "tb_w4", "tb_w5", "tb_w6"],
  squiggleAlt: "Hand-drawn squiggle line",
  copy: "Product designer and founder. For more than ten years I’ve been designing interfaces, shipping products and growing a small family of companies. Today that means Fieldnote, Kiln, Mapleworks and Parallel.",
};

export const productsScene = {
  small: "I build",
  big: "Products.",
  chips: ["fieldnote", "kiln", "mapleworks", "parallel", "quiet-ui", "lumen-app"],
  button: "See 40+ launches",
  copy: "Ideas become prototypes. Prototypes become products. Forty launches later, that is still the job.",
};

/** Deck order matters: first in the DOM is the bottom card. */
export const products: Product[] = [
  {
    key: "parallel",
    name: "Parallel",
    letter: "P",
    status: "Active · 2023",
    tagline: "Plan the week, not the meeting.",
    stats: [
      { value: "9k", label: "teams" },
      { value: "1.2M", label: "cards planned" },
    ],
    category: "Team planning",
  },
  {
    key: "mapleworks",
    name: "Mapleworks",
    letter: "M",
    status: "Acquired · 2024",
    tagline: "Website templates for small studios.",
    stats: [
      { value: "120+", label: "templates" },
      { value: "60k", label: "downloads" },
    ],
    category: "Template store",
  },
  {
    key: "kiln",
    name: "Kiln",
    letter: "K",
    status: "Active · 2019",
    tagline: "Design systems that ship themselves.",
    stats: [
      { value: "18k", label: "components synced daily" },
      { value: "99.9%", label: "uptime" },
    ],
    category: "Design systems",
  },
  {
    key: "fieldnote",
    name: "Fieldnote",
    letter: "F",
    status: "Active · 2021",
    tagline: "Turn interviews into insight.",
    stats: [
      { value: "2,400+", label: "product teams" },
      { value: "180k", label: "interviews analysed" },
    ],
    category: "Research tool",
  },
];

export const years = {
  sr: "10+ years.",
  digits: ["1", "0"],
  rest: "0",
  accent: "+",
  unit: "years.",
  sub: "of designing, shipping and learning in public",
};

/** Odometer stats. `digits` is the rolling strip (top = final value); `rest` is static. */
export const stats: (OdoStat & { strip: "40" | "4" | "60" | "20"; cls?: string })[] = [
  { value: "40+", strip: "40", digits: ["4", "3", "2", "1", "0"], rest: "0", accent: "+", label: "products launched", cls: "is-first" },
  { value: "4", strip: "4", digits: ["4", "3", "2", "1", "0"], label: "companies founded" },
  { value: "60+", strip: "60", digits: ["6", "5", "4", "3", "2", "1", "0"], rest: "0", accent: "+", label: "client projects shipped", cls: "is-third" },
  { value: "20k", strip: "20", digits: ["2", "1", "0"], rest: "0", accent: "k", label: "people using them daily", cls: "is-fourth" },
];

export const beliefs: Belief[] = [
  {
    idx: "01",
    title: "I design products, and the teams that build them.",
    copy: "Ten years, four companies, one goal: make useful things that feel good to use.",
  },
  {
    idx: "02",
    title: "Good software should feel quiet.",
    copy: "The best interface is the one you stop noticing. I keep cutting until only the useful parts are left.",
    tag: "Less, but better.",
  },
  {
    idx: "03",
    title: "Share the work early.",
    copy: "Most of what I know came from showing unfinished work. I still post drafts every week.",
  },
  {
    idx: "04",
    title: "These days I’m building a design tool.",
    copy: "A calm workspace where product teams plan, sketch and ship together. Private beta soon.",
    tag: "Beta: early 2027.",
  },
];

export const beliefFinal = {
  lead: "Still chasing",
  before: "The perfect ",
  struck: "pixel",
  after: "wave.",
  copy: "Designer, founder, weekend surfer and a very average guitarist.",
};

export const city = {
  copy: "Working with teams everywhere from Lisbon, Portugal.",
  l1: "Based in",
  l2: "Lisbon.",
  skylineAlt: "Line drawing of a city skyline",
};

export const venturesScene = {
  avatar: { src: "/images/avatar.webp", alt: "Thomas Brandon" },
  title: "Selected ventures",
  copy: "Four products I’ve built and grown, from a research tool to a template store.",
  more: "All ventures ↗",
};

export const workScene = {
  label: "Client work",
  mono: "06 projects · 2023–2026",
  title: "Selected work.",
  copy: "Products and brands I’ve designed with teams in Lisbon, London and New York, from first sketch to launch.",
  button: "See all work",
};

export const clientsScene = {
  label: "Clients",
  mono: "08 teams · 2019–2026",
  title: "Good company.",
  copy: "Teams I’ve designed and shipped with, from two-person startups to banks with two million customers.",
};

export const clients: (Client & { cls?: string })[] = [
  { name: "Lumen Bank", logo: "/icons/client-logo-lumen.svg", cls: "is-start" },
  { name: "Oro Coffee", logo: "/icons/client-logo-oro.svg" },
  { name: "Atlas Health", logo: "/icons/client-logo-atlas.svg", cls: "is-mid" },
  { name: "Tidal Studio", logo: "/icons/client-logo-tidal.svg" },
  { name: "Verde Mobility", logo: "/icons/client-logo-verde.svg", cls: "is-start" },
  { name: "Halcyon Hotels", logo: "/icons/client-logo-halcyon.svg" },
  { name: "Kestrel Air", logo: "/icons/client-logo-kestrel.svg", cls: "is-mid" },
  { name: "Paloma Labs", logo: "/icons/client-logo-paloma.svg" },
];

export const kindScene = {
  label: "Kind words",
  mono: "from clients and teammates",
  title: "Kind words.",
  copy: "What people say after we ship. Hover a row to pause it.",
};

const av = (slug: string, name: string) => ({ src: `/images/avatar-${slug}.webp`, alt: `${name} initials` });

export const testimonials: Testimonial[] = [
  {
    quote: "Thomas makes complex products feel calm. Our app rating went from 3.9 to 4.7 after the redesign.",
    name: "Ana Costa",
    role: "Head of Product, Lumen Bank",
    avatar: av("ana-costa", "Ana Costa"),
  },
  {
    quote: "Direct bookings doubled in the first season. The site feels like our hotels do.",
    name: "Elena Rossi",
    role: "Brand Director, Halcyon Hotels",
    avatar: av("elena-rossi", "Elena Rossi"),
  },
  {
    quote: "Thomas asks the questions nobody else asks, then designs the answer.",
    name: "Jonas Weber",
    role: "Co-founder, Tidal Studio",
    avatar: av("jonas-weber", "Jonas Weber"),
  },
  {
    quote: "Riders now unlock a bike in under a minute. That number used to be three.",
    name: "Marta Silva",
    role: "COO, Verde Mobility",
    avatar: av("marta-silva", "Marta Silva"),
  },
  {
    quote: "Clear thinking, fast prototypes and zero ego. The best design partner we have had.",
    name: "Priya Nair",
    role: "CTO, Atlas Health",
    avatar: av("priya-nair", "Priya Nair"),
  },
  {
    quote: "He sketched our whole shop on paper in one afternoon. That sketch is basically what we launched.",
    name: "Rui Almeida",
    role: "Founder, Oro Coffee",
    avatar: av("rui-almeida", "Rui Almeida"),
  },
];

/** Second marquee row uses this order (as in the original). */
export const testimonialsRowB = [5, 4, 3, 2, 1, 0].map((i) => testimonials[i]);

export const contactScene = {
  lead: "Found something interesting in me?",
  title: "Let’s talk.",
  button: "Book an intro call",
  note: "Usually replies within two days.",
  stickerSmall: "Thanks for scrolling",
  stickerBig: "See you in the workshop",
};

export const railLinks = [
  { href: "#intro", label: "Hello", cls: "is-a" },
  { href: "#products", label: "Products", cls: "is-b" },
  { href: "#years", label: "10 years", cls: "is-c" },
  { href: "#beliefs", label: "Beliefs", cls: "is-d" },
  { href: "#lisbon", label: "Lisbon", cls: "is-e" },
  { href: "#ventures", label: "Ventures", cls: "is-f" },
  { href: "#work", label: "Work", cls: "is-g" },
  { href: "#contact", label: "Contact", cls: "is-h" },
];
