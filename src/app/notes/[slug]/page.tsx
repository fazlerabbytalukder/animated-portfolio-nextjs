/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import Subscribe from "@/components/notes/Subscribe";
import { DynItem, DynList, NoteCard } from "@/components/ui/Cards";
import { notes } from "@/data/notes";
import { site } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

const find = (slug: string) => notes.find((n) => n.slug === slug);

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const n = find((await params).slug);
  return n ? { title: `${n.title} - ${site.name}`, description: n.excerpt } : {};
}

export default async function NotePage({ params }: Params) {
  const n = find((await params).slug);
  if (!n) notFound();
  const more = n.keepReading.map(find).filter((x) => x !== undefined);

  return (
    <PageShell current="none" variant="is-notes">
      <article>
        <section className="tb_p-hero">
          <div className="tb_narrow">
            <div className="tb_hero-in">
              <Link href="/notes" className="tb_crumb">
                ← All notes
              </Link>
              <div className="tb_kick-center">
                <p className="tb_label">{n.tag}</p>
                <p className="tb_mono">{n.date}</p>
                <p className="tb_mono">{n.readTime}</p>
              </div>
              <h1 className="tb_p-title">{n.title}</h1>
              <p className="tb_lede">{n.lede}</p>
              <div className="tb_byline">
                <img src={n.author.src} loading="lazy" alt={n.author.alt} className="tb_byline-img" />
                <div>
                  <p className="tb_byline-name">{n.author.name}</p>
                  <p className="tb_byline-role">{n.author.role}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="tb_wrap">
            <div className="tb_cover">
              <img src={n.detailCover.src} loading="eager" alt={n.detailCover.alt} className="tb_media-img" />
            </div>
          </div>
        </section>
        <section className="tb_section">
          <div className="tb_narrow">
            {/* Body is trusted, static content from src/data/notes.ts */}
            <div className="tb_prose w-richtext" dangerouslySetInnerHTML={{ __html: n.body }} />
            <div className="tb_a-end">
              <Link href="/notes" className="tb_crumb">
                ← Back to all notes
              </Link>
            </div>
          </div>
        </section>
      </article>
      <section className="tb_section">
        <div className="tb_wrap">
          <p className="tb_label">Keep reading</p>
          <DynList className="tb_ngrid">
            {more.map((m) => (
              <DynItem key={m.slug}>
                <NoteCard n={m} />
              </DynItem>
            ))}
          </DynList>
        </div>
      </section>
      <Subscribe />
    </PageShell>
  );
}
