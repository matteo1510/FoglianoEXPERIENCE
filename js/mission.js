const T=[
{id:'borgo',t:'Il Borgo',x:'Il Borgo di Fogliano nasce alla fine del Settecento sulle rive del lago, per volontà della famiglia Caetani. Comprende una villa padronale, la Villa Inglese, una scuola e una cappella neogotica.',q:'Chi fece costruire il Borgo di Fogliano?',o:['La famiglia Caetani','La famiglia Savoia','La famiglia Farnese'],c:0,e:'Il Borgo fu realizzato dai Caetani a partire dalla fine del Settecento.'},
{id:'lago',t:'Il Lago',x:'Il Lago di Fogliano è il più grande dei quattro laghi costieri del Parco Nazionale del Circeo. È collegato al mare da due canali che garantiscono il ricambio dell’acqua.',q:'Quanti canali collegano il lago al mare?',o:['Due','Uno solo','Nessuno'],c:0,e:'Due canali permettono la circolazione dell’acqua.'},
{id:'biodiversita',t:'La biodiversità',x:'Le zone umide di Fogliano ospitano uccelli stanziali e migratori. Nel giardino storico del Borgo furono introdotte piante esotiche, in particolare palme.',q:'Perché le zone umide sono importanti per gli uccelli migratori?',o:['Offrono cibo e luoghi di sosta','Sono sempre più calde','Non sono importanti'],c:0,e:'Qui i migratori trovano cibo e riparo durante gli spostamenti.'}];
const K='fogliano-mission';let S=JSON.parse(localStorage.getItem(K)||'{"d":{}}');
const $=i=>document.getElementById(i),save=()=>localStorage.setItem(K,JSON.stringify(S));
const q=new URLSearchParams(location.search).get('tappa');let cur=Math.max(0,T.findIndex(s=>s.id===q));
function pts(){return Object.values(S.d).filter(v=>v).length*10}
function render(){const s=T[cur],n=Object.keys(S.d).length;
$('pb').style.width=n/T.length*100+'%';$('score').textContent=`Tappe completate: ${n}/${T.length} · Punti: ${pts()}`;
$('stage').innerHTML=`<h2>Tappa ${cur+1} – ${s.t}</h2><p>${s.x}</p>
<p><button class="btn" id="pl">Play</button><button class="btn alt" id="pa" style="color:inherit">Pausa</button><button class="btn alt" id="st" style="color:inherit">Stop</button> <span id="ns"></span></p>
<h3>${s.q}</h3><div id="os">${s.o.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><p id="fb" aria-live="polite"></p>
<button class="btn alt" id="nx" style="color:inherit" hidden>Tappa successiva</button>`;
const ss=window.speechSynthesis;if(!ss){$('ns').textContent='Audioguida non supportata da questo browser: leggi il testo.'}
$('pl').onclick=()=>{if(!ss)return;if(ss.paused)return ss.resume();ss.cancel();const u=new SpeechSynthesisUtterance(s.x);u.lang='it-IT';ss.speak(u)};
$('pa').onclick=()=>ss&&ss.pause();$('st').onclick=()=>ss&&ss.cancel();
document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===s.c;
if(!(s.id in S.d))S.d[s.id]=ok;save();b.classList.add(ok?'ok':'no');
$('fb').textContent=(ok?'Corretto! ':'Non esatto. ')+s.e;$('nx').hidden=false;
document.querySelectorAll('.opt').forEach(x=>x.disabled=true);
$('pb').style.width=Object.keys(S.d).length/T.length*100+'%';$('score').textContent=`Tappe completate: ${Object.keys(S.d).length}/${T.length} · Punti: ${pts()}`;
if(Object.keys(S.d).length===T.length)$('cert').style.display='block'});
$('nx').onclick=()=>{cur=(cur+1)%T.length;render()}}
$('pr').onclick=()=>{$('who').textContent=$('nm').value;$('cert').style.display='block';window.print()};
const base=location.href.split('?')[0];
T.forEach(s=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<h3>${s.t}</h3><div id="q-${s.id}"></div><p><a class="btn" href="mission.html?tappa=${s.id}">Apri</a><a class="btn alt" style="color:inherit" id="dl-${s.id}" download="qr-${s.id}.png" href="#">Scarica</a></p>`;$('qrs').appendChild(d);
new QRCode($('q-'+s.id),{text:base+'?tappa='+s.id,width:160,height:160});
setTimeout(()=>{const c=d.querySelector('canvas');if(c)$('dl-'+s.id).href=c.toDataURL()},300)});
render();
