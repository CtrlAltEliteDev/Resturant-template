import { NavLink } from "react-router-dom";
import "./Navbar.css";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/gallery", label: "Gallery" },
];

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <div className="site-brand">The Curated Canvas</div>

        <div className="site-links" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button className="site-theme-btn" aria-label="Theme">
          <span className="material-symbols-outlined">light_mode</span>
        </button>
      </div>
    </nav>
  );
}
