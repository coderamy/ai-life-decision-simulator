# AI Life Decision Simulator

🔥 **Industry:** Personal Development / Big Decisions

🎯 **What it does:**
- Simulates long-term consequences (5-year & 10-year outcomes)
- Compares multiple options side-by-side
- Provides risk analysis
- Analyzes opportunity costs
- Models emotional vs financial impact

## Tech Stack

- **Frontend:** React 18 + Vite + Framer Motion
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (optional for demo)
- **AI Engine:** Python Flask + OpenAI GPT-4

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB (optional - app works with mock data)

### 1. Frontend Setup

```
bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:3000

### 2. Backend Setup

```
bash
cd backend
npm install
cp .env.example .env
# Edit .env with your settings
npm run dev
```

The backend will run on http://localhost:5000

### 3. AI Engine Setup (Optional - for real AI analysis)

```
bash
cd ai-engine
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
python src/app.py
```

The AI engine will run on http://localhost:5001

## Features

### Decision Input
- Title and detailed description
- Category selection (Career, Finance, Education, Relationship, Health)
- Time horizon (5, 10, or 20 years)
- Compare up to 3 options
- Personal context (income, family status, location, skills)

### AI Analysis Output
1. **Short-Term Impact** (1-2 years)
2. **Long-Term Impact** (5-10 years)
3. **Risk Assessment**
4. **Opportunity Cost**
5. **Recommended Path**
6. **Confidence Score** (0-100%)

### Additional Features
- User authentication (JWT)
- Decision history
- Export analysis to text
- Dark theme with gold accents
- Animated UI with Framer Motion

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/life-decision-simulator
JWT_SECRET=your-secret-key
AI_ENGINE_URL=http://localhost:5001
```

### AI Engine (.env)
```
PORT=5001
OPENAI_API_KEY=your-openai-api-key
```

## Getting an OpenAI API Key

1. Visit https://platform.openai.com
2. Create an account or sign in
3. Go to API Keys section
4. Create a new secret key
5. Add it to your .env file

New users get $5 in free credits!

## Demo Mode

The app works without MongoDB and OpenAI:
- Decisions are stored in localStorage
- Uses mock AI analysis when the AI engine is unavailable

## Architecture

```
ai-life-decision-simulator/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/     # Page components
│   │   ├── context/   # React Context
│   │   ├── services/  # API services
│   │   └── styles/    # CSS styles
│   └── package.json
├── backend/           # Node.js API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   └── package.json
└── ai-engine/         # Python Flask AI
    ├── src/
    │   └── app.py
    └── requirements.txt
```

## License

MIT
