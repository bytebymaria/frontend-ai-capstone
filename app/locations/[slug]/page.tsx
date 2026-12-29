
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const locations = {
  "the-garden-cafe": {
    name: "The Garden Café",
    city: "Karachi, Pakistan",
    address: "Seaview Boulevard, Clifton",
    hours: "Monday – Sunday · 8 AM – 10 PM",
    tagline: "Where the city slows down and flowers bloom.",
    description:
      "A little escape from the busy streets of Karachi. The Garden Café is filled with fresh flowers, warm sunlight, leafy corners, and the comforting smell of freshly brewed coffee.",
    story:
      "Imagine a quiet afternoon surrounded by flowers, a favourite book resting beside your coffee, and sunlight finding its way through the windows. The Garden Café was imagined for exactly these little moments.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1800&q=85",
    detailImage:
      "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=1400&q=85",
    drinkImage:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&q=85",
    drinks: [
      { name: "Rose Vanilla Latte", description: "Espresso, vanilla, and a delicate floral touch." },
      { name: "Garden Iced Matcha", description: "Creamy matcha served over ice." },
      { name: "Honey Cinnamon Cappuccino", description: "A comforting classic with a little sweetness." },
    ],
    closing: "A little sunshine in every cup.",
  },

  "the-bookshop-cafe": {
    name: "The Bookshop Café",
    city: "London, United Kingdom",
    address: "Notting Hill",
    hours: "Monday – Sunday · 9 AM – 9 PM",
    tagline: "For stories that never end.",
    description:
      "A cosy little hideaway for book lovers, writers, and daydreamers. Shelves filled with stories, warm wooden interiors, soft lighting, and coffee that makes you want to stay a little longer.",
    story:
      "Some places make you forget to check the time. The Bookshop Café was imagined as one of them: a quiet corner where every book has a story and every visitor can write their own.",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1800&q=85",
    detailImage:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1400&q=85",
    drinkImage:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=85",
    drinks: [
      { name: "Classic Flat White", description: "Smooth espresso with velvety steamed milk." },
      { name: "Hazelnut Mocha", description: "Rich chocolate, espresso, and toasted hazelnut." },
      { name: "London Fog", description: "Earl Grey tea with vanilla and steamed milk." },
    ],
    closing: "One more chapter, one more cup.",
  },

  "the-morning-room": {
    name: "The Morning Room",
    city: "Paris, France",
    address: "Le Marais",
    hours: "Monday – Sunday · 8 AM – 9 PM",
    tagline: "For mornings that feel like a film.",
    description:
      "A charming Parisian-inspired space for buttery croissants, pretty cups of coffee, delicate pastries, and slow mornings that deserve to last forever.",
    story:
      "The Morning Room celebrates the beauty of ordinary mornings. Fresh pastries, soft music, flowers on the table, and the simple pleasure of having nowhere else to be.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1800&q=85",
    detailImage:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1400&q=85",
    drinkImage:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=85",
    drinks: [
      { name: "Vanilla Café Crème", description: "A smooth coffee with a gentle vanilla finish." },
      { name: "Parisian Hot Chocolate", description: "Rich, velvety chocolate for slow mornings." },
      { name: "Caramel Macchiato", description: "Espresso, steamed milk, and caramel." },
    ],
    closing: "Bonjour, beautiful morning.",
  },
};

export function generateStaticParams() {
  return Object.keys(locations).map((slug) => ({
    slug,
  }));
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const location = locations[slug as keyof typeof locations];

  if (!location) {
    notFound();
  }

  return (
    <main className="bg-[#F8F1E7] text-[#4B3525]">
      {/* Hero */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center bg-cover bg-center px-6 py-24 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(35,23,16,0.45), rgba(35,23,16,0.55)), url('${location.image}')`,
        }}
      >
        <div className="max-w-3xl text-[#F8F1E7]">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
            Main Character Café · {location.city}
          </p>

          <h1
            className={`${cormorant.className} text-6xl font-light sm:text-7xl md:text-8xl`}
          >
            {location.name}
          </h1>

          <p className="mt-6 text-lg italic leading-relaxed text-[#F8F1E7] sm:text-xl">
            {location.tagline}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A98555]">
            A place to call your own
          </p>

          <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
            Welcome to {location.name}
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#806C59]">
            {location.description}
          </p>

          <div className="mt-8 space-y-3 border-t border-[#D8C19B] pt-6 text-sm text-[#806C59]">
            <p>
              <span className="font-medium text-[#4B3525]">Address:</span>{" "}
              {location.address}
            </p>
            <p>
              <span className="font-medium text-[#4B3525]">Hours:</span>{" "}
              {location.hours}
            </p>
          </div>
        </div>

        <div className="overflow-hidden">
          <img
            src={location.detailImage}
            alt={`${location.name} atmosphere`}
            className="h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-[#EDE2D3] px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
            The little story behind it
          </p>

          <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
            More than just coffee.
          </h2>

          <p className="mt-8 text-sm leading-9 text-[#806C59]">
            {location.story}
          </p>
        </div>
      </section>

      {/* Signature Drinks */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
            Made with a little love
          </p>

          <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
            A few favourites.
          </h2>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src={location.drinkImage}
              alt="Coffee served at the café"
              className="h-[400px] w-full object-cover"
            />
          </div>

          <div className="space-y-8">
            {location.drinks.map((drink, index) => (
              <div
                key={drink.name}
                className="border-b border-[#D8C19B] pb-6"
              >
                <p className="mb-2 text-xs tracking-[0.25em] text-[#A98555]">
                  SIGNATURE DRINK · 0{index + 1}
                </p>

                <h3 className={`${cormorant.className} text-3xl font-light`}>
                  {drink.name}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#806C59]">
                  {drink.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#4B3525] px-6 py-24 text-center text-[#F8F1E7]">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
          Until next time
        </p>

        <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
          {location.closing}
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#D8C8B5]">
          There's always a little room for you here.
        </p>

        <Link
          href="/locations"
          className="mt-10 inline-flex rounded-full bg-[#D8C19B] px-8 py-4 text-sm text-[#4B3525] transition duration-300 hover:bg-[#F8F1E7]"
        >
          ← Explore All Locations
        </Link>
      </section>
    </main>
  );
}
