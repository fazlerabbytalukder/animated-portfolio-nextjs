import Link from "next/link";
import { site } from "@/data/site";
import type { PageKey } from "@/data/types";

const navigate: { key: PageKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "ventures", label: "Ventures", href: "/ventures" },
  { key: "notes", label: "Notes", href: "/notes" },
];

export default function Footer({ current }: { current: PageKey }) {
  return (
    <footer id="footer" className="tb_footer">
      <div className="tb_wrap">
        <div className="tb_foot-grid">
          <div className="tb_foot-lead">
            <p className="tb_foot-statement">{site.footerStatement}</p>
            <a href={`mailto:${site.email}`} className="tb_foot-link">
              {site.email}
            </a>
          </div>
          <div className="tb_foot-col">
            <p className="tb_foot-title">Navigate</p>
            <ul role="list" className="tb_foot-list">
              {navigate.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={current === item.key ? "tb_foot-link w--current" : "tb_foot-link"}
                    {...(current === item.key ? { "aria-current": "page" as const } : {})}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="tb_foot-col">
            <p className="tb_foot-title">Elsewhere</p>
            <ul role="list" className="tb_foot-list">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="tb_foot-link">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="tb_foot-col">
            <p className="tb_foot-title">{site.extraColumn.title}</p>
            <ul role="list" className="tb_foot-list">
              {site.extraColumn.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="tb_foot-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="tb_wordmark">
        {site.name}
      </p>
      <div className="tb_wrap">
        <div className="tb_foot-base">
          <span>{site.copyright}</span>
          <a href={site.poweredBy.href} className="tb_foot-small">
            {site.poweredBy.label}
          </a>
          <a href="#top" className="tb_foot-small">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
