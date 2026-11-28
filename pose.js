// Lager strekfigur-animasjon fra en video med MediaPipe Pose Landmarker.
import { FilesetResolver, PoseLandmarker } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs';

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
const MODELL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const FPS = 15;          // bilder per sekund som analyseres
const MAKS_SEK = 60;     // lengste video som behandles

const $ = s => document.querySelector(s);
const status = t => { $('#status').textContent = t; };
const framdrift = x => { $('#framdrift').style.width = Math.round(x * 100) + '%'; };

let modell = null;
async function hentModell() {
  if (modell) return modell;
  status('Laster kroppsgjenkjenning (første gang kan ta litt tid) …');
  const filer = await FilesetResolver.forVisionTasks(WASM);
  const lag = delegate => PoseLandmarker.createFromOptions(filer, {
    baseOptions: { modelAssetPath: MODELL, delegate },
    runningMode: 'VIDEO',
    numPoses: 1,
  });
  try { modell = await lag('GPU'); } catch { modell = await lag('CPU'); }
  return modell;
}

const vent = (el, hendelse, ms = 3000) => new Promise(res => {
  const t = setTimeout(res, ms);
  el.addEventListener(hendelse, () => { clearTimeout(t); res(); }, { once: true });
});

async function behandle(fil) {
  const video = $('#video');
  $('#resultat').hidden = true;
  stoppFigur?.();
  framdrift(0);
  video.src = URL.createObjectURL(fil);
  status('Leser video …');
  await vent(video, 'loadeddata', 8000);
  if (!video.videoWidth) throw new Error('Klarte ikke å lese videoen. Prøv en annen fil (MP4 eller MOV).');
  // iOS trenger at videoen har spilt et øyeblikk før bildene kan leses
  try { await video.play(); video.pause(); } catch {}
  // Noen videoer (f.eks. WebM) oppgir ikke lengden før man har spolt til slutten
  if (!isFinite(video.duration)) {
    video.currentTime = 1e9;
    await vent(video, 'durationchange', 3000);
    video.currentTime = 0;
    await vent(video, 'seeked', 1500);
  }

  const lm = await hentModell();
  const lengde = Math.min(video.duration || 0, MAKS_SEK);
  if (!lengde) throw new Error('Videoen ser ut til å være tom.');
  const antall = Math.max(1, Math.floor(lengde * FPS));
  const rammer = [];
  let sistTid = -1;
  for (let i = 0; i < antall; i++) {
    const t = i / FPS;
    video.currentTime = Math.min(t, video.duration - 0.01);
    await vent(video, 'seeked', 1500);
    const ms = Math.max(sistTid + 1, Math.round(t * 1000));
    sistTid = ms;
    const res = lm.detectForVideo(video, ms);
    rammer.push(res.landmarks?.[0] || null);
    framdrift((i + 1) / antall);
    status(`Analyserer bevegelsen … ${Math.round(((i + 1) / antall) * 100)} %`);
  }

  const funnet = rammer.filter(Boolean).length;
  if (!funnet) throw new Error('Fant ingen person i videoen. Sørg for at hele kroppen er synlig og at det er godt lys.');

  // Fyll hull (bilder uten treff) med nærmeste bilde som har treff
  let forrige = rammer.find(Boolean);
  for (let i = 0; i < rammer.length; i++) { if (rammer[i]) forrige = rammer[i]; else rammer[i] = forrige; }

  // Glatt ut små hopp: glidende snitt over 5 bilder
  const glattet = rammer.map((_, i) => rammer[i].map((_, j) => {
    let x = 0, y = 0, v = 0, n = 0;
    for (let k = Math.max(0, i - 2); k <= Math.min(rammer.length - 1, i + 2); k++) {
      x += rammer[k][j].x; y += rammer[k][j].y; v += rammer[k][j].visibility ?? 1; n++;
    }
    const r = a => Math.round(a * 1000) / 1000;
    return [r(x / n), r(y / n), r(v / n)];
  }));

  const data = { versjon: 1, fps: FPS, aspekt: video.videoWidth / video.videoHeight, rammer: glattet };
  status(`Ferdig: ${funnet} av ${antall} bilder med treff (${Math.round(lengde)} sek).`);
  return data;
}

let stoppFigur = null;
let data = null;
const valg = { speil: false, fart: 1 };

function vis(d) {
  data = d;
  $('#resultat').hidden = false;
  stoppFigur?.();
  stoppFigur = window.PoseFigur.spill($('#figur'), data, valg);
  $('#video').currentTime = 0;
  $('#resultat').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

$('#fil').addEventListener('change', async e => {
  const fil = e.target.files?.[0];
  if (!fil) return;
  $('#fil').disabled = true;
  try { vis(await behandle(fil)); }
  catch (err) { status(err.message || String(err)); framdrift(0); }
  finally { $('#fil').disabled = false; e.target.value = ''; }
});
$('#speil').addEventListener('change', e => { valg.speil = e.target.checked; });
$('#fart').addEventListener('change', e => { valg.fart = Number(e.target.value); });
$('#last-ned').addEventListener('click', () => {
  if (!data) return;
  const navn = ($('#navn').value.trim() || 'animasjon').toLowerCase()
    .replace(/[æ]/g, 'ae').replace(/[ø]/g, 'o').replace(/[å]/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ut = { ...data, speil: valg.speil };
  const blob = new Blob([JSON.stringify(ut)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${navn || 'animasjon'}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

// For testing: window.__poseBehandle(fil) kjører hele løypa
window.__poseBehandle = async fil => vis(await behandle(fil));
