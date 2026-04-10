// navbar component
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setisMenuOpen] = useState(false);

  const { user, logout } = useAuthStore();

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

        {user ? (
          <div className="nav-profile">
            <img src={user.avatar} alt="PP" className="profile-pic" />
            <span className="profile-name">{user.nickname}</span>
            <button
              className="btn-logout"
              onClick={() => {
                logout();
                tutupMenu();
              }}
            >
              Keluar
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn-login">
            Login / Daftar
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
