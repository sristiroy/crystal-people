
# Crystal People

An employee performance management application with manager and employee workspaces.

## Features

- Manager dashboard with team overview and review completion.
- Employee directory with monthly performance reviews.
- Performance ratings for output quality, attendance, and teamwork.
- Employee performance history and feedback timeline.
- Team performance charts and employee rankings.
- AI-powered performance insights using Google Gemini.

## Technology Stack

- React and Vite
- Supabase (PostgreSQL)
- Google Gemini API
- Recharts
- Tailwind CSS
- Vercel

## Run Locally

```bash
npm install
npm run dev
```

Configure the required environment variables in `.env` and `.env.local`. Never commit API keys or secrets.

## AI Insights

Gemini generates advisory feedback based on review ratings and manager comments. Suggestions are intended to support constructive feedback, not make employment decisions.

## Demo Security Note

This project uses demo data and simplified role switching. Production deployment should implement Supabase authentication, role-based access controls, and employee-specific Row Level Security policies.
