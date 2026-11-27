# The Villain Origin Story

A small web app that turns an everyday annoyance into a dramatic, spooky, funny villain origin story. Stories can be generated with Groq or Google Gemini; expressive Groq narration is also available.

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

The server uses Groq with `openai/gpt-oss-120b` by default. Set `GROQ_MODEL` in `.env` if you want to use another Groq chat model. You can also add a Gemini or Groq key from the gear button in the app; a key entered there is saved in browser storage and sent directly to that provider.

If no working AI key is available, the app uses its built-in offline writer and displays an error toast when an AI request fails.

## Expressive narration

Groq narration uses the separate `canopylabs/orpheus-v1-english` text-to-speech model. Before using it, sign in to the same Groq account as your API key and accept the model terms in the [Orpheus Playground](https://console.groq.com/playground?model=canopylabs/orpheus-v1-english). The narration key must be in the server's `.env`; a key entered only in the browser settings cannot be used for server-side speech.

Choose a narrator voice, engine, and length from the gear settings. **Diana** is the default dramatic voice when no narrator choice is saved; **Austin** is another characterful option. **Short recap** reads one key sentence per chapter, reducing Groq speech characters and requests; **Full story** reads every chapter and uses more quota while giving the story more room to build. **Device voice** is free and does not use Groq quota. Groq narration supports English; other scripts use the device's available voice. Generated Groq audio is cached in memory so replaying the same story in the current page session does not make more speech requests. New stories still use quota.

Orpheus expression is guided with short vocal directions such as `[dramatic]`, `[deadpan]`, `[gravelly whisper]`, and `[building intensity]`. If the voice still sounds flat, try a different narrator: the voices respond differently to directions, and the model cannot guarantee a particular acting performance. See [Groq's Orpheus voice-direction guide](https://console.groq.com/docs/text-to-speech/orpheus).

If Groq returns a rate-limit/quota error, the app tries Puter TTS for the remaining narration. Puter.js is loaded only when needed; it sends the narration text to Puter and may ask you to sign in. Puter gives each account a free monthly allowance, but it is not unlimited; users may need to upgrade after using it. See [Puter's TTS documentation](https://docs.puter.com/AI/txt2speech/) and [User-Pays Model](https://docs.puter.com/user-pays-model/). If Puter is unavailable or fails, narration falls back to your browser's device voice. Groq errors unrelated to quota go directly to the device voice.

## Troubleshooting

- **Offline story appears:** Check that `GROQ_API_KEY` is valid and that `GROQ_MODEL` is `openai/gpt-oss-120b`, then restart `npm start`.
- **Speech says terms must be accepted:** Accept the Orpheus model terms in the Playground link above, then try narration again.
- **Speech still fails:** Read the full error shown by the app. A browser-only API key does not enable Groq speech; put the key in `.env`.
- **Port is already in use:** Set `PORT` to a free port in `.env`, restart the server, and open that port in your browser.

Get a Groq API key from [Groq Console](https://console.groq.com/keys).
