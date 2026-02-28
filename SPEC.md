# AI Life Decision Simulator - Specification Document

## 1. Project Overview

**Project Name:** AI Life Decision Simulator  
**Type:** Full-stack Web Application (MERN + Python AI)  
**Core Functionality:** An intelligent decision-making assistant that simulates long-term consequences of life choices, analyzes risks, opportunity costs, and provides unbiased recommendations with confidence scores.  
**Target Users:** Individuals facing major life decisions (career changes, financial investments, relationship choices, education decisions, etc.)

---

## 2. Architecture

### Tech Stack
- **Frontend:** React 18 with Vite, React Router, Context API
- **Backend:** Node.js + Express.js
- **Database:** MongoDB with Mongoose ODM
- **AI/ML Engine:** Python Flask API with OpenAI GPT integration
- **Authentication:** JWT tokens

### Project Structure
```
ai-life-decision-simulator/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React Context
│   │   ├── services/         # API services
│   │   ├── hooks/            # Custom hooks
│   │   └── styles/           # CSS files
│   └── package.json
├── backend/                  # Node.js API
│   ├── src/
│   │   ├── controllers/      # Route controllers
│   │   ├── models/            # MongoDB models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Auth middleware
│   │   └── config/            # Configuration
│   └── package.json
└── ai-engine/                 # Python Flask AI engine
    ├── src/
    │   ├── routes/            # AI endpoints
    │   ├── services/          # AI processing logic
    │   └── utils/             # Helper utilities
    └── requirements.txt
```

---

## 3. UI/UX Specification

### Color Palette
- **Primary:** `#0D1B2A` (Deep Navy)
- **Secondary:** `#1B263B` (Dark Slate)
- **Accent:** `#E0A458` (Warm Gold)
- **Success:** `#2ECC71` (Emerald Green)
- **Warning:** `#F39C12` (Amber)
- **Danger:** `#E74C3C` (Coral Red)
- **Text Primary:** `#FFFFFF`
- **Text Secondary:** `#A0AEC0`
- **Background:** `#0D1B2A`
- **Card Background:** `#1B263B`

### Typography
- **Headings:** 'Playfair Display', serif
- **Body:** 'Inter', sans-serif
- **Monospace:** 'JetBrains Mono', monospace

### Font Sizes
- H1: 3rem (48px)
- H2: 2.25rem (36px)
- H3: 1.5rem (24px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)

### Spacing System
- Base unit: 8px
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

### Layout
- **Max Width:** 1200px
- **Responsive Breakpoints:**
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Border Radius:** 12px (cards), 8px (buttons), 4px (inputs)

### Visual Effects
- **Card Shadow:** `0 4px 20px rgba(0, 0, 0, 0.3)`
- **Hover Shadow:** `0 8px 30px rgba(224, 164, 88, 0.2)`
- **Transitions:** 0.3s ease-in-out
- **Glassmorphism:** `backdrop-filter: blur(10px)` on cards
- **Gradient Accent:** `linear-gradient(135deg, #E0A458 0%, #F39C12 100%)`

---

## 4. Pages & Components

### Pages

#### 1. Landing Page (`/`)
- Hero section with animated title
- Tagline: "Make Smarter Life Decisions"
- CTA buttons: "Get Started" and "Learn More"
- Features preview (3 cards)
- Testimonials section

#### 2. Home/Dashboard (`/dashboard`)
- Welcome message with user's name
- Quick stats (total decisions, active scenarios)
- Recent decisions list
- Quick action buttons

#### 3. New Decision Page (`/new-decision`)
- Decision input form
- Context/lifestyle factors selector
- Time horizon selector (5 years, 10 years)
- Compare options feature (up to 3 options)
- Submit button

#### 4. Decision Results Page (`/decision/:id`)
- Decision summary
- AI Analysis cards:
  - Short-Term Impact
  - Long-Term Impact
  - Risk Assessment
  - Opportunity Cost
  - Recommended Path
  - Confidence Score (animated circular progress)
- Option comparison chart
- Save/Export buttons

#### 5. History Page (`/history`)
- Filterable list of past decisions
- Search functionality
- Sort by date/confidence
- Click to view details

#### 6. Settings Page (`/settings`)
- API key configuration
- Theme toggle (future)
- Data export/import

### Components

1. **Navbar**
   - Logo
   - Navigation links
   - User avatar dropdown

2. **DecisionCard**
   - Title, date, confidence score
   - Status badge
   - Quick actions

3. **AnalysisCard**
   - Icon, title, content
   - Color-coded severity

4. **ConfidenceMeter**
   - Animated circular progress
   - Percentage display

5. **OptionComparator**
   - Side-by-side option comparison
   - Scoring visualization

6. **LoadingSpinner**
   - Animated loading state

7. **Toast Notifications**
   - Success/error/info messages

---

## 5. Functionality Specification

### Core Features

#### Decision Input
- Title (required, max 100 chars)
- Description (required, max 1000 chars)
- Category: Career, Finance, Education, Relationship, Health, Other
- Time horizon: 5 years, 10 years, 20 years
- Lifestyle factors: Current income, Family status, Location, Skills
- Options: 1-3 options per decision

#### AI Analysis Engine (Python)
- Integration with OpenAI GPT-4 API
- Prompt engineering for structured output
- Analysis categories:
  - Short-Term Impact (1-2 years)
  - Long-Term Impact (5-10 years)
  - Risk Assessment (High/Medium/Low with factors)
  - Opportunity Cost (what you're giving up)
  - Recommended Path (with reasoning)
  - Confidence Score (0-100%)

#### Data Persistence
- MongoDB collections:
  - Users
  - Decisions
  - Analysis Results
  - History

#### Authentication
- JWT-based authentication
- Register/Login endpoints
- Protected routes

### User Interactions
1. User registers/logs in
2. User creates a new decision with context
3. User submits decision for AI analysis
4. Loading state while Python AI processes
5. Results displayed with animations
6. User can save, compare, or export decisions

### Edge Cases
- Empty input validation
- API rate limiting
- AI timeout handling (30s max)
- Network error recovery
- Invalid API key handling

---

## 6. API Endpoints

### Backend (Express)
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

POST   /api/decisions
GET    /api/decisions
GET    /api/decisions/:id
DELETE /api/decisions/:id

GET    /api/analysis/:decisionId
```

### AI Engine (Flask)
```
POST   /api/analyze
POST   /api/compare
GET    /health
```

---

## 7. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with gold accents applied consistently
- [ ] Playfair Display font for headings, Inter for body
- [ ] Cards have glassmorphism effect
- [ ] Smooth hover transitions on interactive elements
- [ ] Confidence meter animates on load
- [ ] Responsive layout works on mobile/tablet/desktop

### Functional Checkpoints
- [ ] User can register and login
- [ ] User can create a new decision
- [ ] User receives AI analysis within 30 seconds
- [ ] All 6 analysis categories display correctly
- [ ] Confidence score shows animated percentage
- [ ] Decision history is saved and retrievable
- [ ] Error handling shows user-friendly messages

### Technical Checkpoints
- [ ] Frontend builds without errors
- [ ] Backend connects to MongoDB
- [ ] Python AI engine communicates with frontend
- [ ] JWT authentication works correctly
- [ ] API responses are properly structured
