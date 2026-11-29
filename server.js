// Tiny dependency-free server: serves the site and calls Groq using the key in .env,
// so the key never reaches the browser. Needs Node 18+.  Run: npm start
const http = require('http'), fs = require('fs'), path = require('path');

// minimal .env loader
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) { /* no .env file */ }

const KEY = process.env.GROQ_API_KEY || '';
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const PORT = +process.env.PORT || 3000;
const PROMPTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8'));

// only these files are public (so .env can never be downloaded)
const PUBLIC = { '/': 'index.html', '/index.html': 'index.html', '/style.css': 'style.css', '/script.js': 'script.js', '/prompts.json': 'prompts.json' };
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json' };
const SPEECH_VOICES = new Set(['autumn', 'diana', 'hannah', 'austin', 'daniel', 'troy']);

const hits = new Map(); // naive per-IP limit: 20 stories / minute
const speechHits = new Map();
function limited(ip, bucket, max) {
  const now = Date.now(), arr = (bucket.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now); bucket.set(ip, arr); return arr.length > max;
}
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
async function providerFailure(res, response, feature) {
  let detail = 'request rejected';
  try {
    const body = await response.json();
    const error = body && body.error;
    if (typeof error === 'string') detail = error;
    else if (error && typeof error.message === 'string') detail = error.message;
  } catch (e) { /* provider did not return JSON */ }
  detail = detail.replace(/gsk_[A-Za-z0-9_-]+/g, '[redacted]').slice(0, 180);
  const code = response.status === 401 ? 401 : response.status === 429 ? 429 : 502;
  return send(res, code, { error: 'Groq ' + feature + ' error ' + response.status + ': ' + detail });
}

http.createServer(async (req, res) => {
  const url = req.url.split('?')[0];
  if (req.method === 'GET' && url === '/api/config') return send(res, 200, { groq: !!KEY });
  if (req.method === 'POST' && url === '/api/speech') {
    if (!KEY) return send(res, 503, { error: 'GROQ_API_KEY missing in .env' });
    if (limited(req.socket.remoteAddress, speechHits, 60)) return send(res, 429, { error: 'Too many speech requests' });
    let body = ''; req.on('data', (c) => { body += c; if (body.length > 2000) req.destroy(); });
    req.on('end', async () => {
      try {
        const { input, voice } = JSON.parse(body);
        const text = String(input || '').trim();
        if (!text || text.length > 200) return send(res, 400, { error: 'Speech input must be between 1 and 200 characters' });
        const narrator = voice || 'daniel';
        if (!SPEECH_VOICES.has(narrator)) return send(res, 400, { error: 'Unsupported narrator voice' });
        const r = await fetch('https://api.groq.com/openai/v1/audio/speech', {
          method: 'POST', signal: AbortSignal.timeout(30000),
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
          body: JSON.stringify({ model: 'canopylabs/orpheus-v1-english', voice: narrator, input: text, response_format: 'wav' })
        });
        if (!r.ok) return providerFailure(res, r, 'speech');
        const audio = Buffer.from(await r.arrayBuffer());
        res.writeHead(200, { 'Content-Type': 'audio/wav', 'Content-Length': audio.length });
        res.end(audio);
      } catch (e) { send(res, e.name === 'TimeoutError' ? 504 : 502, { error: e.name === 'TimeoutError' ? 'Groq speech request timed out' : 'Groq speech request failed: ' + e.message }); }
    });
    return;
  }
  if (req.method === 'POST' && url === '/api/story') {
    if (!KEY) return send(res, 503, { error: 'GROQ_API_KEY missing in .env' });
    if (limited(req.socket.remoteAddress, hits, 20)) return send(res, 429, { error: 'Too many requests' });
    let body = ''; req.on('data', (c) => { body += c; if (body.length > 4000) req.destroy(); });
    req.on('end', async () => {
      try {
        const { text, tone } = JSON.parse(body);
        const t = String(text || '').trim().slice(0, 200);
        if (!t) return send(res, 400, { error: 'Empty text' });
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST', signal: AbortSignal.timeout(30000),
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
          body: JSON.stringify({ model: MODEL, temperature: 0.8, reasoning_effort: 'low', response_format: { type: 'json_object' },
            messages: [{ role: 'system', content: tone && Object.prototype.hasOwnProperty.call(PROMPTS, tone) ? PROMPTS[tone] : PROMPTS.villain }, { role: 'user', content: 'Topic: "' + t + '"' }] })
        });
        if (!r.ok) return providerFailure(res, r, 'story');
        const j = await r.json();
        send(res, 200, { content: j.choices[0].message.content });
      } catch (e) { send(res, e.name === 'TimeoutError' ? 504 : 502, { error: e.name === 'TimeoutError' ? 'Groq story request timed out' : 'Groq story request failed: ' + e.message }); }
    });
    return;
  }
  if (req.method === 'GET' && PUBLIC[url]) {
    const f = PUBLIC[url];
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] });
    return fs.createReadStream(path.join(__dirname, f)).pipe(res);
  }
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Villain site: http://localhost:' + PORT + (KEY ? '  (Groq key loaded)' : '  (no GROQ_API_KEY in .env: offline writer only)')));
