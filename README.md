# QueueStorm Investigator

AI-powered support ticket analyzer for digital finance platforms.

## Stack
- Backend: ASP.NET Core 8, SQL Server, Entity Framework Core
- Frontend: React + Vite
- AI: Anthropic Claude (claude-sonnet-4-6)
- Auth: Session-based (no JWT)
- Deploy: Docker + Docker Compose

## Setup

### 1. Clone repo
```bash
git clone https://github.com/yourteam/queuestorm
cd queuestorm
```

### 2. Set environment variable
```bash
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

### 3. Run with Docker
```bash
docker-compose up --build
```

- Backend: http://localhost:8080
- Frontend: http://localhost:3000

## API Endpoints

### GET /health
Returns `{"status":"ok"}`

### POST /analyze-ticket
Accepts ticket JSON, returns structured analysis.

## Safety Logic
- Never asks for PIN, OTP, or password
- Never confirms refunds without authority
- Post-processing safety checks on every Claude response
- Fallback response if Claude API fails
- Prompt injection protection

## AI Model
- Model: claude-sonnet-4-6
- Why: Fast, accurate, good JSON output, fits 30s timeout

## Known Limitations
- Requires ANTHROPIC_API_KEY
- SQL Server takes ~30s to start; backend auto-retries via EF migrations