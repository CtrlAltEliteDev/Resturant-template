import { NavLink } from "react-router-dom";
import "./Menu.css";

const appetizers = [
  {
    name: "Wild Forest Carpaccio",
    price: "28",
    description:
      "Thinly sliced wagyu, truffle essence, pickled chanterelles, and aged parmesan crisps.",
  },
  {
    name: "Ocean Pearl Tartare",
    price: "32",
    description:
      "Bluefin tuna, oscietra caviar, yuzu vinaigrette, and toasted brioche shards.",
  },
  {
    name: "Burrata Silken",
    price: "24",
    description:
      "Hand-stretched burrata, heirloom tomato textures, basil oil, and balsamic caviar.",
  },
  {
    name: "Smoked Quail Nest",
    price: "26",
    description:
      "Applewood smoked quail eggs, crispy kataifi, and forest mushroom puree.",
  },
];

const mains = [
  {
    name: "Dry-Aged Duck Breast",
    price: "54",
    description:
      "14-day aged duck, cherry gastrique, parsnip velvet, and toasted hazelnut soil.",
  },
  {
    name: "Glacier Cod Fillet",
    price: "48",
    description:
      "Poached in saffron butter, sea asparagus, lemon emulsion, and black garlic dots.",
  },
  {
    name: "The Canvas Wagyu",
    price: "95",
    description:
      "A5 Wagyu striploin, bone marrow jus, smoked potato silk, and charred leeks.",
  },
  {
    name: "Truffle Risotto",
    price: "42",
    description:
      "Acquerello rice, freshly shaved Perigord truffles, and 36-month aged Reggiano.",
  },
];

const sides = [
  { name: "Whipped Butter Potatoes", price: "12" },
  { name: "Honey Glazed Roots", price: "14" },
  { name: "Wild Garlic Greens", price: "12" },
  { name: "Triple Cooked Fries", price: "10" },
  { name: "Grilled Asparagus", price: "14" },
  { name: "House Sourdough", price: "8" },
];

const desserts = [
  {
    name: "The Chocolate Orb",
    price: "18",
    description: "70% dark chocolate sphere, raspberry coulis, and gold leaf dust.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAqp5qlfrYLe_KtQ1JjykIu-_K5YypwkiwWPYuWCpVk9TT0EwF-RX32g8qb3YlCRxfHOQEPotDxotWmD_aCy5LRvit0uMWeHUIqHZTVYHjnYDN3ADRbee7ZnXG_P6O0LTaVyE4Z2d62BU0AUzVYvdHmtBg_HYcB2gynlCMrV1s1q-6wFgfzRXQKGOkU3P_K0HyzkTIP2h-XxsQ9G84QNUkDUBhXNm0MItTJK2Sbp3O8eRVLb0My4Y6qiGr2MT3NDcCT7SixCrbJ7DFL",
    alt: "Chocolate dessert",
  },
  {
    name: "Lemon Cloud Pavlova",
    price: "16",
    description: "Crisp meringue, lemon curd center, and seasonal berries.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDi35JVJc98JOzbOtyisvjv3UZoqxDc4vcmseZUus0SKW6FEHGuQmfMHTIiJuTAbXMxPBcvDTmCbeZyQrm6fowlJB7P7E2SVCrGPae1w28SDuTGjmpvLvO6KT_N_nzQlf-1jcagOmje38LUn3nqgUenQbwJJLX4C_zpJLiohZZPW-U5G6dezsPqrnoRhtjhQuT4vbNSo0UPPSrdp76XUjCLWCQVW3MO2cDFQi4abKZA0O_LJgDA1rWucT67jk6P8TDjnZQUOt-vY6UU",
    alt: "Lemon pavlova",
  },
];

const cocktails = [
  {
    name: "Obsidian Martini",
    price: "22",
    description:
      "Activated charcoal, premium vodka, dry vermouth, and a twist of silver.",
  },
  {
    name: "The Alchemist's Old Fashioned",
    price: "24",
    description:
      "Smoked bourbon, maple reduction, black walnut bitters, and cedar smoke.",
  },
  {
    name: "Velvet Dusk Margarita",
    price: "20",
    description:
      "Hibiscus-infused tequila, lime, agave, and a pink Himalayan salt rim.",
  },
];

export default function Menu() {
  return (
    <>
      <nav className="top-nav">
        <div className="top-nav-inner">
          <div className="brand">The Curated Canvas</div>
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : undefined}>Home</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? "active" : undefined}>Menu</NavLink>
            <NavLink to="/reservations" className={({ isActive }) => isActive ? "active" : undefined}>Reservations</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => isActive ? "active" : undefined}>Gallery</NavLink>
          </div>
          <button className="icon-btn" aria-label="Theme">
            <span className="material-symbols-outlined">light_mode</span>
          </button>
        </div>
      </nav>

      <main className="menu-page">
        <header className="hero">
          <h1>The Culinary Anthology</h1>
          <p>
            A symphony of seasonal flavors, meticulously sourced and artfully
            presented. Explore our curated selection of modern culinary
            masterpieces.
          </p>
        </header>

        <section className="section appetizers" id="appetizers">
          <div className="section-left">
            <h2>Appetizers</h2>
            <div className="section-line" />
            <p className="section-subtitle">THE PRELUDE</p>
            <div className="feature-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvsFCoZWeJprO-T1-5OfKBSdM9TkrqUgffiF35rx_w0MUAqy4ObesCgiHbHxkxBUaQY82hE24TXKpeumuycUiDWTg6xfwsjlx4DjsYD---9ZNxdL9YRFp-Bct9_E1S_8hESv25N-adZRm-l0_yquwno8fElMbly4wCQGPmtcGTCX5BBhAAMWBt3KxRsDC1fZt0zsmtOiPWk21TR7Y0cxlwWriIVjameLHDfnI0Az-smDqCViVoqvjB64BZVHS564M6SZ1XzZ_kaCFW"
                alt="Appetizer plate"
              />
            </div>
          </div>
          <div className="menu-grid">
            {appetizers.map((item) => (
              <article key={item.name} className="menu-item">
                <div className="menu-item-head">
                  <h3>{item.name}</h3>
                  <span>{item.price}</span>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section mains" id="mains">
          <div className="mains-head">
            <div>
              <h2>Mains</h2>
              <p className="section-subtitle">THE MASTERPIECES</p>
            </div>
            <em>Seasonal Selection</em>
          </div>
          <div className="mains-grid">
            <div className="mains-cards">
              {mains.map((item) => (
                <article key={item.name} className="main-card">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span>{item.price}</span>
                </article>
              ))}
            </div>
            <div className="mains-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNuU-4Eah2tmYOC7VMC6cx-4tWYG2OOKHVEXPQi3KVzeI01LnpB7zbxsWDsXyWFo3f_R9eraKy3rBN7-QHoH22d8ALdURnuPrixYyh_siotwQi_8_f1zRo56op6ZBitQsO6lPsDryoBMP0UdCrai9oLLsKOI4_oMJtBQZ1b9YKfsNOEjCVdfmexlZDB_1P018HnAaX2u072mYtbgBB8Lb87sJj4PfS86xz59sOFmj0uwczFbAPbQC4MbVnEJazYIl-p64I1CLc6eMi"
                alt="Main dish"
              />
            </div>
          </div>
        </section>

        <section className="section sides" id="sides">
          <div className="sides-head">
            <h2>Sides</h2>
            <p className="section-subtitle">ACCOMPANIMENTS</p>
          </div>
          <div className="sides-grid">
            {sides.map((item) => (
              <article key={item.name} className="side-card">
                <h4>{item.name}</h4>
                <span>{item.price}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section">
          <div>
            <h2>Desserts</h2>
            <div className="dessert-list">
              {desserts.map((item) => (
                <article key={item.name} className="dessert-item">
                  <img src={item.image} alt={item.alt} />
                  <div>
                    <div className="menu-item-head">
                      <h3>{item.name}</h3>
                      <span>{item.price}</span>
                    </div>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="cocktails-block">
            <h2>Cocktails</h2>
            <div className="cocktail-list">
              {cocktails.map((item) => (
                <article key={item.name} className="cocktail-item">
                  <div className="menu-item-head">
                    <h3>{item.name}</h3>
                    <span>{item.price}</span>
                  </div>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <button className="book-btn" type="button">
        <span className="material-symbols-outlined">calendar_month</span>
        <span>Book Now</span>
      </button>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="brand">The Curated Canvas.</div>
            <p>
              Defined by silence. Experience the art of gastronomy in its most
              refined form.
            </p>
            <small>© 2024 The Curated Canvas.</small>
          </div>
          <div>
            <h5>Discover</h5>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
          </div>
          <div>
            <h5>Connect</h5>
            <a href="#">Hours</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
