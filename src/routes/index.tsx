import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import bubuCss from "../bubu/bubu.css?url";
import { CONFIG as C, PERSONAJES } from "../bubu/config";
import { startBubu } from "../bubu/runtime";

const TITLE = "Bubu & Dudu · Carnet conseguido";
const DESCRIPTION =
  "Un viaje por carretera para celebrar el carnet de conducir de Bubu: recuerdos, minijuegos y una carta de Dudu.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: bubuCss }],
  }),
  component: Index,
});

const INK = "#12234a";
const vars = (v: Record<string, string | number>) => v as CSSProperties;

// Character image, or a dashed slot naming the missing file.
function Mi({ name, className = "" }: { name: "bubu" | "dudu"; className?: string }) {
  const [missing, setMissing] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const i = ref.current;
    if (i && i.complete && i.naturalWidth === 0) setMissing(true);
  }, []);
  const cls = ("mi " + className).trim();
  if (missing) return <span className={"slot " + cls}>{name}.png</span>;
  return (
    <img
      ref={ref}
      className={cls}
      src={PERSONAJES + name + ".png"}
      alt=""
      onError={() => setMissing(true)}
    />
  );
}

function Use({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <use href={"#" + id} />
    </svg>
  );
}

function Symbols() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="hrt" viewBox="-4 -2 40 34">
        <path
          d="M16 29C-6 14 4-4 16 7 28-4 38 14 16 29Z"
          fill="#ff8a1f"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M8 9Q10 5 14 7" stroke="#fff" fill="none" strokeWidth="2" strokeLinecap="round" />
      </symbol>
      <symbol id="carS" viewBox="0 0 120 56">
        <path
          d="M8 40Q8 28 22 26L34 12Q38 8 44 8H78Q84 8 88 12L100 26Q114 28 114 40V44H8Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path d="M38 14H58V26H28ZM64 14H78L92 26H64Z" fill="#8cc8ff" />
        <rect x="8" y="36" width="106" height="5" fill="#0b4fa8" />
        <circle cx="32" cy="44" r="9" fill="#14213d" />
        <circle cx="92" cy="44" r="9" fill="#14213d" />
        <rect
          x="52"
          y="1"
          width="16"
          height="11"
          rx="2"
          fill="#fff"
          stroke="#1a9a52"
          strokeWidth="2"
        />
      </symbol>
      <symbol id="placaL" viewBox="0 0 40 40">
        <rect
          x="3"
          y="3"
          width="34"
          height="34"
          rx="7"
          fill="#fff"
          stroke="#1a9a52"
          strokeWidth="4"
        />
        <path
          d="M15 10V29H27"
          fill="none"
          stroke="#1a9a52"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="cono" viewBox="0 0 40 44">
        <path
          d="M15 4H25L33 34H7Z"
          fill="#ff7a1a"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M11.5 17H28.5L30.5 25H9.5Z" fill="#fff" />
        <rect
          x="2"
          y="33"
          width="36"
          height="8"
          rx="3"
          fill="#ff7a1a"
          stroke={INK}
          strokeWidth="2.4"
        />
      </symbol>
      <symbol id="estrella" viewBox="0 0 40 40">
        <path
          d="M20 3L25 15L38 16L28 24L31 37L20 30L9 37L12 24L2 16L15 15Z"
          fill="#ffcc00"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="volante" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="15" fill="none" stroke={INK} strokeWidth="4.5" />
        <circle cx="20" cy="20" r="15" fill="none" stroke="#ffcc00" strokeWidth="1.5" />
        <path d="M6 20H15M25 20H34M20 25V34" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="20" cy="20" r="5" fill="#ff8a1f" stroke={INK} strokeWidth="2" />
      </symbol>
    </svg>
  );
}

// Illustrated cover: sky, clouds, hills, signs and road. The car sits on top as HTML so the
// character slots can live in its windows.
function Scene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 600 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="g-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9d8ff" />
          <stop offset=".6" stopColor="#dff0ff" />
          <stop offset="1" stopColor="#ffe9b8" />
        </linearGradient>
      </defs>
      <rect width="600" height="520" fill="url(#g-cielo)" />
      <g className="L1">
        <g className="cl">
          <path
            d="M60 120a26 26 0 0 1 48-12 32 32 0 0 1 58 12 22 22 0 0 1-4 44H68a22 22 0 0 1-8-44Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="4"
          />
        </g>
        <g className="cl b">
          <path
            d="M300 60a20 20 0 0 1 38-8 25 25 0 0 1 44 9 17 17 0 0 1-3 34h-73a17 17 0 0 1-6-35Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="4"
          />
        </g>
      </g>
      <g className="L2">
        <path
          d="M-40 350Q60 240 180 318T400 290T660 310V540H-40Z"
          fill="#9fd8c0"
          stroke={INK}
          strokeWidth="4"
        />
        <g>
          <rect
            x="92"
            y="262"
            width="96"
            height="62"
            rx="6"
            fill="#fff"
            stroke={INK}
            strokeWidth="4"
          />
          <rect
            x="92"
            y="262"
            width="96"
            height="20"
            rx="6"
            fill="#0b4fa8"
            stroke={INK}
            strokeWidth="4"
          />
          <text
            x="140"
            y="277"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill="#fff"
            fontFamily="sans-serif"
          >
            AUTOESCUELA
          </text>
          <rect
            x="104"
            y="292"
            width="20"
            height="20"
            fill="#8cc8ff"
            stroke={INK}
            strokeWidth="3"
          />
          <rect
            x="156"
            y="292"
            width="20"
            height="32"
            fill="#ffcc00"
            stroke={INK}
            strokeWidth="3"
          />
        </g>
      </g>
      <g className="L3">
        <path
          d="M-40 398Q130 318 300 378T660 356V540H-40Z"
          fill="#5dbb6a"
          stroke={INK}
          strokeWidth="4"
        />
        {[40, 250, 540].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? 356 : 372})`}>
            <rect x="-5" y="0" width="10" height="34" fill="#a8703f" stroke={INK} strokeWidth="3" />
            <circle cx="0" cy="-12" r="27" fill="#2f9e5b" stroke={INK} strokeWidth="4" />
            <circle cx="-8" cy="-20" r="9" fill="#46b873" />
          </g>
        ))}
        <g transform="translate(440 330)">
          <rect x="-4" y="0" width="8" height="78" fill="#8a8f9c" stroke={INK} strokeWidth="3" />
          <circle cx="0" cy="-4" r="26" fill="#0b4fa8" stroke={INK} strokeWidth="4" />
          <circle cx="0" cy="-4" r="19" fill="none" stroke="#fff" strokeWidth="3" />
          <path
            d="M-9 4L0 -14L9 4M0 -14V8"
            fill="none"
            stroke="#fff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
      <g className="L4">
        <rect
          x="-60"
          y="432"
          width="720"
          height="110"
          fill="#3b4252"
          stroke={INK}
          strokeWidth="4"
        />
        <path
          className="lines"
          d="M-60 480H660"
          stroke="#ffcc00"
          strokeWidth="6"
          strokeDasharray="34 22"
        />
      </g>
    </svg>
  );
}

function SceneCar() {
  return (
    <div className="scene-car">
      <svg viewBox="0 0 300 150" aria-hidden="true">
        <ellipse cx="150" cy="138" rx="128" ry="9" fill="#0003" />
        <rect
          x="128"
          y="2"
          width="38"
          height="30"
          rx="6"
          fill="#fff"
          stroke="#1a9a52"
          strokeWidth="5"
        />
        <path
          d="M140 8V25H154"
          fill="none"
          stroke="#1a9a52"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 112Q14 74 50 70L82 34Q90 26 104 26H194Q208 26 216 34L248 70Q288 74 286 112V120H16Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M70 72L98 40Q102 36 108 36H142V72Z"
          fill="#8cc8ff"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M152 36H192Q198 36 202 40L230 72H152Z"
          fill="#8cc8ff"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="16" y="96" width="270" height="12" fill="#0b4fa8" stroke={INK} strokeWidth="4" />
        <rect
          x="262"
          y="78"
          width="22"
          height="14"
          rx="6"
          fill="#ffcc00"
          stroke={INK}
          strokeWidth="3"
        />
        <rect
          x="16"
          y="80"
          width="12"
          height="12"
          rx="4"
          fill="#e63946"
          stroke={INK}
          strokeWidth="3"
        />
        <path d="M160 84H176" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {[78, 224].map((x) => (
          <g key={x} className="rueda">
            <circle cx={x} cy="120" r="24" fill="#14213d" stroke={INK} strokeWidth="4" />
            <circle cx={x} cy="120" r="10" fill="#cfd6e4" stroke={INK} strokeWidth="3" />
            <path d={`M${x - 20} 120H${x + 20}M${x} 100V140`} stroke="#5b6478" strokeWidth="3" />
          </g>
        ))}
      </svg>
      <Mi name="dudu" className="win w1" />
      <Mi name="bubu" className="win w2" />
      <Use id="hrt" className="puff" />
      <Use id="hrt" className="puff b" />
    </div>
  );
}

const IDS = Object.keys(C.paradas);
function Head({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  const i = Math.max(0, IDS.indexOf(id));
  const km = Math.round((C.ui.kmTotal * i) / (IDS.length - 1));
  return (
    <header className="sh rv">
      <span className="km">Km {km}</span>
      <div className="sh-fila">
        <h2>{title}</h2>
        {children}
      </div>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}

// No state here: the runtime mutates this DOM directly, so it must never re-render.
function Index() {
  useEffect(() => startBubu(), []);
  const words = C.titulo.split(" ");

  return (
    <>
      <Symbols />
      <div id="loader" data-l="0">
        <div className="semaforo" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p id="loader-t" role="status">
          {C.ui.cargando[0]}
        </p>
        <button id="saltar">{C.ui.saltar}</button>
      </div>
      <canvas id="conf" aria-hidden="true" />
      <div id="cursor" aria-hidden="true">
        <Use id="volante" />
      </div>
      <div id="toast" role="status" aria-live="polite" />

      <header className="nav">
        <a className="brand" href="#inicio" id="marca">
          <Mi name="bubu" />
          <b>
            Bubu <i>&amp;</i> Dudu
          </b>
        </a>
        <nav id="menu" aria-label="Paradas">
          <a href="#camino">Camino</a>
          <a href="#ruta">Nosotros</a>
          <a href="#carnet">Carnet</a>
          <a href="#juegos">Juegos</a>
          <a href="#recuerdos">Recuerdos</a>
          <a href="#carta">Carta</a>
        </nav>
        <a className="btn sm" href="#carta">
          Celebrar
        </a>
        <button id="burger" aria-label="Abrir menú" aria-expanded="false">
          ☰
        </button>
      </header>

      <main>
        <svg id="rb" aria-hidden="true">
          <path id="rb-base" />
          <path id="rb-done" />
          <path id="rb-dash" />
          <g id="rb-car">
            <rect
              x="-13"
              y="-21"
              width="26"
              height="42"
              rx="8"
              fill="#fff"
              stroke={INK}
              strokeWidth="3"
            />
            <rect x="-9" y="-11" width="18" height="9" rx="2" fill="#1d2b4a" />
            <rect x="-9" y="10" width="18" height="5" rx="2" fill="#1d2b4a" />
            <rect
              x="-5"
              y="-1"
              width="10"
              height="10"
              rx="2"
              fill="#fff"
              stroke="#1a9a52"
              strokeWidth="2"
            />
            <rect x="-11" y="-21" width="6" height="4" fill="#ffcc00" />
            <rect x="5" y="-21" width="6" height="4" fill="#ffcc00" />
          </g>
        </svg>

        <section className="hero" id="inicio">
          <div className="hero-txt">
            <span className="pill">{C.etiqueta}</span>
            <h1 aria-label={C.titulo}>
              {words.map((w, i) => (
                <span key={i} aria-hidden="true">
                  <span className="w" style={vars({ "--i": i })}>
                    <span>{w}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p className="lead">{C.subtitulo}</p>
            <div className="cta">
              <a className="btn" href="#camino">
                {C.botonEntrar}
              </a>
              <a className="btn ghost" href="#recuerdos">
                {C.botonRecuerdos}
              </a>
            </div>
            <ul className="stats" id="stats">
              {C.stats.map((s) => (
                <li key={s.t}>
                  <b data-n={s.n} data-s={s.suf}>
                    0
                  </b>
                  <span>{s.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <Scene />
            <button className="egg-sol" data-egg="sol" aria-label="Sol">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <g className="rays" stroke="#ffcc00" strokeWidth="7" strokeLinecap="round">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                    <path key={a} d="M50 4V14" transform={`rotate(${a} 50 50)`} />
                  ))}
                </g>
                <circle cx="50" cy="50" r="27" fill="#ffcc00" stroke={INK} strokeWidth="4" />
                <path
                  d="M41 55Q50 63 59 55"
                  fill="none"
                  stroke={INK}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="41" cy="45" r="3" fill={INK} />
                <circle cx="59" cy="45" r="3" fill={INK} />
              </svg>
            </button>
            <SceneCar />
            <span className="chip-portada">
              Hueco para tu imagen:
              <br />
              personajes/portada.png
            </span>
          </div>
        </section>

        <div className="marq" aria-hidden="true">
          <div id="mq">{(C.marquee.join("  ✦  ") + "  ✦  ").repeat(4)}</div>
        </div>

        <section id="camino" className="blk">
          <Head id="camino" title={C.caminoTitulo} lead={C.caminoTexto}>
            <button className="egg" data-egg="cono" aria-label="Cono">
              <svg viewBox="0 0 40 44" aria-hidden="true">
                <use href="#cono" />
              </svg>
            </button>
          </Head>
          <ol className="steps" id="steps">
            {C.camino.map((s, i) => (
              <li key={s.t} className="rv" style={vars({ "--i": i })}>
                <b>{i < C.camino.length - 1 ? "✓" : "★"}</b>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="nosotros" className="blk">
          <Head id="nosotros" title={C.diaTitulo} />
          <div className="bento" id="dia">
            {C.dia.map((d, i) => (
              <article key={d.t} className={"bc rv c" + (i % 4)} data-rv={i % 2 ? "der" : "izq"}>
                <h3>{d.t}</h3>
                <p>{d.d}</p>
                <Mi name={i % 2 ? "dudu" : "bubu"} />
              </article>
            ))}
          </div>
        </section>

        <section id="ruta" className="blk">
          <Head id="ruta" title={C.rutaTitulo} lead={C.rutaTexto} />
          <ol className="ruta" id="ruta-l">
            {C.ruta.map((r, i) => (
              <li key={r.t} className="rv" data-rv={i % 2 ? "der" : "izq"}>
                <span className="hito">{r.km}</span>
                <div className={"hito-c c" + (i % 4)}>
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="carnet" className="blk">
          <Head id="carnet" title={C.carnetTitulo} />
          <div className="two">
            <div className="rv" data-rv="pop">
              <div className="permit" id="permit">
                <button className="stamp" data-egg="sello" aria-label={"Sello: " + C.sello}>
                  {C.sello}
                </button>
                <small>Carnet simbólico · no oficial</small>
                <h3>{C.nombre}</h3>
                <p>
                  Categoría <b>{C.categoria}</b>
                </p>
                <p className="note">{C.tarjetaMensaje}</p>
                <p className="sign">{C.firma}</p>
              </div>
            </div>
            <div className="rv">
              <p className="lead">{C.carnetTexto}</p>
            </div>
          </div>
        </section>

        <section id="juegos" className="blk">
          <Head id="juegos" title={C.juegosTitulo} lead={C.juegosTexto} />
          <div className="games">
            <article className="gcard rv" id="j1">
              <h3>{C.parking.titulo}</h3>
              <p className="hint">{C.parking.ayuda}</p>
              <canvas
                id="g1"
                width={360}
                height={480}
                tabIndex={0}
                aria-label="Minijuego: aparca el coche en la plaza"
              />
              <p className="msg" id="m1" aria-live="polite" />
              <div className="pad">
                <button data-k="left" aria-label="Girar a la izquierda">
                  ◀
                </button>
                <button data-k="up" aria-label="Avanzar">
                  ▲
                </button>
                <button data-k="down" aria-label="Retroceder">
                  ▼
                </button>
                <button data-k="right" aria-label="Girar a la derecha">
                  ▶
                </button>
              </div>
              <button className="btn sm" id="r1">
                {C.reiniciar}
              </button>
              <div className="unlock" id="u1" hidden>
                {C.parking.desbloqueo}
              </div>
            </article>
            <article className="gcard rv" id="j2">
              <h3>{C.road.titulo}</h3>
              <p className="hint">{C.road.ayuda}</p>
              <canvas
                id="g2"
                width={360}
                height={480}
                tabIndex={0}
                aria-label="Minijuego: recoge corazones en la carretera"
              />
              <p className="msg" id="m2" aria-live="polite">
                0 {C.road.recogidos}
              </p>
              <div className="pad">
                <button data-k="left" aria-label="Mover a la izquierda">
                  ◀
                </button>
                <button data-k="right" aria-label="Mover a la derecha">
                  ▶
                </button>
              </div>
              <button className="btn sm" id="r2">
                {C.reiniciar}
              </button>
              <div className="unlock" id="u2" hidden>
                {C.road.fin}
              </div>
            </article>
          </div>
        </section>

        <section id="orgullo" className="blk">
          <Head id="orgullo" title={C.motivos.titulo} lead={C.motivos.ayuda} />
          <div className="mazo-z rv">
            <div className="mazo" id="mazo" />
            <p className="sr" id="mazo-live" aria-live="polite" />
            <div className="mazo-ui">
              <button className="btn sm ghost" id="mazo-prev">
                {C.motivos.anterior}
              </button>
              <output id="mazo-n" />
              <button className="btn sm" id="mazo-next">
                {C.motivos.siguiente}
              </button>
            </div>
          </div>
        </section>

        <section id="recuerdos" className="blk">
          <Head id="recuerdos" title={C.galeriaTitulo} lead={C.galeriaTexto} />
          <div className="gallery" id="gal" />
        </section>

        <section id="fotomaton" className="blk">
          <Head id="fotomaton" title={C.fotomaton.titulo} lead={C.fotomaton.ayuda} />
          <div className="foto-mat rv">
            <div className="tablero" id="tablero">
              <div className="tablero-foto" id="tablero-foto">
                {C.fotomaton.hueco}
              </div>
              <p className="tablero-pie">{C.fotomaton.pie}</p>
            </div>
            <div>
              <div className="bandeja" id="bandeja" />
              <div className="foto-acc">
                <button className="btn sm ghost" id="tab-foto">
                  {C.fotomaton.cambiar}
                </button>
                <button className="btn sm ghost" id="tab-limpiar">
                  {C.fotomaton.limpiar}
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="final">
          <button className="egg-luna" data-egg="luna" aria-label="Luna" />
          <section id="carta">
            <span className="km rv">Km {C.ui.kmTotal}</span>
            <h2 className="rv">{C.carta.titulo}</h2>
            <p className="lead rv">{C.carta.ayuda}</p>
            <div className="sobre rv" id="sobre">
              <svg
                className="sobre-back"
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="296"
                  height="196"
                  rx="10"
                  fill="#e9c98f"
                  stroke={INK}
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="papel" id="papel">
                <div id="letter-in">
                  <div id="letter">
                    {C.final.map((t, i) => (
                      <p key={t} style={vars({ "--i": i })}>
                        {t}
                      </p>
                    ))}
                  </div>
                  <div className="carta-mi">
                    <Mi name="bubu" />
                    <Mi name="dudu" />
                  </div>
                  <button className="btn sm ghost" id="cerrar-carta">
                    {C.carta.cerrar}
                  </button>
                </div>
              </div>
              <svg
                className="sobre-front"
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 6L150 104L298 6V190Q298 198 290 198H10Q2 198 2 190Z"
                  fill="#fff3d6"
                  stroke={INK}
                  strokeWidth="4"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M2 196L112 80M298 196L188 80"
                  fill="none"
                  stroke={INK}
                  strokeWidth="3"
                  opacity=".35"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <svg
                className="sobre-flap"
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4H296L158 112Q150 118 142 112Z"
                  fill="#ffe2a6"
                  stroke={INK}
                  strokeWidth="4"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <button
                className="sello"
                id="sello"
                aria-label={C.carta.abrir}
                aria-expanded="false"
                aria-controls="papel"
              >
                <Use id="hrt" />
              </button>
            </div>
          </section>
          <footer>
            <b>Bubu &amp; Dudu</b>
            <span>{C.ui.pie}</span>
            <a href="#inicio">{C.ui.arriba}</a>
            <p className="secretos">
              {C.secretos.etiqueta}: <b id="sec-n">0/{Object.keys(C.secretos.lista).length}</b> ·{" "}
              {C.secretos.pista}
            </p>
          </footer>
        </div>
      </main>

      <div id="hud">
        <div id="music">
          <button id="mbtn" aria-label="Reproducir música">
            ♪
          </button>
          <input
            type="range"
            id="vol"
            min={0}
            max={100}
            defaultValue={C.volumenInicial}
            aria-label="Volumen de la música"
          />
          <output id="vo" htmlFor="vol">
            {C.volumenInicial}
          </output>
        </div>
        <button id="calma" aria-pressed="false" aria-label={C.ui.calma} title={C.ui.calma}>
          ✨
        </button>
        <div id="viaje" aria-hidden="true">
          <span id="v-stop" />
          <div className="v-road" id="v-road">
            <span className="v-car" id="v-car">
              <svg viewBox="0 0 120 56">
                <use href="#carS" />
              </svg>
            </span>
          </div>
          <b id="v-km">0 km</b>
        </div>
      </div>

      <div id="lb" hidden role="dialog" aria-modal="true" aria-label="Foto ampliada">
        <button id="lbp" aria-label="Foto anterior">
          ‹
        </button>
        <figure>
          <img id="lbi" alt="" />
          <figcaption id="lbc" />
        </figure>
        <button id="lbn" aria-label="Foto siguiente">
          ›
        </button>
        <button id="lbx" aria-label="Cerrar">
          ✕
        </button>
      </div>
    </>
  );
}
