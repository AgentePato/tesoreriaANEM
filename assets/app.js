/* =====================================================================
   TESORERÍA ANEM · Controlador de gastos
   · Los datos llegan de datos.js (window.ANEM_DATOS).
   · Mientras editas, los cambios se guardan solos en este navegador.
   · «Guardar» los sube a GitHub (reescribe datos.js) si has conectado
     un token; si no, puedes descargar datos.js y subirlo a mano.
   · Las funciones de cálculo son las mismas que las del HTML original.
   ===================================================================== */
(function(){
'use strict';

/* ---------- configuración del repositorio ---------- */
const GH={owner:'AgentePato',repo:'tesoreriaANEM',branch:'main',path:'datos.js'};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const app=$('#app');

if(!window.ANEM_DATOS){app.innerHTML='<div class="card card-b">No se han podido cargar los datos (<code>datos.js</code>).</div>';return}

/* ---------- almacenamiento local ---------- */
const K='anem-tesoreria',LS=K+':borrador',LSUI=K+':ui',LSGH=K+':github',SSV=K+':vista';
const store={
  get(k,s){try{return JSON.parse((s||localStorage).getItem(k)||'null')}catch(e){return null}},
  set(k,v,s){try{(s||localStorage).setItem(k,JSON.stringify(v))}catch(e){}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};

/* ---------- datos ---------- */
let FILE=JSON.parse(JSON.stringify(window.ANEM_DATOS));
let D=JSON.parse(JSON.stringify(FILE));
let baseSaved=FILE.meta.savedAt||0;   // versión de datos.js sobre la que se trabaja
let dirty=false,draftInfo=null,publishedInfo=null;
let conflict=false;
(function(){
  const l=store.get(LS);if(!l||!l.data)return;
  const fileTs=FILE.meta.savedAt||0;
  if(l.published){
    /* ya se subió a GitHub: se usa hasta que la web publique esa versión (o una más nueva) */
    if(fileTs>=(l.data.meta.savedAt||0))store.del(LS);
    else{D=l.data;publishedInfo=l;baseSaved=l.data.meta.savedAt}
    return;
  }
  /* borrador sin subir: nunca se tira solo */
  D=l.data;dirty=true;draftInfo=l;
  baseSaved=l.base!=null?l.base:fileTs;
  conflict=baseSaved!==fileTs;   // alguien ha publicado otra versión desde que empezaste
})();

/* ---------- estado de la vista ---------- */
const UI=store.get(LSUI)||{};
const V=Object.assign({sec:'resumen',ev:'',pk:'recibir',pf:{recibir:'all',hacer:'all'},rep:'jd',col:[],q:''},store.get(SSV,sessionStorage)||{});
V.est=UI.est===true;            // lo estimado va oculto por defecto
V.edit=!!(store.get(SSV,sessionStorage)||{}).edit;
V.q='';
const openDet=new Set();
const saveView=()=>store.set(SSV,{pk:V.pk,pf:V.pf,rep:V.rep,col:V.col,edit:V.edit},sessionStorage);
const saveUI=()=>store.set(LSUI,{est:V.est});
const ED=()=>V.edit, SE=()=>V.est;

/* =====================================================================
   FORMATO (idéntico al original)
   ===================================================================== */
const NF=new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2});
const NP=new Intl.NumberFormat('es-ES',{maximumFractionDigits:0});
const NQ=new Intl.NumberFormat('es-ES',{maximumFractionDigits:5});
function money(v){if(v==null||isNaN(v))return'<span class="z">–</span>';const r=Math.round(v*100)/100;if(r===0)return'<span class="z">–</span>';const s=NF.format(Math.abs(r))+' €';return r<0?`<span class="neg">(${s})</span>`:`<span class="pos">${s}</span>`}
function moneyPlain(v){if(v==null||isNaN(v))return'–';const r=Math.round(v*100)/100;const s=NF.format(Math.abs(r))+' €';return r<0?'('+s+')':s}
const inNum=v=>v==null||v===''?'':String(v).replace('.',',');
function pnum(s){s=String(s==null?'':s).trim().replace(/[\s€]/g,'');if(!s)return null;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if((s.match(/\./g)||[]).length>1)s=s.replace(/\./g,'');const n=Number(s);return isFinite(n)?n:null}
const pct=(x,e)=>{if(e==null||!e||x==null||(x<0)!==(e<0))return'–';return NP.format(x/e*100)+'%'};
const fq=v=>v==null||v===''?'<span class="z">–</span>':NQ.format(v);
/* €/ud con signo (gasto en rojo y entre paréntesis), como en el original */
function fu(v,t){if(v==null||v==='')return fq(v);const sv=t==='g'?-v:v;if(sv===0)return fq(sv);return sv<0?`<span class="neg">(${NQ.format(-sv)})</span>`:`<span class="pos">${NQ.format(sv)}</span>`}
const cap=s=>String(s).toLowerCase().replace(/(^|\s)(\S)/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(De|Del|La|El|Los|Las|Y)\b/g,w=>w.toLowerCase()).replace(/\b(Anem|Enem|Jd|Xxvii)\b/gi,w=>w.toUpperCase());
const fmtDate=ts=>{if(!ts)return'–';const d=new Date(ts);return d.toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})+' a las '+d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})};

/* =====================================================================
   CÁLCULOS (idénticos al original; el signo lo da el tipo de línea t)
   ===================================================================== */
function normD(d){if(!d.e)d.e=[null,null];if(!d.x)d.x=(d.v!=null&&d.v!==0)?[1,d.v]:[null,null];delete d.v;if(d.d==null)d.d='';return d}
function rawAmt(a,t){a=a||[];if(a[0]==null&&a[1]==null)return null;const q=a[0]==null?1:a[0],u=a[1]==null?0:a[1];return(t==='i'?1:-1)*q*u}
const dHas=(d,k)=>{normD(d);return d[k][0]!=null||d[k][1]!=null};
const fromDet=(l,k)=>!!(l.det&&l.det.length&&l.det.some(d=>dHas(d,k)));
function amt(l,k){if(fromDet(l,k)){let s=0;l.det.forEach(d=>{const v=rawAmt(d[k],l.t);if(v!=null)s+=v});return s}return rawAmt(l[k],l.t)}
const lines=ev=>ev.groups.flatMap(g=>g.lines);
const allLines=()=>D.events.flatMap(ev=>ev.groups.flatMap(g=>g.lines.map(l=>({l,g,ev}))));
function sum(arr,k){let s=0,any=false;arr.forEach(l=>{const v=amt(l,k);if(v!=null){s+=v;any=true}});return any?s:null}
const sumT=(arr,k,t)=>sum(arr.filter(l=>l.t===t),k);
const dev=(e,x)=>(e==null&&x==null)?null:(x||0)-(e||0);
function totals(){let e=0,x=0;D.events.forEach(ev=>{e+=sum(lines(ev),'e')||0;x+=sum(lines(ev),'x')||0});return{e,x}}
const evById=id=>D.events.find(e=>e.id===id);
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const openP=arr=>arr.filter(p=>p.s!=='Hecho');
const sumP=arr=>arr.reduce((a,p)=>a+(p.v||0),0);
function findLine(id){for(const ev of D.events)for(const g of ev.groups){const i=g.lines.findIndex(l=>l.id===id);if(i>=0)return{ev,g,l:g.lines[i],i}}return null}
function findGroup(id){for(const ev of D.events){const g=ev.groups.find(x=>x.id===id);if(g)return{ev,g}}return null}

/* Valor de cualquier celda calculada: se identifica con data-c="TIPO:id:campo" */
function cval(key){
  const [k,a,b,c]=key.split(':');
  if(k==='T'){const t=totals();return a==='d'?t.x-t.e:t[a]}
  if(k==='TT'){let s=0;D.events.forEach(ev=>{s+=sumT(lines(ev),a,b)||0});return s}
  if(k==='E'||k==='G'){const L=k==='E'?(evById(a)?lines(evById(a)):[]):((findGroup(a)||{}).g||{lines:[]}).lines;
    if(b==='d')return dev(sum(L,'e'),sum(L,'x'));if(c)return sumT(L,b,c);return sum(L,b)}
  if(k==='L'){const F=findLine(a);if(!F)return null;const e=amt(F.l,'e'),x=amt(F.l,'x');return b==='d'?dev(e,x):b==='e'?e:x}
  if(k==='S'){const F=findLine(a);if(!F||!F.l.det||!F.l.det[+b])return null;const d=normD(F.l.det[+b]),e=rawAmt(d.e,F.l.t),x=rawAmt(d.x,F.l.t);return c==='d'?dev(e,x):c==='e'?e:x}
  if(k==='P'){const arr=D[a];return(a==='hacer'?-1:1)*sumP(openP(arr))}
  if(k==='PN')return sumP(openP(D.recibir))-sumP(openP(D.hacer));
  if(k==='PF'){const t=totals();return t.x+sumP(openP(D.recibir))-sumP(openP(D.hacer))}
  return null;
}
const C=(key,cls)=>`<span${cls?` class="${cls}"`:''} data-c="${key}">${money(cval(key))}</span>`;
function calc(){$$('[data-c]').forEach(n=>{n.innerHTML=money(cval(n.dataset.c))})}

/* =====================================================================
   GUARDADO
   ===================================================================== */
function fmtJSON(v,ind){ind=ind||'';
  const prim=x=>x===null||typeof x!=='object';
  if(prim(v))return JSON.stringify(v).replace(/</g,'\\u003c');
  const n=ind+'  ';
  if(Array.isArray(v)){if(!v.length)return'[]';if(v.every(prim))return'['+v.map(x=>fmtJSON(x)).join(', ')+']';return'[\n'+v.map(x=>n+fmtJSON(x,n)).join(',\n')+'\n'+ind+']'}
  const k=Object.keys(v);if(!k.length)return'{}';
  if(k.every(x=>prim(v[x])||(Array.isArray(v[x])&&v[x].every(prim)))&&k.length<=12)return'{'+k.map(x=>JSON.stringify(x)+': '+fmtJSON(v[x])).join(', ')+'}';
  return'{\n'+k.map(x=>n+JSON.stringify(x)+': '+fmtJSON(v[x],n)).join(',\n')+'\n'+ind+'}'}
const HEAD='/* Datos del controlador de gastos de la ANEM.\n   La web reescribe este archivo cuando pulsas «Guardar en GitHub».\n   Si lo editas a mano, respeta el formato (es JSON). */\n';
const buildDatos=data=>HEAD+'window.ANEM_DATOS = '+fmtJSON(data)+';\n';

function setStatus(){const s=$('#status');if(!s)return;s.textContent=dirty?'● Cambios sin subir':'✓ Todo subido';s.classList.toggle('dirty',dirty)}
let lsT;
const flushDraft=()=>{clearTimeout(lsT);lsT=null;if(dirty)store.set(LS,{ts:Date.now(),data:D,base:baseSaved,published:false})};
function touch(){dirty=true;publishedInfo=null;setStatus();clearTimeout(lsT);lsT=setTimeout(flushDraft,250)}
window.addEventListener('pagehide',flushDraft);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushDraft()});
function download(txt,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}

const ghCfg=()=>store.get(LSGH)||{};
const b64enc=s=>{const b=new TextEncoder().encode(s);let r='';for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)};
const b64dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const ghUrl=()=>`https://api.github.com/repos/${GH.owner}/${GH.repo}/contents/${GH.path}`;
const ghHead=tok=>({Authorization:'Bearer '+tok,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'});
async function ghGet(tok){
  const r=await fetch(ghUrl()+'?ref='+encodeURIComponent(GH.branch)+'&t='+Date.now(),{headers:ghHead(tok),cache:'no-store'});
  if(r.status===401)throw new Error('El token no es válido o ha caducado.');
  if(r.status===403||r.status===404)throw new Error('El token no tiene acceso al repositorio '+GH.repo+' (revisa los permisos «Contents»).');
  if(!r.ok)throw new Error('GitHub respondió '+r.status+'.');
  return r.json();
}
let saving=false;
async function save(){
  if(saving)return;
  const tok=ghCfg().token;if(!tok){dlgSave();return}
  saving=true;const b=$('#bSave');if(b){b.disabled=true;b.textContent='Guardando…'}
  try{
    const cur=await ghGet(tok);
    const m=b64dec(cur.content||'').match(/"savedAt":\s*(\d+)/),remote=m?+m[1]:0;
    if(remote>baseSaved&&!confirm('Alguien ha guardado otra versión de los datos en GitHub después de que empezaras a editar ('+fmtDate(remote)+').\n\nSi sigues, tus datos sustituirán a esa versión. ¿Guardar igualmente?'))return;
    const prev=D.meta.savedAt;D.meta.savedAt=Date.now();
    const r=await fetch(ghUrl(),{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},ghHead(tok)),
      body:JSON.stringify({message:'Actualiza datos de tesorería ('+new Date().toLocaleString('es-ES')+')',content:b64enc(buildDatos(D)),sha:cur.sha,branch:GH.branch})});
    if(!r.ok){D.meta.savedAt=prev;const j=await r.json().catch(()=>({}));throw new Error((j.message||('Error '+r.status))+(r.status===409?' (conflicto: vuelve a intentarlo)':''))}
    baseSaved=D.meta.savedAt;dirty=false;draftInfo=null;conflict=false;clearTimeout(lsT);
    store.set(LS,{ts:D.meta.savedAt,data:D,base:baseSaved,published:true});
    publishedInfo={ts:D.meta.savedAt};
    setStatus();renderChrome();toast('Guardado en GitHub ✓ La web se actualiza en 1-2 minutos.');
  }catch(e){console.error(e);toast('No se pudo guardar: '+e.message,true)}
  finally{saving=false;if(b){b.disabled=false;b.textContent='Guardar'}}
}
function downloadDatos(){download(buildDatos(Object.assign({},D,{meta:Object.assign({},D.meta,{savedAt:Date.now()})})),'datos.js','text/javascript');toast('datos.js descargado')}

/* ---------- avisos ---------- */
function toast(m,err){const t=$('#toast');t.textContent=m;t.classList.toggle('err',!!err);t.style.display='flex';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',err?6000:3200)}
let undoSnap=null;
function toastUndo(m){const t=$('#toast');t.classList.remove('err');t.innerHTML=esc(m)+' <button type="button" id="bUndo">Deshacer</button>';t.style.display='flex';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',6000);
  $('#bUndo').onclick=()=>{if(!undoSnap)return;D=JSON.parse(undoSnap);undoSnap=null;touch();render();t.style.display='none'}}

/* ---------- diálogos ---------- */
function modal(html){$('#modalBody').innerHTML=html;$('#modal').hidden=false;const f=$('#modal input,#modal button');if(f)f.focus()}
function closeModal(){$('#modal').hidden=true}
function dlgSave(){
  modal(`<h2>Guardar los cambios</h2>
  <p>Para que los cambios se vean en la web hay que actualizar el archivo <code>datos.js</code> del repositorio <b>${esc(GH.repo)}</b>. Tienes dos formas:</p>
  <p><b>1 · Automática (recomendada).</b> Conecta este navegador con GitHub una sola vez y a partir de ahí «Guardar» lo sube solo.</p>
  <p><b>2 · A mano.</b> Descarga <code>datos.js</code> y súbelo al repositorio en GitHub (botón <i>Add file › Upload files</i>, sustituyendo el que hay).</p>
  <p class="hint">Mientras tanto, tus cambios no se pierden: están guardados en este navegador.</p>
  <div class="row"><button class="btn" data-dlg="close">Cancelar</button><button class="btn" data-dlg="dl">Descargar datos.js</button><button class="btn pri" data-dlg="gh">Conectar con GitHub</button></div>`);
}
function dlgGH(){
  const c=ghCfg();
  modal(`<h2>Conexión con GitHub</h2>
  ${c.token?`<p class="callout">Este navegador ya está conectado${c.user?' como <b>'+esc(c.user)+'</b>':''}. «Guardar» sube los datos a <code>${esc(GH.owner)}/${esc(GH.repo)}</code>.</p>`:''}
  <p>Hace falta un <b>token</b> de GitHub que solo pueda tocar este repositorio:</p>
  <ol>
    <li>Abre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com › Settings › Fine-grained tokens › Generate new token</a>.</li>
    <li>Ponle un nombre (p. ej. «Tesorería web») y una caducidad.</li>
    <li>En <i>Repository access</i> elige <b>Only select repositories</b> › <b>${esc(GH.repo)}</b>.</li>
    <li>En <i>Permissions › Repository permissions</i> pon <b>Contents: Read and write</b>.</li>
    <li>Pulsa <i>Generate token</i>, cópialo y pégalo aquí.</li>
  </ol>
  <label for="tok">Token</label>
  <input id="tok" class="fld" type="password" placeholder="github_pat_…" autocomplete="off" value="">
  <p class="hint">El token se guarda solo en este navegador (no en el repositorio). No lo hagas en ordenadores compartidos.</p>
  <div class="row">${c.token?'<button class="btn danger" data-dlg="forget">Desconectar</button>':''}<button class="btn" data-dlg="close">Cerrar</button><button class="btn pri" data-dlg="tok">Comprobar y guardar</button></div>`);
}
function dlgHelp(){
  modal(`<h2>Cómo funciona</h2>
  <ul>
    <li><b>Resumen</b>: el dinero a final de año, lo pendiente y cómo va cada partida.</li>
    <li><b>Partidas</b>: el detalle de cada evento. Pulsa una fila con <span class="tag det">▸ desglose</span> para ver de dónde sale el importe.</li>
    <li><b>Pendientes</b>: lo que falta por cobrar y por pagar.</li>
    <li><b>Informes</b>: gastos de Junta Directiva, gráfico por partida y (con «Estimado» activado) las mayores desviaciones.</li>
  </ul>
  <p><span class="neg">(Rojo y entre paréntesis)</span> = gasto · <span class="pos">verde</span> = ingreso. <span class="sigma">Σ</span> = el importe sale de la suma del desglose.</p>
  <p>El interruptor <b>Estimado</b> muestra también lo presupuestado y la desviación.</p>
  <p><b>Editar</b>: los importes se escriben siempre en positivo y el botón <span class="tbtn g">Gasto</span>/<span class="tbtn i">Ingreso</span> decide el signo (si escribes un número negativo en una línea de ingreso, pasa a gasto). Los cambios se guardan solos en este navegador; «Guardar» los sube a la web.</p>
  <div class="row"><button class="btn pri" data-dlg="close">Entendido</button></div>`);
}

/* =====================================================================
   NAVEGACIÓN (por #hash, para que funcione el botón «atrás»)
   ===================================================================== */
function readHash(){
  const [s,sub]=decodeURIComponent(location.hash.replace(/^#/,'')).split('/');
  V.sec=['resumen','partidas','pendientes','informes'].includes(s)?s:'resumen';
  if(V.sec==='partidas')V.ev=evById(sub)?sub:(evById(V.ev)?V.ev:(D.events[0]||{}).id);
  if(V.sec==='pendientes'&&sub)V.pk=sub==='pagar'?'hacer':'recibir';
  if(V.sec==='informes'&&sub)V.rep=['jd','barras','desv'].includes(sub)?sub:'jd';
}
function hashFor(sec,sub){return'#'+sec+(sub?'/'+sub:'')}
function go(sec,sub){const h=hashFor(sec,sub);if(V.q)clearSearch();if(location.hash===h){readHash();render();window.scrollTo({top:0})}else location.hash=h}
window.addEventListener('hashchange',()=>{readHash();if(V.q)clearSearch(true);render();window.scrollTo({top:0})});

/* =====================================================================
   RENDER
   ===================================================================== */
function renderChrome(){
  document.body.classList.toggle('editing',ED());
  $$('.nav a').forEach(a=>a.classList.toggle('on',!V.q&&a.dataset.go===V.sec));
  const es=$('#estSw');es.classList.toggle('on',SE());es.setAttribute('aria-checked',SE());
  const be=$('#bEdit');be.classList.toggle('on',ED());be.querySelector('span').textContent=ED()?'Editando':'Editar';
  $('#editbar').hidden=!ED();
  $('#hTitle').textContent=D.meta.title||'Controlador de gastos ANEM';
  $('#hSub').textContent='Presupuesto '+(D.meta.year||'')+' · Ejecutado a '+(D.meta.fechaEjec||'–');
  $$('[data-meta]').forEach(i=>{if(document.activeElement!==i)i.value=D.meta[i.dataset.meta]||''});
  const np=openP(D.recibir).length+openP(D.hacer).length;$('#nPend').textContent=np||'';
  setStatus();
  const bn=$('#banner');
  if(dirty&&(draftInfo||conflict)){bn.hidden=false;bn.innerHTML=`<span><b>Tienes cambios sin subir</b> hechos en este navegador${draftInfo?' ('+esc(fmtDate(draftInfo.ts))+')':''}. Los estás viendo ahora.${conflict?' <b>Ojo:</b> desde entonces se ha publicado otra versión de los datos; si guardas, la sustituirás.':''}</span><button class="btn sm pri" data-act="bannerSave">Guardar ahora</button><button class="btn sm" data-act="discard">Descartar mis cambios</button>`}
  else if(publishedInfo){bn.hidden=false;bn.innerHTML=`<span>✓ Tus últimos cambios ya están en GitHub. La web pública puede tardar un par de minutos en mostrarlos.</span><button class="btn sm" data-act="hideBanner">Vale</button>`}
  else bn.hidden=true;
  $('#fInfo').textContent='Datos guardados por última vez el '+fmtDate(FILE.meta.savedAt)+' · ANEM · Tesorería';
}
function render(){
  saveView();renderChrome();
  app.innerHTML=V.q?viewSearch():V.sec==='partidas'?viewPartidas():V.sec==='pendientes'?viewPend():V.sec==='informes'?viewInformes():viewResumen();
  document.title=(V.q?'Buscar':{resumen:'Resumen',partidas:'Partidas',pendientes:'Pendientes',informes:'Informes'}[V.sec])+' · Tesorería ANEM';
}

/* ---------- RESUMEN ---------- */
function viewResumen(){
  const se=SE(),nr=openP(D.recibir).length,nh=openP(D.hacer).length;
  let mx=1;D.events.forEach(ev=>{mx=Math.max(mx,Math.abs(sum(lines(ev),'x')||0))});
  let h=`<div class="ph"><div><div class="kick">Tesorería ${esc(D.meta.year)}</div><h1>Resumen</h1></div></div>
  <div class="hero">
    <div class="hero-main">
      <div class="l1">Dinero a final de año · ejecutado</div>
      <div class="v">${C('T:x')}</div>
      <div class="s">Con los movimientos registrados a ${esc(D.meta.fechaEjec)}</div>
      <div class="rows">
        ${se?`<div><span>Estimado (presupuesto)</span><b>${C('T:e')}</b></div><div><span>Desviación (ejecutado − estimado)</span><b>${C('T:d')}</b></div>`:''}
        <div><span>Si se cobra y paga todo lo pendiente</span><b>${C('PF')}</b></div>
      </div>
    </div>
    <div class="tiles">
      <div class="tile g"><span class="l1">Ingresos ejecutados</span><span class="v">${C('TT:x:i')}</span><span class="s">Incluye el sobrante de 2025</span></div>
      <div class="tile r"><span class="l1">Gastos ejecutados</span><span class="v">${C('TT:x:g')}</span><span class="s">Todo lo pagado hasta ahora</span></div>
      <a class="tile g" href="#pendientes/cobrar"><span class="l1">Por cobrar</span><span class="v">${C('P:recibir')}</span><span class="s">${nr} ${nr===1?'cobro abierto':'cobros abiertos'} →</span></a>
      <a class="tile r" href="#pendientes/pagar"><span class="l1">Por pagar</span><span class="v">${C('P:hacer')}</span><span class="s">${nh} ${nh===1?'pago abierto':'pagos abiertos'} →</span></a>
    </div>
  </div>
  <div class="card"><div class="card-h"><h2>Por partida</h2><span class="sp hint">Pulsa una partida para ver su detalle</span></div>
  <div class="tscroll"><table class="t sumt"><thead><tr><th>Partida</th><th class="n">Ingresos</th><th class="n">Gastos</th><th class="n b">Resultado</th>${se?'<th class="n">Estimado</th><th class="n">Desviación</th>':''}<th class="hide-sm">Peso</th></tr></thead><tbody>`;
  D.events.forEach(ev=>{const x=sum(lines(ev),'x');
    h+=`<tr class="ln click" data-goev="${ev.id}"><td><b>${esc(String(ev.num).replace(/\.$/,''))}</b>&nbsp; ${esc(cap(ev.name))}</td><td class="n">${C('E:'+ev.id+':x:i')}</td><td class="n">${C('E:'+ev.id+':x:g')}</td><td class="n b"><b>${C('E:'+ev.id+':x')}</b></td>${se?`<td class="n">${C('E:'+ev.id+':e')}</td><td class="n">${C('E:'+ev.id+':d')}</td>`:''}<td class="hide-sm"><span class="mini-bar" style="width:${Math.round(Math.abs(x||0)/mx*140)}px;background:${(x||0)<0?'var(--red)':'var(--green)'}"></span><span class="go">›</span></td></tr>`});
  h+=`<tr class="fin"><td>DINERO A FINAL DE AÑO</td><td class="n">${C('TT:x:i')}</td><td class="n">${C('TT:x:g')}</td><td class="n b">${C('T:x')}</td>${se?`<td class="n">${C('T:e')}</td><td class="n">${C('T:d')}</td>`:''}<td></td></tr></tbody></table></div></div>`;
  return h;
}

/* ---------- PARTIDAS ---------- */
function plist(){
  return`<nav class="plist no-print" aria-label="Partidas">`+D.events.map(ev=>`<button class="${V.ev===ev.id?'on':''}" data-goev="${ev.id}"><span class="nb">${esc(String(ev.num).replace(/\.$/,''))}</span><span><span class="tx">${esc(cap(ev.name))}</span><span class="am">${C('E:'+ev.id+':x')}</span></span></button>`).join('')+
  (ED()?`<button class="add" data-act="addEv"><span class="nb">+</span><span class="tx">Nueva partida</span></button>`:'')+`</nav>`;
}
function viewPartidas(){
  const ev=evById(V.ev);
  if(!ev)return`<div class="layout">${plist()}<div class="card"><div class="empty">No hay partidas.${ED()?' Pulsa «+ Nueva partida».':''}</div></div></div>`;
  return`<div class="layout">${plist()}<div>${viewEvent(ev)}</div></div>`;
}
function viewEvent(ev){
  const ed=ED(),se=SE(),L=lines(ev),NC=se?10:6;
  const allCol=ev.groups.length&&ev.groups.every(g=>V.col.includes(g.id));
  const withDet=L.filter(l=>l.det&&l.det.length),allOpen=withDet.length&&withDet.every(l=>openDet.has(l.id));
  const idx=D.events.indexOf(ev),prev=D.events[idx-1],next=D.events[idx+1];
  let h=`<div class="ph"><div style="min-width:0;flex:1">
    <div class="kick">Partida ${esc(String(ev.num).replace(/\.$/,''))}</div>
    ${ed?`<div style="display:flex;gap:6px"><input class="in big" style="width:5ch" data-evf="num" value="${esc(ev.num)}" aria-label="Número"><input class="in big" data-evf="name" value="${esc(ev.name)}" aria-label="Nombre de la partida"></div>`:`<h1>${esc(cap(ev.name))}</h1>`}
  </div><div class="acts no-print">
    <button class="btn sm" data-act="${allCol?'expAll':'colAll'}">${allCol?'▾ Desplegar grupos':'▸ Plegar grupos'}</button>
    ${withDet.length?`<button class="btn sm" data-act="${allOpen?'detNone':'detAll'}">${allOpen?'Cerrar desgloses':'Abrir desgloses'}</button>`:''}
    ${ed?`<button class="btn sm" data-act="addG">+ Grupo</button><button class="btn sm danger" data-act="delEv">Eliminar partida</button>`:''}
  </div></div>
  <div class="tiles row">
    <div class="tile g"><span class="l1">Ingresos</span><span class="v">${C('E:'+ev.id+':x:i')}</span>${se?`<span class="s">Estimado ${C('E:'+ev.id+':e:i')}</span>`:''}</div>
    <div class="tile r"><span class="l1">Gastos</span><span class="v">${C('E:'+ev.id+':x:g')}</span>${se?`<span class="s">Estimado ${C('E:'+ev.id+':e:g')}</span>`:''}</div>
    <div class="tile p"><span class="l1">Resultado ejecutado</span><span class="v">${C('E:'+ev.id+':x')}</span>${se?`<span class="s">Estimado ${C('E:'+ev.id+':e')} · desv. ${C('E:'+ev.id+':d')}</span>`:''}</div>
  </div>
  <div class="legend"><span><i style="background:var(--green)"></i>Ingreso</span><span><i style="background:var(--red)"></i>Gasto <span class="neg">(entre paréntesis)</span></span><span><span class="sigma">Σ</span> sale de la suma del desglose</span>${ed?'<span>· Importes siempre en positivo: el signo lo pone Ingreso/Gasto</span>':''}</div>
  <div class="card"><div class="tscroll"><table class="t" data-evid="${ev.id}"><thead>
  ${se?`<tr class="top"><th colspan="2"></th><th colspan="3" class="est">Estimado</th><th colspan="3" class="exe b">Ejecutado</th><th colspan="2"></th></tr>`:''}
  <tr><th>Cód.</th><th>Concepto</th>${se?'<th class="n q">Cant.</th><th class="n u">€/ud</th><th class="n">Importe</th>':''}<th class="n q${se?' b':''}">Cant.</th><th class="n u">€/ud</th><th class="n">${se?'Importe':'Importe ejecutado'}</th>${se?'<th class="n b">Desviación</th>':''}<th></th></tr></thead>`;
  ev.groups.forEach(g=>{
    const c=V.col.includes(g.id);
    h+=`<tbody data-gid="${g.id}"><tr class="gh click" title="${c?'Desplegar':'Plegar'} grupo"><td colspan="2"><span class="chev${c?'':' open'}">▸</span> ${ed?`<input class="in gname" data-gf="name" value="${esc(g.name)}">`:esc(g.name)} <span class="muted" style="font-weight:400;font-size:13px">· ${g.lines.length} ${g.lines.length===1?'línea':'líneas'}</span></td>
    ${se?`<td class="q"></td><td class="u"></td><td class="n">${C('G:'+g.id+':e')}</td>`:''}<td class="q${se?' b':''}"></td><td class="u"></td><td class="n">${C('G:'+g.id+':x')}</td>${se?`<td class="n b">${C('G:'+g.id+':d')}</td>`:''}
    <td class="ac">${ed?`<button class="ib" data-act="addL" title="Añadir línea">+ línea</button><button class="ib del" data-act="delG" title="Eliminar grupo">✕</button>`:''}</td></tr>`;
    if(!c)g.lines.forEach(l=>{h+=lineRow(l,NC)});
    h+='</tbody>';
  });
  h+=`<tbody><tr class="tot"><td colspan="2">TOTAL ${esc(ev.num)} ${esc(ev.name)}</td>${se?`<td class="q"></td><td class="u"></td><td class="n">${C('E:'+ev.id+':e')}</td>`:''}<td class="q${se?' b':''}"></td><td class="u"></td><td class="n">${C('E:'+ev.id+':x')}</td>${se?`<td class="n b">${C('E:'+ev.id+':d')}</td>`:''}<td></td></tr></tbody></table></div></div>`;
  h+=pendOfEvent(ev);
  h+=`<div class="pnav no-print">${prev?`<button class="btn" data-goev="${prev.id}">← ${esc(cap(prev.name))}</button>`:'<span style="flex:1"></span>'}${next?`<button class="btn" data-goev="${next.id}">${esc(cap(next.name))} →</button>`:'<span style="flex:1"></span>'}</div>`;
  return h;
}
function numCell(l,k,i){
  const v=l[k][i];
  if(ED())return`<input class="in num${i===0?' q':''}" inputmode="decimal" data-f="${k}${i}" value="${inNum(v)}" aria-label="${i===0?'Cantidad':'€ por unidad'}">`;
  return`<span class="ro">${i===0?fq(v):fu(v,l.t)}</span>`;
}
function quText(l,k){
  if(fromDet(l,k))return'según desglose';
  const a=l[k]||[];if(a[0]==null&&a[1]==null)return'';
  return fq(a[0])+' × '+fu(a[1],l.t);
}
function lineRow(l,NC){
  const ed=ED(),se=SE(),nd=l.det?l.det.length:0,op=openDet.has(l.id);
  const cell=(k,i)=>fromDet(l,k)?'<span class="sigma" title="Sale de la suma del desglose">Σ</span>':numCell(l,k,i);
  const detTag=nd&&!ed?`<button class="tag det${op?' on':''}" data-act="det" title="${op?'Ocultar':'Ver'} desglose">${op?'▾':'▸'} ${nd} ${nd===1?'movimiento':'movimientos'}</button>`:'';
  const qu=quText(l,'x');
  let h=`<tr class="ln${nd&&!ed?' click':''}" data-lid="${l.id}"><td class="code">${ed?`<input class="in code" data-f="code" value="${esc(l.code)}" aria-label="Código">`:esc(l.code)}</td>
  <td class="nm">${ed?`<div style="display:flex;gap:6px;align-items:center"><button class="tbtn ${l.t}" data-act="type" title="Cambiar entre ingreso y gasto">${l.t==='i'?'Ingreso':'Gasto'}</button><input class="in name" data-f="name" value="${esc(l.name)}" placeholder="Concepto" aria-label="Concepto"></div><input class="in subnote" data-f="note" value="${esc(l.note||'')}" placeholder="+ nota" aria-label="Nota">`
    :`<div><span class="kind ${l.t}" title="${l.t==='i'?'Ingreso':'Gasto'}"></span><span class="nm-t">${esc(l.name)}</span>${l.jd?'<span class="tag jd" title="Gasto de Junta Directiva">JD</span>':''}${detTag}</div>${l.note?`<div class="nm-n">${esc(l.note)}</div>`:''}${qu?`<div class="nm-qu">${qu}</div>`:''}`}</td>
  ${se?`<td class="n q">${cell('e',0)}</td><td class="n u">${cell('e',1)}</td><td class="n">${C('L:'+l.id+':e')}</td>`:''}
  <td class="n q${se?' b':''}">${cell('x',0)}</td><td class="n u">${cell('x',1)}</td><td class="n"><b>${C('L:'+l.id+':x')}</b></td>
  ${se?`<td class="n b">${C('L:'+l.id+':d')}</td>`:''}
  <td class="ac">${ed?`<button class="ib${op?' jd on':''}" data-act="det" title="${op?'Ocultar':'Ver / editar'} desglose">${op?'▾':'▸'} ${nd?'Desglose '+nd:'Desglose'}</button><button class="ib jd${l.jd?' on':''}" data-act="jd" title="Marcar como gasto de Junta Directiva">JD</button><button class="ib del" data-act="delL" title="Eliminar línea">✕</button>`:''}</td></tr>`;
  if(op){
    const det=(l.det||[]).map(normD);
    det.forEach((d,i)=>{
      const nc=(k,j)=>{const v=d[k][j];return ed?`<input class="in num${j===0?' q':''}" inputmode="decimal" data-di="${i}" data-df="${k}${j}" value="${inNum(v)}">`:`<span class="ro">${j===0?fq(v):fu(v,l.t)}</span>`};
      h+=`<tr class="sub" data-det="${l.id}" data-di="${i}"><td class="code">${esc(l.code)}${l.code?'.':''}${i+1}</td>
      <td class="nm">${ed?`<input class="in name" style="font-weight:400" data-di="${i}" data-df="d" value="${esc(d.d)}" placeholder="Concepto del movimiento">`:(d.d?esc(d.d):'<span class="z">sin descripción</span>')}</td>
      ${se?`<td class="n q">${nc('e',0)}</td><td class="n u">${nc('e',1)}</td><td class="n">${C('S:'+l.id+':'+i+':e')}</td>`:''}
      <td class="n q${se?' b':''}">${nc('x',0)}</td><td class="n u">${nc('x',1)}</td><td class="n">${C('S:'+l.id+':'+i+':x')}</td>
      ${se?`<td class="n b">${C('S:'+l.id+':'+i+':d')}</td>`:''}
      <td class="ac">${ed?`<button class="ib del" data-act="delD" data-i="${i}" title="Quitar movimiento">✕</button>`:''}</td></tr>`;
    });
    if(ed)h+=`<tr class="subadd" data-det="${l.id}"><td colspan="${NC}"><button class="btn sm" data-act="addD">+ Añadir movimiento al desglose</button></td></tr>`;
  }
  return h;
}
function pendOfEvent(ev){
  const r=D.recibir.filter(p=>p.ev===ev.id),hh=D.hacer.filter(p=>p.ev===ev.id);
  if(!r.length&&!hh.length)return'';
  const row=(p,sg)=>`<tr class="ln"><td><b>${esc(p.c)}</b><div class="pend-w">${esc(p.w)}</div></td><td>${sg>0?'Por cobrar':'Por pagar'}</td><td class="n"><b>${money(sg*(p.v||0))}</b></td><td><span class="st st-${esc((p.s||'').split(' ')[0])}">${esc(p.s)}</span></td><td class="muted" style="font-size:13.5px">${esc(p.n)}</td></tr>`;
  return`<div class="card"><div class="card-h"><h3>Pendiente en esta partida</h3><span class="sp"><a class="btn sm" href="#pendientes/${hh.length&&!r.length?'pagar':'cobrar'}">Ver todos los pendientes →</a></span></div><div class="tscroll"><table class="t"><thead><tr><th>Concepto</th><th>Tipo</th><th class="n">Importe</th><th>Estado</th><th>Notas</th></tr></thead><tbody>${r.map(p=>row(p,1)).join('')}${hh.map(p=>row(p,-1)).join('')}</tbody></table></div></div>`;
}

/* ---------- PENDIENTES ---------- */
function viewPend(){
  const k=V.pk==='hacer'?'hacer':'recibir',isH=k==='hacer',arr=D[k],F=V.pf[k]||'all',ed=ED(),sg=isH?-1:1;
  const nr=openP(D.recibir).length,nh=openP(D.hacer).length;
  let h=`<div class="ph"><div><div class="kick">Tesorería ${esc(D.meta.year)}</div><h1>Pendientes</h1></div></div>
  <div class="tiles row">
    <a class="tile g" href="#pendientes/cobrar"><span class="l1">Por cobrar</span><span class="v">${C('P:recibir')}</span><span class="s">${nr} abiertos</span></a>
    <a class="tile r" href="#pendientes/pagar"><span class="l1">Por pagar</span><span class="v">${C('P:hacer')}</span><span class="s">${nh} abiertos</span></a>
    <div class="tile p"><span class="l1">Neto pendiente</span><span class="v">${C('PN')}</span><span class="s">Cobros − pagos abiertos</span></div>
    <div class="tile"><span class="l1">Dinero a final de año si se cierra todo</span><span class="v">${C('PF')}</span><span class="s">Ejecutado + neto pendiente</span></div>
  </div>
  <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:14px">
    <div class="seg" role="tablist"><button class="${!isH?'on':''}" data-pk="recibir">Por cobrar<span class="badge">${nr||''}</span></button><button class="${isH?'on':''}" data-pk="hacer">Por pagar<span class="badge">${nh||''}</span></button></div>
    <div class="chips">${['all','Pendiente','Por confirmar','Hecho'].map(s=>`<button class="chip${F===s?' on':''}" data-pf="${s}">${s==='all'?'Todos':s}</button>`).join('')}</div>
    ${ed?`<button class="btn sm pri" data-act="addP" style="margin-left:auto">+ Añadir ${isH?'pago':'cobro'}</button>`:''}
  </div>
  <div class="card"><div class="tscroll"><table class="t"><thead><tr><th>Concepto</th><th>${isH?'A quién':'De quién'}</th><th>Partida</th><th class="n">Importe</th><th>Fecha límite</th><th>Estado</th><th>Notas</th>${ed?'<th></th>':''}</tr></thead><tbody>`;
  const rows=arr.filter(p=>F==='all'||p.s===F);
  if(!rows.length)h+=`<tr><td colspan="8"><div class="empty">No hay nada aquí.${ed?' Pulsa «+ Añadir».':''}</div></td></tr>`;
  rows.forEach(p=>{const evn=evById(p.ev);
    if(ed)h+=`<tr class="ln" data-pid="${p.id}"><td><input class="in" style="min-width:220px;font-weight:600" data-pf2="c" value="${esc(p.c)}" placeholder="Concepto"></td><td><input class="in" style="min-width:140px" data-pf2="w" value="${esc(p.w)}" placeholder="Quién"></td>
    <td><select class="in" data-pf2="ev"><option value="">—</option>${D.events.map(ev=>`<option value="${ev.id}"${ev.id===p.ev?' selected':''}>${esc(ev.num+' '+cap(ev.name))}</option>`).join('')}</select></td>
    <td class="n"><input class="in num ${isH?'neg':'pos'}" inputmode="decimal" style="width:100px;font-weight:700" data-pf2="v" value="${inNum(p.v)}" title="En positivo"></td>
    <td><input class="in" style="width:11ch" data-pf2="f" value="${esc(p.f)}" placeholder="dd/mm/aaaa"></td>
    <td><select class="in st st-${esc((p.s||'').split(' ')[0])}" data-pf2="s">${['Pendiente','Por confirmar','Hecho'].map(s=>`<option${s===p.s?' selected':''}>${s}</option>`).join('')}</select></td>
    <td><input class="in" style="min-width:200px;font-size:13.5px" data-pf2="n" value="${esc(p.n)}" placeholder="—"></td><td class="ac"><button class="ib del" data-act="delP" title="Eliminar">✕</button></td></tr>`;
    else h+=`<tr class="ln"><td><b>${esc(p.c)}</b></td><td>${esc(p.w)}</td><td class="muted">${evn?`<a href="#partidas/${evn.id}">${esc(evn.num+' '+cap(evn.name))}</a>`:'–'}</td><td class="n"><b>${money(sg*(p.v||0))}</b></td><td>${p.f?esc(p.f):'<span class="z">–</span>'}</td><td><span class="st st-${esc((p.s||'').split(' ')[0])}">${esc(p.s)}</span></td><td class="muted" style="font-size:13.5px">${esc(p.n)}</td></tr>`;
  });
  h+=`<tr class="tot"><td colspan="3">TOTAL ABIERTO (sin «Hecho»)</td><td class="n">${C('P:'+k)}</td><td colspan="${ed?4:3}"></td></tr></tbody></table></div></div>`;
  return h;
}

/* ---------- INFORMES ---------- */
function viewInformes(){
  const se=SE();if(!se&&V.rep==='desv')V.rep='jd';
  const tabs=[['jd','Gastos de Junta Directiva'],['barras',se?'Estimado vs ejecutado':'Resultado por partida'],['desv','Mayores desviaciones']];
  let h=`<div class="ph"><div><div class="kick">Tesorería ${esc(D.meta.year)}</div><h1>Informes</h1></div></div>
  <div class="chips no-print" style="margin-bottom:16px">${tabs.map(([k,t])=>k==='desv'&&!se?`<button class="chip" data-act="needEst" title="Activa «Estimado» para ver este informe">${t} <span class="muted">· requiere Estimado</span></button>`:`<a class="chip${V.rep===k?' on':''}" href="#informes/${k}" style="text-decoration:none">${t}</a>`).join('')}</div>`;
  return h+(V.rep==='barras'?repBars():V.rep==='desv'?repDev():repJD());
}
function repJD(){
  const se=SE(),rows=allLines().filter(r=>r.l.jd);
  const E=rows.reduce((a,r)=>a+(amt(r.l,'e')||0),0),X=rows.reduce((a,r)=>a+(amt(r.l,'x')||0),0);
  let h=`<div class="tiles row">${se?`<div class="tile"><span class="l1">Gasto JD · estimado</span><span class="v">${money(E)}</span></div>`:''}<div class="tile p"><span class="l1">Gasto JD · ejecutado</span><span class="v">${money(X)}</span><span class="s">A ${esc(D.meta.fechaEjec)}</span></div>${se?`<div class="tile"><span class="l1">Desviación</span><span class="v">${money(X-E)}</span></div>`:''}</div>`;
  h+=`<div class="card"><div class="card-h"><h2>Desglose de gastos de Junta Directiva</h2><span class="sp hint">Líneas marcadas como <span class="tag jd" style="margin:0">JD</span></span></div><div class="tscroll"><table class="t"><thead><tr><th>Concepto</th>${se?'<th class="n">Estimado</th>':''}<th class="n">Ejecutado</th>${se?'<th class="n">Desviación</th>':''}<th>Desglose del ejecutado</th></tr></thead>`;
  D.events.forEach(ev=>{const r=rows.filter(x=>x.ev===ev);if(!r.length)return;const e=r.reduce((a,x)=>a+(amt(x.l,'e')||0),0),x=r.reduce((a,y)=>a+(amt(y.l,'x')||0),0);
    h+=`<tbody><tr class="gh click" data-goev="${ev.id}"><td>${esc(ev.num)} ${esc(ev.name)} <span class="go">›</span></td>${se?`<td class="n">${money(e)}</td>`:''}<td class="n">${money(x)}</td>${se?`<td class="n">${money(x-e)}</td>`:''}<td></td></tr>`;
    r.forEach(({l,g})=>{h+=`<tr class="ln"><td style="padding-left:22px">${esc(l.code)} ${esc(l.name)} <span class="muted" style="font-size:12.5px">· ${esc(g.name)}</span></td>${se?`<td class="n">${money(amt(l,'e'))}</td>`:''}<td class="n">${money(amt(l,'x'))}</td>${se?`<td class="n">${money(dev(amt(l,'e'),amt(l,'x')))}</td>`:''}<td style="font-size:13.5px">${l.det&&l.det.length?l.det.map(d=>`${money(rawAmt(normD(d).x,l.t))} <span class="muted">${esc(d.d||'sin descripción')}</span>`).join('<br>'):(l.note?'<span class="muted">'+esc(l.note)+'</span>':'<span class="z">–</span>')}</td></tr>`});
    h+='</tbody>'});
  h+=`<tbody><tr class="tot"><td>TOTAL JD</td>${se?`<td class="n">${money(E)}</td>`:''}<td class="n">${money(X)}</td>${se?`<td class="n">${money(X-E)}</td>`:''}<td></td></tr></tbody></table></div></div>`;
  return h;
}
function repBars(){
  const se=SE(),ev=D.events.map(e=>({id:e.id,n:e.num+' '+cap(e.name),e:sum(lines(e),'e')||0,x:sum(lines(e),'x')||0}));
  const mx=Math.max(1,...ev.flatMap(r=>se?[Math.abs(r.e),Math.abs(r.x)]:[Math.abs(r.x)]));
  const bar=(v,col)=>{const w=(Math.abs(v)/mx*100).toFixed(2)+'%';return`<div class="hb-bar"><div class="l">${v<0?`<span style="width:${w};background:${col}"></span>`:''}</div><div class="r">${v>0?`<span style="width:${w};background:${col}"></span>`:''}</div></div>`};
  let h=`<div class="card"><div class="card-h"><h2>${se?'Estimado vs ejecutado':'Resultado ejecutado'} por partida (neto)</h2><span class="sp hint">Izquierda: pierde dinero · derecha: gana dinero</span></div><div class="hbars">`;
  ev.forEach(r=>{h+=`<div class="hb click" data-goev="${r.id}"><div class="hb-n">${esc(r.n)}</div><div class="hb-c">${se?bar(r.e,'#8c98b5'):''}${bar(r.x,r.x<0?'#b30000':'#087C45')}</div><div class="hb-v"><b>${money(r.x)}</b>${se?`<small>est. ${moneyPlain(r.e)}</small>`:''}</div></div>`});
  h+=`</div><div class="bar-legend">${se?'<span><i style="background:#8c98b5"></i>Estimado</span>':''}<span><i style="background:#087C45"></i>Ejecutado positivo</span><span><i style="background:#b30000"></i>Ejecutado negativo</span></div></div>`;
  return h;
}
function repDev(){
  const r=allLines().map(o=>Object.assign(o,{e:amt(o.l,'e'),x:amt(o.l,'x')})).map(o=>Object.assign(o,{d:dev(o.e,o.x)})).filter(o=>o.d!=null&&Math.abs(o.d)>0.005).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,15);
  return`<div class="card"><div class="card-h"><h2>Las 15 mayores desviaciones (ejecutado − estimado)</h2></div><div class="tscroll"><table class="t"><thead><tr><th>Partida</th><th>Concepto</th><th class="n">Estimado</th><th class="n">Ejecutado</th><th class="n">Desviación</th><th class="n">% ejec.</th><th>Notas</th></tr></thead><tbody>`+
  r.map(o=>`<tr class="ln click" data-goev="${o.ev.id}" data-golid="${o.l.id}"><td>${esc(o.ev.num)} ${esc(cap(o.ev.name))}</td><td>${esc(o.l.code)} ${esc(o.l.name)}</td><td class="n">${money(o.e)}</td><td class="n">${money(o.x)}</td><td class="n"><b>${money(o.d)}</b></td><td class="n muted">${pct(o.x,o.e)}</td><td class="muted" style="font-size:13px">${esc(o.l.note||'')}</td></tr>`).join('')+
  `</tbody></table></div><p class="note">Ojo: una desviación negativa en un gasto que aún no se ha pagado no es ahorro; puede estar pendiente (míralo en <a href="#pendientes/pagar">Pendientes › Por pagar</a>).</p></div>`;
}

/* ---------- BÚSQUEDA ---------- */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function mark(s,q){s=String(s||'');const n=norm(s),i=n.indexOf(q);if(!q||i<0)return esc(s);return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))}
function viewSearch(){
  const q=norm(V.q.trim());
  const L=allLines().map(o=>{const dm=(o.l.det||[]).filter(d=>norm(d.d).includes(q));return Object.assign({},o,{dm})}).filter(o=>norm(o.l.name).includes(q)||norm(o.l.note).includes(q)||norm(o.l.code).startsWith(q)||norm(o.g.name).includes(q)||norm(o.ev.name).includes(q)||o.dm.length);
  const P=[...D.recibir.map(p=>({p,k:'recibir'})),...D.hacer.map(p=>({p,k:'hacer'}))].filter(({p})=>[p.c,p.w,p.n].some(s=>norm(s).includes(q)));
  let h=`<div class="ph"><div><div class="kick">Búsqueda</div><h1>«${esc(V.q.trim())}»</h1></div><div class="acts"><button class="btn sm" data-act="clearQ">✕ Quitar búsqueda</button></div></div>`;
  if(!L.length&&!P.length)return h+`<div class="card"><div class="empty">No hay nada que coincida. Prueba con otra palabra (concepto, persona, empresa, nota…).</div></div>`;
  if(L.length){
    h+=`<div class="card"><div class="card-h"><h2>Líneas de partidas</h2><span class="sp hint">${L.length} ${L.length===1?'resultado':'resultados'} · pulsa para abrir</span></div><div class="tscroll"><table class="t"><thead><tr><th>Concepto</th><th>Partida</th><th class="n">Ejecutado</th></tr></thead><tbody>`;
    L.forEach(o=>{h+=`<tr class="ln click" data-goev="${o.ev.id}" data-golid="${o.l.id}"${o.dm.length?' data-godet="1"':''}><td><span class="kind ${o.l.t}" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px"></span><b>${mark(o.l.name,q)}</b>${o.l.jd?'<span class="tag jd">JD</span>':''}${o.l.note?`<div class="nm-n">${mark(o.l.note,q)}</div>`:''}${o.dm.map(d=>`<div class="nm-n" style="font-style:normal">↳ ${mark(d.d,q)} · ${money(rawAmt(normD(d).x,o.l.t))}</div>`).join('')}</td><td class="res-ev">${esc(o.ev.num)} ${mark(cap(o.ev.name),q)}<br>${esc(o.l.code)} · ${mark(o.g.name,q)}</td><td class="n"><b>${money(amt(o.l,'x'))}</b></td></tr>`});
    h+='</tbody></table></div></div>';
  }
  if(P.length){
    h+=`<div class="card"><div class="card-h"><h2>Pendientes</h2></div><div class="tscroll"><table class="t"><tbody>`;
    P.forEach(({p,k})=>{h+=`<tr class="ln click" data-gopk="${k}"><td><b>${mark(p.c,q)}</b><div class="pend-w">${mark(p.w,q)}${p.n?' · '+mark(p.n,q):''}</div></td><td>${k==='hacer'?'Por pagar':'Por cobrar'}</td><td class="n"><b>${money((k==='hacer'?-1:1)*(p.v||0))}</b></td><td><span class="st st-${esc((p.s||'').split(' ')[0])}">${esc(p.s)}</span></td></tr>`});
    h+='</tbody></table></div></div>';
  }
  return h;
}
function clearSearch(silent){V.q='';$('#q').value='';if(!silent)render()}

/* ---------- CSV (mismas cifras que el original) ---------- */
function exportCsv(){
  const n=v=>v==null?'':String(Math.round(v*100)/100).replace('.',','),q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';
  const su=(v,t)=>v==null?null:(t==='g'?-v:v);
  const rows=[['Partida','Grupo','Código','Concepto','Est. cantidad','Est. €/ud','Estimado','Ejec. cantidad','Ejec. €/ud','Ejecutado','Desviación','Notas'].map(q).join(';')];
  allLines().forEach(({l,g,ev})=>{const e=amt(l,'e'),x=amt(l,'x');rows.push([q(ev.num+' '+ev.name),q(g.name),q(l.code),q(l.name),n(l.e[0]),n(su(l.e[1],l.t)),n(e),n(l.x[0]),n(su(l.x[1],l.t)),n(x),n(dev(e,x)),q(l.note)].join(';'))});
  const t=totals();rows.push('');rows.push([q('DINERO A FINAL DE AÑO'),'','','','','',n(t.e),'','',n(t.x),n(t.x-t.e),''].join(';'));
  rows.push('');rows.push(q('PENDIENTE DE COBRAR'));D.recibir.forEach(p=>rows.push([q(p.c),q(p.w),q((evById(p.ev)||{}).name||''),n(p.v),q(p.f),q(p.s),q(p.n)].join(';')));
  rows.push('');rows.push(q('PENDIENTE DE PAGAR'));D.hacer.forEach(p=>rows.push([q(p.c),q(p.w),q((evById(p.ev)||{}).name||''),n(-p.v),q(p.f),q(p.s),q(p.n)].join(';')));
  download('﻿'+rows.join('\r\n'),'ANEM_'+D.meta.year+'_gastos.csv','text/csv;charset=utf-8');
}

/* =====================================================================
   EDICIÓN
   ===================================================================== */
let srT;
function later(fn,ms){clearTimeout(srT);srT=setTimeout(fn,ms||350)}
function keepFocus(fn){const a=document.activeElement;let sel=null;
  if(a&&a.matches('.in')){const tr=a.closest('[data-lid],[data-det],[data-pid]'),attrs=['data-f','data-df','data-pf2','data-evf','data-gf','data-meta'].filter(x=>a.hasAttribute(x)).map(x=>`[${x}="${a.getAttribute(x)}"]`).join('');
    sel=tr?(tr.dataset.lid?`tr[data-lid="${tr.dataset.lid}"] `:tr.dataset.pid?`tr[data-pid="${tr.dataset.pid}"] `:`tr.sub[data-det="${tr.dataset.det}"][data-di="${tr.dataset.di}"] `)+attrs+(a.dataset.di!=null&&!tr.dataset.di?`[data-di="${a.dataset.di}"]`:''):attrs}
  fn();if(sel){const n=$(sel);if(n){n.focus();if(n.setSelectionRange&&n.type==='text')try{n.setSelectionRange(n.value.length,n.value.length)}catch(e){}}}}
/* Número escrito en una línea: siempre se guarda en positivo; si es negativo en un ingreso, la línea pasa a gasto */
function numIn(l,raw,isUnit){const v=pnum(raw);if(v==null)return null;
  if(v<0&&isUnit&&l.t==='i'){l.t='g';toast('Importe negativo: la línea «'+(l.name||'sin nombre')+'» se ha marcado como gasto');later(()=>keepFocus(render),50)}
  return Math.abs(v)}
function onEdit(t){
  if(t.dataset.meta){D.meta[t.dataset.meta]=t.value;touch();renderChrome();return}
  const tr=t.closest('[data-lid],[data-det],[data-pid]'),gb=t.closest('[data-gid]');
  if(t.dataset.evf){const ev=evById(V.ev);ev[t.dataset.evf]=t.value;touch();return}
  if(t.dataset.gf&&gb){const F=findGroup(gb.dataset.gid);if(F){F.g.name=t.value;touch()}return}
  if(tr&&tr.dataset.lid&&t.dataset.f){const {l}=findLine(tr.dataset.lid),f=t.dataset.f;
    if(/^[ex][01]$/.test(f))l[f[0]][+f[1]]=numIn(l,t.value,f[1]==='1');else l[f]=t.value;touch();calc();return}
  if(tr&&tr.dataset.det&&t.dataset.df){const {l}=findLine(tr.dataset.det),d=normD(l.det[+t.dataset.di]),df=t.dataset.df;
    if(df==='d')d.d=t.value;else{const was=[fromDet(l,'e'),fromDet(l,'x')];d[df[0]][+df[1]]=numIn(l,t.value,df[1]==='1');if(was[0]!==fromDet(l,'e')||was[1]!==fromDet(l,'x')){touch();later(()=>keepFocus(render),400);return}}
    touch();calc();return}
  if(tr&&tr.dataset.pid&&t.dataset.pf2){const arr=D[V.pk],p=arr.find(x=>x.id===tr.dataset.pid),f=t.dataset.pf2;
    if(f==='v'){const v=pnum(t.value);p.v=v==null?0:Math.abs(v)}else p[f]=t.value;touch();calc();if(t.tagName==='SELECT')later(()=>keepFocus(render),250);return}
}
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){V.q=t.value;if(!t.value.trim()){V.q='';}render();return}if(t.matches('.in'))onEdit(t)});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('select.in'))onEdit(t);else if(t.dataset.evf)render()});
document.addEventListener('focusout',e=>{const t=e.target;if(t.matches('.in.num')){const v=pnum(t.value);t.value=inNum(v==null?null:Math.abs(v));if(t.dataset.pf2==='v')later(()=>keepFocus(render),200)}});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();if(ED()||dirty)save();return}
  if(e.key==='Escape'){if(!$('#modal').hidden){closeModal();return}if(!$('#menu').hidden){$('#menu').hidden=true;return}if(V.q){clearSearch();$('#q').blur();return}}
  if(e.key==='Enter'&&e.target.matches('input.in')){e.preventDefault();e.target.blur()}
  if(e.key==='Enter'&&e.target.id==='tok'){e.preventDefault();$('[data-dlg="tok"]').click()}
  if(e.key==='/'&&!e.target.matches('input,select,textarea')){e.preventDefault();$('#q').focus()}
});

/* ---------- clics ---------- */
function gotoLine(evId,lid,openD){
  V.q='';$('#q').value='';
  const F=findLine(lid);if(F){V.col=V.col.filter(x=>x!==F.g.id);if(openD)openDet.add(lid)}
  const h=hashFor('partidas',evId);
  if(location.hash!==h){history.pushState(null,'',h)}readHash();render();
  const tr=$(`tr[data-lid="${lid}"]`);if(tr){tr.scrollIntoView({block:'center'});tr.classList.add('hl');setTimeout(()=>tr.classList.remove('hl'),2300)}
}
document.addEventListener('click',async e=>{
  const T=e.target;
  /* menú */
  if(T.closest('#bMore')){const m=$('#menu');m.hidden=!m.hidden;$('#bMore').setAttribute('aria-expanded',!m.hidden);return}
  if(!T.closest('#menu'))$('#menu').hidden=true;
  const mi=T.closest('[data-menu]');if(mi){$('#menu').hidden=true;const a=mi.dataset.menu;
    if(a==='csv')exportCsv();else if(a==='print')window.print();else if(a==='dl')downloadDatos();else if(a==='gh')dlgGH();else if(a==='help')dlgHelp();return}
  /* diálogos */
  if(T===$('#modal')){closeModal();return}
  const dg=T.closest('[data-dlg]');if(dg){const a=dg.dataset.dlg;
    if(a==='close')closeModal();
    else if(a==='dl'){closeModal();downloadDatos()}
    else if(a==='gh')dlgGH();
    else if(a==='forget'){store.set(LSGH,{});closeModal();toast('Este navegador ya no está conectado con GitHub')}
    else if(a==='tok'){const tok=$('#tok').value.trim();if(!tok){$('#tok').focus();return}dg.disabled=true;dg.textContent='Comprobando…';
      try{await ghGet(tok);let user='';try{const u=await fetch('https://api.github.com/user',{headers:ghHead(tok)});if(u.ok)user=(await u.json()).login}catch(x){}
        store.set(LSGH,{token:tok,user});closeModal();toast('Conectado con GitHub ✓'+(dirty?' Ya puedes pulsar «Guardar».':''))}
      catch(err){toast(err.message,true);dg.disabled=false;dg.textContent='Comprobar y guardar'}}
    return}
  /* navegación */
  const ng=T.closest('[data-go]');if(ng){e.preventDefault();go(ng.dataset.go);return}
  if(T.closest('a[href^="#"]'))return;
  const gl=T.closest('[data-golid]');if(gl&&!T.closest('input,select')){gotoLine(gl.dataset.goev,gl.dataset.golid,!!gl.dataset.godet);return}
  const gk=T.closest('[data-gopk]');if(gk){go('pendientes',gk.dataset.gopk==='hacer'?'pagar':'cobrar');return}
  const ge=T.closest('[data-goev]');if(ge&&!T.closest('input,select')){go('partidas',ge.dataset.goev);return}
  const pk=T.closest('[data-pk]');if(pk){go('pendientes',pk.dataset.pk==='hacer'?'pagar':'cobrar');return}
  const pf=T.closest('[data-pf]');if(pf){V.pf[V.pk]=pf.dataset.pf;render();return}
  /* plegar grupo (clic en su cabecera) */
  const gh=T.closest('tr.gh');if(gh&&gh.closest('[data-gid]')&&!T.closest('input,button')){const id=gh.closest('[data-gid]').dataset.gid;V.col=V.col.includes(id)?V.col.filter(x=>x!==id):V.col.concat(id);render();return}
  /* abrir desglose al pulsar la fila (modo ver) */
  const ln=T.closest('tr.ln[data-lid]');if(ln&&!ED()&&!T.closest('button,a')){const F=findLine(ln.dataset.lid);if(F&&F.l.det&&F.l.det.length){openDet.has(F.l.id)?openDet.delete(F.l.id):openDet.add(F.l.id);render()}return}
  /* botones */
  if(T.closest('#estSw')){V.est=!SE();saveUI();render();return}
  if(T.closest('#bEdit')){V.edit=!ED();if(!V.edit)openDet.clear();render();if(V.edit&&V.sec==='resumen')toast('Modo edición: ve a «Partidas» o «Pendientes» para cambiar datos');return}
  if(T.closest('#bDone')){V.edit=false;openDet.clear();render();if(dirty)toast('Ojo: hay cambios sin subir (están guardados en este navegador)');return}
  if(T.closest('#bSave')){save();return}
  const b=T.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='bannerSave'){save();return}
  if(a==='discard'){if(!confirm('¿Descartar los cambios de este navegador y volver a los datos publicados?'))return;dirty=false;clearTimeout(lsT);store.del(LS);location.reload();return}
  if(a==='hideBanner'){publishedInfo=null;renderChrome();return}
  if(a==='clearQ'){clearSearch();return}
  if(a==='needEst'){V.est=true;saveUI();V.rep='desv';location.hash='#informes/desv';render();return}
  const ev=evById(V.ev);
  if(a==='colAll'||a==='expAll'){const ids=ev.groups.map(g=>g.id);V.col=V.col.filter(x=>!ids.includes(x));if(a==='colAll')V.col=V.col.concat(ids);render();return}
  if(a==='detAll'||a==='detNone'){lines(ev).forEach(l=>{if(l.det&&l.det.length){a==='detAll'?openDet.add(l.id):openDet.delete(l.id)}});if(a==='detAll')V.col=V.col.filter(x=>!ev.groups.some(g=>g.id===x));render();return}
  const tr=b.closest('[data-lid],[data-det],[data-pid]'),gb=b.closest('[data-gid]');
  const lid=tr&&(tr.dataset.lid||tr.dataset.det),F=lid?findLine(lid):null;
  if(a==='det'){openDet.has(lid)?openDet.delete(lid):openDet.add(lid);render();return}
  if(!ED())return;
  if(/^del/.test(a)&&a!=='delD'){
    const what={delL:'la línea «'+((F&&F.l.name)||'sin nombre')+'»',delG:'el grupo y todas sus líneas',delEv:'la partida «'+(ev&&ev.name)+'» entera',delP:'este pendiente'}[a];
    if((a==='delG'||a==='delEv')&&!confirm('¿Eliminar '+what+'?'))return;
    undoSnap=JSON.stringify(D)}
  switch(a){
    case 'type':F.l.t=F.l.t==='i'?'g':'i';break;
    case 'jd':F.l.jd=!F.l.jd;break;
    case 'addD':(F.l.det=F.l.det||[]).push({d:'',e:[null,null],x:[null,null]});openDet.add(lid);break;
    case 'delD':F.l.det.splice(+b.dataset.i,1);break;
    case 'delL':F.g.lines.splice(F.i,1);break;
    case 'addL':{const g=ev.groups.find(x=>x.id===gb.dataset.gid);g.lines.push({id:uid('l'),code:'',name:'',t:'g',e:[null,null],x:[null,null],note:''});V.col=V.col.filter(x=>x!==g.id);break}
    case 'delG':{const gi=ev.groups.findIndex(x=>x.id===gb.dataset.gid);ev.groups.splice(gi,1);break}
    case 'addG':ev.groups.push({id:uid('g'),name:'Nuevo grupo',lines:[{id:uid('l'),code:'',name:'Nueva línea',t:'g',e:[null,null],x:[null,null],note:''}]});break;
    case 'addEv':{const id=uid('e');D.events.push({id,num:(D.events.length+1)+'.',name:'NUEVA PARTIDA',groups:[{id:uid('g'),name:'Gastos',lines:[{id:uid('l'),code:'',name:'Nueva línea',t:'g',e:[null,null],x:[null,null],note:''}]}]});touch();go('partidas',id);return}
    case 'delEv':D.events=D.events.filter(x=>x!==ev);touch();toastUndo('Partida eliminada');go('partidas',(D.events[0]||{}).id);return;
    case 'addP':D[V.pk].unshift({id:uid('p'),c:'',w:'',ev:'',v:0,f:'',s:'Pendiente',n:''});V.pf[V.pk]='all';break;
    case 'delP':{const arr=D[V.pk],i=arr.findIndex(x=>x.id===tr.dataset.pid);arr.splice(i,1);break}
    default:return;
  }
  touch();render();
  if(a==='addL'||a==='addG'||a==='addP'){const n=a==='addP'?$('tr[data-pid] [data-pf2="c"]'):[...$$('tr.ln[data-lid] [data-f="name"]')].pop();if(n&&a!=='addG')n.focus()}
  if(/^del/.test(a)&&a!=='delD')toastUndo('Eliminado');
});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
window.addEventListener('beforeunload',e=>{if(dirty&&ED()){e.preventDefault();e.returnValue=''}});

/* acceso para pruebas */
window.ANEM_APP={buildDatos:()=>buildDatos(D),totals,amt,cval};

/* =====================================================================
   SINCRONIZACIÓN AUTOMÁTICA
   Cada minuto (y al volver a la pestaña) mira si hay una versión más
   nueva de datos.js publicada y, si no tienes cambios sin subir, la carga.
   ===================================================================== */
let syncing=false;
async function sync(){
  if(syncing||location.protocol==='file:'||document.visibilityState==='hidden')return;
  syncing=true;
  try{
    const r=await fetch('datos.js?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const txt=await r.text(),i=txt.indexOf('=');if(i<0)return;
    const nd=JSON.parse(txt.slice(i+1).trim().replace(/;\s*$/,''));
    const ts=nd.meta&&nd.meta.savedAt||0;
    if(ts<=(FILE.meta.savedAt||0))return;          // nada nuevo
    if(dirty){FILE=nd;if(ts>baseSaved){conflict=true;renderChrome()}return}   // tienes cambios: no se pisan, solo se avisa
    if(ts<(D.meta.savedAt||0)){FILE=nd;renderChrome();return}                 // lo que ves ya es más nuevo
    const a=document.activeElement;if(a&&a.matches('input,select')&&a.id!=='q')return; // reintenta cuando dejes de escribir
    FILE=nd;if(publishedInfo){publishedInfo=null;store.del(LS)}
    const same=ts===(D.meta.savedAt||0);
    D=JSON.parse(JSON.stringify(nd));baseSaved=ts;
    const y=window.scrollY;render();window.scrollTo(0,y);
    if(!same)toast('Datos actualizados con la última versión publicada');
  }catch(e){/* sin conexión o archivo a medio publicar: se reintenta luego */}
  finally{syncing=false}
}
setInterval(sync,60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});
window.addEventListener('focus',sync);

readHash();render();
setTimeout(sync,1500);
})();
