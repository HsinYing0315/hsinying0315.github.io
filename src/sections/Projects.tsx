import CampusMapMedia from "./CampusMapMedia";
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
          <a className="accent-link" href="https://youtu.be/GSN_q7TDKRA">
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
          <span>Campus project</span>
          <span>Student platform</span>
        </p>
        <p className="project-byline">
          Developer <span className="date">October 2022–December 2026</span>
        </p>
        <p>
          The OpenNCCU platform served over 2,000 users during course
          registration. I mentored new developers through onboarding, task
          assignments, and code reviews.
        </p>
        <h4>
          <a
            className="accent-link"
            href="https://opennccu.com/eventmap/campusmap"
            target="_blank"
            rel="noopener noreferrer"
          >
            Interactive campus map <span aria-hidden="true">↗</span>
          </a>
        </h4>
        <p>
          I built an SVG map for campus events and later added GPS positioning
          so students could find their location on campus year-round.
        </p>
        <p className="map-usage">
          <span>
            <strong>3,130</strong> users
          </span>
          <span>
            <strong>7,862</strong> views
          </span>
          <small>
            Google Analytics 4 · <time dateTime="2026-08-02">Aug 2</time> –{" "}
            <time dateTime="2026-12-26">Dec 26, 2026</time>
          </small>
        </p>
        <CampusMapMedia />
        <h4>Career fair stamp card</h4>
        <p>
          I developed a digital stamp card interface for NCCU’s Career Center to
          track student participation and satisfaction at the career fair.
        </p>
      </article>
    </div>
  );
}
