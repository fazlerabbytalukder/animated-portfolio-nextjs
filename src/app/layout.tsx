import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { site } from "@/data/site";
import "./webflow.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", images: ["/meta/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  icons: {
    icon: [{ url: "/meta/thomas-brandon-icon-512.png", type: "image/png" }],
    apple: [{ url: "/meta/thomas-brandon-icon-512.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Mirrors Webflow's boot script: flags JS (and touch) before first paint.
const bootScript = `!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  for (const f of ["big-shoulders-display", "bodoni-moda", "bodoni-moda-italic", "instrument-sans"]) {
    preload(`/fonts/${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
