/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHero } from "@/components/layout/PageShell";
import Subscribe from "@/components/notes/Subscribe";
import { DynItem, DynList, NoteCard } from "@/components/ui/Cards";
import { notes } from "@/data/notes";
import { site } from "@/data/site";

export const metadata: Metadata = { title: `Notes - ${site.name}` };

export default function NotesPage() {
  const featured = notes.filter((n) => n.featured);
  const rest = notes.filter((n) => !n.featured);
  return (
    <PageShell current="notes" variant="is-notes">
      <PageHero
        label="Notes"
        mono={`${notes.length} notes · since 2026`}
        title="Notes."
        lede="Short notes on designing products, running small companies and keeping the work calm."
      />
      <section className="tb_list-section">
        <div className="tb_wrap">
          <DynList>
            {featured.map((n) => (
              <DynItem key={n.slug}>
                <Link href={`/notes/${n.slug}`} className="tb_vcard is-feature w-inline-block">
                  <div className="tb_feat-media">
                    <img src={n.cover.src} loading="eager" alt={n.cover.alt} className="tb_shot-img" />
                  </div>
                  <div className="tb_feat-txt">
                    <div className="tb_feat-meta">
                      {n.pills.map((p) => (
                        <p key={p} className="tb_npill">
                          {p}
                        </p>
                      ))}
                      <p className="tb_feat-date">{n.readTime}</p>
                    </div>
                    <h2 className="tb_feat-title">{n.title}</h2>
                    <p className="tb_feat-copy">{n.excerpt}</p>
                    <p className="tb_feat-btn">Read note →</p>
                  </div>
                </Link>
              </DynItem>
            ))}
          </DynList>
          <DynList className="tb_ngrid">
            {rest.map((n) => (
              <DynItem key={n.slug}>
                <NoteCard n={n} />
              </DynItem>
            ))}
          </DynList>
        </div>
      </section>
      <Subscribe />
    </PageShell>
  );
}
