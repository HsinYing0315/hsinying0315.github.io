export default function Projects() {
  return (
    <div>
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
      <article className="entry" id="museum-guide">
        <h3>Mixed Reality Museum Guide</h3>
        <p className="project-tags">
          <span>Capstone project</span>
          <span>Conversational AI</span>
        </p>
        <p className="date">July 2023–December 2024</p>
        <p>
          I built a museum guide that answers visitors’ questions by retrieving
          relevant information from a knowledge base. I used LlamaIndex and
          Weaviate for retrieval and designed the system architecture and
          visitor interactions.
        </p>
        <p>
          I built REST APIs with FastAPI to connect the interface to the AI
          services, designed the PostgreSQL schema, and managed data access
          through an ORM. I packaged and deployed the services with Docker.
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
        <p>
          <a href="https://youtu.be/GSN_q7TDKRA">Watch the museum guide demo</a>
        </p>
        <p className="tech">
          RAG, LlamaIndex, Weaviate, FastAPI, PostgreSQL, Docker
        </p>
      </article>
      <article className="entry course-project" id="embracehand">
        <h3>EmbraceHand</h3>
        <p className="project-tags">
          <span>Course project</span>
          <span>Virtual Reality Haptic Interactions</span>
        </p>
        <p>
          I worked with two teammates to build a wearable prototype for virtual
          hugs. In our demo, when you pat or stroke a virtual penguin’s back, a
          padded robotic palm mirrors the gesture on yours.
        </p>
        <p>
          We tracked hand movements and wrist rotation to tell pats and strokes
          apart. A servo motor lifts and lowers the palm for a pat, while a DC
          motor slides it along a flexible track for a stroke.
        </p>
        <p>
          In testing, the system sometimes confused quick gestures. Limited
          motor torque and an unstable track also made it difficult to control
          how much pressure the wearer felt.
        </p>
        <p className="tech">
          Unity, Meta Quest 2, Meta Interaction SDK, hand tracking, wearable
          haptics
        </p>
      </article>
      <article className="entry course-project" id="side-projects">
        <h3>Underwater Fish Segmentation with Lightweight Adapters</h3>
        <p className="project-tags">
          <span>Course project</span>
          <span>Advanced Innovative Information Technology</span>
        </p>
        <p>
          I trained a vision transformer to outline fish in underwater images.
          On 186 DeepFish test images, my model achieved 77.09% intersection
          over union (IoU) and 84.71% recall. It improved IoU by 5.42 percentage
          points over fine-tuning the final transformer block while using 97.2%
          fewer trainable parameters.
        </p>
        <p>
          I froze the DINO ViT-S/8 encoder and trained only a residual adapter
          and segmentation head, totaling 49,985 parameters. The adapter reduced
          each 384-dimensional feature vector to 64 dimensions before projecting
          it back to 384.
        </p>
        <p>
          I used the official FishSeg split, with 310 images for training, 124
          for validation, and 186 for testing. I preserved image aspect ratios
          and excluded padding from the loss and evaluation metrics. I compared
          the adapter with a frozen encoder and trained head, final-block
          fine-tuning, and a U-Net with a pretrained ResNet-18 encoder.
        </p>
        <p className="tech">
          Computer vision, semantic segmentation, DINO ViT-S/8, residual
          adapters, DeepFish
        </p>
      </article>
    </div>
  );
}
