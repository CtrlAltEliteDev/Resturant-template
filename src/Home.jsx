import { NavLink, Link } from "react-router-dom";
import "./Home.css";

const specials = [
  {
    name: "Wild Scallop Symphony",
    description: "Saffron foam, micro-greens, and citrus reduction.",
    price: "$48",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXR1c4ZSL5rEDhIpoBkNkPazZ-Rw51Hu2ZLDbaAZCAL7D20vDqX5A7_JzI31Invt7d-4O3zAHQhiG-cdWku8zhogNhcEhjp25s8TItn9d1sqDROvaDKCKgPE5TFG-KI5qlWBEznjORFHSzqNgD-w4R2X678u6bppPyCitqIgvW_vAZ1uBuxTrtozSEg2sIapiKXvrE-Z_1pmSRdb_xzGJXFkkFrzN1ZaD3QUgWThJXTGeOg3JY7dhhqlyv4Gbh7yj0YKyXI5DwKDwe",
    className: "home-special large",
  },
  {
    name: "A5 Wagyu Reserve",
    description: "Smoked rosemary, truffle mash.",
    price: "$120",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnGuyLZFG77oEkH-gPdTV-5ArML0Zj8EOnW9W2OcJrj7THOZqJbjtrcBjTUpVXIZUnczQ8LQ8A9EBJnlPoq3WyouwBYNJ2Vyy94YcoV4biss2JcG9ucy7UctpDbulavUF6OgWV1J5oV5GcAqeSb8K9R-V3E9IcIf6BfotTIMSzyuRFo-rPOQCnKkLS5TjB22ovf2iptdvQQCaLqb0oOBvcwQYB21frh6mlmcJhCHZ-SjCgEs3K9Mdf5Jp4B9B8P9nnFcU3RAsYcHpQ",
    className: "home-special small",
  },
  {
    name: "Velvet Cacao",
    description: "70% dark chocolate, gold leaf, raspberry.",
    price: "$24",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDixK08cMgurdkR7KHpU7HK1-y2VSCZupFygYAC_q26rARF-SdguBwhAmfv1ypEn2ePcq8oJ_-RoS3MZ1plpQ-E9lWGu2pm7aTLQ4Iom5IImuzjEwLNK4A9a5D8UTErcahvEfEOIDKgt7hqTJs1A19gTXHbqhsa_F93eEDafF1ObVCixV7hYDCCMkwPV5GqyDV6h_5vDeesTA2MOUl8aAKAnWHbOR-sxj34Chi8BKmbNSjlIsT_XHm_QBm_vclL7Ux9fq9wK11FoioD",
    className: "home-special small",
  },
  {
    name: "The Gilded Old Fashioned",
    description: "Bourbon reserve, house bitters, gold smoke.",
    price: "$32",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9EVnxXxcckjww_Xs0yKKnheG4QwlZ5Ahc6f9_foTISgeAQz0yVxE3BqoLWV_giwDZ1wKpQIk5Jx1UoKQDWIZbJSSS9VLCNKBdtKafYRRDli-zTzCdRU0kxU-fhB2qzOCm5gmNOKRVc6TA_8wedWT7jjTUWBJi3JqCtpNcv23a0TMsVWUbv5RZG58Jf2ND7gGcLi9yifzSLhq8pssXALg0ZWUAJx1by9ufq_L9fNFEdoRWJ74AxCy6jtU6XDXNaIkhUNBln8ahTa58",
    className: "home-special large",
  },
];

export default function Home() {
  return (
    <>
      <nav className="home-nav">
        <div className="home-nav-inner">
          <div className="home-nav-links left">
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : undefined}>Home</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? "active" : undefined}>Menu</NavLink>
            <NavLink to="/reservations" className={({ isActive }) => isActive ? "active" : undefined}>Reservations</NavLink>
          </div>
          <div className="home-brand">The Curated Canvas</div>
          <div className="home-nav-links right">
            <NavLink to="/gallery" className={({ isActive }) => isActive ? "active" : undefined}>Gallery</NavLink>
            <button className="home-icon-btn" aria-label="Theme">
              <span className="material-symbols-outlined">light_mode</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="home-page">
        <section className="home-hero">
          <img
            className="home-hero-bg"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB84PUkISzkfrzjcQUy9tzMvovLEOqIfL0vCHykpOaEy0xgeiatYAyAz5eKlOsLpZNNAHSYpgekOr08ZL2Ae2LBaEPRKebleBRRk0tBraPru4AowfjyMxA14-6JbSYvP0sBIuKdWgpbR8gEAuNZMXx6tZLMlv16WSmHVb7peCg14JVQ9DO472yYct233k_vKyIlsi4czt8wCJi8YCn55tt04R7zi-KPCYuS18Xk9Qaczq4PKcDTZddnSPiqC_45bSCetJbswdOOzydx"
            alt="Luxury restaurant interior"
          />
          <div className="home-hero-overlay" />
          <div className="home-hero-content">
            <h1>
              Artistry in <span>Every Grain</span>
            </h1>
            <p>
              A sensory journey where the silence of luxury speaks louder than
              words. Discover our curated tasting experiences.
            </p>
            <div className="home-hero-actions">
              <Link to="/menu" className="home-btn-primary">
                View Menu
              </Link>
              <button type="button" className="home-btn-ghost">
                Explore Our Space
              </button>
            </div>
          </div>
          <div className="home-scroll-indicator">
            <span>Scroll</span>
            <i />
          </div>
        </section>

        <section className="home-specials">
          <div className="home-section-head">
            <div>
              <span>Seasonal Selection</span>
              <h2>Chef&apos;s Curated Specials</h2>
            </div>
            <p>
              &quot;Each plate is a canvas, each ingredient a deliberate stroke of
              flavor.&quot;
            </p>
          </div>
          <div className="home-specials-grid">
            {specials.map((item) => (
              <article key={item.name} className={item.className}>
                <img src={item.image} alt={item.name} />
                <div className="home-special-overlay" />
                <div className="home-special-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span>{item.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-story">
          <div className="home-story-grid">
            <div className="home-story-image-wrap">
              <div className="home-story-glow" />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRZe5e_q37xStdam1bKeX6eMWPgVb8RMWVuOPASRjzmk8jOTzKe6PKvD10GFaQ2qKfhXIqZhm0VurX9BTG4nDADvtoFHy5TYdFbtQupapPmZDeUO6BA9MNsWVqRRD0MJvtjQEuEkRa95IZPD6Kun-FGXf1TImdhZuzHfe5qipDlxIc7TCHjsI9dkPuKey1KCR-sEdJLh82VaUg57cvxovLmoC7R3-NwulbCadt0fmF2GBXIoJ-dQgsVYb7pOkbdkavAFHv61fuBuPN"
                alt="Chef plating dish"
              />
              <div className="home-est">
                <p>Est. 1994</p>
                <small>A Legacy of Taste</small>
              </div>
            </div>
            <div className="home-story-text">
              <span>The Philosophy</span>
              <h2>Crafted in the Quiet, Served with Pride.</h2>
              <p>
                At The Curated Canvas, we believe the best experiences are those
                that don&apos;t need to scream. Our kitchen is a laboratory of
                tradition and innovation, where we strip away the unnecessary to
                reveal the soul of the ingredient.
              </p>
              <p>
                Every table is a private sanctuary. Every glass is a celebration
                of the vine.
              </p>
              <button type="button" className="home-btn-outline">
                Learn More
              </button>
            </div>
          </div>
        </section>

        <section id="reservations" className="home-reservation">
          <img
            className="home-reservation-bg"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuClXrksOsjCxPszbaqS1WIzPWUABN55LCtd6Ezw4Xa_xUiol2MbsrjjgtHHYXjKKw4h9RZ167C9Nszn9x2NCg-VoOSbGLX1pjAzxhF86218ASf2BaPvKdqkWPPJONa6nG0RDJ1Sv6BuP4zMD-fTtdqd_5-ov-oSJN6fBu5lMuQpnsxhGH_0uXQ5qx8lEhsVWE5IMg2gxvr1C4qZx7Hfitt5k3LnPV_UzUC_x7HUy9rLrKG1XoOS8BWDc7ARKkvrKUC5j8OUVl7LrOMe"
            alt="Blurred dining hall"
          />
          <div className="home-reservation-card">
            <div className="home-reservation-head">
              <h2>Secure Your Experience</h2>
              <p>Limited seating available for intimate gatherings.</p>
            </div>
            <form className="home-form">
              <label>
                Full Name
                <input type="text" placeholder="Julian Vane" />
              </label>
              <label>
                Guests
                <select defaultValue="2 Persons">
                  <option>2 Persons</option>
                  <option>4 Persons</option>
                  <option>6+ Persons</option>
                </select>
              </label>
              <label>
                Preferred Date
                <input type="date" />
              </label>
              <label>
                Preferred Time
                <input type="time" />
              </label>
              <div className="home-form-submit">
                <button type="submit" className="home-btn-round">
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer id="gallery" className="home-footer">
        <div className="home-footer-grid">
          <div>
            <h3>The Curated Canvas</h3>
            <p>
              A sanctuary of minimalist luxury and haute cuisine. Located in the
              heart of the arts district.
            </p>
            <div className="home-footer-links">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
            </div>
          </div>
          <div className="center">
            <h4>Service Hours</h4>
            <ul>
              <li>Tuesday - Friday: 18:00 - 23:00</li>
              <li>Saturday - Sunday: 17:00 - 00:00</li>
              <li>Monday: Rest</li>
            </ul>
          </div>
          <div className="right">
            <h4>Contact</h4>
            <ul>
              <li>1224 Obsidian Avenue, NY</li>
              <li>reservations@curatedcanvas.com</li>
              <li>+1 (555) 012-3456</li>
            </ul>
          </div>
        </div>
        <div className="home-footer-bottom">
          <p>© 2024 The Curated Canvas. Defined by Silence.</p>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </footer>

      <a className="home-fab" href="#">
        <span className="material-symbols-outlined">calendar_month</span>
        Book Now
      </a>
    </>
  );
}
