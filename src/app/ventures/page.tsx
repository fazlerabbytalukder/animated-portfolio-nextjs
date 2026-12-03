/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHero } from "@/components/layout/PageShell";
import Cta from "@/components/ui/Cta";
import { DynItem, DynList } from "@/components/ui/Cards";
import { ventures } from "@/data/ventures";
import { site } from "@/data/site";

export const metadata: Metadata = { title: `Ventures - ${site.name}` };

const heroStats = [
  { value: "4", label: "products founded" },
  { value: "85k", label: "customers and teams" },
  { value: "29", label: "people across the teams" },
  { value: "1", label: "acquisition" },
];

export default function VenturesPage() {
  return (
    <PageShell current="ventures" variant="is-ventures">
      <PageHero
        label="Ventures"
        mono="4 products · 1 sold · since 2016"
        title="Ventures."
        lede="The companies I’ve founded and grown. Three I still run every day, one found a new home in 2024."
      >
        <div className="tb_hstats">
          {heroStats.map((s) => (
            <div key={s.label} className="tb_hstat">
              <p className="tb_hstat-num">{s.value}</p>
              <p className="tb_stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </PageHero>
      <section className="tb_list-section">
        <div className="tb_wrap">
          <DynList className="tb_vlist">
            {ventures.map((v) => (
              <DynItem key={v.slug} className="tb_row-item">
                <Link href={`/ventures/${v.slug}`} className="tb_vcard is-big w-inline-block">
                  <div className="tb_vbig-txt">
                    <div className="tb_proj-meta">
                      <p className="tb_spill">{v.status}</p>
                      <p className="tb_mono">{v.category}</p>
                    </div>
                    <h2 className="tb_vbig-name">{v.name}</h2>
                    <h3 className="tb_vbig-head">{v.headline}</h3>
                    <p className="tb_body">{v.summary}</p>
                    <div className="tb_mini">
                      {v.mini.map((m) => (
                        <div key={m.label}>
                          <p className="tb_mini-val">{m.value}</p>
                          <p className="tb_mini-lab">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="tb_row-more">Read the story →</p>
                  </div>
                  <div className="tb_vbig-media">
                    <div className="tb_shot">
                      <img src={v.image.src} loading="eager" alt={v.image.alt} className="tb_shot-img" />
                    </div>
                  </div>
                </Link>
              </DynItem>
            ))}
          </DynList>
        </div>
      </section>
      <Cta />
    </PageShell>
  );
}
