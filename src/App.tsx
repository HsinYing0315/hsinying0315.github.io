import Header from "./Header";
import { sections } from "./sections";

function Hero() {
  return (
    <div className="hero">
      <p className="hello">Hsin-Ying Wu</p>
      <h1>
        Human–AI interaction
        <br />
        in mixed reality
      </h1>
      <p className="lead">
        I’m a master’s student in Management Information Systems at National
        Chengchi University (NCCU). My research at the HAI Lab focuses on social
        computing and AI-mediated communication.
      </p>
      <p className="location">Taipei, Taiwan</p>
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
