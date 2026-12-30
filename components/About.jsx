export default function About() {
  return (
    <>
      <section id="about" className="wrap block">
        <h2>About me</h2>
        <div className="bio">
          <p>
            I’m a full-stack engineer. I start with a task like assigning a
            technician or scheduling a property visit, then design the
            interface, API and data model around it.
          </p>
          <p>
            I started with real estate and commerce applications at S2infinitum.
            Today I lead delivery of a field service platform. I’m especially
            interested in tenant isolation, query performance and reliable
            releases.
          </p>
        </div>
      </section>
      <section className="wrap block timeline" id="experience">
        <h2>Experience</h2>
        <article>
          <small>Apr 2025 — Present</small>
          <div>
            <h3>Senior Developer &amp; Project Coordinator</h3>
            <strong>
              Great River Financial Services Inc. · Vancouver, Canada · Remote
            </strong>
            <p>
              I work directly with clients to define requirements for a field
              service platform. I coordinate releases, mentor developers and
              manage production on AWS EC2, Tomcat and Amazon RDS. I build the
              application with Java, Spring Boot, Hibernate and MySQL.
            </p>
          </div>
        </article>
        <article>
          <small>Mar 2023 — Mar 2025</small>
          <div>
            <h3>Team Lead, Smart Estate · Java &amp; Angular</h3>
            <strong>S2infinitum Softech Pvt Ltd · Noida</strong>
            <p>
              I led the Smart Estate team and built tools for real estate agents
              to manage leads and meetings. I also developed shopping and admin
              features for a multi-tenant e-commerce platform using Angular,
              Chart.js and REST APIs.
            </p>
          </div>
        </article>
      </section>
    </>
  );
}
