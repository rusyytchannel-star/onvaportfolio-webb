import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-wrapper">
        <h2 className="nav-logo">Russel Ken Ruedas</h2>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* MENU */}
        <ul className={`nav-menu ${open ? "open" : ""}`}>
          {["home", "about", "skills", "services", "contact", "projects", "socials"].map(
            (item) => (
              <li key={item}>
                <a href={`#${item}`} onClick={() => setOpen(false)}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
