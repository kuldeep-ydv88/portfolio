import { GraduationCap } from "lucide-react";
import { certifications } from "./portfolio";
export default function Education() {
  return (
    <section className="wrap block">
      <h2>
        {certifications.length ? "Education & certifications" : "Education"}
      </h2>
      <article>
        <small>Aug 2019 — Jun 2023</small>
        <div>
          <GraduationCap aria-hidden className="degree" />
          <h3>B.Tech in Computer Science &amp; Engineering</h3>
          <strong>GLA University · Mathura</strong>
        </div>
      </article>
      {certifications.map(({ year, name, issuer }) => (
        <article key={name}>
          <small>{year}</small>
          <div>
            <h3>{name}</h3>
            <strong>{issuer}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
