# SkillDNA - AI-Powered Skill Assessment & Learning Platform

A comprehensive skill assessment and personalized learning platform powered by Claude AI. SkillDNA helps users discover their unique skill profile and create personalized learning paths tailored to their career goals.

## Features

### 1. **Multi-Step Onboarding**
- Welcome screen with platform overview
- User information collection (name, email)
- Career goal selection with predefined options or custom input
- Comprehensive skill assessment questionnaire

### 2. **AI-Powered Skill Analysis**
- Claude AI analyzes assessment responses
- Identifies skills with proficiency levels (0-5)
- Estimates years of experience for each skill
- Provides confidence scores for accuracy

### 3. **Skill DNA Profile**
- Interactive radar chart visualizing skill distribution
- Categorized skill breakdown (Expert, Advanced, Intermediate, Beginner)
- Overall proficiency score and statistics
- Visual skill progression tracking

### 4. **Skill Dependency Graph**
- Mermaid diagram showing course prerequisites
- Visual representation of learning paths
- Clear progression from foundational to advanced courses

### 5. **Course Management**
- Comprehensive course catalog with filtering
- Difficulty levels (Beginner, Intermediate, Advanced)
- Course duration information
- Progress tracking for enrolled courses
- Course enrollment system

### 6. **AI-Generated Learning Paths**
- Claude AI creates personalized learning plans
- Considers current skills and career goals
- Recommends courses with explanations
- Adaptive to learning availability

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19.2** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **Recharts** - Data visualization library
- **Mermaid** - Diagram rendering
- **Lucide React** - Icon library

### Backend
- **Next.js API Routes** - Serverless backend
- **better-sqlite3** - SQLite database
- **Anthropic Claude API** - AI-powered analysis

### Database
- **SQLite** - Lightweight, file-based database
- Comprehensive schema with users, skills, courses, and progress tracking

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Anthropic API key (get it from https://console.anthropic.com/)

### Installation

1. **Install dependencies**
```bash
pnpm install
```

2. **Set up environment variables**
   - Add `ANTHROPIC_API_KEY` in your project's environment variables
   - Navigate to Settings (top right) → Vars to add the API key

3. **Initialize the database**
```bash
pnpm run dev
```

The database will be initialized automatically on first run. You can manually run the init script:
```bash
node scripts/init-db.js
```

4. **Start the development server**
```bash
pnpm run dev
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout
│   ├── onboarding/              # Onboarding flow
│   ├── dashboard/               # User dashboard
│   ├── courses/                 # Course catalog and details
│   └── api/
│       ├── onboarding/          # Onboarding completion
│       ├── dashboard/           # Dashboard data
│       ├── courses/             # Course management
│       └── learning-paths/      # Learning path generation
│
├── components/
│   ├── onboarding/              # Onboarding components
│   ├── dashboard/               # Dashboard components
│   ├── courses/                 # Course components
│   └── ui/                      # shadcn/ui components
│
├── lib/
│   ├── db.ts                    # Database utilities
│   ├── claude.ts                # Claude AI integration
│   └── utils.ts                 # Helper functions
│
├── scripts/
│   ├── init-db.sql              # Database schema
│   └── init-db.js               # Database initialization
│
└── data.db                      # SQLite database (created on first run)
```

## Key API Endpoints

### Onboarding
- `POST /api/onboarding/complete` - Complete onboarding and save assessment

### Dashboard
- `GET /api/dashboard/user?userId={id}` - Get user profile and skills

### Courses
- `GET /api/courses/list` - Get all courses with filtering
- `GET /api/courses/{id}` - Get course details
- `POST /api/courses/enroll` - Enroll in a course

### Learning Paths
- `POST /api/learning-paths/generate` - Generate AI-powered learning path

## Database Schema

### Key Tables
- **users** - User profiles
- **skills** - Available skills database
- **user_skills** - User's skill proficiency levels
- **courses** - Course catalog
- **user_progress** - Course enrollment and progress
- **learning_paths** - Saved learning path recommendations
- **skill_assessments** - Assessment responses and Claude analysis

## Features in Detail

### Onboarding Flow
Users go through a 5-step process:
1. Welcome introduction
2. Personal information (name, email)
3. Career goal selection
4. Skill assessment questionnaire
5. AI analysis and skill profiling

### Dashboard
Displays:
- Skill DNA radar chart
- Course prerequisite graph
- Quick statistics
- Learning path generator

### Course Catalog
- Browse all available courses
- Filter by category and difficulty
- View course details
- Enroll in courses
- Track progress

### Learning Path Generation
- User inputs career goal
- Claude AI analyzes current skills
- Generates personalized course recommendations
- Saves path for future reference

## Claude AI Integration

### Skill Assessment Analysis
- Converts free-form answers to structured skill data
- Estimates proficiency levels
- Calculates experience duration
- Provides confidence metrics

### Learning Path Generation
- Considers career goals and current skills
- Recommends courses in logical progression
- Provides reasoning for each recommendation
- Adapts to available learning time

## Performance Optimizations

- Radar chart renders only when data is available
- API responses include necessary data to reduce N+1 queries
- User ID stored in sessionStorage for fast access
- Mermaid diagrams cached and rendered on demand

## Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variable `ANTHROPIC_API_KEY`
4. Deploy!

The SQLite database will persist in the Vercel deployment with proper configuration.

## Future Enhancements

- Video course content integration
- Quiz and assessment modules
- Discussion forums
- Achievement badges
- Skill community comparisons
- Mobile app
- Real-time progress tracking
- Advanced analytics

## Support

For questions or issues, please open an issue or contact support.

## License

MIT
