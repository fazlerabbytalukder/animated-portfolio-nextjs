/* eslint-disable @next/next/no-img-element */
import { clients, clientsScene, kindScene, testimonials, testimonialsRowB, workScene } from "@/data/home";
import { projects } from "@/data/projects";
import type { Testimonial } from "@/data/types";
import Button from "@/components/ui/Button";
import { DynItem, DynList, ProjectCard } from "@/components/ui/Cards";

function SecHead({ label, mono, title, copy }: { label: string; mono: string; title: string; copy: string }) {
  return (
    <div className="tb_sec-head">
      <div>
        <div className="tb_kick">
          <span className="tb_label">{label}</span>
          <span className="tb_mono">{mono}</span>
        </div>
        <h2 className="tb_title">{title}</h2>
      </div>
      <p className="tb_sec-copy">{copy}</p>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="tb_band">
      <div className="tb_wrap">
        <SecHead {...workScene} />
        <DynList className="tb_work-grid">
          {projects.map((p) => (
            <DynItem key={p.slug} className="tb_work-item">
              <ProjectCard p={p} />
            </DynItem>
          ))}
        </DynList>
        <div className="tb_all-row">
          <Button href="/work">{workScene.button}</Button>
        </div>
      </div>
    </section>
  );
}

export function Clients() {
  return (
    <section id="clients" className="tb_band">
      <div className="tb_wrap">
        <SecHead {...clientsScene} />
        <div className="tb_logos">
          {clients.map((c) => (
            <div key={c.name} className={c.cls ? `tb_logo-cell ${c.cls}` : "tb_logo-cell"}>
              <img src={c.logo} loading="lazy" alt={`${c.name} logo`} className="tb_client-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteList({ items, hidden }: { items: Testimonial[]; hidden?: boolean }) {
  return (
    <div className="w-dyn-list" aria-hidden={hidden || undefined}>
      <div role="list" className="tb_mq-list w-dyn-items">
        {items.map((t) => (
          <div key={t.name} role="listitem" className="tb_quote-item w-dyn-item">
            <div className="tb_quote">
              <p className="tb_quote-text">{t.quote}</p>
              <div className="tb_who">
                <img src={t.avatar.src} loading="lazy" alt={t.avatar.alt} className="tb_who-img" />
                <div>
                  <p className="tb_who-name">{t.name}</p>
                  <p className="tb_who-role">{t.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KindWords() {
  return (
    <section id="kind-words" className="tb_band">
      <div className="tb_wrap">
        <SecHead {...kindScene} />
      </div>
      {/* Each row holds the list twice so the -50% loop is seamless. */}
      <div className="tb_marquee">
        <div className="tb_mq-row-a">
          <QuoteList items={testimonials} />
          <QuoteList items={testimonials} hidden />
        </div>
      </div>
      <div className="tb_marquee">
        <div className="tb_mq-row-b">
          <QuoteList items={testimonialsRowB} />
          <QuoteList items={testimonialsRowB} hidden />
        </div>
      </div>
    </section>
  );
}
