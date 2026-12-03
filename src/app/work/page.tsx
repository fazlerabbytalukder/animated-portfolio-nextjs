import type { Metadata } from "next";
import PageShell, { PageHero } from "@/components/layout/PageShell";
import Cta from "@/components/ui/Cta";
import WorkTabs from "@/components/work/WorkTabs";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { title: `Work - ${site.name}` };

export default function WorkPage() {
  return (
    <PageShell current="work" variant="is-work">
      <PageHero
        label="Client work"
        mono="06 projects · 2023–2026"
        title="Work."
        lede="Products and brands I’ve designed with teams in Lisbon, London and New York, from the first sketch to launch day."
      />
      <section className="tb_list-section">
        <div className="tb_wrap">
          <WorkTabs projects={projects} />
        </div>
      </section>
      <Cta />
    </PageShell>
  );
}
