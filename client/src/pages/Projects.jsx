import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import airlineImg from "../assets/airplane.png";
import SmartHomeLinkImg from "../assets/SmartHomeLink.png";
import UsedCarDealershipImg from "../assets/UsedCarDealership.png";

const API_BASE = "http://localhost:3000";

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
    title: "Used Car Dealership Website",
    image: UsedCarDealershipImg,
    role: "Full-stack Developer",
    outcome:
      "Created multi-page React site with search, filters, and contact forms.",
  },
];

export default function Projects() {
  const { user, token } = useAuth();
  const isAdmin = user && user.role === "admin";

  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const res = await fetch(API_BASE + "/api/projects");
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isAdmin) return;
    setError("");
    const payload = { ...form };
    try {
      const url = editingId
        ? API_BASE + "/api/projects/" + editingId
        : API_BASE + "/api/projects";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? "Bearer " + token : "",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      setForm({
        title: "",
        firstname: "",
        lastname: "",
        email: "",
        completion: "",
        description: "",
      });
      setEditingId(null);
      loadData();
    } catch (err) {
      setError("Network error");
    }
  }

  function handleEdit(item) {
    setForm({
      title: item.title || "",
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
      completion: item.completion ? item.completion.slice(0, 10) : "",
      description: item.description || "",
    });
    setEditingId(item._id);
  }

  async function handleDelete(id) {
    if (!isAdmin) return;
    try {
      const res = await fetch(API_BASE + "/api/projects/" + id, {
        method: "DELETE",
        headers: {
          Authorization: token ? "Bearer " + token : "",
        },
      });
      if (res.ok) {
        setItems((prev) => prev.filter((p) => p._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <main className="container">
      <h2>Projects</h2>

      <div className="cards">
        {demoProjects.map((p, i) => (
          <article key={i} className="card">
            <img src={p.image} alt={`${p.title} project`} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>
                <strong>Role:</strong> {p.role}
              </p>
              <p>
                <strong>Outcome:</strong> {p.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>

      {isAdmin && (
        <form
          className="form"
          style={{ marginTop: "2rem" }}
          onSubmit={handleSubmit}
        >
          <h3>{editingId ? "Edit Project" : "Add Project"} (Admin)</h3>
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </label>
          <div className="grid-2">
            <label>
              First Name
              <input
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Last Name
              <input
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Completion Date
            <input
              name="completion"
              type="date"
              value={form.completion}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Description
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
            />
          </label>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button className="btn" type="submit">
            {editingId ? "Update Project" : "Add Project"}
          </button>
        </form>
      )}

      {!isAdmin && (
        <p style={{ marginTop: "2rem" }}>
          You can view project records below. Only admin can add / edit / delete.
        </p>
      )}
      <section style={{ marginTop: "2rem" }}>
        <h3>Project Records (from MongoDB)</h3>
        {items.length === 0 && <p>No project records yet.</p>}
        <ul>
          {items.map((p) => (
            <li key={p._id} style={{ marginBottom: "0.5rem" }}>
              <strong>{p.title}</strong> — {p.firstname} {p.lastname} (
              {p.email})
              {p.completion && <> | Completed: {p.completion.slice(0, 10)}</>}
              {p.description && <> | {p.description}</>}
              {isAdmin && (
                <>
                  <button
                    className="btn"
                    type="button"
                    style={{ marginLeft: "0.5rem" }}
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn"
                    type="button"
                    style={{ marginLeft: "0.5rem" }}
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
