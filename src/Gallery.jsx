import { NavLink } from "react-router-dom";
import "./Gallery.css";

const galleryItems = [
  {
    name: "The Grand Salon",
    label: "Environment",
    className: "g-item wide tall",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmkiD9p4hwBvzEWLAEzK6t_PGNU7c5wie8tr0V039S6ZXTligKpVG_LXMDHD88SN4Z6bnwnUqdgsTKWQ6fVaZ6FdDyPWLY7jZaLKHrsWHJE7MeN3iViHWaxZ5QzNqWwTBdBefdsApTSo6gkkBfQcMH9aZNVycdHxG4unB-VcT_znw9K1cT3rGJaRuwjR4XuKDRzwZ2jMQloGNReFrD3nBQjNR_aaVXT8BIFWvh865_JRdDZkenZvOuNurMgHSBZySm0dbzx26EnwtV",
  },
  {
    name: "The Gilded Bar",
    label: "Mixology",
    className: "g-item narrow tall",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBRdZQvenoaWk23Xu3pR46xAGdtzGBrIpxexssYIhcF5vmMKKiVByfXPnbBgBt09ISVye1tiFwGD5ScakCYuTpaCfN2S_iU0qgQC8C-Rpakv85T62WELCZYPP9Yh8YuB4aCw_qLZty1sYA9DXNeyr1bGhTpZ4x3ThyMWxeiu80-4iaLOhTjKiWhzmTlWiPA24Z5ihFs0UI0k2kpVaNfeU_rGiXv8cYirKBmIYSuprfNqYyVTaycju99EzaI3CZHI7cg_hsap8BKLujz",
  },
  {
    name: "Seasonal Monolith",
    label: "Culinary",
    className: "g-item narrow tall",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCf5a2MAIHzuyTN70GjwcB6r4jeliG7Yed3RU5W2Hy0k0eRI_B4ys_y2QYwnUKraeNaP3PkzDNuqqqzOM-w14uyZhbpDcoMA_Ehg5gF71lTSHn4WPd3NiSHUzzXygHb9pHp4m-MPoXb1w5Bp_bcSl9xDUPKByq-7Xac3KYpESdnaDr9Ro4PcuoDuuXAmYisn2Xvo4a9oOn4-UXGCRB-3s82daycQfjyB1j1yVjRsFg39TYTeCfNJhjNRH7AjBGo6yoci8V6opV2vhk7",
  },
  {
    name: "The Vault",
    label: "Exclusivity",
    className: "g-item narrow short",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAoEZG95BtwbQclDRzaSlTAcPk1W9qboJqNYigK6IWtWouSmLMBYnDkCp8o4hIgvqHVlr0GCiFB5J0X-SpLK2KUwhgNwTuyASpnrbC13p5le-aaUB_lB4LsvRq0g-lXQ5b8zWwcX7oTEOoepo1h3GqRQ1OZs_Sqen7qQL2EkKpaSNA9GBU91baR7ZSid5XScoYs2JkQsFTST0GUdweJs8Qi7setjxx8qjnND4upCXz6swXlPeqUhXCWMIcCZqeFWVcGJ4WTUkCUFqYz",
  },
  {
    name: "The Open Atelier",
    label: "Craft",
    className: "g-item narrow short",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB0Y9jbwHIVHvLU_evK8TlKh6F1szBPv-xDjSpWgmV0unZ9kWM04QswrBnY6Ebzdw_EasIlIxNfkEW2GSuv87Tb7wFWiZhVIh6F0e3whusWhpu1PfZOvhCedm97tSQtszl26teKjoLIFyR1buPze17VlPBi-qZ7OBpN-Iam__IAaokdo2elmjtwM2_q61SUre1arzTOP3nq2M7dw2vElHSL5IH--hvztr2WXFrMeAYCd5rAgPOld0Zw5bSvolk2NTyoM8ard7sa29fc",
  },
];

export default function Gallery() {
  return (
    <>
      <nav className="gallery-nav">
        <div className="gallery-nav-inner">
          <div className="gallery-brand">The Curated Canvas</div>
          <div className="gallery-links">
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
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : undefined)}>
              Gallery
            </NavLink>
          </div>
          <button className="gallery-icon-btn" aria-label="Theme">
            <span className="material-symbols-outlined">light_mode</span>
          </button>
        </div>
      </nav>

      <main className="gallery-page">
        <section className="gallery-hero">
          <span>The Visual Narrative</span>
          <h1>Defined by Silence.</h1>
          <p>
            Explore the intersection of architectural minimalism and culinary
            artistry. Every frame is a study in light, shadow, and the pursuit
            of perfection.
          </p>
        </section>

        <section className="gallery-grid-wrap">
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <article key={item.name} className={item.className}>
                <img src={item.image} alt={item.name} />
                <div className="overlay" />
                <div className="content">
                  <small>{item.label}</small>
                  <h3>{item.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-quote">
          <div className="bg" />
          <h2>&quot;A painting you can taste.&quot;</h2>
        </section>

        <section className="gallery-story">
          <div className="gallery-story-grid">
            <div className="text-col">
              <span>The Inspiration</span>
              <h2>The Architecture of Flavor</h2>
              <p>
                Founded in 2018, The Curated Canvas was born from a singular
                obsession: to strip away the artifice of traditional fine dining
                and reveal the raw, architectural beauty of seasonal
                ingredients.
              </p>

              <div className="stats">
                <div>
                  <h4>9</h4>
                  <p>Courses in the Signature Journey</p>
                </div>
                <div>
                  <h4>320</h4>
                  <p>Hand-selected Vintage Labels</p>
                </div>
              </div>

              <h3>Meet Chef Julian Vane</h3>
              <p>
                With a background in both architecture and classical French
                cuisine, Julian approaches each dish as a spatial problem,
                balancing texture, height, and negative space to create
                something truly transcendent.
              </p>
              <button type="button">Read the Full Manifesto</button>
            </div>

            <div className="image-col">
              <div className="portrait-wrap">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGNyXQgPYwVrRwNipgXjxetpNuJvzjDHlGOrAw-D2-tTacpmXCUUxjSv8x1LH6-3vVY1ZCjivVWNj0PbghYIey-a0bEt0TrCTINt8BxpD7s5CQKt4AfVa6spWefp0XWaFjPyt3VSqfnRQJm-yCgB2zP7_GRexLcql8uqretR5_fbPP5yvzGzG1iq2kPygvB0kI-zM0AKctl-A6LeU0LI9DWSFU11kmpKbeKQO7sMlLjshY1199VIKXHxquZ4EOU2Bc6Y7Ta8H27Efl"
                  alt="Chef Julian Vane"
                />
              </div>
              <div className="quote-card">
                <p>
                  &quot;Luxury is not additive. It is the removal of the
                  unnecessary.&quot;
                </p>
                <small>Julian Vane, Executive Chef</small>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-cta">
          <h2>Your seat is reserved.</h2>
          <button type="button">Book the Experience</button>
        </section>
      </main>

      <div className="gallery-fab-wrap">
        <button className="gallery-fab" type="button">
          <span className="material-symbols-outlined">calendar_month</span>
          Book Now
        </button>
      </div>

      <footer className="gallery-footer">
        <div className="gallery-footer-grid">
          <div>
            <h4>The Curated Canvas</h4>
            <p>
              A culinary sanctuary where minimalist architecture meets seasonal
              high-expression. Defined by the pursuit of essential beauty.
            </p>
          </div>

          <div className="links-grid">
            <div>
              <h5>Connect</h5>
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
            </div>
            <div>
              <h5>Explore</h5>
              <a href="#">Hours</a>
              <a href="#">Contact</a>
            </div>
          </div>

          <div>
            <h5>Newsletter</h5>
            <div className="newsletter">
              <input type="email" placeholder="Join the inner circle" />
              <button type="button" aria-label="Submit">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
        <div className="copyright">© 2024 The Curated Canvas. Defined by Silence.</div>
      </footer>
    </>
  );
}
