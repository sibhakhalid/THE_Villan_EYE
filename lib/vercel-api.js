'use strict';

const PROMPTS = require('../prompts.json');
const KEY = process.env.GROQ_API_KEY || '';
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const SPEECH_VOICES = new Set(['autumn', 'diana', 'hannah', 'austin', 'daniel', 'troy']);
const storyHits = new Map();
const speechHits = new Map();

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

function limited(req, bucket, max) {
  const ip = req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || 'unknown';
  const now = Date.now();
  const timestamps = (bucket.get(ip) || []).filter((time) => now - time < 60000);
  timestamps.push(now);
  bucket.set(ip, timestamps);
  return timestamps.length > max;
}

async function readJson(req, maxLength) {
  if (req.body !== undefined) {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    if (raw.length > maxLength) throw new RangeError('Request body is too large');
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > maxLength) throw new RangeError('Request body is too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function providerFailure(res, response, feature) {
  let detail = 'request rejected';
  try {
    const body = await response.json();
    const error = body && body.error;
    if (typeof error === 'string') detail = error;
    else if (error && typeof error.message === 'string') detail = error.message;
  } catch (e) { /* provider did not return JSON */ }
  detail = detail.replace(/gsk_[A-Za-z0-9_-]+/g, '[redacted]').slice(0, 180);
  const status = response.status === 401 ? 401 : response.status === 429 ? 429 : 502;
  return sendJson(res, status, { error: 'Groq ' + feature + ' error ' + response.status + ': ' + detail });
}

async function config(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });
  return sendJson(res, 200, { groq: !!KEY });
}

async function story(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  if (!KEY) return sendJson(res, 503, { error: 'GROQ_API_KEY is not configured in Vercel environment variables' });
  if (limited(req, storyHits, 20)) return sendJson(res, 429, { error: 'Too many requests' });

  let payload;
  try { payload = await readJson(req, 4000); }
  catch (e) { return sendJson(res, e instanceof RangeError ? 413 : 400, { error: e.message }); }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return sendJson(res, 400, { error: 'Invalid story request' });
  const text = String(payload.text || '').trim().slice(0, 200);
  if (!text) return sendJson(res, 400, { error: 'Empty text' });

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.8,
        reasoning_effort: 'low',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: payload.tone && Object.prototype.hasOwnProperty.call(PROMPTS, payload.tone) ? PROMPTS[payload.tone] : PROMPTS.villain },
          { role: 'user', content: 'Topic: "' + text + '"' }
        ]
      })
    });
    if (!response.ok) return providerFailure(res, response, 'story');
    const result = await response.json();
    return sendJson(res, 200, { content: result.choices[0].message.content });
  } catch (e) {
    return sendJson(res, e.name === 'TimeoutError' ? 504 : 502, {
      error: e.name === 'TimeoutError' ? 'Groq story request timed out' : 'Groq story request failed: ' + e.message
    });
  }
}

async function speech(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
  if (!KEY) return sendJson(res, 503, { error: 'GROQ_API_KEY is not configured in Vercel environment variables' });
  if (limited(req, speechHits, 60)) return sendJson(res, 429, { error: 'Too many speech requests' });

  let payload;
  try { payload = await readJson(req, 2000); }
  catch (e) { return sendJson(res, e instanceof RangeError ? 413 : 400, { error: e.message }); }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return sendJson(res, 400, { error: 'Invalid speech request' });
  const text = String(payload.input || '').trim();
  const voice = payload.voice || 'daniel';
  if (!text || text.length > 200) return sendJson(res, 400, { error: 'Speech input must be between 1 and 200 characters' });
  if (!SPEECH_VOICES.has(voice)) return sendJson(res, 400, { error: 'Unsupported narrator voice' });

  try {
    const response = await fetch('https://api.groq.com/openai/v1/audio/speech', {
      method: 'POST',
      signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({
        model: 'canopylabs/orpheus-v1-english',
        voice,
        input: text,
        response_format: 'wav'
      })
    });
    if (!response.ok) return providerFailure(res, response, 'speech');
    const audio = Buffer.from(await response.arrayBuffer());
    res.writeHead(200, { 'Content-Type': 'audio/wav', 'Content-Length': audio.length, 'Cache-Control': 'no-store' });
    return res.end(audio);
  } catch (e) {
    return sendJson(res, e.name === 'TimeoutError' ? 504 : 502, {
      error: e.name === 'TimeoutError' ? 'Groq speech request timed out' : 'Groq speech request failed: ' + e.message
    });
  }
}

module.exports = { config, story, speech };
