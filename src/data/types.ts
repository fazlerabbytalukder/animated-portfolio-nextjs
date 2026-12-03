export type Img = { src: string; alt: string };
export type Stat = { value: string; label: string };
export type NumberedItem = { num: string; title: string; text: string };

export type Project = {
  slug: string;
  client: string;
  year: string;
  title: string;
  summary: string;
  tags: string[];
  cover: Img;
  /** Which filter tab on /work the project appears under. */
  category: "product" | "brand";
  meta: { label: string; value: string }[];
  challenge: { label: string; title: string; paragraphs: string[] };
  style: Img & { caption: string };
  steps: { label: string; items: NumberedItem[] };
  results: { label: string; image: Img; items: Stat[] };
  quote: { text: string; name: string; role: string; avatar: Img };
  /** Slug of the project linked in the "Next project" block. */
  next: string;
};

export type Venture = {
  slug: string;
  name: string;
  status: string;
  category: string;
  headline: string;
  summary: string;
  mini: Stat[];
  image: Img;
  detailStatus: string;
  year: string;
  website: string;
  websiteLabel: string;
  numbers: { label: string; items: Stat[] };
  story: { label: string; pull: string; paragraphs: string[] };
  features: { image: Img; label: string; items: NumberedItem[] };
  timeline: { label: string; items: { year: string; text: string }[] };
  landing: Img & { caption: string };
  next: string;
};

export type Note = {
  slug: string;
  featured: boolean;
  pills: string[];
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  cover: Img;
  date: string;
  lede: string;
  author: Img & { name: string; role: string };
  detailCover: Img;
  /** Trusted rich-text HTML (from the CMS export). */
  body: string;
  keepReading: string[];
};

export type Product = {
  key: "parallel" | "mapleworks" | "kiln" | "fieldnote";
  name: string;
  letter: string;
  status: string;
  tagline: string;
  stats: Stat[];
  category: string;
};

export type Testimonial = { quote: string; name: string; role: string; avatar: Img };
export type Client = { name: string; logo: string };
export type Belief = { idx: string; title: string; copy: string; tag?: string };
export type OdoStat = { value: string; digits: string[]; rest?: string; accent?: string; label: string };

export type PageKey = "home" | "work" | "ventures" | "notes" | "none";
