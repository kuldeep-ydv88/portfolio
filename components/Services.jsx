import {
  FaJava,
  FaAws,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
} from "react-icons/fa6";
import {
  SiSpringboot,
  SiSpring,
  SiHibernate,
  SiApachemaven,
  SiAngular,
  SiTypescript,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGithubactions,
  SiDocker,
  SiPostman,
  SiIntellijidea,
} from "react-icons/si";
import {
  Database,
  Network,
  Workflow,
  Boxes,
  Plug,
  Layers,
  GitBranch,
  ShieldCheck,
  TestTube,
  FlaskConical,
  CodeXml,
  Cloud,
  Server,
  Users,
  Braces,
  Combine,
  Table2,
} from "lucide-react";
import { skills, expertise } from "./portfolio";
const icons = {
  Java: FaJava,
  "Spring Boot": SiSpringboot,
  "Spring MVC": SiSpring,
  Hibernate: SiHibernate,
  JPA: Table2,
  "Spring Security": ShieldCheck,
  "REST APIs": Braces,
  Microservices: Network,
  Angular: SiAngular,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  Bootstrap: FaBootstrap,
  MySQL: SiMysql,
  SQL: Database,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  AWS: FaAws,
  Docker: SiDocker,
  "CI/CD": Workflow,
  Maven: SiApachemaven,
  "GitHub Actions": SiGithubactions,
  OOP: Boxes,
  "Data structures": Layers,
  Multithreading: GitBranch,
  "API integration": Plug,
  "System design": Combine,
  JUnit: TestTube,
  Mockito: FlaskConical,
  Postman: SiPostman,
  Git: FaGitAlt,
  "IntelliJ IDEA": SiIntellijidea,
};
const specialties = [Server, CodeXml, Network, Database, Cloud, Users];
export default function Services() {
  return (
    <>
      <section id="services" className="wrap block">
        <h2>Technical skills</h2>
        <div className="cards skills">
          {Object.entries(skills).map(([area, items]) => (
            <article key={area}>
              <h3>{area}</h3>
              <ul>
                {items.map((item) => {
                  const Icon = icons[item];
                  return (
                    <li key={item}>
                      <Icon aria-hidden />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap block">
        <h2>Engineering expertise</h2>
        <div className="cards expertise">
          {expertise.map(([title, text], i) => {
            const Icon = specialties[i];
            return (
              <article key={title}>
                <Icon aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
