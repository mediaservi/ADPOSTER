# ADPOSTER · Política de privacidad

*Última revisión: 11 de noviembre de 2026. Redactada a partir de una revisión del código y de los servicios que usa realmente la aplicación.*

## Responsable

El autor del proyecto: mediaservi.com, proyecto personal de un desarrollador particular (persona física) residente en España. Contacto para cualquier asunto de privacidad: mediaservibcn@gmail.com.

## Lo esencial

- **No hay registro de usuarios, ni publicidad, ni seguimiento.** Solo un **contador de visitas anónimo y sin cookies** (más abajo).
- La aplicación **no instala cookies propias**.
- Tus ajustes se guardan **en tu propio navegador** (almacenamiento local) y no se envían al autor.
- Aparte de ese recuento anónimo, el único dato que llega al autor es el que envías tú, voluntariamente, con el **botón rojo de aviso de fallos**.

## Avisos de fallo

Si usas el botón rojo, se envía: tu descripción, el correo que indiques (opcional), las capturas que adjuntes, la dirección de la página, el tamaño de la pantalla, el tipo de navegador y el mismo número de un solo uso del contador (contra abusos del botón).

- **Para qué:** entender y corregir el fallo y, si dejas un correo, responderte.
- **Base jurídica:** tu consentimiento al enviarlo (art. 6.1.a del RGPD).
- **Conservación:** el tiempo necesario para resolver el fallo y, como máximo, 24 meses.
- **Quién lo ve:** solo el autor. Se recibe a través de Google (servicios web y Gmail), que actúa como proveedor; puede implicar transferencias internacionales amparadas por las garantías que ofrece Google.
- No envíes datos personales de otras personas ni información sensible en un aviso.

## Contador de visitas anónimo (sin cookies)

Desde el 2 de diciembre de 2026, ADPOSTER lleva el mismo **contador de visitas mínimo y anónimo** que la portada de AVHUB. Al abrir la app en su dirección publicada (adposter.mediaservi.com) envía **solo** esto:

- el sitio y la página (por ejemplo, `adposter.mediaservi.com` y `/`);
- las etiquetas de campaña que lleve el enlace, si las lleva: `utm_source`, `utm_campaign` y `utm_content`;
- el **dominio** de la web de procedencia (por ejemplo, `linkedin.com`), nunca la dirección completa.
- un número al azar de un solo uso, que se crea al abrir la página, cambia en cada visita y no se guarda: solo sirve para frenar abusos del contador.

Y **no** envía ni guarda: cookies, identificadores que permitan reconocerte, huellas del navegador, direcciones IP, idioma, pantalla, lo que haces en la app ni ningún dato tuyo. No escribe nada en tu navegador y no permite reconocerte entre una visita y otra. La petición sale sin credenciales (`credentials: 'omit'`), así que tampoco viajan cookies de otros servicios. Las pantallas que reproducen carteles (las direcciones `/p/`, `/cine/`, `/klub/` y `/foto/`) no cuentan. El autor recibe la fecha y los datos de arriba en una hoja de cálculo privada (Google, como proveedor); Google, como cualquier servidor, ve la dirección IP de la conexión, pero el contador no tiene acceso a ella y no la guarda.

- **Para qué:** saber cuántas visitas tiene cada app y qué enlaces funcionan. Nada más.
- **Base jurídica:** interés legítimo en conocer, de forma agregada y anónima, el uso de la app (art. 6.1.f del RGPD). Al no usar cookies ni acceder a tu dispositivo, no requiere aviso de consentimiento.
- **Conservación:** solo se guardan recuentos por día, un máximo de 24 meses.
- **Si no quieres contar:** activa «Do Not Track» o «Global Privacy Control» en tu navegador y el contador no envía nada. Tampoco cuenta en las versiones de prueba (beta) ni cuando la app se abre dentro de otra página.

## Servicios externos que intervienen

Como cualquier web, al abrirla tu navegador se conecta a los servicios que la hacen funcionar. Cada uno recibe, como mínimo, tu dirección IP:

| Servicio | Para qué | Datos que puede tratar |
|---|---|---|
| GitHub Pages (GitHub, Inc.) | alojamiento de la web | dirección IP y datos técnicos de la conexión, que GitHub registra por seguridad |
| Servicios web y Gmail (Google) | leer textos y datos comunes de la familia, recibir los avisos de fallo y el contador de visitas anónimo | dirección IP; en un aviso de fallo, lo que tú escribas, el correo que indiques (opcional), las capturas que adjuntes, la dirección de la página, el tamaño de pantalla y el tipo de navegador |
| Repetidores MQTT públicos (EMQX, HiveMQ, Mosquitto), solo si activas el «directo» | unir al momento el gestor, los displays y la página del público | direcciones IP de los aparatos; el estado de cada display (nombre, grupo, lista y archivo en pantalla) y las órdenes que envíes, incluido el texto de los avisos y de la cinta. Son servicios de terceros, abiertos: no envíes datos personales ni nada confidencial por ahí |
| El servidor del canal RSS que tú escribas en la cinta de texto o en una pieza de noticias, si escribes uno | leer sus titulares | dirección IP del display |
| Open-Meteo (open-meteo.com), solo si una composición lleva la pieza «El tiempo» o buscas una ciudad en el editor | pedir el tiempo y la previsión del lugar que hayas puesto | dirección IP del display y las coordenadas o el nombre de ese lugar |
| Las webs e imágenes de fuera que tú pongas en una composición (pieza «Web», o una imagen o vídeo con dirección https) | mostrarlas en la pantalla | dirección IP del display y lo que recoja cada web |

Esos proveedores aplican sus propias políticas de privacidad y el autor no tiene acceso a sus registros.

## Tus derechos

Puedes pedir el acceso, la rectificación o la supresión de tus datos, limitar u oponerte a su tratamiento, pedir su portabilidad y retirar tu consentimiento escribiendo a mediaservibcn@gmail.com. Si crees que no se han atendido, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es) o ante la autoridad de tu país.

## Menores

La aplicación no está dirigida a recoger datos de menores y no los solicita.

## Cambios

Si cambian los tratamientos, se actualizará este documento y su fecha.
