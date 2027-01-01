export default function Experience() {
  return (
    <div>
      <article className="entry">
        <h3>Taiwan Semiconductor Manufacturing Company (TSMC)</h3>
        <p className="role">IT Intern in BSID SCPM</p>
        <p className="date">July–August 2026</p>
        <ul>
          <li>
            Co-developed an AI chatbot for users in North America. It combined
            knowledge graph retrieval with vector search to answer questions
            about company revenue and earnings calls.
          </li>
          <li>
            Built a React.js interface that showed retrieval progress and the
            sources behind each answer. Deployed it on Kubernetes and validated
            responses against financial records during live testing.
          </li>
          <li>
            Built the Neo4j knowledge graph and automated updates with Python
            and Apache Airflow.
          </li>
        </ul>
      </article>
      <article className="entry">
        <h3>Delta Electronics</h3>
        <p className="role">
          Software Engineering Intern · Information Technology (IT)
        </p>
        <p className="date">July 2023–June 2024</p>
        <ul>
          <li>
            Built the Vue 3 front end for a quality management system as part of
            a two-person team. The system supported issue reporting and audits
            across departments.
          </li>
          <li>
            Translated wireframes into reusable components and refined the
            interface based on feedback from internal users.
          </li>
        </ul>
      </article>
    </div>
  );
}
