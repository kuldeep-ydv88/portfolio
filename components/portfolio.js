export const profiles = {
  GitHub: "https://github.com/kuldeep-ydv88",
  LinkedIn: "https://www.linkedin.com/in/kuldeep-yadav-3b0a1017b/",
};
export const links = {
  top: "Home",
  about: "About",
  experience: "Experience",
  work: "Projects",
  services: "Skills",
};
// Add confirmed credentials and public project URLs here when available.
export const certifications = []; // {name,issuer,year}
export const projects = [
  {
    area: "Field service",
    title: "Field Service Management",
    stack: ["Java", "Spring Boot", "MySQL", "AWS"],
    intro:
      "I led delivery of a platform that connects work orders, technician assignments and payments.",
    challenge:
      "Service teams needed to follow a job from the first customer request through vendor work and billing.",
    solution:
      "I mapped the workflow with clients, built the work order and payment modules in Java and Hibernate, and tuned MySQL queries for reporting. I also managed releases on EC2, Tomcat and RDS.",
    repo: null,
    demo: null,
  },
  {
    area: "Real estate",
    title: "Smart Estate",
    stack: ["Angular Material", "Java", "REST APIs"],
    intro:
      "I led the team building lead distribution, follow-ups and property visit scheduling for brokers and builders.",
    challenge:
      "Brokers needed to divide leads across employees with different daily, weekly and monthly quotas.",
    solution:
      "I built a rules editor for quotas and connected a filterable Angular lead table to the scheduling API. Agents could track visits and follow-ups in the same calendar.",
    repo: null,
    demo: null,
  },
  {
    area: "Commerce",
    title: "E-commerce Platform",
    stack: ["Angular", "Chart.js", "REST APIs"],
    intro:
      "I built shopping and store management features for a multi-tenant commerce platform.",
    challenge:
      "Shoppers needed up-to-date delivery information while store managers needed a clear view of products and sales.",
    solution:
      "I connected search, wishlists, carts and order tracking to REST APIs. In the admin dashboard, I paired catalog controls with Chart.js views of sales and product data.",
    repo: null,
    demo: null,
  },
];
export const skills = {
  Backend: [
    "Java",
    "Spring Boot",
    "Spring MVC",
    "Hibernate",
    "JPA",
    "Spring Security",
    "REST APIs",
    "Microservices",
  ],
  Frontend: [
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
  ],
  Databases: ["MySQL", "SQL", "PostgreSQL", "MongoDB"],
  "Cloud & DevOps": ["AWS", "Docker", "CI/CD", "Maven", "GitHub Actions"],
  "Core engineering": [
    "OOP",
    "Data structures",
    "Multithreading",
    "API integration",
    "System design",
  ],
  "Testing & tools": ["JUnit", "Mockito", "Postman", "Git", "IntelliJ IDEA"],
};
export const expertise = [
  [
    "Backend engineering",
    "I model work orders, payments and lead assignments as Java services with clear business rules.",
  ],
  [
    "Frontend engineering",
    "I build Angular tables, filters and calendars around the tasks people perform every day.",
  ],
  [
    "APIs & microservices",
    "I define REST endpoints and keep the data they return consistent across client applications.",
  ],
  [
    "Database engineering",
    "I design schemas for multi-tenant applications and tune queries behind reports and dashboards.",
  ],
  [
    "Cloud & DevOps",
    "I manage AWS deployments and use Docker and GitHub Actions to make releases repeatable.",
  ],
  [
    "Project coordination",
    "I turn client conversations into priorities, mentor developers and coordinate releases through production support.",
  ],
];
