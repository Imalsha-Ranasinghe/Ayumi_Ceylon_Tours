
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-container">
        <a href="#home" className="brand">
          <Image
            src="/images/ayumi-logo.png.jpeg"
            alt="Ayumi Ceylon Tours"
            width={200}
            height={65}
            priority
            className="brand-logo"
          />
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#booking"
            className="nav-book-mobile"
            onClick={() => setMenuOpen(false)}
          >
            Plan Your Trip <ArrowUpRight size={16} />
          </a>
        </nav>

        <a href="#booking" className="nav-cta">
          Plan Your Trip <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
