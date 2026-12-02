# ADPOSTER

**Cartelería digital sencilla pero potente, que arranca sola.** Pensada para autónomos y negocios muy pequeños que no tienen medios para un sistema de cartelería de pago. ADPOSTER convierte cualquier pantalla, en vertical o en horizontal, en un cartel digital: carteles que nunca se repiten, anuncios intercalados, vídeo, cinta de texto, códigos QR, horarios y un gestor desde el que se ven y se mandan todas las pantallas al momento, también desde el móvil. Es un apartado de [AVHUB](https://avhub.mediaservi.com/), *tools for AV people*, de [mediaservi.com](https://mediaservi.com).

Es software gratuito hecho por afición: sin cuentas, sin servidor propio, sin publicidad y sin cuotas.

**Versión actual: v1.59**


## Icono

Icono de pestaña y de app: el isotipo original de la app, con su color. El icono en estilo de placa de noviembre de 2026 se retiró el 29-11-2026 por decisión de Josep.

## Cómo funciona

1. Cada **lista** tiene su dirección: `adposter.mediaservi.com/cine`, `adposter.mediaservi.com/klub` o `adposter.mediaservi.com/p/?l=nombre`.
2. Esa dirección se pone como **página de inicio del kiosco**: en un stick con Android TV, la app **ADPOSTER LINK** lo hace sola con el código de alta; en un display profesional, en su reproductor.
3. Al dar corriente al display, **arranca solo** en unos segundos y no hay que tocar nada más.

Si el display está girado, se añade el giro a la dirección: `…/cine/?rot=90` (derecha), `?rot=180` (boca abajo) o `?rot=270` (izquierda). También valen las direcciones cortas de siempre: `…/cine/v`, `…/cine/i` y `…/cine/V`. Y cualquier lista nueva tiene la suya: `adposter.mediaservi.com/mi-bar`.

El gestor (la página principal) prepara esa dirección con todo lo que es de cada aparato: giro, canal del directo y origen privado.

## El gestor: cuatro ventanas

| Ventana | Para qué |
|---|---|
| **DISPLAYS** (izquierda, arriba) | El estado de cada pantalla **en directo**: encendida, apagada, fuera de horario o sin señal; qué lista tiene, en qué formato, y su grupo y sede. Aquí se elige el destino de las órdenes: todas, un grupo, una sede o una sola. |
| **LISTAS** (izquierda, abajo) | Las listas de reproducción: crear (vacía), duplicar, borrar y elegir la que se edita. Cada lista es de **carteles** (carpetas que rotan) o una **composición** de escenas. Desde aquí se abren la **biblioteca** y el **calendario**. |
| **LIENZO** (centro) | En una lista de carteles, la vista previa en vivo, con **zoom**, desplazamiento y **guías que se arrastran**, y debajo **la tira con todos los carteles** en el orden en que salen (desde v1.15). En una composición, el **editor**: cada pieza se selecciona, se mueve, se escala y se gira con el ratón o el dedo, con imán, deshacer y la tira de escenas debajo. |
| **Pestañas** (derecha) | **CONTENIDO** · **DISEÑO** · **TIEMPOS** · **DIRECTO** · **PUBLICAR**. En una composición, las dos primeras son **PIEZAS** (añadir, propiedades y capas) y **ESCENA** (fondo, duración, temporada y transición). Con botón de restablecer. |

En tablet y móvil se ve una ventana cada vez, con la barra de abajo **LISTAS · LIENZO · AJUSTES · MANDO** (v1.23). Arriba, el conmutador **SIMPLE · PRO** y la tecla roja **EMERGENCIA**.

## Funciones

**FOTO, el editor de imagen** (nuevo en v1.16; herramientas de retoque desde v1.17)

- **Dónde:** `adposter.mediaservi.com/foto/`, o desde el gestor: al ver un cartel en grande, «✎ Editar en FOTO» lo abre en otra pestaña. También se abre una imagen soltándola, pegándola o eligiéndola.
- **Capas** con visibilidad, opacidad y 16 modos de fusión; capa nueva, imagen como capa, duplicar, borrar, subir, bajar, combinar abajo y acoplar todo.
- **Historial** con deshacer y rehacer (Ctrl+Z / Ctrl+Y) y la lista de pasos para volver a cualquiera.
- **Recortar** con proporciones (libre, original, 9:16, 16:9, 2:3, 3:2, 1:1, 4:5) y **enderezar**; girar 90°, voltear y cambiar el tamaño.
- **Ajustes:** brillo y contraste (con exposición y gamma), niveles, curvas, tono y saturación (con vividez), equilibrio de color y blanco y negro con virado. **Filtros:** desenfocar, enfocar, ruido y viñeta. Todos con vista previa en vivo.
- **Botones mágicos de un toque**, cada uno con su intensidad: mejora automática, vividez, balance de blancos, quitar neblina, quitar ruido y enfocar.
- **Exportar** en WebP, JPG o PNG (con transparencia) a la medida de cada pantalla (FHD vertical u horizontal, póster 2:3, cuadrada, 4K) llenando o entera. **Guardar copia en ADPOSTER** la deja en «Mis imágenes»; el original no se toca nunca y la copia se llama `…-editada`.
- **Selecciones** (nuevo en v1.17): rectángulo o elipse (M), lazo (L), varita mágica con tolerancia, contigua o por color (W), con borde suave. Modo nuevo, añadir (Mayús), restar (Alt) o cruzar; invertir, todo y nada (Ctrl+A / Ctrl+D / Ctrl+Mayús+I), rellenar, vaciar (Supr) y pasar a capa nueva (Ctrl+J). **La selección limita** los ajustes, los filtros, los botones mágicos y los pinceles.
- **Máscaras de capa** (nuevo en v1.17): añadir (desde la selección, si la hay), pintar en la máscara con el pincel o el borrador, aplicar y quitar.
- **Pinceles** (nuevo en v1.17): pincel (B) y borrador (E) con tamaño, dureza y opacidad; **tampón de clonar** (S) y **pincel corrector** (J), que toma la textura del origen y el color del destino. El origen se marca con Alt + clic. `[` y `]` cambian el tamaño.
- **Texto** (nuevo en v1.17, T): capas de texto que se siguen editando, con los 19 tipos de letra de la marca, tamaño, grosor, interlineado, alineación, color, contorno y sombra; se mueven arrastrando.
- **Formas** (U: rectángulo, rectángulo redondeado, elipse, línea y flecha, con relleno y borde) y **degradados** (G: lineal o radial, de un color a otro o a transparente).
- **Transformar capa** (nuevo en v1.17, Q o Ctrl+T): mover, escalar desde las esquinas (Mayús: libre) y girar con el tirador de arriba; Intro aplica y Esc cancela.
- Con una herramienta elegida, sus opciones salen arriba del panel y la pestaña elegida (capas, historial…) debajo.
- Todo ocurre en el navegador: la imagen no sale del equipo.
- **Grupos de capas** (nuevo en v1.18): «Agrupar con la de abajo» junta capas en una carpeta con su ojo, su opacidad y su fusión; se abre y se cierra, y «Desagrupar» la deshace.
- **Con IA, en el navegador** (nuevo en v1.18), en la pestaña MAGIA:
  - **Quitar el fondo:** lo oculta con una máscara de capa (se retoca con el pincel o el borrador pintando en la máscara); el control «Borde» lo hace más suave o más duro.
  - **Borrar un objeto** (O): se pinta encima y «Borrar lo pintado» lo rellena con lo que tiene alrededor.
  - **Ampliar ×2 o ×4** sin perder detalle (con una limpieza suave del ruido), todas las capas a la vez y hasta 8192 px de lado.
  - **Reparar foto antigua:** quita arañazos y motas (respeta lo que no tiene forma de arañazo), el grano y aviva el color desvaído, cada cosa con su control. Si un arañazo cruza un texto, ese trozo de texto también puede irse: baja «Arañazos».
  - **Colorear** fotos en blanco y negro, con su intensidad.
  - Cada modelo se descarga solo la primera vez que se usa y queda guardado en el navegador; va con WebGPU si el navegador lo tiene y, si no, con el procesador (ampliar una foto grande puede tardar unos minutos).
- **PSD** (nuevo en v1.18): se abren con sus capas, máscaras, opacidades, fusiones y grupos (soltándolos, eligiéndolos o como capas encima de lo abierto), y se guardan igual desde EXPORTAR (formato «PSD (con capas)», a tamaño original).

**La lista de carteles a la vista** (nuevo en v1.15)

- **Toda la lista debajo del lienzo**: cada cartel con su número, su duración y su estado, en el orden en que sale, y al final los anuncios con su ritmo.
- **Tocar un cartel abre su ficha:** duración (− +), **fechas** (desde / hasta), dejarlo fuera, moverlo, verlo en grande y, si es suelto, quitarlo.
- **Arrastrar un cartel** lo cambia de sitio (la lista pasa a orden fijo).
- **Fechas por cartel:** el display solo lo enseña entre esas fechas (estreno y fin de cartelera); a medianoche entran y salen solos. En la tira, los caducados salen apagados (✕), los que están por llegar con ⏳ y los que tienen fecha con 📅.
- **Carteles sueltos:** con «+» se añaden carteles de cualquier carpeta o de «Mis imágenes» sin meter la carpeta entera. También se puede añadir la carpeta entera desde ahí.
- **Resumen:** cuántos carteles salen, cuánto dura una vuelta, el orden (al azar o fijo) y los avisos (caducados, por llegar, fuera y carpetas vacías).


**Composición** (nuevo en v1.1)

- **Escenas compuestas pieza a pieza.** Una lista puede ser una serie de escenas, cada una un lienzo con piezas colocadas libremente: **texto** (19 tipos de letra, con ajuste automático a la caja para que nunca se corte), **imagen**, **vídeo**, **zona** (una carpeta que va pasando dentro de un recuadro), **forma**, **reloj** (digital o analógico), **fecha**, **el tiempo** (con previsión), **noticias** de un RSS (cinta, lista o de una en una), **código QR** y **página web**.
- **Editor en el lienzo:** mover, escalar y girar; imán a bordes, centros y otras piezas; capas con bloqueo y ocultar; duplicar, copiar y pegar; teclado (flechas, Supr, Ctrl+D, Ctrl+Z/Y); deshacer y rehacer; caja con fondo, esquinas, borde, sombra y opacidad; animación de entrada de cada pieza.
- **Selección múltiple, alinear y repartir** (nuevo en v1.3): varias piezas se eligen con Mayús o Ctrl + clic (en el lienzo o en la lista de capas), arrastrando un marco en un hueco del lienzo, con Ctrl+A o, en pantallas táctiles, con la tecla «Elegir varias». Las elegidas se mueven, duplican, copian, borran y ordenan juntas; se **alinean** entre sí por cualquiera de sus bordes o centros y se **reparten** con el mismo hueco (tres o más). Con una sola pieza elegida, los mismos botones la alinean en el lienzo.
- **Galería de plantillas:** 34 puntos de partida propios, cada uno en vertical y en horizontal, por categorías (hostelería, comercio, eventos, empresa, información, QR y redes, fotos y carteles). Se añaden como escena nueva o sustituyen la actual, y luego se retocan.
- **Fondos:** color, degradado, malla de color o imagen, con oscurecido y trama.
- **Escenas de temporada:** una escena puede salir solo entre dos fechas.
- **«Probar»** pone la composición en el reproductor de verdad, dentro del lienzo.
- **Biblioteca:** todas las carpetas con sus miniaturas. En una lista de carteles, **orden fijo arrastrando**, **duración propia de cada archivo** y dejar alguno fuera. **Mis imágenes:** las que se suben desde el gestor (o se sueltan sobre el lienzo) viajan dentro de `playlists.json`, sin tocar el repositorio: pensado para logos y fotos sueltas.
- **Calendario:** reglas «esta lista, estos días, a estas horas, en estos displays» (todos, un grupo, una sede o uno solo), vistas sobre el mes. Cada display vuelve a su lista de casa cuando ninguna regla coincide.

**Reproducción**

- **Vertical (9:16) u horizontal (16:9).** En horizontal, el cartel y el anuncio se ven a la vez, uno a cada lado, cada uno a su ritmo.
- **Imágenes y vídeo.** Las imágenes se preparan solas en WebP para FHD; los vídeos (`.mp4`, `.webm`) se reproducen enteros, sin sonido.
- **Nunca repite.** Baraja cada carpeta y no vuelve a enseñar un cartel hasta agotar el mazo, ni siquiera después de apagar y encender.
- **Anuncios intercalados**, uno cada tantos carteles (entre un mínimo y un máximo, al azar).
- **Transiciones:** fundido, zoom, desliza, cortina o corte, con duración ajustable. Acercamiento lento, destello al entrar y zoom hasta llenar, opcionales.
- **Plantillas de diseño:** cartelera, pantalla completa, marco centrado y apaisado, como punto de partida que luego se retoca arrastrando las guías.
- **Cinta de texto** al pie: un texto fijo, los titulares de un **RSS en vivo** o un mensaje enviado al momento.
- **Código QR en pantalla**, en la esquina que se elija, con su texto: lleva a cualquier enlace o a la página de participación del público.
- **Horario de encendido:** la lista se enciende y se apaga sola por horas y días de la semana, también en tramos que pasan de medianoche.
- **Redirección:** una lista puede enviar el display a cualquier otra URL.
- **Contenido nuevo sin tocar el display:** cada cinco minutos mira si hay archivos o ajustes nuevos y los aplica.
- **Aguanta cortes:** si se cae la red sigue con lo que tiene; si algo se atasca, se recupera solo. Mantiene la pantalla despierta.
- **Panel en el propio display:** con el OK del mando, un toque o un clic se abren los ajustes rápidos, que se guardan solo en ese display.

**Directo** (opcional: se activa con un toque y no necesita publicar nada)

- **Panel de displays en tiempo real:** de una pantalla a las que hagan falta, agrupadas por **grupo** y por **sede**.
- **Disparadores de un toque**, también desde el móvil: lanzar una lista en una pantalla, un grupo, una sede o todas. O arrastrando la lista sobre el display.
- **Avisos a toda pantalla** con texto, color y duración.
- **Mensaje al momento** en la cinta de texto.
- **Encender, apagar, recargar e identificar** cada pantalla a distancia; cambiarle el nombre, el grupo y la sede.
- **Participación del público:** quien escanea el QR de un display llega a una página donde elige entre las listas que el dueño haya marcado como elegibles. No puede hacer nada más.

**Contenido propio**

- **Arrastrar y soltar:** una carpeta sobre el lienzo la añade a la lista; una lista sobre un display la lanza.
- **Origen privado:** un display (y el gestor) puede leer sus listas e imágenes de otra web con la misma estructura, que solo conoce él (`?origen=https://…`).
- **Previa local** (desde v1.13): con la herramienta `previa.py` de la carpeta de originales, el gestor y las pantallas funcionan en tu ordenador leyendo de tu carpeta, sin publicar nada y sin internet; «Guardar en este ordenador» guarda las listas en esa carpeta. Las pantallas de la misma red pueden leer de ahí.
- **Imágenes preparadas solas:** lo que se sube a `entrada/` se convierte y se publica (ver [entrada/LEEME.md](entrada/LEEME.md)).
- Interfaz en español, inglés y catalán.

**Instalable y sin conexión** (nuevo en v1.2)

- **Botón «Instalar»** en la cabecera del gestor: instala ADPOSTER como una aplicación en el móvil, la tableta, el ordenador o la tele. Es el botón común a la familia AVHUB.
- **Los displays siguen mostrando sus carteles si se cae internet:** cada pantalla guarda una copia de la app, de sus listas y de **todas las imágenes de todas las listas** (también las de un origen privado). Al volver la conexión se pone al día sola.
- **Cada imagen se descarga una sola vez** (desde v1.13): el índice lleva la huella de cada archivo y el display enseña su copia guardada sin volver a pedirla; solo baja las nuevas o las cambiadas. Ahorra datos y peticiones a la web que aloja los carteles (en Netlify, créditos). El panel del display dice cuántas tiene guardadas.
- No se guardan los vídeos (pesan demasiado) ni lo que viene de fuera: el tiempo, las noticias, las webs incrustadas y el directo necesitan conexión.

### Cómo funciona el directo, y qué conviene saber

No hay servidor propio. El gestor, los displays y la página del público se hablan a través de repetidores MQTT públicos y gratuitos, dentro de un **canal** con un código al azar que se crea en el gestor y viaja en la URL del kiosco (`?canal=…`).

- **El canal es la llave:** quien lo tenga puede mandar a tus displays. No lo publiques. Se puede guardar dentro de `playlists.json` solo si esa web es privada.
- **El público no recibe el canal.** El QR lleva otro código, derivado del canal con una huella de un solo sentido, que solo sirve para pedir una lista marcada como elegible, y no más de una vez cada pocos segundos.
- Los repetidores son de terceros, abiertos y sin garantías: pueden fallar o cambiar. Si no hay conexión, los displays siguen reproduciendo su lista con normalidad. **No envíes datos personales** en avisos ni mensajes.
- El RSS se lee desde el propio display: funciona con canales que permiten la lectura desde otra web, o con un archivo (`noticias.xml`) puesto junto a tus listas.

## Estructura

| Ruta | Qué es |
|---|---|
| `link/` | Página de **ADPOSTER LINK** (instrucciones y descarga) y `link/apk`, la dirección corta de descarga |
| `link/android/` | Código de la app ADPOSTER LINK (Android TV) |
| `index.html`, `gestor.js`, `gestor.css` | El gestor |
| `editor.js` | El editor de composiciones en el lienzo, las pestañas PIEZAS y ESCENA y la galería de plantillas |
| `gestion.js` | La biblioteca de archivos y el calendario |
| `pantallas.js` | SIMPLE / PRO, asistente por negocio, añadir pantalla (URL, QR y código), A PANTALLAS, EMERGENCIA, mando de turnos y pedidos, formato a medida, avisos de desconexión e informe de emisión (v1.23) |
| `lista.js` | La tira de carteles bajo el lienzo, la ficha de cada cartel y «+» para añadir carteles sueltos (v1.15) |
| `foto/` | FOTO, el editor de imagen (v1.16; guía en `foto/LEEME.md`): `index.html`, `foto.js` (capas, historial, herramientas y paneles), `px.js` (ajustes, filtros y botones mágicos) y `foto.css` |
| `escena.js`, `escena.css` | El motor que pinta las escenas; lo usan igual el editor y el reproductor |
| `plantillas.js` | Las plantillas de composición |
| `cine/`, `klub/`, `p/` | Las direcciones de reproducción (la URL que se da al kiosco) |
| `elige/` | La página del público (se llega por el QR) |
| `player.js`, `player.css` | El reproductor |
| `directo.js` | El canal en tiempo real (cliente MQTT mínimo, propio) |
| `instalar.js` | El botón «Instalar», común a la familia AVHUB |
| `manifest.json`, `sw.js` | Lo que hace la app instalable y guarda la copia para usarla sin conexión |
| `qr.js` | Generador de códigos QR (de terceros, licencia MIT: ver [assets/LICENCIAS-TERCEROS.md](assets/LICENCIAS-TERCEROS.md)) |
| `playlists.json` | Los ajustes de cada lista (también `sueltos` y, por cartel, `archivos` con `seg`, `off`, `desde` y `hasta`), sus escenas, el calendario (`agenda`) y las imágenes propias (`medios`) |
| `assets/<carpeta>/` | Las imágenes y vídeos. Las carpetas `ads-…` o con «anuncios» en el nombre son anuncios; `fondos`, los fondos |
| `assets/manifest.json` | El índice de archivos (se genera solo) |
| `entrada/` | Donde se suben las imágenes originales para que se preparen solas |
| `tools/preparar.py` | Convierte a WebP para FHD, copia los vídeos y regenera el índice (con la huella de cada archivo) |

Para publicar los ajustes de las listas: **Guardar playlists.json** y subir ese archivo a la raíz. Los displays lo recogen solos. Las órdenes del directo no necesitan publicar nada.

En tu propio dominio: copia el repositorio, publícalo (GitHub Pages, Netlify o cualquier alojamiento estático) y pon tus carpetas en `assets/`.

## Requisitos de la pantalla

La pantalla tiene que arrancar sola en la dirección de su lista cada vez que vuelve la corriente, sin menús. Vale cualquiera de estas dos:

- **Display profesional con reproductor integrado** (SoC) que se configura para arrancar desde una dirección web como página de inicio.
- **Tele o monitor con un accesorio en el HDMI** (stick de TV o miniPC) y una **app de kiosco** que abra la dirección al encenderse. La tele debe encenderse sola al volver la luz (modo hotel o encendido automático) y el accesorio, tomar corriente con ella.

El navegador normal de una tele doméstica (Google TV, Android TV, webOS, Tizen…) no sirve como reproductor: no arranca solo tras un corte de luz. El gestor se usa desde un ordenador, una tableta o un móvil con el navegador al día.

## ADPOSTER LINK · la app para la tele

Para un stick o TV box con **Android TV o Google TV** (Xiaomi Mi TV Stick, Chromecast con Google TV…), ADPOSTER tiene su propia app: **ADPOSTER LINK**. Abre el reproductor a pantalla completa, sin menús, y **arranca sola cada vez que vuelve la luz**. Reproduce con todas las reglas del gestor (tiempos, anuncios cada X carteles, horarios, calendario, avisos y emergencia), porque lo que abre es el mismo reproductor.

- **Instrucciones y descarga:** [adposter.mediaservi.com/link](https://adposter.mediaservi.com/link/). En la tele, con la app Downloader: `adposter.mediaservi.com/link/apk` (página con el botón de descarga; el APK está en `link/adposter-link.apk`).
- **Primera vez:** pide el permiso «Mostrar sobre otras apps» (lo que la deja arrancar sola en Android 10 o posterior) y enseña el código de 6 caracteres para darla de alta desde el gestor.
- **Recuerda su lista:** al volver la luz sigue donde estaba, con su giro, idioma y canal. Sin conexión reintenta cada 15 s; si se cae el motor del navegador, se rehace sola.
- **Menú de la app:** tecla MENÚ, mantener ATRÁS o ATRÁS tres veces: recargar, volver a dar de alta, arrancar sola al encender, permiso, **modo kiosco total** (la app como pantalla de inicio del aparato) y ajustes. ATRÁS solo nunca la cierra.
- **Código:** `link/android/` (Java, sin dependencias, Android 5 o posterior). GitHub la compila sola al subir cambios a `beta` (`.github/workflows/link-apk.yml`) y deja el APK en la publicación `link` del repositorio. La firma de serie es pública (`adposter-link-publica.jks`): si se guardan los secretos `LINK_KEYSTORE` (en base64) y `LINK_KS_PASS`, firma con esa otra clave.

## Cambios de la versión actual (v1.59)
- **Luces y colores, explicados:** apartado nuevo en la guía «?» con una leyenda visual de cada luz: la de la barra de estado (verde publicado, ámbar sin enviar, azul llegando o mensaje, rojo si alguna pantalla no confirma), la de cada pantalla (en línea, en negro o fuera de horario, emergencia, sin conexión) y los símbolos del calendario y de la tira de escenas (cerrado, escenas con hora, ⏰). En es/en/ca.
- **La luz de la barra de estado se explica sola:** al pasar por encima dice qué significa su color y, al tocarla (o con Intro desde el teclado), abre esa leyenda.
- Caché nueva `adposter-v54`.

## Historial de cambios
Las versiones anteriores, con todos sus cambios, están en [`CHANGELOG.md`](CHANGELOG.md).

## Próximos pasos

- Adaptar sola una composición al cambiar de vertical a horizontal.
- Conexión con nubes y discos del usuario.
- Repetidor propio para el directo.

## Licencia

[GPL-3.0](LICENSE)

---

*ADPOSTER v1.59 2026 es un proyecto hecho con ⚙ by [mediaservi.com](https://mediaservi.com)*

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
