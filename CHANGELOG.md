# ADPOSTER · historial de cambios

## v1.74
- Salud de cada pantalla: cada display cuenta cuánto lleva encendido, reinicios de las últimas 24 h, memoria, tirones, almacenamiento, red y último fallo. El gestor lo resume en una luz verde, ámbar o roja con el motivo escrito, lo enseña en el panel del display y en «Ver todas», y avisa una vez cuando pasa a roja.
- Recarga nocturna opcional a las 5:00 (desactivada por defecto; botón RESTABLECER). Se salta si hay una emergencia en pantalla.
- Copia segura: el service worker solo guarda un .js, .json o .css si de verdad es de ese tipo (un portal de wifi que contesta 200 con HTML no pisa la copia buena).
- Vídeos sin conexión servidos por trozos desde la caché: ya no se leen enteros a la memoria de la página al reproducir.

## v1.73
- Fiabilidad 24/7: si el servidor responde con error (404, 5xx) y hay copia guardada, la app usa la copia en vez de quedarse sin pantalla.
- Vídeos sin conexión: se guardan en flujo, sin cargar el archivo entero en memoria (tope 500 MB).
- CORTINA avisa cuando el almacenamiento del navegador está lleno en vez de perder los cambios en silencio.

## v1.72
- Página `/que-es.html` con el texto de la herramienta para buscadores, enlazada desde la ventana de información; entrada nueva en `sitemap.xml`.

## v1.71
- Fallos y contador con número de un solo uso para los topes contra abusos.
- Panel ADMIN: solo el marco exacto del panel.

## v1.70
- La pantalla pide confirmar un canal nuevo que llega por la dirección (`?canal=`).
- Directo sin repeticiones: hora, emisor y número dentro de cada mensaje cifrado.
- La escucha en claro de la transición, solo en el gestor y una vez por canal.
- Panel ADMIN: solo marcos de Apps Script.

## v1.69
- Textos del repositorio y comentarios más breves; retirados documentos de trabajo.

## v1.68
- Alta de pantallas más segura.

## v1.67
- ADPOSTER LINK se firma de forma privada y se descarga desde la publicación «link».
- Las pantallas solo aceptan orígenes de una lista permitida.

## v1.66
- Directo cifrado y firmado; actualización automática de las pantallas.

## v1.65
- El idioma pasa entre las apps con `?lang=`.

## v1.0 – v1.64
- Primeras versiones: listas, composiciones, gestor en directo, calendario, FOTO, CORTINA y ADPOSTER LINK.
