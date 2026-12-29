import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import VibeChat from "@/components/VibeChat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const vibes = [
  {
    name: "Rainy Day",
    slug: "rainy-day",
    description: "Warm, cozy, and comforting.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=85",
    number: "01",
  },
  {
    name: "Study Session",
    slug: "study-session",
    description: "Quiet moments and handwritten thoughts.",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=85",
    number: "02",
  },
  {
    name: "Soft & Dreamy",
    slug: "soft-and-dreamy",
    description: "Sweet, gentle, and dreamy.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=85",
    number: "03",
  },
  {
    name: "Main Character",
    slug: "main-character",
    description: "A little glamour in every moment.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=85",
    number: "04",
  },
  {
    name: "Late Night",
    slug: "late-night",
    description: "For quiet evenings and slow moments.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=85",
    number: "05",
  },
  {
    name: "I Need Energy",
    slug: "i-need-energy",
    description: "When you need a little extra kick.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&q=85",
    number: "06",
  },
];

export default function VibePage() {
  return (
    <main className="min-h-screen bg-[#F8F1E7] text-[#4B3525]">
      {/* Hero */}
      <section className="px-6 pb-14 pt-24 text-center sm:pb-16 sm:pt-32">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
          A moment just for you
        </p>

        <h1
          className={`${cormorant.className} text-6xl font-light sm:text-7xl md:text-8xl`}
        >
          Find Your Vibe
        </h1>

        <p
          className={`${cormorant.className} mx-auto mt-5 max-w-2xl text-2xl italic leading-relaxed text-[#806C59] sm:text-3xl`}
        >
          What's your current chapter?
        </p>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#806C59]">
          Some days call for a quiet corner and a warm latte. Others need a
          little sparkle and something sweet. Choose the mood that feels like
          you today.
        </p>
      </section>

      {/* Vibe Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-8 flex items-center justify-between border-b border-[#D8C19B] pb-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#A98555]">
            Choose your mood
          </p>

          <p className="text-xs text-[#806C59]">Six little possibilities</p>
        </div>

        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {vibes.map((vibe) => (
            <Link
              key={vibe.name}
              href={`/vibe/${vibe.slug}`}
              className="group block text-left"
            >
              <div className="relative overflow-hidden">
                <img
                  src={vibe.image}
                  alt={vibe.name}
                  className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#24170F]/65 via-transparent to-transparent opacity-80" />

                <span className="absolute left-5 top-5 text-xs tracking-[0.2em] text-white/90">
                  {vibe.number}
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-[#F8F1E7]">
                  <h2
                    className={`${cormorant.className} text-4xl font-light sm:text-5xl`}
                  >
                    {vibe.name}
                  </h2>

                  <p className="mt-2 text-sm text-[#F8F1E7]/90">
                    {vibe.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-[#D8C19B] py-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#806C59]">
                  Explore this mood
                </span>

                <span className="text-lg text-[#A98555] transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Barista Section */}
      <section className="bg-[#EDE2D2] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A98555]">
              A little help from our barista
            </p>

            <h2
              className={`${cormorant.className} text-5xl font-light sm:text-6xl`}
            >
              Can't quite pick a mood?
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#806C59]">
              Tell our AI barista what's on your mind. We'll help you find a
              drink that fits the moment.
            </p>
          </div>

          <VibeChat />
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#4B3525] px-6 py-20 text-center text-[#F8F1E7] sm:py-24">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
          Every mood has a story
        </p>

        <h2
          className={`${cormorant.className} text-5xl font-light sm:text-6xl`}
        >
          Make today your own.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-[#D8C8B5]">
          Whatever chapter you're in, there's always a little something waiting
          for you here.
        </p>
      </section>
    </main>
  );
}