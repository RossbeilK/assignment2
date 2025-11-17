// Navbar.jsx
// Purpose: Top navigation bar with custom logo image and links to all pages.
// Internal documentation: Use semantic nav element; logo imported from assets.
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/cat.png";
import "./Navbar.css";
import { useAuth } from "../auth/AuthContext";

const API_BASE = "http://localhost:3000";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, signout } = useAuth();

  async function handleLogout() {
    try {
      await fetch(API_BASE + "/auth/signout");
    } catch (err) {
      // ignore network error on signout
    }
    signout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">
          <img src={logo} alt="Site Logo (Cat)" className="logo" />
          <span className="brand-text">MyPortfolio</span>
        </Link>
      </div>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/projects">Projects</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/qualifications">Education</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
      <div className="nav-auth">
        {user ? (
          <>
            <span className="nav-user">
              {user.name} ({user.role})
            </span>
            <button className="btn" type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/signin">Sign In</NavLink>
            <NavLink to="/signup" style={{ marginLeft: "0.5rem" }}>
              Sign Up
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
