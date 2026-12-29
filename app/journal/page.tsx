
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const articles = [
  {
    slug: "coffee-for-every-mood",
    category: "Coffee & Conversations",
    title: "A Coffee for Every Mood",
    description:
      "Some days call for a comforting latte. Others need something bold, iced, and full of energy.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&q=85",
    readTime: "4 min read",
  },
  {
    slug: "romanticising-everyday-life",
    category: "The Little Things",
    title: "Romanticising Your Everyday Life",
    description:
      "A reminder that ordinary days can hold extraordinary little moments.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=85",
    readTime: "5 min read",
  },
  {
    slug: "perfect-study-date",
    category: "Slow Living",
    title: "The Perfect Study Date",
    description:
      "A little coffee, a favourite playlist, and a cozy corner to get things done.",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=85",
    readTime: "3 min read",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#F8F1E7] text-[#4B3525]">
      {/* Journal Header */}
      <section className="px-6 pb-12 pt-20 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#A98555]">
          Notes from our little corner
        </p>

        <h1 className={`mt-4 text-7xl font-light sm:text-8xl ${cormorant.className}`}>
          The Journal
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#806C59]">
          Little stories, thoughtful moments, and gentle reminders
          to make everyday life a little more beautiful.
        </p>
      </section>

      {/* Featured Article */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid overflow-hidden rounded-3xl bg-[#E9DDCB] md:grid-cols-2">
          <div className="min-h-[350px] overflow-hidden md:min-h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1400&q=85"
              alt="A peaceful morning filled with soft sunlight"
              className="h-full min-h-[350px] w-full object-cover transition duration-700 hover:scale-105 md:min-h-[480px]"
            />
          </div>

          <div className="flex flex-col justify-center p-9 sm:p-14">
            <p className="text-xs uppercase tracking-[0.3em] text-[#A98555]">
              Featured story · Slow Living
            </p>

            <h2 className={`mt-5 text-5xl font-light leading-tight sm:text-6xl ${cormorant.className}`}>
              The Art of Slow Mornings
            </h2>

            <p className="mt-6 text-base leading-8 text-[#806C59]">
              Before the world gets busy, there is a little space
              that belongs entirely to you. A warm cup of coffee,
              sunlight through the window, and nowhere you need
              to be just yet.
            </p>

            <p className="mt-4 text-sm text-[#A98555]">
              5 min read
            </p>

            <Link
              href="/journal/the-art-of-slow-mornings"
              className="mt-8 inline-flex w-fit border-b border-[#4B3525] pb-2 text-sm uppercase tracking-[0.2em] text-[#4B3525] transition hover:text-[#A98555]"
            >
              Read the Story →
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#C6A574]/40 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#A98555]">
              A little something to read
            </p>

            <h2 className={`mt-3 text-5xl font-light ${cormorant.className}`}>
              Latest Stories
            </h2>
          </div>

          <p className="text-sm text-[#806C59]">
            Words for your coffee break.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="group">
              <Link
                href={`/journal/${article.slug}`}
                className="block overflow-hidden rounded-2xl"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="pt-6">
                <p className="text-xs uppercase tracking-[0.25em] text-[#A98555]">
                  {article.category}
                </p>

                <h3 className={`mt-3 text-3xl font-normal ${cormorant.className}`}>
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#806C59]">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-[#A98555]">
                    {article.readTime}
                  </span>

                  <Link
                    href={`/journal/${article.slug}`}
                    className="text-xs font-medium uppercase tracking-[0.15em] text-[#4B3525] transition hover:text-[#A98555]"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing Note */}
      <section className="bg-[#4B3525] px-6 py-20 text-center">
        <div className={`mx-auto max-w-3xl ${cormorant.className}`}>
          <p className="text-sm uppercase tracking-[0.3em] text-[#C6A574]">
            A note to remember
          </p>

          <h2 className="mt-5 text-5xl font-light leading-tight text-[#F8F1E7] sm:text-6xl">
            Take a moment. Stay a little longer.
          </h2>

          <p className="mt-6 text-lg italic text-[#D8C8B5]">
            There is no rush here.
          </p>
        </div>
      </section>
    </main>
  );
}
