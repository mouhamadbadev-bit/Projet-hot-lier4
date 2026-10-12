import { ArrowUp } from "lucide-react";


export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#061f29] px-6 py-10 text-white/65 md:px-10"
    >
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <a
            href="#accueil"
            className="font-serif text-3xl text-[#c8a65d]"
          >
            LE GOÛT.
          </a>

          <p className="mt-4 max-w-xs text-sm leading-6">
            Une cuisine de caractère, une expérience raffinée
            et des instants précieux à partager.
          </p>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#c8a65d]">
            Navigation
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <a href="#accueil" className="hover:text-white">Accueil</a>
            <a href="#menu" className="hover:text-white">Menu</a>
            <a href="#histoire" className="hover:text-white">Notre histoire</a>
            <a href="#reservations" className="hover:text-white">Réservations</a>
          </div>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#c8a65d]">
            Suivez-nous
          </h2>

          <div className="mt-4 flex gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="border border-white/15 p-3 transition hover:border-[#c8a65d] hover:text-[#c8a65d]"
            >
             
            </a>
            facebook
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="border border-white/15 p-3 transition hover:border-[#c8a65d] hover:text-[#c8a65d]"
            >
              instagramm
            </a>
          </div>

          <a
            href="mailto:contact@legout.example"
            className="mt-4 inline-block text-sm hover:text-[#c8a65d]"
          >
            contact@legout.example
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-360 flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs">
        <p>© {new Date().getFullYear()} Le Goût. Tous droits réservés.</p>

        <a
          href="#accueil"
          className="inline-flex items-center gap-2 transition hover:text-[#c8a65d]"
        >
          Retour en haut
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}