const C=window.CONFIG,A=window.AVAIL,$=s=>document.querySelector(s);
const iso=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=iso(new Date());
const S={room:"cabin",month:new Date(new Date().getFullYear(),new Date().getMonth(),1),in:"",out:"",name:"",guests:"2"};
// rentang: [masuk, keluar), tanggal keluar boleh dipakai tamu berikutnya
const full=(k,d)=>(A.booked[k]||[]).filter(([a,b])=>d>=a&&d<b).length>=C.kamar[k].unit;
const clash=(k,a,b)=>{for(let d=new Date(a+"T12:00");iso(d)<b;d.setDate(d.getDate()+1))if(full(k,iso(d)))return true;return false};
const tgl=s=>s?new Date(s+"T12:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}):"belum dipilih";
const options=()=>Object.entries(C.kamar).map(([k,r])=>`<option value="${k}" ${k===S.room?"selected":""}>${r.nama}</option>`).join("");
const status=()=>A.updated?"Diperbarui "+new Date(A.updated).toLocaleString("id-ID"):"Kalender belum tersambung. Ketersediaan dikonfirmasi lewat WhatsApp.";
let cuaca="<span>Memuat cuaca Sembalun</span>";
const estimasi=()=>{if(!S.out)return"";const n=Math.round((new Date(S.out)-new Date(S.in))/864e5),h=+C.kamar[S.room].harga.replace(/\D/g,"");return `<br><b>${n} malam${h?", perkiraan Rp"+(n*h).toLocaleString("id-ID"):""}</b>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
let ulasanKe=0;
const views={
 media:()=>`<h2>Ikuti Rana</h2><p>Cerita, suasana, dan kabar terbaru dari Rana Campersite.</p>
 <div class="social-grid">
  <div class="social-card"><div><b>Instagram</b><span>@ranacampersite · Foto & cerita</span></div><a href="https://instagram.com/ranacampersite" target="_blank" rel="noopener">Buka ↗</a></div>
  <div class="social-card"><div><b>TikTok</b><span>@ranacampersite · Video & momen</span></div><a href="https://www.tiktok.com/@ranacampersite" target="_blank" rel="noopener">Buka ↗</a></div>
 </div>
 <div class="booking-row"><a href="https://www.agoda.com/id-id/rana-campersite" target="_blank" rel="noopener">Agoda ↗</a><a href="https://www.traveloka.com/id-id/hotel/indonesia/rana-campersite-9000008394707" target="_blank" rel="noopener">Traveloka ↗</a></div>`,
 ulas:()=>{const u=C.ulasan[ulasanKe%(C.ulasan.length||1)];return `<h2>Ulasan tamu</h2>
 <section class="google-review">
  <div class="google-score"><strong>5,0</strong><div><div class="google-stars" aria-label="5 dari 5 bintang">★★★★★</div><b>Google Reviews</b><div><small>10 ulasan publik</small></div></div></div>
  <p>Terima kasih sudah mempercayai Rana Campersite. Lihat penilaian dan pengalaman tamu langsung dari Google.</p>
  <a href="https://www.google.co.id/travel/hotels/entity/CgsI59yz0oLQ86LRARAB" target="_blank" rel="noopener">Lihat ulasan di Google ↗</a>
 </section>
 ${u?`<div class="card"><b>${esc(u.nama)}</b>, ${u.bintang} dari 5<p>${esc(u.isi.slice(0,220))}</p>${C.ulasan.length>1?'<button id="lain">Ulasan lain</button>':""}</div>`:""}
 <p><small>Ulasan lengkap dibuka di Google agar nama, isi, dan penilaian tetap sesuai sumber aslinya.</small></p>
 <select id="rate" aria-label="Nilai">${[5,4,3,2,1].map(n=>`<option value="${n}">${n} dari 5</option>`).join("")}</select><textarea id="review" rows="2" placeholder="Ceritakan pengalamanmu"></textarea><button class="main" id="kirimUlasan">Kirim ulasan lewat WhatsApp</button>`},
 home:()=>`<img class="hero" src="luar.jpg" alt="Rana Campersite" onerror="this.remove()"><h1>Bermalam di Sembalun, dekat Rinjani</h1><p>Cabin dan tenda di Sembalun Lawang, Lombok Timur.</p><div id="weather">${cuaca}</div><button class="main" data-go="cal">Cek tanggal kosong</button>`,
 rooms:()=>`<h2>Pilih penginapan</h2>`+Object.entries(C.kamar).map(([k,r])=>`<button class="room" data-room="${k}"><b>${r.nama}</b><span>${r.harga}</span></button>`).join(""),
 cal:()=>{const m=S.month,y=m.getFullYear(),n=m.getMonth();let cells="MSSRKJS".split("").map(x=>`<small>${x}</small>`).join("")+"<i></i>".repeat(m.getDay());
  for(let i=1;i<=new Date(y,n+1,0).getDate();i++){const d=iso(new Date(y,n,i,12)),f=full(S.room,d),checkoutOk=S.in&&!S.out&&d>S.in&&!clash(S.room,S.in,d);
   cells+=`<button data-day="${d}" class="${f?"full":""} ${d===S.in||d===S.out||(d>S.in&&d<S.out)?"pick":""}" ${d<today||(f&&!checkoutOk)?"disabled":""}>${i}</button>`}
  return `<select id="room" aria-label="Jenis kamar">${options()}</select><div class="row"><button data-month="-1" aria-label="Bulan sebelumnya">Mundur</button><b>${m.toLocaleDateString("id-ID",{month:"long",year:"numeric"})}</b><button data-month="1" aria-label="Bulan berikutnya">Maju</button></div><div class="cal">${cells}</div><p><small>Masuk: ${tgl(S.in)}. Keluar: ${tgl(S.out)}.<br>${A.updated?"Abu-abu dicoret berarti penuh. ":""}${status()}</small></p>${S.out?'<button class="main" data-go="book">Lanjut pesan</button>':""}`},
 book:()=>`<h2>Kirim pesanan</h2><select id="room" aria-label="Jenis kamar">${options()}</select><p>Masuk: ${tgl(S.in)}<br>Keluar: ${tgl(S.out)}${estimasi()}</p><button data-go="cal">Ubah tanggal</button><input id="name" placeholder="Nama lengkap" value="${S.name.replace(/"/g,"&quot;")}"><input id="guests" type="number" min="1" aria-label="Jumlah tamu" value="${S.guests}"><button class="main" id="send">Kirim lewat WhatsApp</button><p id="msg" role="alert"></p>`
};
function render(){const v=views[location.hash.slice(1)]?location.hash.slice(1):"home";$("#intro").hidden=!!location.hash;$("#body").innerHTML=views[v]();$("#back").style.visibility=v==="home"?"hidden":"visible";document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===v))}
let depth=0;
const go=v=>{if(location.hash==="#"+v)return;depth++;location.hash=v};
$("#back").onclick=()=>{if(depth>0){depth--;history.back()}else location.hash="home"};
addEventListener("hashchange",render);
$("#start").onclick=()=>go("cal");
$("#panel").addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if(d.go)go(d.go);
 if(d.room){S.room=d.room;S.in=S.out="";go("cal")}
 if(d.month){S.month=new Date(S.month.getFullYear(),S.month.getMonth()+ +d.month,1);render()}
 if(d.day){if(!S.in||S.out||d.day<=S.in||clash(S.room,S.in,d.day)){if(full(S.room,d.day))return;S.in=d.day;S.out=""}else S.out=d.day;render()}
 if(t.id==="lain"){ulasanKe++;render()}
 if(t.id==="kirimUlasan"){const r=$("#review").value.trim();if(r)window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(`Ulasan untuk Rana Campersite (${$("#rate").value} dari 5): ${r}`)}`,"_blank","noopener")}
 if(t.id==="send"){if(!S.name.trim()||!S.out){$("#msg").textContent="Isi nama dan pilih tanggal masuk serta keluar dulu.";return}
  const text=`Halo Rana Campersite, saya ${S.name}. Mau pesan ${C.kamar[S.room].nama}, masuk ${tgl(S.in)}, keluar ${tgl(S.out)}, ${S.guests} tamu. Apakah tersedia?`;
  window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`,"_blank","noopener")}
});
$("#panel").addEventListener("input",e=>{const t=e.target;if(t.id==="name")S.name=t.value;if(t.id==="guests")S.guests=t.value;if(t.id==="room"){S.room=t.value;S.in=S.out="";render()}});
render();
let ke=0;
function galeri(){const f=C.galeri[ke%C.galeri.length];$("#media").innerHTML=f.endsWith(".mp4")?`<video src="${f}" controls autoplay muted playsinline></video>`:`<img src="${f}" alt="Rana Campersite">`;
 $("#media").firstChild.onerror=()=>$("#media").textContent="File "+f+" belum ditambahkan";$("#modal").hidden=false}
const tutup=()=>{$("#modal").hidden=true;$("#media").innerHTML=""};
$("#close").onclick=tutup;$("#next").onclick=()=>{ke++;galeri()};
addEventListener("keydown",e=>{if(e.key==="Escape")tutup()});addEventListener("hashchange",tutup);
fetch(`https://api.open-meteo.com/v1/forecast?latitude=${C.lokasi[1]}&longitude=${C.lokasi[0]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`)
 .then(r=>r.json()).then(({daily:d})=>{cuaca=d.time.map((t,i)=>`<span>${["Hari ini","Besok","Lusa"][i]}<b>${Math.round(d.temperature_2m_min[i])}-${Math.round(d.temperature_2m_max[i])}°C</b>Hujan ${d.precipitation_probability_max[i]??"-"}%</span>`).join("")})
 .catch(()=>{cuaca="<span>Cuaca belum bisa dimuat</span>"}).finally(()=>{const w=$("#weather");if(w)w.innerHTML=cuaca});

// Peta 3D: OpenFreeMap (peta) + Terrain Tiles AWS (ketinggian), tanpa API key
if(window.maplibregl){
 const map=new maplibregl.Map({container:"map",style:"https://tiles.openfreemap.org/styles/liberty",center:C.lokasi,zoom:12.6,pitch:68,bearing:20,maxPitch:80});
 const pad=()=>innerWidth>720?{left:380}:{bottom:innerHeight*.66};
 const home=()=>map.flyTo({center:C.lokasi,zoom:13,pitch:68,bearing:20,padding:pad()});
 map.on("load",()=>{
  const dem={type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14,attribution:"Terrain Tiles (AWS)"};
  map.addSource("dem",dem);map.addSource("shade",dem);
  map.addLayer({id:"shade",type:"hillshade",source:"shade",paint:{"hillshade-exaggeration":.35}},map.getStyle().layers.find(l=>l.type==="symbol")?.id);
  map.setTerrain({source:"dem",exaggeration:1.4});
  const pin=document.createElement("div");pin.className="pin";
  pin.tabIndex=0;pin.setAttribute("role","button");pin.setAttribute("aria-label","Lihat Rana dari dekat");
  const dekat=()=>{map.stop();map.once("moveend",galeri);map.flyTo({center:C.lokasi,zoom:18,pitch:65,bearing:-30,padding:pad(),duration:3500,essential:true})};
  pin.onclick=dekat;pin.onkeydown=e=>{if(e.key==="Enter")dekat()};
  new maplibregl.Marker({element:pin}).setLngLat(C.lokasi).addTo(map);
  home();
 });
 let flat=false,timer,dusk=false;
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
 $("#home").onclick=()=>{stopTur();home()};
 $("#tilt").onclick=e=>{flat=!flat;map.easeTo({pitch:flat?0:68});e.target.textContent=flat?"Lihat 3D":"Lihat 2D"};
 $("#spin").onclick=e=>{if(timer){clearInterval(timer);timer=0;e.target.textContent="Putar"}else{timer=setInterval(()=>map.setBearing(map.getBearing()+.3),40);e.target.textContent="Berhenti"}};
}else $("#map").textContent="Peta gagal dimuat. Periksa internet lalu muat ulang.";

const CERITA=[["luar","Pulang ke kabin kayu","Rana Campersite, Sembalun Lawang. Tempat alam terasa seperti rumah."],
["pintu","Buka pintunya","Di balik pintu geser, atap kayu melengkung tinggi."],
["kamar","Tidur di bawah lengkung kayu","Kasur besar, sofa santai, dan lampu hangat di samping tempat tidur."],
["twin","Berdua atau bersama teman","Pilihan dua tempat tidur. Tanyakan susunan kamar saat memesan."],
["teh","Seduh yang hangat","Ketel, teh, gula, dan air mineral sudah disiapkan."],
["mandi","Kamar mandi di dalam","Shower dan toilet duduk di dalam kabin."],
["jendela","Pagi dari balik tirai","Bangun dan lihat bukit hijau tepat di depan pintu."],
["senja","Sore bersama bulan","Lampu teras menyala, gunung berdiri di kejauhan."]];
let bab=0;
function cerita(n){bab=(n+CERITA.length)%CERITA.length;const[f,j,t]=CERITA[bab],old=$("#shot"),img=old.cloneNode();img.src=f+".jpg";img.alt=j;old.replaceWith(img);
 $("#judul").textContent=j;$("#cerita").textContent=t;$("#prev").style.visibility=bab?"visible":"hidden";$("#titik").innerHTML=CERITA.map((_,i)=>`<i class="${i===bab?"on":""}"></i>`).join("")}
$("#maju").onclick=$("#arch").onclick=()=>cerita(bab+1);$("#prev").onclick=()=>cerita(bab-1);$("#peta").onclick=()=>go("home");
cerita(0);
