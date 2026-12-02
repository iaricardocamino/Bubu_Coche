// Comportamiento de la página: intro, viaje con el scroll, lluvia de fotos, galería, mazo,
// fotomatón, carta y sorpresas. Solo navegador: startBubu() se llama desde un efecto y
// devuelve la función de limpieza. Los juegos están en games.ts y el sonido en audio.ts.
import { createAudio } from "./audio";
import { CONFIG as C, PERSONAJES } from "./config";
import { startGames } from "./games";

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const esc = (s: unknown) => String(s).replace(/[&<>"]/g, (c) => ESC[c] ?? c);
const el = (t: string, c?: string, h?: string) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (h != null) e.innerHTML = h;
  return e;
};
const BOX: Record<string, string> = {
  hrt: "0 0 100 100",
  carS: "0 0 100 100",
  placaL: "0 0 40 40",
  cono: "0 0 40 44",
  estrella: "0 0 40 40",
};
const sym = (k: string, c = "") =>
  '<svg class="' +
  c +
  '" viewBox="' +
  (BOX[k] ?? "0 0 100 100") +
  '" aria-hidden="true"><use href="#' +
  k +
  '"/></svg>';

export function startBubu(): () => void {
  let alive = true;
  const ac = new AbortController();
  const sig = { signal: ac.signal };
  const psig = { signal: ac.signal, passive: true };
  const timers: number[] = [];
  const later = (f: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      if (alive) f();
    }, ms);
    timers.push(id);
    return id;
  };
  const raf = (f: FrameRequestCallback) => {
    if (alive) requestAnimationFrame(f);
  };
  const root = document.documentElement;
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let calm = mqReduce.matches;
  const audio = createAudio(C.musica, C.volumenInicial ?? 30, ac.signal);

  // ================= Efectos compartidos =================
  function confetti() {
    const cv = $<HTMLCanvasElement>("#conf");
    const x = cv.getContext("2d");
    if (!x) return;
    cv.width = innerWidth;
    cv.height = innerHeight;
    const cols = ["#ffcc00", "#ff8a1f", "#0b4fa8", "#1a9a52", "#fff"];
    const p = Array.from({ length: calm ? 30 : 110 }, () => ({
      x: Math.random() * cv.width,
      y: -Math.random() * 300,
      vx: Math.random() * 2 - 1,
      vy: 2 + Math.random() * 3,
      c: cols[(Math.random() * 5) | 0] ?? "#fff",
      r: Math.random() * 6,
    }));
    let t = 0;
    const f = () => {
      x.clearRect(0, 0, cv.width, cv.height);
      p.forEach((q) => {
        q.x += q.vx + Math.sin(q.r) * 0.6;
        q.y += q.vy;
        q.r += 0.1;
        x.fillStyle = q.c;
        x.fillRect(q.x, q.y, 7, 10 * Math.abs(Math.cos(q.r)));
      });
      if (++t < 200 && alive) requestAnimationFrame(f);
      else x.clearRect(0, 0, cv.width, cv.height);
    };
    f();
  }
  function hearts(x: number, y: number, n = 7, spread = 70) {
    for (let i = 0; i < n; i++) {
      const b = el("div", "fb", sym("hrt"));
      b.style.cssText =
        "left:" +
        x +
        "px;top:" +
        y +
        "px;--dx:" +
        (Math.random() * spread * 2 - spread) +
        "px;--dy:" +
        -(110 + Math.random() * 90) +
        "px;animation-delay:" +
        i * 30 +
        "ms";
      document.body.append(b);
      window.setTimeout(() => b.remove(), 1900);
    }
  }
  const heartsAt = (e: Element, n = 9) => {
    const r = e.getBoundingClientRect();
    hearts(r.left + r.width / 2, r.top + r.height / 2, n);
  };
  const toastEl = $("#toast");
  let toastT = 0;
  function toast(msg: string) {
    toastEl.textContent = msg;
    toastEl.classList.add("ver");
    clearTimeout(toastT);
    toastT = later(() => toastEl.classList.remove("ver"), 3400);
  }

  // ================= Intro: semáforo =================
  function counters() {
    document.querySelectorAll<HTMLElement>("[data-n]").forEach((b) => {
      const n = Number(b.dataset["n"]);
      const suf = b.dataset["s"] ?? "";
      const t0 = performance.now();
      const f = (t: number) => {
        const p = Math.min(1, (t - t0 - 700) / 1400);
        b.textContent = Math.round(n * Math.max(0, 1 - Math.pow(1 - Math.max(0, p), 3))) + suf;
        if (p < 1) raf(f);
      };
      f(t0);
    });
  }
  const loader = document.querySelector<HTMLElement>("#loader");
  let started = false;
  function arrancar() {
    if (started) return;
    started = true;
    document.body.classList.add("listo");
    if (loader) {
      loader.classList.add("fuera");
      later(() => loader.remove(), 900);
    }
    counters();
    later(drop, 600);
    timers.push(window.setInterval(drop, 750));
  }
  if (loader) {
    const lt = $("#loader-t");
    const paso = calm ? 250 : 720;
    C.ui.cargando.forEach((txt, i) =>
      later(() => {
        loader.dataset["l"] = String(i);
        lt.textContent = txt;
      }, i * paso),
    );
    later(arrancar, C.ui.cargando.length * paso + 250);
    $("#saltar").addEventListener("click", arrancar, sig);
  } else arrancar();

  // ================= Menú móvil =================
  const menu = $("#menu");
  const burger = $("#burger");
  burger.addEventListener(
    "click",
    () => burger.setAttribute("aria-expanded", String(menu.classList.toggle("open"))),
    sig,
  );
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener(
      "click",
      () => {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      },
      sig,
    ),
  );

  // ================= Galería + visor =================
  const photos = C.fotos;
  const known = new Map<string, boolean>(); // archivo -> existe
  const figs: HTMLElement[] = [];
  const lb = $("#lb");
  const lbi = $<HTMLImageElement>("#lbi");
  let lbk = 0;
  let lbFrom: HTMLElement | undefined;
  const okList = () => photos.map((f, i) => (known.get(f.archivo) ? i : -1)).filter((i) => i >= 0);
  function lbShow(k: number) {
    const f = photos[k];
    if (!f) return;
    lbk = k;
    lbi.src = f.archivo;
    lbi.alt = f.pie;
    $("#lbc").textContent = f.pie;
    lb.hidden = false;
  }
  function lbMove(d: number) {
    const ok = okList();
    if (!ok.length) return;
    const at = Math.max(0, ok.indexOf(lbk));
    lbShow(ok[(at + d + ok.length) % ok.length] ?? lbk);
    audio.sfx("flip");
  }
  function lbClose() {
    if (lb.hidden) return;
    lb.hidden = true;
    lbFrom?.focus();
  }
  lb.addEventListener(
    "click",
    (e) => {
      const b = (e.target as Element).closest("button");
      if (b?.id === "lbp") lbMove(-1);
      else if (b?.id === "lbn") lbMove(1);
      else if (e.target !== lbi) lbClose();
    },
    sig,
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") lbClose();
      else if (e.key === "ArrowLeft") lbMove(-1);
      else if (e.key === "ArrowRight") lbMove(1);
    },
    sig,
  );
  const gal = $("#gal");
  gal.innerHTML = "";
  photos.forEach((f, i) => {
    const d = el("figure", "pol rv");
    d.tabIndex = 0;
    const im = new Image();
    im.alt = f.pie;
    im.loading = "lazy";
    im.decoding = "async";
    im.onload = () => {
      known.set(f.archivo, true);
      d.classList.add("ok");
      d.setAttribute("role", "button");
      booth.fotoLista();
    };
    im.onerror = () => {
      known.set(f.archivo, false);
      im.replaceWith(
        el("div", "ph", sym("hrt") + "<small>" + esc(f.archivo.split("/").pop()) + "</small>"),
      );
    };
    im.src = f.archivo;
    d.append(im, el("figcaption", "", esc(f.pie)));
    const open = () => {
      if (d.classList.contains("ok")) {
        lbFrom = d;
        lbShow(i);
        $("#lbx").focus();
      } else {
        d.classList.remove("no");
        void d.offsetWidth;
        d.classList.add("no");
      }
    };
    d.addEventListener("click", open, sig);
    d.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      },
      sig,
    );
    figs.push(d);
    gal.append(d);
  });

  // ================= Aparición al hacer scroll =================
  const permit = $("#permit");
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
          if (e.target.contains(permit)) later(confetti, 900);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));

  // ================= Lluvia: corazones, coches y fotos a partes iguales =================
  // Las fotos caen como polaroids; las pegatinas propias (personajes/sticker-N.png) caen sin marco.
  let pi = 0;
  let n = 0;
  const stk: string[] = [];
  for (let i = 1; i <= 6; i++) {
    const m = new Image();
    m.onload = () => {
      stk.push(m.src);
      booth.pegatina(m.src);
    };
    m.src = PERSONAJES + "sticker-" + i + ".png";
  }
  (["bubu", "dudu"] as const).forEach((k) => {
    const m = new Image();
    m.onload = () => booth.pegatina(m.src);
    m.src = PERSONAJES + k + ".png";
  });
  {
    const m = new Image();
    m.alt = "Bubu conduciendo con Dudu";
    m.className = "portada";
    m.onload = () => {
      if (!alive) return;
      const a = $(".hero-art");
      a.querySelector(".portada")?.remove();
      a.classList.add("con-portada");
      a.append(m);
    };
    m.src = PERSONAJES + "portada.png";
  }
  function drop() {
    if (document.hidden || !alive || (calm && n % 3 !== 0)) {
      n++;
      return;
    }
    const d = el("div");
    const t = n++ % 3; // 0 foto, 1 corazón, 2 coche: reparto igualado
    if (t === 0) {
      d.className = "fp";
      const k = pi++ % Math.min(4, photos.length);
      const f = photos[k];
      if (!f) return;
      const ph = () =>
        el("div", "ph", "<b>FOTO " + (k + 1) + "</b><small>" + esc(f.archivo) + "</small>");
      if (known.get(f.archivo) === false) d.append(ph());
      else {
        const im = new Image();
        im.alt = "";
        im.onerror = () => {
          known.set(f.archivo, false);
          im.replaceWith(ph());
        };
        im.src = f.archivo;
        d.append(im);
      }
    } else {
      d.className = "fs";
      if (stk.length && Math.random() < 0.3) {
        d.classList.add("im");
        d.innerHTML = '<img alt="" src="' + stk[(Math.random() * stk.length) | 0] + '">';
      } else d.innerHTML = sym(t === 1 ? "hrt" : "carS");
    }
    d.style.cssText =
      "left:" +
      Math.random() * (innerWidth - 80) +
      "px;--r0:" +
      (Math.random() * 50 - 25) +
      "deg;--sw:" +
      (Math.random() * 160 - 80) +
      "px;--sc:" +
      (0.8 + Math.random() * 0.5) +
      ";animation-duration:" +
      (calm ? 12 : 6 + Math.random() * 4) +
      "s";
    document.body.append(d);
    window.setTimeout(() => d.remove(), calm ? 12500 : 10500);
  }
  // Tocar un hueco libre de la página suelta corazones
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (
        (e.target as Element).closest(
          ".pad,canvas,button,a,input,#hud,#lb,#loader,.naipe,.pg,.pol,.tablero,.sobre",
        )
      )
        return;
      hearts(e.clientX, e.clientY);
    },
    sig,
  );

  // ================= Ratón: portada, carnet, botones magnéticos, cursor =================
  const hero = $(".hero");
  hero.addEventListener(
    "pointermove",
    (e) => {
      if (calm || e.pointerType === "touch") return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(2));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(2));
    },
    sig,
  );
  permit.addEventListener(
    "pointermove",
    (e) => {
      const r = permit.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (!calm)
        permit.style.transform =
          "perspective(700px) rotateY(" + x * 14 + "deg) rotateX(" + -y * 14 + "deg)";
      permit.style.setProperty("--sx", (x + 0.5) * 100 + "%");
    },
    sig,
  );
  permit.addEventListener("pointerleave", () => (permit.style.transform = ""), sig);
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    document.querySelectorAll<HTMLElement>(".btn").forEach((b) => {
      b.addEventListener(
        "pointermove",
        (e) => {
          if (calm) return;
          const r = b.getBoundingClientRect();
          b.style.setProperty(
            "--gx",
            ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px",
          );
          b.style.setProperty("--gy", ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px");
        },
        sig,
      );
      b.addEventListener(
        "pointerleave",
        () => {
          b.style.removeProperty("--gx");
          b.style.removeProperty("--gy");
        },
        sig,
      );
    });
    // Cursor: un volante que sigue al ratón y gira según hacia dónde vas
    const cur = $("#cursor");
    let cx = -100,
      cy = -100,
      px = -100,
      py = -100,
      rot = 0,
      moving = false;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        cx = e.clientX;
        cy = e.clientY;
        if (!moving) {
          moving = true;
          px = cx;
          py = cy;
          root.classList.add("cur");
          raf(tick);
        }
      },
      psig,
    );
    document.addEventListener(
      "pointerover",
      (e) =>
        cur.classList.toggle(
          "on",
          !!(e.target as Element).closest?.("a,button,input,canvas,.pol,.naipe,.pg"),
        ),
      psig,
    );
    document.addEventListener("pointerleave", () => root.classList.remove("cur"), sig);
    const tick = () => {
      const dx = cx - px;
      const dy = cy - py;
      px += dx * 0.22;
      py += dy * 0.22;
      rot += dx * 0.6;
      cur.style.transform =
        "translate3d(" +
        px.toFixed(1) +
        "px," +
        py.toFixed(1) +
        "px,0) rotate(" +
        rot.toFixed(1) +
        "deg)";
      if (Math.abs(dx) + Math.abs(dy) > 0.3) raf(tick);
      else moving = false;
    };
  }

  // ================= El viaje: todo lo que sigue al scroll =================
  const main = $("main");
  const nav = $(".nav");
  const final = $(".final");
  const rb = $<SVGSVGElement>("#rb");
  const rbBase = $<SVGPathElement>("#rb-base");
  const rbDone = $<SVGPathElement>("#rb-done");
  const rbDash = $<SVGPathElement>("#rb-dash");
  const rbCar = $<SVGGElement>("#rb-car");
  const vRoad = $("#v-road");
  const vCar = $("#v-car");
  const vKm = $("#v-km");
  const vStop = $("#v-stop");
  const rutaL = $("#ruta-l");
  const paradas = Object.entries(C.paradas).map(([id, nombre]) => ({
    id,
    nombre,
    e: document.getElementById(id),
  }));
  let y0 = 0,
    y1 = 1,
    L = 0,
    mainTop = 0,
    vW = 0,
    ang = 180,
    lastKm = "",
    lastStop = "";
  let tops: number[] = [];
  function measure() {
    const W = main.clientWidth;
    const H = main.scrollHeight;
    mainTop = main.getBoundingClientRect().top + scrollY;
    rb.setAttribute("viewBox", "0 0 " + W + " " + H);
    y0 = hero.offsetTop + hero.offsetHeight * 0.96;
    y1 = final.offsetTop + 150;
    const mob = W < 760;
    const m = mob ? 22 : Math.max(44, (W - 1100) / 2 - 60);
    const segs = Math.max(2, Math.round((y1 - y0) / (mob ? 640 : 560)));
    let pxv = W / 2;
    let pyv = y0;
    let d = "M" + pxv + " " + pyv;
    for (let i = 1; i <= segs; i++) {
      const x = i === segs ? W / 2 : i % 2 ? W - m : m;
      const y = y0 + ((y1 - y0) * i) / segs;
      const my = (pyv + y) / 2;
      d += " C" + pxv + " " + my + " " + x + " " + my + " " + x + " " + y;
      pxv = x;
      pyv = y;
    }
    [rbBase, rbDone, rbDash].forEach((p) => p.setAttribute("d", d));
    L = rbBase.getTotalLength();
    rbDone.style.strokeDasharray = L + " " + L;
    vW = vRoad.clientWidth - vCar.clientWidth;
    tops = paradas.map((p) => (p.e ? p.e.getBoundingClientRect().top + scrollY : 0));
  }
  function frame() {
    const y = scrollY;
    const vh = innerHeight;
    const max = root.scrollHeight - vh;
    const p = max > 0 ? clamp(y / max, 0, 1) : 0;
    if (y < vh * 1.4 && !calm) hero.style.setProperty("--sy", String(Math.round(y)));
    nav.classList.toggle("baja", y > 40);
    // tablero inferior
    vCar.style.transform = "translate3d(" + (p * vW).toFixed(1) + "px,0,0)";
    const km = Math.round(p * C.ui.kmTotal) + " km";
    if (km !== lastKm) vKm.textContent = lastKm = km;
    let st = paradas[0]?.nombre ?? "";
    tops.forEach((t, i) => {
      if (t <= y + vh * 0.5) st = paradas[i]?.nombre ?? st;
    });
    if (st !== lastStop) vStop.textContent = lastStop = st;
    // carretera de fondo y su coche
    const pr = clamp((y + vh * 0.62 - mainTop - y0) / (y1 - y0), 0, 1);
    rbDone.style.strokeDashoffset = String(L * (1 - pr));
    const a = rbBase.getPointAtLength(L * pr);
    const b = rbBase.getPointAtLength(Math.min(L, L * pr + 3));
    if (Math.abs(b.x - a.x) + Math.abs(b.y - a.y) > 0.01)
      ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
    rbCar.setAttribute(
      "transform",
      "translate(" + a.x.toFixed(1) + " " + a.y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")",
    );
    // línea de la ruta de nosotros
    const r = rutaL.getBoundingClientRect();
    if (r.bottom > -200 && r.top < vh + 200)
      rutaL.style.setProperty("--p", clamp((vh * 0.62 - r.top) / r.height, 0, 1).toFixed(3));
  }
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    raf(() => {
      ticking = false;
      frame();
    });
  };
  let measuring = false;
  const remeasure = () => {
    if (measuring) return;
    measuring = true;
    raf(() => {
      measuring = false;
      measure();
      frame();
    });
  };
  window.addEventListener("scroll", onScroll, psig);
  window.addEventListener("resize", remeasure, psig);
  const ro = new ResizeObserver(remeasure);
  ro.observe(main);
  measure();
  frame();

  // ================= Mazo: motivos de orgullo =================
  {
    const mazo = $("#mazo");
    const lista = C.motivos.lista;
    const N = lista.length;
    mazo.innerHTML = "";
    const cards = lista.map((t, i) => {
      const a = el(
        "article",
        "naipe c" + (i % 4),
        "<small>" +
          esc(C.motivos.etiqueta) +
          " " +
          (i + 1) +
          "</small><p>" +
          esc(t) +
          "</p>" +
          sym("hrt"),
      );
      mazo.append(a);
      return a;
    });
    let top = 0;
    let busy = false;
    const layout = () => {
      cards.forEach((c, i) => {
        const pos = (i - top + N) % N;
        c.style.zIndex = String(N - pos);
        c.style.setProperty("--pos", String(Math.min(pos, 3)));
        c.classList.toggle("oculta", pos > 3);
        c.setAttribute("aria-hidden", String(pos !== 0));
      });
      $("#mazo-n").textContent = top + 1 + " / " + N;
      $("#mazo-live").textContent = lista[top] ?? "";
    };
    const next = (dir: number) => {
      if (busy) return;
      const c = cards[top];
      if (!c) return;
      busy = true;
      audio.sfx("flip");
      c.style.setProperty("--dir", String(dir));
      c.classList.add("vuela");
      later(
        () => {
          top = (top + 1) % N;
          c.classList.add("arr");
          c.classList.remove("vuela");
          layout();
          void c.offsetWidth;
          c.classList.remove("arr");
          busy = false;
          if (top === N - 1) heartsAt(mazo, 12);
        },
        calm ? 20 : 380,
      );
    };
    const prev = () => {
      if (busy) return;
      top = (top - 1 + N) % N;
      audio.sfx("flip");
      layout();
    };
    let sx = 0,
      dx = 0,
      drag: HTMLElement | undefined;
    mazo.addEventListener(
      "pointerdown",
      (e) => {
        if (busy) return;
        drag = cards[top];
        sx = e.clientX;
        dx = 0;
        drag?.classList.add("arr");
        try {
          mazo.setPointerCapture(e.pointerId);
        } catch {
          /* sin captura: seguimos igual */
        }
      },
      sig,
    );
    mazo.addEventListener(
      "pointermove",
      (e) => {
        if (!drag) return;
        dx = e.clientX - sx;
        drag.style.setProperty("--dx", dx + "px");
        drag.style.setProperty("--rot", dx / 14 + "deg");
      },
      sig,
    );
    const end = () => {
      if (!drag) return;
      const c = drag;
      drag = undefined;
      c.classList.remove("arr");
      c.style.removeProperty("--dx");
      c.style.removeProperty("--rot");
      if (Math.abs(dx) > 60 || Math.abs(dx) < 6) next(dx < -6 ? -1 : 1);
    };
    mazo.addEventListener("pointerup", end, sig);
    mazo.addEventListener(
      "pointercancel",
      () => {
        dx = 20; // ni toque ni lanzamiento: la carta vuelve a su sitio
        end();
      },
      sig,
    );
    $("#mazo-next").addEventListener("click", () => next(1), sig);
    $("#mazo-prev").addEventListener("click", prev, sig);
    layout();
  }

  // ================= Fotomatón: pegatinas que se arrastran =================
  const booth = (() => {
    const tab = $("#tablero");
    const foto = $("#tablero-foto");
    const tray = $("#bandeja");
    tray.innerHTML = "";
    tab.querySelectorAll(".pg").forEach((e) => e.remove());
    let fi = -1;
    let zTop = 1;
    const NOMBRES: Record<string, string> = {
      hrt: "corazón",
      carS: "coche",
      placaL: "placa L",
      cono: "cono",
      estrella: "estrella",
    };
    const add = (html: string) => {
      if (tab.querySelectorAll(".pg").length >= 40) return;
      const s = el("button", "pg", html);
      s.setAttribute("aria-label", "Pegatina: arrástrala");
      s.style.cssText =
        "left:" +
        (18 + Math.random() * 64) +
        "%;top:" +
        (14 + Math.random() * 60) +
        "%;--r:" +
        (Math.random() * 40 - 20) +
        "deg";
      let on = false;
      s.addEventListener(
        "pointerdown",
        (e) => {
          on = true;
          s.classList.add("arr");
          try {
            s.setPointerCapture(e.pointerId);
          } catch {
            /* sin captura: seguimos igual */
          }
          s.style.zIndex = String(++zTop); // al frente
        },
        sig,
      );
      s.addEventListener(
        "pointermove",
        (e) => {
          if (!on) return;
          const r = tab.getBoundingClientRect();
          s.style.left = clamp(((e.clientX - r.left) / r.width) * 100, 4, 96) + "%";
          s.style.top = clamp(((e.clientY - r.top) / r.height) * 100, 4, 96) + "%";
        },
        sig,
      );
      const up = () => {
        on = false;
        s.classList.remove("arr");
      };
      s.addEventListener("pointerup", up, sig);
      s.addEventListener("pointercancel", up, sig);
      s.addEventListener(
        "keydown",
        (e) => {
          const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[
            e.key
          ];
          if (e.key === "Delete" || e.key === "Backspace") s.remove();
          if (!d) return;
          e.preventDefault();
          s.style.left = clamp(parseFloat(s.style.left) + (d[0] ?? 0), 4, 96) + "%";
          s.style.top = clamp(parseFloat(s.style.top) + (d[1] ?? 0), 4, 96) + "%";
        },
        sig,
      );
      tab.append(s);
      audio.sfx("pop");
    };
    const trayBtn = (html: string, label: string) => {
      const b = el("button", "", html);
      b.setAttribute("aria-label", "Poner pegatina: " + label);
      b.addEventListener("click", () => add(html), sig);
      tray.append(b);
    };
    Object.keys(NOMBRES).forEach((k) => trayBtn(sym(k), NOMBRES[k] ?? k));
    const setFoto = () => {
      const ok = okList();
      if (!ok.length) return;
      fi = (fi + 1) % ok.length;
      const f = photos[ok[fi] ?? 0];
      if (!f) return;
      foto.style.backgroundImage = 'url("' + f.archivo + '")';
      foto.classList.add("ok");
    };
    $("#tab-foto").addEventListener(
      "click",
      () => {
        if (okList().length) {
          setFoto();
          audio.sfx("flip");
        } else toast(C.fotomaton.hueco + " (fotos/foto-1.jpg…)");
      },
      sig,
    );
    $("#tab-limpiar").addEventListener(
      "click",
      () => {
        tab.querySelectorAll(".pg").forEach((e) => e.remove());
        audio.sfx("tick");
      },
      sig,
    );
    let n = 0;
    return {
      fotoLista: () => {
        if (fi < 0) setFoto();
      },
      pegatina: (src: string) => {
        if (alive) trayBtn('<img alt="" src="' + src + '">', "tuya " + ++n);
      },
    };
  })();

  // ================= La carta =================
  {
    const sobre = $("#sobre");
    const papel = $("#papel");
    const inner = $("#letter-in");
    const sello = $("#sello");
    const size = () => {
      if (!sobre.classList.contains("abierta")) return;
      const eh = sobre.offsetWidth * (2 / 3);
      const h = inner.offsetHeight + 26 + eh * 0.98;
      papel.style.height = h + "px";
      sobre.style.marginTop = Math.max(40, h - eh * 0.9) + "px";
    };
    sello.addEventListener(
      "click",
      () => {
        sobre.classList.add("abierta");
        sello.setAttribute("aria-expanded", "true");
        size();
        audio.sfx("open");
        heartsAt(sello, 14);
        later(confetti, 1100);
        later(
          () => sobre.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }),
          450,
        );
      },
      sig,
    );
    $("#cerrar-carta").addEventListener(
      "click",
      () => {
        sobre.classList.remove("abierta");
        sello.setAttribute("aria-expanded", "false");
        papel.style.height = "";
        sobre.style.marginTop = "";
        audio.sfx("flip");
        sello.focus();
      },
      sig,
    );
    window.addEventListener("resize", size, psig);
  }

  // ================= Sorpresas escondidas =================
  {
    const lista = C.secretos.lista as Record<string, string>;
    const total = Object.keys(lista).length;
    const found = new Set<string>();
    const egg = (id: string, at?: Element) => {
      const msg = lista[id];
      if (!msg) return;
      const nuevo = !found.has(id);
      found.add(id);
      $("#sec-n").textContent = found.size + "/" + total;
      toast(msg);
      audio.sfx("egg");
      if (at) {
        at.classList.remove("hit");
        void (at as HTMLElement).offsetWidth;
        at.classList.add("hit");
        heartsAt(at, 10);
      }
      if (nuevo && found.size === total)
        later(() => {
          toast(C.secretos.todos);
          confetti();
          audio.sfx("win");
        }, 3000);
    };
    document.addEventListener(
      "click",
      (e) => {
        const t = (e.target as Element).closest<HTMLElement>("[data-egg]");
        if (t) egg(t.dataset["egg"] ?? "", t);
      },
      sig,
    );
    // Tres toques seguidos al nombre, o escribir "bubu" con el teclado
    let taps = 0,
      tapT = 0,
      typed = "";
    const storm = () => {
      for (let i = 0; i < 14; i++)
        later(
          () => hearts(Math.random() * innerWidth, innerHeight * (0.3 + Math.random() * 0.6), 3),
          i * 90,
        );
    };
    $("#marca").addEventListener(
      "click",
      (e) => {
        taps++;
        clearTimeout(tapT);
        tapT = later(() => (taps = 0), 900);
        if (taps >= 3) {
          taps = 0;
          egg("marca", e.currentTarget as Element);
          storm();
        }
      },
      sig,
    );
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key.length !== 1) return;
        typed = (typed + e.key.toLowerCase()).slice(-4);
        if (typed === "bubu") {
          typed = "";
          egg("marca", $("#marca"));
          storm();
        }
      },
      sig,
    );
  }

  // ================= Calma: menos movimiento =================
  const calma = $("#calma");
  const setCalm = (v: boolean) => {
    calm = v;
    root.classList.toggle("calm", v);
    calma.setAttribute("aria-pressed", String(v));
    if (v) {
      hero.style.setProperty("--sy", "0");
      hero.style.setProperty("--mx", "0");
      hero.style.setProperty("--my", "0");
      document.querySelectorAll(".fp,.fs,.fb").forEach((e) => e.remove());
    }
  };
  setCalm(calm);
  calma.addEventListener("click", () => setCalm(!calm), sig);

  const stopGames = startGames({ sfx: audio.sfx, confetti, signal: ac.signal, calm: () => calm });

  return () => {
    alive = false;
    ac.abort();
    io.disconnect();
    ro.disconnect();
    timers.forEach((i) => {
      clearTimeout(i);
      clearInterval(i);
    });
    stopGames();
    audio.dispose();
    root.classList.remove("cur");
    document.querySelectorAll(".fp,.fs,.fb").forEach((e) => e.remove());
  };
}
