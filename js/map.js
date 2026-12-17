/* Per modificare un punto cambia lat (latitudine) e lng (longitudine). */
const CAT={storia:{n:'Patrimonio storico',c:'#183D32'},natura:{n:'Natura',c:'#91A88C'},panorama:{n:'Punti panoramici',c:'#243B53'},percorsi:{n:'Percorsi',c:'#8a6d3b'},esperienze:{n:'Esperienze',c:'#6b4b7a'}};
const PUNTI=[
{img:'borgo.jpg',stato:'Edifici storici con ampio potenziale di recupero e uso.',nome:'Borgo Fogliano',cat:'storia',lat:41.397524,lng:12.915592,desc:'Borgo settecentesco dei Caetani sulle rive del lago.',link:'storia.html#storia'},
{img:'villa.jpg',stato:'Beni statali di pregio, da restaurare e aprire al pubblico.',nome:'Villa Caetani e Casino Inglese',cat:'storia',lat:41.397186,lng:12.916692,desc:'Villa padronale e Villa Inglese, ottocentesche.',link:'storia.html#storia'},
{img:'orto-botanico.jpg',stato:'Giardino storico da ripristinare per visite guidate.',nome:'Orto botanico',cat:'natura',lat:41.39655,lng:12.91935,desc:'Giardino storico con piante esotiche, legato ad Ada Caetani.',link:'storia.html#natura'},
{img:'lago.jpg',stato:'Ambiente protetto: solo attività a basso impatto.',nome:'Lago di Fogliano',cat:'natura',lat:41.39964,lng:12.90219,desc:'Il più grande dei laghi costieri del Parco del Circeo.',link:'storia.html#natura'},
{img:'birdwatching.jpg',stato:'Punto proposto per il birdwatching guidato.',nome:'Osservazione uccelli',cat:'esperienze',lat:41.3992,lng:12.9035,desc:'Area indicativa per la proposta di birdwatching.',link:'esperienze.html'},
{img:'percorso.jpg',stato:'Percorso proposto per le visite guidate.',nome:'Giro del Borgo',cat:'percorsi',lat:41.3974,lng:12.9162,desc:'Percorso proposto a piedi nel Borgo.',link:'esperienze.html'}];
const CENTRO=[41.3985,12.911],map=L.map('map').setView(CENTRO,14); /* centro approssimativo sull'area di Latina */
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
const gruppi={};
Object.keys(CAT).forEach(k=>{gruppi[k]=L.layerGroup().addTo(map);
const l=document.createElement('label');l.style.marginRight='1rem';l.innerHTML=`<input type="checkbox" checked data-k="${k}"> <span style="color:${CAT[k].c}">●</span> ${CAT[k].n}`;document.getElementById('filtri').appendChild(l)});
document.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>i.checked?map.addLayer(gruppi[i.dataset.k]):map.removeLayer(gruppi[i.dataset.k]));
PUNTI.filter(p=>p.lat!=null).forEach(p=>{const ic=L.divIcon({className:'',html:`<span style="display:block;width:18px;height:18px;border-radius:50%;background:${CAT[p.cat].c};border:3px solid #fff"></span>`});
L.marker([p.lat,p.lng],{icon:ic,title:p.nome}).bindPopup(`<img src="assets/images/${p.img}" alt="${p.nome}" onerror="this.onerror=null;this.src='assets/images/placeholder.svg'"><strong>${p.nome}</strong><br><em>${CAT[p.cat].n}</em><p>${p.desc}</p><p><em>${p.stato}</em></p><a href="${p.link}">Scopri di più</a>`).addTo(gruppi[p.cat])});
