export default function Experience() {
  return (
    <div>
      <article className="entry">
        <h3>
          <abbr title="Taiwan Semiconductor Manufacturing Company">TSMC</abbr>
        </h3>
        <p className="role">IT Intern in BSID SCPM</p>
        <p className="date">July–August 2026</p>
        <ul>
          <li>
            Launched a conversational search tool with two other interns. It let
            North American users ask about revenue and earnings calls without
            searching multiple websites.
          </li>
          <li>
            Built a Next.js interface that let users trace each answer to its
            sources. I deployed it on Kubernetes and checked answers against
            financial records during live testing.
          </li>
          <li>
            Designed a Neo4j knowledge graph for a search system that combined
            graph and vector retrieval. I used Python and Apache Airflow to
            schedule updates from MariaDB.
          </li>
        </ul>
        <p className="tech">
          Next.js, Kubernetes, Neo4j, MariaDB, Python, Apache Airflow
        </p>
      </article>
      <article className="entry">
        <h3>Delta Electronics</h3>
        <p className="role">Software Engineering Intern, IT Department</p>
        <p className="date">July 2023–June 2024</p>
        <ul>
          <li>
            Worked in a two-person team to build the Vue 3 interface for an
            internal quality management system. I turned wireframes into
            reusable reporting and auditing components with the Composition API.
          </li>
          <li>
            Built a side-by-side form comparison that highlighted changed fields
            for quality reviewers. I also implemented Excel exports in Java.
          </li>
          <li>
            Developed Java services and REST APIs. I worked with users across
            departments to clarify requirements, validate features, and
            troubleshoot issues.
          </li>
          <li>
            Documented requirements in Jira and reviewed code in GitLab as part
            of the team’s agile development process.
          </li>
        </ul>
        <p className="tech">Java, Vue 3, Jira, GitLab</p>
      </article>
    </div>
  );
}
