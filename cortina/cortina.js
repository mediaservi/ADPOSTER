/* ADPOSTER · CORTINA, estudio de animaciones para cortinas de LEDs (v1.60) · GPL-3.0 · mediaservi.com
   · Cortinas del mercado (Govee, Twinkly) o una medida propia: cada modelo con su rejilla de LEDs y su límite de GIF.
   · Playlists de clips navideños hechos a la medida de la cortina, que se ven en la simulación LED a LED.
   · Cada clip sale en GIF para subirlo con la app de la cortina; también se importan hojas de sprites o GIF (Nano Banana).
   Todo ocurre en el navegador. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), VERSION = '1.73';
  const lee = k => { try { return JSON.parse(localStorage.getItem('adposter:' + k)); } catch (e) { return null; } }, guarda = (k, v) => { try { localStorage.setItem('adposter:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };   /* v1.73 · avisa si no cabe (cuota llena) en lugar de perderlo en silencio */
  const IDI = ['es', 'en', 'ca'], qL = (new URLSearchParams(location.search).get('lang') || '').toLowerCase(); let lang = (IDI.includes(qL) && qL) || lee('lang') || (IDI.includes((navigator.language || '').slice(0, 2)) ? navigator.language.slice(0, 2) : 'es');
  if (IDI.includes(qL)) guarda('lang', qL);   /* v1.65 · ?lang=es|en|ca manda sobre lo guardado y se queda guardado */
  /* v1.65 · el idioma viaja: los enlaces a las demás apps de la familia (y a mediaservi.com) salen con ?lang= del idioma actual */
  const conIdioma = e => { const a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a) return; try { const u = new URL(a.href, location.href); if (/^(?:(?:screens|systems|vjshow|msgame|avhub)\.)?mediaservi\.com$/.test(u.hostname)) { u.searchParams.set('lang', lang); a.href = u.href; } } catch (x) {} };
  ['click', 'auxclick'].forEach(t => document.addEventListener(t, conIdioma, true));
  const TX = {
    'Cortina': ['Curtain', 'Cortina'], 'Modelo de cortina': ['Curtain model', 'Model de cortina'], 'Marca': ['Brand', 'Marca'], 'Modelo': ['Model', 'Model'], 'Personalizada': ['Custom', 'Personalitzada'],
    'Columnas': ['Columns', 'Columnes'], 'Filas': ['Rows', 'Files'], 'Límite KB': ['Limit KB', 'Límit KB'], 'sin límite conocido': ['no known limit', 'sense límit conegut'], 'estimado': ['estimated', 'estimat'],
    'LEDs': ['LEDs', 'LEDs'], 'Girada': ['Rotated', 'Girada'], 'Playlists': ['Playlists', 'Playlists'], 'Playlist en bucle': ['Playlist loop', 'Playlist en bucle'], 'Solo este clip': ['This clip only', 'Només aquest clip'],
    'Velocidad': ['Speed', 'Velocitat'], 'Brillo': ['Glow', 'Brillantor'], 'Restablecer': ['Reset', 'Restableix'], 'Exportar GIF del clip': ['Export clip GIF', 'Exporta el GIF del clip'], 'Fotogramas': ['Frames', 'Fotogrames'],
    'Generar GIF': ['Make GIF', 'Genera el GIF'], 'Clic derecho o mantén pulsado sobre el GIF → Guardar imagen.': ['Right-click or long-press the GIF → Save image.', 'Clic dret o mantén premut el GIF → Desa la imatge.'],
    'Importar de Nano Banana o GIF': ['Import from Nano Banana or GIF', 'Importa de Nano Banana o GIF'], 'Elige una hoja de sprites, una imagen o un GIF': ['Choose a sprite sheet, an image or a GIF', 'Tria un full de sprites, una imatge o un GIF'],
    'Encaje': ['Fit', 'Encaix'], 'Llenar': ['Fill', 'Omplir'], 'Encajar': ['Fit inside', 'Encabir'], 'Colores': ['Colours', 'Colors'], 'Saturación': ['Saturation', 'Saturació'], 'Negro': ['Black', 'Negre'],
    'Sustituir': ['Replace', 'Substitueix'], 'Poner en la playlist': ['Put in playlist', 'Posa-ho a la playlist'], 'Quitar importado': ['Remove import', 'Treu l’importat'], 'Prompt para Nano Banana': ['Nano Banana prompt', 'Prompt per a Nano Banana'],
    'Copiar prompt': ['Copy prompt', 'Copia el prompt'], 'Copiar playlists': ['Copy playlists', 'Copia les playlists'], 'Copiado': ['Copied', 'Copiat'], 'No cabe en el almacenamiento del navegador: libera espacio o quita imágenes importadas; los cambios no se guardarán.': ['Browser storage is full: free up space or remove imported images; changes will not be saved.', 'L’emmagatzematge del navegador és ple: allibera espai o treu imatges importades; els canvis no es desaran.'], 's': ['s', 's'], 'Segundos': ['Seconds', 'Segons'], 'fotogramas': ['frames', 'fotogrames'], 'Nombre': ['Name', 'Nom'],
    'Cabe en la cortina': ['Fits the curtain', 'Hi cap a la cortina'], 'Pasa del límite: usa 1:2 o 1:3': ['Over the limit: use 1:2 or 1:3', 'Passa del límit: fes servir 1:2 o 1:3'], 'Más de 30 fotogramas: la app puede saltarse alguno (usa 1:2)': ['Over 30 frames: the app may skip some (use 1:2)', 'Més de 30 fotogrames: l’app se’n pot saltar algun (fes servir 1:2)'],
    'importado': ['imported', 'importat'], 'Vista previa': ['Preview', 'Vista prèvia'], 'No se pudo leer el archivo.': ['Could not read the file.', 'No s’ha pogut llegir el fitxer.'],
    'Importado: {n} fotogramas. Elige qué clip sustituye y pulsa «Poner en la playlist».': ['Imported: {n} frames. Choose which clip it replaces and press “Put in playlist”.', 'Importat: {n} fotogrames. Tria quin clip substitueix i prem «Posa-ho a la playlist».'],
    'Cada playlist gira en bucle por sus clips encendidos; los segundos marcan cuánto dura cada clip.': ['Each playlist loops through its enabled clips; seconds set how long each clip lasts.', 'Cada playlist gira en bucle pels clips encesos; els segons marquen quant dura cada clip.'],
    'Súbelo con la app de la marca': ['Upload it with the brand’s app', 'Puja’l amb l’app de la marca'], 'Tu idea': ['Your idea', 'La teva idea'],
    'Mevi con gorro de Papá Noel saludando y lanzando nieve': ['Mevi in a Santa hat waving and throwing snow', 'La Mevi amb barret de Pare Noel saludant i llançant neu'],
    'SANTA': ['SANTA', 'SANTA'], 'REYES MAGOS': ['THREE KINGS', 'REIS MAGS'], 'ÁRBOL': ['TREE', 'ARBRE'], 'PIROTECNIA': ['FIREWORKS', 'PIROTÈCNIA'],
    'Trineo': ['Sleigh', 'Trineu'], 'Chimenea': ['Chimney', 'Xemeneia'], 'Regalo sorpresa': ['Surprise gift', 'Regal sorpresa'], 'Los tres reyes': ['The three kings', 'Els tres reis'], 'Estrella de Oriente': ['Star of the East', 'Estel d’Orient'],
    'Oro, incienso y mirra': ['Gold, frankincense, myrrh', 'Or, encens i mirra'], 'Encendido': ['Lighting up', 'Encesa'], 'Bolas de colores': ['Baubles', 'Boles de colors'], 'Nevada': ['Snowfall', 'Nevada'],
    'Castillo de fuegos': ['Fireworks castle', 'Castell de focs'], 'Palmeras doradas': ['Golden palms', 'Palmeres daurades'], 'Traca final': ['Grand finale', 'Traca final'],
    'Govee Home → la cortina → DIY → subir GIF': ['Govee Home → the curtain → DIY → upload GIF', 'Govee Home → la cortina → DIY → puja el GIF'], 'Ancho': ['Width', 'Amplada'], 'Alto': ['Height', 'Alçada']
  };
  const T = s => { const t = TX[s]; return !t || lang === 'es' ? s : t[lang === 'en' ? 0 : 1]; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* cortinas del mercado: c × f LEDs (columnas = tiras colgantes), medida, límite del GIF en KB (null: sin dato) */
  const MODELOS = [
    { id: 'govee-h70b1', m: 'Govee', n: 'H70B1 · Curtain Lights', c: 20, f: 26, med: '1,5 × 2 m', kb: 6, est: 1 },
    { id: 'govee-h70b3', m: 'Govee', n: 'H70B3 · Curtain Lights 2', c: 20, f: 26, med: '1,5 × 2 m', kb: 200 },
    { id: 'govee-h70b4', m: 'Govee', n: 'H70B4 · Curtain Lights 2', c: 40, f: 26, med: '3 × 2 m', kb: 200 },
    { id: 'govee-h70b5', m: 'Govee', n: 'H70B5 · Curtain Lights 2', c: 60, f: 26, med: '4,5 × 2 m', kb: 200 },
    { id: 'govee-h70b6', m: 'Govee', n: 'H70B6 · Curtain Lights Pro', c: 30, f: 32, med: '1,6 × 1,8 m', kb: 2000 },
    { id: 'twinkly-210', m: 'Twinkly', n: 'Curtain 210', c: 10, f: 21, med: '1,5 × 2,1 m', kb: null },
    { id: 'twinkly-400', m: 'Twinkly', n: 'Curtain 400', c: 20, f: 20, med: '3 × 2 m', kb: null },
    { id: 'twinkly-480', m: 'Twinkly', n: 'Matrix 480', c: 24, f: 20, med: '1 × 1 m', kb: null },
    { id: 'propia', m: 'Personalizada', n: 'Personalizada', c: 20, f: 26, med: '', kb: null }];
  const PL = [
    { id: 'santa', n: 'SANTA', c: ['trineo', 'chimenea', 'regalo'] }, { id: 'reyes', n: 'REYES MAGOS', c: ['caravana', 'estrella', 'cofres'] },
    { id: 'arbol', n: 'ÁRBOL', c: ['encendido', 'bolas', 'nevada'] }, { id: 'fuegos', n: 'PIROTECNIA', c: ['castillo', 'palmeras', 'traca'] }];
  const CN = { trineo: 'Trineo', chimenea: 'Chimenea', regalo: 'Regalo sorpresa', caravana: 'Los tres reyes', estrella: 'Estrella de Oriente', cofres: 'Oro, incienso y mirra', encendido: 'Encendido', bolas: 'Bolas de colores', nevada: 'Nevada', castillo: 'Castillo de fuegos', palmeras: 'Palmeras doradas', traca: 'Traca final' };
  const DEF = { mod: 'govee-h70b1', pc: 20, pf: 26, pkb: 0, gir: false, pl: 0, ci: 0, modo: 'pl', spd: 100, glo: 100, stp: 1, cols: 4, rows: 2, fit: 'cover', ncol: 12, sat: 120, thr: 12, secs: {}, off: {}, idea: '' };
  let S = Object.assign(JSON.parse(JSON.stringify(DEF)), lee('cortina') || {}); if (!MODELOS.some(m => m.id === S.mod)) S.mod = DEF.mod; if (!(S.pl < PL.length)) S.pl = 0; if (!(S.ci < 3)) S.ci = 0;
  let REPL = lee('cortina-imp') || {};
  const sinCupo = () => { const m = $('#co-impmsg'); if (m) m.textContent = T('No cabe en el almacenamiento del navegador: libera espacio o quita imágenes importadas; los cambios no se guardarán.'); if (m && m.scrollIntoView) m.scrollIntoView({ block: 'nearest' }); };
  const save = () => { if (!guarda('cortina', S)) sinCupo(); }, saveRepl = () => { if (!guarda('cortina-imp', REPL)) sinCupo(); };
  const MOD = () => MODELOS.find(m => m.id === S.mod);
  const rejilla = () => { const m = MOD(); let c = m.id === 'propia' ? S.pc : m.c, f = m.id === 'propia' ? S.pf : m.f; c = Math.max(4, Math.min(128, c | 0)); f = Math.max(4, Math.min(128, f | 0)); return S.gir ? [f, c] : [c, f]; };
  const limite = () => { const m = MOD(); return m.id === 'propia' ? (S.pkb > 0 ? S.pkb : null) : m.kb; };
  const firma = () => rejilla().join('x');
  let W = 20, H = 26;

  /* ---------- clips: pixel art a la medida de la rejilla W × H ---------- */
  const C={R:[255,25,25],r:[140,0,0],G:[20,210,60],D:[0,115,35],W:[255,255,255],Y:[255,200,0],A:[255,150,0],O:[255,100,0],B:[30,90,255],C:[120,200,255],P:[255,90,170],N:[140,70,20],n:[80,35,8],M:[255,190,140],m:[160,95,55],S:[130,140,160],V:[150,60,255],v:[70,10,110],U:[120,70,10],L:[255,235,170],k:[0,0,0]};
  function F(){const d=new Uint8Array(W*H*3);return{d,
   set(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||!c)return;const i=(y*W+x)*3;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]},
   spr(x,y,rows,map,clipY,sc){sc=sc||1;x=Math.round(x);y=Math.round(y);rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch==='.')continue;for(let a=0;a<sc;a++)for(let b=0;b<sc;b++){const yy=y+j*sc+b;if(clipY!=null&&yy>=clipY)continue;this.set(x+i*sc+a,yy,(map&&map[ch])||C[ch])}}})},
   disc(cx,cy,rr,c){for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x-cx)**2+(y-cy)**2<=rr*rr)this.set(x,y,c)},
   rect(x0,y0,w,h,c){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)this.set(x,y,c)}}}
  function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
  const cx=()=>(W-1)/2;
  function sky(fr,f,seed,n,period){const r=rng(seed);for(let k=0;k<n;k++){const x=r()*W|0,y=r()*H*.55|0,p=r()*8|0;if(((f+p)%(period||8))!==0)fr.set(x,y,k%3?C.S:C.W)}}
  function ground(fr){for(let x=0;x<W;x++){fr.set(x,H-1,C.W);if((x*7)%5<2)fr.set(x,H-2,C.W)}}
  function snow(fr,f,seed,n){const r=rng(seed);for(let k=0;k<n;k++){const x=r()*W|0,y0=r()*H|0,s=r()<.5?1:2;fr.set(x,(y0+f*s)%H,r()<.8?C.W:C.C)}}
  const mkClip=(n,fn,delay)=>{const fr=[];for(let f=0;f<n;f++){const o=F();fn(o,f);fr.push(o.d)}return{frames:fr,delay}};

  const SL=["...W...","..RRR..","..MMW..","R.RRR.R","RRRRRRR",".Y...Y.","YYYYYY."];
  const REIN=["...N.N","....NN","NNNNNR","NNNN..","N..N.."],REIN2=["...N.N","....NN","NNNNNR","NNNN..",".NN.N."];
  const SANTAH=["....W....","...RRR...","..RRRRR..",".WWWWWWW.",".MkMMMkM.",".MMMPMMM.",".WWWWWWW.","..WWWWW..","...WWW..."];
  const ELF=["....A..","...GG..","..GGG..",".GGGGG.",".RRRRR.","MMkMkMM",".MMMMM.","..MRM..",".GGGGG.","MGGAGGM",".GGGGG.","..G.G..",".RR.RR."];
  const ELFUP=ELF.map((r,i)=>i===9?".GGAGG.":i===8?"MGGGGGM":r);
  const CAMEL=[".........NN","........NNN","..NN...NN..",".NNNN.NN...","NNNNNNNN...",".NNNNNN....",".N.N..N.N..",".N.N..N.N.."],CAMEL2=CAMEL.map((r,i)=>i>5?"..N.NN.N...":r);
  const RIDER=[".A.A.",".AAA.",".fff.","XXXXX","XXXXX",".XXX."];
  const BLUF=[".......W...","......RR...",".....RRR...",".B.WWWWWW.B",".BBBBBBBBB.",".OOOOOOOOO.",".OWkOOOWkO.",".OOOOOOOOO.",".BBBBPBBBB.","..BCCCCCB..",".BBBBBBBBB.","BBBCCCCCBBB","BBBCCCCCBBB",".BBB...BBB."];
  const BLUFB=BLUF.map((r,i)=>i===6?".OkkOOOkkO.":r);
  const BAT1=["V...V","VV.VV",".VVV."],BAT2=[".....","VVVVV","V.V.V"];
  const GIFT=(c,rb)=>({X:C[c],Z:C[rb]});

  function tree(fr,f,mode,lit){const c=cx(),top=Math.round(H*.16),bot=H-4;
   for(let y=top;y<=bot;y++){const half=(y-top)*(W*.48)/(bot-top);for(let x=0;x<W;x++)if(Math.abs(x-c)<=half+.3)fr.set(x,y,((y-top)%4<2)?C.G:C.D)}
   for(let y=bot+1;y<=bot+2;y++)for(let x=Math.floor(c)-1;x<=Math.ceil(c)+1;x++)fr.set(x,y,C.N);
   const r=rng(11),orn=[];for(let k=0;k<26;k++){const y=top+2+r()*(bot-top-2)|0,half=(y-top)*(W*.48)/(bot-top),x=Math.round(c+(r()*2-1)*half*.85);orn.push([x,y])}
   const cols=[C.R,C.Y,C.B,C.P,C.W,C.A];
   orn.forEach(([x,y],k)=>{if(lit!=null&&k>=lit)return;if(mode==='tw'&&(k+f)%3===0)return;fr.set(x,y,cols[(k+(mode==='cyc'?f:0))%cols.length])});
   const on=lit==null||lit>=orn.length;if(on){starAt(fr,Math.round(c),top-1,f%2?3.6:3,C.Y);fr.set(Math.floor(c),top-1,C.W);fr.set(Math.ceil(c),top-1,C.W)}}
  function starAt(fr,x,y,R,col){const pts=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;pts.push([x+rr*Math.cos(a),y+rr*Math.sin(a)])}for(let yy=Math.floor(y-R);yy<=Math.ceil(y+R);yy++)for(let xx=Math.floor(x-R);xx<=Math.ceil(x+R);xx++){let ins=false;for(let i=0,j=9;i<10;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>yy)!==(yj>yy)&&xx<(xj-xi)*(yy-yi)/(yj-yi)+xi)ins=!ins}if(ins)fr.set(xx,yy,col)}}

  const CAR=["..XXXX..",".XCCXCX.","XXXXXXXX","XXXXXXXX",".S....S."];
  function king(fr,f,robe,face,beard){const c=cx(),fl=Math.floor(c),ce=Math.ceil(c);
   for(let y=15;y<H;y++){const half=3+(y-15)*.7;for(let x=0;x<W;x++)if(Math.abs(x-c)<=half)fr.set(x,y,robe)}
   for(let y=15;y<H;y++){fr.set(fl,y,C.A);fr.set(ce,y,C.A)}for(let x=fl-3;x<=ce+3;x++)fr.set(x,15,C.W);
   fr.disc(c,10,4.6,face);if(beard)for(let y=11;y<16;y++)for(let x=0;x<W;x++)if((x-c)**2+(y-11)**2<=4.4*4.4&&y>=11)fr.set(x,y,beard);
   fr.set(fl-2,9,C.k);fr.set(ce+2,9,C.k);fr.set(fl,12,beard?C.r:C.P);fr.set(ce,12,beard?C.r:C.P);
   fr.rect(fl-4,4,10,3,C.A);[[fl-4,2],[fl,1],[ce,1],[ce+3,2]].forEach(([x,y])=>{fr.set(x,y,C.A);fr.set(x,y+1,C.A)});fr.set(fl-2,5,C.R);fr.set(fl,5,C.G);fr.set(ce,5,C.G);fr.set(ce+2,5,C.B);
   if(f%2===0){fr.set(fl-4,1,C.W);fr.set(ce+4,1,C.W)}}
  function chestBig(fr,f,col,lift){const x0=Math.max(1,Math.round((W-16)/2)),w=Math.min(16,W-2),y0=H-11;fr.rect(x0,y0,w,9,col);fr.rect(x0,y0+3,w,1,C.n);fr.rect(x0+w/2-1,y0+2,2,3,C.Y);fr.rect(x0,H-2,w,1,C.n);
   const ly=y0-3-lift;fr.rect(x0+1,ly,w-2,1,col);fr.rect(x0,ly+1,w,2,col);fr.rect(x0,ly+2,w,1,C.n);if(lift>0)fr.rect(x0+1,y0,w-2,1,C.Y)}
  function burst(fr,x,ye,s,o){const n=o.n||20,R=o.R||9,g=o.g||.03,tr=o.tr||0;if(s<0)return;
   if(s<1.5){starAt(fr,Math.round(x),Math.round(ye),3,C.Y);fr.rect(Math.round(x)-1,Math.round(ye)-1,3,3,C.W);return}
   const life=o.life||14;if(s>life)return;const fade=s<life*.55?1:Math.max(.12,1-(s-life*.55)/(life*.45));
   const P=(an,ss)=>{const rad=R*(1-Math.exp(-ss/3)),dr=o.drop?ss*ss*g*1.6:ss*ss*g;return[x+Math.cos(an)*rad,ye+Math.sin(an)*rad*.95+dr]};
   for(let a=0;a<n;a++){const an=a*2*Math.PI/n+(o.rot||0),col=(o.col2&&a%2)?o.col2:o.col;
    for(let j=tr;j>=0;j--){const ss=s-j*.9;if(ss<1.5)continue;const [px,py]=P(an,ss),k=fade*(1-j/(tr+1.3));const c=[col[0]*k|0,col[1]*k|0,col[2]*k|0];
     if(j===0&&ss<life*.55)fr.rect(Math.round(px),Math.round(py),2,2,c);else fr.set(px,py,c)}
    if(o.glit&&s>life*.4&&(a*7+s)%4===0){const [px,py]=P(an,s);fr.set(px,py+1,C.W)}}
   if(o.ring2){for(let a=0;a<n;a++){const an=a*2*Math.PI/n+.15,rad=R*.5*(1-Math.exp(-s/3));const c=o.ring2;fr.set(x+Math.cos(an)*rad,ye+Math.sin(an)*rad+s*s*g,[c[0]*fade|0,c[1]*fade|0,c[2]*fade|0])}}}
  function rocket(fr,x,ye,t,up){const y=H-1-(H-1-ye)*t/up;fr.rect(Math.round(x),Math.round(y),2,2,C.W);fr.set(x,y+2,[255,170,60]);fr.set(x+1,y+3,[150,70,20]);fr.set(x,y+4,[80,30,10])}
  const FW=[[255,40,40],[40,255,90],[255,210,0],[60,140,255],[255,80,200],[255,255,255],[255,140,0],[160,90,255],[0,230,230]];
  function show(N,list){return mkClip(N,(fr,f)=>{list.forEach(b=>{const t=(f-b.t+N*4)%N,up=b.up||6;if(t<up)rocket(fr,b.x,b.y,t,up);else burst(fr,b.x,b.y,t-up,b)})},85)}
  const GEN={
   trineo:()=>mkClip(Math.ceil((W+30)/2),(fr,f)=>{f*=2;sky(fr,f,3,10);fr.disc(W-4,4,4,C.L);fr.disc(W-2.5,3,3.4,null);fr.rect(0,H-2,W,2,C.W);
    const x0=f-29,y=Math.round(H*.36)+(f%4<2?0:1);fr.spr(x0,y,SL,null,null,2);fr.rect(x0+13,y+6,3,1,C.A);fr.spr(x0+16,y-2,f%2?REIN:REIN2,null,null,2)},85),
   chimenea:()=>mkClip(30,(fr,f)=>{sky(fr,f,4,8);const top=H-8;
    let sy=null;if(f>=4&&f<12)sy=top-(f-3)*2;else if(f>=12&&f<22)sy=top-16;else if(f>=22)sy=top-16+(f-21)*2;
    if(sy!=null){fr.spr(1,Math.round(sy),SANTAH,null,top,2);if(f>=12&&f<22){const up=f%2===0;fr.rect(W-2,sy+(up?8:11),2,3,C.W)}}
    else{for(let k=0;k<3;k++){const yy=top-3-((f*2+k*5)%14);fr.rect(Math.round(cx())-1+((yy+k)%3)-1,yy,3,2,C.S)}}
    for(let y=top;y<H;y++)for(let x=0;x<W;x++)fr.set(x,y,(y-top)%3===2||((x+(Math.floor((y-top)/3)%2)*3)%6===0)?C.r:C.R);fr.rect(0,top,W,1,C.W)},110),
   regalo:()=>{const r=rng(21),P=[];for(let k=0;k<22;k++){const a=r()*Math.PI*2;P.push([Math.cos(a),Math.sin(a)-.5,.7+r()*.8,[C.Y,C.W,C.P,C.C,C.G][k%5]])}
    return mkClip(20,(fr,f)=>{const bw=W-4,bx=2,bh=11,by=H-1-bh,c=bx+bw/2-1;fr.rect(0,H-1,W,1,C.W);
     fr.rect(bx,by,bw,bh,C.R);fr.rect(c,by,2,bh,C.Y);fr.rect(bx,by+4,bw,2,C.Y);
     let ly=null,dx=0;if(f<6){ly=by-3;dx=f%2}else if(f<10)ly=by-3-(f-5)*4;
     if(ly!=null){fr.rect(bx-1+dx,ly,bw+2,3,C.R);fr.rect(c+dx,ly,2,3,C.Y);fr.rect(c-3+dx,ly-2,3,2,C.Y);fr.rect(c+2+dx,ly-2,3,2,C.Y)}
     if(f>=9){const s=f-8;fr.rect(bx+1,by,bw-2,1,C.A);P.forEach(([dx2,dy,v,col])=>fr.rect(c+dx2*s*v*1.5,by-2+dy*s*v*1.5,2,2,col))}},100)},
   caravana:()=>mkClip(30,(fr,f)=>{const k=Math.floor(f/10),R=[[C.V,C.M,C.W],[C.R,C.M,C.N],[C.G,C.m,null]][k];king(fr,f,R[0],R[1],R[2]);if(f%10<2)for(let i=0;i<6;i++)fr.set((i*7+f*3)%W,(i*5)%14,C.Y)},140),
   estrella:()=>{const r=rng(31),P=[];for(let k=0;k<18;k++)P.push([r(),r()*.5+.75,[C.A,C.Y,C.W][k%3]]);
    return mkClip(12,(fr,f)=>{sky(fr,f,14,8,4);const x=Math.round(cx()),y=Math.round(H*.32),L=(f%6<3)?8:9,l2=(f%6<3)?4:3;
     P.forEach(([o,sp,col])=>{const d=((o*12+f)%12)/12,len=H*.95*d;fr.rect(x-len*.5*sp,y+len*sp,2,1,col)});
     for(let i=1;i<=L;i++){const c=i<4?C.W:i<7?C.Y:C.A;[[i,0],[-i,0],[0,i],[0,-i]].forEach(([a,b])=>{fr.set(x+a,y+b,c);if(i<5){fr.set(x+a+(b?1:0),y+b+(a?1:0),c)}})}
     for(let i=1;i<=l2;i++){const c=i<3?C.Y:C.A;fr.set(x+i,y+i,c);fr.set(x-i,y-i,c);fr.set(x+i,y-i,c);fr.set(x-i,y+i,c)}
     fr.rect(x-2,y-2,5,5,C.Y);fr.rect(x-1,y-1,3,3,C.W)},110)},
   cofres:()=>{const r=rng(41);return mkClip(30,(fr,f)=>{const i=Math.floor(f/10),s=f%10,cols=[C.A,C.S,C.N],fx=[[C.Y,C.A],[C.W,C.S],[C.V,C.P]][i];
    const lift=s<3?0:Math.min(5,s-2);chestBig(fr,f,cols[i],lift);
    if(s>=4){for(let k=0;k<8;k++){const a=k/8*Math.PI-Math.PI,d=(s-3)*1.6,px=cx()+Math.cos(a)*d*(i===1?.5:1),py=H-12-Math.abs(Math.sin(a))*d-(i===1?(s-3):0);fr.rect(px,py,2,2,fx[(k+s)%2])}}
    if(s<3)starAt(fr,Math.round(cx()),4,3,C.Y)},120)},
   encendido:()=>mkClip(30,(fr,f)=>{tree(fr,f,f>=20?'tw':'',f<20?Math.floor(f*26/20):null);fr.rect(0,H-1,W,1,C.W)},110),
   bolas:()=>mkClip(12,(fr,f)=>{tree(fr,f,'cyc');fr.rect(0,H-1,W,1,C.W)},140),
   nevada:()=>mkClip(H,(fr,f)=>{tree(fr,f,'tw');snow(fr,f,18,Math.round(W*H/36));fr.rect(0,H-1,W,1,C.W)},110),
   castillo:()=>{const c=show(30,[{x:cx()-.5,y:8,t:0,col:FW[0],col2:FW[2],R:10,n:22,ring2:FW[5],life:16},{x:4,y:11,t:10,col:FW[3],col2:FW[8],R:7,n:16,life:13},{x:W-5,y:10,t:19,col:FW[1],col2:FW[4],R:7,n:16,life:13,glit:1}]);c.delay=85;return c},
   palmeras:()=>{const c=show(30,[{x:cx()-.5,y:7,t:0,col:[255,190,40],R:9,n:14,tr:3,g:.05,drop:1,life:18,glit:1},{x:5,y:10,t:15,col:[255,150,20],col2:[255,230,120],R:7,n:12,tr:2,g:.05,drop:1,life:15}]);c.delay=90;return c},
   traca:()=>{const r=rng(77),L=[];for(let k=0;k<7;k++)L.push({x:3+r()*(W-6),y:5+r()*10,t:k*3,up:4,col:FW[(r()*FW.length)|0],col2:FW[(r()*FW.length)|0],R:5+r()*2,n:12,life:9,glit:k%2});L.push({x:cx()-.5,y:9,t:21,up:3,col:FW[5],col2:FW[2],R:11,n:24,life:8});const c=show(30,L);c.delay=70;return c}
  };

  /* ---------- GIF animado (LZW propio, paleta global) ---------- */
  function lzw(ix,minC){const clr=1<<minC,eoi=clr+1;let cs=minC+1,nx=eoi+1,dict=new Map(),out=[],cur=0,bits=0;
   const emit=c=>{cur|=c<<bits;bits+=cs;while(bits>=8){out.push(cur&255);cur>>>=8;bits-=8}};
   emit(clr);let p=ix[0];for(let i=1;i<ix.length;i++){const k=ix[i],key=p*256+k;if(dict.has(key)){p=dict.get(key);continue}
    emit(p);if(nx===4096){emit(clr);nx=eoi+1;cs=minC+1;dict.clear()}else{if(nx>=(1<<cs))cs++;dict.set(key,nx++)}p=k}
   emit(p);emit(eoi);if(bits>0)out.push(cur&255);return out}
  function gif(frames,delayMs){const pal=new Map(),list=[];const idx=frames.map(d=>{const a=new Uint8Array(W*H);for(let i=0;i<W*H;i++){const key=(d[i*3]<<16)|(d[i*3+1]<<8)|d[i*3+2];let v=pal.get(key);if(v==null){v=list.length;pal.set(key,v);list.push(key)}a[i]=v}return a});
   if(list.length>256)throw new Error('pal');let bitsN=1;while((1<<bitsN)<Math.max(2,list.length))bitsN++;const minC=Math.max(2,bitsN);
   const b=[];const w16=v=>{b.push(v&255,(v>>8)&255)};[...'GIF89a'].forEach(c=>b.push(c.charCodeAt(0)));w16(W);w16(H);b.push(0x80|((bitsN-1)<<4)|(bitsN-1),0,0);
   for(let i=0;i<(1<<bitsN);i++){const k=list[i]||0;b.push((k>>16)&255,(k>>8)&255,k&255)}
   b.push(0x21,0xFF,11);[...'NETSCAPE2.0'].forEach(c=>b.push(c.charCodeAt(0)));b.push(3,1,0,0,0);
   const merged=[];idx.forEach(a=>{const last=merged[merged.length-1];if(last&&last.a.every((v,i)=>v===a[i]))last.n++;else merged.push({a,n:1})});
   merged.forEach(({a,n})=>{const cs=Math.max(2,Math.round(delayMs*n/10));b.push(0x21,0xF9,4,0x04);w16(cs);b.push(0,0);b.push(0x2C);w16(0);w16(0);w16(W);w16(H);b.push(0);b.push(minC);
    const data=lzw(a,minC);for(let i=0;i<data.length;i+=255){const ch=data.slice(i,i+255);b.push(ch.length,...ch)}b.push(0)});
   b.push(0x3B);return new Uint8Array(b)}
  function quant(frames,n){const hist=new Map();frames.forEach(d=>{for(let i=0;i<d.length;i+=3){if(!(d[i]|d[i+1]|d[i+2]))continue;const k=((d[i]>>4)<<8)|((d[i+1]>>4)<<4)|(d[i+2]>>4);const h=hist.get(k)||[0,0,0,0];h[0]++;h[1]+=d[i];h[2]+=d[i+1];h[3]+=d[i+2];hist.set(k,h)}});
   const pal=[...hist.values()].sort((a,b)=>b[0]-a[0]).slice(0,Math.max(1,n-1)).map(h=>[h[1]/h[0]|0,h[2]/h[0]|0,h[3]/h[0]|0]);
   return frames.map(d=>{const o=new Uint8Array(d.length);for(let i=0;i<d.length;i+=3){if(!(d[i]|d[i+1]|d[i+2]))continue;let best=0,bd=1e9;pal.forEach((p,j)=>{const e=(p[0]-d[i])**2+(p[1]-d[i+1])**2+(p[2]-d[i+2])**2;if(e<bd){bd=e;best=j}});o[i]=pal[best][0];o[i+1]=pal[best][1];o[i+2]=pal[best][2]}return o})}

  /* cada clip se dibuja a la medida de la cortina; en las muy pequeñas, a un múltiplo y se reduce promediando */
  const cache = {};
  function render(k) {
    const [tw, th] = rejilla(), fac = Math.max(1, Math.ceil(Math.max(16 / tw, 20 / th)));
    W = tw * fac; H = th * fac; const c = GEN[k](); W = tw; H = th;
    if (fac === 1) return c;
    const fr = c.frames.map(d => { const o = new Uint8Array(tw * th * 3), BW = tw * fac;
      for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { let r = 0, g = 0, b = 0, mx = 0;
        for (let j = 0; j < fac; j++) for (let i = 0; i < fac; i++) { const p = ((y * fac + j) * BW + x * fac + i) * 3; r += d[p]; g += d[p + 1]; b += d[p + 2]; mx = Math.max(mx, d[p], d[p + 1], d[p + 2]); }
        const n = fac * fac, s = mx ? Math.min(2.2, mx / Math.max(1, Math.max(r, g, b) / n)) : 0;   /* sube el brillo de lo que se promedia con negro */
        const q = (y * tw + x) * 3; o[q] = Math.min(255, r / n * s); o[q + 1] = Math.min(255, g / n * s); o[q + 2] = Math.min(255, b / n * s); }
      return o; });
    return { frames: quant(fr, 32), delay: c.delay };
  }
  function getClip(k) { const rp = REPL[k + '@' + firma()]; if (rp) return { frames: rp.f.map(b => Uint8Array.from(atob(b), c => c.charCodeAt(0))), delay: rp.d, imp: true };
    const id = k + '@' + firma(); if (!cache[id]) cache[id] = render(k); [W, H] = rejilla(); return cache[id]; }

  /* importar: hoja de sprites, imagen o GIF */
  let impFrames = null, impDelay = 100, srcImgs = [];
  function processImport() { if (!srcImgs.length) return; [W, H] = rejilla(); const big = document.createElement('canvas'); big.width = W * 8; big.height = H * 8; const bx = big.getContext('2d'); const sm = document.createElement('canvas'); sm.width = W; sm.height = H; const sx = sm.getContext('2d', { willReadFrequently: true });
    const raw = srcImgs.map(src => { bx.fillStyle = '#000'; bx.fillRect(0, 0, big.width, big.height); bx.imageSmoothingQuality = 'high'; const sw = src.width, sh = src.height, r = S.fit === 'cover' ? Math.max(big.width / sw, big.height / sh) : Math.min(big.width / sw, big.height / sh); bx.drawImage(src, (big.width - sw * r) / 2, (big.height - sh * r) / 2, sw * r, sh * r);
      sx.imageSmoothingQuality = 'high'; sx.clearRect(0, 0, W, H); sx.drawImage(big, 0, 0, W, H); const id = sx.getImageData(0, 0, W, H).data, o = new Uint8Array(W * H * 3);
      for (let i = 0; i < W * H; i++) { let r0 = id[i * 4], g0 = id[i * 4 + 1], b0 = id[i * 4 + 2]; const a = id[i * 4 + 3] / 255; r0 *= a; g0 *= a; b0 *= a; const gray = (r0 + g0 + b0) / 3, s = S.sat / 100; r0 = gray + (r0 - gray) * s; g0 = gray + (g0 - gray) * s; b0 = gray + (b0 - gray) * s;
        if (Math.max(r0, g0, b0) < S.thr * 2.55) { r0 = g0 = b0 = 0; } o[i * 3] = Math.max(0, Math.min(255, r0)); o[i * 3 + 1] = Math.max(0, Math.min(255, g0)); o[i * 3 + 2] = Math.max(0, Math.min(255, b0)); } return o; });
    impFrames = quant(raw, S.ncol); $('#co-apply').disabled = false; $('#co-impmsg').textContent = T('Importado: {n} fotogramas. Elige qué clip sustituye y pulsa «Poner en la playlist».').replace('{n}', impFrames.length); preview = { frames: impFrames, delay: impDelay }; modo = 'prev'; fi = 0; tick(true); nowLabel(); }
  async function readFile(file) { srcImgs = []; impDelay = 100; try {
    if (file.type === 'image/gif' && 'ImageDecoder' in window) { const dec = new ImageDecoder({ data: await file.arrayBuffer(), type: 'image/gif' }); await dec.tracks.ready; const n = Math.min(dec.tracks.selectedTrack.frameCount, 120); let ds = 0;
      for (let i = 0; i < n; i++) { const { image } = await dec.decode({ frameIndex: i }); const c = document.createElement('canvas'); c.width = image.displayWidth; c.height = image.displayHeight; c.getContext('2d').drawImage(image, 0, 0); ds += (image.duration || 100000) / 1000; image.close(); srcImgs.push(c); } impDelay = Math.max(40, Math.round(ds / n)); }
    else { const bmp = await createImageBitmap(file), cs = Math.max(1, S.cols | 0), rs = Math.max(1, S.rows | 0), fw = bmp.width / cs, fh = bmp.height / rs; for (let r = 0; r < rs; r++) for (let c = 0; c < cs; c++) { const cv = document.createElement('canvas'); cv.width = Math.round(fw); cv.height = Math.round(fh); cv.getContext('2d').drawImage(bmp, c * fw, r * fh, fw, fh, 0, 0, cv.width, cv.height); srcImgs.push(cv); } }
    processImport(); } catch (e) { $('#co-impmsg').textContent = T('No se pudo leer el archivo.'); } }

  /* reproducción: la cortina dibujada LED a LED */
  let preview = null, modo = S.modo === 'clip' ? 'clip' : 'pl', fi = 0, clipStart = 0, playing = true, timer = null, lastFrame = null, cell = 10;
  const cv = $('#co-cv'), ctx = cv.getContext('2d');
  function size() { const b = $('#co-scr'), bw = b.clientWidth - 16, bh = b.clientHeight - 16; cell = Math.max(3, Math.floor(Math.min(bw / W, bh / H))); const dpr = window.devicePixelRatio || 1; cv.style.width = W * cell + 'px'; cv.style.height = H * cell + 'px'; cv.width = W * cell * dpr; cv.height = H * cell * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); paint(); }
  function paint() { const d = lastFrame && lastFrame.length === W * H * 3 ? lastFrame : null; ctx.fillStyle = '#050607'; ctx.fillRect(0, 0, W * cell, H * cell); ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (let i = 0; i < (S.gir ? H : W); i++) { ctx.beginPath(); if (!S.gir) { ctx.moveTo(i * cell + cell / 2, 0); ctx.lineTo(i * cell + cell / 2, H * cell); } else { ctx.moveTo(0, i * cell + cell / 2); ctx.lineTo(W * cell, i * cell + cell / 2); } ctx.stroke(); }
    const g = S.glo / 100; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const px = x * cell + cell / 2, py = y * cell + cell / 2; let r = 0, gg = 0, b = 0; if (d) { const i = (y * W + x) * 3; r = d[i]; gg = d[i + 1]; b = d[i + 2]; }
      if (!(r | gg | b)) { ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.arc(px, py, cell * .12, 0, 7); ctx.fill(); continue; }
      const cr = Math.min(255, r * g) | 0, cg = Math.min(255, gg * g) | 0, cb = Math.min(255, b * g) | 0; ctx.fillStyle = `rgba(${cr},${cg},${cb},.22)`; ctx.beginPath(); ctx.arc(px, py, cell * .62, 0, 7); ctx.fill();
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`; ctx.beginPath(); ctx.ellipse(px, py, cell * .27, cell * .34, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(px - cell * .08, py - cell * .12, cell * .08, 0, 7); ctx.fill(); } }
  const curPL = () => PL[S.pl], secsOf = k => S.secs[k] || 10, enabled = () => curPL().c.filter(k => !S.off[k]);
  const curClip = () => modo === 'prev' && preview ? preview : getClip(curPL().c[S.ci]);
  function tick(force) { clearTimeout(timer); if (force) { $('#co-gifout').hidden = true; clipStart = performance.now(); } const c = curClip(); if (!c.frames.length) return; fi %= c.frames.length; lastFrame = c.frames[fi]; paint();
    const el = (performance.now() - clipStart) / 1000, dur = secsOf(curPL().c[S.ci]); $('#co-prog').style.width = (modo === 'pl' ? Math.min(100, el / dur * 100) : fi / (c.frames.length - 1 || 1) * 100) + '%';
    if (!playing) return;
    timer = setTimeout(() => { fi++; if (modo === 'pl' && (performance.now() - clipStart) / 1000 >= dur) { const en = enabled(); if (en.length) { const nk = en[(en.indexOf(curPL().c[S.ci]) + 1) % en.length]; S.ci = curPL().c.indexOf(nk); fi = 0; pintaClips(); tick(true); return; } } tick(); }, c.delay * 100 / S.spd); }
  function nowLabel() { const k = curPL().c[S.ci]; $('#co-now').textContent = modo === 'prev' ? T('Vista previa') + ' · ' + T('importado') : T(curPL().n) + ' · ' + T(CN[k]); }

  /* interfaz */
  const nombreClip = (p, i, k) => 'XMAS ' + p.id.toUpperCase() + ' ' + (i + 1) + ' ' + k.toUpperCase();
  function thumb(cnv, k) { const c = getClip(k), d = c.frames[Math.floor(c.frames.length * .45)], x = cnv.getContext('2d'); cnv.width = W; cnv.height = H; const im = x.createImageData(W, H); for (let i = 0; i < W * H; i++) { im.data[i * 4] = d[i * 3]; im.data[i * 4 + 1] = d[i * 3 + 1]; im.data[i * 4 + 2] = d[i * 3 + 2]; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); const k2 = 44 / Math.max(W, H); cnv.style.width = Math.round(W * k2) + 'px'; cnv.style.height = Math.round(H * k2) + 'px'; }
  function pintaModelo() { const m = MOD(), [c, f] = rejilla(), kb = limite();
    $('#co-marca').innerHTML = [...new Set(MODELOS.map(x => x.m))].map(x => `<option value="${esc(x)}" ${x === m.m ? 'selected' : ''}>${esc(T(x))}</option>`).join('');
    $('#co-mod').innerHTML = MODELOS.filter(x => x.m === m.m).map(x => `<option value="${x.id}" ${x.id === m.id ? 'selected' : ''}>${esc(T(x.n))}</option>`).join(''); $('#co-mod').parentElement.hidden = m.id === 'propia';
    $('#co-propia').hidden = m.id !== 'propia'; $('#co-pc').value = S.pc; $('#co-pf').value = S.pf; $('#co-pkb').value = S.pkb || '';
    $('#co-info').textContent = `${c} × ${f} = ${c * f} ${T('LEDs')}${m.med ? ' · ' + m.med : ''} · ${kb ? T('Límite KB') + ' ' + kb + (m.est ? ' (' + T('estimado') + ')' : '') : T('Límite KB') + ': ' + T('sin límite conocido')}`;
    $('#co-gir').classList.toggle('on', S.gir); $('#co-subida').textContent = m.m === 'Govee' ? T('Govee Home → la cortina → DIY → subir GIF') : T('Súbelo con la app de la marca'); }
  function pintaTabs() { $('#co-tabs').innerHTML = PL.map((p, i) => `<button type="button" class="tecla${i === S.pl ? ' on' : ''}" data-p="${i}"><i class="led"></i><span>${esc(T(p.n))}</span></button>`).join(''); }
  function pintaClips() { const p = curPL();
    $('#co-clips').innerHTML = p.c.map((k, i) => { const imp = !!REPL[k + '@' + firma()]; return `<div class="co-clip${i === S.ci && modo !== 'prev' ? ' act' : ''}" data-c="${i}"><canvas data-th="${k}"></canvas><div class="co-cn"><b>${esc(T(CN[k]))}${imp ? ` <em>${esc(T('importado'))}</em>` : ''}</b><small>${esc(nombreClip(p, i, k))} · ${getClip(k).frames.length} ${esc(T('fotogramas'))}</small></div><label class="co-seg"><input type="number" min="3" max="300" value="${secsOf(k)}" data-s="${k}" aria-label="${esc(T('Segundos'))}"> ${T('s')}</label><button type="button" class="tecla co-sw${S.off[k] ? '' : ' on'}" data-o="${k}" aria-pressed="${!S.off[k]}" aria-label="ON"><i class="led"></i></button></div>`; }).join('');
    document.querySelectorAll('[data-th]').forEach(c => thumb(c, c.dataset.th)); nowLabel();
    $('#co-tgt').innerHTML = PL.map(pp => `<optgroup label="${esc(T(pp.n))}">` + pp.c.map(k => `<option value="${k}" ${k === p.c[S.ci] ? 'selected' : ''}>${esc(T(CN[k]))}</option>`).join('') + '</optgroup>').join(''); }
  function prompt() { const idea = $('#co-idea').value || T('Mevi con gorro de Papá Noel saludando y lanzando nieve'), cs = S.cols, rs = S.rows;
    $('#co-prompt').value = `Pixel art sprite sheet for an LED curtain of ${W}x${H} pixels. Exactly ${cs} columns by ${rs} rows of frames (${cs * rs} frames), evenly spaced in a grid with no gaps, borders, numbers or text. Each frame has a ${W}:${H} aspect ratio (${W >= H ? 'landscape' : 'portrait'}) on a pure black background, because black means LED off. Cartoon movie style, Christmas theme: ${idea}. One big, simple subject filling about 80% of the frame, the same design in every frame. Bold, saturated colours, at most 12 colours, flat fills, thick silhouettes readable at very low resolution, no thin lines, no small details, no gradients, no shadows. The frames form a smooth looping animation in reading order, and the last frame leads back into the first.`; }
  function textos() { document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.dataset.t); }); document.documentElement.lang = lang; const bi = $('#co-idioma .cod'); if (bi) bi.textContent = lang.toUpperCase();
    $('#pie-c').innerHTML = window.AVCREDITO ? window.AVCREDITO.html('ADPOSTER', 'v' + VERSION, lang) : 'ADPOSTER v' + VERSION + ' ' + new Date().getFullYear() + ' · mediaservi.com'; }
  function controles() { $('#co-spd').value = S.spd; $('#co-glo').value = S.glo; $('#co-stp').value = S.stp; $('#co-cols').value = S.cols; $('#co-rows').value = S.rows; $('#co-fit').value = S.fit; $('#co-ncol').value = S.ncol; $('#co-sat').value = S.sat; $('#co-thr').value = S.thr; $('#co-idea').value = S.idea || T('Mevi con gorro de Papá Noel saludando y lanzando nieve');
    document.querySelectorAll('#co-modo .tecla').forEach(b => b.classList.toggle('on', b.dataset.m === modo)); }
  function todo() { [W, H] = rejilla(); textos(); controles(); pintaModelo(); pintaTabs(); pintaClips(); prompt(); size(); tick(true); }
  const nuevaRejilla = () => { preview = null; if (modo === 'prev') modo = 'pl'; save(); todo(); if (srcImgs.length) processImport(); };

  $('#co-idioma').addEventListener('click', () => { lang = IDI[(IDI.indexOf(lang) + 1) % IDI.length]; guarda('lang', lang); S.idea = S.idea || ''; todo(); });
  $('#co-marca').addEventListener('change', e => { S.mod = MODELOS.find(m => m.m === e.target.value).id; nuevaRejilla(); });
  $('#co-mod').addEventListener('change', e => { S.mod = e.target.value; nuevaRejilla(); });
  ['pc', 'pf', 'pkb'].forEach(id => $('#co-' + id).addEventListener('change', e => { S[id] = Math.max(0, +e.target.value || 0); if (id !== 'pkb') S[id] = Math.max(4, Math.min(128, S[id] || 20)); nuevaRejilla(); }));
  $('#co-gir').addEventListener('click', () => { S.gir = !S.gir; nuevaRejilla(); });
  $('#co-tabs').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; S.pl = +b.dataset.p; S.ci = 0; if (modo === 'prev') modo = 'pl'; save(); pintaTabs(); pintaClips(); controles(); fi = 0; tick(true); });
  $('#co-clips').addEventListener('click', e => { const sw = e.target.closest('[data-o]'); if (sw) { const k = sw.dataset.o; S.off[k] = !S.off[k]; if (!enabled().length) S.off[k] = false; save(); pintaClips(); return; } if (e.target.closest('input,label')) return; const c = e.target.closest('[data-c]'); if (!c) return; S.ci = +c.dataset.c; if (modo === 'prev') modo = 'clip'; save(); fi = 0; pintaClips(); controles(); tick(true); });
  /* v1.65 · segundos de cada clip entre 3 y 300 (vacío o 0 → 3); al salir del campo se ve el valor que se guarda */
  const segs = v => Math.max(3, Math.min(300, Math.round(+v) || 3));
  $('#co-clips').addEventListener('input', e => { const k = e.target.dataset.s; if (k) { S.secs[k] = segs(e.target.value); save(); } });
  $('#co-clips').addEventListener('change', e => { const k = e.target.dataset.s; if (k) { S.secs[k] = segs(e.target.value); e.target.value = S.secs[k]; save(); } });
  $('#co-modo').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; modo = b.dataset.m; S.modo = modo; save(); controles(); pintaClips(); tick(true); });
  $('#co-play').addEventListener('click', () => { playing = !playing; $('#co-play').textContent = playing ? '❚❚' : '▶'; tick(); });
  const paso = d => { const n = curPL().c.length; S.ci = (S.ci + d + n) % n; if (modo === 'prev') modo = 'clip'; fi = 0; save(); pintaClips(); controles(); tick(true); };
  $('#co-prev').addEventListener('click', () => paso(-1)); $('#co-next').addEventListener('click', () => paso(1));
  $('#co-spd').addEventListener('input', e => { S.spd = +e.target.value; save(); }); $('#co-glo').addEventListener('input', e => { S.glo = +e.target.value; save(); paint(); });
  $('#co-stp').addEventListener('change', e => { S.stp = +e.target.value; save(); });
  ['cols', 'rows'].forEach(id => $('#co-' + id).addEventListener('input', e => { S[id] = Math.max(1, Math.min(16, +e.target.value || 1)); save(); prompt(); }));
  ['fit', 'ncol', 'sat', 'thr'].forEach(id => $('#co-' + id).addEventListener('input', e => { S[id] = id === 'fit' ? e.target.value : +e.target.value; save(); if (srcImgs.length) processImport(); }));
  $('#co-idea').addEventListener('input', e => { S.idea = e.target.value; save(); prompt(); });
  $('#co-file').addEventListener('change', e => { const f = e.target.files[0]; if (f) readFile(f); });
  $('#co-apply').addEventListener('click', () => { if (!impFrames) return; const k = $('#co-tgt').value; REPL[k + '@' + firma()] = { d: impDelay, f: impFrames.map(a => { let s = ''; for (const x of a) s += String.fromCharCode(x); return btoa(s); }) }; saveRepl();
    const pi = PL.findIndex(p => p.c.includes(k)); S.pl = pi; S.ci = PL[pi].c.indexOf(k); modo = 'clip'; save(); pintaTabs(); pintaClips(); controles(); fi = 0; tick(true); });
  $('#co-unapply').addEventListener('click', () => { delete REPL[$('#co-tgt').value + '@' + firma()]; saveRepl(); pintaClips(); tick(true); });
  $('#co-mkgif').addEventListener('click', () => { const c = curClip(), st = S.stp, fr = c.frames.filter((_, i) => i % st === 0); let bytes; try { bytes = gif(fr, c.delay * st); } catch (e) { bytes = gif(quant(fr, 64), c.delay * st); }
    $('#co-gimg').src = URL.createObjectURL(new Blob([bytes], { type: 'image/gif' })); const kb = bytes.length / 1024, lim = limite(), okKb = !lim || kb <= lim, okFr = fr.length <= 30;
    $('#co-gkb').textContent = kb.toFixed(1) + ' KB · ' + fr.length + ' ' + T('fotogramas'); $('#co-gkb').className = 'co-kb ' + (okKb && okFr ? 'ok' : 'mal');
    $('#co-gmsg').textContent = !okKb ? T('Pasa del límite: usa 1:2 o 1:3') : !okFr ? T('Más de 30 fotogramas: la app puede saltarse alguno (usa 1:2)') : T('Cabe en la cortina');
    $('#co-gname').textContent = modo === 'prev' ? '' : T('Nombre') + ': ' + nombreClip(curPL(), S.ci, curPL().c[S.ci]); $('#co-gifout').hidden = false; });
  const copia = (txt, el) => { navigator.clipboard.writeText(txt).then(() => { el.textContent = T('Copiado'); setTimeout(() => el.textContent = '', 1800); }, () => { el.textContent = '✕'; }); };
  $('#co-cpprompt').addEventListener('click', () => copia($('#co-prompt').value, $('#co-ok2')));
  $('#co-cpjson').addEventListener('click', () => { const m = MOD(), [c, f] = rejilla(); copia(JSON.stringify({ cortina: m.m + ' ' + m.n, leds: c + 'x' + f, app: 'ADPOSTER CORTINA v' + VERSION, playlists: PL.map(p => ({ id: p.id, nombre: p.n, bucle: true, clips: p.c.map((k, i) => ({ diy: nombreClip(p, i, k), segundos: secsOf(k), activo: !S.off[k] })) })) }, null, 1), $('#co-ok1')); });
  $('#co-reset').addEventListener('click', () => { S = JSON.parse(JSON.stringify(DEF)); modo = 'pl'; preview = null; save(); todo(); });
  new ResizeObserver(size).observe($('#co-scr'));
  todo();
  /* v1.65 · seta roja de fallos (como en FOTO) y pie que se pone al día cuando el panel trae otro texto */
  try { if (window.AVFALLO) { const fb = window.AVFALLO.boton({ app: 'ADPOSTER CORTINA', version: 'v' + VERSION, idioma: () => lang }); if (fb) $('.cab .der').prepend(fb); } } catch (e) {}
  if (window.AVCREDITO && window.AVCREDITO.alCambiar) window.AVCREDITO.alCambiar(() => { $('#pie-c').innerHTML = window.AVCREDITO.html('ADPOSTER', 'v' + VERSION, lang); });
  window.ADCORTINA = { GEN, gif, getClip, PL, MODELOS, set: id => { S.mod = id; nuevaRejilla(); }, rejilla };
})();
