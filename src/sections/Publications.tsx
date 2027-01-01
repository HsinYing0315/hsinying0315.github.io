import ProjectGallery from "./ProjectGallery";

export default function Publications() {
  return (
    <div>
      <article className="entry" id="persuasive-2026">
        <h3 className="paper-title">
          <a href="https://doi.org/10.1007/978-3-032-27235-5_34">
            Investigating AI NPC–Supported Group Experiences in Mixed Reality
            Museums
          </a>
        </h3>
        <p className="authors">
          <strong>Wu, H.-Y.</strong>, Hsiao, S. I., &amp; Chien, S.-Y. (2027).
        </p>
        <p className="venue">
          <cite>Persuasive Technology. PERSUASIVE 2026 Satellite Events</cite>.
          Springer, CCIS, vol. 2896, pp. 310–314.
        </p>
        <p>
          I was the first and corresponding author. Drawing on experiential
          gifting and the trajectories framework, we proposed an AI-guided
          museum visit in which visitors choose exhibits and prepare related
          questions as gifts for one another.
        </p>
        <p className="doi">
          DOI{" "}
          <a href="https://doi.org/10.1007/978-3-032-27235-5_34">
            10.1007/978-3-032-27235-5_34
          </a>
        </p>
        <ProjectGallery
          width={1920}
          height={1440}
          images={[
            {
              src: "publications/persuasive-2026-poster.webp",
              title: "Research poster",
              alt: "Hsin-Ying Wu beside the poster on AI-guided group experiences in mixed reality museums.",
            },
            {
              src: "publications/persuasive-2026-hakodate.webp",
              height: 1078,
              title: "PERSUASIVE 2026 in Hakodate",
              alt: "Hsin-Ying Wu beside the PERSUASIVE 2026 sign at the conference venue in Hakodate.",
            },
          ]}
        >
          Poster presentation at PERSUASIVE 2026 · Hakodate, Japan · March 2026
        </ProjectGallery>
      </article>
      <article className="entry" id="hicss-2025">
        <h3 className="paper-title">
          <a href="https://doi.org/10.24251/HICSS.2025.185">
            A Systematic Review of Integrating Mixed Reality and Artificial
            Intelligence in Museums: Enhancing Visitor Experiences and
            Innovating Exhibit Design
          </a>
        </h3>
        <p className="authors">
          Yu, T.-C., Huang, M.-X., Liu, Y.-H., <strong>Wu, H.-Y.</strong>, Wang,
          B.-S., Tsai, H.-C., &amp; Chien, S.-Y. (2025).
        </p>
        <p className="venue">
          <cite>
            Proceedings of the 58th Hawaii International Conference on System
            Sciences
          </cite>{" "}
          (HICSS), pp. 1533–1542.
        </p>
        <p className="doi">
          DOI{" "}
          <a href="https://doi.org/10.24251/HICSS.2025.185">
            10.24251/HICSS.2025.185
          </a>
        </p>
      </article>
    </div>
  );
}
