/* ADPOSTER · directo: canal en tiempo real entre el gestor, los displays y la página del público.
   No hay servidor propio: los mensajes pasan por un repetidor público (MQTT 3.1.1 mínimo sobre WebSocket: conectar, suscribir,
   publicar sin acuse y latido). Todo cuelga de una raíz propia de cada <canal> (el código de la instalación, playlists.json → "canal"):
     estado/<display> lo publica cada display (retenido): quién es, qué lista y qué imagen muestra, si está apagado…
     orden/todos | orden/d/<display> | orden/g/<grupo> | orden/s/<sede> lo publica el gestor: cambiar de lista, aviso, cinta, apagar…
   El público usa OTRO canal, derivado de este (ADDIRECTO.publico): menu/<display> (retenido, las listas elegibles) y pide/<display>.
   Uso: const d = ADDIRECTO.conecta(canal, { temas: ['estado/+'], alMensaje(tema, datos, retenido) {}, alCambiar(conectado) {} }); d.pub('orden/todos', {...});
   v1.66 · seguridad: el repetidor es público y cualquiera puede escuchar o publicar en él. La raíz ya no lleva el código del canal, sino su
     huella («adposter/v2/<SHA-256 del código, 32 cifras>/»), y cada mensaje va cifrado y firmado con AES-GCM (clave sacada del código, con el
     tema como dato asociado). Sin el código no se puede leer nada, ni mandar órdenes, ni emparejar pantallas: lo que no se descifra se descarta.
     Sin WebCrypto (página abierta por http:// en una red local) no hay directo.
   v1.66 · paso del protocolo antiguo al nuevo (hasta TRANSICION): ADDIRECTO.viejos(canal) escucha en la raíz antigua, en claro, los estados
     retenidos de las pantallas que aún llevan el código anterior y les manda SOLO «recarga» (al recargar cogen la versión nueva) y borra su
     estado antiguo del repetidor. No obedece nada de lo que llega en claro ni publica ninguna otra orden.
   v1.70 · sin repeticiones: dentro de lo cifrado va {$: 2, d: datos, t: hora, s: emisor, n: número}. Se descarta lo ya visto (emisor y número),
     lo que es más viejo que lo último de ese tema y, en las órdenes del gestor, lo que tiene más de 15 minutos respecto a lo último que se ha visto
     del gestor (sin depender del reloj del aparato). Se recuerda en el aparato, así que una orden grabada y repetida tampoco vale tras recargar.
     Lo cifrado sin ese sobre (v1.66–v1.69) solo se acepta en temas de estado, hasta TRANSICION; nunca en órdenes ni emergencias.
   v1.70 · la escucha en claro de la transición solo la hace el gestor, y solo hasta comprobar una vez que el canal no tiene pantallas antiguas.
   Licencia GPL-3.0 · mediaservi.com */
(function () {
  'use strict';
  if (window.ADDIRECTO) return;
  var URLS = window.ADDIRECTO_URLS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/'];
  var TRANSICION = Date.UTC(2027, 2, 1);   /* hasta el 1-3-2027 se avisa a las pantallas con la versión anterior a la v1.66 (ver README) */
  var canalOk = function (c) { return typeof c === 'string' && /^[a-z0-9]{6,40}$/i.test(c); };
  var te = new TextEncoder(), td = new TextDecoder();
  var hex = function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); };
  var nulo = function () { return { pub: function () { return false; }, borra: function () { return false; }, canal: '', up: false, cierra: function () {}, valido: false }; };
  /* cliente MQTT mínimo. listo: promesa con { raiz, cifra(tema, datos) → bytes, descifra(tema, bytes) → datos | null } */
  function cliente(listo, o) {
    var raiz = '', C = null, sal = Promise.resolve(), ent = Promise.resolve(), ws = null, buf = new Uint8Array(0), up = false, ping = 0, n = 0, muerto = false, rt = 0, cola = [];
    var str = function (s) { var b = te.encode(s); return [b.length >> 8, b.length & 255].concat(Array.prototype.slice.call(b)); };
    var pkt = function (h, body) { var L = [], x = body.length; do { var d = x % 128; x = Math.floor(x / 128); if (x) d |= 128; L.push(d); } while (x); return new Uint8Array([h].concat(L, body)); };
    var avisa = function (v) { try { o.alCambiar && o.alCambiar(v); } catch (e) {} };
    function abre() {
      if (muerto) return; var w; try { w = ws = new WebSocket(URLS[n % URLS.length], 'mqtt'); } catch (e) { n++; rt = setTimeout(abre, 2000); return; } w.binaryType = 'arraybuffer'; buf = new Uint8Array(0);
      var to = setTimeout(function () { try { w.close(); } catch (e) {} }, 8000);
      w.onopen = function () { w.send(pkt(0x10, str('MQTT').concat([4, 2, 0, 30], str('adp' + Math.random().toString(36).slice(2, 12))))); };
      w.onmessage = function (e) {
        var a = new Uint8Array(e.data), b = new Uint8Array(buf.length + a.length); b.set(buf); b.set(a, buf.length); buf = b;
        for (;;) {
          if (buf.length < 2) return; var i = 1, len = 0, m = 1, d; do { if (i >= buf.length) return; d = buf[i++]; len += (d & 127) * m; m *= 128; } while (d & 128); if (buf.length < i + len) return;
          var h0 = buf[0], t = h0 >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
          if (t === 2) { if (body[1] !== 0) { try { w.close(); } catch (x) {} return; } clearTimeout(to); up = true; var k = 1; (o.temas || []).forEach(function (s) { w.send(pkt(0x82, [0, k++].concat(str(raiz + s), [0]))); });
            clearInterval(ping); ping = setInterval(function () { try { w.send(new Uint8Array([0xC0, 0])); } catch (x) {} }, 20000); var q = cola; cola = []; q.forEach(function (p) { pub(p[0], p[1], p[2]); }); avisa(true); }
          else if (t === 3) { var tl = body[0] << 8 | body[1], tema = td.decode(body.subarray(2, 2 + tl)); if (tema.indexOf(raiz) === 0 && o.alMensaje) (function (tm, cu, ret) {   /* en orden de llegada, aunque descifrar sea asíncrono */
              ent = ent.then(function () { return C.descifra(tm, cu, ret); }).then(function (dat) { if (dat && !muerto) { try { o.alMensaje(tm, dat, ret); } catch (x) { console.warn(x); } } }, function () {}); })(tema.slice(raiz.length), body.subarray(2 + tl), !!(h0 & 1)); }
        }
      };
      w.onclose = function () { clearTimeout(to); if (ws !== w) return; clearInterval(ping); var era = up; up = false; if (era) avisa(false); else n++; if (!muerto) rt = setTimeout(abre, era ? 1500 : 2500); };
      w.onerror = function () {};
    }
    /* pub(tema, datos, retener): retener deja el último mensaje guardado en el repetidor para quien se conecte después (el estado de cada display) */
    function pub(tema, datos, retener) { if (!up) { if (cola.length < 20) cola.push([tema, datos, retener]); return false; } var w = ws;
      sal = sal.then(function () { return C.cifra(tema, datos); }).then(function (b) { try { if (w === ws && up) w.send(pkt(retener ? 0x31 : 0x30, str(raiz + tema).concat(b))); } catch (e) {} }, function () {}); return true; }
    /* borra(tema): quita el mensaje retenido de ese tema (un retenido vacío lo elimina del repetidor). Va en la misma cola que pub, para respetar el orden */
    function borra(tema) { if (!up) return false; var w = ws; sal = sal.then(function () { try { if (w === ws && up) w.send(pkt(0x31, str(raiz + tema))); } catch (e) {} }); return true; }
    listo.then(function (x) { raiz = x.raiz; C = x; abre(); }, function () { muerto = true; });
    return { pub: pub, borra: borra, valido: true, get up() { return up; }, cierra: function () { muerto = true; clearTimeout(rt); clearInterval(ping); try { ws && ws.close(); } catch (e) {} } };
  }
  /* protocolo v2: raíz con la huella del código y mensajes cifrados y firmados (12 bytes de vector inicial + texto cifrado con su etiqueta de 16) */
  /* v1.70 · memoria contra repeticiones (por canal): m = lo último visto del gestor, u = lo último de cada tema, k = emisor:número ya vistos */
  var VENTANA = 15 * 60000, HOLGURA = 60000, MANDO = /^(orden\/|emergencia$|turno$|pedidos$|datos$|m\/)/, ESTADO = /^(estado\/|menu\/|datos$|m\/|turno$|pedidos$)/;
  function memoria(raiz, efimera) {
    var cl = 'adposter:rx:' + raiz.slice(12, 28), R = { m: 0, u: {}, k: {} }, tg = 0;
    if (!efimera) try { var x = JSON.parse(localStorage.getItem(cl) || 'null'); if (x && typeof x === 'object') R = { m: +x.m || 0, u: x.u && typeof x.u === 'object' ? x.u : {}, k: x.k && typeof x.k === 'object' ? x.k : {} }; } catch (e) {}
    var poda = function (o, n) { var l = Object.keys(o); if (l.length <= n) return; l.sort(function (a, b) { return o[a] - o[b]; }).slice(0, l.length - n).forEach(function (q) { delete o[q]; }); };
    var guarda = function () { if (efimera || tg) return; tg = setTimeout(function () { tg = 0; poda(R.k, 400); poda(R.u, 300); try { localStorage.setItem(cl, JSON.stringify(R)); } catch (e) {} }, 1500); };
    return function (tema, x, ret) {
      if (!x || typeof x !== 'object') return null;
      if (efimera) return x.$ === 2 ? x.d : x;                                      /* alta: canal de paso, cada sesión con su propio secreto */
      if (x.$ !== 2) return ESTADO.test(tema) && Date.now() < TRANSICION ? x : null;  /* sin sobre (v1.66–v1.69): solo estado y hasta el fin de la transición */
      var t = +x.t, n = +x.n, s = x.s; if (!(t > 0) || !(n > 0) || typeof s !== 'string' || !/^[0-9a-f]{12}$/.test(s)) return null;
      var k = s + ':' + n, u = +R.u[tema] || 0, mando = MANDO.test(tema);
      if (ret) { if (t < u) return null; }                                            /* retenido: vale el último de su tema (también el mismo otra vez, al reconectar) */
      else if (R.k[k] || (!/^pide\//.test(tema) && t < u - HOLGURA) || (mando && t < R.m - VENTANA)) return null;
      R.k[k] = t; if (t > u) R.u[tema] = t; if (mando && t > R.m) R.m = t; guarda(); return x.d;
    };
  }
  function seguro(canal) {
    var raiz = '', efimera = /^alta/.test(canal) && canal.length <= 10, sid = hex(crypto.getRandomValues(new Uint8Array(6))), num = 0, filtra = null;
    return crypto.subtle.digest('SHA-256', te.encode('adposter:tema:' + canal)).then(function (h) { raiz = 'adposter/v2/' + hex(h).slice(0, 32) + '/'; filtra = memoria(raiz, efimera);
      return crypto.subtle.digest('SHA-256', te.encode('adposter:clave:' + canal)); }).then(function (k) { return crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt', 'decrypt']); }).then(function (K) {
      return { raiz: raiz,
        cifra: function (tema, datos) { var iv = crypto.getRandomValues(new Uint8Array(12)); return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: te.encode(tema) }, K, te.encode(JSON.stringify({ $: 2, d: datos, t: Date.now(), s: sid, n: ++num }))).then(function (c) { var r = new Uint8Array(12 + c.byteLength); r.set(iv); r.set(new Uint8Array(c), 12); return Array.prototype.slice.call(r); }); },
        descifra: function (tema, b, ret) { if (b.length < 29) return Promise.resolve(null); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(tema) }, K, b.subarray(12)).then(function (p) { var x = null; try { x = JSON.parse(td.decode(p)); } catch (e) { return null; } return filtra(tema, x, !!ret); }, function () { return null; }); } }; });
  }
  function conecta(canal, o) {
    o = o || {}; if (!canalOk(canal) || typeof WebSocket === 'undefined' || !window.crypto || !crypto.subtle) return nulo();
    var c = cliente(seguro(canal), o); c.canal = canal; return c;
  }
  /* transición (v1.66): avisa a las pantallas que siguen con el protocolo antiguo para que recarguen. Ver la cabecera */
  /* v1.70 · canales ya comprobados sin pantallas antiguas (o creados con la v1.66 o posterior): no se vuelve a escuchar en claro */
  var LIMPIOS = 'adposter:viejos-ok', huella = function (c) { var h = 2166136261; for (var i = 0; i < c.length; i++) { h ^= c.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };
  var limpios = function () { try { var l = JSON.parse(localStorage.getItem(LIMPIOS) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
  function sinViejos(canal) { if (!canalOk(canal)) return; var l = limpios(), h = huella(canal); if (l.indexOf(h) < 0) { l.push(h); try { localStorage.setItem(LIMPIOS, JSON.stringify(l.slice(-20))); } catch (e) {} } }
  function viejos(canal) {
    if (!canalOk(canal) || typeof WebSocket === 'undefined' || Date.now() > TRANSICION || limpios().indexOf(huella(canal)) >= 0) return { cierra: function () {} };
    var visto = {}, n = 0, cl = null, fin = 0, claro = { raiz: 'adposter/' + canal + '/',
      cifra: function (tema, datos) { return Promise.resolve(Array.prototype.slice.call(te.encode(JSON.stringify(datos)))); },
      descifra: function (tema, b) { if (!b.length) return Promise.resolve(null); try { var d = JSON.parse(td.decode(b)); return Promise.resolve(d && typeof d === 'object' ? d : null); } catch (x) { return Promise.resolve(null); } } };
    cl = cliente(Promise.resolve(claro), { temas: ['estado/+'], alCambiar: function (v) { if (v && !fin) fin = setTimeout(function () { if (!n) { sinViejos(canal); cl.cierra(); } }, 90000); }, alMensaje: function (tema, d) {
      var id = tema.slice(7); if (!/^[a-z0-9]{1,16}$/i.test(id) || Date.now() > TRANSICION) return;   /* de lo que llega en claro solo se usa el nombre del display */
      if (visto[id] && Date.now() - visto[id] < 120000) return; if (!visto[id] && ++n > 200) return; visto[id] = Date.now();
      cl.pub('orden/d/' + id, { t: 'recarga' }, false); cl.borra('estado/' + id); } });
    /* los estados antiguos están retenidos en el repetidor: si a los 90 s de conectar no ha aparecido ninguno, el canal queda limpio y se deja de escuchar */
    return { cierra: function () { clearTimeout(fin); cl.cierra(); } };
  }
  /* canal del público: se deriva del canal de la instalación con una huella de un solo sentido. Quien escanea el QR recibe solo este código:
     con él puede pedir una de las listas marcadas como «elegible por el público», y nada más (ni avisos, ni apagar, ni el resto de órdenes). */
  function publico(canal) { if (!canalOk(canal) || !window.crypto || !crypto.subtle) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('adposter:publico:' + canal)).then(function (b) { return 'p' + Array.prototype.map.call(new Uint8Array(b).subarray(0, 12), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }, function () { return ''; }); }
  window.ADDIRECTO = { conecta: conecta, viejos: viejos, sinViejos: sinViejos, canalOk: canalOk, publico: publico, canalNuevo: function () { var s = ''; try { s = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (x) { return (x % 36).toString(36); }).join(''); } catch (e) {} while (s.length < 16) s += Math.random().toString(36).slice(2); return s.slice(0, 16); }   /* v1.66 · el código es la clave del directo: azar del sistema */ };
})();
/* Orígenes permitidos: la propia web, los dominios de mediaservi (por https), los fijos y los que el dueño añade desde el gestor
   o llegan con el alta cifrada de una pantalla (adposter:origenes). Uso: ADORIGEN.permitido(url) → true/false · ADORIGEN.anade(url) · ADORIGEN.lista() */
(function () {
  'use strict';
  if (window.ADORIGEN) return;
  var FIJOS = ['https://msp-klub.netlify.app', 'https://msp-theater.netlify.app'];
  var CLAVE = 'adposter:origenes', LOCAL = /^(localhost|127\.0\.0\.1)$/;
  var de = function (u) { try { var x = new URL(String(u || '')); return /^https?:$/.test(x.protocol) && !x.username && !x.password ? x : null; } catch (e) { return null; } };
  var lista = function () { var l = []; try { l = JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) {} return Array.isArray(l) ? l.filter(function (o) { return typeof o === 'string'; }) : []; };
  function permitido(u) { var x = de(u); if (!x) return false;
    if (x.origin === location.origin) return true;
    if (LOCAL.test(x.hostname)) return LOCAL.test(location.hostname);                       // localhost solo desde una página abierta en localhost
    if (x.protocol !== 'https:' || x.port) return false;
    if (/^([a-z0-9-]+\.)*mediaservi\.com$/.test(x.hostname) || x.hostname === 'mediaservi.github.io') return true;
    return FIJOS.indexOf(x.origin) >= 0 || lista().indexOf(x.origin) >= 0; }
  function anade(u) { var x = de(u); if (!x || (x.protocol !== 'https:' && !LOCAL.test(x.hostname))) return false; if (permitido(u)) return true;
    var l = lista(); l.push(x.origin); try { localStorage.setItem(CLAVE, JSON.stringify(l.slice(-20))); } catch (e) { return false; } return true; }
  window.ADORIGEN = { permitido: permitido, anade: anade, lista: lista, fijos: FIJOS.slice() };
})();
/* Alta de pantallas: intercambio de claves autenticado con el código de la pantalla (SPAKE2 sobre P-256, RFC 9382), con WebCrypto y BigInt.
   Uso: ADALTA.ok · ADALTA.codigo() · ADALTA.canal(código) · ADALTA.pantalla(código, sesión) → { s, abre(msg) } · ADALTA.gestor(código, sesión, s) → { msg, ok(sello) } · Licencia GPL-3.0 */
(function () {
  'use strict';
  if (window.ADALTA) return;
  var ok = typeof BigInt === 'function' && !!(window.crypto && crypto.subtle && crypto.getRandomValues);
  if (!ok) { window.ADALTA = { ok: false }; return; }
  var I = BigInt, Z = I(0), U = I(1), DOS = I(2), TRES = I(3), OCHO = I(8), CUATRO = I(4);
  var P = I('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), N = I('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
    B = I('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
    G = [I('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), I('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
  var te = new TextEncoder(), td = new TextDecoder(), sha = function (s) { return crypto.subtle.digest('SHA-256', typeof s === 'string' ? te.encode(s) : s); };
  var md = function (a) { a %= P; return a < Z ? a + P : a; };
  var pot = function (b, e, m) { var r = U; b %= m; while (e > Z) { if (e & U) r = r * b % m; b = b * b % m; e >>= U; } return r; };
  var inv = function (a) { return pot(md(a), P - DOS, P); };
  var bi = function (buf) { var h = Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); return I('0x' + (h || '0')); };
  var h64 = function (x) { var s = x.toString(16); while (s.length < 64) s = '0' + s; return s; };
  var curva = function (x, y) { return md(y * y) === md(x * x * x - TRES * x + B); };
  /* puntos en coordenadas jacobianas [X, Y, Z]; null = el infinito */
  function dbl(p) { if (!p || p[1] === Z) return null; var X = p[0], Y = p[1], Zz = p[2], d = md(Zz * Zz), g = md(Y * Y), be = md(X * g), al = md(TRES * (X - d) * (X + d));
    var X3 = md(al * al - OCHO * be); return [X3, md(al * (CUATRO * be - X3) - OCHO * g * g), md((Y + Zz) * (Y + Zz) - g - d)]; }
  function add(p, q) { if (!p) return q; if (!q) return p; var z1 = md(p[2] * p[2]), z2 = md(q[2] * q[2]), u1 = md(p[0] * z2), u2 = md(q[0] * z1), s1 = md(p[1] * z2 * q[2]), s2 = md(q[1] * z1 * p[2]);
    if (u1 === u2) return s1 === s2 ? dbl(p) : null; var h = md(u2 - u1), r = md(s2 - s1), h2 = md(h * h), h3 = md(h2 * h), X3 = md(r * r - h3 - DOS * u1 * h2);
    return [X3, md(r * (u1 * h2 - X3) - s1 * h3), md(h * p[2] * q[2])]; }
  var jac = function (a) { return a ? [a[0], a[1], U] : null; };
  var afin = function (p) { if (!p || p[2] === Z) return null; var zi = inv(p[2]), z2 = md(zi * zi); return [md(p[0] * z2), md(p[1] * z2 * zi)]; };
  function mul(k, a) { k %= N; var r = null, q = jac(a); while (k > Z) { if (k & U) r = add(r, q); q = dbl(q); k >>= U; } return afin(r); }
  var suma = function (a, b) { return afin(add(jac(a), jac(b))); }, neg = function (a) { return a ? [a[0], md(-a[1])] : null; };
  var cod = function (a) { return '04' + h64(a[0]) + h64(a[1]); };
  function lee(s) { if (typeof s !== 'string' || !/^04[0-9a-f]{128}$/.test(s)) return null; var x = I('0x' + s.slice(2, 66)), y = I('0x' + s.slice(66)); return x < P && y < P && curva(x, y) ? [x, y] : null; }
  /* M y N: punto de la curva a partir de una huella pública (probar x = SHA-256(etiqueta:i) hasta que haya y; y par) */
  function punto(et) { var i = 0; return (function prueba() { return sha('adposter:alta3:' + et + ':' + i++).then(function (h) { var x = bi(h) % P, r = md(x * x * x - TRES * x + B), y = pot(r, (P + U) / CUATRO, P);
    if (md(y * y) !== r) return prueba(); return [x, (y & U) ? P - y : y]; }); })(); }
  var MN = null, mn = function () { return MN || (MN = Promise.all([punto('M'), punto('N')])); };
  var escalar = function () { var b = crypto.getRandomValues(new Uint8Array(48)), k = bi(b) % N; return k === Z ? U : k; };
  var wDe = function (c) { return sha('adposter:alta3:w:' + String(c).toLowerCase()).then(function (h) { var w = bi(h) % N; return w === Z ? U : w; }); };
  /* claves de la sesión a partir de todo lo intercambiado (sesión, S, T, K y w): ke cifra la configuración, ka sella la respuesta */
  function claves(ses, s, t, K, w) { if (!K) return Promise.reject(new Error('K')); var tt = 'ADPOSTER-ALTA3|' + ses + '|' + s + '|' + t + '|' + cod(K) + '|' + h64(w);
    return Promise.all([sha('ke|' + tt), sha('ka|' + tt)]).then(function (k) { return Promise.all([crypto.subtle.importKey('raw', k[0], 'AES-GCM', false, ['encrypt', 'decrypt']), crypto.subtle.importKey('raw', k[1], { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])]); }); }
  var b64 = function (u) { var s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  var deb64 = function (s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  var hex = function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); };
  var sesOk = function (s) { return typeof s === 'string' && /^[0-9a-f]{16}$/.test(s); };
  /* código de 6 caracteres (0-9 a-z) con el azar del sistema, sin sesgo */
  function codigo() { var s = '', A = '0123456789abcdefghijklmnopqrstuvwxyz'; while (s.length < 6) { var b = crypto.getRandomValues(new Uint8Array(12)); for (var i = 0; i < b.length && s.length < 6; i++) if (b[i] < 252) s += A[b[i] % 36]; } return s; }
  var sesion = function () { return hex(crypto.getRandomValues(new Uint8Array(8))); };
  /* punto de encuentro en el repetidor: solo los 2 primeros caracteres del código (el resto no sale nunca) */
  var canal = function (c) { return 'alta3' + String(c).toLowerCase().slice(0, 2); };
  /* lado de la pantalla: s (su parte pública) y abre(msg del gestor) → { cfg, sello } si el gestor tenía el código; null si no */
  function pantalla(c, ses) { return Promise.all([mn(), wDe(c)]).then(function (r) { var M = r[0][0], Nn = r[0][1], w = r[1], y = escalar(), S = cod(suma(mul(y, G), mul(w, Nn)));
    return { s: S, abre: function (m) { var T = m && lee(m.t); if (!T || typeof m.c !== 'string' || typeof m.iv !== 'string') return Promise.resolve(null);
      return claves(ses, S, m.t, mul(y, suma(T, neg(mul(w, M)))), w).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: deb64(m.iv), additionalData: te.encode('cfg/' + ses) }, k[0], deb64(m.c)).then(function (p) {
        return crypto.subtle.sign('HMAC', k[1], te.encode('ok/' + ses)).then(function (f) { var x = null; try { x = JSON.parse(td.decode(p)); } catch (e) {} return x && typeof x === 'object' ? { cfg: x, sello: hex(f) } : null; }); }); }).catch(function () { return null; }); } }; }); }
  /* lado del gestor: msg para «g/<sesión>» con la configuración cifrada, y ok(sello) → true si la respuesta viene de la pantalla con ese código */
  function gestor(c, ses, s, cfg) { var S = lee(s); if (!S || !sesOk(ses)) return Promise.resolve(null);
    return Promise.all([mn(), wDe(c)]).then(function (r) { var M = r[0][0], Nn = r[0][1], w = r[1], x = escalar(), T = cod(suma(mul(x, G), mul(w, M)));
      return claves(ses, s, T, mul(x, suma(S, neg(mul(w, Nn)))), w).then(function (k) { var iv = crypto.getRandomValues(new Uint8Array(12));
        return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: te.encode('cfg/' + ses) }, k[0], te.encode(JSON.stringify(cfg))).then(function (cc) {
          return { msg: { v: 3, t: T, iv: b64(iv), c: b64(new Uint8Array(cc)) }, ok: function (f) { if (typeof f !== 'string' || !/^[0-9a-f]{64}$/.test(f)) return Promise.resolve(false);
            var u = new Uint8Array(32); for (var i = 0; i < 32; i++) u[i] = parseInt(f.substr(i * 2, 2), 16); return crypto.subtle.verify('HMAC', k[1], u, te.encode('ok/' + ses)).catch(function () { return false; }); } }; }); }); }).catch(function () { return null; }); }
  window.ADALTA = { ok: true, codigo: codigo, sesion: sesion, sesOk: sesOk, canal: canal, pantalla: pantalla, gestor: gestor, _ec: { mul: mul, suma: suma, G: G, N: N, lee: lee, cod: cod, mn: mn } };
})();
