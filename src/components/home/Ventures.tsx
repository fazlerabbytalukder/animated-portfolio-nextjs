/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { venturesScene } from "@/data/home";
import { ventures } from "@/data/ventures";
import { DynItem, DynList } from "@/components/ui/Cards";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Ventures() {
  const total = ventures.length;
  // Counter strip runs high → low; the scroll timeline rolls it from 01 up to the total.
  const counter = Array.from({ length: total }, (_, i) => pad(total - i));
  return (
    <section id="ventures" className="tb_ventures">
      <div className="tb_ven-stick">
        <div className="tb_ven-intro">
          <img src={venturesScene.avatar.src} loading="lazy" alt={venturesScene.avatar.alt} className="tb_peek" />
          <h2 className="tb_ven-title">{venturesScene.title}</h2>
          <p className="tb_ven-copy">{venturesScene.copy}</p>
          <Link href="/ventures" className="tb_more-link">
            {venturesScene.more}
          </Link>
          <div aria-hidden="true" className="tb_counter">
            <span className="tb_odo">
              <span className="tb_strip-ven">
                {counter.map((c) => (
                  <span key={c} className="tb_odo-d">
                    {c}
                  </span>
                ))}
              </span>
            </span>
            <span className="tb_counter-total">/ {pad(total)}</span>
            <span className="tb_bar">
              <span className="tb_bar-fill" />
            </span>
          </div>
        </div>
        <div className="tb_track-view">
          <div className="tb_track">
            <DynList className="tb_track-list">
              {ventures.map((v) => (
                <DynItem key={v.slug} className="tb_track-item">
                  <Link href={`/ventures/${v.slug}`} className="tb_vcard w-inline-block">
                    <div className="tb_vc-top">
                      <p className="tb_label-ink">{v.name}</p>
                      <p className="tb_label-dim">{v.category}</p>
                    </div>
                    <div className="tb_shot">
                      <img src={v.image.src} loading="lazy" alt={v.image.alt} className="tb_shot-img" />
                    </div>
                    <h3 className="tb_vc-title">{v.headline}</h3>
                    <p className="tb_vc-copy">{v.summary}</p>
                  </Link>
                </DynItem>
              ))}
            </DynList>
          </div>
        </div>
      </div>
    </section>
  );
}
