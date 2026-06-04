import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { href: "#expertises", label: "Expertises", n: "01" },
  { href: "#approche", label: "Approche", n: "02" },
  { href: "#solutions", label: "Solutions", n: "03" },
  { href: "#faq", label: "FAQ", n: "05" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl bg-background/60 border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="relative inline-block h-6 w-6">
            <span className="absolute inset-0 rounded-md bg-primary shadow-sm group-hover:scale-105 transition-transform duration-300" />
            <span className="absolute inset-[3px] rounded bg-background" />
          </span>
          <span className="font-display font-bold text-[16px] tracking-tight">
            agilecrafters<span className="text-primary">.</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:text-foreground hover:bg-surface-elevated transition-smooth focus:text-foreground focus:bg-surface-elevated focus:outline-none"
              >
                <span className="text-primary-glow/70 group-hover:text-primary-glow group-focus:text-primary-glow">{l.n}</span>
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Travailler ensemble
        </a>
      </nav>
    </header>
  );
}
