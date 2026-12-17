/* Punti da configurare: inserire lat/lng solo dopo verifica. Coordinate non verificate = punto non mostrato. */
const CAT={storia:{n:'Patrimonio storico',c:'#183D32'},natura:{n:'Natura',c:'#91A88C'},panorama:{n:'Punti panoramici',c:'#243B53'},percorsi:{n:'Percorsi',c:'#8a6d3b'},esperienze:{n:'Esperienze',c:'#6b4b7a'}};
const PUNTI=[
{nome:'Borgo Fogliano',cat:'storia',lat:41.369,lng:12.991,desc:'Borgo settecentesco dei Caetani sulle rive del lago.',link:'patrimonio.html#storia'},
{nome:'Villa Caetani e Casino Inglese',cat:'storia',lat:41.3692,lng:12.9915,desc:'Villa padronale e Villa Inglese, ottocentesche.',link:'patrimonio.html#storia'},
{nome:'Lago di Fogliano',cat:'natura',lat:41.39780,lng:12.90584,desc:'Il più grande dei laghi costieri del Parco del Circeo.',link:'patrimonio.html#natura'},
{nome:'Osservazione uccelli',cat:'esperienze',lat:41.372,lng:12.988,desc:'Area indicativa per la proposta di birdwatching.',link:'esperienze.html'},
{nome:'Vista sul lago',cat:'panorama',lat:41.373,lng:12.99,desc:'Punto indicativo con vista sul lago.',link:'esplora.html'},
{nome:'Giro del Borgo',cat:'percorsi',lat:41.3695,lng:12.9925,desc:'Percorso proposto a piedi nel Borgo.',link:'esperienze.html'}];
const CENTRO=[41.372,12.988],map=L.map('map').setView(CENTRO,14); /* centro approssimativo sull'area di Latina */
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
const gruppi={};
Object.keys(CAT).forEach(k=>{gruppi[k]=L.layerGroup().addTo(map);
const l=document.createElement('label');l.style.marginRight='1rem';l.innerHTML=`<input type="checkbox" checked data-k="${k}"> <span style="color:${CAT[k].c}">●</span> ${CAT[k].n}`;document.getElementById('filtri').appendChild(l)});
document.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>i.checked?map.addLayer(gruppi[i.dataset.k]):map.removeLayer(gruppi[i.dataset.k]));
PUNTI.filter(p=>p.lat!=null).forEach(p=>{const ic=L.divIcon({className:'',html:`<span style="display:block;width:18px;height:18px;border-radius:50%;background:${CAT[p.cat].c};border:3px solid #fff"></span>`});
L.marker([p.lat,p.lng],{icon:ic,title:p.nome}).bindPopup(`<strong>${p.nome}</strong><br><em>${CAT[p.cat].n}</em><p>${p.desc}</p><a href="${p.link}">Scopri di più</a>`).addTo(gruppi[p.cat])});
