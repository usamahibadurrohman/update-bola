// navbar component
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setisMenuOpen] = useState(false);

  const tutupMenu = () => setisMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-brand">⚽ Update Bola</div>
      <button
        className="hamburger-btn"
        onClick={() => setisMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? "X" : "☰"}
      </button>
      <div className={`nav-links ${isMenuOpen ? "open" : ""} `}>
        <Link
          to="/"
          className={location.pathname === "/" ? "nav-active" : ""}
          onClick={tutupMenu}
        >
          Klasemen
        </Link>
        <Link
          to="/pertandingan"
          className={location.pathname === "/pertandingan" ? "nav-active" : ""}
          onClick={tutupMenu}
        >
          Pertandingan
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
