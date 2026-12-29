
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const moods = {
  "rainy-day": {
    name: "Rainy Day",
    tagline: "A little warmth on a cloudy day.",
    description:
      "Let the rain fall outside while you settle into your own little world. A warm drink, a good book, and absolutely nowhere else to be.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1800&q=85",
    drink: "Cinnamon Cloud Latte",
    drinkImage:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1400&q=85",
    drinkDescription:
      "A comforting latte with gentle cinnamon notes and a soft layer of milk foam.",
    activities: [
      "Settle beside a window with a warm cinnamon latte.",
      "Pick up a book you've been meaning to finish.",
      "Put on soft music and let the afternoon unfold.",
    ],
    note: "Let the rain fall. You have nowhere else to be.",
    introTitle: "Stay a little.",
    activityLabel: "A slower kind of afternoon",
    activityTitle: "The Rainy Day Ritual.",
    closingLabel: "A note for a rainy afternoon",
    sectionTitle: "A little warmth in a cup.",
    theme: {
      page: "bg-[#F3E9DD] text-[#49372B]",
      section: "bg-[#E8D9C8]",
      accent: "text-[#9A7657]",
      body: "text-[#806C59]",
      border: "border-[#D8C19B]",
    },
  },

  "study-session": {
    name: "Study Session",
    tagline: "Little steps, big dreams.",
    description:
      "Clear your desk, open your notebook, and settle into a peaceful corner. This is your time to focus, create, and make progress. One little step at a time.",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1800&q=85",
    drink: "Vanilla Iced Coffee",
    drinkImage:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1400&q=85",
    drinkDescription:
      "A smooth iced coffee with a touch of vanilla. Your quiet companion for a productive afternoon.",
    activities: [
      "Open your notebook and write down three priorities.",
      "Put your phone away and enjoy a focused study session.",
      "Take a proper little break when you finish a task.",
    ],
    note: "Progress is made one page at a time.",
    introTitle: "Find your focus.",
    activityLabel: "Your little productivity ritual",
    activityTitle: "One Thing at a Time.",
    closingLabel: "A reminder for your future self",
    sectionTitle: "Your study companion.",
    theme: {
      page: "bg-[#EEF0E6] text-[#39483C]",
      section: "bg-[#DDE3D3]",
      accent: "text-[#71836B]",
      body: "text-[#697565]",
      border: "border-[#C4CFB9]",
    },
  },

  "soft-and-dreamy": {
    name: "Soft & Dreamy",
    tagline: "A softer kind of magic.",
    description:
      "A little daydreaming never hurt anyone. Surround yourself with flowers, pretty things, and gentle moments that make an ordinary day feel special.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1800&q=85",
    drink: "Rose Vanilla Latte",
    drinkImage:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=1400&q=85",
    drinkDescription:
      "A delicate vanilla latte with a floral touch, made for a dreamy afternoon and a little sweetness.",
    activities: [
      "Arrange a little bouquet of fresh flowers.",
      "Make a collection of things that inspire you.",
      "Spend an afternoon writing, painting, or creating.",
    ],
    note: "Find beauty in the little things.",
    introTitle: "A world of your own.",
    activityLabel: "Little moments of sweetness",
    activityTitle: "A Softer Kind of Day.",
    closingLabel: "A little thought to keep",
    sectionTitle: "Something sweet and lovely.",
    theme: {
      page: "bg-[#F8ECEB] text-[#654B4D]",
      section: "bg-[#F0DEDC]",
      accent: "text-[#B17E82]",
      body: "text-[#8A6D70]",
      border: "border-[#E2C7C6]",
    },
  },

  "main-character": {
    name: "Main Character",
    tagline: "Today, the story is yours.",
    description:
      "Put on your favourite outfit, order something lovely, and romanticise the little details. You're allowed to make an ordinary day feel extraordinary.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1800&q=85",
    drink: "Golden Hour Mocha",
    drinkImage:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=85",
    drinkDescription:
      "A rich chocolate mocha with a smooth finish. A little indulgence for your leading-character moment.",
    activities: [
      "Wear your favourite outfit, even if there's nowhere special to go.",
      "Take yourself on a little café date.",
      "Capture a few beautiful moments from your day.",
    ],
    note: "Make your own kind of magic.",
    introTitle: "The story is yours.",
    activityLabel: "Your leading-character checklist",
    activityTitle: "A Day Worth Remembering.",
    closingLabel: "A note from your café",
    sectionTitle: "Your golden-hour favourite.",
    theme: {
      page: "bg-[#F3E9D8] text-[#4B3525]",
      section: "bg-[#E7D5B9]",
      accent: "text-[#A98555]",
      body: "text-[#806C59]",
      border: "border-[#D3B98F]",
    },
  },

  "late-night": {
    name: "Late Night",
    tagline: "For the hours that belong to you.",
    description:
      "The world gets a little quieter, and your thoughts get a little louder. Settle in, slow down, and enjoy a peaceful moment to yourself.",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1800&q=85",
    drink: "Midnight Vanilla",
    drinkImage:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1400&q=85",
    drinkDescription:
      "A gentle vanilla milk drink for a cosy evening. A comforting little treat as you wind down.",
    activities: [
      "Put on a calming playlist and turn down the lights.",
      "Write down a few thoughts from today.",
      "Plan one little thing to look forward to tomorrow.",
    ],
    note: "There's beauty in the quiet, too.",
    introTitle: "Let the world slow down.",
    activityLabel: "Your midnight ritual",
    activityTitle: "A Little Quiet Time.",
    closingLabel: "A thought for the evening",
    sectionTitle: "Something for the quiet hours.",
    theme: {
      page: "bg-[#EAE3E4] text-[#45383F]",
      section: "bg-[#DCD0D5]",
      accent: "text-[#967985]",
      body: "text-[#75636D]",
      border: "border-[#CBB9C2]",
    },
  },

  "i-need-energy": {
    name: "I Need Energy",
    tagline: "A fresh start, one sip at a time.",
    description:
      "Feeling a little low on energy? Take a breath, get comfortable, and give yourself a fresh start. You don't have to do everything at once.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1800&q=85",
    drink: "Caramel Iced Americano",
    drinkImage:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=1400&q=85",
    drinkDescription:
      "A refreshing iced coffee with a caramel twist. A bright, bold little pick-me-up for your day.",
    activities: [
      "Step outside and enjoy a little fresh air.",
      "Tidy up one small corner of your space.",
      "Choose one task and give it your attention.",
    ],
    note: "A new moment is a new beginning.",
    introTitle: "A fresh little start.",
    activityLabel: "Your reset routine",
    activityTitle: "Find Your Spark.",
    closingLabel: "A little encouragement",
    sectionTitle: "A brighter kind of coffee.",
    theme: {
      page: "bg-[#F7F0DD] text-[#59472E]",
      section: "bg-[#EDE1C3]",
      accent: "text-[#AD8952]",
      body: "text-[#887354]",
      border: "border-[#DDC99D]",
    },
  },
};

export function generateStaticParams() {
  return Object.keys(moods).map((mood) => ({
    mood,
  }));
}

export default async function MoodPage({
  params,
}: {
  params: Promise<{ mood: string }>;
}) {
  const { mood: moodSlug } = await params;
  const mood = moods[moodSlug as keyof typeof moods];

  if (!mood) {
    notFound();
  }

  return (
    <main className={`min-h-screen ${mood.theme.page}`}>

      {/* Hero */}
      <section
        className="relative flex min-h-[75vh] items-center justify-center bg-cover bg-center px-6 py-24 text-center"
        style={{
          backgroundImage: `
            linear-gradient(rgba(35, 23, 16, 0.4), rgba(35, 23, 16, 0.55)),
            url('${mood.image}')
          `,
        }}
      >
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#D8C19B]">
            Your moment at Main Character Café
          </p>

          <h1
            className={`${cormorant.className} text-6xl font-light text-[#F8F1E7] sm:text-7xl md:text-8xl`}
          >
            {mood.name}
          </h1>

          <p
            className={`${cormorant.className} mt-6 text-2xl italic text-[#F8F1E7] sm:text-3xl`}
          >
            {mood.tagline}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className={`mb-5 text-xs uppercase tracking-[0.3em] ${mood.theme.accent}`}>
          A mood of your own
        </p>

        <h2 className={`${cormorant.className} text-4xl font-light sm:text-5xl`}>
          {mood.introTitle}
        </h2>

        <p className={`mt-7 text-sm leading-8 ${mood.theme.body}`}>
          {mood.description}
        </p>
      </section>

      {/* Featured Drink */}
      <section className={`px-6 py-20 sm:py-24 ${mood.theme.section}`}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className={`mb-5 text-xs uppercase tracking-[0.3em] ${mood.theme.accent}`}>
              Something made for this mood
            </p>

            <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
              {mood.sectionTitle}
            </h2>

            <h3 className={`${cormorant.className} mt-8 text-3xl italic`}>
              {mood.drink}
            </h3>

            <p className={`mt-4 text-sm leading-8 ${mood.theme.body}`}>
              {mood.drinkDescription}
            </p>

            <Link
              href="/menu"
              className={`mt-8 inline-flex border-b pb-2 text-xs uppercase tracking-[0.2em] transition hover:opacity-70 ${mood.theme.accent} ${mood.theme.border}`}
            >
              Explore the menu →
            </Link>
          </div>

          <div
            className="min-h-[350px] bg-cover bg-center sm:min-h-[450px]"
            style={{
              backgroundImage: `url('${mood.drinkImage}')`,
            }}
          />
        </div>
      </section>

      {/* Mood Activities */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <p className={`mb-5 text-xs uppercase tracking-[0.3em] ${mood.theme.accent}`}>
            {mood.activityLabel}
          </p>

          <h2 className={`${cormorant.className} text-5xl font-light sm:text-6xl`}>
            {mood.activityTitle}
          </h2>
        </div>

        <div className="mx-auto mt-14 max-w-2xl">
          {mood.activities.map((activity, index) => (
            <div
              key={activity}
              className={`flex items-center gap-6 border-b py-6 ${mood.theme.border}`}
            >
              <span className={`${cormorant.className} text-2xl ${mood.theme.accent}`}>
                0{index + 1}
              </span>

              <p className={`text-sm leading-7 ${mood.theme.body}`}>
                {activity}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#4B3525] px-6 py-24 text-center text-[#F8F1E7]">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#D8C19B]">
          {mood.closingLabel}
        </p>

        <h2
          className={`${cormorant.className} mx-auto max-w-2xl text-4xl font-light italic sm:text-6xl`}
        >
          "{mood.note}"
        </h2>

        <Link
          href="/vibe"
          className="mt-10 inline-flex rounded-full bg-[#D8C19B] px-8 py-4 text-xs uppercase tracking-[0.15em] text-[#4B3525] transition hover:bg-[#F8F1E7]"
        >
          Explore other moods
        </Link>
      </section>
    </main>
  );
}
