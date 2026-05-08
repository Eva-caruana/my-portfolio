import { useState, useEffect } from "react";
import "./Navbar.css";

const navLinks = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projects", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  // true when the user has scrolled past 50px it activates the dark background
  const [scrolled, setScrolled] = useState(false);
  // Controls the mobile burger menu open/close state
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Add a scroll listener to detect when to apply the scrolled style
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    // Cleanup: remove the listener when the component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // Empty array = runs once on mount

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <nav className="navbar-inner">
        <a href="#hero" className="navbar-logo">
          EC<span className="navbar-dot">.</span>
        </a>

        {/* Burger button — animates into an X when open (CSS handles the animation) */}
        <button
          className={`navbar-menu-btn ${menuOpen ? "is-open" : ""}`}
          //onClick invert the state if true false if false true =toggle open & close
          onClick={() => setMenuOpen(!menuOpen)}
          // accessibility lectures change in function of the menu
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          {/* burger menu */}
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar-link"
                // Close the mobile menu when a link is clicked
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/eva-caruana-cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="navbar-cv-btn"
            >
              CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
