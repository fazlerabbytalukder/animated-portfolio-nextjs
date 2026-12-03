import Link from "next/link";

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="tb_btn-icon">
      <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.4" stroke="currentColor" fill="none" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "ghost"; icon?: boolean };

/** `tb_btn` — the lime primary button, or the glass ghost variant. */
export default function Button({ href, children, variant = "primary", icon = variant === "primary" }: Props) {
  const className = variant === "ghost" ? "tb_btn w-variant-47fce743-e3b0-058e-365e-61485164f992 w-inline-block" : "tb_btn w-inline-block";
  const inner = (
    <>
      <div className="tb_btn-label">{children}</div>
      {icon && <ArrowIcon />}
    </>
  );
  const internal = href.startsWith("/") && !href.startsWith("//");
  return internal ? (
    <Link href={href} className={className}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={className}>
      {inner}
    </a>
  );
}
