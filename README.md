# LeetTrack AI 🚀

> An AI-powered coding analytics platform that helps developers analyze their LeetCode profile, identify weak DSA topics, generate personalized study plans, and estimate interview readiness.

Built with **React + Tailwind CSS + Node.js + Gemini AI** — perfect for your software engineering internship resume.

![LeetTrack AI Banner](https://img.shields.io/badge/LeetTrack-AI-6366f1?style=for-the-badge&logo=lightning&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?style=flat-square&logo=google)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Profile Analytics** | Fetch total, easy, medium, hard solved + contest rating |
| 🥧 **Difficulty Pie Chart** | Visual breakdown of problem difficulty distribution |
| 📈 **Topic Bar Chart** | See which DSA topics you've mastered |
| 🔥 **Activity Heatmap** | GitHub-style coding activity visualization |
| 🤖 **AI Insights** | Gemini-powered interview readiness score (0-100) |
| 🏆 **Strongest/Weakest Topics** | AI identifies what you're great at and what needs work |
| 🗺️ **7-Day Study Plan** | Personalized DSA roadmap with specific LeetCode problems |
| 📝 **Resume Bullet Generator** | Quantified, action-verb bullets ready for your resume |
| 📋 **Copy Button** | One-click copy for individual or all resume bullets |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** — UI framework
- **Tailwind CSS 3** — Utility-first styling
- **React Router 6** — Client-side routing
- **Recharts** — Data visualization
- **Axios** — HTTP client
- **Vite** — Build tool

### Backend
- **Node.js 18+** — Runtime
- **Express.js** — Web framework
- **@google/generative-ai** — Gemini AI SDK
- **Axios** — LeetCode API calls
- **express-rate-limit** — Rate limiting
- **dotenv** — Environment variables

### External APIs
- **LeetCode GraphQL API** — Public, no auth required
- **Google Gemini API** — AI analysis (free tier available)

---

## 📁 Folder Structure

```
leettrack-ai/
├── frontend/                  # React + Vite app
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AIInsights.jsx     # Gemini analysis display
│   │   │   ├── Charts.jsx         # Pie + Bar charts (Recharts)
│   │   │   ├── ErrorBanner.jsx    # Error display component
│   │   │   ├── HeatmapChart.jsx   # GitHub-style heatmap
│   │   │   ├── Navbar.jsx         # Navigation bar
│   │   │   ├── ResumeBullets.jsx  # Resume bullets + copy
│   │   │   ├── SkeletonCard.jsx   # Loading skeleton
│   │   │   ├── StatCards.jsx      # Profile stat cards
│   │   │   └── StudyPlan.jsx      # 7-day roadmap cards
│   │   ├── lib/
│   │   │   └── api.js             # Axios API client
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx  # Main dashboard
│   │   │   ├── HomePage.jsx       # Landing page
│   │   │   └── NotFoundPage.jsx   # 404 page
│   │   ├── App.jsx
│   │   ├── index.css              # Global styles + Tailwind
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                   # Node.js + Express API
│   ├── src/
│   │   ├── config/
│   │   │   └── gemini.js          # Gemini AI setup
│   │   ├── routes/
│   │   │   ├── analyze.js         # POST /api/analyze
│   │   │   ├── profile.js         # GET /api/profile/:username
│   │   │   ├── resume.js          # POST /api/resume-bullets
│   │   │   └── roadmap.js         # POST /api/roadmap
│   │   ├── services/
│   │   │   └── leetcode.js        # LeetCode GraphQL service
│   │   └── index.js               # Express server entry
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Setup

### Backend `.env`
Create `backend/.env` (copy from `backend/.env.example`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env.local`
Create `frontend/.env.local` (copy from `frontend/.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 🔑 Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click **"Create API key"**
4. Copy the key and paste it into `backend/.env` as `GEMINI_API_KEY`

> **Free tier** — Gemini offers a generous free tier, no credit card required.

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Step 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/leettrack-ai.git
cd leettrack-ai
```

### Step 2 — Install backend dependencies
```bash
cd backend
npm install
```

### Step 3 — Set up backend environment
```bash
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
```

### Step 4 — Start backend
```bash
npm run dev
# Backend runs on http://localhost:5000
```

### Step 5 — Install frontend dependencies (new terminal)
```bash
cd frontend
npm install
```

### Step 6 — Set up frontend environment
```bash
cp .env.example .env.local
# VITE_API_BASE_URL is already set to http://localhost:5000
```

### Step 7 — Start frontend
```bash
npm run dev
# Frontend runs on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) and enter a LeetCode username!

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/profile/:username` | Fetch LeetCode user stats |
| `POST` | `/api/analyze`           | AI analysis of profile |
| `POST` | `/api/roadmap`           | Generate 7-day study plan |
| `POST` | `/api/resume-bullets`    | Generate resume bullets |
| `GET`  | `/health`                | Backend health check |

### Example Request
```bash
# Fetch profile
curl http://localhost:5000/api/profile/leetcode_username

# AI Analysis
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"profileData": {"username": "user", "totalSolved": 150, ...}}'
```

---

## 🐙 GitHub Deployment

### Push to GitHub
```bash
cd leettrack-ai
git init
git add .
git commit -m "feat: initial LeetTrack AI project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/leettrack-ai.git
git push -u origin main
```

---

## ▲ Vercel Deployment (Frontend)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"** → Import your GitHub repo
3. Set **Root Directory** to `frontend`
4. Add environment variable:
   - `VITE_API_BASE_URL` = your Render backend URL (e.g., `https://leettrack-ai.onrender.com`)
5. Click **Deploy** 🚀

---

## 🖥️ Render Deployment (Backend)

1. Go to [render.com](https://render.com) and sign in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `GEMINI_API_KEY` = your Gemini API key
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = your Vercel frontend URL
6. Click **Deploy** 🚀

> **Note:** After deploying, update `VITE_API_BASE_URL` in Vercel to point to your Render URL, and update `FRONTEND_URL` in Render to point to your Vercel URL.

---

## 🎓 Project Highlights (for interviews)

- **Full-stack architecture** with clean separation of frontend/backend
- **Public API integration** with LeetCode's GraphQL API (no API key needed)
- **AI integration** using Google Gemini for real-time analysis
- **Rate limiting** to prevent API abuse
- **Error handling** at every layer (API failures, malformed responses, etc.)
- **Responsive design** built with Tailwind CSS
- **Performance optimization** with lazy loading and code splitting
- **Data visualization** with Recharts library

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

<div align="center">
  Built with ❤️ for software engineering internship seekers<br/>
  Not affiliated with LeetCode
</div>
