"use client";

import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__container">

        {/* Brand Logo */}
        <a href="#" className="navbar__brand">
          <span className="navbar__logo">MAMON.</span>
          <span className="navbar__designation">
            SOFTWARE ENGINEER
          </span>
        </a>

        {/* Navigation Menu */}
        <nav
          id="main-navigation"
          className={`navbar__nav ${
            menuOpen ? "navbar__nav--open" : ""
          }`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          {/* Contact Button */}
          <a
            href="#contact"
            className="navbar__contact"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s talk
            <span aria-hidden="true">↗</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}