# PlantGuard AI 🌿

**Smart Plant Disease Prediction & Crop Health Assistant**

PlantGuard AI is a comprehensive full-stack application designed to predict plant diseases using advanced Deep Learning models (simulated via the Gemini Vision API). The project features a premium, startup-level UI/UX built for a Final Year Major Machine Learning Project.

## Architecture

- **Frontend:** React.js + Vite, TailwindCSS (v4), Framer Motion, Recharts.
- **Backend:** FastAPI, Google GenAI SDK.
- **AI Core:** Gemini 2.5 Flash for Vision and Chatbot capabilities.

## Features

1. **Disease Detection Module:** Simulated CNN pipeline with Grad-CAM heatmap visuals.
2. **Dashboard Analytics:** Recharts-powered graphs showing training accuracy and disease distribution.
3. **AI Chatbot:** Gemini-powered agriculture assistant.
4. **Dark/Neon Theme:** Glassmorphism and modern UI elements.

## Getting Started

### Prerequisites
- Node.js (v20+)
- Python (3.10+)

### 1. Setup Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env # Add your GEMINI_API_KEY
uvicorn main:app --reload
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

Navigate to `http://localhost:5173` to view the application.

## Acknowledgements
- UI/UX inspired by modern AI startups.
- Powered by Google Gemini.
