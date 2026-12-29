
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#4B3525]/15 bg-[#D8C19B] px-4 py-4 shadow-sm sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-center text-xl font-semibold tracking-tight text-[#4B3525] sm:text-left"
        >
          Main Character Café
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-[#4B3525] sm:justify-end sm:gap-6">
          <Link href="/menu" className="transition hover:text-[#F8F1E7]">
            Menu
          </Link>

          <Link href="/vibe" className="transition hover:text-[#F8F1E7]">
            Find Your Vibe
          </Link>

          <Link href="/story" className="transition hover:text-[#F8F1E7]">
            Our Story
          </Link>

          <Link href="/journal" className="transition hover:text-[#F8F1E7]">
            Journal
          </Link>

          <Link href="/locations" className="transition hover:text-[#F8F1E7]">
            Locations
          </Link>

          <Link href="/favorites" className="transition hover:text-[#F8F1E7]">
            ♡ Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
