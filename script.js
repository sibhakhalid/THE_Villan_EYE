(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- OFFLINE WRITER (used when no AI key is set or the AI call fails) ---------- */
  const ADJ = ['Crimson', 'Merciless', 'Midnight', 'Petty', 'Eternal', 'Unforgiving', 'Velvet', 'Cursed', 'Gloriously Offended', 'Unhinged'];
  const NOUN = ['Avenger', 'Overlord', 'Menace', 'Phantom', 'Warlord', 'Emperor', 'Reaper', 'Mastermind', 'Nemesis', 'Grudge-Keeper'];
  const ABSURD = ['Gravy', 'Doom', 'Spatula', 'Thunderpants', 'Moist', 'Kazoo', 'Nacho', 'Sprocket', 'Wobble', 'Gargoyle'];
  const ANIMALS = ['goose', 'raccoon', 'pigeon', 'llama', 'flamingo', 'crab', 'owl', 'badger', 'possum', 'seagull'];
  const CITIES = ['Paris', 'Lahore', 'Tokyo', 'Cairo', 'Reykjavik', 'Toronto', 'Nairobi', 'Lima', 'Oslo', 'Mumbai'];
  const FOODS = ['pickle', 'waffle', 'meatball', 'croissant', 'noodle', 'samosa', 'pancake', 'dumpling'];

  const TITLES = [
    (W) => W + ' the Merciless', (W) => 'Lord of ' + W, (W) => 'The ' + pick(ADJ) + ' ' + W, (W) => 'Baron Von ' + W,
    (W) => 'Captain ' + W + '-Doom', (W) => 'Dr. ' + pick(ABSURD) + ', Destroyer of ' + W, (W) => 'Archduke ' + W + ' the Unbothered',
    () => 'The ' + pick(ADJ) + ' ' + pick(NOUN), () => pick(ABSURD) + ' the ' + pick(NOUN), () => 'Lady ' + pick(ABSURD) + ', ' + pick(ADJ) + ' ' + pick(NOUN)
  ];
  const OPEN_ANY = [
    'It began with a phrase that would shake the nation: {raw}.',
    'Scientists still cannot explain what happened next. All they have is the evidence: {raw}.',
    'The prophecy said a hero would rise. It never mentioned {raw}. You rose anyway, but angrier.',
    'At exactly 3:14 AM, the universe dealt you {raw}. It did not even say sorry.',
    'Some people are born great. You were born slightly moist, and then came {raw}.',
    'Nobody warned you about {raw}. No memo. No sign. Only betrayal and one very confused {animal}.',
    'The incident was known only as {raw}. It would later be taught in villain schools.',
    'Deep in {city}, an ancient bell rang {n} times. That is how the world learned about {raw}.'
  ];
  const OPEN_P = [
    'It was a perfectly boring Tuesday, until {p}.',
    'The universe had exactly one job, and instead {p}.',
    'Historians will record the exact moment: {p}.',
    'You were a genuinely nice person. Then {p}.',
    'Somewhere, a violin began to play as {p}.',
    'The sky turned blood red the day {p}.'
  ];
  const OPEN_Q = [
    'You dared to ask the universe {raw} and received only a dial tone and a smug {animal}.',
    'You asked {raw} out loud. Silence answered. Then the silence smirked.',
    'The question haunted you: {raw} Nobody answered. Not even the {animal}, and it knew.'
  ];
  const ESC = [
    'You did not scream. You simply stood there while a {animal} ran across the room, sensing the power shift.',
    'Lightning struck a nearby {food}. It was not a coincidence. Nothing is a coincidence anymore.',
    'You stared into the distance for {n} seconds. A choir of {animal}s began humming a funeral march.',
    'A single tear rolled down your cheek, hit the floor and instantly became a tiny, furious {animal}.',
    'You laughed so evilly that a stranger in {city} dropped his {food} and whispered, "Not again."',
    'Your shadow stood up, looked at you and said, "Finally."',
    'The wind picked up. There was no window. The wind came from WITHIN.',
    'Reality hiccuped. For {n} milliseconds, every clock on Earth agreed you were right.'
  ];
  const TRAIN = [
    'You vanished for {n} days into a volcano lair, training with a retired {animal} who knew too much.',
    'You built a secret lair under a {food} shop in {city}. The staff still think you are a very intense regular.',
    'You mastered forbidden arts: the dramatic pause, the passive-aggressive thank-you and the legendary Slow Clap of Doom.',
    'You forged a cape from {n} stolen throw pillows. It is warm, and gravely terrifying.',
    'You trained with a {animal} named Gary, who believes in you and also owes you money.',
    'You wrote a manifesto of {n} pages titled {raw} and Why I Am Like This. Even your cat refused to review it.',
    'You studied ancient scrolls, found nothing useful, and wrote your own: "Revenge for Beginners, Volume {n}."'
  ];
  const END = [
    'Now the world trembles. Mostly out of confusion, but also a little respect.',
    'Since that day, whenever anyone says {raw}, thunder shakes {city}, a {animal} faints and you smile.',
    'You vowed it would never happen again. Then you vowed to hold a grudge for {n} years. Both vows are being honored with enthusiasm.',
    'That is how an ordinary person became a legend, a menace and the subject of five documentaries in {city}.',
    'The old you is gone. In its place stands a villain with a dramatic cape, a questionable laugh and a loyalty card for {food}s.',
    'A villain was born that day. One small apology could have stopped it. It never came, and now the council of {animal}s has convened.'
  ];
  const PERSONALITY = [
    'Terrifyingly calm, theatrically petty. Holds grudges in alphabetical order and has never let a "no worries" go unpunished.',
    'A chaos gremlin in an expensive cape. Cries at commercials, plots through the tears and wins anyway.',
    'Smiles like a sunrise, schemes like a midnight storm. Extremely polite, right up until the third offense.',
    'Runs on spite, snacks and dramatic pauses. Their sighs have been measured on the Richter scale.',
    'Mysterious, magnetic and exhausting. Treats every inconvenience as Shakespearean tragedy and takes notes for the sequel.',
    'Pathologically dramatic. Cannot enter a room without wind, lighting changes and at least one unnecessary gasp.',
    'A sleep-deprived genius with the emotional range of a soap opera and the revenge budget of a small country.',
    'Quiet, deadly and very good at remembering exactly what you said in 2019.'
  ];
  const QUOTE = [
    'You thought {raw} was the end? It was only the TRAILER.',
    'I was NORMAL once. Then came {raw}. Now I am ALL of this.',
    'I did not choose the villain life. {raw} chose me.',
    'Behold! The consequences of {raw}!',
    'Do not mistake my silence for peace. I am simply buffering.',
    'I am not angry. I am just extremely organized about it, with a PowerPoint.',
    'Some villains want power. I just want a formal apology, and also the world.',
    'Say {raw} one more time. I DARE you.',
    'Fear me. Or at least text me back.',
    'I have the receipts. I have ALL the receipts.'
  ];
  const POWERS = [
    'Summons {n} disappointed {animal}s with a single snap',
    'Controls all {W} within {n} kilometers',
    'Makes any room go silent with one dramatic sigh',
    'Turns any "no worries" into a very specific worry',
    'Hears the hidden "we\'ll see" in anyone\'s voice',
    'Generates ominous background music on command, volume adjustable',
    'Becomes unstoppable whenever someone says "it\'s not a big deal"',
    'Weaponizes the Slow Clap, range: {n} meters',
    'Teleports one {food} to anyone, anywhere, as a threat',
    'Casts a shadow so long it files complaints on your behalf'
  ];
  const LEVELS = [[15, 'Mildly Miffed'], [30, 'Petty Menace'], [45, 'Certified Chaos Goblin'], [60, 'Public Nuisance'], [75, 'Dangerous Grudge-Holder'], [88, 'Supervillain'], [96, 'Bureaucratic Nightmare'], [100, 'Final Boss of a Tuesday']];

  /* ---------- STORY ENGINE ---------- */
  const last = {};
  function fresh(key, arr) {
    let v, tries = 0;
    do { v = pick(arr); tries++; } while (v === last[key] && arr.length > 1 && tries < 10);
    last[key] = v;
    return v;
  }
  function toSecondPerson(s) {
    const t = s.replace(/[.!?]+$/, '')
      .replace(/\bI'm\b/gi, "you're").replace(/\bI've\b/gi, "you've").replace(/\bI'll\b/gi, "you'll").replace(/\bI'd\b/gi, "you'd")
      .replace(/\bmyself\b/gi, 'yourself').replace(/\bmine\b/gi, 'yours').replace(/\bmy\b/gi, 'your')
      .replace(/\bme\b/gi, 'you').replace(/\bI\b/g, 'you')
      .replace(/\byou am\b/gi, 'you are').replace(/\byou was\b/gi, 'you were');
    return t.charAt(0).toLowerCase() + t.slice(1);
  }
  function keyword(raw) {
    const words = (raw.match(/[A-Za-z\u00C0-\u024F]{4,}/g) || []).sort((a, b) => b.length - a.length);
    const w = words.length ? words[0] : pick(ABSURD);
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }
  function build(problem) {
    const preset = problem.preset;
    const raw = (preset ? preset.l : problem.text).replace(/\s+/g, ' ').trim();
    const isQ = !preset && (/\?\s*$/.test(raw) || /^(why|how|what|who|when|where|which|is|are|do|does|did|can|could|should|will|would|am)\b/i.test(raw));
    const clausey = !!preset || (!isQ && raw.split(' ').length >= 3);
    const ctx = { raw: '\u201C' + raw + '\u201D', p: preset ? preset.p : toSecondPerson(raw), W: keyword(raw) };
    const fill = (s) => s.replace(/\{(raw|p|W|n|animal|city|food)\}/g, (m, k) => {
      if (ctx[k]) return ctx[k];
      if (k === 'n') return String(3 + Math.floor(Math.random() * 9997));
      return pick(k === 'animal' ? ANIMALS : k === 'city' ? CITIES : FOODS);
    });
    const openPool = OPEN_ANY.concat(isQ ? OPEN_Q : [], clausey ? OPEN_P : []);
    const level = 1 + Math.floor(Math.random() * 100);
    const title = preset && Math.random() < 0.75 ? fresh('pt', preset.t) : fresh('ti', TITLES)(ctx.W);
    const powers = POWERS.concat(preset ? preset.w.concat(preset.w) : []);
    return {
      title,
      problem: raw,
      origin: [fresh('o', openPool), fresh('m', ESC), fresh('t', TRAIN), fresh('e', END)].map(fill).join(' '),
      personality: fresh('pe', PERSONALITY),
      quote: fill(fresh('q', QUOTE)),
      power: fill(fresh('pw', powers)),
      level,
      levelLabel: LEVELS.find((l) => level <= l[0])[1]
    };
  }



  /* ---------- AI STORYTELLER ---------- */
  let PROMPTS = {}, promptError = null;
  const promptReady = fetch('/prompts.json').then((r) => {
    if (!r.ok) throw new Error('Could not load story prompts');
    return r.json();
  }).then((prompts) => { PROMPTS = prompts; }).catch((e) => { promptError = e; });
  let tone = 'villain';
  const sys = () => PROMPTS[tone] || PROMPTS.villain;
  const DEFAULT_MODEL = { gemini: 'gemini-flash-latest', groq:"openai/gpt-oss-120b" };
  const store = {
    get() { try { return JSON.parse(localStorage.getItem('vos') || '{}'); } catch (e) { return {}; } },
    set(o) { try { localStorage.setItem('vos', JSON.stringify(o)); } catch (e) { /* storage blocked */ } }
  };
  function parseStory(raw) {
    const o = typeof raw === 'string' ? JSON.parse(raw.replace(/```json|```/g, '').match(/\{[\s\S]*\}/)[0]) : raw;
    const raws = (Array.isArray(o.chapters) ? o.chapters : [o.origin || '']).filter(Boolean); const ch = raws.map((c) => String(c.t || c)); const cues = raws.map((c) => c.cue || 'calm'); const emos = raws.map((c) => c.emo || '');
    if (ch.length !== 5 || !o.title) throw new Error('Story must contain a title and exactly five chapters');
    return { title: String(o.title), chapters: ch, cues, emos, personality: String(o.personality || ''), power: String(o.power || ''), quote: String(o.quote || ''),
      level: Math.max(1, Math.min(100, Math.round(+o.level || 50))), levelLabel: String(o.levelLabel || 'Supervillain') };
  }
  let serverOn = false;
  fetch('/api/config').then((r) => r.json()).then((j) => { serverOn = !!(j && j.groq); updateMode(); }).catch(() => { /* static hosting: no proxy */ });
  async function proxyStory(text) {
    await promptReady;
    if (promptError) throw promptError;
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch('/api/story', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, tone }), signal: ctl.signal });
      if (!r.ok) {
        const detail = await r.json().catch(() => ({}));
        const e = new Error(detail.error || 'HTTP ' + r.status); e.status = r.status; throw e;
      }
      return parseStory((await r.json()).content);
    } finally { clearTimeout(timer); }
  }
  async function aiStory(text, s) {
    await promptReady;
    if (promptError) throw promptError;
    const model = s.model || DEFAULT_MODEL[s.provider];
    const user = 'Annoyance: "' + text + '"';
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 30000);
    let url, opts;
    if (s.provider === 'groq') {
      url = 'https://api.groq.com/openai/v1/chat/completions';
      opts = { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.key },
        body: JSON.stringify({ model, temperature: 0.8, reasoning_effort: 'low', response_format: { type: 'json_object' }, messages: [{ role: 'system', content: sys() }, { role: 'user', content: user }] }) };
    } else {
      url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
      opts = { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: sys() }] }, contents: [{ role: 'user', parts: [{ text: user }] }], generationConfig: { temperature: 0.85, responseMimeType: 'application/json' } }) };
    }
    try {
      const r = await fetch(url, Object.assign({ signal: ctl.signal }, opts));
      if (!r.ok) {
        let detail = {};
        try { detail = await r.json(); } catch (e) { /* response may not be JSON */ }
        const message = detail.error && (detail.error.message || detail.error);
        const e = new Error(message || 'HTTP ' + r.status); e.status = r.status; throw e;
      }
      const j = await r.json();
      return parseStory(s.provider === 'groq' ? j.choices[0].message.content : j.candidates[0].content.parts.map((p) => p.text || '').join(''));
    } finally { clearTimeout(timer); }
  }
  const ARCS = {
    food: [
      'You had one modest pleasure left: the last good bite, saved for exactly the right moment. You had planned it with the care of a person who has never once been accused of overthinking lunch.',
      'Then came {raw}. The evidence was small, edible, and already gone. A few crumbs remained on the table, arranged like the world’s least useful crime scene.',
      'You checked the bag, then asked the obvious question. The answer was a shrug. “I thought you were finished.” You smiled. It was the sort of smile that makes people suddenly remember they have somewhere else to be.',
      'That evening, you wrote one new household rule: the last bite belongs to whoever called it. It was simple, fair, and immediately ignored. You stared at the empty plate. Somewhere, a cupboard door clicked shut by itself.',
      'Now you are known as the Keeper of the Final Bite. You do not seek revenge. You simply remember who said “I thought you were finished.” And the next time someone offers you a snack, read the label carefully.'],
    tech: [
      'You trusted the little glowing signal in the corner of the screen. It had one job. You had one deadline. For a while, this arrangement worked well enough to feel like friendship.',
      'Then came {raw}. The loading wheel turned with the calm confidence of something that knew you had nowhere else to go.',
      'You tried the sensible fixes: reconnect, restart, wait. Each one bought you just enough hope to lose another minute. The router blinked. You began to suspect it was enjoying this.',
      'At last the screen went dark, and so did your patience. You wrote down the exact time service returned, because apparently even vengeance needs a timestamp.',
      'They call you the Dead Zone. You call it a coverage issue. If your connection suddenly improves tonight, do not thank the router. It has been warned.'],
    other: [
      'You had made one small plan for the day. Nothing heroic: just a little pocket of calm between everything else. You were looking forward to it with unreasonable, entirely justified optimism.',
      'Then {raw}. Not a catastrophe. Worse: a minor inconvenience arriving with the confidence of a scheduled appointment.',
      'You tried the obvious fix. It did not work. You tried being patient. That worked even less. By the time you said “fine,” the room had gone quiet enough to hear your last shred of goodwill leave.',
      'That night, you made a new plan: stay polite, take notes, and never again underestimate a small problem with excellent timing. The plan was harmless. The way you smiled while writing it was not.',
      'They will say you made too much of it. You will say you made a story. And if this exact little annoyance happens to you again, reader, remember: you have been warned.'],
  };
  const CATS = { food: /fries|fry|food|pizza|burger|\b(eat|ate|eaten)\b|chai|biryani|samosa|khana|roti|chocolate|lunch|dinner|cake|snack/i, tech: /wifi|wi-fi|internet|\bnet\b|phone|laptop|battery|charger|password|load ?shedding|bijli|signal|lag/i };
  async function hostedStory(text) {
    if (!window.claude || !window.claude.use) return null;
    await promptReady;
    if (promptError) throw promptError;
    const sm = await window.claude.use('sample');
    if (!sm) return null;
    const run = sm.json(sys() + '\n\nAnnoyance: "' + text + '"\nReturn only the JSON.', { cache: false });
    return parseStory(await Promise.race([run, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 60000))]));
  }
  const DARK_TITLES = {
    food: ['The Keeper of the Final Bite', 'Baron Crumb', 'The Last Snack'],
    tech: ['The Dead Zone', 'The Buffering', 'Lord No Signal'],
    other: ['The Follow-Up', 'The Minor Inconvenience', 'The Patient Menace']
  };
  const DARK_EMO = ['calm', 'sorrow', 'mock', 'menace', 'whisper'];
  function darkStory(text) {
    const cat = Object.keys(CATS).find((k) => CATS[k].test(text)) || 'other';
    const raw = '\u201C' + text.replace(/\s+/g, ' ').trim() + '\u201D';
    return { title: pick(DARK_TITLES[cat]), chapters: ARCS[cat].map((t) => t.replace('{raw}', raw)), cues: ['calm', 'flicker', 'glitch', 'dark', 'shake'], emos: DARK_EMO,
      personality: 'You are patient, observant, and capable of treating a tiny inconvenience like a matter of historic importance. Your calm is reassuring right up until it is not.',
      power: 'You remember every small annoyance with perfect, deeply unnecessary clarity.',
      quote: 'I am not overreacting. I am making sure the story has a proper ending.', level: 88 + Math.floor(Math.random() * 11), levelLabel: pick(['Sovereign of Grudges', 'Architect of Consequences', 'The Calm Before']) };
  }
  function offlineStory(text) {
    if (tone === 'villain') return darkStory(text);
    const v = build({ text, label: text });
    const cat = Object.keys(CATS).find((k) => CATS[k].test(text)) || 'other';
    const raw = '\u201C' + text.replace(/\s+/g, ' ').trim() + '\u201D', W = keyword(text);
    const fill = (t) => t.replace(/\{(raw|W|n|animal)\}/g, (m, k) => k === 'raw' ? raw : k === 'W' ? W : k === 'n' ? String(3 + Math.floor(Math.random() * 997)) : pick(ANIMALS));
    return { title: v.title, chapters: ARCS[cat].map(fill), cues: ['calm', 'flicker', 'glitch', 'dark', 'shake'], personality: v.personality, power: v.power, quote: v.quote, level: v.level, levelLabel: v.levelLabel };
  }

  /* ---------- STATE & HELPERS ---------- */
  const screens = document.querySelectorAll('.screen');
  let villain = null, soundOn = true, timers = [], typeId = 0, skip = false;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function go(id) { screens.forEach((s) => s.classList.toggle('active', s.id === id)); window.scrollTo(0, 0); }
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('on'), 3800);
  }
  function updateMode() {
    const s = store.get();
    $('#mode').textContent = s.key ? 'AI storyteller on: ' + (s.provider === 'groq' ? 'Groq' : 'Google Gemini')
      : serverOn ? 'AI storyteller on: Groq (key from server .env)'
      : 'Offline writer active. Tap the gear and add a free Gemini or Groq key for full AI-written dramas.';
  }
  const EXAMPLES = ['Someone ate my fries', 'My internet stopped working', 'My friend left me on seen', 'I woke up late', 'My favorite pen disappeared', 'Someone said "calm down"'];
  EXAMPLES.forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = t;
    b.addEventListener('click', () => { $('#problem').value = t; $('#err').textContent = ''; });
    $('#chips').appendChild(b);
  });

  /* ---------- SOUND: drone, thunder, lightning ---------- */
  let ac = null, master = null;
  function startAudio() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 220; f.connect(master);
        [55, 55.6, 82.4].forEach((hz) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = hz; g.gain.value = 0.35; o.connect(g); g.connect(f); o.start(); });
      }
      ac.resume();
      master.gain.linearRampToValueAtTime(soundOn ? 0.07 : 0, ac.currentTime + 1.5);
    } catch (e) { /* audio unavailable */ }
  }
  function thunder() {
    if (!ac || !soundOn) return;
    const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = 300; g.gain.value = 0.9;
    s.connect(f); f.connect(g); g.connect(ac.destination); s.start();
  }
  function flash(cls) { const f = $('#flash'); f.className = 'flash'; void f.offsetWidth; f.classList.add(cls); }
  (function lightning() { setTimeout(() => { if (!document.hidden) { flash('bolt'); setTimeout(thunder, 400); } lightning(); }, 10000 + Math.random() * 12000); })();
  $('#sound').addEventListener('click', () => {
    soundOn = !soundOn; $('#sound').textContent = soundOn ? '🔊' : '🔇';
    if (ac) master.gain.linearRampToValueAtTime(soundOn ? 0.07 : 0, ac.currentTime + 0.3);
    if (!soundOn) stopVoice();
  });

  /* ---------- VILLAIN VOICE (with emotions) ---------- */
  const synth = window.speechSynthesis;
  if (synth) { synth.getVoices(); synth.onvoiceschanged = () => synth.getVoices(); }
  // Subtle prosody for the browser fallback; Groq narration handles acted vocal direction.
  const EMO = {
    calm: { p: 1, r: 0.9, v: 1, pause: 450 },
    sorrow: { p: 0.92, r: 0.82, v: 0.95, pause: 700 },
    cold: { p: 0.9, r: 0.86, v: 1, pause: 550 },
    whisper: { p: 0.88, r: 0.82, v: 0.9, pause: 650 },
    menace: { p: 0.9, r: 0.82, v: 1, pause: 650 },
    rage: { p: 1.08, r: 1.02, v: 1, pause: 300 },
    mock: { p: 1.04, r: 0.94, v: 1, pause: 450 }
  };
  const EMPH = /\b(never|always|nobody|everyone|ledger|silence|silent|plan|patience|patient|name|yet|alone|ruin|reckoning|remember|forget|fries)\b/i;
  const CUE_EMO = { calm: 'sorrow', flicker: 'cold', glitch: 'mock', dark: 'whisper', shake: 'rage' };
  function sentenceEmo(t, base) {
    if (/!/.test(t) || /\b(thunder|scream|roar|cracked|burn(ed|s)?|shook|shake)\b/i.test(t)) return 'rage';
    if (/\?/.test(t) || /\u061F/.test(t)) return 'mock';
    if (/\.{3}|\u2026|\b(whisper|shadow|quiet|quietly|silent|silence|candle|notebook|ledger|watching|dark)\b/i.test(t)) return 'whisper';
    if (/\b(loved|once|miss|alone|lost|trust|used to)\b/i.test(t)) return 'sorrow';
    if (/\b(vow|never forget|patient|patience|remember|list|reckoning|yet)\b/i.test(t)) return 'menace';
    return base;
  }
  const split = (t) => (t.match(/[^.!?\u06D4\u061F]+[.!?\u06D4\u061F]*/g) || [t]).map((x) => x.trim()).filter(Boolean);
  // Break fallback speech into phrases and gently stress one key word.
  function expand(t, e, prev) {
    const o = [], p = EMO[e] || EMO.calm;
    const phr = t.match(/[^,;:\u060C]+[,;:\u060C]?/g) || [t];
    phr.forEach((ph, i) => {
      ph = ph.trim(); if (!ph) return;
      const last = i === phr.length - 1;
      const c = e === 'rage' ? (last ? 0.1 : 0.2) : (last ? -0.12 : 0.08);
      const m = ph.length > 14 ? ph.match(EMPH) : null;
      if (m) {
        const pre = ph.slice(0, m.index).trim(), post = ph.slice(m.index + m[0].length).trim();
        if (pre) o.push({ t: pre, p: p.p + c, r: p.r, v: p.v, pause: 120 });
        o.push({ t: m[0], p: p.p - 0.06, r: p.r - 0.08, v: 1, pause: /[\p{L}\p{N}]/u.test(post) ? 300 : (last ? p.pause : 220) });
        if (/[\p{L}\p{N}]/u.test(post)) o.push({ t: post, p: p.p + c, r: p.r, v: p.v, pause: last ? p.pause : 200 });
      } else o.push({ t: ph, p: p.p + c, r: p.r, v: p.v, pause: last ? p.pause : 200 });
    });
    if (e === 'rage' && o.length) o[0].fx = true;
    return o;
  }
  let vt = 0, talking = false, speechContext = null, speechSource = null, speechAudio = null, speechAbort = null, speechStop = null;
  const speechCache = new Map();
  const SPEECH_CACHE_LIMIT = 32;
  const puterCache = new Map();
  let puterLoadPromise = null;
  function setVoiceBtn() { $('#voice').textContent = talking ? 'STOP VOICE' : 'HEAR THE VILLAIN'; }
  function stopVoice() {
    vt++; talking = false;
    if (speechAbort) speechAbort.abort();
    if (speechSource) { try { speechSource.stop(); } catch (e) { /* source may have ended */ } }
    if (speechAudio) speechAudio.pause();
    if (speechStop) speechStop();
    if (speechContext) speechContext.close().catch(() => {});
    speechSource = null; speechAudio = null; speechContext = null; speechAbort = null; speechStop = null;
    if (synth) synth.cancel();
    setVoiceBtn();
  }
  function speakBrowser() {
    if (!synth) { toast('Voice is not supported in this browser.'); return; }
    if (talking) { stopVoice(); return; }
    if (!villain) return;
    let q = [], prev = '';
    const add = (t, e) => { q = q.concat(expand(t, e, prev)); prev = e; };
    split(villain.title).forEach((t) => add(t, 'menace'));
    villain.chapters.forEach((ch, i) => {
      const base = (villain.emos && EMO[villain.emos[i]] && villain.emos[i]) || CUE_EMO[(villain.cues || [])[i]] || 'calm';
      split(ch).forEach((t, k, arr) => { add(t, sentenceEmo(t, base)); if (k === arr.length - 1) q[q.length - 1].pause += 600; });
    });
    split(villain.quote).forEach((t) => add(t, 'whisper'));
    const all = villain.title + ' ' + villain.chapters.join(' ');
    const ur = /[\u0600-\u06FF]/.test(all);
    const voices = synth.getVoices();
    const voice = voices.find((v) => /^en/i.test(v.lang) && /male|david|daniel|alex|fred|guy|mark|george|rishi/i.test(v.name)) || voices.find((v) => /^en/i.test(v.lang)) || null;
    const token = ++vt; talking = true; setVoiceBtn(); synth.cancel();
    let i = 0;
    (function next() {
      if (token !== vt) return;
      if (i >= q.length) { talking = false; setVoiceBtn(); return; }
      const it = q[i++], u = new SpeechSynthesisUtterance(it.t);
      u.pitch = Math.max(0, Math.min(2, it.p)); u.rate = Math.max(0.1, Math.min(2, it.r)); u.volume = Math.max(0, Math.min(1, it.v));
      if (ur) u.lang = 'ur-PK'; else if (voice) u.voice = voice;
      const after = () => { if (token === vt) setTimeout(next, it.pause); };
      u.onend = after; u.onerror = after;
      if (it.fx) flash('bolt');
      synth.speak(u);
    })();
  }
  const DIRECTIONS = {
    calm: 'dramatic, restrained', sorrow: 'sorrowful', cold: 'cold and controlled',
    whisper: 'gravelly whisper', menace: 'ominous, quietly confident',
    rage: 'building intensity', mock: 'dryly sarcastic'
  };
  function groqVoiceChunks() {
    const short = store.get().narrationLength !== 'full';
    const chapters = short ? villain.chapters.map((chapter, index) => {
      const sentences = split(chapter);
      return sentences.length ? sentences[index === villain.chapters.length - 1 ? sentences.length - 1 : 0] : chapter;
    }) : villain.chapters;
    const paragraphs = [villain.title].concat(chapters, [villain.quote]);
    const chunks = [];
    let current = '', previousEmotion = '';
    const flush = () => { if (current) { chunks.push(current); current = ''; } };
    paragraphs.forEach((paragraph, index) => {
      if (!short) flush();
      const base = index === 0 || index === paragraphs.length - 1 ? 'menace'
        : (villain.emos && EMO[villain.emos[index - 1]] && villain.emos[index - 1])
          || CUE_EMO[(villain.cues || [])[index - 1]] || 'calm';
      split(paragraph).forEach((sentence) => {
        const emotion = sentenceEmo(sentence, base);
        const direction = DIRECTIONS[emotion] || DIRECTIONS.calm;
        let rest = sentence;
        let first = true;
        while (rest) {
          const needsDirection = first ? emotion !== previousEmotion || !current : !current;
          const prefix = needsDirection ? '[' + direction + '] ' : '';
          const separator = current ? ' ' : '';
          const room = 200 - current.length - separator.length - prefix.length;
          if (room < 1) { flush(); continue; }
          if (rest.length > room) {
            let cut = rest.lastIndexOf(' ', room);
            if (cut < 1) cut = room;
            current += separator + prefix + rest.slice(0, cut).trim();
            flush();
            rest = rest.slice(cut).trim();
            first = false;
          } else {
            current += separator + prefix + rest;
            rest = '';
          }
        }
        previousEmotion = emotion;
      });
    });
    flush();
    return chunks;
  }
  function puterVoiceChunks(textOverride) {
    if (textOverride) {
      const chunks = [];
      let rest = textOverride;
      while (rest.length > 2800) {
        let cut = rest.lastIndexOf(' ', 2800);
        if (cut < 1) cut = 2800;
        chunks.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      if (rest) chunks.push(rest);
      return chunks;
    }
    const short = store.get().narrationLength !== 'full';
    const chapters = short ? villain.chapters.map((chapter, index) => {
      const sentences = split(chapter);
      return sentences.length ? sentences[index === villain.chapters.length - 1 ? sentences.length - 1 : 0] : chapter;
    }) : villain.chapters;
    const text = [villain.title].concat(chapters, [villain.quote]).join('\n\n');
    const chunks = [];
    let rest = text;
    while (rest.length > 2800) {
      let cut = rest.lastIndexOf(' ', 2800);
      if (cut < 1) cut = 2800;
      chunks.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) chunks.push(rest);
    return chunks;
  }
  function loadPuter() {
    if (window.puter && window.puter.ai && window.puter.ai.txt2speech) return Promise.resolve(window.puter);
    if (!puterLoadPromise) {
      puterLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://js.puter.com/v2/';
        script.onload = () => window.puter && window.puter.ai && window.puter.ai.txt2speech
          ? resolve(window.puter) : reject(new Error('Puter TTS did not load'));
        script.onerror = () => reject(new Error('Could not load Puter.js'));
        document.head.appendChild(script);
      }).catch((error) => { puterLoadPromise = null; throw error; });
    }
    return puterLoadPromise;
  }
  async function playPuterVoice(token, textOverride) {
    const puter = await loadPuter();
    const chunks = puterVoiceChunks(textOverride);
    for (const text of chunks) {
      if (token !== vt) return;
      let audio = puterCache.get(text);
      if (!audio) {
        audio = await puter.ai.txt2speech(text, {
          provider: 'openai',
          model: 'gpt-4o-mini-tts',
          voice: 'onyx',
          instructions: 'Perform this as an expressive, theatrical horror-comedy story narrator. Use controlled suspense, clear emotional shifts, and dry humor.'
        });
        if (!audio || typeof audio.play !== 'function') throw new Error('Puter returned no playable audio');
        puterCache.set(text, audio);
        if (puterCache.size > 8) puterCache.delete(puterCache.keys().next().value);
      }
      if (token !== vt) return;
      audio.currentTime = 0;
      speechAudio = audio;
      await new Promise((resolve, reject) => {
        let finished = false;
        const finish = (error) => {
          if (finished) return;
          finished = true; audio.onended = null; audio.onerror = null; speechStop = null;
          if (speechAudio === audio) speechAudio = null;
          if (error) reject(error); else resolve();
        };
        speechStop = () => { audio.pause(); finish(); };
        audio.onended = () => finish();
        audio.onerror = () => finish(new Error('Puter audio playback failed'));
        audio.play().catch(finish);
      });
    }
  }
  async function playGroqVoice(token, audioReady) {
    const chunks = groqVoiceChunks();
    speechAbort = new AbortController();
    await audioReady;
    for (let i = 0; i < chunks.length; i++) {
      if (token !== vt) return;
      const voice = store.get().narratorVoice || 'daniel';
      const cacheKey = voice + '|' + chunks[i];
      let audioData = speechCache.get(cacheKey);
      if (audioData) {
        audioData = audioData.slice(0);
      } else {
        const r = await fetch('/api/speech', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input: chunks[i], voice }), signal: speechAbort.signal
        });
        if (!r.ok) {
          let detail = 'HTTP ' + r.status;
          try { detail = (await r.json()).error || detail; } catch (e) { /* response may not be JSON */ }
          const error = new Error(detail);
          error.status = r.status;
          error.remainingText = chunks.slice(i).map((chunk) => chunk.replace(/\[[^\]]+\]\s*/g, '')).join(' ');
          throw error;
        }
        audioData = await r.arrayBuffer();
        speechCache.set(cacheKey, audioData.slice(0));
        if (speechCache.size > SPEECH_CACHE_LIMIT) speechCache.delete(speechCache.keys().next().value);
      }
      const context = speechContext;
      if (!context) return;
      const buffer = await context.decodeAudioData(audioData.slice(0));
      if (token !== vt) return;
      const source = context.createBufferSource();
      source.buffer = buffer; source.connect(context.destination); speechSource = source;
      await new Promise((resolve, reject) => {
        let finished = false;
        const finish = (error) => {
          if (finished) return;
          finished = true; source.onended = null; speechStop = null;
          if (speechSource === source) speechSource = null;
          if (error) reject(error); else resolve();
        };
        speechStop = () => finish();
        source.onended = () => finish();
        try { source.start(); } catch (e) { finish(e); }
      });
      if (token === vt && i < chunks.length - 1) await new Promise((resolve) => setTimeout(resolve, 120));
    }
  }
  let voiceHintShown = false;
  async function speak() {
    if (!villain) return;
    if (talking) { stopVoice(); return; }
    const all = villain.title + ' ' + villain.chapters.join(' ');
    const isUrduScript = /[\u0600-\u06FF]/.test(all);
    const narrationMode = store.get().narrationMode || 'groq';
    if (narrationMode === 'groq' && serverOn && !isUrduScript) {
      const AudioContextType = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextType) {
        toast('Expressive playback is not supported in this browser.');
        return;
      }
      speechContext = new AudioContextType();
      const audioReady = speechContext.resume();
      const token = ++vt; talking = true; setVoiceBtn();
      try {
        await playGroqVoice(token, audioReady);
        if (token === vt) { talking = false; speechAbort = null; speechContext.close().catch(() => {}); speechContext = null; setVoiceBtn(); }
      } catch (e) {
        if (token !== vt) return;
        const quotaError = e.status === 429 || /rate.?limit|quota|too many requests/i.test(e.message);
        if (quotaError) {
          speechAbort = null;
          toast('Groq limit reached. Trying Puter; it may require sign-in and uses its free monthly allowance.');
          try {
            await playPuterVoice(token, e.remainingText);
            if (token === vt) {
              talking = false; speechContext.close().catch(() => {}); speechContext = null; setVoiceBtn();
            }
            return;
          } catch (puterError) {
            if (token !== vt) return;
            toast('Puter fallback failed: ' + puterError.message + '. Using your device voice.');
          }
        }
        talking = false; speechAbort = null;
        if (speechContext) speechContext.close().catch(() => {});
        speechContext = null; setVoiceBtn();
        if (!quotaError) toast('Groq narration failed: ' + e.message + '. Using your browser voice.');
        speakBrowser();
      }
      return;
    }
    if (narrationMode === 'groq' && !voiceHintShown) {
      toast(isUrduScript ? 'Groq expressive narration supports English. Using your device voice for Urdu.'
        : 'Add GROQ_API_KEY to .env for expressive Groq narration. Using your browser voice.');
      voiceHintShown = true;
    }
    speakBrowser();
  }

  /* ---------- CREATE + REVEAL ---------- */
  const FORGE = ['Something behind you is writing your story...', 'Do not turn around. It is still typing...', 'The darkness is writing your story...', 'Summoning a very dramatic narrator...', 'Sharpening the cape...', 'Consulting the council of grudges...'];
  async function create() {
    const text = $('#problem').value.trim();
    if (text.length < 2) { $('#err').textContent = 'Type something first. Anything works: a problem, a question, a rant.'; $('#problem').focus(); return; }
    if (/suicide|kill myself|end my life|self[- ]?harm|khudkushi|marna chahta|mar jana chah/i.test(text)) { $('#err').textContent = 'That sounds heavy, and it is not villain material. Please talk to someone you trust or a local helpline. I am here for fries-level problems.'; return; }
    stopVoice(); startAudio();
    $('#forgeMsg').textContent = pick(FORGE); go('forge');
    const s = store.get(), t0 = Date.now();
    let v = null;
    if (s.key || serverOn) {
      try { v = s.key ? await aiStory(text, s) : await proxyStory(text); }
      catch (e) {
        const reason = e && e.name === 'AbortError' ? 'request timed out' : e.message;
        toast('AI story failed: ' + reason + '. Showing the offline story instead.');
      }
    }
    if (!v) { try { v = await hostedStory(text); } catch (e) { v = null; } }
    if (!v) v = offlineStory(text);
    await new Promise((r) => setTimeout(r, Math.max(0, 1800 - (Date.now() - t0))));
    villain = Object.assign(v, { problem: text });
    reveal();
  }
  function countUp(el, to) {
    const t0 = performance.now();
    (function step(now) { const k = Math.min(1, (now - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function typeStory(paras, done) {
    const box = $('#vOrigin'); box.textContent = '';
    const id = ++typeId; let pi = 0, ci = 0, el = null;
    (function tick() {
      if (id !== typeId) return;
      if (skip) { box.textContent = ''; paras.forEach((t) => { const p = document.createElement('p'); p.textContent = t; box.appendChild(p); }); done(); return; }
      if (!el) { if (pi >= paras.length) { done(); return; } el = document.createElement('p'); box.appendChild(el); ci = 0; fx((villain.cues || [])[pi]); }
      const t = paras[pi]; ci += 3; el.textContent = t.slice(0, ci);
      if (ci >= t.length) { el.textContent = t; pi++; el = null; setTimeout(tick, 450); return; }
      setTimeout(tick, 22);
    })();
  }
  function reveal() {
    timers.forEach(clearTimeout); timers = []; typeId++; skip = false;
    const card = $('#card'), world = $('#world'), acts = $('#revealActions'), after = $('#after');
    $('#vTitle').textContent = villain.title; $('#vLevelLabel').textContent = villain.levelLabel;
    $('#vPersonality').textContent = villain.personality; $('#vPower').textContent = villain.power;
    $('#vQuote').textContent = '\u201C' + villain.quote + '\u201D'; $('#vLevel').textContent = '0'; $('#vOrigin').textContent = ''; $('#watch').textContent = '';
    [card, after, acts].forEach((e) => e.classList.remove('show')); $('#meterFill').style.width = '0';
    world.classList.remove('in'); void world.offsetWidth; world.classList.add('in');
    go('reveal');
    later(() => { flash('go'); thunder(); }, 1800);
    later(() => {
      card.classList.add('show'); $('#meterFill').style.width = villain.level + '%'; countUp($('#vLevel'), villain.level);
      typeStory(villain.chapters, () => { $('#watch').textContent = watchLine(); after.classList.add('show'); acts.classList.add('show'); });
    }, 2300);
  }


  /* ---------- DIRECTOR: cues + the villain watching you ---------- */
  let away = 0, hiddenAt = 0;
  function fx(cue) {
    if (!cue || cue === 'calm') return;
    const b = document.body, c = 'fx-' + cue;
    b.classList.remove(c); void b.offsetWidth; b.classList.add(c);
    if (cue === 'shake' || cue === 'dark') { flash('bolt'); thunder(); }
    setTimeout(() => b.classList.remove(c), cue === 'dark' ? 5000 : 1600);
  }
  addEventListener('pointermove', (e) => { const r = document.documentElement.style; r.setProperty('--mx', e.clientX + 'px'); r.setProperty('--my', e.clientY + 'px'); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && $('#reveal').classList.contains('active')) { away += Math.round((Date.now() - hiddenAt) / 1000); hiddenAt = 0; if (away > 1) toast('You left for ' + away + ' seconds. I counted every one.'); }
  });
  function watchLine() {
    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return 'Written for you at ' + t + ', a very suspicious time to be reading this. ' + (away > 1 ? 'You looked away for ' + away + ' seconds. I counted them.' : 'Do not look away. I will know.');
  }

  /* ---------- SHARE ---------- */
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove(); return ok;
    }
  }
  async function share() {
    if (!villain) return;
    const text = [villain.title.toUpperCase(), 'Villain level ' + villain.level + '/100 (' + villain.levelLabel + ')', ''].concat(villain.chapters, ['', 'Power: ' + villain.power, '\u201C' + villain.quote + '\u201D', '', 'What is your villain origin story? #VillainOriginStory']).join('\n');
    if (navigator.share) { try { await navigator.share({ title: villain.title, text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    toast((await copy(text)) ? 'Villain copied to clipboard. Spread the fear.' : 'Could not copy. Select the story and copy it manually.');
  }

  /* ---------- SETTINGS ---------- */
  const dlg = $('#settings');
  function fillSettings() { const s = store.get(); $('#prov').value = s.provider || 'gemini'; $('#key').value = s.key || ''; $('#model').value = s.model || DEFAULT_MODEL[$('#prov').value]; $('#narrationMode').value = s.narrationMode || 'groq'; $('#narrationLength').value = s.narrationLength || 'short'; $('#narratorVoice').value = s.narratorVoice || 'daniel'; }
  $('#gear').addEventListener('click', () => { fillSettings(); dlg.showModal(); });
  $('#prov').addEventListener('change', () => { $('#model').value = DEFAULT_MODEL[$('#prov').value]; });
  $('#saveKey').addEventListener('click', () => { store.set({ provider: $('#prov').value, key: $('#key').value.trim(), model: $('#model').value.trim(), narrationMode: $('#narrationMode').value, narrationLength: $('#narrationLength').value, narratorVoice: $('#narratorVoice').value, tone }); dlg.close(); updateMode(); toast('Settings saved.'); });
  $('#clearKey').addEventListener('click', () => { store.set({ tone, narrationMode: $('#narrationMode').value, narrationLength: $('#narrationLength').value, narratorVoice: $('#narratorVoice').value }); dlg.close(); updateMode(); toast('API key removed.'); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- EVENTS ---------- */
  $('#enter').addEventListener('click', () => { startAudio(); go('ask'); $('#problem').focus(); });
  $('#back').addEventListener('click', () => go('landing'));
  $('#generate').addEventListener('click', create);
  $('#problem').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); create(); } });
  $('#problem').addEventListener('input', () => { $('#err').textContent = ''; });
  $('#voice').addEventListener('click', speak);
  $('#share').addEventListener('click', share);
  $('#again').addEventListener('click', () => { if (villain) create(); });
  $('#card').addEventListener('click', () => { skip = true; });
  $('#restart').addEventListener('click', () => { timers.forEach(clearTimeout); timers = []; typeId++; stopVoice(); villain = null; $('#problem').value = ''; go('landing'); });
  const sv = store.get(); if (sv.tone === 'funny') tone = 'funny';
  function paintTone() { document.querySelectorAll('#tone button').forEach((b) => b.classList.toggle('on', b.dataset.t === tone)); }
  document.querySelectorAll('#tone button').forEach((b) => b.addEventListener('click', () => { tone = b.dataset.t; store.set(Object.assign(store.get(), { tone })); paintTone(); }));
  paintTone();
  updateMode();

  /* ---------- EMBERS BACKGROUND ---------- */
  const cv = $('#embers'), ctx = cv.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, parts = [];
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.min(90, Math.floor(W / 14));
    parts = Array.from({ length: n }, () => spawn(true));
  }
  function spawn(anywhere) {
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : H + 10, r: 0.6 + Math.random() * 2, v: 0.2 + Math.random() * 0.7, s: Math.random() * Math.PI * 2, a: 0.2 + Math.random() * 0.6 };
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p, i) => {
      p.y -= p.v; p.s += 0.015; p.x += Math.sin(p.s) * 0.4;
      if (p.y < -10) parts[i] = spawn(false);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      g.addColorStop(0, 'rgba(255,59,79,' + p.a + ')'); g.addColorStop(1, 'rgba(196,18,47,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 6.283); ctx.fill();
    });
    if (!reduce && !document.hidden) requestAnimationFrame(frame);
  }
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduce) requestAnimationFrame(frame); });
  size(); frame();

})();
