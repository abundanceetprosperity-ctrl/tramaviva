# Tramaviva · contexto del proyecto

Este archivo reúne todo lo decidido sobre Tramaviva para que cualquier sesión de Claude (Claude Code o el chat) empiece con el mismo contexto. **Léelo antes de cambiar nada y añade al final de «Historial» lo que hagas.**

## Qué es

Web de Eugeni para crear vídeos de YouTube a partir de un guion: escenas, voz, música, subtítulos, clips de Pexels y Pixabay y paquete de publicación. Todo se genera en el navegador (canvas, voz Piper en WebAssembly, mp4-muxer). Es una web estática publicada con GitHub Pages desde la rama `main`. Cuentas y guion con IA van con Supabase (`config.js`, carpeta `supabase/`).

- Objetivo: que la gente entre en la web y **pague** por hacer sus vídeos. `config.js` tiene la versión de prueba (1 minuto) y `compraUrl` para el enlace de pago (Stripe, Lemon Squeezy, Gumroad…).
- Preferencia: recursos gratuitos siempre que se pueda.
- El repositorio es **público**: no subas claves secretas ni datos privados.

## Estructura

- `index.html`: portada. `app.html`: toda la aplicación (un único `<script>` dentro de un bloque `{ … }`). `legal.html`: aviso legal.
- `fonts/`: tipografías locales con licencia OFL (`fuentes.css`).
- `tts/`: motor de voz y voces. `lib/`: JSZip y mp4-muxer. `ejemplos/`: vídeos y fotogramas de muestra.
- `skills/vox-explainer/`: copia de referencia de la skill original de HeyGen (ver abajo). No la usa la web.

### Modo sencillo y versión completa

- **Modo sencillo** (por defecto): `body.simple` oculta todo lo que lleve la clase `adv`. El botón `#bModo` («Más opciones») lo quita y se recuerda en `localStorage` (`tv-modo`). Solo cambia lo que se ve, nunca los ajustes. **Toda opción nueva va con `adv`, salvo que sea imprescindible para un principiante.**
- `LOOKS_TOP`: los 8 looks que se ven en modo sencillo. `lookSel()` rellena el selector `#auLook` de «Hazlo todo».
- **Versión completa por cuenta**: `app_metadata.plan = 'completa'` en Supabase quita el límite y la marca de agua (`trialMin()`, `ponerPlan()`, `mirarPlan()`). La pone y la quita sola la función `supabase/functions/pago` con los avisos de Stripe (tabla `suscripciones`, función SQL `pago_evento`). La compra se une a la cuenta con `client_reference_id`. Guía para el dueño: `COMO-VENDER.md` (fuera del repositorio).
- **Suscripción mensual de 19 €, IVA incluido** (decidido el 21/12/2026). El precio está en `config.js` y en `legal.html`. Devolución íntegra del primer pago en 14 días, se use o no. Cupo de quien paga: `LIMITE_MES` 60 y `LIMITE_COMPLETO` 15 al día. Cada guion tiene un coste: no subir el cupo sin rehacer las cuentas de `COMO-VENDER.md`. Si cambia, cambiarlo también en `app.html`, `index.html` y `legal.html`.
- `config.js`: `compraUrl`, `precio` (al mes, con IVA) y `gestionarUrl` (portal de clientes de Stripe).

### Dónde están los looks en `app.html`

- `LOOKS`: lista de looks de la galería (cada uno pone valores en `P.ajustes`).
- `drawSceneBase()`: decide cómo se dibuja cada escena (`album` → `drawAlbum`, `collage` → `drawCollage`, dibujo animado → `drawDibujo`, foto o tarjeta).
- Dibujo animado (`P.ajustes.dibujo`, selector `#dibujo`): `pizarra`, `tiza`, `acuarela`, `pixel` y `archivo` (→ `drawArchivo`). Se puede quitar por escena con `e.fx.dibujo = 'no'`. No se aplica si está activo `album` o `collage`.
- `drawAt()`: compone el fotograma (transición, subtítulos, capítulo, datos, marca).
- `PERF_KEYS`: ajustes que se guardan en los perfiles. `AC_LOOK` y `acReglas()`: elección automática de look.

## Formato «Collage explicativo» (estilo de los explainers tipo Vox)

Origen: un reel de Instagram (anuncio de @leogrundstrom) que enseñaba la skill **vox-explainer** para Claude Code sobre **HyperFrames**, el motor de vídeo de código abierto de HeyGen.

- Skill: https://github.com/heygen-com/hyperframes-community-skills (carpeta `skills/vox-explainer`), licencia Apache 2.0. Instalación en Claude Code: `npx skills add heygen-com/hyperframes` y `npx skills add https://github.com/heygen-com/hyperframes-community-skills --skill vox-explainer`.
- HyperFrames: https://github.com/heygen-com/hyperframes, licencia Apache 2.0. Necesita Node 22+ y Chrome; renderiza en un ordenador o servidor, no en el navegador.
- No necesita Higgsfield. Voz local con Kokoro (`npx hyperframes tts`). Imágenes de dominio público (Wikimedia Commons).
- La skill está pensada para vídeos de 60–90 s. Para 5–20 min habría que adaptarla (capítulos, más escenas, guion largo).
- Uso comercial permitido por la licencia Apache 2.0: conservar los avisos de licencia y **no usar el nombre ni el logo de Vox** dentro de Tramaviva.

### Cómo se ha incorporado

No se usa HyperFrames dentro de la web (necesitaría un servidor). Se ha recreado el estilo en el motor de canvas propio de Tramaviva, como un look más:

- Ajuste `P.ajustes.collage` (excluyente con `album`), casilla `#collage` en «Voz y estilo» y entrada en la galería de looks.
- `drawCollage()`: fondo de papel, foto recortada en papel rasgado con cinta, círculo amarillo, titular en Archivo Black con subrayado amarillo que se pinta, sello con el año si el guion lo menciona.
- Cuatro composiciones que rotan sin repetirse seguidas: `evidencia`, `circulo`, `periodico`, `comparar` (escena anterior en gris + flecha).
- Recortes a 12 fps y cámara suave; transición por defecto `zoom`.
- Paleta de la skill: tinta #1a1a1a, amarillo #FFE619, azules #66CFFF / #58BCEC (texto pequeño #3E87A8), grises #F2F2F2 / #8d9399, papel #fbfaf8.
- En modo collage no se dibuja el recuadro de «datos animados» para años (lo sustituye el sello) ni la tarjeta de capítulo.

## Formato «Collage de archivo» (dibujo animado `archivo`)

Origen: el PDF del usuario «ANIMACIONES ESTILO VOX compartido youtube.docx.pdf» (un sistema de prompts por fases para vídeos de collage de prensa de archivo con IA de imagen y de vídeo). Es otro estilo distinto del «Collage explicativo»: blanco y negro, sepia y un solo rojo.

- `drawArchivo()` + `colPrep()`: papel de periódico envejecido con columnas y diagrama técnico, la escena en semitono (puntos de imprenta, leve fuera de registro) recortada a tijera, papel sepia rasgado detrás, dos cintas, etiqueta a máquina (`colTextos`: título corto o palabras clave), sello rojo con el año del guion o «ARCHIVO», e hilo rojo entre alfileres.
- Montaje en stop-motion a 12 fps durante el 70 % de la escena (`colDur`) y luego «cartel vivo» con micromovimiento. Sonido de papel sintetizado: `papelSfx()`.
- Las fotos no se invierten; solo las tarjetas oscuras.
- También: tono de guion «Documental de archivo» (`TONO_ARCHIVO`: apertura con fecha, lugar y acción; frases sobrias; solo datos verificables; sin rayas largas; cierre concreto) y estilo de imagen IA `NANO_ESTILOS.archivo` (bloque de estilo del PDF).
- Look de la galería con id `archivo`. Sin el nombre de Vox en la interfaz.

## Ideas pendientes

- Búsqueda de imágenes históricas en Wikimedia Commons (gratis, su API admite CORS con `origin=*`) dentro de la ventana de búsqueda, con el crédito de cada imagen.
- Guion con IA con la estructura de la skill: familiar → pista (persona y fecha) → historia → objeto → mecanismo → segundo impulso → tesis → cierre que repite el inicio.
- Versión larga (5–20 min) por capítulos.
- Probar una exportación completa a MP4 con el look collage y con el collage de archivo.
- Si algún día se usa HyperFrames de verdad para clientes de pago: hace falta servidor (p. ej. VPS) y la IA que escribe escenas cuesta por uso; el precio por vídeo debe cubrirlo.

## Historial

- 2026-12-12 · (chat) Análisis del reel, búsqueda de la skill y cambio `7abccbd`: look «Collage explicativo», fuente Archivo Black (`fonts/OFL-ArchivoBlack.txt`), créditos en el README. Probado con fotogramas en horizontal y vertical; sin exportar aún un MP4 completo.
- 2026-12-12 · (chat) Añadidos este `CLAUDE.md` y la copia de referencia de la skill en `skills/vox-explainer/`.
- 2026-12-12 · (Code) Look «Collage de archivo» (dibujo animado `archivo`), tono de guion «Documental de archivo» y estilo de imagen IA «Collage de archivo», a partir del PDF de animaciones de collage. `git pull` del cambio `7abccbd` y fusión con él: los dos collages conviven. Mi modo se renombró de `collage` a `archivo` para no chocar con `drawCollage`, y los looks de dibujo ponen `collage: false`. Probado con fotogramas (horizontal, vertical, tarjeta) y con las 17 pruebas automáticas. Sin exportar aún un MP4 completo. Copia de antes del pull en `copias-tramaviva/tramaviva-github-antes-pull-1212` (fuera del repositorio) y en `git stash`.
- 2026-12-21 · (Code) Auditoría y simplificación: modo sencillo con «Más opciones», galería de looks al principio de «Voz y estilo», selector de look en «Hazlo todo», activación de la versión completa por cuenta, `precio` en `config.js`, portada en tres pasos. La función `guion` cambia y hay que volver a publicarla en Supabase. 17 de 17 pruebas automáticas; la activación se probó con un Supabase simulado, no con el real.
- 2026-12-21 · (Code) Suscripción mensual: función `pago`, tabla `suscripciones`, cupo mensual, compra y gestión en la app, portada y condiciones en `legal.html`. La función y el SQL se probaron con PostgreSQL en memoria y avisos firmados simulados; sin probar aún con Stripe ni Supabase reales.
- 2026-12-22 · (Code) Voz inglesa: «lessac» (licencia no comercial) sustituida por «ljspeech» (dominio público, `tts/voz-en-lj.*`); **no volver a usar voces entrenadas a partir de lessac**. Se empaqueta con `copias-tramaviva/empaqueta_voz.js` (fuera del repositorio). Buscador de Wikimedia: los resultados se ordenan por `index` (antes iban por número de página) y `enTitulo` solo traduce si coincide el nombre entero. Tres ejemplos nuevos en español, con créditos en la portada.
- 2026-12-22 · (Code) Cuatro voces con selector: `VOCES` y `vVoz()` en `app.html`, ajuste `P.ajustes.vozId`; ids en `tts/voz.js`: `es` (carlfm medium, sustituye a la x_low), `es-mx` (ald), `en` (ljspeech), `en-h` (bryce). Las españolas son de Piper 1.5: `juntaPares()` une los diptongos. **El usuario no quiere voces que obliguen a poner créditos** (por eso no está sharvard, la única mujer en español de España). Para añadir una: ficha con licencia sin condiciones, comprobar de qué voz parte, `empaqueta_voz.js`, `VOICES` y `PARTS`.
- 2026-12-22 · (Code) **El usuario prefiere su portada, con los vídeos que hizo él** (Londres, Alhambra, animales): no cambiarlos por otros. Se probó una portada centrada en los looks y la descartó; está en `copias-tramaviva/portada-looks-descartada` (fuera del repositorio). A sus tres vídeos se les ha cambiado solo el sonido: voz `en` (ljspeech, dominio público) colocada frase a frase sobre los subtítulos y la misma música «calma»; la imagen es idéntica. Herramientas en `copias-tramaviva/cambia-voz` y originales con la voz antigua en `copias-tramaviva/ejemplos-voz-lessac` (los dos fuera del repositorio; **no publicar los originales**). En la app, la etiqueta del collage de archivo usa ahora el nombre propio de la frase.
- 2026-12-22 · (Code) **Imágenes nuevas en los tres vídeos de la portada**, a petición del usuario (las de antes no tenían que ver con lo que se contaba). Mismo guion, voz `en`, música y estilo; ahora hay una escena por frase y cada una lleva una foto, cuadro o clip real de lo que se dice, de Wikimedia Commons y Flickr (solo dominio público, CC0 y CC BY; nunca SA, NC ni ND). Exportados con la propia app a 720p y recomprimidos para la web. La portada tiene los créditos en `<details class="cred">`: **si se cambia una imagen, hay que cambiar su crédito**. Los fotogramas `ejemplos/f-*.jpg` también son nuevos. Proyectos `.tramaviva.zip` y herramientas en `copias-tramaviva/imagenes-portada` (fuera del repositorio). Wikimedia limita mucho las descargas: ir de una en una y usar las miniaturas de 1920 px.
- 2026-12-22 · (Code) Sonido al exportar: la mezcla salía hasta 1 dB por encima del máximo y podía saturar. `nivelaAudio()` mide ahora la sonoridad (`sonoridad()`, norma BS.1770) y lleva el vídeo a unos -14 LUFS, la referencia de YouTube; `limitaAudio()` baja solo los picos (tope 0,79, pico real por debajo de -1 dBTP). El limitador actúa siempre, también con «Nivelar el volumen» apagado. La pista es mono: al medir con ffmpeg hay que usar `dual_mono=true`, si no salen 3 dB de menos. Probado con exportaciones reales (voz, efectos, solo música, sin nivelar) y 17 de 17 pruebas. Herramientas en `copias-tramaviva/prueba-sonido` (fuera del repositorio).
- 2026-12-22 · (Code) **Revisor de YouTube** en «Exportar» (`#ytRev`), visible en modo sencillo. `puntosYT()` devuelve los avisos con nivel 2 (rojo, para arreglar), 1 (naranja, para mirar) o 0 (bien) y `revisarYT()` los pinta; `irYT()` lleva a cada arreglo. Todo es local, sin IA ni claves, y se basa en la ayuda oficial de YouTube leída el 22/12/2026 (enlaces en el código): **si cambian las normas, hay que releerlas y cambiar la fecha**. Compara con los demás proyectos del navegador (guion, imágenes y música). `#dRepaso` enseña cada imagen con su frase; lo que confirma la persona se guarda en `P.revYT`. `e.banco` guarda qué se buscó y qué título tenía la imagen; `P.guionIA`, el guion tal como lo escribió la IA; `P.guionToca` avisa de que el guion cambió y las escenas no. Además: al retocar una frase, `rebuildScenes()` conserva su imagen y su crédito, y la descripción lleva los créditos antes de crear el vídeo. **Nunca prometer que YouTube pagará.** Pregunta nueva en la portada. 38 casos propios, una exportación real y 17 de 17 pruebas. Herramientas en `copias-tramaviva/prueba-revisor` (fuera del repositorio).
- 2026-12-22 · (Code) **Exportar en 1080p** (por defecto; `P.ajustes.calidad`, selector `#calSel` junto a «Crear vídeo»; también 720p). Todo se sigue dibujando con las medidas de `dims()` (1280×720 o 720×1280) y el lienzo se amplía 1,5 veces: `lienzo(cv, k)` escala también las sombras, y `HD` solo vale 1,5 mientras se dibuja un fotograma. **Al crear un look nuevo:** usar siempre `W`, `H` y `m`; para un lienzo intermedio con detalle, `hdCv()` y dibujarlo con `_w` y `_h`; si va en caché, poner `HD` en la clave. Datos por segundo recomendados por YouTube: 8 Mbps en 1080p y 5 en 720p (antes, 3). `renderMP4()` carga solo las imágenes de las escenas cercanas (`visExp`), guarda el MP4 por trozos (`archivoPorTrozos()`) con el índice al principio y manda el sonido junto a la imagen. Bancos: Wikimedia y Pexels dan fotos de 1920; los clips en 1080p, solo si duran 30 s o menos y hay 60 escenas o menos (`clipsHD`). Pixabay da las fotos a 1280. Si el navegador no puede con 1080p, sale en 720p y se avisa (`#vNota`); también se avisa si las imágenes son pequeñas. Probado: los 12 looks iguales en las dos calidades, horizontal y vertical, clips, y un vídeo de 30 minutos en 1080p (360 fotos, 1,7 GB, 5 min 47 s en un Mac M4). Sin probar en Safari ni Firefox reales. Herramientas en `copias-tramaviva/prueba-1080p` (fuera del repositorio).
- 2026-12-22 · (Code) **Mezcla de audio en vídeos largos:** antes se creaban de golpe todas las notas y efectos, y el tiempo crecía con el cuadrado de la duración (10 minutos, unos 30 s; 30 minutos, más de 9 minutos parado en «Mezclando el audio…»). Ahora `alSonar()` y `mezclaPorTramos()` crean cada sonido poco antes de que suene, en el mismo contexto: el resultado es idéntico y 30 minutos se mezclan en unos 10 s. **Todo sonido nuevo tiene que pasar por `alSonar()`**, o por `diferido()` si es un efecto.
- 2026-12-23 · (Code) **Portada: sección «Por qué Tramaviva»** (`#diferente`), con un ejemplo del revisor de YouTube (los textos son los de la app: si cambian allí, cambiarlos aquí) y una tabla frente a «otras webs», sin nombrarlas. Se compararon diez servicios el 23/12/2026; los datos y enlaces están en `copias-tramaviva/comparativa-2026-12-23.md`, fuera del repositorio. **Buscar fotos en Wikimedia y poner los créditos en la descripción no es exclusivo**: ya lo hacen otras tres webs. «Sin límite de vídeos» es una promesa de la portada: si algún día se pone un tope, hay que quitarla. También: doce looks (antes decía siete), cinco bancos, menú sin partirse y títulos que caben en móviles de 320 px.
