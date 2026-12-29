# Main Character Café ☕✨

*A little café, a little magic.*

Main Character Café is a fictional coffee and lifestyle brand built as the capstone project for the **Front-End AI Engineering Internship at FlyRank AI**.

Designed around the idea of finding your vibe, one cup at a time, the project combines an elegant café website with an AI-powered barista that helps visitors discover drinks based on their mood, personality, and current moment.

## ✨ Features

### Café Experience
- Responsive homepage with an editorial café aesthetic.
- Navigation across all major sections.
- Café menu featuring multiple drink and dessert categories.
- Save favourite menu items and manage them on a dedicated Favorites page.
- Our Story page introducing the café's concept.
- Journal landing page featuring lifestyle-inspired articles.
- Three fictional café locations: Karachi, London, and Paris.
- Individual pages for each café location.

### Find Your Vibe
- Six interactive mood experiences:
  - Rainy Day
  - Study Session
  - Soft & Dreamy
  - Main Character
  - Late Night
  - I Need Energy
- Individual mood pages with themed designs, drink recommendations, and activities.
- AI Barista powered by Google's Gemini model.
- Streaming AI chat interface for interactive drink recommendations.

### Additional Functionality
- Server-side API routes.
- Application health check endpoint.
- Gemini API integration using environment variables.
- Production build and TypeScript verification.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and routing |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and responsive design |
| Google Gemini | AI-powered recommendations |
| Vercel AI SDK | AI integration and streaming |
| Git & GitHub | Version control |
| Vercel | Deployment |

## 📁 Project Structure

```text
frontend-ai-capstone/
│
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts
│   │   └── health/
│   │       └── test-gemini/
│   │           └── route.ts
│   │
│   ├── favorites/
│   ├── journal/
│   ├── locations/
│   │   ├── [slug]/
│   │   └── page.tsx
│   ├── menu/
│   ├── story/
│   ├── vibe/
│   │   ├── [mood]/
│   │   └── page.tsx
│   ├── health/
│   ├── playground/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Navbar.tsx
│   └── VibeChat.tsx
│
├── lib/
│   └── ai.ts
│
├── public/
│   └── images/
│
├── .env.local
├── package.json
└── README.md
```

## 🌐 Main Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/menu` | Café menu |
| `/favorites` | Saved menu favourites |
| `/vibe` | Explore six different moods |
| `/vibe/[mood]` | Individual mood experiences |
| `/vibe/result` | Vibe recommendation result |
| `/story` | Our Story |
| `/journal` | Café journal |
| `/locations` | Explore café locations |
| `/locations/[slug]` | Individual café pages |
| `/api/chat` | AI Barista chat endpoint |
| `/api/health` | Application health check |
| `/api/health/test-gemini` | Gemini connectivity test |

## 🔐 Environment Variables

The project uses environment variables to protect API credentials.

Create a `.env.local` file in the project root:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
```

Obtain your API key through Google AI Studio.

**Important:** Never commit `.env.local` or expose API credentials in client-side code. The file is excluded from version control.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/bytebymaria/frontend-ai-capstone.git
```

### 2. Navigate to the project

```bash
cd frontend-ai-capstone
```

### 3. Switch to the capstone branch

```bash
git checkout main-character-cafe
```

### 4. Install dependencies

```bash
npm install
```

### 5. Configure environment variables

Create `.env.local` and add your Gemini API key as described above.

### 6. Start the development server

```bash
npm run dev
```

Open [https://frontend-ai-capstone-lyart.vercel.app/](Main Character Café — Live Demo) to explore the application.

## 🏗️ Production Build

To verify the production build:

```bash
npm run build
```

The capstone has successfully passed production compilation, TypeScript checks, and static page generation.

## 🎓 Internship Project

**Program:** Front-End AI Engineering Internship  
**Organization:** FlyRank AI  
**Project:** Main Character Café  
**Repository:** [GitHub – Main Character Café](https://github.com/bytebymaria/frontend-ai-capstone/tree/main-character-cafe)

Built as part of the internship capstone, this project explores modern frontend development and AI integration through a fictional café experience.

---

*Find your vibe, one cup at a time. ♡*
