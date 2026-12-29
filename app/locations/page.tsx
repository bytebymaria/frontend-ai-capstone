
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const locations = [
  {
    name: "The Garden Café",
    slug: "the-garden-cafe",
    city: "Karachi, Pakistan",
    address: "Seaview Boulevard, Clifton",
    hours: "Monday – Sunday · 8 AM – 10 PM",
    description:
      "A little escape from the city, filled with fresh flowers, warm sunlight, and slow afternoon coffees.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400&q=85",
    number: "01",
  },
  {
    name: "The Bookshop Café",
    slug: "the-bookshop-cafe",
    city: "London, United Kingdom",
    address: "Notting Hill",
    hours: "Monday – Sunday · 9 AM – 9 PM",
    description:
      "For the book lovers, daydreamers, and people who could spend an entire afternoon in a cozy corner.",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=85",
    number: "02",
  },
  {
    name: "The Morning Room",
    slug: "the-morning-room",
    city: "Paris, France",
    address: "Le Marais",
    hours: "Monday – Sunday · 8 AM – 9 PM",
    description:
      "A charming little space for buttery croissants, pretty cups of coffee, and mornings that feel like a film.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=85",
    number: "03",
  },
];

export default function LocationsPage() {
  return (
    <main className="bg-[#F8F1E7] text-[#4B3525]">
      {/* Hero */}
      <section className="px-6 pb-16 pt-24 text-center sm:pb-20 sm:pt-32">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
          A little place for everyone
        </p>

        <h1
          className={`${cormorant.className} text-6xl font-light sm:text-7xl md:text-8xl`}
        >
          Find Your Café
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#806C59] sm:text-base">
          Three little corners of the world, each with its own story.
          Wherever life takes you, there's always a seat waiting.
        </p>
      </section>

      {/* Locations */}
      <section className="mx-auto max-w-6xl space-y-20 px-6 pb-28">
        {locations.map((location, index) => (
          <Link
            key={location.number}
            href={`/locations/${location.slug}`}
            className="group block"
          >
            <article
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                index % 2 === 1
                  ? "md:[&>div:first-child]:order-2"
                  : ""
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={location.image}
                  alt={`${location.name} café interior`}
                  className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-[1.02] sm:h-[420px]"
                />
              </div>

              <div className="py-4">
                <p className="mb-4 text-xs tracking-[0.3em] text-[#A98555]">
                  LOCATION {location.number}
                </p>

                <h2
                  className={`${cormorant.className} text-5xl font-light transition duration-300 group-hover:text-[#A98555] sm:text-6xl`}
                >
                  {location.name}
                </h2>

                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-[#A98555]">
                  {location.city}
                </p>

                <p className="mt-7 max-w-md text-sm leading-8 text-[#806C59]">
                  {location.description}
                </p>

                <div className="mt-8 space-y-3 border-t border-[#D8C19B] pt-6 text-sm text-[#806C59]">
                  <p>
                    <span className="font-medium text-[#4B3525]">
                      Address:
                    </span>{" "}
                    {location.address}
                  </p>

                  <p>
                    <span className="font-medium text-[#4B3525]">
                      Hours:
                    </span>{" "}
                    {location.hours}
                  </p>
                </div>

                <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[#A98555]">
                  Discover this café →
                </p>
              </div>
            </article>
          </Link>
        ))}
      </section>

      {/* Closing section */}
      <section className="bg-[#4B3525] px-6 py-20 text-center text-[#F8F1E7] sm:py-24">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
          Wherever you are
        </p>

        <h2
          className={`${cormorant.className} text-5xl font-light sm:text-6xl`}
        >
          Make yourself at home.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#D8C8B5]">
          Good coffee, familiar faces, and little moments worth remembering.
          That's what every Main Character Café is made for.
        </p>
      </section>
    </main>
  );
}
