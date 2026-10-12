import { ArrowDownRight, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-140 items-center overflow-hidden bg-[#092c39] md:min-h-155"
    >
      <img
        src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1800&q=90"
        alt="Plat gastronomique présenté dans un restaurant"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-r from-[#061b22]/95 via-[#061b22]/65 to-[#061b22]/15" />
      <div className="absolute inset-0 bg-linear-to-t from-[#061b22]/65 to-transparent" />

      <div className="relative z-10 max-w-3xl px-6 py-20 md:px-12 lg:px-16">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#c8a65d]">
          L'art de la gastronomie
        </p>

        <h1 className="max-w-2xl font-serif text-4xl leading-tight text-[#f5f0df] sm:text-5xl md:text-6xl lg:text-7xl">
          L'expérience culinaire
          <span className="block text-[#c8a65d]">
            d'exception
          </span>
        </h1>

        <p className="mt-5 font-serif text-2xl italic text-white/90 md:text-3xl">
          Excellence et élégance
        </p>

        <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 md:text-base">
          Découvrez une cuisine raffinée où les produits de
          saison, la créativité et le savoir-faire se
          rencontrent pour éveiller vos sens.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#reservations"
            className="inline-flex items-center gap-3 bg-[#c8a65d] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#092c39] transition hover:bg-[#e1c47d]"
          >
            Réserver maintenant
            <ArrowRight size={16} />
          </a>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 border border-white/50 px-6 py-4 text-xs uppercase tracking-wider text-white transition hover:border-[#c8a65d] hover:text-[#c8a65d]"
          >
            Découvrir le menu
            <ArrowDownRight size={16} />
          </a>
        </div>
      </div>

      <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-xs uppercase tracking-widest text-white/70 md:flex">
        <span className="h-px w-12 bg-[#c8a65d]" />
        Une expérience unique
      </div>
    </section>
  );
}