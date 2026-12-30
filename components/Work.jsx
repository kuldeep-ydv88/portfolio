import { Wrench, Building2, ShoppingBag } from "lucide-react";
const projects = [
  [
    Wrench,
    "Field Service Management",
    "I connected work orders, technician assignments, vendor records and payments so teams could track each job through billing. I also tuned MySQL queries and resolved production issues.",
    "Spring Boot · Hibernate · MySQL · AWS",
  ],
  [
    Building2,
    "Smart Estate",
    "I built a calendar for property visits and a rules editor that lets brokers distribute leads by daily, weekly or monthly employee quotas.",
    "Angular Material · Java · REST APIs",
  ],
  [
    ShoppingBag,
    "E-commerce Platform",
    "I built search, wishlists and order tracking for shoppers. For store managers, I built a dashboard to manage products and compare sales using interactive charts.",
    "Angular · Chart.js · REST APIs",
  ],
];
export default function Work() {
  return (
    <section className="wrap block" id="work">
      <h2>Selected projects</h2>
      <div className="cards">
        {projects.map(([Icon, title, body, stack]) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{body}</p>
            <strong>{stack}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
