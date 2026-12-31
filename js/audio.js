// All sound is made in code, so there is nothing to download.
{
let ac, out, timer, step = 0;
const A = NG.audio = { on: true };
const boot = () => {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination); }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return A.on;
};
function note(f, at, len, vol, type = 'sine') {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008);
  g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .05);
}
function noise(len, vol, freq) {
  const n = ac.sampleRate * len | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.buffer = b; s.connect(f); f.connect(g); g.connect(out); s.start();
}
const fx = {
  ding: () => { note(1047, 0, .5, .16); note(1568, .06, .6, .12); },
  pop: () => note(660, 0, .14, .16, 'triangle'),
  bad: () => { note(196, 0, .3, .16, 'square'); note(147, .1, .35, .12, 'square'); },
  crash: () => { noise(.35, .4, 6000); note(2100, 0, .2, .06); note(1700, .05, .25, .06); },
  cat: () => { note(720, 0, .16, .1, 'sawtooth'); note(520, .13, .22, .1, 'sawtooth'); },
  whoosh: () => noise(.3, .22, 1100),
  chime: () => [98, 196, 233, 294, 392, 523].forEach((f, i) => note(f, 0, 3.2 - i * .35, .2 / (1 + i * .35))),
  boom: () => { noise(.7, .5, 500); noise(.5, .12, 7000); },
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .1, .7, .15, 'triangle'))
};
A.play = n => { try { if (boot()) fx[n](); } catch (e) {} };
// Music box: "V lesu rodilas yolochka" (melody by Leonid Bekman, 1905), as [midi note, beats].
const tune = [[60,1],[69,1],[69,1],[67,1],[69,1],[65,1],[60,1],[60,2],[60,1],[69,1],[69,1],[70,1],[67,1],[72,3],
  [72,1],[62,1],[62,1],[70,1],[70,1],[69,1],[67,1],[65,2],[60,1],[69,1],[69,1],[67,1],[69,1],[65,4]];
const hz = m => 440 * 2 ** ((m - 69) / 12);
function tick() {
  const [m, b] = tune[step++ % tune.length];
  if (A.on && ac && ac.state === 'running' && !document.hidden) { note(hz(m + 12), 0, .9, .045); note(hz(m + 24), 0, .5, .014); }
  timer = setTimeout(tick, b * 400);
}
A.music = on => { clearTimeout(timer); timer = 0; if (on) { boot(); step = 0; tick(); } };
}
