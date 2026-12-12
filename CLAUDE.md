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
