import { useState, useEffect } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";


const sections = ["Projects", "Experience", "Skills", "About", "Contact"];

export default function Navbar() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch { /* Keep the toggle usable without persistent storage. */ }
  }

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("main section[id]"));
    if (document.body.dataset.page !== "portfolio") return;
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const id = nodes.filter(n => n.getBoundingClientRect().top <= 96).pop()?.id;
      setActive(atEnd ? "contact" : id === "teaching" ? "about" : id);
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <a className="monogram" href="/" onClick={() => setOpen(false)}>ANJ<span>.</span></a>
      <button className="menu" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <FiX/> : <FiMenu/>}
      </button>
      <div className={open ? "expanded" : ""}>
        {sections.map(label => (
          <a key={label} href={"/#" + label.toLowerCase()} onClick={() => setOpen(false)}
            aria-current={active === label.toLowerCase() ? "location" : undefined}>{label}</a>
        ))}
        <a href="/resume/" onClick={() => setOpen(false)}>Résumé</a>
      </div>
      <button
        type="button"
        className="theme"
        aria-label="Dark mode"
        aria-pressed={dark}
        title={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
      >
        {dark ? <FiSun aria-hidden="true"/> : <FiMoon aria-hidden="true"/>}
      </button>
    </nav>
  );
}
