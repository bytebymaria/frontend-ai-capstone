import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export default function Home() {
  return (
    <main
      className="relative flex min-h-[calc(100svh-72px)] items-center justify-center bg-cover bg-no-repeat bg-[center_65%] px-6"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(35, 23, 16, 0.35),
            rgba(35, 23, 16, 0.45)
          ),
          url('https://images.unsplash.com/photo-1748990433850-ea9cac7783f5?auto=format&fit=crop&w=2400&q=85')
        `,
      }}
    >
      <section
        className={`relative z-10 mx-auto max-w-4xl text-center ${cormorant.className}`}
      >
        <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[#E4C99F]">
          A little café, a little magic
        </p>

        <h1 className="text-6xl font-light leading-tight text-[#F8F1E7] sm:text-7xl md:text-8xl">
          Main Character Café
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-xl italic leading-relaxed text-[#F8F1E7] sm:text-2xl">
          Find your vibe, one cup at a time.
        </p>

        <Link
          href="/vibe"
          className="mt-10 inline-flex items-center rounded-full bg-[#D8C19B] px-9 py-4 text-sm font-medium tracking-wide text-[#4B3525] transition duration-300 hover:-translate-y-1 hover:bg-[#F8F1E7]"
        >
          Explore Your Vibe →
        </Link>
      </section>
    </main>
  );
}
