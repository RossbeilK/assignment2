// Contact.jsx - Contact info + interactive form that captures input and redirects to Home.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const API_BASE = "http://localhost:3000";

export default function Contact() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        firstname: form.firstName,
        lastname: form.lastName,
        email: form.email,
      };
      const res = await fetch(API_BASE + "/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? "Bearer " + token : "",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submit failed (need admin?)");
        return;
      }
      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: "",
      });
      navigate("/");
    } catch (err) {
      setError("Network error, please try again.");
    }
  }

  return (
    <main className="container">
      <h2>Contact</h2>
      <p>You can reach me by filling out the form below.</p>
      <form className="form" onSubmit={handleSubmit}>
        <div className="grid-2">
          <label>
            First Name
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Last Name
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="grid-2">
          <label>
            Contact Number
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
          />
        </label>

        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="btn" type="submit">
          Send & Return Home
        </button>
      </form>
    </main>
  );
}
