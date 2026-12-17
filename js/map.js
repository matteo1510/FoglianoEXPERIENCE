/* Punti da configurare: inserire lat/lng solo dopo verifica. Coordinate non verificate = punto non mostrato. */
const CAT={storia:{n:'Patrimonio storico',c:'#183D32'},natura:{n:'Natura',c:'#91A88C'},panorama:{n:'Punti panoramici',c:'#243B53'},percorsi:{n:'Percorsi',c:'#8a6d3b'},esperienze:{n:'Esperienze',c:'#6b4b7a'}};
const PUNTI=[
{nome:'Borgo Fogliano',cat:'storia',lat:null,lng:null,desc:'Da configurare: posizione e descrizione verificate.',link:'patrimonio.html'},
{nome:'Lago di Fogliano',cat:'natura',lat:null,lng:null,desc:'Da configurare: posizione e descrizione verificate.',link:'patrimonio.html#natura'}];
const CENTRO=[41.4,12.9],map=L.map('map').setView(CENTRO,10); /* centro approssimativo sull'area di Latina */
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
const gruppi={};
Object.keys(CAT).forEach(k=>{gruppi[k]=L.layerGroup().addTo(map);
const l=document.createElement('label');l.style.marginRight='1rem';l.innerHTML=`<input type="checkbox" checked data-k="${k}"> <span style="color:${CAT[k].c}">●</span> ${CAT[k].n}`;document.getElementById('filtri').appendChild(l)});
document.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>i.checked?map.addLayer(gruppi[i.dataset.k]):map.removeLayer(gruppi[i.dataset.k]));
PUNTI.filter(p=>p.lat!=null).forEach(p=>{const ic=L.divIcon({className:'',html:`<span style="display:block;width:18px;height:18px;border-radius:50%;background:${CAT[p.cat].c};border:3px solid #fff"></span>`});
L.marker([p.lat,p.lng],{icon:ic,title:p.nome}).bindPopup(`<strong>${p.nome}</strong><br><em>${CAT[p.cat].n}</em><p>${p.desc}</p><a href="${p.link}">Scopri di più</a>`).addTo(gruppi[p.cat])});
