# KLH Smart Campus - Prototype

This is a minimal prototype for the Smart Campus Ecosystem described in Problem 1A.
It includes:
- Role-based registration/login (Student, Faculty, Admin)
- Lost & Found module with real-time notifications
- Event creation with real-time updates
- Feedback submission
- Club creation
- Simple static frontend served by Express; real-time via Socket.IO

This is a prototype for local testing and demo purposes.

## Requirements
- Node.js 16+ installed

## Quick start (Windows cmd)

1. Open a command window at the project folder:

   cd "c:\Users\jeeva\OneDrive\Desktop\HACKATHON"

2. Install dependencies:

   npm install

3. Start the server:

   npm start

4. Open your browser to http://localhost:4000

## Notes & next steps
- The JWT secret is hard-coded for demo; rotate to env var for production.
- For production hosting use Render / Heroku and a managed DB (MongoDB Atlas or PostgreSQL). SQLite is used here for simplicity.
- Bonus: integrate a domain-specific chatbot (Gemini/LLM), add user avatars, add admin dashboards and role management.

Enjoy testing the prototype. If you want, I can:
- Add Dockerfile + render.yaml for Render deploy
- Replace SQLite with MongoDB Atlas and add deployment steps
- Implement unit tests and CI
