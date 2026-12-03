/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
import Cta from "@/components/ui/Cta";
import { NextLink } from "@/components/ui/Cards";
import { ventures } from "@/data/ventures";
import { site } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

const find = (slug: string) => ventures.find((v) => v.slug === slug);

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const v = find((await params).slug);
  return v ? { title: `${v.name} - ${site.name}`, description: v.summary } : {};
}

export default async function VenturePage({ params }: Params) {
  const v = find((await params).slug);
  if (!v) notFound();
  const next = find(v.next) ?? ventures[0];

  return (
    <PageShell current="none" variant="is-ventures">
      <section className="tb_p-hero">
        <div className="tb_wrap">
          <div className="tb_hero-in">
            <Link href="/ventures" className="tb_crumb">
              ← All ventures
            </Link>
            <div className="tb_kick-center">
              <p className="tb_spill">{v.detailStatus}</p>
              <p className="tb_mono">{v.year}</p>
              <p className="tb_mono">{v.category}</p>
            </div>
            <h1 className="tb_hero-title">{v.name}</h1>
            <h2 className="tb_v-head">{v.headline}</h2>
            <div className="tb_actions">
              <Button href={v.website}>{v.websiteLabel}</Button>
            </div>
          </div>
          <div className="tb_cover">
            <img src={v.image.src} loading="eager" alt={v.image.alt} className="tb_media-img" />
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <p className="tb_label">{v.numbers.label}</p>
          <div className="tb_hstats">
            {v.numbers.items.map((s) => (
              <div key={s.label} className="tb_hstat">
                <p className="tb_hstat-num">{s.value}</p>
                <p className="tb_stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <div className="tb_split">
            <div className="tb_split-head">
              <p className="tb_label">{v.story.label}</p>
              <p className="tb_pull">{v.story.pull}</p>
            </div>
            <div className="tb_paras">
              {v.story.paragraphs.map((t) => (
                <p key={t} className="tb_body-ink">
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <div className="tb_feat">
            <div className="tb_feat-img">
              <img src={v.features.image.src} loading="lazy" alt={v.features.image.alt} className="tb_media-img" />
            </div>
            <div>
              <p className="tb_label">{v.features.label}</p>
              <ul role="list" className="tb_flist">
                {v.features.items.map((f) => (
                  <li key={f.num} className="tb_fitem">
                    <p className="tb_fnum">{f.num}</p>
                    <div>
                      <h3 className="tb_ftitle">{f.title}</h3>
                      <p className="tb_ftext">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <p className="tb_label">{v.timeline.label}</p>
          <div className="tb_timeline">
            {v.timeline.items.map((t) => (
              <div key={t.year + t.text} className="tb_tl">
                <span className="tb_tl-dot" />
                <p className="tb_tl-year">{t.year}</p>
                <p className="tb_tl-text">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <div className="tb_wide">
            <img src={v.landing.src} loading="lazy" alt={v.landing.alt} className="tb_media-img" />
          </div>
          <p className="tb_cap">{v.landing.caption}</p>
        </div>
      </section>

      <NextLink href={`/ventures/${next.slug}`} label="Next venture" title={next.name} img={next.image} />
      <Cta />
    </PageShell>
  );
}
