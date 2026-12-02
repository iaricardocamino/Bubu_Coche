// Minijuegos (vista cenital), nítidos en pantallas retina. Paso fijo a 60 Hz para que
// vayan igual de rápido en cualquier pantalla. Solo se dibujan cuando están a la vista.
import type { Sfx } from "./audio";
import { CONFIG as C } from "./config";

type Key = "left" | "right" | "up" | "down";
type Ctx = CanvasRenderingContext2D;
type Part = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
  ml: number;
  c: string;
  s: number;
  k: "dot" | "heart" | "txt";
  txt?: string;
};

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T>(a: T[], d: T): T => a[(Math.random() * a.length) | 0] ?? d;
const INK = "#12234a";

export function startGames(o: {
  sfx: (n: Sfx, pitch?: number) => void;
  confetti: () => void;
  signal: AbortSignal;
  calm: () => boolean;
}): () => void {
  let alive = true;
  let act = 0;
  let vis = false;
  const sig = { signal: o.signal };
  const keys: Record<Key, number> = { left: 0, right: 0, up: 0, down: 0 };

  // ---------- Controles (teclado + táctil) ----------
  const kmap: Record<string, Key> = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
  };
  ["j1", "j2"].forEach((id, i) => {
    const s = $("#" + id);
    s.addEventListener("pointerdown", () => (act = i + 1), sig);
    s.addEventListener("focusin", () => (act = i + 1), sig);
  });
  document.addEventListener(
    "keydown",
    (e) => {
      const k = kmap[e.key];
      if (k && (e.target as Element).tagName === "CANVAS") {
        e.preventDefault();
        keys[k] = 1;
      }
    },
    sig,
  );
  document.addEventListener(
    "keyup",
    (e) => {
      const k = kmap[e.key];
      if (k) keys[k] = 0;
    },
    sig,
  );
  document.querySelectorAll<HTMLElement>(".pad button").forEach((b) => {
    const k = b.dataset["k"] as Key;
    const off = () => {
      keys[k] = 0;
      b.classList.remove("dn");
    };
    b.addEventListener(
      "pointerdown",
      (e) => {
        e.preventDefault();
        keys[k] = 1;
        b.classList.add("dn");
      },
      sig,
    );
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) =>
      b.addEventListener(ev, off, sig),
    );
    b.addEventListener("contextmenu", (e) => e.preventDefault(), sig);
    b.addEventListener(
      "click",
      (e) => {
        if (e.detail === 0) {
          keys[k] = 1;
          window.setTimeout(off, 160);
        }
      },
      sig,
    );
  });

  // ---------- Lienzos y dibujo ----------
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const ctx = (id: string): Ctx => {
    const c = $<HTMLCanvasElement>(id);
    c.width = 360 * dpr;
    c.height = 480 * dpr;
    const x = c.getContext("2d") as Ctx;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    return x;
  };
  const g1 = ctx("#g1");
  const g2 = ctx("#g2");
  const rr = (x: Ctx, a: number, b: number, w: number, h: number, r: number, c: string) => {
    x.fillStyle = c;
    x.beginPath();
    x.roundRect(a, b, w, h, r);
    x.fill();
  };
  const dot = (x: Ctx, c: string, px: number, py: number, r: number) => {
    x.fillStyle = c;
    x.beginPath();
    x.arc(px, py, r, 0, 7);
    x.fill();
  };
  function car(x: Ctx, px: number, py: number, a: number, col: string, L = false, sx = 1, sy = 1) {
    x.save();
    x.translate(px, py);
    x.rotate(a);
    x.scale(sx, sy);
    if (L) {
      const g = x.createLinearGradient(0, -22, 0, -84);
      g.addColorStop(0, "rgba(255,230,120,.34)");
      g.addColorStop(1, "rgba(255,230,120,0)");
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(-9, -22);
      x.lineTo(-24, -84);
      x.lineTo(24, -84);
      x.lineTo(9, -22);
      x.fill();
    }
    rr(x, -10, -18, 27, 46, 9, "#0005");
    x.fillStyle = "#151a2a";
    [-15, 10].forEach((wx) => [-16, 7].forEach((wy) => x.fillRect(wx, wy, 5, 11)));
    rr(x, -12, -22, 24, 44, 8, col);
    x.strokeStyle = INK;
    x.lineWidth = 1.5;
    x.stroke();
    rr(x, -9, -20, 18, 6, 3, "#ffffff55");
    rr(x, -9, -12, 18, 9, 3, "#1d2b4a");
    x.fillStyle = "#8cc8ff";
    x.beginPath();
    x.moveTo(-7, -11);
    x.lineTo(-1, -11);
    x.lineTo(-7, -5);
    x.fill();
    rr(x, -9, 10, 18, 6, 3, "#1d2b4a");
    x.fillStyle = "#ffffff44";
    x.fillRect(-9, -2, 18, 11);
    x.fillStyle = col;
    x.fillRect(-15, -9, 3, 4);
    x.fillRect(12, -9, 3, 4);
    x.fillStyle = "#ffe066";
    x.fillRect(-10, -22, 5, 3);
    x.fillRect(5, -22, 5, 3);
    x.fillStyle = "#e63946";
    x.fillRect(-10, 19, 5, 3);
    x.fillRect(5, 19, 5, 3);
    if (L) {
      rr(x, -5, -2, 10, 10, 2, "#fff");
      x.fillStyle = "#1a9a52";
      x.font = "900 10px sans-serif";
      x.textAlign = "center";
      x.fillText("L", 0, 7);
    }
    x.restore();
  }
  function cone(x: Ctx, px: number, py: number, w = 0) {
    x.save();
    x.translate(px, py);
    x.rotate(Math.sin(w * 0.6) * w * 0.02);
    dot(x, "#0004", 2, 2, 9);
    dot(x, "#ff7a1a", 0, 0, 9);
    dot(x, "#fff", 0, 0, 5.5);
    dot(x, "#ff7a1a", 0, 0, 2.5);
    x.restore();
  }
  function tree(x: Ctx, px: number, py: number, r = 13) {
    dot(x, "#0003", px + 3, py + 3, r + 1);
    dot(x, "#2f9e5b", px, py, r);
    dot(x, "#46b873", px - r * 0.25, py - r * 0.25, r * 0.55);
    dot(x, "#7fd69d", px - r * 0.35, py - r * 0.4, r * 0.2);
  }
  function heart(x: Ctx, px: number, py: number, s: number, c: string, glow = true) {
    x.save();
    x.translate(px, py);
    x.scale(s, s);
    x.fillStyle = c;
    if (glow) {
      x.shadowColor = c;
      x.shadowBlur = 14;
    }
    x.beginPath();
    x.moveTo(0, 8);
    x.bezierCurveTo(-16, -2, -9, -14, 0, -5);
    x.bezierCurveTo(9, -14, 16, -2, 0, 8);
    x.fill();
    x.restore();
  }
  function burst(
    ps: Part[],
    x: number,
    y: number,
    n: number,
    cols: string[],
    k: Part["k"] = "dot",
    sp = 3,
  ) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28);
      const v = rnd(0.6, sp);
      const l = rnd(24, 46);
      ps.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 0.6,
        l,
        ml: l,
        c: pick(cols, "#fff"),
        s: rnd(2, 4.5),
        k,
      });
    }
  }
  const floatTxt = (ps: Part[], x: number, y: number, txt: string, c = "#fff") =>
    ps.push({ x, y, vx: 0, vy: -1.1, l: 50, ml: 50, c, s: 14, k: "txt", txt });
  function stepParts(ps: Part[]) {
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      if (!p) continue;
      p.x += p.vx;
      p.y += p.vy;
      if (p.k !== "txt") p.vy += 0.07;
      if (--p.l <= 0) ps.splice(i, 1);
    }
  }
  function drawParts(x: Ctx, ps: Part[]) {
    ps.forEach((p) => {
      x.globalAlpha = clamp(p.l / p.ml, 0, 1);
      if (p.k === "heart") heart(x, p.x, p.y, p.s / 9, p.c, false);
      else if (p.k === "txt") {
        x.font = "900 " + p.s + "px sans-serif";
        x.textAlign = "center";
        x.lineWidth = 3;
        x.strokeStyle = INK;
        x.strokeText(p.txt ?? "", p.x, p.y);
        x.fillStyle = p.c;
        x.fillText(p.txt ?? "", p.x, p.y);
      } else {
        x.fillStyle = p.c;
        x.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    });
    x.globalAlpha = 1;
  }
  function hintBox(x: Ctx, txt: string, y: number, t: number) {
    x.font = "800 14px sans-serif";
    const w = x.measureText(txt).width + 28;
    const yy = y + Math.sin(t / 300) * 3;
    rr(x, 180 - w / 2, yy - 17, w, 34, 17, "#fffffff0");
    x.strokeStyle = INK;
    x.lineWidth = 2.5;
    x.stroke();
    x.fillStyle = INK;
    x.textAlign = "center";
    x.fillText(txt, 180, yy + 5);
  }
  function banner(x: Ctx, txt: string, t: number, c: string) {
    const k = clamp(t / 18, 0, 1);
    const s = 1 + (1 - k) * 0.6;
    x.save();
    x.translate(180, 236);
    x.rotate(-0.05);
    x.scale(s, s);
    x.globalAlpha = k;
    rr(x, -150, -30, 300, 60, 16, c);
    x.strokeStyle = INK;
    x.lineWidth = 4;
    x.stroke();
    x.fillStyle = INK;
    x.font = "900 22px sans-serif";
    x.textAlign = "center";
    x.fillText(txt, 0, 8);
    x.restore();
  }
  const shakeOn = (x: Ctx, sh: number) => {
    x.save();
    if (sh > 0 && !o.calm()) x.translate(rnd(-sh, sh) * 0.5, rnd(-sh, sh) * 0.5);
  };

  // ---------- Juego 1: aparcar ----------
  const bays = [60, 120, 180, 240, 300];
  const free = 3;
  const tx = 240; // bays[free]
  const ty = 92;
  const cols = ["#e63946", "#2a9d8f", "#f4a261", "#7b6cf6"];
  const col = (i: number) => cols[i] ?? "#e63946";
  const parked = bays.filter((_, i) => i !== free).map((x, i) => ({ x, y: 92, c: col(i) }));
  const cones = [
    { x: 90, y: 290, w: 0 },
    { x: 270, y: 300, w: 0 },
    { x: 180, y: 215, w: 0 },
  ];
  const bg = document.createElement("canvas");
  bg.width = 720;
  bg.height = 960;
  {
    const b = bg.getContext("2d") as Ctx;
    b.scale(2, 2);
    b.fillStyle = "#454b5a";
    b.fillRect(0, 0, 360, 480);
    for (let i = 0; i < 900; i++) {
      b.fillStyle = Math.random() < 0.5 ? "#ffffff12" : "#0000001c";
      b.fillRect(Math.random() * 360, Math.random() * 480, 2, 2);
    }
    b.fillStyle = "#6fbf73";
    b.fillRect(0, 0, 360, 28);
    b.fillStyle = "#cfd3da";
    b.fillRect(0, 26, 360, 5);
    for (let i = 0; i < 7; i++) tree(b, 25 + i * 52, 12, 12);
    b.strokeStyle = "#fff";
    b.lineWidth = 3;
    b.beginPath();
    for (let x = 30; x <= 330; x += 60) {
      b.moveTo(x, 42);
      b.lineTo(x, 144);
    }
    b.moveTo(30, 144);
    b.lineTo(330, 144);
    b.stroke();
    // flechas pintadas en el suelo
    b.strokeStyle = "#ffffff55";
    b.lineWidth = 5;
    b.lineCap = "round";
    b.lineJoin = "round";
    [70, 290].forEach((ax) => {
      b.beginPath();
      b.moveTo(ax, 440);
      b.lineTo(ax, 410);
      b.moveTo(ax - 9, 420);
      b.lineTo(ax, 408);
      b.lineTo(ax + 9, 420);
      b.stroke();
    });
    b.strokeStyle = "#ffcc00";
    b.lineWidth = 3;
    b.setLineDash([18, 12]);
    b.beginPath();
    b.moveTo(0, 385);
    b.lineTo(360, 385);
    b.stroke();
  }
  const m1 = $("#m1");
  const u1 = $("#u1");
  const fresh1 = () => ({ x: 180, y: 430, a: 0, v: 0, bump: 0, win: 0, sh: 0, sq: 0, go: false });
  let S = fresh1();
  let P1: Part[] = [];
  let trail: { x: number; y: number; a: number }[] = [];
  const reset1 = () => {
    S = fresh1();
    P1 = [];
    trail = [];
    cones.forEach((k) => (k.w = 0));
    m1.textContent = "";
    u1.hidden = true;
  };
  const corners: [number, number][] = [
    [-11, -21],
    [11, -21],
    [-11, 21],
    [11, 21],
    [0, -21],
    [0, 21],
    [-11, 0],
    [11, 0],
  ];
  function hit() {
    const c = Math.cos(S.a);
    const s = Math.sin(S.a);
    for (const [lx, ly] of corners) {
      const wx = S.x + lx * c - ly * s;
      const wy = S.y + lx * s + ly * c;
      if (parked.some((p) => Math.abs(wx - p.x) < 15 && Math.abs(wy - p.y) < 25)) return true;
      const k = cones.find((q) => Math.hypot(wx - q.x, wy - q.y) < 10);
      if (k) {
        k.w = 40;
        return true;
      }
    }
    return false;
  }
  function step1() {
    stepParts(P1);
    cones.forEach((k) => k.w > 0 && k.w--);
    if (S.sh > 0) S.sh--;
    if (S.sq > 0) S.sq--;
    if (S.win) {
      S.win++;
      return;
    }
    const px = S.x;
    const py = S.y;
    const pa = S.a;
    const acc = (keys.up - keys.down) * 0.08;
    if (acc || keys.left || keys.right) S.go = true;
    S.v = clamp((S.v + acc) * 0.95, -1.5, 2);
    if (!acc && Math.abs(S.v) < 0.05) S.v = 0;
    S.a += (keys.right - keys.left) * 0.045 * clamp(S.v, -1, 1);
    S.x = clamp(S.x + Math.sin(S.a) * S.v, 18, 342);
    S.y = clamp(S.y - Math.cos(S.a) * S.v, 30, 456);
    // ayuda suave: dentro de la plaza el coche se endereza y se centra solo
    const m = ((S.a % Math.PI) + Math.PI) % Math.PI;
    const off = Math.min(m, Math.PI - m);
    if (Math.abs(S.x - tx) < 24 && S.y < 150 && off < 0.6) {
      S.a += (Math.round(S.a / Math.PI) * Math.PI - S.a) * 0.06;
      S.x += (tx - S.x) * 0.04;
    }
    if (
      Math.abs(S.v) > 0.3 &&
      (trail.length === 0 ||
        Math.hypot(S.x - (trail.at(-1)?.x ?? 0), S.y - (trail.at(-1)?.y ?? 0)) > 5)
    ) {
      trail.push({ x: S.x, y: S.y, a: S.a });
      if (trail.length > 70) trail.shift();
    }
    if (hit()) {
      const hard = Math.abs(S.v) > 0.5;
      S.x = px;
      S.y = py;
      S.a = pa;
      S.v = -S.v * 0.4;
      if (!S.bump || hard) {
        m1.textContent = pick(C.parking.fallos, "");
        if (hard) {
          S.sh = 9;
          o.sfx("bump");
          burst(P1, S.x + Math.sin(S.a) * 20, S.y - Math.cos(S.a) * 20, 10, [
            "#ff7a1a",
            "#fff",
            "#ffcc00",
          ]);
        }
      }
      S.bump = 70;
    } else if (S.bump && --S.bump === 0) m1.textContent = "";
    if (Math.abs(S.x - tx) < 15 && Math.abs(S.y - ty) < 20 && off < 0.35 && Math.abs(S.v) < 0.2) {
      S.win = 1;
      S.v = 0;
      S.sq = 24;
      m1.textContent = C.parking.ok;
      u1.hidden = false;
      burst(P1, S.x, S.y, 26, ["#ff8a1f", "#ffcc00", "#fff"], "heart", 4);
      floatTxt(P1, S.x, S.y - 34, "¡Olé!", "#ffcc00");
      o.sfx("win");
      o.confetti();
    }
  }
  function draw1(t: number) {
    shakeOn(g1, S.sh);
    g1.drawImage(bg, 0, 0, 360, 480);
    // plaza libre: se pone más verde cuanto mejor colocada está
    const near = clamp(1 - Math.hypot(S.x - tx, S.y - ty) / 140, 0, 1);
    g1.fillStyle = "rgba(26,154,82," + (0.25 + 0.2 * Math.sin(t / 260) + near * 0.3) + ")";
    g1.fillRect(tx - 28, 44, 56, 98);
    g1.strokeStyle = "#35d07f";
    g1.lineWidth = 2;
    g1.setLineDash([6, 6]);
    g1.lineDashOffset = -t / 40;
    g1.strokeRect(tx - 24, 48, 48, 90);
    g1.setLineDash([]);
    g1.fillStyle = "#fff";
    g1.font = "900 22px sans-serif";
    g1.textAlign = "center";
    g1.fillText("P", tx, ty + 8 + Math.sin(t / 200) * 3);
    if (!S.win) {
      g1.strokeStyle = "#ffffffaa";
      g1.lineWidth = 3;
      g1.lineCap = "round";
      const ay = 166 + Math.sin(t / 180) * 5;
      g1.beginPath();
      g1.moveTo(tx - 8, ay + 8);
      g1.lineTo(tx, ay);
      g1.lineTo(tx + 8, ay + 8);
      g1.stroke();
    }
    trail.forEach((p, i) => {
      g1.save();
      g1.translate(p.x, p.y);
      g1.rotate(p.a);
      g1.fillStyle = "rgba(20,24,36," + (i / trail.length) * 0.22 + ")";
      g1.fillRect(-12, -3, 4, 6);
      g1.fillRect(8, -3, 4, 6);
      g1.restore();
    });
    parked.forEach((p) => car(g1, p.x, p.y, 0, p.c));
    cones.forEach((k) => cone(g1, k.x, k.y, k.w));
    if (S.bump > 40) {
      g1.strokeStyle = "#ff4d4d99";
      g1.lineWidth = 4;
      g1.beginPath();
      g1.arc(S.x, S.y, 32 + (70 - S.bump), 0, 7);
      g1.stroke();
    }
    const q = S.sq > 0 ? Math.sin((S.sq / 24) * Math.PI) * 0.18 : 0;
    car(g1, S.x, S.y, S.a, "#f4f6fb", true, 1 + q, 1 - q);
    drawParts(g1, P1);
    if (!S.go) hintBox(g1, C.parking.pista, 346, t);
    if (S.win) banner(g1, "¡Aparcado! 🧡", S.win, "#ffcc00");
    g1.restore();
  }

  // ---------- Juego 2: kilómetros de suerte ----------
  type Item = { k: "h" | "c" | "v"; x: number; y: number; c?: string };
  const lane = [100, 180, 260];
  const laneX = () => lane[(Math.random() * 3) | 0] ?? 180;
  const m2 = $("#m2");
  const u2 = $("#u2");
  const goal = C.road.objetivo;
  const fresh2 = () => ({
    x: 180,
    px: 180,
    tx: 180,
    it: [] as Item[],
    n: 0,
    t: 0,
    d: 0,
    slow: 0,
    inv: 0,
    win: 0,
    sh: 0,
    sq: 0,
    go: false,
    combo: 0,
  });
  let R = fresh2();
  let P2: Part[] = [];
  const reset2 = () => {
    R = fresh2();
    P2 = [];
    m2.textContent = "0 " + C.road.recogidos;
    u2.hidden = true;
  };
  const cv2 = $<HTMLCanvasElement>("#g2");
  const aim = (e: PointerEvent) => {
    if (e.buttons || e.pointerType === "touch") {
      const r = cv2.getBoundingClientRect();
      R.tx = ((e.clientX - r.left) / r.width) * 360;
      R.go = true;
    }
  };
  cv2.addEventListener(
    "pointerdown",
    (e) => {
      try {
        cv2.setPointerCapture(e.pointerId);
      } catch {
        /* puntero sin captura: seguimos igual */
      }
      aim(e);
    },
    sig,
  );
  cv2.addEventListener("pointermove", aim, sig);
  function step2() {
    stepParts(P2);
    const sp = R.slow > 0 ? 2 : 4;
    R.d += sp;
    if (R.slow > 0) R.slow--;
    if (R.inv > 0) R.inv--;
    if (R.sh > 0) R.sh--;
    if (R.sq > 0) R.sq--;
    if (keys.left || keys.right) R.go = true;
    R.tx = clamp(R.tx + (keys.right - keys.left) * 6, 70, 290);
    R.px = R.x;
    R.x += (R.tx - R.x) * 0.2;
    if (R.win) {
      R.win++;
      if (R.win % 9 === 0) burst(P2, R.x, 430, 1, ["#ff8a1f"], "heart", 1);
      R.it = R.it.filter((i) => (i.y += sp) < 520);
      return;
    }
    if (++R.t % 38 === 0) {
      const r = Math.random();
      R.it.push(
        r < 0.62
          ? { k: "h", x: 85 + Math.random() * 190, y: -20 }
          : r < 0.82
            ? { k: "c", x: laneX(), y: -20 }
            : { k: "v", x: laneX(), y: -40, c: col((Math.random() * 4) | 0) },
      );
    }
    R.it = R.it.filter((i) => {
      const v = i.k === "v";
      i.y += v ? sp * 0.5 : sp;
      if (Math.abs(i.x - R.x) < (v ? 24 : 22) && Math.abs(i.y - 410) < (v ? 36 : 28)) {
        if (i.k === "h") {
          R.n++;
          R.combo++;
          R.sq = 16;
          burst(P2, i.x, i.y, 12, ["#ff8a1f", "#ffcc00", "#fff"], "heart", 3.2);
          floatTxt(P2, i.x, i.y - 12, "+" + Math.round(C.road.km / goal) + " km", "#ffcc00");
          o.sfx("pick", 1 + Math.min(R.combo, 8) * 0.06);
          return false;
        }
        if (!R.inv) {
          // los obstáculos solo frenan: no se pierde nada
          R.slow = 50;
          R.inv = 70;
          R.sh = 10;
          R.combo = 0;
          burst(P2, i.x, i.y, 12, ["#ff7a1a", "#fff", "#cfd6e4"]);
          m2.textContent = pick(C.road.frenazo, "");
          o.sfx("bump");
          return v; // el cono sale volando, el coche sigue su camino
        }
      }
      return i.y < 520;
    });
    if (!R.slow) m2.textContent = R.n + " " + C.road.recogidos;
    if (R.n >= goal) {
      R.win = 1;
      m2.textContent = C.road.meta;
      u2.hidden = false;
      u2.textContent = C.road.fin;
      o.sfx("win");
      o.confetti();
    }
  }
  const mix = (a: number[], b: number[], k: number) =>
    "rgb(" + a.map((v, i) => Math.round(v + ((b[i] ?? v) - v) * k)).join(",") + ")";
  function draw2(t: number) {
    const k = clamp(R.n / goal, 0, 1);
    shakeOn(g2, R.sh);
    g2.fillStyle = mix([93, 187, 106], [240, 170, 96], k * 0.55); // el paisaje se va poniendo de atardecer
    g2.fillRect(-6, -6, 372, 492);
    for (let i = 0; i < 6; i++) {
      const y = ((i * 100 + R.d) % 600) - 60;
      tree(g2, 26, y);
      tree(g2, 336, ((y + 50) % 600) - 10);
      dot(g2, "#ffffff55", 14 + (i % 2) * 22, ((i * 100 + 40 + R.d) % 600) - 60, 3);
    }
    g2.fillStyle = "#3b4252";
    g2.fillRect(55, -6, 250, 492);
    g2.fillStyle = "#fff";
    g2.fillRect(55, -6, 4, 492);
    g2.fillRect(301, -6, 4, 492);
    g2.fillStyle = "#ffcc00";
    for (let y = -40 + (R.d % 40); y < 480; y += 40) {
      g2.fillRect(138, y, 4, 22);
      g2.fillRect(218, y, 4, 22);
    }
    if (!R.slow && !o.calm()) {
      g2.fillStyle = "#ffffff22";
      for (let i = 0; i < 5; i++)
        g2.fillRect(70 + ((i * 53 + 17) % 220), ((i * 131 + R.d * 2.2) % 560) - 60, 2, 34);
    }
    R.it.forEach((i) => {
      if (i.k === "h") heart(g2, i.x, i.y, 1 + 0.12 * Math.sin(t / 160), "#ff8a1f");
      else if (i.k === "c") cone(g2, i.x, i.y);
      else car(g2, i.x, i.y, Math.PI, i.c ?? col(0));
    });
    if (!(R.inv > 0 && R.inv % 10 < 5)) {
      const q = R.sq > 0 ? Math.sin((R.sq / 16) * Math.PI) * 0.22 : 0;
      car(g2, R.x, 410, clamp((R.x - R.px) * 0.05, -0.35, 0.35), "#f4f6fb", true, 1 + q, 1 - q);
    }
    drawParts(g2, P2);
    rr(g2, 10, 10, 340, 26, 13, "#0b4fa8ee");
    g2.strokeStyle = INK;
    g2.lineWidth = 2;
    g2.stroke();
    rr(g2, 14, 14, Math.max(0.01, 332 * k), 18, 9, "#ffcc00");
    g2.fillStyle = k > 0.55 ? INK : "#fff";
    g2.font = "800 13px sans-serif";
    g2.textAlign = "center";
    g2.fillText(Math.round(C.road.km * k) + " km 🏁", 180, 28);
    if (!R.go) hintBox(g2, C.road.pista, 330, t);
    if (R.win) banner(g2, C.road.meta, R.win, "#35d07f");
    g2.restore();
  }

  $("#r1").addEventListener("click", reset1, sig);
  $("#r2").addEventListener("click", reset2, sig);
  reset1();
  reset2();

  const io = new IntersectionObserver((es) => es.forEach((e) => (vis = e.isIntersecting)), {
    rootMargin: "200px",
  });
  io.observe($("#juegos"));
  let last = performance.now();
  let acc = 0;
  const loop = (now: number) => {
    if (!alive) return;
    requestAnimationFrame(loop);
    const dt = Math.min(100, now - last);
    last = now;
    if (!vis || document.hidden) return;
    acc += dt;
    let n = 0;
    while (acc >= 1000 / 60 && n++ < 5) {
      acc -= 1000 / 60;
      if (act === 1) step1();
      else if (act === 2) step2();
    }
    if (n >= 5) acc = 0;
    draw1(now);
    draw2(now);
  };
  requestAnimationFrame(loop);
  // primer fotograma aunque la sección aún no esté a la vista
  draw1(last);
  draw2(last);

  return () => {
    alive = false;
    io.disconnect();
  };
}
