# The Villain Origin Story

A small web app that turns an everyday annoyance into a dramatic, spooky, funny villain origin story using Groq.

## Requirements

- Node.js 18 or newer
- A Groq API key for server-side Groq stories and expressive narration

## Run locally

In PowerShell, from the project directory:

```powershell
Copy-Item .env.example .env
notepad .env
```

Add your Groq key to `.env` and check the settings:

```dotenv
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
PORT=3000
```

Keep the key private. `.env` is ignored by Git and is never served to the browser. Restart the server after changing `.env`.

Start the app:

```powershell
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

Import the GitHub repository into Vercel. The included `vercel.json` serves the root-level site files and deploys the `/api` endpoints as Node.js functions. In the Vercel project settings, add these environment variables for the Production (and Preview, if needed) environment:

- `GROQ_API_KEY` — your Groq API key
- `GROQ_MODEL` — `openai/gpt-oss-120b` (optional; this is the default)

The local `.env` file is ignored by Git and is not uploaded to Vercel. Redeploy after adding or changing environment variables.

## AI stories

The server uses Groq with `openai/gpt-oss-120b` by default. Set `GROQ_MODEL` in `.env` if you want to use another Groq chat model. Both story generation and expressive narration use the server-side `GROQ_API_KEY`; no provider key is entered or saved in browser settings.

If `GROQ_API_KEY` is not configured on the server, the app uses its built-in offline writer and displays an error toast when an AI request fails.

## Expressive narration

Groq narration uses the separate `canopylabs/orpheus-v1-english` text-to-speech model. Before using it, sign in to the same Groq account as your server API key and accept the model terms in the [Orpheus Playground](https://console.groq.com/playground?model=canopylabs/orpheus-v1-english). The server key must be set in `.env` locally or in Vercel's environment settings.

Groq uses the fixed **Troy** narrator; there is no separate voice picker. **Short recap** is fixed and reads one key sentence per chapter to reduce Groq speech characters. Groq speech still uses the server Groq account's quota, and story generation uses Groq chat quota separately. **Device voice** is free and does not use Groq quota. It uses slower pacing, lower pitch, and longer dramatic pauses; the available sound depends on the browser and operating system. Groq narration supports English; other scripts use the device's available voice. Generated Groq audio is cached in memory so replaying the same story in the current page session does not make more speech requests. New stories still use quota.

Orpheus expression is guided with short vocal directions such as `[dramatic]`, `[deadpan]`, `[gravelly whisper]`, and `[building intensity]`. The model cannot guarantee a particular acting performance. See [Groq's Orpheus voice-direction guide](https://console.groq.com/docs/text-to-speech/orpheus).

If Groq returns a rate-limit/quota error, narration falls back to your browser's device voice without asking you to sign in or create another account. Groq errors unrelated to quota also fall back to the device voice.

## Troubleshooting

- **Offline story appears:** Check that `GROQ_API_KEY` is valid and that `GROQ_MODEL` is `openai/gpt-oss-120b`, then restart `npm start`.
- **Speech says terms must be accepted:** Accept the Orpheus model terms in the Playground link above, then try narration again.
- **Speech still fails:** Read the full error shown by the app and confirm `GROQ_API_KEY` is configured in the server or Vercel environment.
- **Port is already in use:** Set `PORT` to a free port in `.env`, restart the server, and open that port in your browser.

Get a Groq API key from [Groq Console](https://console.groq.com/keys).
