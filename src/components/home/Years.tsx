import { stats, years } from "@/data/home";

/** Rolling digit column (`tb_odo`). The strip's first digit is the final value. */
function Odo({ strip, digits }: { strip: string; digits: string[] }) {
  return (
    <span className="tb_odo">
      <span className={`tb_strip-${strip}`}>
        {digits.map((d, i) => (
          <span key={i} className="tb_odo-d">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Years() {
  return (
    <section id="years" className="tb_years">
      <div className="tb_stick">
        <div className="tb_years-in">
          <div className="tb_years-num">
            <span className="tb_sr">{years.sr}</span>
            <span aria-hidden="true" className="tb_num-row">
              <Odo strip="10" digits={years.digits} />
              <span>{years.rest}</span>
              <span className="tb_num-accent">{years.accent}</span>
              <span className="tb_num-unit">{years.unit}</span>
            </span>
          </div>
          <p className="tb_years-sub">{years.sub}</p>
          <div className="tb_stats">
            {stats.map((s) => (
              <div key={s.label} className={s.cls ? `tb_stat ${s.cls}` : "tb_stat"}>
                <div className="tb_stat-num">
                  <span className="tb_sr">{s.value}</span>
                  <span aria-hidden="true" className="tb_num-row">
                    <Odo strip={s.strip} digits={s.digits} />
                    {s.rest && <span>{s.rest}</span>}
                    {s.accent && <span className="tb_num-accent">{s.accent}</span>}
                  </span>
                </div>
                <p className="tb_stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
