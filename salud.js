/* ADPOSTER · salud de cada pantalla (v1.74)
   Lo usan dos lados:
     · el display (p/, cine/, klub/): ADSALUD.mide() cuenta cómo está (tiempo encendido, reinicios de las últimas 24 h, memoria, tirones,
       almacenamiento, red y último fallo) y el estado que publica cada 20 s lo lleva en «sa». ADSALUD.tocaRecargar() es la recarga nocturna
       opcional (a las 5:00, solo si el gestor la activó para esa pantalla; por defecto apagada).
     · el gestor (index.html): ADSALUD.juzga(d) convierte esas cifras en una luz (ok / aviso / mal) y en los motivos, que se enseñan con
       palabras: el color nunca va solo. Una pantalla que no habla (sin señal) es luz roja.
   Solo cifras: no se manda ningún dato de las listas, ni direcciones, ni nombres. El texto del último fallo se recorta y se le quitan los enlaces.
   Licencia GPL-3.0 · mediaservi.com */
(function () {
  'use strict';
  var G = 'adposter:', HORA = 3600000, DIA = 24 * HORA;
  var lee = function (k) { try { return localStorage.getItem(G + k) || ''; } catch (e) { return ''; } };
  var guarda = function (k, v) { try { if (v) localStorage.setItem(G + k, v); else localStorage.removeItem(G + k); } catch (e) {} };
  var pn = function () { return (window.performance && performance.now) ? performance.now() : Date.now(); };   /* reloj que no salta: un ajuste de hora por NTP al arrancar no cuenta como tirón ni cambia el tiempo encendido */
  var T0 = pn(), lag = 0, antes = 0, err = null, cuota = 0, vivo = false;

  /* lo que se tolera como normal; desde el primer valor, aviso; desde el segundo, luz roja */
  var UMBRAL = { mm: [800, 1400], lg: [1500, 5000], q: [80, 95], ar: [3, 6], er: HORA };

  function arranques() { var a; try { a = JSON.parse(lee('boots') || '[]'); } catch (e) { a = []; } if (!Array.isArray(a)) a = []; var c = Date.now() - DIA; return a.filter(function (n) { return +n > c; }); }
  function limpia(s) { return String(s == null ? '' : s).replace(/(https?|file|blob|data):\S+/gi, '…').replace(/\S*[\/\\]\S*|\S+\.(js|html?|css|json|mp4|webm|png|jpe?g|webp|gif)\b/gi, '…').replace(/\s+/g, ' ').trim().slice(0, 80); }

  addEventListener('error', function (e) { if (e && e.message) err = { m: limpia(e.message), t: Date.now() }; });
  addEventListener('unhandledrejection', function (e) { var r = e && e.reason; err = { m: limpia(r && r.message ? r.message : r), t: Date.now() }; });

  function inicia() {
    if (vivo) return; vivo = true;
    var a = arranques(); a.push(Date.now()); guarda('boots', JSON.stringify(a.slice(-20)));
    antes = pn();
    /* tirones: lo que tarda de más cada «latido» de un segundo es lo que la pantalla se ha quedado sin responder */
    setInterval(function () { var n = pn(); if (!document.hidden && antes) lag = Math.max(lag, n - antes - 1000); antes = n; }, 1000);
    var q = function () { try { navigator.storage.estimate().then(function (e) { if (e && e.quota) cuota = Math.round(100 * (e.usage || 0) / e.quota); }).catch(function () {}); } catch (e) {} };
    q(); setInterval(q, 300000);
  }

  function mide() {
    var m = 0; try { if (performance.memory) m = Math.round(performance.memory.usedJSHeapSize / 1048576); } catch (e) {}
    var o = { u: Math.round((pn() - T0) / 1000), ar: arranques().length, mm: m, lg: Math.max(0, Math.round(lag)), q: cuota, on: navigator.onLine === false ? 0 : 1, nc: lee('noche') === '1' ? 1 : 0 };
    if (err && Date.now() - err.t < DIA) o.er = { m: err.m, t: err.t };
    lag = 0; return o;
  }

  function fijaNoche(v) { guarda('noche', v ? '1' : ''); }
  function claveDia(f) { return f.getFullYear() + '-' + (f.getMonth() + 1) + '-' + f.getDate(); }
  /* recarga nocturna: a las 5:00 (hasta las 5:14), una sola vez al día, si lleva más de una hora encendida y no hay emergencia en pantalla */
  function tocaRecargar(emergencia, ahora) {
    var f = ahora ? new Date(ahora) : new Date();
    if (lee('noche') !== '1' || emergencia || f.getHours() !== 5 || f.getMinutes() > 14) return false;
    if (pn() - T0 < HORA || lee('noche-d') === claveDia(f)) return false;
    guarda('noche-d', claveDia(f)); return true;
  }

  /* el gestor: de las cifras de una pantalla a una luz y a los motivos [texto, valor] (el texto se traduce en el gestor) */
  function juzga(d, ahora) {
    ahora = ahora || Date.now(); var n = 'ok', m = [];
    var sube = function (nv, t, v) { m.push([t, v]); if (nv === 'mal') n = 'mal'; else if (n === 'ok') n = 'aviso'; };
    if (!d || !d.visto || ahora - d.visto >= 50000) return { n: 'mal', m: [['Sin señal', d && d.visto ? Math.round((ahora - d.visto) / 1000) : 0]] };
    var s = d.sa; if (!s || typeof s !== 'object') return { n: 'ok', m: [], sin: true };   // una pantalla con una versión anterior no manda cifras: no se la juzga
    var gr = function (v, u) { return v >= u[1] ? 'mal' : v >= u[0] ? 'aviso' : ''; }, x;
    if ((x = gr(+s.mm || 0, UMBRAL.mm))) sube(x, 'Memoria alta', (+s.mm) + ' MB');
    if ((x = gr(+s.lg || 0, UMBRAL.lg))) sube(x, 'Va a trompicones', (+s.lg) + ' ms');
    if ((x = gr(+s.q || 0, UMBRAL.q))) sube(x, 'Almacenamiento casi lleno', (+s.q) + ' %');
    if ((x = gr(+s.ar || 0, UMBRAL.ar))) sube(x, 'Reinicios en 24 h', String(+s.ar));
    if (s.on === 0) sube('aviso', 'Sin internet', '');
    if (s.er && s.er.t && ahora - s.er.t < UMBRAL.er) sube('aviso', 'Fallo reciente', String(s.er.m || ''));
    if (+d.mf > 0) sube('aviso', 'Faltan imágenes', String(+d.mf));
    return { n: n, m: m };
  }

  window.ADSALUD = { UMBRAL: UMBRAL, inicia: inicia, mide: mide, juzga: juzga, fijaNoche: fijaNoche, tocaRecargar: tocaRecargar, limpia: limpia };
})();
