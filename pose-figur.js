// Tegner en animert strekfigur fra MediaPipe Pose-data.
// Data: { versjon, fps, aspekt, rammer: [ [ [x, y, synlighet] × 33 ] ... ] }
// Bruk: const stopp = PoseFigur.spill(canvas, data, { speil: false });
(() => {
  const HUD = '#E3B48F', KANT = '#8A5A3C', BUKSE = '#3C3489', BUKSE_KANT = '#26215C', HAAR = '#6B4428';

  function ramme(data) {
    // Ramme rundt alle synlige punkter i alle bilder, i "piksler" (x ganges med aspekt)
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const f of data.rammer) for (const [x, y, v] of f) {
      if (v < 0.3) continue;
      const px = x * data.aspekt;
      if (px < x0) x0 = px; if (px > x1) x1 = px;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (!isFinite(x0)) { x0 = 0; y0 = 0; x1 = data.aspekt; y1 = 1; }
    return { x0, y0, x1, y1 };
  }

  function tegn(ctx, f, tilPx, enhet) {
    const p = i => tilPx(f[i]);
    const syn = (...ix) => Math.min(...ix.map(i => f[i][2]));
    const midt = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const W = enhet;

    const linje = (pkt, farge, kant, bredde, alfa = 1) => {
      ctx.globalAlpha = alfa;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const [b, c] of [[bredde + 2, kant], [bredde, farge]]) {
        ctx.beginPath(); ctx.lineWidth = b; ctx.strokeStyle = c;
        pkt.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const alfa = v => (v < 0.3 ? 0.35 : 1);

    // Bena
    for (const [h, k, a, fot] of [[23, 25, 27, 31], [24, 26, 28, 32]]) {
      linje([p(h), p(k), p(a), p(fot)], BUKSE, BUKSE_KANT, W * 1.1, alfa(syn(h, k, a)));
    }
    // Overkropp
    const vs = p(11), hs = p(12), vh = p(23), hh = p(24);
    ctx.globalAlpha = alfa(syn(11, 12, 23, 24));
    ctx.beginPath(); ctx.moveTo(...vs); ctx.lineTo(...hs); ctx.lineTo(...hh); ctx.lineTo(...vh); ctx.closePath();
    ctx.fillStyle = HUD; ctx.strokeStyle = KANT; ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
    ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 1;
    // Nakke og hode
    const skulderMidt = midt(vs, hs);
    const oreV = p(7), oreH = p(8), nese = p(0);
    const hode = syn(7, 8) > 0.3 ? midt(oreV, oreH) : nese;
    const skulderBredde = Math.hypot(vs[0] - hs[0], vs[1] - hs[1]);
    const r = Math.max(W * 1.6, Math.min(Math.hypot(oreV[0] - oreH[0], oreV[1] - oreH[1]) * 0.75 || 0, skulderBredde * 0.45) || W * 2);
    linje([skulderMidt, hode], HUD, KANT, W * 0.9);
    // Armene
    for (const [s, e, h] of [[11, 13, 15], [12, 14, 16]]) {
      linje([p(s), p(e), p(h)], HUD, KANT, W * 0.8, alfa(syn(s, e, h)));
    }
    ctx.beginPath(); ctx.arc(hode[0], hode[1], r, 0, Math.PI * 2);
    ctx.fillStyle = HUD; ctx.fill(); ctx.strokeStyle = KANT; ctx.lineWidth = 1.5; ctx.stroke();
    // Ansikt: øyne og nese viser hvor hodet peker
    ctx.fillStyle = '#444441';
    for (const i of [2, 5]) if (f[i][2] > 0.3) { const q = p(i); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, W * 0.14), 0, Math.PI * 2); ctx.fill(); }
    if (f[0][2] > 0.3) { ctx.fillStyle = '#D85A30'; ctx.beginPath(); ctx.arc(nese[0], nese[1], Math.max(2, W * 0.18), 0, Math.PI * 2); ctx.fill(); }
    // Hår som en lue på toppen av hodet, i nakkens retning
    const vx = hode[0] - skulderMidt[0], vy = hode[1] - skulderMidt[1];
    const vinkel = Math.atan2(vy, vx);
    ctx.fillStyle = HAAR; ctx.beginPath();
    ctx.arc(hode[0], hode[1], r, vinkel - 1.25, vinkel + 1.25);
    ctx.closePath(); ctx.fill();
  }

  function spill(canvas, data, valg = {}) {
    const ctx = canvas.getContext('2d');
    const b = ramme(data);
    let stoppet = false;
    const start = performance.now();
    const n = data.rammer.length;

    const frame = () => {
      if (stoppet) return;
      const dpr = window.devicePixelRatio || 1;
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (canvas.width !== Math.round(cw * dpr)) { canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      const bw = b.x1 - b.x0, bh = b.y1 - b.y0;
      const pad = 0.12;
      const skala = Math.min(cw / (bw * (1 + 2 * pad)), ch / (bh * (1 + 2 * pad)));
      const ox = (cw - bw * skala) / 2, oy = (ch - bh * skala) / 2;
      const tilPx = ([x, y]) => {
        let px = ox + (x * data.aspekt - b.x0) * skala;
        if (valg.speil) px = cw - px;
        return [px, oy + (y - b.y0) * skala];
      };
      const enhet = Math.max(3, bh * skala * 0.045);
      // gulvlinje
      ctx.fillStyle = '#888780'; ctx.fillRect(cw * 0.06, oy + bh * skala + enhet, cw * 0.88, Math.max(3, enhet * 0.4));
      const i = Math.floor(((performance.now() - start) / 1000) * data.fps * (valg.fart || 1)) % n;
      tegn(ctx, data.rammer[i], tilPx, enhet);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return () => { stoppet = true; };
  }

  window.PoseFigur = { spill };
})();
