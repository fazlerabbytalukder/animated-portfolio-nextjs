import Chrome from "./Chrome";
import Footer from "./Footer";
import SiteInteractions from "@/components/interactions/SiteInteractions";
import type { PageKey } from "@/data/types";

type Props = {
  current: PageKey;
  /** `tb_page` modifier, which sets the page's background scene colour. */
  variant: "is-work" | "is-ventures" | "is-notes";
  navFade?: boolean;
  children: React.ReactNode;
};

export default function PageShell({ current, variant, navFade = true, children }: Props) {
  return (
    <>
      <Chrome current={current} />
      <main className={`tb_page ${variant}`}>{children}</main>
      <Footer current={current} />
      <SiteInteractions navFade={navFade} />
    </>
  );
}

export function PageHero({ label, mono, title, lede, children }: { label: string; mono: string; title: string; lede: string; children?: React.ReactNode }) {
  return (
    <section className="tb_page-hero">
      <div className="tb_wrap">
        <div className="tb_hero-in">
          <div className="tb_kick-center">
            <span className="tb_label">{label}</span>
            <span className="tb_mono">{mono}</span>
          </div>
          <h1 className="tb_hero-title">{title}</h1>
          <p className="tb_lede">{lede}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
