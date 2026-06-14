# 🧭 Career Compass

> AI-powered career path finder for first-year Computer Science students.  
> Answer 10 questions → get a personalized career role + 24-month roadmap powered by Gemini Claude.

![Stack](https://img.shields.io/badge/Stack-MERN-green) ![AI](https://img.shields.io/badge/AI-Gemini%20Claude-violet) ![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

- **10-question MCQ quiz** — carefully crafted to surface your strengths, interests, and working style
- **AI career matching** — Claude analyzes answers and recommends the best-fit tech role
- **24-month roadmap** — 5 phase-by-phase plans with skills, milestones, and free learning resources
- **Career switch nodes** — see where you can pivot mid-journey (e.g., Frontend → UI/UX after Phase 2)
- **Salary ranges & top companies** — India-market specific
- **MongoDB persistence** — results saved automatically (optional, app works without DB)
- **Keyboard shortcuts** — press 1–4 or A–D in the quiz for fast navigation

---

## 🛠️ Tech Stack

| Layer    | Tech                                          |
| -------- | --------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend  | Node.js, Express.js                           |
| Database | MongoDB + Mongoose (optional)                 |
| AI       | Gemini Claude (claude-haiku-4-5)              |

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js 18+ and npm
- An [Gemini API key](https://console.gemini.com) (free tier available)
- MongoDB (optional — app works without it)

---

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:

```env
GEMINI_API_KEY=sk-gem-xxxxxxxxxxxx   # Required
MONGODB_URI=mongodb://localhost:27017/career-compass   # Optional
PORT=5000
AI_MODEL=claude-haiku-4-5-20251001      # Cheapest; use claude-sonnet-4-6 for richer output
```

Start the backend:

```bash
npm run dev       # Development (with nodemon auto-reload)
# or
npm start         # Production
```

Backend runs at: `http://localhost:5000`

---

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at: `http://localhost:3000`

> The Vite dev server automatically proxies `/api` requests to `localhost:5000` — no CORS issues.

---

### 3. Open in browser

Visit `http://localhost:3000` and take the quiz!

---

## 🌐 Deployment

### Option A — Render (backend) + Vercel (frontend) + MongoDB Atlas

**Recommended for beginners. All three are free-tier.**

#### MongoDB Atlas (free DB)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster → connect → copy the connection string
3. Replace `MONGODB_URI` in your backend env with this string

#### Backend on Render

1. Push your project to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Select your repo → set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add environment variables:
   - `ANTHROPIC_API_KEY` = your key
   - `MONGODB_URI` = Atlas URI
   - `PORT` = 5000
7. Deploy → copy the Render URL (e.g. `https://career-compass-api.onrender.com`)

#### Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
2. Set **Root Directory** to `frontend`
3. Add environment variable:
   - `VITE_API_URL` = `https://career-compass-api.onrender.com/api`
4. Deploy → done!

---

### Option B — Railway (full-stack on one platform)

1. [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Add two services: one for backend, one for frontend
3. Railway auto-detects Node.js and handles env vars via their dashboard

---

## 📁 Project Structure

```
career-compass/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js              ← Express entry point
│   ├── data/
│   │   └── questions.js       ← 10 MCQ questions (edit to customize)
│   ├── models/
│   │   └── UserResult.js      ← Mongoose schema
│   ├── routes/
│   │   └── career.js          ← /api/career routes
│   └── controllers/
│       └── careerController.js ← Gemini API call + prompt engineering
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx             ← Router
        ├── index.css           ← Global styles + design tokens
        ├── pages/
        │   ├── Landing.jsx     ← Hero + features page
        │   ├── Quiz.jsx        ← 10-question MCQ interface
        │   └── Results.jsx     ← Career match + roadmap display
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Roadmap.jsx     ← Visual phase-by-phase roadmap
        │   └── LoadingScreen.jsx
        └── services/
            └── api.js          ← Axios API calls
```

---

## 🎨 Customization

### Change the questions

Edit `backend/data/questions.js` — each question has an `id`, a `question` string, and 4 `options` (each with `id` and `text`).

### Change the AI model

In `backend/.env`:

```
AI_MODEL=claude-haiku-4-5-20251001   # Fast & cheap
AI_MODEL=claude-sonnet-4-6           # Richer, more nuanced output
```

### Change the number of questions

Update `backend/data/questions.js` and the validation check in `careerController.js` (line: `answers.length < 10`).

### Adjust the prompt / roadmap format

The full AI prompt is in `backend/controllers/careerController.js` inside `analyzeCareer`. The JSON schema in the prompt controls what the AI returns — you can add fields like `booksToRead`, `youtubeChannels`, etc.

---

## 🔑 Getting a Free Gemini API Key

1. Go to [console.gemini.com](https://console.gemini.com)
2. Sign up → go to API Keys → Create Key
3. Free tier includes generous usage for testing
4. `claude-haiku-4-5-20251001` is the cheapest model — ideal for this use case

---

## 🐛 Common Issues

| Problem                      | Fix                                                             |
| ---------------------------- | --------------------------------------------------------------- |
| `ECONNREFUSED` on frontend   | Make sure backend is running on port 5000                       |
| `Invalid API key` error      | Check `GEMINI_API_KEY` in `backend/.env`                        |
| MongoDB warning on startup   | Normal — app works without MongoDB, results just won't be saved |
| Quiz loads but analyze fails | Check backend logs — usually an API key or JSON parse issue     |
| Blank results page           | Navigated directly to `/results` — go through the quiz first    |

---

## 📄 License

MIT — free to use, modify, and deploy.

---

Built with ❤️ for first-year CS students figuring out where to start.
