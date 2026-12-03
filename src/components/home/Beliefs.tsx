import { beliefFinal, beliefs } from "@/data/home";
import { StrikeLine } from "@/components/icons";

export default function Beliefs() {
  return (
    <section id="beliefs" className="tb_beliefs">
      <div className="tb_stick">
        {beliefs.map((b, i) => (
          <div key={b.idx} className={`tb_belief-${i + 1}`}>
            <div className="tb_belief-in">
              <span aria-hidden="true" className="tb_idx">
                {b.idx}
              </span>
              <h2 className="tb_belief-title">{b.title}</h2>
              <p className="tb_belief-copy">{b.copy}</p>
              {b.tag && <p className="tb_belief-tag">{b.tag}</p>}
            </div>
          </div>
        ))}
        <div className="tb_belief-5">
          <div className="tb_belief-final">
            <p className="tb_belief-lead">{beliefFinal.lead}</p>
            <h2 className="tb_belief-big">
              {beliefFinal.before}
              <span className="tb_strike">
                {beliefFinal.struck}
                <span aria-hidden="true" className="tb_strike-win">
                  <StrikeLine />
                </span>
              </span>
              {beliefFinal.after}
            </h2>
            <p className="tb_belief-copy">{beliefFinal.copy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
