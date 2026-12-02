// Música opcional (solo suena al pulsar el botón) y efectos de sonido.
// Si existe el mp3 de la configuración suena ese; si no, una melodía suave generada en el navegador.
// Los efectos solo suenan después de que la persona haya tocado algo, y respetan el volumen.
export type Sfx = "pick" | "bump" | "win" | "pop" | "flip" | "open" | "egg" | "tick";

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;

export function createAudio(musica: string, volInicial: number, signal: AbortSignal) {
  const sig = { signal };
  const btn = $("#mbtn");
  const vol = $<HTMLInputElement>("#vol");
  const vo = $("#vo");
  let alive = true;
  let on = false;
  let unlocked = false;
  let mode: "file" | "synth" = musica ? "file" : "synth";
  let au: HTMLAudioElement | undefined;
  let actx: AudioContext | undefined;
  let mg: GainNode | undefined; // música
  let sg: GainNode | undefined; // efectos
  let timer = 0;
  let stepN = 0;
  vol.value = String(volInicial);
  vo.textContent = vol.value;
  const v = () => Number(vol.value) / 100;

  const ctx = () => {
    if (!actx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      actx = new AC();
      const lp = actx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1800;
      mg = actx.createGain();
      mg.gain.value = 0;
      mg.connect(lp);
      lp.connect(actx.destination);
      sg = actx.createGain();
      sg.gain.value = v() * 0.8;
      sg.connect(actx.destination);
    }
    return actx;
  };
  const unlock = () => (unlocked = true);
  window.addEventListener("pointerdown", unlock, sig);
  window.addEventListener("keydown", unlock, sig);

  function tone(
    out: GainNode,
    f0: number,
    f1: number,
    t: number,
    d: number,
    g: number,
    ty: OscillatorType,
  ) {
    const a = ctx();
    const o = a.createOscillator();
    const e = a.createGain();
    o.type = ty;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + d);
    e.gain.setValueAtTime(0.0001, t);
    e.gain.linearRampToValueAtTime(g, t + Math.min(0.08, d / 3));
    e.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(e);
    e.connect(out);
    o.start(t);
    o.stop(t + d + 0.1);
  }

  // ---- efectos ----
  function sfx(name: Sfx, pitch = 1) {
    if (!alive || !unlocked || v() === 0) return;
    const a = ctx();
    if (a.state === "suspended") void a.resume();
    if (!sg) return;
    const out = sg;
    const t = a.currentTime + 0.01;
    const b = (f0: number, f1: number, d: number, g: number, ty: OscillatorType, dl = 0) =>
      tone(out, f0 * pitch, f1 * pitch, t + dl, d, g, ty);
    if (name === "pick") {
      b(660, 990, 0.12, 0.25, "triangle");
      b(990, 1320, 0.14, 0.2, "sine", 0.07);
    } else if (name === "bump") b(150, 60, 0.22, 0.3, "square");
    else if (name === "win")
      [523, 659, 784, 1047].forEach((f, i) => b(f, f, 0.3, 0.22, "triangle", i * 0.11));
    else if (name === "pop") b(420, 840, 0.09, 0.2, "sine");
    else if (name === "flip") b(900, 320, 0.12, 0.12, "triangle");
    else if (name === "open")
      [392, 494, 587, 784].forEach((f, i) => b(f, f, 0.7, 0.14, "sine", i * 0.1));
    else if (name === "egg") {
      b(740, 1110, 0.1, 0.2, "triangle");
      b(1110, 1480, 0.16, 0.18, "triangle", 0.09);
    } else b(300, 300, 0.04, 0.1, "square");
  }

  // ---- música ----
  const chords = [
    [261.63, 329.63, 392, 493.88],
    [220, 261.63, 329.63, 392],
    [174.61, 220, 261.63, 329.63],
    [196, 246.94, 293.66, 349.23],
  ];
  function bar() {
    if (!actx || !mg) return;
    const out = mg;
    const t = actx.currentTime + 0.05;
    const c = chords[stepN++ % 4] ?? [];
    c.forEach((f) => tone(out, f / 2, f / 2, t, 3.4, 0.07, "sine"));
    for (let i = 0; i < 8; i++)
      if (i % 3 !== 2) {
        const f = (c[(i * 3) % 4] ?? 440) * 2;
        tone(out, f, f, t + i * 0.4, 0.5, 0.06, "triangle");
      }
  }
  vol.addEventListener(
    "input",
    () => {
      vo.textContent = vol.value;
      if (au) au.volume = v();
      if (mg && on && mode === "synth") mg.gain.value = v() * 0.5;
      if (sg) sg.gain.value = v() * 0.8;
    },
    sig,
  );
  function ui() {
    btn.classList.toggle("on", on);
    btn.textContent = on ? "⏸" : "♪";
    btn.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
  }
  btn.addEventListener(
    "click",
    async () => {
      if (on) {
        on = false;
        if (au) au.pause();
        clearInterval(timer);
        if (actx && mg) mg.gain.setTargetAtTime(0, actx.currentTime, 0.05);
        return ui();
      }
      if (mode === "file") {
        au = au ?? Object.assign(new Audio(musica), { loop: true });
        au.volume = v();
        try {
          await au.play();
          on = true;
        } catch {
          mode = "synth";
        }
      }
      if (mode === "synth") {
        const a = ctx();
        await a.resume();
        if (!alive || !mg) return;
        mg.gain.cancelScheduledValues(a.currentTime);
        mg.gain.setValueAtTime(v() * 0.5, a.currentTime);
        bar();
        timer = window.setInterval(bar, 3200);
        on = true;
      }
      ui();
    },
    sig,
  );
  ui();

  return {
    sfx,
    dispose() {
      alive = false;
      clearInterval(timer);
      if (au) au.pause();
      if (actx) void actx.close();
    },
  };
}
