// Графика для Ashes of the Exile. Подключать ПОСЛЕ основного <script>.
const TAU = Math.PI * 2, lightCv = document.createElement('canvas'), lc = lightCv.getContext('2d');
const RGB = ['210,210,210', '90,140,255', '255,215,60', '255,125,20'];

function glow(c, x, y, r, rgb, a) {
  const q = c.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function oval(x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function ball(x, y, r, hi, lo) {
  const q = g.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
  q.addColorStop(0, hi); q.addColorStop(1, lo); oval(x, y, r, r, q);
}
function poly(pts, fill, stroke = '#000a') {
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
  g.fillStyle = fill; g.fill(); g.strokeStyle = stroke; g.lineWidth = 1.5; g.stroke();
}

buildFloor = function () {
  fg.fillStyle = '#0d0a09'; fg.fillRect(0, 0, AW, AH);
  for (let y = 0; y < AH; y += 64) for (let x = -R(0, 60), w; x < AW; x += w) {
    w = R(60, 130); const s = R(34, 54) | 0, q = fg.createLinearGradient(x, y, x + w, y + 64);
    q.addColorStop(0, `rgb(${s + 14},${s + 8},${s + 5})`); q.addColorStop(1, `rgb(${s - 10},${s - 12},${s - 11})`);
    fg.fillStyle = q; fg.beginPath(); fg.roundRect(x + 2, y + 2, w - 4, 60, 7); fg.fill();
  }
  for (let i = 0; i < 9000; i++) { fg.fillStyle = i % 2 ? '#0005' : '#ffe8c814'; fg.fillRect(R(0, AW), R(0, AH), R(1, 4), R(1, 3)); }
  fg.strokeStyle = '#0009'; fg.lineWidth = 1.5;
  for (let i = 0; i < 90; i++) {
    let x = R(0, AW), y = R(0, AH); fg.beginPath(); fg.moveTo(x, y);
    for (let j = 0; j < 5; j++) fg.lineTo(x += R(-22, 22), y += R(-22, 22));
    fg.stroke();
  }
  fg.strokeStyle = 'rgba(190,45,30,.4)'; fg.lineWidth = 4;
  for (const r of [230, 195, 80]) { fg.beginPath(); fg.arc(800, 600, r, 0, TAU); fg.stroke(); }
  fg.beginPath();
  for (let i = 0; i <= 5; i++) { const a = i * TAU * 2 / 5 - 1.57; fg.lineTo(800 + Math.cos(a) * 195, 600 + Math.sin(a) * 195); }
  fg.stroke();
};

// Кровь остаётся на полу
function splat(e) {
  fg.fillStyle = e.t == 3 ? 'rgba(25,4,2,.75)' : 'rgba(105,8,8,.6)';
  for (let i = 0; i < 16; i++) {
    const a = R(0, TAU), d = R(0, e.r * 2.2);
    fg.beginPath(); fg.ellipse(e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, R(3, e.r * .8) * (1 - d / (e.r * 3)), R(2, 6), a, 0, TAU); fg.fill();
  }
}
const die0 = die;
die = e => { splat(e); die0(e); };

drawWall = function (w) {
  const h = 24, q = g.createLinearGradient(0, w.y + w.h - h, 0, w.y + w.h);
  q.addColorStop(0, '#3d312a'); q.addColorStop(1, '#0d0908');
  box(w.x + 14, w.y + 10, w.w, w.h, '#0008');
  box(w.x, w.y, w.w, w.h, q);
  box(w.x, w.y - h, w.w, w.h, '#2b231f');
  for (let i = 0; i < 3; i++) for (let x = w.x + 1; x < w.x + w.w - 3; x += 25) {
    const width = Math.min(23, w.x + w.w - x - 1);
    box(x, w.y - h + 1 + i * 16.5, width, 15, '#5b4d43'); box(x, w.y - h + 1 + i * 16.5, width, 3, '#857164');
  }
};

function drawHero(now) {
  const step = Math.sin(p.walk), wave = Math.sin(now / 130) * 3 + step * 4;
  const slash = fx.find(f => f.arc !== undefined);
  oval(p.x, p.y + 12, 19, 9, '#000a');
  g.save(); g.translate(p.x, p.y + step); g.rotate(aim());
  poly([[2, -14], [-24, -13 + wave], [-19, -4 + wave], [-33, wave], [-19, 5 + wave], [-24, 14 + wave * .5], [2, 14]], '#6b171b');
  oval(step * 7, -7, 6, 4, '#1c130f'); oval(-step * 7, 7, 6, 4, '#1c130f');
  ball(0, 0, 13, '#b4b0aa', '#232226');
  ball(-1, -13, 7.5, '#f0cf7c', '#4a3416'); ball(-1, 13, 7.5, '#f0cf7c', '#4a3416');
  ball(2, 0, 8.5, '#6e5442', '#170e0a');
  oval(8, -2.6, 1.6, 1.4, '#aef0ff'); oval(8, 2.6, 1.6, 1.4, '#aef0ff');
  if (eq.w && eq.w.rng) { line(2, 13, 34, 10, '#7a573b', 4); ball(37, 10, 6.5, '#fff', '#2a6cff'); }
  else {
    if (slash) g.rotate((slash.l / .15 - .5) * 2.2);
    poly([[13, 9], [42, 8], [52, 11.5], [42, 15], [13, 14]], '#e4edf5'); line(13, 3, 13, 20, '#d6ae5c', 3.5);
  }
  g.restore();
}

function drawEnemy(e, now) {
  const r = e.r, s = Math.sin(e.phase), col = c => e.fl > 0 ? '#fff' : c;
  oval(e.x, e.y + r * .6, r * 1.25, r * .6, '#000a');
  g.save(); g.translate(e.x, e.y); g.rotate(Math.atan2(p.y - e.y, p.x - e.x));
  if (e.t == 0) {
    for (const k of [-1, 1]) { line(0, k * 6, r + 6, k * (11 + s * 4), col('#8a5a48'), 4); line(-3, k * 5, -r - 5, k * (10 - s * 5), col('#4a2e26'), 4); }
    ball(0, 0, r, col('#b9574c'), col('#2e0c0c')); ball(7, 0, 6.5, col('#efe3ca'), col('#64523f'));
  } else if (e.t == 1) {
    poly([[10, -9], [-4, -r - 4], [-r - 12 - s * 3, -6], [-r - 5, 0], [-r - 12 + s * 3, 6], [-4, r + 4], [10, 9]], col('#3d2769'), '#a77cff88');
    ball(2, 0, 9.5, col('#9069da'), col('#140b28')); ball(14, r, 4.5 + s, '#fff', col('#8a3cff'));
  } else if (e.t == 2) {
    for (const k of [-1, 1]) { ball(9 + s * k * 4, k * r, 9, col('#a0958a'), col('#211c19')); poly([[-6, k * r * .6], [-16, k * (r + 17)], [5, k * r * .9]], col('#e0d3b6')); }
    ball(0, 0, r, col('#a69884'), col('#261f1a')); ball(10, 0, 8.5, col('#85735f'), col('#1c1411'));
  } else {
    const f = Math.sin(now / 220) * 9;
    for (const k of [-1, 1]) poly([[0, k * 20], [-16, k * (88 + f)], [-28, k * (58 + f)], [-48, k * (74 + f)], [-42, k * 40], [-62, k * 34], [-28, k * 8]], col('#430e0e'), '#ff5a1fcc');
    ball(0, 0, r, col('#8b3025'), col('#120404'));
    for (const k of [-1, 1]) { ball(4, k * 39, 13, col('#74281e'), col('#190505')); poly([[20, k * 14], [36, k * 40], [64, k * 30], [40, k * 30], [32, k * 9]], col('#eadcc0')); }
    ball(6, 0, 11 + Math.sin(now / 150) * 2, '#fff3a0', '#ff3d00');
  }
  const ex = [9, 8, 14, 31][e.t], size = e.t == 3 ? 3.5 : 1.8;
  for (const k of [-1, 1]) oval(ex, k * (e.t == 3 ? 7 : 3), size, size, e.t == 1 ? '#e6b8ff' : '#ffd23c');
  g.restore();
  if (e.hp < e.max && e.t < 3) { box(e.x - 21, e.y - r - 13, 42, 6, '#000d'); box(e.x - 20, e.y - r - 12, 40 * e.hp / e.max, 4, '#e23b3b'); }
  if (e.name) T(e.name, e.x, e.y - r - 19, e.t == 3 ? '#ff8a75' : '#ffd26b', 14);
}

draw = function (now) {
  const cx = p.x - W / 2 + R(-shake, shake), cy = p.y - H / 2 + R(-shake, shake);
  box(0, 0, W, H, '#030202');
  g.save(); g.translate(-cx, -cy);
  g.drawImage(floorCv, 0, 0);
  g.strokeStyle = '#6b5638'; g.lineWidth = 6; g.strokeRect(0, 0, AW, AH);
  walls.forEach(drawWall);
  for (const t of torches) { box(t.x - 3, t.y - 2, 6, 17, '#594230'); box(t.x - 6, t.y - 5, 12, 5, '#241b15'); }
  for (const l of loot) {
    poly([[l.x, l.y - 8], [l.x + 7, l.y], [l.x, l.y + 8], [l.x - 7, l.y]], COL[l.it.r]);
  }
  [...en].sort((a, b) => a.y - b.y).forEach(e => drawEnemy(e, now));
  drawHero(now);
  g.restore();

  // Динамическое освещение: темнота с «дырками» вокруг источников света
  if (lightCv.width != W || lightCv.height != H) { lightCv.width = W; lightCv.height = H; }
  lc.globalCompositeOperation = 'source-over'; lc.clearRect(0, 0, W, H);
  lc.fillStyle = 'rgba(5,3,10,.86)'; lc.fillRect(0, 0, W, H);
  lc.globalCompositeOperation = 'destination-out';
  const hole = (o, r, a = 1) => glow(lc, o.x - cx, o.y - cy, r, '0,0,0', a);
  hole(p, 430);
  torches.forEach(t => hole(t, 240 + Math.sin(now / 90 + t.x) * 10, .9));
  shots.forEach(b => hole(b, 100, .8)); loot.forEach(l => hole(l, 90, .8));
  if (portal) hole(portal, 260); if (boss) hole(boss, 210, .8);
  g.drawImage(lightCv, 0, 0);

  // Свечение поверх темноты
  g.save(); g.translate(-cx, -cy); g.globalCompositeOperation = 'lighter';
  for (const t of torches) {
    glow(g, t.x, t.y, 160, '255,100,25', .24);
    for (let i = 0; i < 4; i++) {
      const k = (now / 550 + i / 4 + t.x) % 1;
      glow(g, t.x + Math.sin(k * 9 + i) * 4, t.y - 6 - k * 30, 13 * (1 - k) + 3, '255,160,45', 1 - k);
    }
  }
  for (const z of zones) {
    if (z.a === undefined) {
      C(z.x, z.y, z.r, 'rgba(200,20,20,.25)'); glow(g, z.x, z.y, z.r * Math.max(.05, 1 - z.t / 1.1), '255,70,20', .8);
      g.strokeStyle = '#f44'; g.lineWidth = 3; g.beginPath(); g.arc(z.x, z.y, z.r, 0, TAU); g.stroke();
    } else for (const [w, c] of [[44, '#f321'], [22, '#f524'], [5, '#fa6']]) line(z.x, z.y, z.x + Math.cos(z.a) * 700, z.y + Math.sin(z.a) * 700, c, w);
  }
  for (const e of en) {
    const a = Math.atan2(p.y - e.y, p.x - e.x);
    glow(g, e.x + Math.cos(a) * e.r * .6, e.y + Math.sin(a) * e.r * .6, e.r, e.t == 1 ? '170,80,255' : '255,140,30', .4);
    if (e.t == 2) { g.strokeStyle = '#e1b43755'; g.lineWidth = 2; g.setLineDash([12, 10]); g.beginPath(); g.arc(e.x, e.y, 170, now / 900, now / 900 + TAU); g.stroke(); g.setLineDash([]); }
  }
  for (const l of loot) {
    if (l.it.r) { const q = g.createLinearGradient(0, l.y - 180, 0, l.y); q.addColorStop(0, `rgba(${RGB[l.it.r]},0)`); q.addColorStop(1, `rgba(${RGB[l.it.r]},.9)`); g.fillStyle = q; g.fillRect(l.x - 4, l.y - 180, 8, 180); }
    glow(g, l.x, l.y, 30, RGB[l.it.r], .7);
  }
  if (portal) {
    glow(g, portal.x, portal.y, 90, '150,70,255', .8);
    for (let i = 0; i < 6; i++) { g.strokeStyle = i % 2 ? '#d9b3ff' : '#7b46e8'; g.lineWidth = 3; g.beginPath(); g.arc(portal.x, portal.y, 46 - i * 7, now / (200 + i * 30) + i, now / (200 + i * 30) + i + 4); g.stroke(); }
  }
  for (const b of shots) {
    const c = b.own ? '80,160,255' : '255,70,40';
    line(b.x, b.y, b.x - b.vx * .06, b.y - b.vy * .06, `rgba(${c},.6)`, b.r);
    glow(g, b.x, b.y, b.r * 6, c, .9); C(b.x, b.y, b.r * .7, '#fff');
  }
  for (const f of fx) {
    if (f.ghost) glow(g, f.x, f.y, p.r * 2, '110,170,255', f.l * 3);
    else if (f.arc !== undefined) {
      g.beginPath(); g.arc(p.x, p.y, 95, f.arc - 1.1, f.arc + 1.1);
      g.arc(p.x - Math.cos(f.arc) * 12, p.y - Math.sin(f.arc) * 12, 62, f.arc + 1.1, f.arc - 1.1, true);
      g.fillStyle = `rgba(255,190,90,${f.l / .15})`; g.fill();
    } else if (f.line) { line(...f.line, '#48f8', 9); line(...f.line, '#dff', 2.5); }
    else if (f.ring) {
      const k = 1 - f.l / .48;
      glow(g, f.x, f.y, f.ring * 1.2, '80,190,255', (1 - k) * .8);
      g.strokeStyle = `rgba(200,245,255,${1 - k})`; g.lineWidth = 9 * (1 - k) + 1; g.beginPath(); g.arc(f.x, f.y, f.ring * Math.min(1, k * 1.8), 0, TAU); g.stroke();
      for (let i = 0; i < 16; i++) {
        const a = i * TAU / 16, d = f.ring * (i % 2 ? .8 : .45), x = f.x + Math.cos(a) * d, y = f.y + Math.sin(a) * d;
        poly([[x - 7, y], [x, y - 80 * (1 - k)], [x + 7, y]], `rgba(150,220,255,${1 - k})`, '#fff6');
      }
    } else { const s = f.s || 3; box(f.x - s, f.y - s, s * 2, s * 2, f.c); }
  }
  for (const em of embers) glow(g, em.x, em.y, em.s * 3, '255,140,60', em.a);
  g.globalCompositeOperation = 'source-over';
  g.textAlign = 'center';
  for (const l of loot) { g.font = '13px Georgia'; const w = g.measureText(l.it.name).width + 14; box(l.x - w / 2, l.y - 32, w, 20, '#0b0807dd'); T(l.it.name, l.x, l.y - 17, COL[l.it.r]); }
  for (const t of txt) { g.font = `bold ${t.s}px Georgia`; g.textAlign = 'center'; g.lineWidth = 3.5; g.strokeStyle = '#000d'; g.strokeText(t.t, t.x, t.y); g.fillStyle = t.c; g.fillText(t.t, t.x, t.y); }
  g.restore();

  const low = p.hp < S().hp * .3;
  const v = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, Math.max(W, H) * .65);
  v.addColorStop(0, '#0000'); v.addColorStop(1, low ? 'rgba(150,0,0,.75)' : 'rgba(0,0,0,.8)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  hud(now);
};

buildFloor();
