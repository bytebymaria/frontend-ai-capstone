
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[#F8F1E7] text-[#4B3525]">
      {/* Hero */}
      <section className="relative flex h-[65vh] min-h-[450px] items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=2000&q=85"
          alt="A warm and welcoming café interior"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#28190F]/45" />

        <div className={`relative z-10 px-6 text-center ${cormorant.className}`}>
          <p className="text-sm uppercase tracking-[0.4em] text-[#E4C99F]">
            A little about us
          </p>

          <h1 className="mt-5 text-6xl font-light text-[#F8F1E7] sm:text-8xl">
            Our Story
          </h1>

          <p className="mt-5 text-xl italic text-[#F8F1E7] sm:text-2xl">
            Every little moment deserves to be special.
          </p>
        </div>
      </section>

      {/* Our Beginning */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=85"
            alt="Fresh coffee being prepared"
            className="h-[450px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#A98555]">
            Where it all began
          </p>

          <h2 className={`mt-4 text-5xl font-light leading-tight sm:text-6xl ${cormorant.className}`}>
            A dream brewed with love.
          </h2>

          <div className="mt-7 space-y-5 text-base leading-8 text-[#806C59]">
            <p>
              Main Character Café began with a simple thought:
              what if an ordinary coffee break could feel a little
              more extraordinary?
            </p>

            <p>
              We imagined a place filled with warm conversations,
              beautiful little details, the smell of freshly brewed
              coffee, and corners that make you want to stay a little longer.
            </p>

            <p>
              And so, Main Character Café was born — a little escape
              from the rush of everyday life.
            </p>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="bg-[#4B3525] px-6 py-24 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm uppercase tracking-[0.35em] text-[#C6A574]">
            What we believe
          </p>

          <h2 className={`mt-5 text-5xl font-light leading-tight text-[#F8F1E7] sm:text-7xl ${cormorant.className}`}>
            Life is made of little moments.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-[#D8C8B5]">
            The first sip of coffee in the morning. A conversation
            that lasts longer than expected. A book you can't put down.
            A quiet afternoon with nowhere else to be.
          </p>

          <p className={`mt-10 text-2xl italic text-[#D8C19B] ${cormorant.className}`}>
            We believe those moments deserve a place of their own.
          </p>
        </div>
      </section>

      {/* The Little Things */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#A98555]">
            The Main Character feeling
          </p>

          <h2 className={`mt-4 text-5xl font-light sm:text-6xl ${cormorant.className}`}>
            It's the little things.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85"
              alt="A beautiful cup of coffee"
              className="h-72 w-full object-cover"
            />
            <div className="bg-white/50 p-5">
              <h3 className={`text-2xl ${cormorant.className}`}>
                A good cup
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#806C59]">
                Thoughtfully made drinks for every mood and moment.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=85"
              alt="Coffee in a cozy café"
              className="h-72 w-full object-cover"
            />
            <div className="bg-white/50 p-5">
              <h3 className={`text-2xl ${cormorant.className}`}>
                A cozy corner
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#806C59]">
                A welcoming space to pause, create, and simply be.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=900&q=85"
              alt="A beautifully arranged café table"
              className="h-72 w-full object-cover"
            />
            <div className="bg-white/50 p-5">
              <h3 className={`text-2xl ${cormorant.className}`}>
                Little details
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#806C59]">
                Because the smallest touches often make the biggest difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#E9DDCB] px-6 py-24 text-center">
        <div className={`mx-auto max-w-3xl ${cormorant.className}`}>
          <p className="text-sm uppercase tracking-[0.35em] text-[#A98555]">
            A little reminder
          </p>

          <h2 className="mt-5 text-5xl font-light leading-tight sm:text-7xl">
            This is your story, too.
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#806C59]">
            Come as you are. Bring your dreams, your unfinished books,
            your favourite people, or just yourself.
            There's always room for one more moment.
          </p>

          <p className="mt-10 text-2xl italic text-[#4B3525]">
            With love, Main Character Café.
          </p>
        </div>
      </section>
    </main>
  );
}
