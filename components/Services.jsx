const skills = {
  Backend: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Hibernate / JPA",
    "REST APIs",
    "Microservices",
  ],
  Frontend: ["Angular", "TypeScript", "JavaScript", "JSP", "HTML & CSS"],
  "Data & architecture": [
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Schema per tenant",
    "Role-based access control",
  ],
  "Delivery & testing": [
    "AWS EC2, S3 & RDS",
    "Docker",
    "GitHub Actions",
    "Maven",
    "JUnit",
    "Mockito",
    "Postman",
  ],
};
export default function Services() {
  return (
    <section id="services" className="wrap block">
      <h2>Technical skills</h2>
      {Object.entries(skills).map(([area, items]) => (
        <article key={area}>
          <h3>{area}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
