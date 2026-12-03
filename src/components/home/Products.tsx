import { products, productsScene } from "@/data/home";

export default function Products() {
  return (
    <section id="products" className="tb_products">
      <div className="tb_stick">
        <p className="tb_prod-small">{productsScene.small}</p>
        <div className="tb_prod-tilt">
          <h2 className="tb_prod-big">{productsScene.big}</h2>
        </div>
        <div className="tb_cards-pos">
          <div aria-hidden="true" className="tb_cards">
            <div className="tb_tcard-back2" />
            <div className="tb_tcard-back" />
            <div className="tb_tcard">
              <div className="tb_tbar">
                <span className="tb_tdot" />
                <span className="tb_tdot" />
                <span className="tb_tdot" />
              </div>
              <div className="tb_tline" />
              <div className="tb_tline-s" />
              <div className="tb_tchips">
                {productsScene.chips.map((c) => (
                  <span key={c} className="tb_tchip">
                    {c}
                  </span>
                ))}
              </div>
              <span className="tb_tbtn">{productsScene.button}</span>
            </div>
            {products.map((p) => (
              <div key={p.key} className={`tb_deck-${p.key}`}>
                <div className="tb_deck-top">
                  <span className="tb_deck-brand">
                    <span className={`tb_deck-mark-${p.key}`}>{p.letter}</span>
                    {p.name}
                  </span>
                  <span className="tb_deck-status">{p.status}</span>
                </div>
                <p className={`tb_deck-tag-${p.key}`}>{p.tagline}</p>
                <div className="tb_deck-stats">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <span className="tb_deck-value">{s.value}</span>
                      <span className="tb_deck-label">{s.label}</span>
                    </div>
                  ))}
                  <span className={`tb_deck-cat-${p.key}`}>{p.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="tb_prod-copy">
          <p className="tb_copy">{productsScene.copy}</p>
        </div>
      </div>
    </section>
  );
}
