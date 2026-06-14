# 🎮 VitalPath AI — Retro 80s Health Intelligence System

> Built for **ArcNight 2026** · Microsoft Innovations Club · VIT Chennai · Team: **Naanga Naalu Peru**

---

## 🕹️ What Is This?

VitalPath AI is an AI-powered health platform with a **retro 80s arcade game aesthetic**. Upload medical reports, validate health goals, explore future health simulations, and get personalized nutrition plans — all powered by **Google Gemini AI**.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + Custom Retro CSS |
| Auth | Firebase Authentication |
| Database | Firebase Firestore |
| AI | Google Gemini 1.5 Flash API |
| Charts | Recharts |
| Deployment | Vercel |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page (retro hero)
│   ├── login/page.tsx        # Login page
│   ├── register/page.tsx     # Register page
│   ├── dashboard/page.tsx    # Health dashboard
│   ├── upload/page.tsx       # Medical report upload + AI analysis
│   ├── goal-analysis/page.tsx # Goal validation with AI
│   ├── future-paths/page.tsx  # 3 health path simulations
│   ├── nutrition/page.tsx     # AI meal planner
│   ├── chat/page.tsx          # Gemini AI health chat
│   ├── leaderboard/page.tsx   # Friend health score rankings
│   ├── profile/page.tsx       # User profile + badges
│   └── api/                   # Next.js API routes
│       ├── analyze/route.ts   # Report analysis
│       ├── chat/route.ts      # AI chat
│       ├── goal-validate/route.ts
│       └── nutrition/route.ts
├── components/
│   ├── Navbar.tsx
│   ├── VitalScoreRing.tsx     # Animated score ring
│   ├── HealthBar.tsx          # Retro health progress bars
│   ├── RetroCard.tsx
│   └── RetroLoader.tsx        # Loading screen
└── lib/
    ├── firebase.ts            # Firebase config
    ├── gemini.ts              # Gemini AI functions
    └── auth-context.tsx       # Auth context provider
```

---

## ⚙️ Setup Instructions (VS Code)

### Prerequisites
- Node.js v18+ 
- npm or yarn
- VS Code

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
# Get from Google AI Studio: https://aistudio.google.com
GEMINI_API_KEY=your_gemini_api_key_here

# Get from Firebase Console: https://console.firebase.google.com
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open: **http://localhost:3000**

### Step 4: Build for Production
```bash
npm run build
npm start
```

---

## 🔑 Getting API Keys

### Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy to `GEMINI_API_KEY` in `.env.local`

### Firebase Setup
1. Go to https://console.firebase.google.com
2. Create new project
3. Enable **Authentication** → Email/Password + Google
4. Create **Firestore Database**
5. Go to Project Settings → Your Apps → Web App
6. Copy the config values to `.env.local`

---

## 🎮 Features

| Feature | Status |
|---------|--------|
| 🏠 Landing Page (Retro Hero) | ✅ |
| 🔐 Login / Register (Firebase) | ✅ |
| 📊 Health Dashboard | ✅ |
| 📄 Medical Report Upload + AI Analysis | ✅ |
| 🎯 Goal Validation (Gemini) | ✅ |
| 📈 Future Health Paths Simulation | ✅ |
| 🥗 AI Nutrition Planner | ✅ |
| 💬 AI Health Chat (Gemini) | ✅ |
| 🏆 Friends Leaderboard | ✅ |
| 👤 Player Profile + Badges | ✅ |
| 📱 Responsive Mobile Design | ✅ |

---

## 🎨 Design Theme

Full **Retro 80s Arcade** aesthetic:
- CRT scanlines overlay
- Neon green/cyan/pink glow effects
- `Press Start 2P` pixel font
- `Orbitron` display font
- `Share Tech Mono` body font
- Pixel-art style progress bars
- Glitch animations
- Cyber grid background

---

## 🤝 Team

**Naanga Naalu Peru** — VIT Chennai
Built for ArcNight 2026 · Microsoft Innovations Club

---

## ⚠️ Disclaimer

VitalPath AI is for informational and educational purposes only. Always consult a licensed medical professional for health decisions.
