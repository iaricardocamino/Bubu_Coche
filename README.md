# Bubu al volante 🧡

Un viaje por carretera para celebrar el carnet de Bubu. Regalo de Dudu.
Sin servidor, sin cuentas, sin servicios de pago, sin analítica y sin llamadas a terceros: todo va dentro de la página.

## Qué hay en la página
1. **Intro** con semáforo (se puede saltar) y portada ilustrada con capas, sol, nubes y coche.
2. **El camino hasta aquí** · **Nuestro día a día** · **La ruta de nosotros** (línea de paradas editable).
3. **El carnet** simbólico, que se inclina y brilla con el ratón.
4. **Zona de juegos**: aparcar y kilómetros de suerte (teclado, botones táctiles y arrastre).
5. **Motivos de orgullo**: mazo de cartas que se pasan tocando o arrastrando.
6. **Recuerdos**: galería de polaroids con visor a pantalla completa.
7. **Fotomatón**: pegatinas que se ponen y se arrastran sobre una foto.
8. **La carta**: un sobre que se abre al tocar el sello.

Por toda la página: lluvia de corazones, coches y fotos; carretera que se va pintando al bajar; cuentakilómetros abajo;
música opcional con volumen; botón ✨ para reducir animaciones; y cinco sorpresas escondidas.

## Estructura
```
src/bubu/config.ts     ✏️ TODOS los textos, nombres, números y rutas de fotos y música
src/bubu/bubu.css      colores (variables al principio), tipografías y todo el diseño
src/bubu/runtime.ts    intro, scroll, lluvia, galería, mazo, fotomatón, carta, sorpresas
src/bubu/games.ts      los dos minijuegos
src/bubu/audio.ts      música y efectos de sonido
src/routes/index.tsx   el esqueleto de la página (HTML)
public/fotos/          tus fotos:        foto-1.jpg … foto-6.jpg
public/personajes/     tus imágenes:     portada.png, bubu.png, dudu.png, sticker-1.png … sticker-6.png
public/musica/         tu canción:       cancion.mp3
```

## Cambiar textos, fotos y música
- **Textos y números**: abre `src/bubu/config.ts`. Cada bloque lleva un comentario. Lo que empieza por ✏️ está pensado para que lo sustituyas
  (las paradas de "La ruta de nosotros", los motivos de orgullo y la tercera línea de la carta, que es tu dedicatoria).
- **Fotos**: copia tus archivos en `public/fotos/` con los nombres `foto-1.jpg` … `foto-6.jpg`. Las 6 salen en la galería y el fotomatón; las 4 primeras caen por la página como polaroids.
- **Personajes**: copia en `public/personajes/` tus `portada.png`, `bubu.png`, `dudu.png` y `sticker-1.png` … `sticker-6.png` (PNG con fondo transparente). Los stickers caen sin marco.
- **Música**: copia tu canción como `public/musica/cancion.mp3`. Si no hay archivo suena una melodía suave generada. Nunca suena sola.
- Si falta cualquier archivo, sale un recuadro con el nombre que falta; nada se rompe.
- En Lovable también puedes adjuntar los archivos en el chat y pedir que se coloquen.

## Ejecutar en local
Necesitas [Bun](https://bun.sh) (o Node 20+ con npm).
```
bun install
bun run dev        # abre http://localhost:8080
```

## Publicar gratis
En Lovable: botón **Publish** (arriba a la derecha). Te da un enlace para compartir solo con ella.
⚠️ Antes de publicar, revisa que las fotos no contengan nada que no quieras hacer público.

## Controles de los juegos
- **Aparcar**: toca el juego y usa las flechas, o los botones ◀ ▲ ▼ ▶. Dentro de la plaza el coche se endereza solo. Chocar no penaliza.
- **Kilómetros de suerte**: flechas ◀ ▶, botones, o arrastra el dedo sobre la carretera. 10 corazones = meta. Los obstáculos solo frenan un poco.

## Accesibilidad
Navegación por teclado, etiquetas en todos los botones, foco visible, botón ✨ "Reducir animaciones"
(se activa solo si tu sistema lo pide) y sonido solo después de tocar algo, siempre según el volumen.

## Sorpresas escondidas
El sol de la portada, el cono junto a "El camino hasta aquí", el sello del carnet, la luna del final,
y tocar tres veces seguidas "Bubu & Dudu" arriba (o escribir `bubu` con el teclado). Los mensajes están en `config.ts`.
