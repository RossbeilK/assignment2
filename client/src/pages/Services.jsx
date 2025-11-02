// Services.jsx - Short list of services with brief descriptions.
const services = [
  { title: "Web Development", desc: "SPA with React + REST/JSON; performance‑minded." },
  { title: "Backend APIs", desc: "Node/Express services; authentication and data modeling." },
  { title: "Database Design", desc: "Oracle/SQL schema design, queries, and optimization." },
  { title: "Mobile‑Friendly UI", desc: "Responsive layouts, accessibility, and UX polish." },
];

export default function Services() {
  return (
    <main className="container">
      <h2>Services</h2>
      <div className="cards">
        {services.map((s, i) => (
          <article key={i} className="card">
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
