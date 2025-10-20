
# Social Support Portal (Front-end Case Study)

A multi-step application wizard with AI assistance.

## Tech
Vite + React + TypeScript + Material UI + React Hook Form + Context API + Axios + React-i18next + React Router

Server: Node + Express + Axios (proxy to OpenAI)

## Run locally

```bash
# Terminal 1
cd server
npm install
cp .env.example .env
# put your OPENAI_API_KEY in .env
npm run dev

# Terminal 2
cd ../frontend
npm install
npm run dev
```

Open http://localhost:5173

## Features
- 3-step wizard with progress bar
- English/Arabic (RTL)
- Accessibility basics (ARIA, keyboard)
- LocalStorage persistence
- AI "Help Me Write" (OpenAI Chat Completions)
- Mock submit endpoint

## Notes
- This project calls the OpenAI API from a local Express server to keep your API key secure.
