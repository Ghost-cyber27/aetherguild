# AetherGuild

An RPG-gamified freelancing platform built for tech developers and clients in Nigeria. AetherGuild replaces the usual cold job-board grind with automated skill assessments, guild rankings, and quest-based project workflows.

## Features

- Automated Onboarding & Assessment Engine: Evaluates incoming developers and assigns them an initial guild rank based on verified skills rather than just self-reported resumes.
- RPG Ranking & Progression System: Earn XP, complete quests (client projects), and climb tiers as you deliver verified work.
- Client Quest Board: Post project briefs with clear scope, milestones, and required developer ranks.
- Developer Profiles: Showcase your current rank, completed quests, verified tech stack, and client ratings.
- Milestone & Delivery Workflow: Structured tracking from quest acceptance through review and completion.

## Tech Stack

- Frontend: [e.g., Next.js / React / TypeScript / Tailwind CSS]
- Backend: [e.g., Python / FastAPI]
- Database & Auth: [e.g., Supabase / PostgreSQL]
- Deployment & Infra: [e.g., Render]

## Project Structure

aetherguild/
├── frontend/          # Landing page, dashboard, and assessment UI
├── docs/              # Architecture notes and specs
├── .env.example       # Environment variable template
└── README.md

backend/               # API, ranking logic, and assessment engine

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+ (if running the backend locally)
- Git
- A Supabase / PostgreSQL instance (or local Docker setup)

### Installation

1. Clone the repository:
   git clone https://github.com/Ghost-cyber27/aetherguild.git
   cd aetherguild

2. Set up environment variables:
   cp .env.example .env
   Open .env and fill in your database URL, API keys, and auth secrets.

3. Install frontend dependencies:
   cd frontend
   npm install

4. Install backend dependencies (if applicable):
   cd ../backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt

### Running Locally

Start the backend:
   uvicorn main:app --reload

Start the frontend:
   npm run dev

Visit http://localhost:3000 in your browser.

## Environment Variables

Replace these placeholders in your .env file:

- DATABASE_URL=your_postgres_connection_string
- NEXT_PUBLIC_API_URL=http://localhost:8000
- NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
- NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

## Roadmap

- [x] Initial freelancer landing page
- [x] Onboarding assessment engine
- [ ] Full client quest creation and escrow workflow
- [ ] Automated rank recalculation and seasonal leaderboards
- [ ] Public developer guild profiles

## Contributing

Contributions, bug reports, and feature ideas are welcome.

1. Fork the repository.
2. Create a feature branch: git checkout -b feature/your-feature-name
3. Commit your changes: git commit -m "Add your feature"
4. Push to the branch: git push origin feature/your-feature-name
5. Open a pull request.

## License

[MIT / Proprietary - specify your license here]

## Author

Isaac Nache Lekwot (Ghost-cyber27)
DivisionOne
