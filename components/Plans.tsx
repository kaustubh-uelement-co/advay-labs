import { planLimits, plans } from "@/lib/content";
import { PLATFORM } from "@/lib/site";

export default function Plans() {
  return (
    <div className="plans">
      {plans.map((p) => (
        <article className="plan" key={p.name}>
          <h3>{p.name}</h3>
          <p className="price">{p.price}</p>
          <p className="small">{p.terms}</p>
          <dl>
            {planLimits.map((limit, i) => (
              <div key={limit}>
                <dt>{limit}</dt>
                <dd>{p.limits[i]}</dd>
              </div>
            ))}
          </dl>
          <a className="btn" href={PLATFORM + p.path}>
            {p.action}
          </a>
        </article>
      ))}
    </div>
  );
}
