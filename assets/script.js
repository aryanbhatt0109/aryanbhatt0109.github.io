// The Resume button stays hidden while this is empty.
const RESUME_URL = 'https://drive.google.com/file/d/1fuk5cj7julKk3z7Gzh2XNDdNsakfMwp3/view?usp=sharing';
const SECONDS = 30; // time per slide while the music plays

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement, slides = $$('.slide'), last = slides.length - 1;
if (RESUME_URL) { const a = $('#resume'); a.href = RESUME_URL; a.hidden = false; }

// Months are counted inclusively, so the numbers stay right as time passes
const now = new Date(), month = (y, m) => y * 12 + m, today = month(now.getFullYear(), now.getMonth() + 1);
const ROLES = [
  { song: 'dust', role: 'Intern, Sears', from: month(2022, 11), to: month(2023, 2) },
  { song: 'hold', role: 'Intern, Amadeus', from: month(2023, 2), to: month(2023, 12) },
  { song: 'arms', role: 'SDE1, Amadeus', from: month(2024, 1), to: month(2026, 3) },
  { song: 'hours', role: 'SDE2, Amadeus', from: month(2026, 4), to: today }
].map(r => ({ ...r, months: r.to - r.from + 1 }));
const total = today - ROLES[0].from + 1;
$$('[data-total]').forEach(e => { e.textContent = total; if (e.dataset.count) e.dataset.count = total; });
const small = innerWidth < 821;
$('.stairs').innerHTML = ROLES.map((r, n) => `<li style="--n:${n}"><b>${r.months} mo</b>${r.role}</li>`).join('');
$('.stairs').style.gridTemplateColumns = ROLES.map(r => `minmax(${small ? 74 : 150}px, ${r.months}fr)`).join(' ');
$('.top').innerHTML = [...ROLES].sort((a, b) => b.months - a.months).map((r, i) => `<li><b>${i + 1}</b><img src="${SONGS[r.song].art.replace('1000x1000', '200x200')}" alt=""><p><b>${SONGS[r.song].title}</b><small>${r.role}</small></p><em>${r.months} mo</em></li>`).join('');

$('.queue').innerHTML = [0, 1, 2, 3, 4, 5].map(q => `<img data-cover="hold" alt="" style="--q:${q}">`).join('');
$$('[data-cover]').forEach(img => { const [id, key = 'art'] = img.dataset.cover.split(':'); img.src = SONGS[id][key]; });

// Slam words on Skills
$('.slam').innerHTML = $('.slam').textContent.split(' ').map((w, i) => `<span class="wd" style="--w:${i}">${w}</span>`).join(' ');
slides.forEach(s => $$('.a, .bubbles li', s).forEach((e, i) => e.style.setProperty('--i', i)));

// Audio: one element per side so songs crossfade
let ac, tap, side = 0, sound = false;
const bins = new Uint8Array(64);
const decks = [0, 1].map(() => { const a = new Audio(); a.crossOrigin = 'anonymous'; a.loop = true; a.preload = 'auto'; return { a, gain: null, id: null }; });
function wire() {
  if (ac) return;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  tap = ac.createAnalyser(); tap.fftSize = 128; tap.smoothingTimeConstant = .7; tap.connect(ac.destination);
  decks.forEach(d => { d.gain = ac.createGain(); d.gain.gain.value = 0; ac.createMediaElementSource(d.a).connect(d.gain).connect(tap); });
}
const fade = (d, v) => { d.gain.gain.cancelScheduledValues(ac.currentTime); d.gain.gain.setTargetAtTime(v, ac.currentTime, .25); clearTimeout(d.t); if (!v) d.t = setTimeout(() => d.a.pause(), 1200); };
let song = null;
function tune() {
  if (!ac) return;
  if (!sound || !song) return decks.forEach(d => fade(d, 0));
  if (decks[side].id !== song) { fade(decks[side], 0); side ^= 1; const d = decks[side]; d.id = song; d.a.src = SONGS[song].src; }
  fade(decks[side], .75);
  decks[side].a.play().catch(e => { if (e.name !== 'AbortError') setSound(false); });
}
const begin = () => document.body.classList.add('started');
function setSound(on) {
  if (on) begin();
  if (on) { wire(); ac.resume(); }
  sound = on; tune();
  $$('[data-sound]').forEach(b => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on'); });
}
$$('[data-sound]').forEach(b => { b.onclick = () => setSound(!sound); });

// Slides
$('.bars').innerHTML = slides.map((s, i) => `<button type="button" aria-label="${s.dataset.name}"><i></i></button>`).join('');
const bars = $$('.bars button');
let at = -1, elapsed = 0;
function go(i, focus = false) {
  i = Math.min(last, Math.max(0, i));
  if (i === at) return;
  at = i; elapsed = 0; if (i) begin();
  slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('before', k < i); s.classList.toggle('after', k > i); s.inert = k !== i; s.classList.remove('ready'); });
  bars.forEach((b, k) => { b.style.setProperty('--f', k < i || (k === i && !sound) ? 1 : 0); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  const s = slides[i]; s.scrollTop = 0;
  paint(s.dataset.colors.split(','));
  if (s.dataset.song) song = s.dataset.song;
  $('.now').hidden = !song; document.body.classList.toggle('first', i === 0);
  if (song) { const t = SONGS[song]; $('#sound img').src = t.art.replace('1000x1000', '200x200'); $('.now b').textContent = t.title; const l = $('.now a'); l.textContent = t.artist; l.href = t.url; l.ariaLabel = `${t.title} by ${t.artist} on Apple Music`; }
  tune();
  $('#prev').disabled = i === 0; $('#next').disabled = i === last;
  const c = $('[data-count]', s); if (c) count(c);
  if (s.matches('.dust')) crumble($('canvas', s));
  open(s.dataset.fx);
  if (s.matches('.final')) setTimeout(() => s.classList.add('ready'), 1500);
  history.replaceState(null, '', i ? `#${i + 1}` : location.pathname);
  if (focus) { s.tabIndex = -1; s.focus({ preventScroll: true }); }
}
const step = n => go(at + n);
bars.forEach((b, i) => { b.onclick = () => go(i); });
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
$$('[data-start]').forEach(b => { b.onclick = () => {
  const on = b.dataset.start === 'sound';
  setSound(on);
  if (on) { elapsed = 0; $('#next').focus({ preventScroll: true }); } else go(1, true);
}; });
$$('[data-go]').forEach(b => { b.onclick = () => go(Math.max(0, slides.findIndex(s => s.dataset.name === b.dataset.go)), true); });
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (['ArrowRight', 'PageDown'].includes(e.key)) step(1);
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) step(-1);
  else if (e.key === ' ' && !e.target.closest('button, a') && song) { e.preventDefault(); setSound(!sound); }
});
let wheelAt = 0, wheelSum = 0;
addEventListener('wheel', e => {
  const s = slides[at], d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, t = performance.now();
  if (s.scrollHeight > s.clientHeight + 4 && (d > 0 ? s.scrollTop + s.clientHeight < s.scrollHeight - 3 : s.scrollTop > 3)) return;
  if (t - wheelAt < 1100) return;
  wheelSum = Math.sign(d) === Math.sign(wheelSum) ? wheelSum + d : d;
  if (Math.abs(wheelSum) > 40) { step(Math.sign(d)); wheelAt = t; wheelSum = 0; }
}, { passive: true });
let down = null;
const main = $('main');
main.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
main.addEventListener('pointerup', e => {
  if (!down || at === 0 && !document.body.classList.contains('started')) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
  if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) return getSelection().isCollapsed ? step(dx < 0 ? 1 : -1) : null;
  if (e.target.closest('a, button') || Math.hypot(dx, dy) > 8 || !getSelection().isCollapsed) return;
  if (e.pointerType !== 'mouse') step(e.clientX < innerWidth * .3 ? -1 : 1);
});
main.addEventListener('touchmove', e => { const t = e.touches[0]; if (down && Math.abs(t.clientX - down.x) > Math.abs(t.clientY - down.y) && e.cancelable) e.preventDefault(); }, { passive: false });
main.addEventListener('pointercancel', () => { down = null; });
addEventListener('pointermove', e => { root.style.setProperty('--tx', e.clientX / innerWidth * 2 - 1); root.style.setProperty('--ty', e.clientY / innerHeight * 2 - 1); });

function count(el) {
  const to = +el.dataset.count, t0 = performance.now() + 250;
  if (calm) { el.textContent = to; return; }
  (function f(t) { const p = Math.min(1, Math.max(0, (t - t0) / 1700)); el.textContent = Math.round(to * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(f); })(t0);
}
// Openers: a short full-screen moment before some slides
const stage = $('#fx'), BUG = '<svg class="bug" viewBox="0 0 60 70"><path fill="none" d="M20 30L6 22M19 40H3M21 50L7 60M40 30l14-8M41 40h16M39 50l14 10M25 12L18 3M35 12l7-9"/><circle cx="30" cy="17" r="8"/><ellipse cx="30" cy="42" rx="13" ry="19"/></svg>';
$('.pests').innerHTML = [-62, 14].map((a, n) => BUG.replace('<svg', `<svg style="--a:${a}deg;--n:${n}"`)).join('');
const FX = {
  hold: [1400, () => {
    stage.innerHTML = '<div class="ticket">Now serving<b>001</b><span>Please hold on</span></div>';
    const b = $('b', stage), t0 = performance.now();
    (function f(t) { const p = Math.min(1, Math.max(0, (t - t0 - 330) / 600)); b.textContent = String(Math.round(1 + p * p * 98)).padStart(3, '0'); if (p < 1 && b.isConnected) requestAnimationFrame(f); })(t0);
  }],
  hours: [2300, () => {
    const cols = innerWidth < innerHeight ? 5 : 11, rows = innerWidth < innerHeight ? 11 : 7, mine = (rows >> 1) * cols + Math.round(cols * .64);
    stage.innerHTML = `<div class="tower"><div style="grid-template:repeat(${rows},1fr)/repeat(${cols},1fr);transform-origin:${(mine % cols + .5) / cols * 100}% ${((mine / cols | 0) + .5) / rows * 100}%">${Array.from({ length: rows * cols }, (_, n) => n === mine
      ? '<i class="me-lit"><svg viewBox="0 0 60 50"><circle cx="24" cy="13" r="9"/><path d="M8 50c0-18 5-26 16-26s16 8 16 26zM38 28h19v15H38zM45 43h5v7h-5z"/></svg></i>'
      : `<i style="--d:${(.12 + Math.random() ** .75 * 1.02).toFixed(2)}s"></i>`).join('')}</div></div>`;
  }],
  jaws: [1750, () => {
    const n = innerWidth < 821 ? 6 : 13, tooth = i => `M${i * 10 + .4} 42L${i * 10 + 5} 100L${i * 10 + 9.6} 42z`;
    const row = shift => `<svg viewBox="0 0 ${n * 10} 100" preserveAspectRatio="none"><path class="gum" d="M0 30H${n * 10}V46${Array.from({ length: n }, (_, i) => `Q${(n - i) * 10 - 5} 62 ${(n - i - 1) * 10} 46`).join('')}z"/><path class="teeth" d="${Array.from({ length: n + 1 }, (_, i) => tooth(i - shift)).join('')}"/></svg>`;
    stage.innerHTML = `<div class="maw"><div><div class="jaw lo"><div class="skin"></div>${row(.5)}</div><div class="jaw up"><div class="skin"></div>${row(0)}<i></i><i></i></div></div></div>`;
  }],
  heaven: [1900, () => { stage.innerHTML = '<div class="gate-h"><div class="kn kn1"><div class="kn kn2"><div class="kn kn3"><div class="frame"><div class="leaf-h"><i></i></div></div></div></div></div></div>'; }],
  cheat: [2050, () => {
    const bugs = Array.from({ length: innerWidth < 821 ? 14 : 26 }, () => {
      const x = Math.random() * 94, y = Math.random() * 90, a = Math.atan2(y - 45, x - 47);
      return BUG.replace('<svg', `<svg style="--x:${x}%;--y:${y}%;--r:${Math.random() * 360 | 0}deg;--f:${a * 57.3 + 90 | 0}deg;--fx:${Math.cos(a) * 110 | 0}vmax;--fy:${Math.sin(a) * 110 | 0}vmax"`);
    }).join('');
    stage.innerHTML = `<div class="console">${bugs}<p></p><small>CHEAT ACTIVATED</small></div>`;
    const box = $('.console', stage), p = $('p', box), code = 'LEAVEMEALONE'; let n = 0;
    const t = setInterval(() => { if (!box.isConnected) return clearInterval(t); p.textContent = code.slice(0, ++n); if (n === code.length) { clearInterval(t); setTimeout(() => box.classList.add('go'), 90); } }, 72);
  }],
  final: [1700, () => {
    const c = $('.card').getBoundingClientRect(), w = Math.min(innerWidth * .2, 170), ids = Object.keys(SONGS);
    ids.forEach((id, i) => {
      const im = new Image(); im.src = SONGS[id].art.replace('1000x1000', '400x400'); im.className = 'fly'; stage.append(im);
      const a = i / ids.length * Math.PI * 2, x = innerWidth / 2 + Math.cos(a) * innerWidth * .4 - w / 2, y = innerHeight / 2 + Math.sin(a) * innerHeight * .36 - w / 2;
      const tx = c.left + c.width / 2 - w / 2, ty = c.top + c.height / 2 - w / 2;
      im.animate([
        { transform: `translate(${x + Math.cos(a) * innerWidth}px,${y + Math.sin(a) * innerHeight}px) rotate(${i * 40}deg)`, easing: 'cubic-bezier(.16,1,.3,1)' },
        { transform: `translate(${x}px,${y}px) rotate(${(i % 2 ? 1 : -1) * 9}deg)`, offset: .5, easing: 'cubic-bezier(.7,0,.6,1)' },
        { transform: `translate(${tx}px,${ty}px) rotate(0) scale(.25)`, opacity: 1, offset: .97 }, { transform: `translate(${tx}px,${ty}px) scale(.2)`, opacity: 0 }
      ], { duration: 1250, delay: i * 28, fill: 'both' });
    });
  }],
  call: [1300, () => { stage.innerHTML = '<div class="door">Fate</div><div class="door">Karma</div>'; }]
};
let fxEnd;
function open(name) {
  clearTimeout(fxEnd); stage.replaceChildren();
  if (calm || !FX[name]) return;
  FX[name][1](); fxEnd = setTimeout(() => stage.replaceChildren(), FX[name][0]);
}

// Duplicate covers crumble to dust until the original is left
const game = new Image(); game.src = SONGS.dust.art;
let dusting = 0;
async function crumble(cv) {
  const run = ++dusting;
  await game.decode().catch(() => {});
  if (run !== dusting) return;
  const A = cv.parentNode.offsetWidth, d = Math.min(devicePixelRatio || 1, 2), x = cv.getContext('2d');
  cv.width = A * 2 * d; cv.height = A * 1.5 * d; x.setTransform(d, 0, 0, d, 0, 0);
  const N = 24, size = A * .8, cell = size / N, px = game.naturalWidth / N, ox = A * .24, oy = A * .42;
  const seeds = Array.from({ length: N * N * 3 }, () => [Math.random(), Math.random(), Math.random()]), t0 = performance.now() + 750;
  (function f(now) {
    if (run !== dusting) return;
    const t = calm ? 99 : (now - t0) / 1000; let busy = false;
    x.clearRect(0, 0, A * 2, A * 1.5);
    x.save(); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 40 * d; x.shadowOffsetY = 20 * d; x.drawImage(game, ox, oy, size, size); x.restore();
    for (let k = 1; k <= 3; k++) {
      const start = (3 - k) * .62, X = ox + k * A * .055, Y = oy - k * A * .07;
      if (t < start) { busy = true; x.drawImage(game, X, Y, size, size); x.strokeStyle = 'rgba(0,0,0,.6)'; x.strokeRect(X, Y, size, size); continue; }
      if (t > start + 2) continue;
      busy = true;
      for (let n = 0; n < N * N; n++) {
        const i = n % N, j = n / N | 0, [a, b, c] = seeds[n + (k - 1) * N * N], u = (t - start - (1 - i / N) * .5 - a * .22) / 1.1;
        if (u >= 1) continue;
        const v = Math.max(0, u), s = (cell + .6) * (1 - v * .75);
        x.globalAlpha = 1 - v * v;
        x.drawImage(game, i * px, j * px, px, px, X + i * cell + v * v * A * (.25 + b * .75), Y + j * cell - v * A * (c * .42 - .08) + Math.sin(v * 7 + a * 6) * 7 * v, s, s);
      }
      x.globalAlpha = 1;
    }
    if (busy && !calm) requestAnimationFrame(f);
  })(performance.now());
}

// Fluid gradient
const cv = $('#bg'), gl = cv.getContext('webgl', { antialias: false, alpha: false });
let want = [], have = null, uni;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function paint(cs) { want = cs.map(rgb); have ||= want.map(c => [...c]); [0, 1, 3].forEach(i => root.style.setProperty('--c' + i, cs[i])); $('meta[name=theme-color]').content = cs[3]; if (calm) { have = want; drawBg(0); } }
if (gl) {
  const FS = `precision highp float;uniform vec2 r;uniform float t,b;uniform vec3 c0,c1,c2,c3;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);vec2 q=p*1.15;
    for(int i=1;i<5;i++){float k=float(i);q.x+=.42/k*sin(k*1.5*q.y+t*.33+k*1.7);q.y+=.42/k*cos(k*1.4*q.x+t*.27+k*2.3);}
    float a=.5+.5*sin(q.x*1.7+t*.2),d=.5+.5*sin(q.y*1.9-t*.16+1.3),e=.5+.5*sin((q.x+q.y)*1.3+t*.12+2.);
    vec3 c=mix(c3,c1,smoothstep(.1,.9,a));c=mix(c,c0,smoothstep(.42,1.,d)*(.8+b*.2));c=mix(c,c2,smoothstep(.62,1.,e)*(.6+b*.4));c=mix(c,c3,smoothstep(.45,0.,a*d)*.6);
    c*=.76+b*.16;c+=(h(gl_FragCoord.xy+fract(t))-.5)*.045;gl_FragColor=vec4(c,1.);}`;
  const pr = gl.createProgram();
  [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FS]].forEach(([k, src]) => { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); });
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  uni = Object.fromEntries(['r', 't', 'b', 'c0', 'c1', 'c2', 'c3'].map(n => [n, gl.getUniformLocation(pr, n)]));
  const size = () => { cv.width = innerWidth * .6; cv.height = innerHeight * .6; gl.viewport(0, 0, cv.width, cv.height); if (calm && have) drawBg(0); };
  addEventListener('resize', size); size();
}
let phase = 20, beat = 0, floor = 0;
function drawBg() {
  if (!gl) return;
  gl.uniform2f(uni.r, cv.width, cv.height); gl.uniform1f(uni.t, phase); gl.uniform1f(uni.b, beat);
  have.forEach((c, i) => gl.uniform3fv(uni['c' + i], c)); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

let prev = performance.now();
function tick(t) {
  const dt = Math.min(.1, (t - prev) / 1000); prev = t;
  const playing = sound && !decks[side].a.paused;
  if (playing) tap.getByteFrequencyData(bins); else bins.fill(0);
  const low = (bins[0] + bins[1] + bins[2]) / 765; floor += (low - floor) * .05;
  beat = Math.max(Math.min(1, Math.max(0, (low - floor) * 5)), beat * .9);
  if (!calm) {
    root.style.setProperty('--beat', beat.toFixed(3));
    phase += dt * (1 + beat * 2.5);
    have.forEach((c, i) => c.forEach((v, k) => { c[k] = v + (want[i][k] - v) * Math.min(1, dt * 3.2); }));
    drawBg();
  }
  if (playing) {
    elapsed += dt; bars[at].style.setProperty('--f', Math.min(1, elapsed / SECONDS));
    if (elapsed > SECONDS && at < last) step(1);
  } else if (!sound && at >= 0) bars[at].style.setProperty('--f', 1);
  requestAnimationFrame(tick);
}
go((parseInt(location.hash.slice(1)) || 1) - 1);
requestAnimationFrame(tick);
document.addEventListener('visibilitychange', () => { if (document.hidden) decks.forEach(d => d.a.pause()); else tune(); });

