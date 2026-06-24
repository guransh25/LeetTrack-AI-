# LeetTrack AI 🚀

> An enterprise-grade, AI-powered coding analytics platform that aggregates LeetCode user profile data, analyzes DSA topic mastery, estimates interview readiness, and generates personalized study roadmaps.

Built with **React (Vite) + Tailwind CSS + Node.js (Express) + LLM Integration** using a flexible Multi-LLM Adapter architecture.

![LeetTrack AI Banner](https://img.shields.io/badge/LeetTrack-AI-6366f1?style=for-the-badge&logo=lightning&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![Multi-LLM](https://img.shields.io/badge/LLM-Groq%20%7C%20Gemini%20%7C%20Claude-ff69b4?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Core Features

| Feature | Technical Description |
|---|---|
| 📊 **Profile Aggregator** | Feeds real-time stats (solved counts, difficulty distribution, contest rating) from LeetCode. |
| 🥧 **Interactive Visualizations** | Responsive graphs using `Recharts` mapping problem breakdown and topic distribution. |
| 📈 **Topic Analysis** | Visualized metrics mapping your progress across major data structures and algorithms. |
| 🔥 **Activity Heatmap** | GitHub-style visualization tracking active coding streaks. |
| 🤖 **AI-Driven Diagnostics** | Comprehensive profile assessment calculating interview readiness (0-100) using LLMs. |
| 🏆 **Mastery & Weakness Mapping** | Automated analysis identifying strongest topics and algorithmic weak spots. |
| 🗺️ **Adaptive 7-Day Roadmaps** | Generates dynamic, day-by-day practice plans targeting the user's weaknesses. |
| 📝 **Bullet Point Generator** | Synthesizes complex profile statistics into structured, action-oriented technical descriptions. |

---

## 🛠️ Architecture & Tech Stack

### Frontend
- **React 18 & Vite** — Next-generation frontend build tooling and component-based UI.
- **Tailwind CSS** — Utility-first styling for responsive layouts.
- **React Router 6** — Declarative client-side routing.
- **Recharts** — Composited SVG charts for rendering metrics.
- **Axios** — Promised-based client for interacting with backend REST endpoints.

### Backend
- **Node.js & Express.js** — Fast, unopinionated server runner.
- **Multi-LLM Client Service** — Built-in SDK wrapper implementing fallback and adapter patterns for **Groq (Llama 3.3 70B)**, **Google Gemini**, and **Anthropic Claude**.
- **LeetCode GraphQL client** — Custom service wrapper querying the public LeetCode endpoint.
- **Express Rate Limit** — Middleware to prevent API abuse and denial-of-service attempts.
- **Dotenv** — Secure environment configuration registry.

---

## 📁 Project Structure

```
leettrack-ai/
├── frontend/                  # React Single-Page Application
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AIInsights.jsx     # AI recommendations interface
│   │   │   ├── Charts.jsx         # Responsive charts (Pie / Bar)
│   │   │   ├── ErrorBanner.jsx    # User-facing error notifications
│   │   │   ├── HeatmapChart.jsx   # Streak tracker component
│   │   │   ├── Navbar.jsx         # App headers
│   │   │   ├── ResumeBullets.jsx  # Generated resume bullets display
│   │   │   ├── SkeletonCard.jsx   # UI skeleton components
│   │   │   ├── StatCards.jsx      # Stat dashboard metrics
│   │   │   └── StudyPlan.jsx      # Roadmap visualizer
│   │   ├── lib/
│   │   │   └── api.js             # Shared Axios service
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx  # Primary analytical view
│   │   │   ├── HomePage.jsx       # Landing interface
│   │   │   └── NotFoundPage.jsx   # Fallback 404
│   │   ├── App.jsx
│   │   ├── index.css              # Custom styling definitions
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                   # Node.js API Service
│   ├── src/
│   │   ├── config/
│   │   │   └── gemini.js          # Unified Multi-LLM provider client
│   │   ├── routes/
│   │   │   ├── analyze.js         # POST /api/analyze
│   │   │   ├── profile.js         # GET /api/profile/:username
│   │   │   ├── resume.js          # POST /api/resume-bullets
│   │   │   └── roadmap.js         # POST /api/roadmap
│   │   ├── services/
│   │   │   └── leetcode.js        # GraphQL wrapper for LeetCode
│   │   └── index.js               # Application server bootstrap
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Setup

### Backend Environment (`backend/.env`)
Create `backend/.env` (copy from `backend/.env.example`) and configure your preferred AI provider:

```env
# Multi-LLM Configurations (Set at least one)
GROQ_API_KEY=your_groq_api_key_here
# GEMINI_API_KEY=your_gemini_api_key_here
# ANTHROPIC_API_KEY=your_anthropic_api_key_here

PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

*Note: The platform is built to dynamically select the active key in the order of: Groq -> Gemini -> Anthropic.*

### Frontend Environment (`frontend/.env.local`)
Create `frontend/.env.local` (copy from `frontend/.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Step 1 — Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/leettrack-ai.git
cd leettrack-ai
```

### Step 2 — Configure & Run the Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and supply your preferred API key
npm run dev
```
*Backend service runs on: `http://localhost:5000`*

### Step 3 — Configure & Run the Frontend
In a new terminal:
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```
*Frontend application runs on: `http://localhost:5173`*

Open your browser to `http://localhost:5173` and enter any valid LeetCode username to start.

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/profile/:username` | Query stats directly from LeetCode's public endpoint. |
| `POST` | `/api/analyze`           | Returns high-level AI analysis and readiness scores. |
| `POST` | `/api/roadmap`           | Generates a custom 7-day practice schedule. |
| `POST` | `/api/resume-bullets`    | Formulates metrics-driven, action-oriented resume descriptions. |
| `GET`  | `/health`                | Health-check probe for hosting services. |

---

## 🎓 Architectural Highlights

- **Adapter Pattern Integration:** Decoupled AI provider configurations through an adapter utility, allowing swap-in replacement between Groq, Gemini, and Claude with zero code modifications.
- **Robust Client & Server Error Handling:** Implemented structured try/catch flows, rate limiters, fallback placeholders, and skeleton loading views to guarantee graceful failures in case of network timeouts or third-party outages.
- **GraphQL Wrapper API:** Implemented query parsing to scrape and restructure public user data efficiently.
- **Data Visualization & Metrics Rendering:** Optimized SVG plotting via `Recharts` for lag-free performance on mobile and desktop viewports.
- **Scroll Animations & Intersection Observers:** Added clean, responsive scrolling behaviors and page transition triggers for a modern, fluid user experience.

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

<div align="center">
  Built with ❤️ for developers, by developers.<br/>
  Not affiliated with LeetCode.
</div>
