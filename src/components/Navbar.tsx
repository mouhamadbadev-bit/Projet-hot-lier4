import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Accueil", href: "#accueil" },
  { label: "Menu", href: "#menu" },
  { label: "Notre histoire", href: "#histoire" },
  { label: "Réservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#092c39]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20.5 max-w-360 items-center justify-between gap-5 px-5 md:px-10">
        <a
          href="#accueil"
          className="shrink-0 font-serif text-3xl tracking-tight text-[#c8a65d] md:text-4xl"
        >
          LE GOÛT<span className="text-[#f5f0df]">.</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-wider text-white/80 transition hover:text-[#c8a65d]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#reservations"
          className="hidden border border-[#c8a65d] px-5 py-3 text-xs uppercase tracking-wider text-[#c8a65d] transition hover:bg-[#c8a65d] hover:text-[#092c39] lg:block"
        >
          Réserver une table
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          className="rounded border border-white/20 p-2 text-[#c8a65d] lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 px-5 py-4 lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/10 py-4 text-sm uppercase tracking-wider text-white/80 hover:text-[#c8a65d]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}