/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import Cta from "@/components/ui/Cta";
import { NextLink } from "@/components/ui/Cards";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

const find = (slug: string) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: `${p.client} - ${site.name}`, description: p.summary } : {};
}

const stepCls = ["tb_step", "tb_step is-b", "tb_step is-c"];

export default async function ProjectPage({ params }: Params) {
  const p = find((await params).slug);
  if (!p) notFound();
  const next = find(p.next) ?? projects[0];

  return (
    <PageShell current="none" variant="is-work">
      <section className="tb_p-hero">
        <div className="tb_wrap">
          <div className="tb_hero-in">
            <Link href="/work" className="tb_crumb">
              ← All work
            </Link>
            <div className="tb_kick-center">
              <p className="tb_label">{p.client}</p>
              <p className="tb_label">{p.year}</p>
            </div>
            <h1 className="tb_p-title">{p.title}</h1>
            <p className="tb_lede">{p.summary}</p>
            <div className="tb_meta-grid">
              {p.meta.map((m) => (
                <div key={m.label}>
                  <p className="tb_meta-label">{m.label}</p>
                  <p className="tb_meta-val">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="tb_cover">
            <img src={p.cover.src} loading="eager" alt={p.cover.alt} className="tb_media-img" />
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <div className="tb_split">
            <div className="tb_split-head">
              <p className="tb_label">{p.challenge.label}</p>
              <h2 className="tb_split-title">{p.challenge.title}</h2>
            </div>
            <div className="tb_paras">
              {p.challenge.paragraphs.map((t) => (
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
          <div className="tb_wide">
            <img src={p.style.src} loading="lazy" alt={p.style.alt} className="tb_media-img" />
          </div>
          <p className="tb_cap">{p.style.caption}</p>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <p className="tb_label">{p.steps.label}</p>
          <div className="tb_steps">
            {p.steps.items.map((s, i) => (
              <div key={s.num} className={stepCls[i] ?? "tb_step"}>
                <p className="tb_step-num">{s.num}</p>
                <h3 className="tb_step-title">{s.title}</h3>
                <p className="tb_step-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <p className="tb_label">{p.results.label}</p>
          <div className="tb_duo">
            <div className="tb_duo-media">
              <img src={p.results.image.src} loading="lazy" alt={p.results.image.alt} className="tb_media-img" />
            </div>
            <div className="tb_results">
              {p.results.items.map((r, i) => (
                <div key={r.label} className={i === p.results.items.length - 1 ? "tb_result is-last" : "tb_result"}>
                  <p className="tb_result-val">{r.value}</p>
                  <p className="tb_stat-label">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tb_section">
        <div className="tb_wrap">
          <div className="tb_quote-big">
            <p className="tb_quote-big-text">{p.quote.text}</p>
            <div className="tb_who">
              <img src={p.quote.avatar.src} loading="lazy" alt={p.quote.avatar.alt} className="tb_who-img" />
              <div>
                <p className="tb_who-name">{p.quote.name}</p>
                <p className="tb_who-role">{p.quote.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextLink href={`/work/${next.slug}`} label="Next project" title={next.title} img={next.cover} />
      <Cta />
    </PageShell>
  );
}
