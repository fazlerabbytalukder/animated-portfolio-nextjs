/* eslint-disable @next/next/no-img-element */
import { city } from "@/data/home";
import { RiderBody, Wheel } from "@/components/icons";

export default function City() {
  return (
    <section id="lisbon" className="tb_city">
      <div className="tb_stick">
        <div aria-hidden="true" className="tb_sun" />
        <div className="tb_city-copy">
          <p className="tb_copy">{city.copy}</p>
        </div>
        <h2 className="tb_city-title">
          <span className="tb_city-l1">{city.l1}</span>
          <span className="tb_city-l2">{city.l2}</span>
        </h2>
        <img src="/icons/skyline.svg" loading="lazy" alt={city.skylineAlt} className="tb_skyline" />
        <div aria-hidden="true" className="tb_ground" />
        <div aria-hidden="true" className="tb_rider">
          <RiderBody />
          <Wheel className="tb_wheel-back" />
          <Wheel className="tb_wheel-front" />
        </div>
      </div>
    </section>
  );
}
