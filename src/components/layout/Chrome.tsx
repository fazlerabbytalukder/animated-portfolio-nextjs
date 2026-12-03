import Link from "next/link";
import { nav, site } from "@/data/site";
import type { PageKey } from "@/data/types";

const cur = (active: boolean) => (active ? { "aria-current": "page" as const } : {});
const cls = (base: string, active: boolean) => (active ? `${base} w--current` : base);

/** Fixed frame, grain, top nav and the mobile drawer (`tb_chrome`). */
export default function Chrome({ current }: { current: PageKey }) {
  return (
    <div id="top" className="tb_chrome">
      <div aria-hidden="true" className="tb_frame" />
      <div aria-hidden="true" className="tb_grain" />
      <header className="tb_nav">
        <div className="tb_nav-bg" />
        <Link href="/" className={cls("tb_logo", current === "home")} {...cur(current === "home")}>
          {site.name}
        </Link>
        <span className="tb_status">
          <span className="tb_status-dot" />
          {site.status}
        </span>
        <nav aria-label="Primary" className="tb_menu">
          {nav.map((item) => (
            <Link key={item.key} href={item.href} className={cls("tb_menu-link", current === item.key)} {...cur(current === item.key)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <button type="button" aria-label="Toggle menu" aria-expanded="false" className="tb_burger">
          <span className="tb_burger-line" />
          <span className="tb_burger-line" />
        </button>
      </header>
      <div aria-label="Menu" className="tb_drawer">
        <Link href="/" className={cls("tb_drawer-link", current === "home")} {...cur(current === "home")}>
          Home
        </Link>
        {nav.map((item) => (
          <Link key={item.key} href={item.href} className={cls("tb_drawer-link", current === item.key)} {...cur(current === item.key)}>
            {item.label}
          </Link>
        ))}
        <p className="tb_drawer-meta">
          {site.email}
          <br />
          {site.location}
        </p>
      </div>
    </div>
  );
}
