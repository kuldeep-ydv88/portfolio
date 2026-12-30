"use client";
import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
const links = {
  top: "Home",
  about: "Experience",
  work: "Projects",
  services: "Skills",
};
export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      localStorage.theme !== "light",
    );
  }, []);
  function toggle() {
    localStorage.theme = document.documentElement.classList.toggle("dark")
      ? "dark"
      : "light";
  }
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          KY<span>.</span>
        </a>
        <div id="links" className={open ? "links expanded" : "links"}>
          {Object.entries(links).map(([id, title]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
        </div>
        <div className="actions">
          <button aria-label="Toggle color theme" onClick={toggle}>
            <Moon className="moon" />
            <Sun className="sun" />
          </button>
          <a className="pill" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-label="Toggle navigation"
            aria-controls="links"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="progress" />
    </nav>
  );
}
