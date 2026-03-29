import { useState } from "react";
import Gallery from "./Gallery";
import Home from "./Home";
import Menu from "./Menu";
import Reservation from "./Reservation";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  if (activePage === "menu") {
    return <Menu onNavigate={setActivePage} />;
  }

  if (activePage === "reservations") {
    return <Reservation onNavigate={setActivePage} />;
  }

  if (activePage === "gallery") {
    return <Gallery onNavigate={setActivePage} />;
  }

  return <Home onNavigate={setActivePage} />;
}
