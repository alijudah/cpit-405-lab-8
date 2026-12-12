import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Redirect from "./pages/Redirect.jsx";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About us</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/r/:code" element={<Redirect />} />
          <Route path="*" element={<section className="card"><p>Page not found.</p></section>} />
        </Routes>
      </main>
    </>
  );
}
