# Tareas programadas

Cada tarea arranca una sesión nueva sin memoria. Por eso todas empiezan igual: traer el repositorio, leer `CLAUDE.md` y actuar como el Sensei. La oficina es https://claude.ai/artifact/Suoti4gdUKvBW1F9vyaW1s y se actualiza con la herramienta de datos del artefacto (colecciones `equipo`, `piezas`, `buzon` y el documento `bitacora/registro`).

| Tarea | Cuándo (hora de Madrid) | Qué hace |
| --- | --- | --- |
| Reunión de ideas | Lunes 8:45 | Lee el buzón, lanza primero a Tendencias (informe en `informes/tendencias-*.md`), después los 3 agentes de ideas a la vez con ese informe y elige las piezas de la semana según `marca.md` |
| Producción | Lunes a viernes 10:15 | Avanza cada pieza un estado, repartiendo el trabajo largo entre varios agentes |
| Cierre de semana | Viernes 17:45 | Resumen para Jorge, el Intendente archiva y escribe el informe de consumo |
| Informe de métricas | Día 1 de cada mes 9:10 | Marketing analiza `metricas.csv` y deja recomendaciones para la reunión de ideas |

Activas desde el 9 nov 2026, en la nube y con aprobación automática (no se paran a pedir permiso; solo programan en Metricool piezas ya aprobadas por Jorge). Primera producción: martes 10 nov 10:15.

La voz se genera en el PC de Jorge con `herramientas/generar-voz.ps1`; los audios van en `piezas/<id>/voz/escena-NN.wav` y el Editor los mezcla.

## Inicio común de todas las tareas

1. Clona el repositorio del estudio y entra en él.
2. Lee `CLAUDE.md`, `marca.md`, `.claude/agents/sensei.md` y `presupuesto.md`.
3. Lee el buzón de la oficina: mensajes con `estado: pendiente`. Atiende los que puedas en esta tarea y contesta en su campo `respuesta`, poniendo `estado: respondido`.
4. Mira en la oficina las piezas en `aprobacion` con `decision` puesta por Jorge: si `aprobada`, lanza a Marketing, prográmala en Metricool ese mismo día y pásala a `programada`; si `cambios`, devuélvela al estado que pida su comentario.
5. Lee también la colección `candidatas` y aplica la sección «Huecos libres» (abajo). En la reunión de los lunes, además, sube a `candidatas` las 6 mejores ideas que no se elijan, para que Jorge vaya descartando.

> **Pausa levantada el 4 dic 2026 (Jorge, en directo):** «súbelas ya esas 5, empieza a programar las siguientes, reactiva las subidas 3 días a la semana». Vuelve el ritmo de `marca.md` (lun, mié, sáb 19:30 + carrusel quincenal). La pausa del 27 nov ya no rige.

## Nunca parados (4 dic 2026, Jorge)

Jorge quiere que el estudio trabaje siempre y que se suba contenido. Por eso:
- Si una pregunta del Sensei a Jorge lleva **más de un día sin respuesta**, el Sensei decide con la opción que recomendó, lo apunta en el buzón como «decidido por el Sensei» y la pieza sigue. Solo espera a Jorge en lo irreversible: publicar (cada reel sigue necesitando su aprobación), gastar dinero y tocar el perfil.
- Si una pieza está parada, el resto del calendario no espera: se cubre su hueco con otra.
- Cuando haya hueco de tiempo en una producción, la pieza puede avanzar más de un estado el mismo día, siempre que se revise cada paso (hojas, dosier).
- En cada producción, todo lo que Jorge haya aprobado y tenga copy se programa ese mismo día en su hueco del calendario.

## Publicar con Metricool (desde el 11 nov 2026)

Cuando Jorge aprueba una pieza y Marketing tiene `final/copy.md`, el Sensei la programa en Metricool (herramientas `mcp__Metricool_Social_Media_Management__*`, marca `8028366`, zona Europe/Madrid):
- Reel de Instagram (`instagramData.type: REEL`, `isAiGenerated: true` por la voz sintética), `autoPublish: true`, a la fecha y hora de `calendario.md`.
- Vídeo y portada desde el repositorio público: `https://raw.githubusercontent.com/Jordiseor/karate-emaki/main/piezas/<id>/final/reel.mp4` y `portada.png` (haz push antes de programar).
- Texto: sección «Instagram Reels» + hashtags, sin crédito de la voz (Jorge no lo quiere en el texto: el crédito CC BY va en `CREDITOS.md`, enlazado desde el perfil). Primer comentario: «Comentario fijado».
- Apunta el id y el `plannerUrl` de Metricool en `piezas/<id>/final/publicacion.md` y pon la pieza en `programada`. Comprueba con `getScheduledPosts` que sigue pendiente.
- Tras la fecha, pásala a `publicada`.

### TikTok y YouTube Shorts (pedido por Jorge el 9 dic 2026)

Jorge quiere publicar también en TikTok y YouTube Shorts. El 9 dic solo estaba conectado Instagram en Metricool; conectar las cuentas lo hace Jorge (es tocar el perfil). Mientras tanto, y en cada producción:
- Mira `getBrandSettings` → `networksData`. En cuanto aparezcan TikTok o YouTube, avisa a Jorge en el buzón y aplica esto sin esperar a nadie más.
- Cada reel aprobado se programa en las tres redes en la misma publicación de Metricool (mismo vídeo, misma fecha y hora del calendario). Las piezas ya programadas y aún pendientes se actualizan con `updateScheduledPost` para añadir las dos redes (conservando todo lo demás).
- **TikTok:** `tiktokData` con `privacyOption: PUBLIC_TO_EVERYONE`, `isAigc: true` (voz sintética), `autoAddMusic: false`, comentarios, dúos y stitch activados; texto = sección «TikTok» de `final/copy.md` (si no existe, el de Instagram recortado por Marketing, con 3–5 hashtags).
- **YouTube:** `youtubeData` con `type: short`, `privacy: public`, `madeForKids: false`, `category: EDUCATION`, `isAiGeneratedContent: false` (animación no realista), `title` ≤ 100 caracteres de la sección «YouTube» de `final/copy.md` (Marketing la escribe: título con gancho + descripción corta con fuentes). Los carruseles no van a YouTube; a TikTok sí, como carrusel de fotos.
- Marketing añade a cada `copy.md` las secciones «TikTok» y «YouTube» desde ahora, también en las piezas ya aprobadas y pendientes de salir.
- Métricas: cuando haya datos de TikTok y YouTube en Metricool, una fila por pieza y red en `metricas.csv`.

## Métricas desde Metricool (desde el 17 nov 2026)

Propuesta del Sensei aprobada por Jorge el 17 nov: nada de skills de Instagram de terceros; las métricas salen de Metricool, que ya está conectado.
- En cada producción, el Sensei mira los reels publicados hace al menos 48 h y actualiza su fila en `metricas.csv` (una fila por pieza y red, se sobrescribe con el último dato; columna `medido` = fecha de la consulta). Deja de actualizarla a los 30 días.
- Herramienta: `getAnalyticsDataByMetrics` (marca 8028366) con los campos de reels de Instagram IGRE02 fecha, IGRE06 url, IGRE23 visualizaciones, IGRE11 alcance, IGRE24 tiempo medio (s), IGRE30 salto en 3 s (%), IGRE10 me gusta, IGRE07 comentarios, IGRE12 guardados, IGRE21 compartidos. `retencion_media` = tiempo medio / duración del reel. Seguidores ganados: IGEV43 (cuenta) del día de la publicación y los 2 siguientes, como aproximación.
- Metricool tarda en sincronizar: si un reel aún no sale, se reintenta en la siguiente producción.
- El informe del día 1 de cada mes lo escribe Marketing con `metricas.csv` (no tiene acceso a Metricool: el Sensei vuelca los datos antes de lanzarlo).

## Huecos libres (producción, desde el 11 nov 2026)

Si en las próximas 2 semanas de `calendario.md` hay un hueco sin pieza (o falta el interactivo de la quincena), la producción no se queda parada:
1. Lee la colección `candidatas` de la oficina. Las que Jorge marcó `voto: descartada` pasan a «Descartadas» en `ideas.md` y se borran de la oficina.
2. Para cada hueco, elige la candidata de más puntos que encaje con el pilar del hueco; antes las de `voto: gusta`. Si una candidata lleva al menos un día en la oficina sin voto, también vale. Crea `piezas/<id>/`, ponla en `investigacion` y lanza al Investigador ese mismo día. Bórrala de `candidatas`.
3. Si quedan menos de 4 candidatas sin descartar, puntúa más ideas del banco y súbelas (titulo, pilar, formato, puntos, hueco, gancho, porque, voto vacío). Si el banco se queda sin ideas buenas, lanza a los 3 agentes de ideas (sonnet, 8 búsquedas) sin esperar al lunes.
4. Elegir no es aprobar: Jorge sigue aprobando cada reel terminado.

## Cierre común

1. Pon a cada agente en la oficina como `trabajando` mientras trabaja y como `en espera` al terminar, con su última tarea.
2. Añade a `bitacora.md` y a `bitacora/registro` lo que ha pasado (en la oficina, solo las últimas 20 entradas).
3. Apunta cada encargo en `consumo.csv`.
4. Commit y push al repositorio. Nunca respondas comentarios ni toques el perfil.

## Tendencias y ChatGPT (desde el 25 nov 2026, pedido por Jorge)

- **Tendencias:** cada lunes, en la reunión de ideas, el Sensei lanza primero al agente `tendencias` (sonnet). Los 3 agentes de ideas leen su informe, y sus 6 ideas entran en el banco como propuestas que el Sensei puntúa igual que las demás. Primer informe: `informes/tendencias-2026-11-25.md`.
- **ChatGPT con Codex (en pruebas; Jorge elige Codex con su suscripción el 25 nov, no la API de pago):** el agente `chatgpt` llama a `herramientas/codex.sh`, que instala Codex CLI si falta, restaura la sesión de ChatGPT de Jorge y ejecuta `codex exec` en solo lectura. Claude dirige; ChatGPT solo hace encargos creativos cerrados y sus datos no salen sin el Investigador. Lo que hace Jorge, una vez:
  1. En su PC: `npm i -g @openai/codex`, `codex login` (Sign in with ChatGPT) y `herramientas/codex-sesion.ps1`, que copia la sesión en base64.
  2. En el entorno de la nube de las tareas: variable `CODEX_AUTH_B64` con lo copiado.
  3. En la red de la nube: permitir `registry.npmjs.org`, `chatgpt.com`, `auth.openai.com` y `api.openai.com` (el 25 nov estaban bloqueados).
  Si Codex dice que la sesión ha caducado, se repite el paso 1 (`codex-sesion.ps1`) y se actualiza la variable. Reserva: `herramientas/chatgpt.py` con API de pago.
