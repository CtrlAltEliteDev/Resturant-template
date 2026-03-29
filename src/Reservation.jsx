import { NavLink } from "react-router-dom";
import "./Reservation.css";

export default function Reservation() {
  return (
    <>
      <nav className="res-nav">
        <div className="res-nav-inner">
          <div className="res-brand">The Curated Canvas</div>
          <div className="res-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : undefined)}>
              Home
            </NavLink>
            <NavLink to="/menu" className={({ isActive }) => (isActive ? "active" : undefined)}>
              Menu
            </NavLink>
            <NavLink
              to="/reservations"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Reservations
            </NavLink>
            <NavLink to="/gallery" className={({ isActive }) => isActive ? "active" : undefined}>Gallery</NavLink>
          </div>
          <button className="res-theme-btn" aria-label="Theme">
            <span className="material-symbols-outlined">dark_mode</span>
          </button>
        </div>
      </nav>

      <main className="res-page">
        <section className="res-hero">
          <h1>Secure Your Place</h1>
          <p>A Journey into the Art of Dining</p>
        </section>

        <section className="res-flow-wrap">
          <div className="res-progress">
            <span className="line" />
            <div className="step current">
              <b>1</b>
              <small>Details</small>
            </div>
            <div className="step">
              <b>2</b>
              <small>Contact</small>
            </div>
            <div className="step">
              <b>3</b>
              <small>Confirm</small>
            </div>
          </div>

          <div className="res-form-card">
            <div className="res-sketch">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfMpc1Ca7E4esFDDQHPtdHzhMzJ5ukHf4adw9Z0mwC2L35GnenGO-D5qE2mdND-rA_k6giQ9s4QB5GjeXwHBBAkKaTHhmLmCwHKUD7eOBSfVEZRZfI_RwKTlcpseRiruTmZxu2pkoW7VnjKo63goSB6r1_-mxE_CPnciy5Yu6qITofvEXiFRqjUJR0vRE223BmpScN_u5Ih_PSDAmFkEssWf1IWLktS-wVUuyq6g5XEK0dDuX-OJCB13GaUxzFydn5jeHlVXgvntCV"
                alt="Line sketch"
              />
            </div>

            <form>
              <div className="res-grid two">
                <label>
                  <span>Date</span>
                  <input type="date" defaultValue="2024-12-24" />
                </label>
                <label>
                  <span>Preferred Time</span>
                  <select defaultValue="19:00 — Sunset Seating">
                    <option>19:00 — Sunset Seating</option>
                    <option>20:30 — Evening Service</option>
                    <option>22:00 — Late Night Noir</option>
                  </select>
                </label>
                <label>
                  <span>Party Size</span>
                  <input type="number" min="1" max="12" defaultValue="2" />
                </label>
                <label>
                  <span>Full Name</span>
                  <input type="text" placeholder="Julian Sterling" />
                </label>
              </div>

              <div className="res-grid two">
                <label>
                  <span>Email Address</span>
                  <input type="email" placeholder="julian@reserve.com" />
                </label>
                <label>
                  <span>Phone Number</span>
                  <input type="tel" placeholder="+1 (555) 000-0000" />
                </label>
              </div>

              <label className="full">
                <span>Special Requests & Dietary Requirements</span>
                <textarea
                  rows="3"
                  placeholder="Tell us about allergies, special occasions, or seating preferences..."
                />
              </label>

              <div className="res-submit">
                <button type="button">Proceed to Confirmation</button>
                <p>A cancellation fee may apply for no-shows within 24 hours.</p>
              </div>
            </form>
          </div>
        </section>

        <section className="res-anchor">
          <article className="res-photo">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuClZHLtW-6UM66GbD1ME9SSEIY0VS4qy3G17NkpWFI-INKD5-VHhPJK-46DOGfLF5bsJoYGlyYt8a0Zp7bK98c72jGut5cHInuYvYCLWlJJ2WnOiL-LYifBSnIlW8FxhUDLN0iYjjLKxoIlXKei2r62YzytrXdmCHcBdmLkgCI43L38-VjLt6DyCFuEzBqLWWigwgLJrURCD7ZzyNN1n2j2sq29PG3oFZ0g8hb0au0qCRBQiwT5n_5NlRnypDZth8B1FlITy-h8bQKQ"
              alt="White rose in crystal vase"
            />
          </article>

          <article className="res-copy">
            <span className="material-symbols-outlined">restaurant_menu</span>
            <h3>The Tasting Room</h3>
            <p>
              Discover our curated selection of seasonal ingredients,
              meticulously prepared for the discerning palate.
            </p>
            <a href="#">View Tonight&apos;s Menu</a>
          </article>

          <article className="res-photo">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhQRsvZ6dgseLt2WCOVIP_SZY8MOfuNrbOlDKuCiK4Cuv0TksO-CmrtbhTY4ge7mAkAGsO_TSrMqMcoQHOVUgd8lTT_g7A90BTq8aF5xtWYcYsZMBtItXPhyEIXKbOVmsnK4yxmVk-mjDiWzuMITuFAJjEZE24h5IPWl3WJJe7W2E7qrta56GU7Vc_0ltX8wv6BJifw7UOxtcqkDf5G7Ds7Fqn1MV9EPxGN-SwHPkZ7BRofQJZWRrG5oSAJDNJIT2n_yp0EVfiRzj6"
              alt="Champagne flute"
            />
          </article>
        </section>
      </main>

      <div className="res-fab-wrap">
        <button className="res-fab" type="button">
          <span className="material-symbols-outlined">calendar_month</span>
          Book Now
        </button>
      </div>

      <footer className="res-footer">
        <div className="res-footer-grid">
          <div>
            <h4>The Curated Canvas</h4>
            <p>
              An environment where gastronomy meets the avant-garde. Reserved
              for those who seek the extraordinary.
            </p>
          </div>
          <div className="res-footer-links">
            <div>
              <h5>Social</h5>
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
            </div>
            <div>
              <h5>Inquiry</h5>
              <a href="#">Hours</a>
              <a href="#">Contact</a>
            </div>
          </div>
          <div className="res-location">
            <small>Location</small>
            <p>7th Avenue & Skyline Dr. New York, NY 10001</p>
            <em>© 2024 The Curated Canvas. Defined by Silence.</em>
          </div>
        </div>
      </footer>
    </>
  );
}
