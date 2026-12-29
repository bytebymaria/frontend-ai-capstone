"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const favoriteDetails: Record<string, { category: string; description: string }> = {
  Espresso: {
    category: "Coffee & Espresso",
    description: "A rich, bold little classic.",
  },
  Americano: {
    category: "Coffee & Espresso",
    description: "Smooth, simple, and timeless.",
  },
  Cappuccino: {
    category: "Coffee & Espresso",
    description: "A comforting cup with a creamy finish.",
  },
  "Classic Latte": {
    category: "Coffee & Espresso",
    description: "A little everyday comfort.",
  },
  "Vanilla Cloud Latte": {
    category: "Signature Drinks",
    description: "Sweet vanilla and a dreamy coffee moment.",
  },
  "Honey Cinnamon Latte": {
    category: "Signature Drinks",
    description: "A warm hug in a cup.",
  },
  "Rose Latte": {
    category: "Signature Drinks",
    description: "A delicate floral coffee favourite.",
  },
  "Iced Caramel Latte": {
    category: "Iced Favourites",
    description: "Cool, creamy, and wonderfully sweet.",
  },
  "Cold Brew": {
    category: "Iced Favourites",
    description: "A smooth and refreshing coffee.",
  },
  "Iced Matcha": {
    category: "Iced Favourites",
    description: "A little green moment of calm.",
  },
  "English Breakfast": {
    category: "Tea & More",
    description: "A classic cup for a slower moment.",
  },
  "Chamomile Tea": {
    category: "Tea & More",
    description: "A gentle, soothing favourite.",
  },
  "Hot Chocolate": {
    category: "Tea & More",
    description: "Rich chocolatey comfort.",
  },
  "Butter Croissant": {
    category: "Something Sweet",
    description: "A flaky little morning treat.",
  },
  "Chocolate Brownie": {
    category: "Something Sweet",
    description: "A chocolate lover's favourite.",
  },
  "Classic Cheesecake": {
    category: "Something Sweet",
    description: "A creamy slice of something lovely.",
  },
  "Chocolate Chip Cookie": {
    category: "Something Sweet",
    description: "A little cookie, a lot of happiness.",
  },
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("cafe-favorites");

    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch {
        setFavorites([]);
      }
    }

    setLoaded(true);
  }, []);

  function removeFavorite(name: string) {
    const updatedFavorites = favorites.filter((item) => item !== name);

    setFavorites(updatedFavorites);
    localStorage.setItem("cafe-favorites", JSON.stringify(updatedFavorites));
  }

  return (
    <main className="min-h-screen bg-[#F8F1E7] text-[#4B3525]">
      {/* Hero */}
      <section className="px-6 pb-16 pt-24 text-center sm:pb-20 sm:pt-32">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
          A collection of little favourites
        </p>

        <h1
          className={`${cormorant.className} text-6xl font-light sm:text-7xl md:text-8xl`}
        >
          Your Favorites
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#806C59] sm:text-base">
          All the little things you've fallen in love with, gathered in one
          place.
        </p>
      </section>

      {/* Favorites Collection */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        {!loaded ? (
          <p className="py-16 text-center text-sm text-[#806C59]">
            Gathering your favourites...
          </p>
        ) : favorites.length === 0 ? (
          <div className="border-y border-[#D8C19B] px-6 py-20 text-center">
            <span className="text-4xl text-[#C6A574]">♡</span>

            <h2
              className={`${cormorant.className} mt-5 text-4xl font-light sm:text-5xl`}
            >
              Nothing saved just yet.
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#806C59]">
              Found something you love on our menu? Tap the little heart and
              it'll find its way here.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex rounded-full bg-[#4B3525] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#F8F1E7] transition hover:bg-[#806C59]"
            >
              Explore the Menu →
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10 flex items-center justify-between border-b border-[#D8C19B] pb-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#806C59]">
                Your little collection
              </p>

              <p className="text-sm text-[#A98555]">
                {favorites.length} saved{" "}
                {favorites.length === 1 ? "favourite" : "favourites"}
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((name) => {
                const details = favoriteDetails[name];

                return (
                  <article
                    key={name}
                    className="border-b border-[#D8C19B] pb-7"
                  >
                    <div className="flex min-h-40 items-center justify-center bg-[#EDE2D2] px-6 py-10">
                      <span
                        className={`${cormorant.className} text-center text-4xl font-light text-[#806C59]`}
                      >
                        {name}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4 pt-5">
                      <div>
                        <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#A98555]">
                          {details?.category ?? "Café Favourite"}
                        </p>

                        <h2
                          className={`${cormorant.className} text-3xl font-medium`}
                        >
                          {name}
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#806C59]">
                          {details?.description ?? "One of your saved favourites."}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFavorite(name)}
                        aria-label={`Remove ${name} from favorites`}
                        className="text-2xl text-[#A98555] transition hover:scale-110 hover:text-[#4B3525]"
                      >
                        ♥
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-16 text-center">
              <Link
                href="/menu"
                className="inline-flex rounded-full border border-[#A98555] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#4B3525] transition hover:bg-[#D8C19B]"
              >
                Discover More →
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Closing Section */}
      <section className="bg-[#4B3525] px-6 py-20 text-center text-[#F8F1E7]">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
          A little reminder
        </p>

        <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
          Keep the things you love.
        </h2>

        <p className="mt-5 text-sm text-[#D8C8B5]">
          Life is better with a few favourites.
        </p>
      </section>
    </main>
  );
}