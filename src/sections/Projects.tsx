import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  return (
    <div>
      <article className="entry" id="museum-guide">
        <h3>Mixed Reality Museum Guide</h3>
        <p className="project-tags">
          <span>Capstone project</span>
          <span>National Chengchi University</span>
        </p>
        <p className="date">September 2023–December 2024</p>
        <p>
          For a voice-based AI museum guide on Microsoft HoloLens 2, I built the
          back end with FastAPI and PostgreSQL and packaged it with Docker.
        </p>
        <ProjectGallery
          width={880}
          height={452}
          images={[
            {
              src: "projects/guide-assistant.jpg",
              title: "Selecting the AI assistant",
              alt: "A visitor reaches toward the AI assistant above a virtual exhibit in HoloLens 2.",
            },
            {
              src: "projects/guide-yue-fei.jpg",
              title: "Meeting Yue Fei",
              alt: "The virtual guide Yue Fei appears in armor in the room in front of the visitor.",
            },
          ]}
        >
          A visitor’s view of the AI assistant and the virtual guide Yue Fei.{" "}
          <a href="https://youtu.be/GSN_q7TDKRA">
            Watch the museum guide demo
          </a>
        </ProjectGallery>
        <p>
          The prototype became the foundation for{" "}
          <a href="#research">studies of AI guide personality</a> during both
          individual and collaborative museum visits.
        </p>
        <p>
          I co-authored a successful proposal for the National Science and
          Technology Council’s Research Grant for Undergraduate Students.
        </p>
        <h4>2024 team awards</h4>
        <ul className="awards">
          <li>
            Special Award for Innovative Applications of Digital Technology,
            NIICC
          </li>
          <li>
            Honorable Mention in AI Education, International ICT Innovative
            Services Awards (InnoServe)
          </li>
        </ul>
      </article>
      <article className="entry" id="opennccu">
        <h3>OpenNCCU</h3>
        <p className="project-tags">
          <span>Campus platform</span>
          <span>Full-stack development</span>
        </p>
        <p className="project-byline">
          Full-Stack Developer{" "}
          <span className="date">October 2022–December 2026</span>
        </p>
        <p>
          OpenNCCU is a student-run platform that served over 2,000 users during
          course registration. I worked on a team of more than 20 people,
          collaborating with university offices, the student association, and
          the career center. I trained new developers, assigned tasks, and
          reviewed their code.
        </p>
        <h4>Interactive Event Map</h4>
        <p>
          I built an SVG map of more than 20 market stalls with pinch-to-zoom
          controls. Visitors could select a stall to see its location and
          status. I linked each stall to its vendor record in Google Sheets
          using Google Apps Script. Caching cut load time from 7 seconds to 1
          second.
        </p>
        <p>
          I later extended the event map into a year-round campus map with GPS
          positioning.
        </p>
        <h4>2025 Career Month Stamp Card</h4>
        <p>
          I built the student interface for a digital stamp card that replaced
          paper cards at the campus career fair. When staff scanned a student’s
          QR code, Server-Sent Events updated the student’s progress in real
          time. I also built the forms and raffle ticket system with the
          university career center.
        </p>
        <p className="tech">
          Nuxt 3, Tailwind CSS, Firebase, SVG, Google Apps Script, Google
          Sheets, Server-Sent Events
        </p>
      </article>
    </div>
  );
}
