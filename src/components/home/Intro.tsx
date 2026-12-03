/* eslint-disable @next/next/no-img-element */
import { intro } from "@/data/home";

export default function Intro() {
  return (
    <section id="intro" className="tb_intro">
      <div className="tb_intro-stick">
        <div className="tb_intro-title">
          <p className="tb_kicker">
            {intro.kickerBefore}
            <span className="tb_kicker-w">{intro.kickerW}</span>
            {intro.kickerAfter}
          </p>
          <div className="tb_inspect">
            <div aria-hidden="true" className="tb_inspect-box">
              <span className="tb_handle-tl" />
              <span className="tb_handle-tr" />
              <span className="tb_handle-bl" />
              <span className="tb_handle-br" />
              <span className="tb_inspect-tag">{intro.inspectTag}</span>
              <span className="tb_inspect-dim">{intro.inspectDim}</span>
            </div>
            <h1 className="tb_intro-name">{intro.name}</h1>
          </div>
          <div className="tb_intro-split">
            {intro.split.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>
        <span className="tb_hint">{intro.hint}</span>
        <div className="tb_stage">
          <div className="tb_portrait">
            <img src={intro.portrait.src} loading="eager" fetchPriority="high" alt={intro.portrait.alt} className="tb_portrait-img" />
          </div>
        </div>
        <div className="tb_tee">
          <p className="tb_tee-role">{intro.role}</p>
          <p className="tb_tee-line">{intro.line}</p>
        </div>
      </div>
    </section>
  );
}
