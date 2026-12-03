import { railLinks } from "@/data/home";

const layers = ["hello", "products", "years", "beliefs", "city", "ventures", "work", "clients", "kind", "contact"];

/** Fixed colour backdrop behind the home scroll story; each layer fades in with its scene. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="tb_backdrop">
      {layers.map((l) => (
        <div key={l} className={`tb_layer-${l}`} />
      ))}
    </div>
  );
}

/** Bottom chapter rail with scroll progress. */
export function Rail() {
  return (
    <div className="tb_rail">
      <nav aria-label="Chapters" className="tb_rail-labels">
        {railLinks.map((l) => (
          <a key={l.href} href={l.href} className={`tb_rail-link ${l.cls}`}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="tb_rail-line">
        <div className="tb_rail-fill" />
      </div>
      <div aria-hidden="true" className="tb_rail-track">
        <div className="tb_rail-move">
          <span className="tb_rail-mark" />
        </div>
      </div>
    </div>
  );
}
