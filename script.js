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
  const store = {
    get() { try { return JSON.parse(localStorage.getItem('vos') || '{}'); } catch (e) { return {}; } },
    set(o) { try { localStorage.setItem('vos', JSON.stringify(o)); } catch (e) { /* storage blocked */ } }
  };
  const savedSettings = store.get() || {};
  store.set({ tone: savedSettings.tone || tone, narrationLength: savedSettings.narrationLength === 'full' ? 'full' : 'half' });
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
  const OFFLINE_FRAMES = {
    villain: [
      [
        'The royal museum had survived wars, fires, and one king who banned spoons. Then you found a new exhibit labeled {raw}. The curator saw it and whispered, “That was buried for a reason.” You asked why. He handed you a shovel and resigned.',
        'The exhibit was empty, but every portrait in the hall had turned to face it. A guard swore he heard applause from inside the glass. You checked the guest book. Someone had signed your name three hundred years ago.',
        'You called the royal historian. “It is a fake,” she said, then fainted onto a very real history book. Behind it was a map to the museum basement, drawn in ink that was still wet.',
        'Below the museum, you found a secret room full of copies of the exhibit label. The king had hidden the truth by making everyone forget what it meant. The curator was his brother. The historian was the king.',
        'You stepped into the throne room with the empty exhibit frame. Every portrait followed. The king asked what you wanted. You placed the frame over his head. “A proper display,” you said. The kingdom finally saw who had been missing.'
      ],
      [
        'The city hired you to investigate a strange case: {raw}. Your only clue was a wet umbrella in a room with no rain. Detective Vale called it “obvious.” Vale had been wrong about a sandwich that morning.',
        'At the scene, a clock ticked backward whenever anyone said the topic aloud. The witness—a nervous librarian—insisted the clock was innocent. Then it coughed up a tiny paper crown.',
        'You followed the crown to the station basement. Vale blocked the door. “There is no basement,” Vale said, standing on the basement stairs. You went down anyway. Detectives are paid to notice things like that.',
        'The station chief confessed: the case had been staged to hide a second case, and the second case was about you. Your name was on every report, written before you joined the police.',
        'You put the chief in handcuffs. They clicked open by themselves. Inside was a note: “Good work, Detective.” You looked up. Vale was gone, the clock was moving forward, and your reflection was wearing the tiny crown too.'
      ],
      [
        'At 11:59, the town newspaper printed tomorrow’s headline: {raw}. You were the night editor. The printer refused to explain itself, which was rude for a machine with ink on its hands.',
        'You changed the headline. At midnight, it changed back. A paper boy appeared at the locked door and said, “You cannot edit what already happened.” He was holding tomorrow’s newspaper.',
        'You followed him to the old print room. Your former boss was there, dressed as a delivery boy. “I made one small correction,” he said. Behind him, the presses began printing your childhood diary.',
        'The papers revealed the boss had been changing history one headline at a time. But every version ended with the same line: YOU TAKE OVER. He had not predicted your rise. He had printed your job offer.',
        'You shut down the press. The town cheered—until every phone printed the next headline: “The New Editor Bans Mondays.” You smiled. At last, the future had good taste for once, and on schedule.'
      ]
    ],
    funny: [
      [
        'In 1892, a committee met to discuss {raw}. This is strange because the committee would not be founded until 1992. You found its minutes in a cereal box. The handwriting looked exactly like yours, but more confident.',
        'The minutes named three suspects: a duke, a house cat, and “the person who keeps moving the good scissors.” The duke was dead. The cat was present. It refused to answer without a lawyer.',
        'You hired the cat’s lawyer. She said, “My client has nine lives and no motive.” The cat slid you a map. It led to a castle that had been built inside the committee room.',
        'Inside the castle, the duke was alive and running the committee. He had faked his death to avoid doing the minutes. The cat was the chairperson. You were listed as the next speaker.',
        'You read the final page. It said the committee had voted you its leader. The cat put a tiny crown on your head. You accepted, then abolished meetings. The duke gasped. “You cannot do that!” You adjourned him.'
      ],
      [
        'The world’s smallest crime family gathered around a very large table to discuss {raw}. Their boss, Uncle Noodle, wore sunglasses indoors because the lighting “knew too much.” You were invited as a neutral guest. There were no neutral guests.',
        'A nervous accountant slid you a napkin covered in numbers. “This proves the boss is innocent,” he whispered. It was a lunch receipt. Uncle Noodle had ordered twelve soups and paid for eleven.',
        'You asked about the missing soup. The room went silent. Uncle Noodle stood. “It was for my mother,” he said. “She is lactose intolerant.” Nobody knew what that had to do with soup.',
        'The accountant confessed: there was no crime. He had invented the case to avoid paying for lunch. Uncle Noodle’s mother was the real boss and had been watching from the kitchen.',
        'She handed you the family ledger. Your name was already on the cover: “New Boss.” You looked at Uncle Noodle. He shrugged. “I hate paperwork.” Your first order was simple: everyone pays for their own soup.'
      ],
      [
        'You were hired to guard a quiet office overnight. At 2 a.m., the printer began printing {raw}. Nobody had typed anything. The printer had no internet. It did, however, have a name tag: Gerald.',
        'Gerald printed a map of the building, then a tiny apology. The night guard read it aloud. The lights blinked twice. “Gerald says you should not go upstairs,” she said. You went upstairs.',
        'On the top floor, you found the manager holding a toner cartridge like a tiny microphone. “I can explain,” he said. He could not. The printer began printing his performance review.',
        'The manager had trained Gerald to expose office secrets. He forgot to delete the printer’s memory. Gerald remembered everything, including who stole everyone’s lunch. The night guard slowly closed the break-room door.',
        'At sunrise, Gerald printed one final page: “PROMOTION: YOU.” You became the office’s mysterious new boss. The manager asked if he could keep his job. You handed him the toner. “Explain yourself to Gerald.”'
      ]
    ]
  };
  async function hostedStory(text) {
    if (!window.claude || !window.claude.use) return null;
    await promptReady;
    if (promptError) throw promptError;
    const sm = await window.claude.use('sample');
    if (!sm) return null;
    const run = sm.json(sys() + '\n\nTopic: "' + text + '"\nReturn only the JSON.', { cache: false });
    return parseStory(await Promise.race([run, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 60000))]));
  }
  const DARK_EMO = ['calm', 'sorrow', 'mock', 'menace', 'whisper'];
  function offlineStory(text) {
    const v = build({ text, label: text });
    const raw = '\u201C' + text.replace(/\s+/g, ' ').trim() + '\u201D';
    const storyTone = tone === 'funny' ? 'funny' : 'villain';
    const frame = fresh('offline-' + storyTone, OFFLINE_FRAMES[storyTone]);
    const chapters = frame.map((chapter) => chapter.replace(/\{raw\}/g, raw));
    return { title: v.title, chapters, cues: ['calm', 'flicker', 'glitch', 'dark', 'shake'], emos: DARK_EMO,
      personality: v.personality, power: v.power, quote: v.quote, level: v.level, levelLabel: v.levelLabel };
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
    $('#mode').textContent = serverOn ? 'AI storyteller on: Groq (key from server .env)'
      : 'Offline writer active. Add a Groq key in server .env for AI-written dramas.';
  }
  const EXAMPLES = ['A suspicious pigeon', 'Why Mondays exist', 'The last samosa', 'A very awkward silence', 'Tuesday', 'The office printer'];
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
  // Slow pacing, low pitch, and longer pauses give browser voices a horror tone.
  const EMO = {
    calm: { p: 0.82, r: 0.76, v: 0.94, pause: 700 },
    sorrow: { p: 0.74, r: 0.68, v: 0.84, pause: 950 },
    cold: { p: 0.76, r: 0.7, v: 0.9, pause: 850 },
    whisper: { p: 0.7, r: 0.68, v: 0.75, pause: 900 },
    menace: { p: 0.72, r: 0.68, v: 0.88, pause: 950 },
    rage: { p: 1.05, r: 0.9, v: 1, pause: 550 },
    mock: { p: 0.92, r: 0.78, v: 0.95, pause: 720 }
  };
  const EMPH = /\b(never|always|nobody|everyone|ledger|silence|silent|plan|patience|patient|name|yet|alone|ruin|reckoning|remember|forget|fries|shadow|darkness|night|fear|blood|footsteps|behind|revenge|door)\b/i;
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
        if (pre) o.push({ t: pre, p: p.p + c, r: p.r, v: p.v, pause: 180 });
        o.push({ t: m[0], p: p.p - 0.06, r: p.r - 0.08, v: 1, pause: /[\p{L}\p{N}]/u.test(post) ? 400 : (last ? p.pause : 260) });
        if (/[\p{L}\p{N}]/u.test(post)) o.push({ t: post, p: p.p + c, r: p.r, v: p.v, pause: last ? p.pause : 280 });
      } else o.push({ t: ph, p: p.p + c, r: p.r, v: p.v, pause: last ? p.pause : 280 });
    });
    if (e === 'rage' && o.length) o[0].fx = true;
    return o;
  }
  let vt = 0, talking = false, speechContext = null, speechSource = null, speechAbort = null, speechStop = null;
  const speechCache = new Map();
  const SPEECH_CACHE_LIMIT = 32;
  function setVoiceBtn() { $('#voice').textContent = talking ? 'STOP VOICE' : 'HEAR THE VILLAIN'; }
  function stopVoice() {
    vt++; talking = false;
    if (speechAbort) speechAbort.abort();
    if (speechSource) { try { speechSource.stop(); } catch (e) { /* source may have ended */ } }
    if (speechStop) speechStop();
    if (speechContext) speechContext.close().catch(() => {});
    speechSource = null; speechContext = null; speechAbort = null; speechStop = null;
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
    calm: 'dramatic', sorrow: 'sad', cold: 'deadpan',
    whisper: 'gravelly whisper', menace: 'menacing whisper',
    rage: 'building intensity', mock: 'sarcastic'
  };
  function groqVoiceChunks() {
    const half = store.get().narrationLength !== 'full';
    const chapters = half ? villain.chapters.map((chapter, index) => {
      const sentences = split(chapter);
      return sentences.length ? sentences[index === villain.chapters.length - 1 ? sentences.length - 1 : 0] : chapter;
    }) : villain.chapters;
    const paragraphs = [villain.title].concat(chapters, [villain.quote]);
    const chunks = [];
    let current = '', previousEmotion = '';
    const flush = () => { if (current) { chunks.push(current); current = ''; } };
    paragraphs.forEach((paragraph, index) => {
      if (!half) flush();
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
  async function loadGroqAudio(chunk, voice) {
    const cacheKey = voice + '|' + chunk;
    const cached = speechCache.get(cacheKey);
    if (cached) return cached.slice(0);

    const playbackAbort = speechAbort;
    if (!playbackAbort) throw new Error('Groq playback was stopped');
    const requestAbort = new AbortController();
    const abortRequest = () => requestAbort.abort();
    let timedOut = false;
    const timeout = setTimeout(() => { timedOut = true; requestAbort.abort(); }, 35000);
    playbackAbort.signal.addEventListener('abort', abortRequest, { once: true });
    try {
      const r = await fetch('/api/speech', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: chunk, voice }), signal: requestAbort.signal
      });
      if (!r.ok) {
        let detail = 'HTTP ' + r.status;
        try { detail = (await r.json()).error || detail; } catch (e) { /* response may not be JSON */ }
        const error = new Error(detail); error.status = r.status; throw error;
      }
      const audioData = await r.arrayBuffer();
      speechCache.set(cacheKey, audioData.slice(0));
      if (speechCache.size > SPEECH_CACHE_LIMIT) speechCache.delete(speechCache.keys().next().value);
      return audioData;
    } catch (e) {
      if (timedOut) throw new Error('Groq speech request timed out');
      throw e;
    } finally {
      clearTimeout(timeout);
      playbackAbort.signal.removeEventListener('abort', abortRequest);
    }
  }
  async function playGroqVoice(token, audioReady) {
    const chunks = groqVoiceChunks(), voice = 'troy';
    const settled = (promise) => promise.then((audioData) => ({ audioData }), (error) => ({ error }));
    speechAbort = new AbortController();
    await audioReady;
    let pending = settled(loadGroqAudio(chunks[0], voice));
    for (let i = 0; i < chunks.length; i++) {
      if (token !== vt) return;
      const result = await pending;
      if (result.error) throw result.error;
      const context = speechContext;
      if (!context) return;
      if (i + 1 < chunks.length) pending = settled(loadGroqAudio(chunks[i + 1], voice));
      if (context.state !== 'running') await context.resume();
      const buffer = await context.decodeAudioData(result.audioData.slice(0));
      if (token !== vt) return;
      const source = context.createBufferSource();
      source.buffer = buffer; source.connect(context.destination); speechSource = source;
      await new Promise((resolve, reject) => {
        let finished = false, watchdog;
        const finish = (error) => {
          if (finished) return;
          finished = true; clearTimeout(watchdog); source.onended = null; speechStop = null;
          if (speechSource === source) speechSource = null;
          if (error) reject(error); else resolve();
        };
        speechStop = () => finish();
        source.onended = () => finish();
        watchdog = setTimeout(() => finish(new Error('Groq audio playback stalled')), 45000);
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
    if (serverOn && !isUrduScript) {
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
        if (speechAbort) speechAbort.abort();
        talking = false; speechAbort = null;
        if (speechContext) speechContext.close().catch(() => {});
        speechContext = null; setVoiceBtn();
        toast(quotaError
          ? 'Groq limit reached. Using your device voice; no sign-in needed.'
          : 'Groq narration failed: ' + e.message + '. Using your browser voice.');
        speakBrowser();
      }
      return;
    }
    if (!voiceHintShown) {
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
    if (!text) { $('#err').textContent = 'Enter any topic: a word, question, event, or everyday moment.'; $('#problem').focus(); return; }
    if (/suicide|kill myself|end my life|self[- ]?harm|khudkushi|marna chahta|mar jana chah/i.test(text)) { $('#err').textContent = 'That sounds heavy, and it is not villain material. Please talk to someone you trust or a local helpline. I am here for fries-level problems.'; return; }
    stopVoice(); startAudio();
    $('#forgeMsg').textContent = pick(FORGE); go('forge');
    const t0 = Date.now();
    let v = null;
    if (serverOn) {
      try { v = await proxyStory(text); }
      catch (e) {
        const reason = e && e.name === 'AbortError' ? 'request timed out' : e.message;
        toast('Groq story failed: ' + reason + '. Please check the server Groq key and try again.');
      }
    }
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
  function fillSettings() {
    $('#narrationLength').value = store.get().narrationLength === 'full' ? 'full' : 'half';
  }
  $('#gear').addEventListener('click', () => { fillSettings(); dlg.showModal(); });
  $('#saveSettings').addEventListener('click', () => {
    store.set({ tone, narrationLength: $('#narrationLength').value });
    dlg.close(); updateMode(); toast('Settings saved.');
  });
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
