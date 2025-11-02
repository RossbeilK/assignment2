// Projects.jsx - Show at least 3 projects with image + role + outcome.
import airlineImg from "../assets/airplane.png";
import SmartHomeLinkImg from "../assets/SmartHomeLink.png"
import UsedCarDealershipImg from "../assets/UsedCarDealership.png"
const demoProjects = [
  {
    title: "SmartHomeLink",
    image: SmartHomeLinkImg,
    role: "Frontend Developer",
    outcome: "Built dashboard and automation UI; improved task latency by 25%.",
  },
  {
    title: "Airline Reservation DB",
    image: airlineImg,
    role: "Database Designer",
    outcome: "Designed Oracle schema, wrote 10+ analytical queries for reporting.",
  },
  {
    title: "Used Car Dealership",
    image: UsedCarDealershipImg,
    role: "Full‑stack",
    outcome: "7-page responsive site with listings, filters, and contact workflow.",
  },
];

export default function Projects() {
  return (
    <main className="container">
      <h2>Projects</h2>
      <div className="cards">
        {demoProjects.map((p, i) => (
          <article key={i} className="card">
            <img src={p.image} alt={`${p.title} project`} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p><strong>Role:</strong> {p.role}</p>
              <p><strong>Outcome:</strong> {p.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
