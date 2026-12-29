"use client";
import { useEffect, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const menuSections = [
  {
    id: "coffee-and-espresso",
    title: "Coffee & Espresso",
    subtitle: "The classics, made with love.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=85",
    alt: "Freshly brewed coffee in a warm café setting",
    items: [
      { name: "Espresso", description: "A rich, bold shot of freshly brewed coffee.", price: "$3.50" },
      { name: "Americano", description: "Espresso softened with hot water.", price: "$4.00" },
      { name: "Cappuccino", description: "Espresso, steamed milk and a soft layer of foam.", price: "$4.50" },
      { name: "Classic Latte", description: "Smooth espresso with silky steamed milk.", price: "$5.00" },
    ],
  },
  {
    id: "signature-drinks",
    title: "Signature Drinks",
    subtitle: "A little café magic in every cup.",
    image:
      "https://1022sipclub.com/assets/unlimited-drinks-m8P9m9uw.jpg",
    alt: "Beautifully prepared signature café drinks",
    items: [
      { name: "Vanilla Cloud Latte", description: "A creamy latte with delicate vanilla sweetness.", price: "$5.50" },
      { name: "Honey Cinnamon Latte", description: "Espresso with honey and a hint of cinnamon.", price: "$5.50" },
      { name: "Rose Latte", description: "A floral latte with a gentle rose finish.", price: "$5.75" },
    ],
  },
  {
    id: "iced-favourites",
    title: "Iced Favourites",
    subtitle: "For slow afternoons and sunny days.",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=1600&q=85",
    alt: "Iced coffee served in a glass",
    items: [
      { name: "Iced Caramel Latte", description: "Chilled espresso, milk and caramel.", price: "$5.50" },
      { name: "Cold Brew", description: "Slow-steeped coffee served over ice.", price: "$4.75" },
      { name: "Iced Matcha", description: "Earthy matcha blended with chilled milk.", price: "$5.50" },
    ],
  },
  {
    id: "tea-and-more",
    title: "Tea & More",
    subtitle: "Something warm for the soul.",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1600&q=85",
    alt: "A warm cup of tea in a peaceful setting",
    items: [
      { name: "English Breakfast", description: "A comforting cup of classic black tea.", price: "$3.75" },
      { name: "Chamomile Tea", description: "A delicate herbal infusion.", price: "$3.75" },
      { name: "Hot Chocolate", description: "Rich chocolate blended with steamed milk.", price: "$4.50" },
    ],
  },
  {
    id: "something-sweet",
    title: "Something Sweet",
    subtitle: "Because every moment deserves dessert.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&q=85",
    alt: "Freshly baked pastries",
    items: [
      { name: "Butter Croissant", description: "A golden, flaky French pastry.", price: "$3.50" },
      { name: "Chocolate Brownie", description: "A soft, fudgy chocolate treat.", price: "$4.00" },
      { name: "Classic Cheesecake", description: "Creamy cheesecake with a buttery biscuit base.", price: "$5.00" },
      { name: "Chocolate Chip Cookie", description: "A freshly baked cookie with chocolate chunks.", price: "$3.00" },
    ],
  },
];

export default function MenuPage() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("cafe-favorites");

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  function toggleFavorite(name: string) {
    const updatedFavorites = favorites.includes(name)
      ? favorites.filter((item) => item !== name)
      : [...favorites, name];

    setFavorites(updatedFavorites);
    localStorage.setItem("cafe-favorites", JSON.stringify(updatedFavorites));
  }
  return (
    <main className="min-h-screen bg-[#F8F1E7] px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <header className={`mb-16 text-center ${cormorant.className}`}>
          <p className="text-sm uppercase tracking-[0.35em] text-[#A98555]">
            Made for your moments
          </p>

          <h1 className="mt-4 text-6xl font-light text-[#4B3525] sm:text-7xl">
            Our Menu
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#806C59]">
            A little something for every version of you.
            From your first morning coffee to your sweetest afternoon treat.
          </p>
        </header>

        <nav className="mb-20 flex flex-wrap justify-center gap-3">
          {menuSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-[#C6A574]/50 px-5 py-2 text-sm text-[#4B3525] transition hover:bg-[#D8C19B]"
            >
              {section.title}
            </a>
          ))}
        </nav>

        <div className="space-y-24">
          {menuSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28"
            >
              <div className="mb-7 overflow-hidden rounded-3xl shadow-sm">
                <img
                  src={section.image}
                  alt={section.alt}
                  className="h-80 w-full object-cover object-center sm:h-[420px]"
                />
              </div>

              <div className={`mb-7 border-b border-[#C6A574]/40 pb-4 ${cormorant.className}`}>
                <h2 className="text-4xl font-normal text-[#4B3525] sm:text-5xl">
                  {section.title}
                </h2>

                <p className="mt-2 text-base text-[#806C59]">
                  {section.subtitle}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {section.items.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-2xl border border-[#C6A574]/20 bg-white/50 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className={`text-2xl text-[#4B3525] ${cormorant.className}`}>
                        {item.name}
                      </h3>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-sm font-medium text-[#A98555]">
                          {item.price}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.name)}
                          aria-label={
                            favorites.includes(item.name)
                              ? `Remove ${item.name} from favorites`
                              : `Add ${item.name} to favorites`
                          }
                          className={`text-2xl transition duration-200 hover:scale-125 ${favorites.includes(item.name)
                              ? "text-[#9B4B45]"
                              : "text-[#C6A574]"
                            }`}
                        >
                          {favorites.includes(item.name) ? "♥" : "♡"}
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-[#806C59]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className={`mt-20 text-center text-2xl italic text-[#806C59] ${cormorant.className}`}>
          Made with love, served with a little magic.
        </p>
      </section>
    </main>
  );
}
