(() => {
'use strict';

// ---------- Oppsett ----------
const KAT = {
  losne:         { navn: 'Løsne øverst i nakken', kort: 'Løs', rekkefolge: 1 },
  bevegelighet:  { navn: 'Bevegelighet',          kort: 'Bev', rekkefolge: 2 },
  oyne:          { navn: 'Øyne og balanse',       kort: 'Øye', rekkefolge: 3 },
  nerveglidning: { navn: 'Nerveglidning',         kort: 'Ner', rekkefolge: 4 },
  styrke:        { navn: 'Styrke og kontroll',    kort: 'Sty', rekkefolge: 5 },
  toying:        { navn: 'Tøying',                kort: 'Tøy', rekkefolge: 6 },
  pust:          { navn: 'Avspenning',            kort: 'Pust', rekkefolge: 7 },
  massasje:      { navn: 'Selvmassasje',          kort: 'Mas', rekkefolge: 8 },
};
// Fast innhold i hver økt: [kategori, antall]. Resten fylles med variasjon.
// Fokus: løsne øverst i nakken, dyp nakkekontroll, øye/balanse, rolig avslutning.
const MAL = [['losne', 1], ['oyne', 1], ['styrke', 1], ['bevegelighet', 1], ['pust', 1]];
// Maks antall øvelser per kategori i én økt
const MAKS = { losne: 2, bevegelighet: 2, oyne: 2, nerveglidning: 1, styrke: 2, toying: 1, pust: 1 };
// Rekkefølge i dagens økt: stående, sittende, så alt på matta samlet
const STILLINGER = {
  staende: { rekkefolge: 1, gruppe: 'Stående' },
  sittende: { rekkefolge: 2, gruppe: 'Sittende' },
  'alle-fire': { rekkefolge: 3, gruppe: 'På matta' },
  mage: { rekkefolge: 4, gruppe: 'På matta' },
  side: { rekkefolge: 5, gruppe: 'På matta' },
  rygg: { rekkefolge: 6, gruppe: 'På matta' },
};
const stillingAv = e => STILLINGER[e.stilling] || STILLINGER.staende;
function sorterOkt(ids) {
  return ids.slice().sort((a, b) => {
    const ea = byId[a], eb = byId[b];
    return (stillingAv(ea).rekkefolge - stillingAv(eb).rekkefolge)
      || ((KAT[ea.kategori]?.rekkefolge ?? 9) - (KAT[eb.kategori]?.rekkefolge ?? 9));
  });
}
const MAAL_SEK = 600;   // ca. 10 minutter
const KLAR_SEK = 7;     // "gjør deg klar" før hver øvelse
const BYTT_SEK = 4;     // bytte side

const EX = window.EXERCISES || [];
// Et punkt i en rutine er enten en id, eller { id, runder } for flere runder med pause imellom
const punkt = x => (typeof x === 'string' ? { id: x, runder: 1 } : { runder: 1, ...x });
const RUTINER = (window.RUTINER || []).map(r => ({ ...r, ovelser: r.ovelser.map(punkt).filter(p => EX.some(e => e.id === p.id)) }));
// Øvelser som kan velges til dagens økt (idag: false = bare i faste rutiner)
const EX_IDAG = EX.filter(e => e.idag !== false);
const byId = Object.fromEntries(EX.map(e => [e.id, e]));
const $ = s => document.querySelector(s);

// ---------- Lagring ----------
const lager = {
  hent(k, d) { try { const v = localStorage.getItem('nr:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  sett(k, v) { try { localStorage.setItem('nr:' + k, JSON.stringify(v)); } catch {} },
};

// ---------- Hjelpere ----------
const dagNokkel = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const illuSti = ex => ex.illustrasjon ? 'illustrasjoner/' + ex.illustrasjon : '';
const PAUSE_SEK = 20;   // pause mellom runder
const ovelseSek = (ex, runder = 1) =>
  (ex.varighet * (ex.sider ? 2 : 1) + (ex.sider ? BYTT_SEK : 0)) * runder + (runder - 1) * PAUSE_SEK + KLAR_SEK;
const tidTekst = (ex, runder = 1) =>
  (ex.sider ? `2 × ${ex.varighet}s` : `${ex.varighet}s`) + (runder > 1 ? ` · ${runder} runder` : '');

function hash(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return h >>> 0;
}
function mulberry32(a) {
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Historikk ----------
const historikk = () => lager.hent('historikk', []);
function nyligeIds(dager = 2) {
  const grense = Date.now() - dager * 86400000;
  const ids = new Set();
  historikk().filter(h => h.tid >= grense).forEach(h => h.ids.forEach(id => ids.add(id)));
  return ids;
}

// ---------- Dagens økt ----------
function lagOkt(seed) {
  const rng = mulberry32(hash(seed));
  const nylig = nyligeIds();
  // fokus-øvelser velges oftere, nylig gjorte sjeldnere
  const vekt = e => (e.fokus ? 3 : 1) * (nylig.has(e.id) ? 0.25 : 1);
  const valgt = [];
  const brukt = new Set();
  const plukk = kandidater => {
    const ok = kandidater.filter(e => !brukt.has(e.id));
    if (!ok.length) return null;
    let r = rng() * ok.reduce((s, e) => s + vekt(e), 0);
    for (const e of ok) { r -= vekt(e); if (r <= 0) return e; }
    return ok[ok.length - 1];
  };
  const leggTil = e => { if (e) { valgt.push(e); brukt.add(e.id); } };
  const tid = () => valgt.reduce((s, e) => s + ovelseSek(e), 0);

  for (const [kat, n] of MAL) for (let i = 0; i < n; i++) leggTil(plukk(EX_IDAG.filter(e => e.kategori === kat)));
  for (let forsok = 0; forsok < 40 && tid() < MAAL_SEK - 40; forsok++) {
    const antall = k => valgt.filter(v => v.kategori === k).length;
    const e = plukk(EX_IDAG.filter(e => ovelseSek(e) <= MAAL_SEK + 40 - tid() && antall(e.kategori) < (MAKS[e.kategori] ?? 9)));
    if (!e) break;
    leggTil(e);
  }
  return sorterOkt(valgt.map(e => e.id));
}

function dagensPlan(nyVariant = false) {
  const idag = dagNokkel();
  let plan = lager.hent('plan', null);
  const gyldig = plan && plan.dato === idag && plan.ids.every(id => byId[id]);
  if (!gyldig || nyVariant) {
    const variant = gyldig ? plan.variant + 1 : 0;
    plan = { dato: idag, variant, ids: lagOkt(idag + ':' + variant) };
    lager.sett('plan', plan);
  }
  return { ...plan, ids: sorterOkt(plan.ids) };
}

// ---------- Visning: I dag ----------
function minibilde(ex) {
  return ex.illustrasjon
    ? `<img class="minibilde" src="${esc(illuSti(ex))}" alt="">`
    : `<span class="minibilde tom">${esc(KAT[ex.kategori]?.kort ?? '')}</span>`;
}

// ---------- Spotify ----------
// Åpner en spilleliste i Spotify-appen. Trykk play der, og gå tilbake hit.
const STANDARD_LISTE = 'https://open.spotify.com/artist/6GUg2fRLklsnSJsG3PrTt0'; // Secret Garden
const mobil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
function spotifyLenke() {
  const url = lager.hent('spotify', STANDARD_LISTE);
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|artist)\/([A-Za-z0-9]+)/);
  // På mobil åpner spotify:-lenken appen direkte
  return mobil && m ? `spotify:${m[1]}:${m[2]}` : url;
}
function visSpotify() {
  $('#spotify').href = spotifyLenke();
  const egen = lager.hent('spotify', STANDARD_LISTE) !== STANDARD_LISTE;
  $('#spotify-navn').textContent = egen ? 'Din egen spilleliste' : 'Secret Garden. Trykk på tilfeldig avspilling (shuffle) i Spotify og gå tilbake hit.';
}
function endreSpotify() {
  const naa = lager.hent('spotify', STANDARD_LISTE);
  const svar = prompt('Lim inn lenken til en Spotify-spilleliste eller artist (i Spotify: ··· → Del → Kopier lenke).\nLa feltet stå tomt for å gå tilbake til Secret Garden.', naa === STANDARD_LISTE ? '' : naa);
  if (svar === null) return;
  const v = svar.trim();
  if (!v) lager.sett('spotify', STANDARD_LISTE);
  else if (/^https:\/\/open\.spotify\.com\//.test(v)) lager.sett('spotify', v.split('?')[0]);
  else { alert('Det ser ikke ut som en Spotify-lenke. Den skal starte med https://open.spotify.com/'); return; }
  visSpotify();
}

function visIdag() {
  const plan = dagensPlan();
  const oks = plan.ids.map(id => byId[id]);
  const sek = oks.reduce((s, e) => s + ovelseSek(e), 0);
  $('#dato').textContent = new Date().toLocaleDateString('no', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#okt-info').textContent = `${oks.length} øvelser · ca. ${Math.round(sek / 60)} min`;
  let forrigeGruppe = '';
  $('#okt-liste').innerHTML = oks.map(e => {
    const gruppe = stillingAv(e).gruppe;
    const overskrift = gruppe !== forrigeGruppe ? `<li class="gruppe">${esc(gruppe)}</li>` : '';
    forrigeGruppe = gruppe;
    return overskrift + `
    <li>${minibilde(e)}
      <div class="navn">${esc(e.navn)}<br><span class="merke">${esc(KAT[e.kategori]?.navn)}</span></div>
      <span class="sek">${e.sider ? `2 × ${e.varighet}s` : `${e.varighet}s`}</span>
    </li>`;
  }).join('');

  const gjortDager = new Set(historikk().filter(h => h.full).map(h => h.dato));
  const dager = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = dagNokkel(d);
    dager.push(`<div class="dag ${gjortDager.has(k) ? 'gjort' : ''} ${i === 0 ? 'idag' : ''}"><span></span>${d.toLocaleDateString('no', { weekday: 'short' }).replace('.', '')}</div>`);
  }
  $('#uke').innerHTML = dager.join('');
}

// ---------- Visning: Rutiner ----------
function visRutiner() {
  $('#rutiner').innerHTML = RUTINER.length ? RUTINER.map(r => {
    const sek = r.ovelser.reduce((s, p) => s + ovelseSek(byId[p.id], p.runder), 0);
    const sist = historikk().filter(h => h.rutine === r.id).pop();
    const igaar = new Date(); igaar.setDate(igaar.getDate() - 1);
    const forTidlig = r.hvileDag && sist && (sist.dato === dagNokkel() || sist.dato === dagNokkel(igaar));
    return `<div class="kort okt">
      <h2>${esc(r.navn)}</h2>
      <p class="liten">${r.ovelser.length} øvelser · ca. ${Math.round(sek / 60)} min</p>
      ${r.beskrivelse ? `<p>${esc(r.beskrivelse)}</p>` : ''}
      ${r.merknad ? `<p class="tips">${esc(r.merknad)}</p>` : ''}
      ${forTidlig ? `<p class="forsiktig">Gjort ${sist.dato === dagNokkel() ? 'i dag' : 'i går'}. Vent en dag før neste gang.</p>` : ''}
      <ol class="okt-liste">${r.ovelser.map(p => { const e = byId[p.id]; return `
        <li>${minibilde(e)}
          <div class="navn">${esc(e.navn)}<br><span class="merke">${esc(KAT[e.kategori]?.navn)}</span></div>
          <span class="sek">${tidTekst(e, p.runder)}</span>
        </li>`; }).join('')}</ol>
      <button class="knapp primar stor" data-rutine="${esc(r.id)}">Start ${esc(r.navn)}</button>
    </div>`;
  }).join('') : '<p class="liten">Ingen rutiner lagt inn ennå.</p>';
}

// ---------- Visning: Øvelser ----------
let filter = 'alle';
function visBibliotek() {
  const knapper = [['alle', 'Alle'], ...Object.entries(KAT).map(([k, v]) => [k, v.navn])];
  $('#filtre').innerHTML = knapper.map(([k, n]) =>
    `<button data-kat="${k}" aria-pressed="${filter === k}">${esc(n)}</button>`).join('');
  const q = $('#sok').value.trim().toLowerCase();
  const liste = EX
    .filter(e => filter === 'alle' || e.kategori === filter)
    .filter(e => !q || (e.navn + ' ' + e.beskrivelse).toLowerCase().includes(q))
    .sort((a, b) => a.navn.localeCompare(b.navn, 'no'));
  $('#bibliotek').innerHTML = liste.length ? liste.map(e => `
    <details class="ovelse">
      <summary>${minibilde(e)}
        <div class="navn">${esc(e.navn)}<br>
          <span class="merke">${esc(KAT[e.kategori]?.navn)}</span>${e.eksempel ? '<span class="merke eks" title="Generell eksempeløvelse – juster eller bytt ut">eksempel</span>' : ''}
        </div>
        <span class="liten">${e.sider ? `2 × ${e.varighet}s` : `${e.varighet}s`}</span>
      </summary>
      <div class="innhold">
        ${e.illustrasjon ? `<img src="${esc(illuSti(e))}" alt="Illustrasjon av ${esc(e.navn)}" loading="lazy">` : ''}
        <p>${esc(e.beskrivelse)}</p>
        ${e.tips ? `<p class="tips">${esc(e.tips)}</p>` : ''}
        ${e.forsiktig ? `<p class="forsiktig">${esc(e.forsiktig)}</p>` : ''}
        ${e.utstyr?.length ? `<p class="liten">Utstyr: ${esc(e.utstyr.join(', '))}</p>` : ''}
        <div class="rad">
          <button class="knapp" data-prov="${esc(e.id)}">Prøv denne</button>
          ${e.kilde ? `<a href="${esc(e.kilde)}" target="_blank" rel="noopener">Se original video ↗</a>` : ''}
        </div>
      </div>
    </details>`).join('') : '<p class="liten">Ingen øvelser passer søket.</p>';
}

// ---------- Lyd og tale ----------
let lydPa = lager.hent('lyd', true);
let audio;
try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch {}
function pip(frekvens = 880, lengde = 0.12, styrke = 0.25) {
  if (!lydPa) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = frekvens; o.type = 'sine';
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(styrke, audio.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + lengde);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + lengde + 0.02);
  } catch {}
}
let stemme = null;
function finnStemme() {
  const s = window.speechSynthesis?.getVoices() || [];
  stemme = s.find(v => /^(nb|no|nn)/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { finnStemme(); speechSynthesis.onvoiceschanged = finnStemme; }
function si(tekst, avbryt = true, fart = 1) {
  if (!lydPa || !('speechSynthesis' in window)) return;
  if (avbryt) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst);
  u.lang = stemme?.lang || 'nb-NO';
  if (stemme) u.voice = stemme;
  u.rate = fart;
  speechSynthesis.speak(u);
}
// ---------- Bakgrunnslyd ----------
// Et rolig, generert lydteppe (ingen lydfiler, ingen rettigheter). Akkordene skifter sakte.
const AKKORDER = [
  [130.81, 196.00, 246.94, 329.63], // Cmaj7
  [110.00, 164.81, 196.00, 246.94], // Am7
  [87.31, 130.81, 164.81, 220.00],  // Fmaj7
  [98.00, 146.83, 196.00, 246.94],  // G
];
let musikkPa = lager.hent('musikk', false);
let teppe = null;
function startTeppe() {
  if (teppe) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume?.();
    const t = audio.currentTime;
    const hoved = audio.createGain();
    hoved.gain.setValueAtTime(0.0001, t);
    hoved.gain.exponentialRampToValueAtTime(0.05, t + 4);
    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 900;
    filter.connect(hoved).connect(audio.destination);
    // langsom "pust" i volumet
    const lfo = audio.createOscillator(), lfoG = audio.createGain();
    lfo.frequency.value = 0.08; lfoG.gain.value = 0.012;
    lfo.connect(lfoG).connect(hoved.gain); lfo.start();
    const stemmer = AKKORDER[0].flatMap((f, i) => [-3, 3].map(detune => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = i === 0 ? 'triangle' : 'sine';
      o.frequency.value = f; o.detune.value = detune;
      g.gain.value = i === 0 ? 0.35 : 0.22;
      o.connect(g).connect(filter); o.start();
      return { o, i };
    }));
    let nr = 0;
    const bytt = () => {
      nr = (nr + 1) % AKKORDER.length;
      const tt = audio.currentTime;
      stemmer.forEach(({ o, i }) => o.frequency.setTargetAtTime(AKKORDER[nr][i], tt, 1.5));
    };
    teppe = { hoved, lfo, stemmer, intervall: setInterval(bytt, 9000) };
  } catch { teppe = null; }
}
function stoppTeppe() {
  if (!teppe) return;
  const { hoved, lfo, stemmer, intervall } = teppe;
  teppe = null;
  clearInterval(intervall);
  const t = audio.currentTime;
  hoved.gain.cancelScheduledValues(t);
  hoved.gain.setValueAtTime(Math.max(hoved.gain.value, 0.0001), t);
  hoved.gain.exponentialRampToValueAtTime(0.0001, t + 2);
  setTimeout(() => { stemmer.forEach(({ o }) => o.stop()); lfo.stop(); }, 2200);
}
function oppdaterMusikkKnapp() {
  document.querySelectorAll('#musikk, #m-musikk').forEach(b => {
    b.classList.toggle('av', !musikkPa);
    b.setAttribute('aria-pressed', String(musikkPa));
  });
}

function oppdaterLydKnapp() {
  document.querySelectorAll('#lyd, #m-lyd').forEach(b => {
    b.textContent = lydPa ? '🔊' : '🔇';
    b.setAttribute('aria-pressed', String(lydPa));
  });
}

// ---------- Spiller ----------
let sp = null; // { steg, i, start, brukt, pause, telles, lagre, timer }
let wakeLock = null;

function byggSteg(liste) {
  const steg = [];
  for (const p of liste.map(punkt)) {
    const ex = byId[p.id];
    if (!ex) continue;
    steg.push({ type: 'klar', ex, dur: KLAR_SEK });
    for (let r = 0; r < p.runder; r++) {
      const runde = p.runder > 1 ? `Runde ${r + 1} av ${p.runder}` : '';
      const med = t => [runde, t].filter(Boolean).join(' · ');
      if (r > 0) steg.push({ type: 'pause', ex, side: `Runde ${r + 1} starter snart`, dur: PAUSE_SEK });
      if (ex.sider) {
        steg.push({ type: 'jobb', ex, side: med('Venstre side'), dur: ex.varighet });
        steg.push({ type: 'bytt', ex, side: 'Bytt til høyre side', dur: BYTT_SEK });
        steg.push({ type: 'jobb', ex, side: med('Høyre side'), dur: ex.varighet });
      } else {
        steg.push({ type: 'jobb', ex, side: runde, dur: ex.varighet });
      }
    }
  }
  return steg;
}

async function holdSkjermPa(pa) {
  try {
    if (pa && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!pa && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch {}
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && (sp || med) && !wakeLock) holdSkjermPa(true);
});

function startSpiller(liste, lagre, rutine = null) {
  const ids = liste.map(p => punkt(p).id);
  const steg = byggSteg(liste);
  if (!steg.length) return;
  pip(660, 0.05); // låser opp lyd på mobil (krever brukerklikk)
  sp = { ids, rutine, steg, i: 0, start: performance.now(), brukt: 0, pause: false, telles: -1, lagre, timer: null };
  $('#spiller').hidden = false;
  document.body.style.overflow = 'hidden';
  holdSkjermPa(true);
  if (musikkPa) startTeppe();
  gaaTil(0);
  sp.timer = setInterval(tikk, 200);
}

function gaaTil(i) {
  if (i < 0) i = 0;
  if (i >= sp.steg.length) return fullfor();
  sp.i = i; sp.start = performance.now(); sp.brukt = 0; sp.telles = -1;
  const s = sp.steg[i];
  const ex = s.ex;
  const spiller = $('#spiller');
  spiller.classList.toggle('klar', s.type !== 'jobb');

  $('#fase').textContent = s.type === 'klar' ? 'Gjør deg klar' : s.type === 'bytt' ? 'Bytt side' : s.type === 'pause' ? 'Pause' : (KAT[ex.kategori]?.navn || '');
  $('#sp-navn').textContent = ex.navn;
  $('#sp-side').textContent = s.type === 'klar' ? (ex.sider ? 'Starter på venstre side' : '') : (s.side || '');
  const sti = illuSti(ex);
  const img = $('#sp-illu img');
  if (sti && (!img || img.getAttribute('src') !== sti)) $('#sp-illu').innerHTML = `<img src="${esc(sti)}" alt="Illustrasjon av ${esc(ex.navn)}">`;
  else if (!sti) $('#sp-illu').innerHTML = '';
  // Illustrasjoner viser venstre side; speilvend for høyre
  $('#sp-illu').classList.toggle('speil', !!ex.sider && /Høyre/.test(s.side || ''));
  $('#sp-beskr').textContent = ex.beskrivelse;
  $('#sp-tips').textContent = ex.tips || '';
  $('#sp-forsiktig').textContent = ex.forsiktig || '';

  const ovelseNr = new Set(sp.steg.slice(0, i + 1).map(x => x.ex.id)).size;
  const antall = new Set(sp.steg.map(x => x.ex.id)).size;
  $('#teller').textContent = `${ovelseNr}/${antall}`;
  const nesteEx = sp.steg.slice(i + 1).find(x => x.ex.id !== ex.id)?.ex;
  $('#sp-neste').textContent = nesteEx ? `Neste: ${nesteEx.navn}` : 'Siste øvelse';

  if (s.type === 'klar') si(`Neste: ${ex.navn}. ${ex.beskrivelse}`);
  else if (s.type === 'bytt') si('Bytt side');
  else if (s.type === 'pause') si('Pause');
  else { pip(990, 0.25); if (s.side) si(s.side, false); }
  tikk();
}

function tikk() {
  if (!sp) return;
  const s = sp.steg[sp.i];
  const brukt = sp.brukt + (sp.pause ? 0 : (performance.now() - sp.start) / 1000);
  const igjen = s.dur - brukt;
  $('#sp-tid').textContent = mmss(Math.ceil(igjen));
  $('#framdrift-steg').style.width = Math.min(100, (brukt / s.dur) * 100) + '%';
  const tot = sp.steg.reduce((a, x) => a + x.dur, 0);
  const ferdigSek = sp.steg.slice(0, sp.i).reduce((a, x) => a + x.dur, 0) + Math.min(brukt, s.dur);
  $('#framdrift-total').style.width = (ferdigSek / tot) * 100 + '%';

  const hel = Math.ceil(igjen);
  if (hel !== sp.telles) {
    sp.telles = hel;
    if (hel <= 3 && hel >= 1 && s.dur > 3) pip(s.type === 'jobb' ? 660 : 880, 0.1);
  }
  if (igjen <= 0) gaaTil(sp.i + 1);
}

function settPause(p) {
  if (!sp || sp.pause === p) return;
  if (p) { sp.brukt += (performance.now() - sp.start) / 1000; window.speechSynthesis?.cancel(); }
  else sp.start = performance.now();
  sp.pause = p;
  $('#pause').textContent = p ? '▶' : '❚❚';
  $('#pause').setAttribute('aria-label', p ? 'Fortsett' : 'Pause');
}

function hoppOvelse(retning) {
  if (!sp) return;
  const naa = sp.steg[sp.i].ex.id;
  let i = sp.i;
  if (retning > 0) {
    while (i < sp.steg.length && sp.steg[i].ex.id === naa) i++;
  } else {
    // til start av denne øvelsen, eller forrige hvis vi allerede er i starten
    let forste = i; while (forste > 0 && sp.steg[forste - 1].ex.id === naa) forste--;
    if (forste === i || (sp.brukt + (performance.now() - sp.start) / 1000) < 2) {
      i = forste - 1;
      if (i < 0) i = 0;
      else { const forrige = sp.steg[i].ex.id; while (i > 0 && sp.steg[i - 1].ex.id === forrige) i--; }
    } else i = forste;
  }
  settPause(false);
  gaaTil(i);
}

function stoppSpiller() {
  if (!sp) return;
  clearInterval(sp.timer);
  window.speechSynthesis?.cancel();
  holdSkjermPa(false);
  stoppTeppe();
  sp = null;
  $('#spiller').hidden = true;
  $('#pause').textContent = '❚❚';
  document.body.style.overflow = '';
}

function fullfor() {
  const { ids, steg, lagre, rutine } = sp;
  const sek = steg.reduce((a, x) => a + x.dur, 0);
  stoppSpiller();
  pip(880, 0.15); setTimeout(() => pip(1175, 0.3), 180);
  si('Ferdig. Bra jobba!');
  if (lagre) {
    const h = historikk();
    h.push({ dato: dagNokkel(), tid: Date.now(), ids, sek, full: true, ...(rutine ? { rutine } : {}) });
    lager.sett('historikk', h.slice(-500));
  }
  $('#ferdig-info').textContent = `${ids.length} ${ids.length === 1 ? 'øvelse' : 'øvelser'} · ${mmss(sek)} min`;
  $('#ferdig').hidden = false;
  visIdag();
}

// ---------- Symptomlogg ----------
// Én registrering per dag: { dato, tid, nakke, svimmel, energi, notat }
const MAAL = [
  { k: 'nakke',   navn: 'Nakke',       farge: '#D85A30', strek: '' },
  { k: 'svimmel', navn: 'Svimmelhet',  farge: '#7F77DD', strek: '6 4' },
  { k: 'energi',  navn: 'Energi',      farge: '#1D9E75', strek: '2 4' },
];
const logg = () => lager.hent('logg', []);

function visLogg() {
  const alle = logg();
  const idag = alle.find(l => l.dato === dagNokkel());
  const forrige = idag || alle[alle.length - 1];
  for (const m of MAAL) {
    const v = forrige ? forrige[m.k] : (m.k === 'energi' ? 5 : 0);
    $(`#logg-${m.k}`).value = v;
    $(`#logg-${m.k}-v`).textContent = v;
  }
  $('#logg-notat').value = idag?.notat || '';
  $('#logg-lagre').textContent = idag ? 'Oppdater dagens registrering' : 'Lagre';
  tegnGraf(alle);
  const oktDager = new Set(historikk().filter(h => h.full).map(h => h.dato));
  $('#logg-liste').innerHTML = alle.length ? alle.slice().reverse().slice(0, 60).map(l => `
    <li><span class="liten">${esc(new Date(l.dato + 'T12:00').toLocaleDateString('no', { weekday: 'short', day: 'numeric', month: 'short' }))}${oktDager.has(l.dato) ? ' · økt' : ''}</span>
      <span>Nakke ${l.nakke} · Svimmel ${l.svimmel} · Energi ${l.energi}</span>
      ${l.notat ? `<span class="liten">${esc(l.notat)}</span>` : ''}
    </li>`).join('') : '<li class="liten">Ingen registreringer ennå.</li>';
}

function tegnGraf(alle) {
  const W = 360, H = 180, V = 26, T = 10, B = 30, dager = 30;
  const x = i => V + (i / (dager - 1)) * (W - V - 10);
  const y = v => T + (1 - v / 10) * (H - T - B);
  const datoer = [];
  for (let i = dager - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); datoer.push(dagNokkel(d)); }
  const perDag = Object.fromEntries(alle.map(l => [l.dato, l]));
  const oktDager = new Set(historikk().filter(h => h.full).map(h => h.dato));
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Symptomer siste 30 dager">`;
  for (const v of [0, 5, 10]) svg += `<line x1="${V}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${V - 8}" y="${y(v) + 4}" text-anchor="end" class="akse">${v}</text>`;
  datoer.forEach((d, i) => {
    if (oktDager.has(d)) svg += `<rect x="${x(i) - 4}" y="${H - B + 8}" width="8" height="8" rx="2" class="oktdag"/>`;
  });
  svg += `<text x="${V}" y="${H - 2}" class="akse">${esc(new Date(datoer[0] + 'T12:00').toLocaleDateString('no', { day: 'numeric', month: 'short' }))}</text>`;
  svg += `<text x="${W - 10}" y="${H - 2}" text-anchor="end" class="akse">i dag</text>`;
  for (const m of MAAL) {
    const pkt = datoer.map((d, i) => perDag[d] ? [x(i), y(perDag[d][m.k])] : null);
    // linja går mellom registrerte dager, også over dager uten registrering
    const med = pkt.filter(Boolean);
    if (med.length > 1) svg += `<polyline fill="none" stroke="${m.farge}" stroke-width="2" stroke-dasharray="${m.strek}" stroke-linejoin="round" points="${med.map(p => p.join(',')).join(' ')}"/>`;
    pkt.forEach(p => { if (p) svg += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${m.farge}"/>`; });
  }
  $('#logg-graf').innerHTML = svg + '</svg>';
}

function lagreLogg() {
  const alle = logg().filter(l => l.dato !== dagNokkel());
  const ny = { dato: dagNokkel(), tid: Date.now(), notat: $('#logg-notat').value.trim().slice(0, 500) };
  for (const m of MAAL) ny[m.k] = Number($(`#logg-${m.k}`).value);
  alle.push(ny);
  alle.sort((a, b) => a.dato.localeCompare(b.dato));
  lager.sett('logg', alle.slice(-1000));
  visLogg();
  $('#logg-melding').textContent = 'Lagret.';
  setTimeout(() => { $('#logg-melding').textContent = ''; }, 2500);
}

function lastNed() {
  const oktDager = new Set(historikk().filter(h => h.full).map(h => h.dato));
  const rader = [['dato', 'nakke', 'svimmelhet', 'energi', 'okt', 'notat']]
    .concat(logg().map(l => [l.dato, l.nakke, l.svimmel, l.energi, oktDager.has(l.dato) ? 'ja' : 'nei', '"' + (l.notat || '').replace(/"/g, '""') + '"']));
  const blob = new Blob(['﻿' + rader.map(r => r.join(';')).join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nakkerutine-logg-${dagNokkel()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- Meditasjon ----------
const MEDITASJONER = window.MEDITASJONER || [];
const medLogg = () => lager.hent('meditasjoner', []);
let med = null; // { m, start, brukt, pause, vist, fase, syklus, timer }

function visMeditasjoner() {
  const logg = medLogg();
  const igaar = new Date(); igaar.setDate(igaar.getDate() - 1);
  const naar = d => d === dagNokkel() ? 'i dag' : d === dagNokkel(igaar) ? 'i går' : new Date(d + 'T12:00').toLocaleDateString('no', { day: 'numeric', month: 'short' });
  $('#meditasjoner').innerHTML = MEDITASJONER.map(m => {
    const sist = logg.filter(l => l.id === m.id).pop();
    return `<div class="kort okt">
      <h2>${esc(m.navn)}</h2>
      <p class="liten">${Math.round(m.varighet / 60)} min${sist ? ' · sist ' + esc(naar(sist.dato)) : ''}</p>
      <p>${esc(m.beskrivelse)}</p>
      <button class="knapp primar stor" data-med="${esc(m.id)}">Start ${esc(m.navn.toLowerCase())}</button>
    </div>`;
  }).join('') + '<p class="liten">Tips: slå på ♪ eller start Secret Garden i Spotify før du begynner.</p>';
}

function startMeditasjon(id) {
  const m = MEDITASJONER.find(x => x.id === id);
  if (!m || sp) return;
  pip(523, 0.6, 0.06); // låser opp lyd på mobil og gir en myk start
  med = { m, start: performance.now(), brukt: 0, pause: false, vist: -1, fase: '', syklus: -1, timer: null };
  $('#m-navn').textContent = m.navn;
  $('#m-tekst').textContent = '';
  $('#m-pustetekst').textContent = '';
  $('#med-spiller').classList.toggle('rolig', !m.pust);
  $('#med-spiller').hidden = false;
  $('#m-pause').textContent = '❚❚';
  document.body.style.overflow = 'hidden';
  holdSkjermPa(true);
  if (musikkPa) startTeppe();
  med.timer = setInterval(medTikk, 100);
  medTikk();
}

const myk = x => (1 - Math.cos(Math.PI * x)) / 2;
function medTikk() {
  if (!med) return;
  const { m } = med;
  const tid = med.brukt + (med.pause ? 0 : (performance.now() - med.start) / 1000);
  if (tid >= m.varighet) return fullforMeditasjon();
  $('#m-tid').textContent = mmss(Math.ceil(m.varighet - tid));
  $('#m-framdrift').style.width = (tid / m.varighet) * 100 + '%';

  // Tekst som skal vises/leses nå
  let idx = -1;
  m.deler.forEach((d, i) => { if (d.t <= tid) idx = i; });
  if (idx !== med.vist && idx >= 0) {
    med.vist = idx;
    $('#m-tekst').textContent = m.deler[idx].tekst;
    if (!med.pause) si(m.deler[idx].tekst, true, 0.9);
  }

  // Pustesirkel
  const sirkel = $('#m-sirkel');
  if (m.pust && tid >= m.pust.fra && tid < m.pust.til) {
    const lengde = m.pust.inn + m.pust.ut;
    const t = (tid - m.pust.fra) % lengde;
    const syklus = Math.floor((tid - m.pust.fra) / lengde);
    const inn = t < m.pust.inn;
    const skala = inn ? 0.55 + 0.45 * myk(t / m.pust.inn) : 1 - 0.45 * myk((t - m.pust.inn) / m.pust.ut);
    sirkel.style.transform = `scale(${skala.toFixed(3)})`;
    const fase = inn ? 'inn' : 'ut';
    $('#m-pustetekst').textContent = inn ? 'Pust inn' : 'Pust ut';
    if (fase !== med.fase && !med.pause) {
      med.fase = fase;
      // myk tone ved hvert skifte, så det kan følges med lukkede øyne
      if (lydPa) pip(inn ? 392 : 294, inn ? 0.5 : 0.8, 0.05);
      // si "inn"/"ut" de første rundene
      if (syklus < 3) si(inn ? 'Inn' : 'Ut', false, 0.9);
      med.syklus = syklus;
    }
  } else if (m.pust) {
    sirkel.style.transform = 'scale(0.55)';
    $('#m-pustetekst').textContent = '';
  } else {
    sirkel.style.transform = '';
  }
}

function settMedPause(p) {
  if (!med || med.pause === p) return;
  if (p) { med.brukt += (performance.now() - med.start) / 1000; window.speechSynthesis?.cancel(); }
  else med.start = performance.now();
  med.pause = p;
  $('#m-pause').textContent = p ? '▶' : '❚❚';
  $('#m-pause').setAttribute('aria-label', p ? 'Fortsett' : 'Pause');
  $('#med-spiller').classList.toggle('pauset', p);
}

function stoppMeditasjon() {
  if (!med) return;
  clearInterval(med.timer);
  med = null;
  window.speechSynthesis?.cancel();
  holdSkjermPa(false);
  stoppTeppe();
  $('#med-spiller').hidden = true;
  $('#med-spiller').classList.remove('pauset');
  document.body.style.overflow = '';
}

function fullforMeditasjon() {
  const { m } = med;
  stoppMeditasjon();
  pip(523, 1.2, 0.07); setTimeout(() => pip(659, 1.6, 0.06), 400);
  const logg = medLogg();
  logg.push({ id: m.id, dato: dagNokkel(), tid: Date.now(), sek: m.varighet });
  lager.sett('meditasjoner', logg.slice(-500));
  $('#ferdig-info').textContent = `${m.navn} · ${mmss(m.varighet)} min`;
  $('#ferdig').hidden = false;
  visMeditasjoner();
}

$('#meditasjoner').addEventListener('click', e => { const id = e.target.closest('[data-med]')?.dataset.med; if (id) startMeditasjon(id); });
$('#m-pause').addEventListener('click', () => settMedPause(!med?.pause));
$('#m-avslutt').addEventListener('click', stoppMeditasjon);
$('#m-musikk').addEventListener('click', () => $('#musikk').click());
$('#m-lyd').addEventListener('click', () => $('#lyd').click());

// ---------- Hendelser ----------
function byttVis(navn) {
  document.querySelectorAll('.faner button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.vis === navn)));
  for (const v of ['idag', 'rutiner', 'meditasjon', 'ovelser', 'logg']) $('#vis-' + v).hidden = navn !== v;
  if (navn === 'ovelser') visBibliotek(); else if (navn === 'logg') visLogg(); else if (navn === 'rutiner') visRutiner();
  else if (navn === 'meditasjon') visMeditasjoner(); else visIdag();
  window.scrollTo(0, 0);
}
for (const m of MAAL) $(`#logg-${m.k}`).addEventListener('input', e => { $(`#logg-${m.k}-v`).textContent = e.target.value; });
$('#logg-lagre').addEventListener('click', lagreLogg);
$('#rutiner').addEventListener('click', e => {
  const r = RUTINER.find(x => x.id === e.target.closest('[data-rutine]')?.dataset.rutine);
  if (r) startSpiller(r.ovelser, true, r.id);
});
$('#logg-last-ned').addEventListener('click', lastNed);
$('#ferdig-logg').addEventListener('click', () => { $('#ferdig').hidden = true; byttVis('logg'); });
document.querySelectorAll('.faner button').forEach(b => b.addEventListener('click', () => byttVis(b.dataset.vis)));
$('#ny-okt').addEventListener('click', () => { dagensPlan(true); visIdag(); });
$('#spotify-endre').addEventListener('click', endreSpotify);
$('#start').addEventListener('click', () => startSpiller(dagensPlan().ids, true));
$('#filtre').addEventListener('click', e => { const k = e.target.closest('button')?.dataset.kat; if (k) { filter = k; visBibliotek(); } });
$('#sok').addEventListener('input', visBibliotek);
$('#bibliotek').addEventListener('click', e => { const id = e.target.closest('[data-prov]')?.dataset.prov; if (id) startSpiller([id], false); });
$('#pause').addEventListener('click', () => settPause(!sp?.pause));
$('#neste').addEventListener('click', () => hoppOvelse(1));
$('#forrige').addEventListener('click', () => hoppOvelse(-1));
$('#avslutt').addEventListener('click', () => { if (confirm('Avslutte økten?')) stoppSpiller(); });
$('#musikk').addEventListener('click', () => {
  musikkPa = !musikkPa; lager.sett('musikk', musikkPa); oppdaterMusikkKnapp();
  if (musikkPa && (sp || med)) startTeppe(); else stoppTeppe();
});
$('#lyd').addEventListener('click', () => { lydPa = !lydPa; lager.sett('lyd', lydPa); oppdaterLydKnapp(); if (!lydPa) window.speechSynthesis?.cancel(); });
$('#ferdig-ok').addEventListener('click', () => { $('#ferdig').hidden = true; });
document.addEventListener('keydown', e => {
  if (!sp) return;
  if (e.key === ' ') { e.preventDefault(); settPause(!sp.pause); }
  else if (e.key === 'ArrowRight') hoppOvelse(1);
  else if (e.key === 'ArrowLeft') hoppOvelse(-1);
  else if (e.key === 'Escape') stoppSpiller();
});

oppdaterLydKnapp();
oppdaterMusikkKnapp();
visSpotify();
visIdag();

// Offline-støtte kun på publisert side (https), så lokal testing alltid viser nyeste filer
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const hadde = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(r => r.update())
    .catch(() => {});
  // Når en ny versjon tar over: last siden på nytt én gang, så alle filer er fra samme versjon
  let lastetPaNytt = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadde || lastetPaNytt || sp || med) return;
    lastetPaNytt = true;
    location.reload();
  });
}
})();
