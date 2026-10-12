import { Award, Leaf, Utensils } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Produits de saison",
    description:
      "Des ingrédients frais choisis avec exigence auprès de producteurs de confiance.",
  },
  {
    icon: Utensils,
    title: "Cuisine authentique",
    description:
      "Une cuisine créative qui respecte les saveurs et sublime chaque ingrédient.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Un service attentionné et une expérience gastronomique pensée dans les moindres détails.",
  },
];

export default function Philosophy() {
  return (
    <section
      id="histoire"
      className="bg-[#103642] px-6 py-14 text-[#f5f0df] md:px-8 lg:px-10"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-[#c8a65d]">
        Notre engagement
      </p>

      <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
        Notre philosophie
      </h2>

      <div className="mt-5 h-0.5 w-14 bg-[#c8a65d]" />

      <p className="mt-6 text-sm leading-7 text-white/75">
        Chez Le Goût, nous croyons que la gastronomie est un
        art qui réunit les personnes, les traditions et les
        émotions. Chaque assiette raconte une histoire et
        célèbre la richesse des produits.
      </p>

      <div className="mt-9 space-y-7">
        {values.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-4">
            <div className="shrink-0 border border-[#c8a65d]/50 p-3 text-[#c8a65d]">
              <Icon size={21} strokeWidth={1.5} />
            </div>

            <div>
              <h3 className="font-serif text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <a
        href="#contact"
        className="mt-9 inline-flex items-center gap-3 border-b border-[#c8a65d] pb-2 text-xs uppercase tracking-wider text-[#c8a65d] hover:text-white"
      >
        En savoir plus
        <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}