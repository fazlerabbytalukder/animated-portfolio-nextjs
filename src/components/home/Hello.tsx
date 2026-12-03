/* eslint-disable @next/next/no-img-element */
import { hello } from "@/data/home";
import { Spark } from "@/components/icons";

export default function Hello() {
  let i = 0;
  return (
    <section id="hello" className="tb_hello">
      <div className="tb_stick">
        <Spark className="tb_spark-1" />
        <Spark className="tb_spark-2" />
        <Spark className="tb_spark-3" />
        <Spark className="tb_spark-4" />
        <div className="tb_hello-tilt">
          <h2 aria-label={hello.label} className="tb_hello-word">
            {hello.groups.map((group, g) => (
              <span key={g} className="tb_hello-group">
                {group.map((ch) => {
                  const cls = hello.classes[i++];
                  return (
                    <span key={i} className={cls}>
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
        </div>
        <img src="/icons/squiggle.svg" width={300} height={30} loading="lazy" alt={hello.squiggleAlt} className="tb_squiggle" />
        <div className="tb_hello-copy">
          <p className="tb_copy">{hello.copy}</p>
        </div>
      </div>
    </section>
  );
}
