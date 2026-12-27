import Header from "./Header";
import { sections } from "./sections";

function Hero() {
  return (
    <div className="hero">
      <p className="hello">Hsin-Ying Wu / Melody</p>
      <h1>
        Building <span>useful systems.</span>
        <br />
        Exploring <span>human–AI interaction.</span>
      </h1>
      <p className="lead">
        I’m a full-stack developer and master’s student in Management
        Information Systems at National Chengchi University. I build campus
        tools and mixed reality museum guides.
      </p>
      <p className="location">Based in Taipei, Taiwan.</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="wrap">
      <Header />
      <main>
        <Hero />
        {sections.map(({ id, title, Content }) => (
          <section key={id} id={id} className="section-layout">
            <h2>{title}</h2>
            <Content />
          </section>
        ))}
      </main>
      <footer>
        <span>© 2026 Melody Wu</span>
        <a href="#">Back to top</a>
      </footer>
    </div>
  );
}
