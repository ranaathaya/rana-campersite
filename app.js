const C=window.CONFIG,A=window.AVAIL,$=s=>document.querySelector(s);
const iso=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=iso(new Date());
const S={room:"cabin",month:new Date(new Date().getFullYear(),new Date().getMonth(),1),in:"",out:"",name:"",guests:"2",extra:{}};
// rentang: [masuk, keluar), tanggal keluar boleh dipakai tamu berikutnya
const full=(k,d)=>(A.booked[k]||[]).filter(([a,b])=>d>=a&&d<b).length>=C.kamar[k].unit;
const clash=(k,a,b)=>{for(let d=new Date(a+"T12:00");iso(d)<b;d.setDate(d.getDate()+1))if(full(k,iso(d)))return true;return false};
const tgl=s=>s?new Date(s+"T12:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}):"belum dipilih";
const options=()=>Object.entries(C.kamar).map(([k,r])=>`<option value="${k}" ${k===S.room?"selected":""}>${r.nama}</option>`).join("");
const status=()=>A.updated?"Diperbarui "+new Date(A.updated).toLocaleString("id-ID"):"Kalender belum tersambung. Ketersediaan dikonfirmasi lewat WhatsApp.";
let cuaca="<span>Memuat cuaca Sembalun</span>";
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const jumlah=v=>Math.max(0,parseInt(v)||0);
const pesananTambah=()=>Object.entries(C.tambahan).map(([k,t])=>({...t,n:jumlah(S.extra[k])})).filter(t=>t.n);
function hitung(){const r=C.kamar[S.room],orang=jumlah(S.guests)||1;let malam=0,akhirPekan=0;
 for(let d=new Date(S.in+"T12:00");iso(d)<S.out;d.setDate(d.getDate()+1)){malam++;if(d.getDay()===5||d.getDay()===6)akhirPekan++} // weekend = malam Jumat dan Sabtu
 const baris=[];
 if(r.perOrang)baris.push([`${r.nama}, ${orang} orang × ${malam} malam`,r.harga*orang*malam]);
 else if(r.weekend){if(malam-akhirPekan)baris.push([`${r.nama} weekday × ${malam-akhirPekan} malam`,r.harga*(malam-akhirPekan)]);if(akhirPekan)baris.push([`${r.nama} weekend × ${akhirPekan} malam`,r.weekend*akhirPekan])}
 else baris.push([`${r.nama} × ${malam} malam`,r.harga*malam]);
 if(r.htm)baris.push([`Tiket masuk, ${orang} orang × ${malam} malam`,C.htm*orang*malam]);
 pesananTambah().forEach(t=>baris.push([`${t.nama} × ${t.n}`,t.harga*t.n]));
 return{malam,baris,total:baris.reduce((a,b)=>a+b[1],0)}}
const estimasi=()=>{const r=C.kamar[S.room],lebih=r.muat&&jumlah(S.guests)>r.muat?`<p class="warn">${r.nama} untuk maksimal ${r.muat} orang. Pilih paket lain atau tanyakan lewat WhatsApp.</p>`:"";
 if(!S.out)return lebih+`<p class="note">Pilih tanggal untuk melihat perkiraan total.</p>`;const h=hitung();
 return lebih+`<dl class="bill">${h.baris.map(([a,b])=>`<div><dt>${a}</dt><dd>${rp(b)}</dd></div>`).join("")}<div class="sum"><dt>Perkiraan total</dt><dd>${rp(h.total)}</dd></div></dl>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const thumb=i=>`<button class="thumb" data-foto="${i}" aria-label="Lihat foto: ${C.galeri[i].judul}"><img src="${C.galeri[i].file}" alt="" loading="lazy"></button>`;
const stay=()=>`<div class="stay"><div>Masuk<b>${tgl(S.in)}</b></div><div>Keluar<b>${tgl(S.out)}</b></div></div>`;
const link=(url,nama,ket)=>`<a href="${url}" target="_blank" rel="noopener"><b>${nama}</b><span>${ket}</span></a>`;
const kartu=([k,r])=>`<button class="room" data-room="${k}">${r.foto?`<img src="${r.foto}" alt="">`:""}<div><b>${r.nama}</b><span>${rp(r.harga)}</span>${r.weekend?`<small class="end">Weekend ${rp(r.weekend)}</small>`:""}<small>${r.isi}</small></div></button>`;
const views={
 home:()=>`<button class="arch" data-foto="0" aria-label="Lihat galeri foto"><img src="luar.jpg" alt="Kabin kayu Rana beratap lengkung"></button>
 <div class="intro"><h1>Pulang ke kabin kayu</h1><p>Tempat alam terasa seperti rumah, di Sembalun Lawang.</p></div>
 <button class="main" data-go="cal">Cek ketersediaan</button>
 <div id="weather">${cuaca}</div>
 <div class="strip">${[2,1,4,7].map(thumb).join("")}</div>
 <h3>Cara reservasi</h3><ol class="steps"><li><b>Pilih paket</b>Cabin, campervan, atau camping.</li><li><b>Hubungi kami</b>Pemesanan dilayani lewat WhatsApp 081973207871.</li><li><b>Cek ketersediaan</b>Tentukan tanggal menginap.</li><li><b>Konfirmasi dan bayar</b>Bayar DP untuk mengunci reservasi.</li></ol>`,
 rooms:()=>`<h2>Pilih penginapan</h2><p class="note">Harga per malam.</p>${Object.entries(C.kamar).map(kartu).join("")}
 <h3>Tambahan</h3><ul class="price">${Object.values(C.tambahan).map(t=>`<li><b>${t.nama}</b><span>${rp(t.harga)}</span><small>${t.satuan[0].toUpperCase()+t.satuan.slice(1)}. ${t.isi}</small></li>`).join("")}</ul>`,
 media:()=>`<h2>Galeri</h2><div class="grid">${C.galeri.map((_,i)=>thumb(i)).join("")}</div>
 <div class="links">${link("https://instagram.com/ranacampersite","Instagram","@ranacampersite")}${link("https://www.tiktok.com/@ranacampersite","TikTok","@ranacampersite")}</div>`,
 ulas:()=>`<h2>Ulasan tamu</h2>
 <div class="score"><strong>5,0</strong><div><span class="stars" role="img" aria-label="Bintang lima dari lima">★★★★★</span>10 ulasan Google</div></div>
 <div class="links">${link("https://www.google.co.id/travel/hotels/entity/CgsI59yz0oLQ86LRARAB","Baca di Google","Semua ulasan")}${link("https://www.agoda.com/id-id/rana-campersite","Agoda","Lihat halaman")}${link("https://www.traveloka.com/id-id/hotel/indonesia/rana-campersite-9000008394707","Traveloka","Lihat halaman")}</div>`,
 cal:()=>{const m=S.month,y=m.getFullYear(),n=m.getMonth();let cells="MSSRKJS".split("").map(x=>`<small>${x}</small>`).join("")+"<i></i>".repeat(m.getDay());
  for(let i=1;i<=new Date(y,n+1,0).getDate();i++){const d=iso(new Date(y,n,i,12)),f=full(S.room,d),checkoutOk=S.in&&!S.out&&d>S.in&&!clash(S.room,S.in,d);
   cells+=`<button data-day="${d}" class="${f?"full":""} ${d===S.in||d===S.out||(d>S.in&&d<S.out)?"pick":""}" ${d<today||(f&&!checkoutOk)?"disabled":""}>${i}</button>`}
  return `<h2>Pilih tanggal</h2><select id="room" aria-label="Jenis kamar">${options()}</select><div class="month"><button data-month="-1" aria-label="Bulan sebelumnya">Mundur</button><b>${m.toLocaleDateString("id-ID",{month:"long",year:"numeric"})}</b><button data-month="1" aria-label="Bulan berikutnya">Maju</button></div><div class="cal">${cells}</div>${stay()}<p class="note">${A.updated?"Tanggal yang dicoret sudah penuh. ":""}${status()}</p>${S.out?'<button class="main" data-go="book">Lanjut pesan</button>':""}`},
 book:()=>`<h2>Kirim pesanan</h2><label>Jenis kamar<select id="room">${options()}</select></label>${stay()}<button data-go="cal">Ubah tanggal</button><label>Nama lengkap<input id="name" autocomplete="name" value="${esc(S.name)}"></label><label>Jumlah tamu<input id="guests" type="number" min="1" value="${esc(S.guests)}"></label><h3>Tambahan</h3>${Object.entries(C.tambahan).map(([k,t])=>`<label class="qty"><span>${t.nama}<small>${rp(t.harga)} ${t.satuan}</small></span><input type="number" min="0" inputmode="numeric" data-extra="${k}" value="${jumlah(S.extra[k])}"></label>`).join("")}<p class="note">Sarapan dipesan paling lambat H-1, paket grill H-2.</p><div id="total">${estimasi()}</div><button class="main" id="send">Kirim lewat WhatsApp</button><p id="msg" role="alert"></p>`
};
let shown;
function render(){const v=views[location.hash.slice(1)]?location.hash.slice(1):"home",b=$("#body"),y=v===shown?b.scrollTop:0;shown=v;b.innerHTML=views[v]();b.scrollTop=y;$("#back").hidden=v==="home";document.querySelectorAll("nav button").forEach(x=>{const on=x.dataset.go===v;x.classList.toggle("on",on);on?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current")})}
let depth=0;
const go=v=>{if(location.hash==="#"+v)return;depth++;location.hash=v};
$("#back").onclick=()=>{if(depth>0){depth--;history.back()}else location.hash="home"};
addEventListener("hashchange",render);
$("#size").onclick=e=>{const big=$("#panel").classList.toggle("big");e.target.textContent=big?"Kecilkan":"Perbesar";e.target.setAttribute("aria-expanded",big)};
$("#panel").addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if(d.go)go(d.go);
 if(d.foto)buka(+d.foto);
 if(d.room){S.room=d.room;S.in=S.out="";go("cal")}
 if(d.month){S.month=new Date(S.month.getFullYear(),S.month.getMonth()+ +d.month,1);render()}
 if(d.day){if(!S.in||S.out||d.day<=S.in||clash(S.room,S.in,d.day)){if(full(S.room,d.day))return;S.in=d.day;S.out=""}else S.out=d.day;render()}
 if(t.id==="send"){if(!S.name.trim()||!S.out){$("#msg").textContent="Isi nama dan pilih tanggal masuk serta keluar dulu.";return}
  const tambah=pesananTambah().map(t=>`${t.nama} × ${t.n}`).join(", ");
  const text=`Halo Rana Campersite, saya ${S.name}. Mau pesan ${C.kamar[S.room].nama}, masuk ${tgl(S.in)}, keluar ${tgl(S.out)}, ${S.guests} tamu.${tambah?` Tambahan: ${tambah}.`:""} Perkiraan total ${rp(hitung().total)}. Apakah tersedia?`;
  window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`,"_blank","noopener")}
});
$("#panel").addEventListener("input",e=>{const t=e.target;if(t.id==="name")S.name=t.value;if(t.id==="guests")S.guests=t.value;if(t.dataset.extra)S.extra[t.dataset.extra]=t.value;if(t.id==="guests"||t.dataset.extra)$("#total").innerHTML=estimasi();if(t.id==="room"){S.room=t.value;S.in=S.out="";render()}});
render();
// galeri layar penuh
let ke=0,asal;
function galeri(){const n=C.galeri.length;ke=(ke+n)%n;const g=C.galeri[ke],img=$("#foto");img.src=g.file;img.alt=g.judul;$("#judul").textContent=g.judul;$("#cerita").textContent=g.cerita;$("#urut").textContent=`${ke+1} / ${n}`}
function buka(i=0){if($("#modal").hidden)asal=document.activeElement;ke=i;galeri();$("#modal").hidden=false;$("#panel").inert=$("#tools").inert=true;$("#close").focus()}
const tutup=()=>{if($("#modal").hidden)return;$("#modal").hidden=true;$("#panel").inert=$("#tools").inert=false;asal?.focus()};
const geser=n=>{ke+=n;galeri()};
$("#close").onclick=tutup;$("#prev").onclick=()=>geser(-1);$("#next").onclick=()=>geser(1);
$("#modal").onclick=e=>{if(e.target.id==="modal")tutup()};
let sentuh;$("#foto").onpointerdown=e=>sentuh=e.clientX;$("#foto").onpointerup=e=>{if(Math.abs(e.clientX-sentuh)>40)geser(e.clientX<sentuh?1:-1)};
addEventListener("keydown",e=>{if($("#modal").hidden)return;if(e.key==="Escape")tutup();if(e.key==="ArrowLeft")geser(-1);if(e.key==="ArrowRight")geser(1)});addEventListener("hashchange",tutup);
fetch(`https://api.open-meteo.com/v1/forecast?latitude=${C.lokasi[1]}&longitude=${C.lokasi[0]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`)
 .then(r=>r.json()).then(({daily:d})=>{cuaca=d.time.map((t,i)=>`<span>${["Hari ini","Besok","Lusa"][i]}<b>${Math.round(d.temperature_2m_min[i])}-${Math.round(d.temperature_2m_max[i])}°C</b>Hujan ${d.precipitation_probability_max[i]??"-"}%</span>`).join("")})
 .catch(()=>{cuaca="<span>Cuaca belum bisa dimuat</span>"}).finally(()=>{const w=$("#weather");if(w)w.innerHTML=cuaca});

// Peta 3D: OpenFreeMap (peta) + Terrain Tiles AWS (ketinggian), tanpa API key
if(window.maplibregl){
 const map=new maplibregl.Map({container:"map",style:"https://tiles.openfreemap.org/styles/liberty",center:C.lokasi,zoom:12.6,pitch:68,bearing:20,maxPitch:80});
 const pad=()=>innerWidth>720?{left:408}:{bottom:innerHeight*.58};
 const home=()=>map.flyTo({center:C.lokasi,zoom:13,pitch:68,bearing:20,padding:pad()});
 map.on("load",()=>{
  const dem={type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14,attribution:"Terrain Tiles (AWS)"};
  map.addSource("dem",dem);map.addSource("shade",dem);
  map.addLayer({id:"shade",type:"hillshade",source:"shade",paint:{"hillshade-exaggeration":.35}},map.getStyle().layers.find(l=>l.type==="symbol")?.id);
  map.setTerrain({source:"dem",exaggeration:1.4});
  const pin=document.createElement("div");pin.className="pin";
  pin.tabIndex=0;pin.setAttribute("role","button");pin.setAttribute("aria-label","Lihat Rana dari dekat");
  const dekat=()=>{map.stop();map.once("moveend",()=>buka(0));map.flyTo({center:C.lokasi,zoom:18,pitch:65,bearing:-30,padding:pad(),duration:3500,essential:true})};
  pin.onclick=dekat;pin.onkeydown=e=>{if(e.key==="Enter")dekat()};
  new maplibregl.Marker({element:pin}).setLngLat(C.lokasi).addTo(map);
  home();
 });
 let flat=false,dusk=false;
 $("#dusk").onclick=e=>{dusk=!dusk;e.target.textContent=dusk?"Siang":"Senja";
  map.setSky({"sky-color":dusk?"#2b3566":"#8ec5ea","horizon-color":dusk?"#ff9d5c":"#eaf4f8","fog-color":dusk?"#c9785a":"#dfe9ec","sky-horizon-blend":.6,"horizon-fog-blend":.5});
  map.getCanvas().style.filter=dusk?"sepia(.35) saturate(1.3) brightness(.82)":""};
 let jeda=[];
 const stopTur=()=>{if(!jeda.length)return;jeda.forEach(clearTimeout);jeda=[];map.stop();$("#narasi").textContent="";$("#tur").textContent="Tur udara"};
 const adegan=[["Puncak Rinjani, 3.726 meter",[116.4575,-8.4114],12.8,20],["Lembah Sembalun",C.lokasi,12.5,110],["Rana Campersite",C.lokasi,16.5,220]];
 $("#tur").onclick=e=>{if(jeda.length)return stopTur();e.target.textContent="Hentikan";
  adegan.forEach(([teks,center,zoom,bearing],i)=>jeda.push(setTimeout(()=>{$("#narasi").textContent=teks;map.flyTo({center,zoom,bearing,pitch:70,padding:pad(),duration:5500,essential:true})},i*6500)));
  jeda.push(setTimeout(stopTur,19500))};
 ["mousedown","touchstart","wheel"].forEach(x=>map.on(x,stopTur));
 $("#rute").onclick=()=>window.open(`https://www.google.com/maps/dir/?api=1&destination=${C.lokasi[1]},${C.lokasi[0]}`,"_blank","noopener");
 $("#pusat").onclick=()=>{stopTur();home()};
 $("#tilt").onclick=e=>{flat=!flat;map.easeTo({pitch:flat?0:68});e.target.textContent=flat?"Lihat 3D":"Lihat 2D"};
}else $("#map").textContent="Peta gagal dimuat. Periksa internet lalu muat ulang.";

