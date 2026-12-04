// ✏️ EDITA AQUÍ todo: textos, nombres, fotos, números. No hace falta tocar nada más.
// Las rutas de fotos, personajes y música apuntan a las carpetas de public/ (ver README.md).
export const CONFIG = {
  titulo: "¡Bubu, lo has logrado! 🧡",
  subtitulo:
    "Enhorabuena, sabía que eras capaz de conseguirlo :)",
  etiqueta: "Carnet conseguido · Categoría B",
  botonEntrar: "Arrancar el viaje",
  botonRecuerdos: "Ver recuerdos",
  stats: [
    { n: 1, suf: "", t: "Nuevo carnet!" },
    { n: 100, suf: "%", t: "Orgulloso está Dudu" },
    { n: 1000, suf: " km", t: "en la vida real!" },
  ],
  marquee: [
    "Bubu al volante",
    "Carnet conseguido",
    "Copiloto oficial: Dudu",
    "Categoría B",
    "Achuchones incluidos",
  ],

  // Textos pequeños de la interfaz
  ui: {
    cargando: ["Ajustando el asiento…", "Mirando los espejos…", "¡Verde! Arrancamos"],
    saltar: "Saltar",
    calma: "Reducir animaciones",
    kmTotal: 1000,
    pie: "Hecho con cariño por Dudu",
    arriba: "Volver a la salida ↑",
  },
  // Paradas del viaje: el nombre sale en el cuentakilómetros de abajo
  paradas: {
    inicio: "Salida",
    camino: "El camino",
    nosotros: "Día a día",
    ruta: "Nuestra ruta",
    carnet: "El carnet",
    juegos: "Zona de juegos",
    orgullo: "Orgullo",
    recuerdos: "Recuerdos",
    fotomaton: "Fotomatón",
    carta: "Llegada",
  },

  caminoTitulo: "El camino hasta aquí",
  caminoTexto: "Nadie nace sabiendo aparcar. Esto es lo que has recorrido tú solita.",
  camino: [
    { t: "Teórico", d: "Test tras test, lo conseguiste." },
    { t: "Prácticas", d: "Glorietas, fallos y mucha paciencia contigo misma (y con los demás)." },
    { t: "Examen", d: "El día grande no fallaste, eres increíble." },
    { t: "¡Carnet!", d: "Ya eres conductora oficial!" },
  ],

  diaTitulo: "Nuestro día a día",
  // Cámbialos por cosas vuestras de verdad
  dia: [
    {
      t: "Buenos días, conductora!",
      d: "Mensajes mañaneros, para intentar transmitirte mi suerte y que te acompaño en cada momento.",
    },
    { t: "Nuestras partidas", d: "Cualquier excusa es buena para jugar juntos y reírnos un rato, como relajarse después de las prácticas." },
    { t: "Lo del carnet", d: "Prácticas, nervios y un esfuerzo enorme. Todo eso cuenta y hace más vaslioso lo que has conseguido." },
    { t: "Achuchones", d: "Te debo muchos después de conseguir semejante hazaña." },
  ],

  // ✏️ La ruta de nosotros: añade, quita o cambia paradas. "km" es el cartel (pon lo que quieras: fechas, sitios…)
  rutaTitulo: "La ruta hasta llegar aquí",
  rutaTexto: "Un mini recorrido por este proceso.",
  ruta: [
    { km: "Km 0", t: "Donde empezó todo", d: "Bubu decidió apuntarse a la autoescuela a pesar de los nervios y el miedo! Que valiente!" },
    { km: "Km 1", t: "Los primeros test", d: "Muchos suspensos, pero eso no hizo que Bubu se rindiera, siguió y siguió" },
    { km: "Km 27", t: "Checkpoint", d: "Después de muchos nervios y con algo de inseguridad, Bubu aprobó el examen teórico... CON 0 FALLOS!" },
    { km: "Km 100", t: "Las prácticas", d: "Te apuntaste a las prácticas, y yo ya sabía cómo acababa esto, pero tuviste días muy duros y eso sé lo duro que es, a pesar de todo mereció la pena, eh :)." },
    { km: "Hoy", t: "Carnet en mano", d: "LLevame al Kagura para celebrarlo!" },
  ],

  nombre: "Isabel / Bubu",
  categoria: "B",
  sello: "APTA",
  tarjetaMensaje: "Conductora oficial.",
  firma: "Firmado: Dudu, copiloto oficial y encargado de los achuchones.",
  carnetTitulo: "El carnet más merecido",
  carnetTexto:
    "",

  juegosTitulo: "Zona de juegos",
  juegosTexto: "",
  parking: {
    titulo: "Aparca el coche",
    ayuda:
      "Toca el juego y usa las flechas del teclado, o los botones.",
    pista: "▲ para arrancar · ◀ ▶ para girar",
    ok: "APARCAMIENTO PERFECTO (más o menos 😉)",
    fallos: [
      "Bueno, esta maniobra cuenta como práctica 🧡",
      "El cono está bien, dice que no pasa nada.",
      "Eso ha sido un saludo, no un golpe.",
      "Tranquila, el coche es de dibujos.",
    ],
    desbloqueo: "¡Plaza conseguida! Ahora sí, que alguien le dé las llaves a Bubu 🧡🤗",
  },
  road: {
    titulo: "Kilómetros de suerte",
    ayuda:
      "Mueve el coche (flechas, botones o arrastrando el dedo). Recoge corazones; los obstáculos solo te frenan un poco.",
    pista: "Arrastra el dedo o usa ◀ ▶",
    objetivo: 10,
    km: 1000,
    recogidos: "recogidos",
    frenazo: ["Ups, un cono despistado.", "Frenada de manual.", "Ese coche iba pisando huevos."],
    meta: "¡Meta! 🏁",
    fin: "Has recorrido 1000 km de suerte, achuchones y temazos 🧡",
  },
  reiniciar: "Reiniciar",

  // ✏️ Motivos de orgullo: una carta por línea
  motivos: {
    titulo: "Motivos por los que estoy orgulloso de ti",
    ayuda: "Toca la carta o arrástrala para ver la siguiente.",
    etiqueta: "Motivo",
    siguiente: "Siguiente",
    anterior: "Anterior",
    lista: [
      "Porque te presentaste, también los días en que apetecía cero.",
      "Porque estudiaste los test a saco, a contrareloj casi.",
      "Porque las glorietas que te imponían ahora son solo rotondas.",
      "Porque sabes pedir ayuda y también insistir tú sola.",
      "Porque te ríes y te tomas los fallos con filosofía.",
      "Porque cuando algo te importa, vas a por ello hasta el final, y eso es lo más admirable que puede tener cualquiera.",
      "Porque con carnet o sin él ya eras la persona que más admiro.",
      "Y porque ahora me llevas tú a cualquier sitio (en nada me lo saco yo eh jejeje). 🧡",
    ],
  },

  galeriaTitulo: "Nuestros recuerdos",
  galeriaTexto: "Toca una foto para verla en grande.",
  // Estas fotos también son las que caen por la página, en bucle. Pon las tuyas en public/fotos/
  fotos: [
    { archivo: "/fotos/foto-1.jpg", pie: "Nosotros, el día que sea" },
    { archivo: "/fotos/foto-2.jpg", pie: "Mi conductora favorita" },
    { archivo: "/fotos/foto-3.jpg", pie: "Un día cualquiera" },
    { archivo: "/fotos/foto-4.jpg", pie: "Risas aseguradas" },
    { archivo: "/fotos/foto-5.jpg", pie: "Bubu" },
    { archivo: "/fotos/foto-6.jpg", pie: "Dudu (de lejos, pero sale)" },
  ],

  fotomaton: {
    titulo: "Fotomatón",
    ayuda:
      "Toca una pegatina para ponerla y arrástrala donde quieras.",
    cambiar: "Cambiar foto",
    limpiar: "Limpiar",
    pie: "Fotomatón Bubu y Dudu",
    hueco: "Aquí saldrán tus fotos",
  },

  carta: {
    titulo: "Y al final del viaje, una carta",
    ayuda: "Toca el sello para abrirla.",
    abrir: "Abrir la carta",
    cerrar: "Guardar la carta",
  },
  // ✏️ La carta: una línea por párrafo. La tercera es para tu dedicatoria.
  final: [
    "Para mi Bubu 🧡 ",
    "No sé muy bien cómo empezar esta carta, porque un simple felicidades por el carnet se me queda corto para lo que quiero decirte. ", 
    "Sé lo mucho que te has exigido con esto. Los nervios, las vueltas que le has dado a todo, lo importante que era para ti hacerlo bien. Y sé que cuando algo te importa de verdad te cuesta sentirte segura, porque siempre quieres que salga perfecto." ,
    "Por eso me hace tanta ilusión que lo hayas conseguido.",
    "Hoy no quiero que te quedes solo con que has aprobado un examen. Acuérdate también de todo lo que has pasado para llegar hasta aquí: de los nervios que has tenido que aguantar, de los días en que no podías dejar de pensarlo y de que, aun así, seguiste adelante.", 
    "Ojalá pudieras verte desde fuera en momentos así, Isabel. No para que dejes de querer hacer las cosas bien, porque eso también es parte de ti y me encanta, sino para que no seas tan dura contigo misma. No hace falta hacerlo todo perfecto, ni estar siempre segura de que va a salir bien, para estar haciéndolo bien.", 
    "Y hoy tienes algo muy bonito que recordar: lo has conseguido, Bubu. Tienes tu carnet. Disfrútalo mucho, sin ponerte ya a buscar lo siguiente que mejorar y sin quitarle importancia porque ya esté hecho.", 
    "Me hace feliz verte conseguir algo que te importaba tanto. Ojalá acabes disfrutando de conducir, te sientas cada vez más cómoda y vayas confiando más en ti.", 
    "Y cuando vuelvas a tener uno de esos días en los que dudas de ti, acuérdate de este. De que hubo algo que te daba miedo, que te importaba muchísimo, y lo sacaste adelante. No porque a partir de ahora todo vaya a ser fácil, sino porque merece la pena guardar pruebas de lo que sí eres capaz de hacer.", 
    "Estoy muy orgulloso de ti, Isabel. De verdad.", 
    "Ahora toca disfrutar de esto, de la libertad que te has ganado. Y quién sabe, igual algún día nos acordamos de este momento yendo a alguno de esos sitios que tenemos pendientes.", 
    "Te quiero mucho, Bubu. Y hoy me hace especialmente feliz verte feliz por algo que has conseguido tú.", 
    "Felicidades por tu carnet, mi niña 🧡",
    "Con cariño, ",
    "Dudu 🤗 (Riki)",
    "",
  ],

  // Sorpresas escondidas: el texto que sale al encontrarlas
  secretos: {
    etiqueta: "Secretos encontrados",
    pista: "Hay cosas escondidas por la página. Toca lo que te llame la atención.",
    todos: "Los has encontrado todos. Normal: no se te escapa una. 🧡",
    lista: {
      sol: "Hasta el sol ha salido a verte conducir.",
      cono: "Este cono se retira. Le has ganado.",
      sello: "Sellado otra vez, por si quedaban dudas.",
      marca: "Bubu & Dudu: equipo oficial desde siempre.",
      luna: "Buenas noches, conductora. Mañana más carretera.",
    },
  },

  musica: "/musica/cancion.mp3",
  volumenInicial: 30,
};
export const PERSONAJES = "/personajes/";
