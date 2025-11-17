import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

const API_BASE = "http://localhost:3000";

export default function Qualifications() {
  const { user, token } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
  });
  const [error, setError] = useState("");

  const isAdmin = user && user.role === "admin";

  async function loadData() {
    try {
      const res = await fetch(API_BASE + "/api/qualifications");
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
    try {
      const res = await fetch(API_BASE + "/api/qualifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? "Bearer " + token : "",
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Create failed");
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
      loadData();
    } catch (err) {
      setError("Network error");
    }
  }

  async function handleDelete(id) {
    if (!isAdmin) return;
    try {
      const res = await fetch(API_BASE + "/api/qualifications/" + id, {
        method: "DELETE",
        headers: {
          Authorization: token ? "Bearer " + token : "",
        },
      });
      if (res.ok) {
        setItems((prev) => prev.filter((q) => q._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <main className="container">
      <h2>Education / Qualifications</h2>

      {isAdmin ? (
        <form className="form" onSubmit={handleSubmit}>
          <h3>Add Qualification (Admin)</h3>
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
            Add Qualification
          </button>
        </form>
      ) : (
        <p>Signed-in users can view qualifications. Only admin can add or delete.</p>
      )}

      <section style={{ marginTop: "2rem" }}>
        <h3>Qualification List</h3>
        {items.length === 0 && <p>No qualifications yet.</p>}
        <ul>
          {items.map((q) => (
            <li key={q._id} style={{ marginBottom: "0.5rem" }}>
              <strong>{q.title}</strong> ({q.firstname} {q.lastname}) —{" "}
              {q.email}
              {q.completion && <> | Completed: {q.completion.slice(0, 10)}</>}
              {q.description && <> | {q.description}</>}
              {isAdmin && (
                <button
                  className="btn"
                  style={{ marginLeft: "1rem" }}
                  type="button"
                  onClick={() => handleDelete(q._id)}
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
