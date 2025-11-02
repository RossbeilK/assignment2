// Home.jsx - Landing page with a welcome message, CTA to About and Projects.
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Hi, I'm <span className="accent">Ruifeng Jin</span>.</h1>
        <p className="lead">
          Welcome to my portfolio. I build reliable web applications with clean, modern UX.
        </p>
        <p className="mission">
          <strong>Mission:</strong> Deliver delightful, accessible, and performant software that solves real problems.
        </p>
        <div className="cta-row">
          <Link className="btn" to="/about">About Me</Link>
          <Link className="btn btn-secondary" to="/projects">View Projects</Link>
        </div>
      </section>
    </main>
  );
}
