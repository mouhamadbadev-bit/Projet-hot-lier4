import { Award, MapPin, Phone } from "lucide-react";
import ReservationForm from "./ReservationForm";

const sidebarLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Menu", href: "#menu" },
  { label: "Notre histoire", href: "#histoire" },
  { label: "Actualités", href: "#actualites" },
  { label: "Réservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

export default function Sidebare() {
  return (
    <aside className="bg-[#092c39] px-6 py-8 text-[#f5f0df] xl:px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#c8a65d]">
          Explorer
        </p>

        <nav className="mt-4 space-y-1 border-l border-[#c8a65d]/40 pl-4">
          {sidebarLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-xs uppercase tracking-wider text-white/75 transition hover:text-[#c8a65d]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-10 border-t border-white/10 pt-7">
        <h2 className="font-serif text-xl">Nos distinctions</h2>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((award) => (
            <div
              key={award}
              className="flex flex-col items-center gap-2 border border-[#c8a65d]/30 p-3 text-center text-[#c8a65d]"
            >
              <Award size={26} strokeWidth={1.3} />
              <span className="text-[9px] uppercase tracking-wider">
                Distinction
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs leading-5 text-white/50">
          La passion du goût, le souci du détail et
          l'excellence au quotidien.
        </p>
      </div>

      <ReservationForm />

      <div className="mt-9 border-t border-white/10 pt-7">
        <h2 className="font-serif text-xl">Nous trouver</h2>

        <div className="mt-5 space-y-4 text-sm text-white/70">
          <p className="flex items-start gap-3 leading-6">
            <MapPin className="mt-1 shrink-0 text-[#c8a65d]" size={17} />
            <span>
              12, rue des Saveurs
              <br />
              Adresse à personnaliser
            </span>
          </p>

          <a
            href="tel:+33123456789"
            className="flex items-center gap-3 transition hover:text-[#c8a65d]"
          >
            <Phone size={17} className="text-[#c8a65d]" />
            +33 1 23 45 67 89
          </a>
        </div>

        <a
          href="https://maps.google.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-5 block border border-white/15 p-4 text-center text-xs uppercase tracking-wider text-[#c8a65d] transition hover:border-[#c8a65d]"
        >
          Voir sur Google Maps ↗
        </a>
      </div>
    </aside>
  );
}