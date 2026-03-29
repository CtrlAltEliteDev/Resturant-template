import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Gallery from "./Gallery";
import Home from "./Home";
import Menu from "./Menu";
import Reservation from "./Reservation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservations" element={<Reservation />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
