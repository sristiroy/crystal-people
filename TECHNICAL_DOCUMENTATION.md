\# Crystal People — Technical Documentation



\## 1. Project Overview



Crystal People is a web-based employee performance management prototype designed to simplify monthly performance reviews and provide employees with transparent access to their feedback.



The application supports 20 demo employees across multiple departments.



\## 2. Technology Stack



\- Frontend: React 19, Vite, Tailwind CSS

\- Database: Supabase (PostgreSQL)

\- AI Integration: Google Gemini 3.5 Flash Lite API

\- Backend: Vercel serverless function

\- Charts and Icons: Recharts, Lucide React

\- Deployment: Vercel

\- Version Control: Git and GitHub



\## 3. Core Features



Manager Workspace:

\- View employee directory and team performance statistics.

\- Submit monthly ratings from 1–5 for output quality, attendance, and teamwork.

\- Add written feedback.

\- View employee performance rankings and team averages.

\- Generate AI-assisted performance insights.



Employee Workspace:

\- View individual monthly performance scores.

\- Access manager comments and feedback history.

\- Review performance across assessment categories.



\## 4. Database Design



The application uses two primary Supabase tables:



\- employees: Stores employee IDs, names, email addresses, and departments.

\- reviews: Stores employee IDs, review months, performance ratings, manager comments, and timestamps.



Each employee can have a monthly review record.



\## 5. AI Integration



Google Gemini 3.5 Flash Lite is integrated through the /api/insights Vercel serverless endpoint.



The application sends employee review ratings and manager comments to the backend. Gemini generates four sections:



1\. Strengths

2\. Areas for Improvement

3\. Suggested Action Plan

4\. Overall Feedback



AI suggestions are advisory and require manager review. The system does not use AI to make employment decisions.



\## 6. Security and Future Improvements



This prototype uses a demonstration role switcher rather than authenticated user accounts. Its permissive database policies are intended for demonstration only.



Future improvements include:

\- Supabase Authentication and role-based access control.

\- Employee-specific database access policies.

\- Input validation, API rate limiting, and monitoring.

\- Historical performance trend analysis.

\- More comprehensive AI evaluation and human oversight.



\## 7. Project Links



\- Live Application: https://crystal-people-liard.vercel.app/

\- GitHub Repository: https://github.com/sristiroy/crystal-people



Project: Crystal People — Employee Performance Management Prototype

