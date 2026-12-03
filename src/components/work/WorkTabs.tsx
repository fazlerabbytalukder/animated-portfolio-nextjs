"use client";

import { useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import type { Project } from "@/data/types";
import { DynItem, DynList, ProjectRow } from "@/components/ui/Cards";

const tabs = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "brand", label: "Brand and web" },
] as const;

/**
 * Filter tabs on /work. Keeps Webflow's tab markup (w-tabs / w-tab-pane) so the
 * original CSS applies; all panes stay rendered, only the active one is shown.
 */
export default function WorkTabs({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("all");

  const select = (id: typeof active) => {
    setActive(id);
    // Pane heights change, so scroll-triggered reveals need re-measuring.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <div className="w-tabs">
      <div className="tb_filters w-tab-menu" role="tablist">
        {tabs.map((t) => (
          <a
            key={t.id}
            role="tab"
            tabIndex={0}
            aria-selected={active === t.id}
            className={`tb_filter w-inline-block w-tab-link${active === t.id ? " w--current" : ""}`}
            onClick={() => select(t.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select(t.id))}
          >
            <div>{t.label}</div>
          </a>
        ))}
      </div>
      <div className="w-tab-content">
        {tabs.map((t, ti) => (
          <div key={t.id} role="tabpanel" className={`w-tab-pane${active === t.id ? " w--tab-active" : ""}`}>
            <DynList className="tb_row-list">
              {projects
                .filter((p) => t.id === "all" || p.category === t.id)
                .map((p) => (
                  <DynItem key={p.slug} className="tb_row-item">
                    <ProjectRow p={p} eager={ti === 0} />
                  </DynItem>
                ))}
            </DynList>
          </div>
        ))}
      </div>
    </div>
  );
}
