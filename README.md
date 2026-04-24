# 🎙️ Audio Transcriber

A full-stack Next.js application that transcribes audio files using Google Gemini AI.

## Tech Stack

- **Framework**: Next.js 15 (App Router, full-stack)
- **Database**: PostgreSQL
- **Auth**: Better Auth (email/password)
- **Transcription**: Google Gemini 1.5 Flash
- **Deployment**: Railway
- **Styling**: Tailwind CSS

## Admin Credentials

| Field | Value |
|-------|-------|
| Email | admin@transcriber.com |
| Password | Admin@12345 |

## Local Development

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd audio-transcriber

# 2. Install dependencies
npm install

# 3. Copy env file
cp .env.example .env.local

# 4. Fill in your values in .env.local

# 5. Initialize the database
npm run db:init

# 6. Start dev server
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Random secret (min 32 chars) |
| `BETTER_AUTH_URL` | App URL (e.g. https://your-app.railway.app) |
| `GEMINI_API_KEY` | Google Gemini API key |
| `ADMIN_EMAIL` | Admin login email |
| `ADMIN_PASSWORD` | Admin login password |

## Features

- ✅ Secure email/password login
- ✅ Upload audio files (mp3, wav, m4a, ogg)
- ✅ AI transcription via Gemini 1.5 Flash
- ✅ View all transcripts with expand/collapse
- ✅ Copy transcript to clipboard
- ✅ Delete transcripts
- ✅ Fully deployed on Railway
