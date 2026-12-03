import Link from "next/link";
import type { Note, Project } from "@/data/types";

/* eslint-disable @next/next/no-img-element -- plain <img> keeps the original CSS sizing exact */

/** Home "Selected work" grid card. */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} className="tb_proj w-inline-block">
      <div className="tb_proj-cover">
        <img src={p.cover.src} loading="lazy" alt={p.cover.alt} className="tb_proj-img" />
        <div aria-hidden="true" className="tb_proj-badge">
          View project
        </div>
      </div>
      <div className="tb_proj-meta">
        <p className="tb_label">{p.client}</p>
        <p className="tb_mono">{p.year}</p>
      </div>
      <h3 className="tb_proj-title">{p.title}</h3>
      <div className="tb_chips">
        {p.tags.map((t) => (
          <p key={t} className="tb_chip">
            {t}
          </p>
        ))}
      </div>
    </Link>
  );
}

/** /work list row. */
export function ProjectRow({ p, eager }: { p: Project; eager?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="tb_proj is-row w-inline-block">
      <div className="tb_row-media">
        <div className="tb_proj-cover">
          <img src={p.cover.src} loading={eager ? "eager" : "lazy"} alt={p.cover.alt} className="tb_proj-img" />
          <div aria-hidden="true" className="tb_proj-badge">
            View case study
          </div>
        </div>
      </div>
      <div className="tb_row-txt">
        <div className="tb_proj-meta">
          <p className="tb_label">{p.client}</p>
          <p className="tb_mono">{p.year}</p>
        </div>
        <h2 className="tb_row-title">{p.title}</h2>
        <p className="tb_body">{p.summary}</p>
        <div className="tb_chips">
          {p.tags.map((t) => (
            <p key={t} className="tb_chip">
              {t}
            </p>
          ))}
        </div>
        <p className="tb_row-more">View case study →</p>
      </div>
    </Link>
  );
}

/** Small note card used in the notes grid and "Keep reading". */
export function NoteCard({ n }: { n: Note }) {
  return (
    <Link href={`/notes/${n.slug}`} className="tb_vcard w-inline-block">
      <div className="tb_shot">
        <img src={n.cover.src} loading="lazy" alt={n.cover.alt} className="tb_shot-img" />
      </div>
      <div className="tb_vc-top">
        <p className="tb_label">{n.tag}</p>
        <p className="tb_mono">{n.readTime}</p>
      </div>
      <h3 className="tb_vc-title">{n.title}</h3>
      <p className="tb_vc-copy">{n.excerpt}</p>
    </Link>
  );
}

/** Webflow collection-list wrapper markup, kept so the original CSS selectors still match. */
export function DynList({ className, children }: { className?: string; children: React.ReactNode[] }) {
  return (
    <div className="w-dyn-list">
      <div role="list" className={className ? `${className} w-dyn-items` : "w-dyn-items"}>
        {children}
      </div>
    </div>
  );
}

export function DynItem({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div role="listitem" className={className ? `${className} w-dyn-item` : "w-dyn-item"}>
      {children}
    </div>
  );
}

/** Mapping helper for the "Next project / venture" block. */
export function NextLink({ href, label, title, img }: { href: string; label: string; title: string; img: { src: string; alt: string } }) {
  return (
    <section className="tb_section">
      <div className="tb_wrap">
        <Link href={href} className="tb_next w-inline-block">
          <div className="tb_next-txt">
            <p className="tb_label-dim">{label}</p>
            <h2 className="tb_next-title">{title}</h2>
          </div>
          <div className="tb_next-media">
            <img src={img.src} loading="lazy" alt={img.alt} className="tb_media-img" />
          </div>
        </Link>
      </div>
    </section>
  );
}
