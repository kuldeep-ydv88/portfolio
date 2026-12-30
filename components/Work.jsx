"use client";
import { useState } from "react";
import { Wrench, Building2, ShoppingBag, ChevronDown } from "lucide-react";
import { projects } from "./portfolio";

function ProjectArt({ index }) {
  const Icon = [Wrench, Building2, ShoppingBag][index];
  return (
    <div className={"art art" + index} aria-hidden="true">
      <svg
        viewBox="0 0 320 140"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        {index === 0 ? (
          <>
            <path
              strokeDasharray="5 6"
              d="M0 90H60Q80 90 80 70T100 50H220Q240 50 240 70T260 90H320"
            />
            {[50, 270].map((x) => (
              <circle key={x} cx={x} cy="90" r="6" fill="currentColor" />
            ))}
          </>
        ) : index === 1 ? (
          <>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <g
                key={n}
                transform={`translate(${n * 38} ${[66, 42, 74, 94, 64, 45, 79, 34, 62][n]})`}
              >
                <path
                  d="M0 125V0H28V125"
                  fill="currentColor"
                  fillOpacity=".12"
                />
                <path
                  strokeDasharray="3 5"
                  strokeWidth="10"
                  d="M9 9V100M20 9V100"
                />
              </g>
            ))}
          </>
        ) : (
          <>
            {[34, 52, 39, 60, 72, 61, 88, 76, 104].map((h, n) => (
              <rect
                key={n}
                x={n * 36 + 7}
                y={140 - h}
                width="19"
                height={h + 8}
                rx="4"
                fill="currentColor"
                fillOpacity=".2"
              />
            ))}
            <path d="M0 91L54 64L92 78L155 42L230 50L320 9" />
          </>
        )}
      </svg>
      <Icon />
    </div>
  );
}
export default function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <section className="wrap block" id="work">
      <h2>Featured projects</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", ...projects.map((p) => p.area)].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="cards projects" key={filter}>
        {projects.map((p, index) =>
          filter === "All" || p.area === filter ? (
            <article key={p.title}>
              <ProjectArt index={index} />
              <h3>{p.title}</h3>
              <p>{p.intro}</p>
              <ul>
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <details>
                <summary>
                  <span>View case study</span>
                  <ChevronDown aria-hidden />
                </summary>
                <strong>Challenge</strong>
                <p>{p.challenge}</p>
                <strong>Implementation</strong>
                <p>{p.solution}</p>
                {p.repo && <a href={p.repo}>GitHub ↗</a>}
                {p.demo && <a href={p.demo}>Live demo ↗</a>}
              </details>
            </article>
          ) : null,
        )}
      </div>
    </section>
  );
}
