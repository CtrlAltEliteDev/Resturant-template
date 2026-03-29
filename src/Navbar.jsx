import "./Navbar.css";

const navItems = [
  { key: "home", label: "Home" },
  { key: "menu", label: "Menu" },
  { key: "reservations", label: "Reservations" },
  { key: "gallery", label: "Gallery" },
];

export default function Navbar({ currentTab, onNavigate }) {
  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <div className="site-brand">The Curated Canvas</div>

        <div className="site-links" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={item.key === currentTab ? "active" : undefined}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button className="site-theme-btn" aria-label="Theme" type="button">
          <span className="material-symbols-outlined">light_mode</span>
        </button>
      </div>
    </nav>
  );
}
