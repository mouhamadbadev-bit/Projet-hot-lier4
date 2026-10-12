import { dishes } from "../data/menu";
import { ArrowUpRight } from "lucide-react";

export default function DailyMenu() {
  return (
    <section id="menu" className="bg-[#f5f0df] px-5 py-14 text-[#172f35] md:px-8 lg:px-10">
      <div className="mb-9 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#a78a4b]">
          Notre sélection
        </p>

        <h2 className="font-serif text-3xl md:text-4xl">
          Menu du jour
        </h2>

        <div className="mx-auto mt-4 h-0.5 w-14 bg-[#c8a65d]" />

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#617075]">
          Des ingrédients soigneusement sélectionnés et
          travaillés avec passion par notre chef.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {dishes.map((dish) => (
          <article key={dish.id} className="group min-w-0">
            <div className="relative overflow-hidden">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <span className="absolute left-3 top-3 bg-[#092c39]/90 px-3 py-2 text-[10px] uppercase tracking-wider text-[#c8a65d]">
                {dish.category}
              </span>
            </div>

            <div className="pt-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg font-semibold">
                  {dish.name}
                </h3>

                <span className="shrink-0 text-sm font-semibold text-[#9b7c3f]">
                  {dish.price} €
                </span>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#617075]">
                {dish.description}
              </p>

              <a
                href="#reservations"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#294b51] hover:text-[#a78a4b]"
              >
                Réserver ce plat
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="#reservations"
          className="inline-block border border-[#092c39] px-7 py-3 text-xs uppercase tracking-wider transition hover:bg-[#092c39] hover:text-white"
        >
          Découvrir notre carte
        </a>
      </div>
    </section>
  );
}