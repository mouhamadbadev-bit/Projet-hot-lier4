export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const dishes: Dish[] = [
  {
    id: 1,
    name: "Homard bleu poché",
    description:
      "Homard délicat, légumes de saison et sauce maison.",
    price: 28,
    category: "Signature",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Filet de poisson rôti",
    description:
      "Poisson frais, pommes de terre fondantes et herbes.",
    price: 24,
    category: "Poisson",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Délices de la mer",
    description:
      "Une sélection de fruits de mer et ses accompagnements.",
    price: 32,
    category: "Fruits de mer",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=85",
  },
];