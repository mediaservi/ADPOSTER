/* ADPOSTER · service worker: instala la app y la deja lista para usarse sin conexión.
   · La app y sus datos (páginas, .js, .css, .json): primero la red, para tener siempre lo último; sin red —o si tarda—, la última copia guardada.
   · Imágenes, tipos de letra y demás archivos: la copia guardada al instante, y se renueva por detrás.
   · Lo que no es de este sitio (avisos, crédito, directo) y los vídeos y audios a trozos van siempre por la red.
   · v1.13 · Las imágenes de assets/ (también las de un origen privado, otra web) van a su propia caché, que no se borra al actualizar la app.
     Con huella (?v=…) no se vuelven a pedir nunca; sin huella, se renuevan por detrás como mucho una vez al día. El display pide guardarlas
     todas de una vez («pre») y, cuando lo tiene todo, se quitan las versiones viejas. Las listas y el índice de la otra web: primero la red y, sin red, la copia.
   Para forzar una copia nueva de la app en todos los dispositivos, sube el número de CACHE (las imágenes se conservan).
   Licencia GPL-3.0 · mediaservi.com */
const PREFIJO = 'adposter-', CACHE = PREFIJO + 'v69', CIMG = PREFIJO + 'imagenes';
const BASICO = ['./', 'index.html', 'p/', 'tv/', 'cine/', 'klub/', 'gestor.js', 'gestor.css', 'editor.js', 'gestion.js', 'lista.js', 'subir.js', 'pantallas.js', 'ayuda.js', 'guias.js', 'foto/', 'foto/foto.js', 'foto/foto.css', 'foto/px.js', 'foto/herr.js', 'foto/ia.js', 'cortina/', 'cortina/cortina.js', 'cortina/cortina.css', 'escena.js', 'escena.css', 'plantillas.js', 'salud.js', 'player.js', 'player.css', 'directo.js', 'qr.js', 'credito.js', 'fallo.js', 'instalar.js', 'playlists.json', 'assets/manifest.json', 'manifest.json', 'assets/logos/adposter-logo.svg', 'assets/logos/adposter-icono.svg', 'assets/logos/adposter-192.png', 'assets/fonts/inter-latin-400-normal.woff2', 'assets/fonts/inter-latin-700-normal.woff2', 'assets/fonts/inter-latin-800-normal.woff2', 'assets/fonts/share-tech-mono-latin-400-normal.woff2'];   // lo mínimo para arrancar sin conexión desde la primera visita
const FRESCO = /(\/|\.html?|\.json|\.js|\.css|\.webmanifest)$/i, TOPE = 6000;
const clave = u => { const x = new URL(u, self.registration.scope); x.search = ''; x.hash = ''; return x.href; };
const vale = r => r && r.status === 200 && r.type !== 'opaque';
/* v1.74 · lo de la app (.js, .json, .css) solo se guarda si de verdad es de ese tipo: un portal de wifi que contesta «200» con su página HTML no pisa la copia buena */
const tipoOk = (r, u) => !/\.(js|json|css|webmanifest)$/i.test(new URL(u, self.location.href).pathname) || !/html/i.test(r.headers.get('content-type') || '');   // solo se rechaza una página HTML disfrazada (portal de wifi); otros tipos de servidor distintos se aceptan
const valeU = (r, u) => vale(r) && tipoOk(r, u);
/* sin caché (18-11-2026): lo de la propia app se pide siempre al servidor revalidando, sin pasar por la copia del navegador (GitHub Pages sirve con 10 minutos de caducidad y no admite cabeceras propias) */
const pide = req => (new URL(req.url).origin === self.location.origin ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req));
const VID = /\.(mp4|webm|m4v|mov)$/i, CVID = PREFIJO + 'videos', VTOPE = 500 * 1048576;   /* v1.47 · vídeos de las listas, para seguir sin conexión (el display los lee de aquí) */
const IMG = /\/assets\/.+\.(webp|jpe?g|png|gif|avif)$/i, DATO = /\/(assets\/manifest|playlists)\.json$/i, DIA = 864e5;
const sirve = u => u.origin === self.location.origin || u.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(u.hostname);

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASICO.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => valeU(r, u) ? c.put(clave(u), r) : 0).catch(() => 0))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf(PREFIJO) === 0 && k !== CACHE && k !== CIMG && k !== CVID).map(k => caches.delete(k)))).then(() => self.clients.claim())));

async function fresco(req) { const c = await caches.open(CACHE), k = clave(req.url), ya = await c.match(k);
  const red = pide(req).then(r => { if (valeU(r, req.url)) c.put(k, r.clone()).catch(() => {}); return r; });
  if (!ya) return red;                                                    // nunca se ha guardado: no queda otra que esperar a la red
  red.catch(() => {});
  /* v1.73 · si el servidor contesta con error (404, 5xx…) y hay copia guardada, manda la copia; antes ganaba el error y la pantalla se quedaba sin app */
  return Promise.race([red.then(r => (valeU(r, req.url) ? r : Promise.reject(r))), new Promise((_, no) => setTimeout(no, TOPE))]).catch(() => ya); }   // sin red, red lenta o error del servidor: la copia guardada
async function guardado(req) { const c = await caches.open(CACHE), ya = await c.match(req.url);
  const red = pide(req).then(async r => { if (vale(r)) { const viejas = await c.keys(clave(req.url), { ignoreSearch: true }); await Promise.all(viejas.filter(q => q.url !== req.url && clave(q.url) === clave(req.url)).map(q => c.delete(q))); await c.put(req.url, r.clone()); } return r; });
  if (ya) { red.catch(() => {}); return ya; }
  return red.catch(async () => (await c.match(clave(req.url), { ignoreSearch: true })) || Response.error()); }

/* imágenes de assets/: se descargan con CORS si son de otra web (así se guarda la copia de verdad; una respuesta opaca no se puede comprobar y ocupa muchísimo) */
async function bajaImg(c, href) { const x = new URL(href), r = await fetch(new Request(href, x.origin === self.location.origin ? {} : { mode: 'cors', credentials: 'omit' }));
  if (!vale(r)) return r; const h = new Headers(r.headers); h.set('x-sw', String(Date.now())); const b = await r.blob();
  await c.put(href, new Response(b, { status: 200, statusText: 'OK', headers: h })); return new Response(b, { status: 200, statusText: 'OK', headers: h }); }
async function imagen(req) { const c = await caches.open(CIMG), u = new URL(req.url), ya = await c.match(req.url);
  if (ya) { if (!u.searchParams.has('v') && Date.now() - (+ya.headers.get('x-sw') || 0) > DIA) bajaImg(c, req.url).catch(() => {}); return ya; }   // con huella no caduca nunca
  try { const r = await bajaImg(c, req.url); if (r.ok) return r; } catch (x) {}
  const otra = await c.match(clave(req.url), { ignoreSearch: true }); if (otra) return otra;                                   // sin red: la versión anterior de esa imagen
  return fetch(req); }                                                                                                        // última opción: como la pide la página, sin guardarla

/* 24-11-2026 · una navegación que el servidor redirige (carpeta sin la barra final) recibe una redirección limpia: una respuesta ya redirigida no se puede entregar a una navegación (ERR_FAILED) */
const limpia = p => Promise.resolve(p).then(r => (r && r.redirected ? Response.redirect(r.url, 302) : r));
/* v1.74 · los vídeos guardados se sirven por trozos desde la caché (el navegador los pide con «Range»): ya no se cargan enteros en la memoria de la página; el trozo se corta del archivo guardado en disco */
async function deVideo(req) { const cv = await caches.open(CVID); let r = await cv.match(req.url);
  if (!r) { try { return await fetch(req); } catch (x) { r = await cv.match(req.url, { ignoreSearch: true }); if (!r) throw x; } }   // sin copia exacta: la red; sin red, cualquier versión guardada
  const b = await r.blob(), n = b.size, tipo = r.headers.get('content-type') || 'video/mp4', rg = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  const h = { 'content-type': tipo, 'accept-ranges': 'bytes' };
  if (!rg || (rg[1] === '' && rg[2] === '')) return new Response(b, { status: 200, headers: Object.assign({ 'content-length': String(n) }, h) });
  let i = rg[1] === '' ? Math.max(0, n - +rg[2]) : +rg[1], f = rg[1] === '' || rg[2] === '' ? n - 1 : Math.min(+rg[2], n - 1);
  if (i > f || i >= n) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + n } });
  return new Response(b.slice(i, f + 1), { status: 206, headers: Object.assign({ 'content-range': 'bytes ' + i + '-' + f + '/' + n, 'content-length': String(f - i + 1) }, h) }); }
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  if (VID.test(u.pathname) && sirve(u)) { e.respondWith(deVideo(r).catch(() => fetch(r))); return; }
  if (r.headers.has('range')) return;
  if (/\/assets\/ia\//.test(u.pathname)) return;   // los modelos de IA de FOTO los guarda FOTO en su propia caché (pesan mucho y no caducan con cada versión)
  if (IMG.test(u.pathname) && sirve(u)) { e.respondWith(imagen(r)); return; }
  if (u.origin !== self.location.origin) { if (DATO.test(u.pathname) && sirve(u)) e.respondWith(fresco(r)); return; }       // listas e índice de un origen privado
  e.respondWith(r.mode === 'navigate' ? limpia(fresco(r)) : FRESCO.test(u.pathname) ? fresco(r) : guardado(r)); });

/* la página pide guardar lo que ha cargado (y lo que vaya a necesitar) para tenerlo sin conexión */
self.addEventListener('message', e => { const d = e.data || {}, puerto = e.ports && e.ports[0], quien = e.source; if (d.t !== 'pre' || !Array.isArray(d.urls)) return;
  e.waitUntil((async () => { const c = await caches.open(CACHE), ci = await caches.open(CIMG), cv = await caches.open(CVID);
    const urls = [...new Set(d.urls.map(u => { try { const x = new URL(u, self.registration.scope); return sirve(x) ? x.href : ''; } catch (y) { return ''; } }).filter(Boolean))];
    let ok = 0, mal = 0, n = 0; const avisa = fin => { try { quien && quien.postMessage({ t: 'pre-prog', id: d.id || '', ok, mal, total: urls.length, fin: !!fin }); } catch (y) {} };
    const una = async u => { const x = new URL(u); try {
        if (IMG.test(x.pathname)) { if (await ci.match(u)) { ok++; return; } const r = await bajaImg(ci, u); if (r.ok) ok++; else mal++; return; }
        if (VID.test(x.pathname)) { if (await cv.match(u)) { ok++; return; } const r = await fetch(new Request(u, x.origin === self.location.origin ? {} : { mode: 'cors', credentials: 'omit' })); const n = +r.headers.get('content-length') || 0;
          if (!vale(r) || n > VTOPE || !r.body) { ok++; return; }   /* un vídeo que no se deja guardar (otra web sin permiso, o enorme) se sigue viendo por la red: no cuenta como pendiente */
          /* v1.73 · en flujo, sin cargar el vídeo entero en memoria (una tele con poca RAM se caía con 500 MB en un blob); si pasa del tope sin avisar de su tamaño, se corta y se descarta */
          let vistos = 0, pasado = false; const tope = new TransformStream({ transform(t, k) { vistos += t.byteLength; if (vistos > VTOPE) { pasado = true; k.error(new Error('tope')); } else k.enqueue(t); } });
          try { await cv.put(u, new Response(r.body.pipeThrough(tope), { status: 200, headers: { 'content-type': r.headers.get('content-type') || 'video/mp4', 'x-sw': String(Date.now()) } })); if (!vistos) { await cv.delete(u).catch(() => {}); mal++; } else ok++; }   // cuerpo vacío: no se da por guardado
          catch (z) { await cv.delete(u).catch(() => {}); if (pasado) ok++; else mal++; }   // pasa del tope: se ve por la red · cuota u otro fallo: queda pendiente
          return; }
        if (x.origin !== self.location.origin) { mal++; return; }
        const k = FRESCO.test(x.pathname) ? clave(u) : u; if (await c.match(k)) { ok++; return; } const r = await fetch(u, { cache: 'no-cache' }); if (valeU(r, u)) { await c.put(k, r); ok++; } else mal++;
      } catch (y) { mal++; } finally { if (++n % 20 === 0) avisa(false); } };
    avisa(false); for (let i = 0; i < urls.length; i += 4) await Promise.all(urls.slice(i, i + 4).map(una));
    if (d.limpia && !mal) { const quedan = new Set(urls); for (const q of await ci.keys()) if (!quedan.has(q.url)) await ci.delete(q); for (const q of await cv.keys()) if (!quedan.has(q.url)) await cv.delete(q); }   // con todo guardado, fuera versiones viejas y lo que ya no sale en ninguna lista
    avisa(true); if (puerto) puerto.postMessage({ t: 'fin', ok, total: (await c.keys()).length + (await ci.keys()).length }); })()); });
