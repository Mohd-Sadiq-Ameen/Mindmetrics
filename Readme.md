# 🧠 MindMetrics

MindMetrics is a web application that measures your **cognitive abilities** (8 domains: Logical, Numerical, Verbal, Spatial, Memory, Speed, Abstract, Attention) and **personality traits** (Big Five / OCEAN model).  
It gives you a detailed report with actionable insights, training recommendations, and career guidance.

---

## 🚀 Features

- 🧩 **8 Cognitive Domains** – Each tested separately with 5 questions per domain.  
- 🧬 **Big Five Personality** – 30 questions based on the OCEAN model (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism).  
- 📊 **Interactive Analysis** – Radar chart for cognitive scores, bar chart for personality, and personalised insights.  
- 💡 **Insights & Growth** – Understand your strengths, weaknesses, and how to improve each skill with real‑life benefits.  
- 🎯 **Training Page** – Curated links to science‑backed games (Sudoku, Dual N‑Back, Tetris…) and guided mindfulness meditation.  
- 🏆 **Leaderboard** – Compare your percentile with other users.  
- 🎨 **Modern UI** – Clean design with sidebar, progress bars, and responsive layout.  
- 🔐 **User Accounts** – Register, log in, and track your progress across all tests.  

---

## 🛠️ Tech Stack

- **Backend:** Flask (Python), SQLite, Flask‑JWT‑Extended, Flask‑CORS  
- **Frontend:** React, Vite, Tailwind CSS, Axios, Chart.js  
- **Deployment:** Ready for Render (backend) + Vercel (frontend)

---

## 📁 Project Structure (simplified)

MindMetrics/
├── backend/
│ ├── app.py
│ ├── config.py
│ ├── models.py
│ ├── requirements.txt
│ ├── data/
│ │ └── domain_questions.py (8 domains × 5 questions)
│ ├── routes/
│ │ ├── auth.py
│ │ ├── test.py (domain test endpoints)
│ │ ├── personality.py
│ │ ├── results.py
│ │ └── leaderboard.py
│ ├── services/
│ │ └── domain_scoring.py
│ ├── utils/
│ │ └── db.py
│ └── instance/ (SQLite database)
└── frontend/
├── src/
│ ├── pages/
│ │ ├── LandingPage.jsx
│ │ ├── Dashboard.jsx (main dashboard with domain cards)
│ │ ├── DomainTestPage.jsx (5‑question test for a single domain)
│ │ ├── FullAssessmentPage.jsx (30‑question personality)
│ │ ├── AnalysisPage.jsx (radar + bar charts)
│ │ ├── InsightsPage.jsx (personalised per‑domain insights)
│ │ ├── TrainingPage.jsx (external training links + mindfulness)
│ │ ├── LeaderboardPage.jsx
│ │ └── ResultPage.jsx
│ ├── components/
│ │ ├── Sidebar.jsx
│ │ ├── DomainTestCard.jsx
│ │ └── ProtectedRoute.jsx
│ ├── context/
│ │ └── AuthContext.jsx
│ └── services/
│ └── api.js
├── package.json
└── vite.config.js

text

------------------------------------------------

## 🧪 How to Run Locally

### Prerequisites

- Python 3.10+ and `pip`
- Node.js 18+ and `npm`
------------------------------------------------


### 1. Clone the repository

```bash
git clone https://github.com/yourusername/mindmetrics.git
cd mindmetrics
2. Backend setup
bash
cd backend
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate
pip install -r requirements.txt
Create a .env file in the backend/ folder (optional – default secrets work for development):

------------------------------------------------

SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-here

------------------------------------------------
3. Frontend setup
------------------------------------------------

Open a new terminal:
cd frontend
npm install
4. Run the application
Backend (first terminal):


------------------------------------------------


cd backend
source venv/bin/activate
python app.py
→ Runs on http://127.0.0.1:5000

------------------------------------------------


Frontend (second terminal):
------------------------------------------------


bash
cd frontend
npm run dev
→ Runs on http://localhost:5173

Visit http://localhost:5173 in your browser.
------------------------------------------------


📝 Quick User Guide
Register or log in.
------------------------------------------------


Dashboard shows all 8 cognitive domain cards and the personality test.

Click a domain card → answer 5 questions (skip allowed) → score stored automatically.

After all 8 domains, overall IQ appears in Analysis and Dashboard.

Take the personality test (30 questions) to see your Big Five profile.

Explore Analysis (charts), Insights (detailed per‑domain advice), and Training (games & mindfulness).

Compare scores on the Leaderboard.
------------------------------------------------


📄 License
MIT – free for educational and personal use. Not a clinical diagnostic tool.

Made with 🧠 for self‑discovery and growth.

------------------------------------------------


This README now accurately reflects the **multi‑domain IQ test, personality test, analysis, insights, training page, leaderboard, and modern UI** – and includes the correct folder structure and installation steps.

