# PaisaWapas

Speak. Search. Recover.

PaisaWapas is a multilingual voice-first financial recovery assistant that helps Indian citizens discover potential unclaimed assets such as dormant bank deposits, forgotten fixed deposits, insurance proceeds, and mutual fund investments.

## Problem

Many Indian citizens have money locked in:

- Dormant bank accounts
- Forgotten fixed deposits
- Unclaimed insurance policies
- Unclaimed mutual fund investments

Current recovery processes are fragmented and difficult to navigate, especially for users who are not comfortable with English or digital platforms.

## Solution

PaisaWapas provides a voice-first experience that allows users to:

1. Provide information using voice input
2. Validate identity information
3. Search recovery sources
4. View recovery opportunities
5. Receive claim-readiness guidance

## Current Prototype Features

- User information collection
- PAN capture
- Bank and branch capture
- Recovery opportunity results screen
- Dockerized deployment
- No API keys required

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Docker
- Docker Compose

## Run Locally

### Using Docker

```bash
docker compose up
```

Open:

```text
http://localhost:3000
```

### Using Node.js

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## No Secrets Required

The application starts successfully without:

- OpenAI API keys
- Google API keys
- Gemini API keys
- Any external credentials

This ensures judges can run the project immediately.

## Repository

GitHub:

https://github.com/ndharadhar/paisawapas

## Future Roadmap

- Real-time voice capture
- English, Hindi and Marathi support
- Multiple-bank search
- Legal-heir workflows
- Recovery source integrations
- End-to-end claim assistance

## Team

Nitin Dharadhar