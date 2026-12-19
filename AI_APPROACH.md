\# Crystal People — AI Approach and Future Improvements



\## AI Approach



Crystal People integrates Google Gemini 3.5 Flash Lite through a Vercel serverless API endpoint (`/api/insights`).



When a manager requests AI insights, the application sends the employee's monthly performance ratings (Output Quality, Attendance, and Teamwork) and written feedback to the backend. The backend passes this information to Gemini, which generates four sections:



1\. \*\*Strengths:\*\* Highlights positive performance patterns.

2\. \*\*Areas for Improvement:\*\* Identifies areas that may need attention.

3\. \*\*Suggested Action Plan:\*\* Recommends practical steps for improvement.

4\. \*\*Overall Feedback:\*\* Provides a concise summary of the review.



The AI feature is intended to assist managers in writing constructive, structured feedback. It does not replace managerial judgment or make employment decisions. Managers should review AI-generated suggestions before using them.



\## Future Improvements



\- Add authenticated manager and employee accounts with role-based permissions.

\- Improve AI recommendations using performance trends across multiple months.

\- Allow managers to edit and save AI-generated feedback.

\- Evaluate AI outputs for consistency, relevance, and fairness.

\- Add API rate limiting, monitoring, and stronger data-access controls.

\- Give employees clear visibility into how AI-assisted feedback is used.



\*\*AI Provider:\*\* Google Gemini 3.5 Flash Lite  

\*\*Backend:\*\* Vercel Serverless Function  

\*\*Endpoint:\*\* `/api/insights`

