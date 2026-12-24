// foto tamu: semua gambar di folder tamu; judul diambil dari nama file
(window.TAMU||[]).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort((a,b)=>a.localeCompare(b,"id",{numeric:true})).forEach(f=>{
  const n=f.replace(/\.\w+$/,"").replace(/^\d+[\s._-]*/,""),judul=!n||/^(img|dsc|whatsapp|photo)/i.test(n)?"":n;
  window.CONFIG.galeri.push({file:"tamu/"+encodeURIComponent(f),judul:judul||"Foto tamu",judul_en:judul||"Guest photo",cerita:"",tamu:true});
});
const C=window.CONFIG,A=window.AVAIL,$=s=>document.querySelector(s);
// bahasa: T("indonesia","english"); data di config.js memakai akhiran _en
let lang="id";try{if(localStorage.getItem("lang")==="en")lang="en"}catch{}
const T=(id,en)=>lang==="en"?en:id;
const L=(o,k)=>T(o[k],o[k+"_en"]||o[k]);
const loc=()=>T("id-ID","en-GB");
const iso=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=iso(new Date());
const S={room:"cabin",month:new Date(new Date().getFullYear(),new Date().getMonth(),1),in:"",out:"",name:"",guests:"2",extra:{}};
// rentang: [masuk, keluar), tanggal keluar boleh dipakai tamu berikutnya
const full=(k,d)=>(A.booked[k]||[]).filter(([a,b])=>d>=a&&d<b).length>=C.kamar[k].unit;
const clash=(k,a,b)=>{for(let d=new Date(a+"T12:00");iso(d)<b;d.setDate(d.getDate()+1))if(full(k,iso(d)))return true;return false};
const tgl=s=>s?new Date(s+"T12:00").toLocaleDateString(loc(),{day:"numeric",month:"short",year:"numeric"}):T("belum dipilih","not selected");
const options=()=>Object.entries(C.kamar).map(([k,r])=>`<option value="${k}" ${k===S.room?"selected":""}>${L(r,"nama")}</option>`).join("");
const status=()=>A.updated?T("Diperbarui ","Updated ")+new Date(A.updated).toLocaleString(loc()):T("Kalender belum tersambung. Ketersediaan dikonfirmasi lewat WhatsApp.","Calendar not connected yet. We confirm availability on WhatsApp.");
let ramalan,kini,gagal=false;
const cuaca=()=>{if(!ramalan)return`<span>${gagal?T("Cuaca belum bisa dimuat","Weather unavailable"):T("Memuat cuaca Sembalun","Loading Sembalun weather")}</span>`;
 const d=ramalan;return (kini==null?"":`<span class="now">${T("Sekarang di Sembalun","Now in Sembalun")}<b>${Math.round(kini)}°C</b></span>`)+d.time.map((t,i)=>`<span>${[T("Hari ini","Today"),T("Besok","Tomorrow"),T("Lusa","In 2 days")][i]}<b>${Math.round(d.temperature_2m_min[i])}-${Math.round(d.temperature_2m_max[i])}°C</b>${T("Hujan","Rain")} ${d.precipitation_probability_max[i]??"-"}%</span>`).join("")};
const urlCuaca=()=>`https://weather.com/${T("id-ID","en-GB")}/weather/tenday/l/${C.lokasi[1].toFixed(3)},${C.lokasi[0].toFixed(3)}`;
const rp=n=>"Rp"+n.toLocaleString(T("id-ID","en-US"));
const jumlah=v=>Math.max(0,parseInt(v)||0);
const pesananTambah=()=>Object.entries(C.tambahan).map(([k,t])=>({...t,n:jumlah(S.extra[k])})).filter(t=>t.n);
function hitung(){const r=C.kamar[S.room],orang=jumlah(S.guests)||1;let malam=0,akhirPekan=0;
 for(let d=new Date(S.in+"T12:00");iso(d)<S.out;d.setDate(d.getDate()+1)){malam++;if(d.getDay()===5||d.getDay()===6)akhirPekan++} // weekend = malam Jumat dan Sabtu
 const baris=[];
 if(r.perOrang)baris.push([`${L(r,"nama")}, ${orang} ${T("orang","guests")} × ${malam} ${T("malam","nights")}`,r.harga*orang*malam]);
 else if(r.weekend){if(malam-akhirPekan)baris.push([`${L(r,"nama")} weekday × ${malam-akhirPekan} ${T("malam","nights")}`,r.harga*(malam-akhirPekan)]);if(akhirPekan)baris.push([`${L(r,"nama")} weekend × ${akhirPekan} ${T("malam","nights")}`,r.weekend*akhirPekan])}
 else baris.push([`${L(r,"nama")} × ${malam} ${T("malam","nights")}`,r.harga*malam]);
 if(r.htm)baris.push([`${T("Tiket masuk","Entry ticket")}, ${orang} ${T("orang","guests")} × ${malam} ${T("malam","nights")}`,C.htm*orang*malam]);
 pesananTambah().forEach(t=>baris.push([`${L(t,"nama")} × ${t.n}`,t.harga*t.n]));
 return{malam,baris,total:baris.reduce((a,b)=>a+b[1],0)}}
const estimasi=()=>{const r=C.kamar[S.room],lebih=r.muat&&jumlah(S.guests)>r.muat?`<p class="warn">${T(`${L(r,"nama")} untuk maksimal ${r.muat} orang. Pilih paket lain atau tanyakan lewat WhatsApp.`,`${L(r,"nama")} fits up to ${r.muat} guests. Choose another package or ask us on WhatsApp.`)}</p>`:"";
 if(!S.out)return lebih;const h=hitung();
 return lebih+`<dl class="bill">${h.baris.map(([a,b])=>`<div><dt>${a}</dt><dd>${rp(b)}</dd></div>`).join("")}<div class="sum"><dt>${T("Perkiraan total","Estimated total")}</dt><dd>${rp(h.total)}</dd></div></dl>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const thumb=i=>`<button class="thumb" data-foto="${i}" aria-label="${T("Lihat foto","View photo")}: ${L(C.galeri[i],"judul")}"><img src="${C.galeri[i].file}" alt="" loading="lazy"></button>`;
const stay=()=>`<div class="stay"><div>${T("Masuk","Check-in")}<b>${tgl(S.in)}</b></div><div>${T("Keluar","Check-out")}<b>${tgl(S.out)}</b></div></div>`;
const link=(url,nama,ket)=>`<a href="${url}" target="_blank" rel="noopener"><b>${nama}</b><span>${ket}</span></a>`;
const kartu=([k,r])=>`<button class="room" data-room="${k}">${r.foto?`<img src="${r.foto}" alt="">`:""}<div><b>${L(r,"nama")}</b><span>${rp(r.harga)}</span>${r.weekend?`<small class="end">Weekend ${rp(r.weekend)}</small>`:""}<small>${L(r,"isi")}</small></div></button>`;
const video=()=>C.video?`<div class="video"><button data-video aria-label="${T("Putar video TikTok","Play TikTok video")}"><img src="senja.jpg" alt=""><span>${T("Putar video","Play video")}</span></button></div>
 <p class="note">${T("Video tidak muncul?","Video not showing?")} <a href="https://www.tiktok.com/@ranacampersite/video/${C.video}" target="_blank" rel="noopener">${T("Buka di TikTok","Open on TikTok")}</a></p>`:"";
// jarak garis lurus (km) dari Rana ke titik [lintang, bujur]
function jarak([lat,lon]){const k=Math.PI/180,[x,y]=C.lokasi,h=Math.sin((lat-y)*k/2)**2+Math.cos(y*k)*Math.cos(lat*k)*Math.sin((lon-x)*k/2)**2;return 12742*Math.asin(Math.sqrt(h))}
const views={
 home:()=>`<button class="arch" data-foto="0" aria-label="${T("Lihat galeri foto","Open photo gallery")}"><img src="luar.jpg" alt="${T("Kabin kayu Rana beratap lengkung","Rana wooden cabin with a curved roof")}"></button>
 <div class="intro"><h1>Rana Campersite</h1><p>Sembalun Lawang, Lombok</p></div>
 <button class="main" data-go="cal">${T("Cek ketersediaan","Check availability")}</button>
 <a class="wx" href="${urlCuaca()}" target="_blank" rel="noopener"><div id="weather">${cuaca()}</div><em>${T("Cek di Weather.com","Check on Weather.com")} ↗</em></a>
 <h3>${T("Sekitar Rana","Nearby")}</h3><div class="links dekat">${link(`https://www.google.com/maps/dir/?api=1&origin=${C.lokasi[1]},${C.lokasi[0]}&destination=Bandara+Internasional+Lombok`,T("Bandara Lombok","Lombok Airport"),"80–90 km")}${C.dekat.map(p=>{const m=jarak(p.titik);return link(`https://www.google.com/maps/dir/?api=1&origin=${C.lokasi[1]},${C.lokasi[0]}&destination=${p.titik}`,L(p,"nama"),m<1?Math.round(m*10)*100+" m":m.toLocaleString(loc(),{maximumFractionDigits:1})+" km")}).join("")}</div>`,
 rooms:()=>`<h2>${T("Pilih penginapan","Choose your stay")}</h2><p class="note">${T("Per malam","Per night")}</p>${Object.entries(C.kamar).map(kartu).join("")}
 <h3>${T("Tambahan","Add-ons")}</h3><ul class="price">${Object.values(C.tambahan).map(t=>`<li><b>${L(t,"nama")}</b><span>${rp(t.harga)}</span><small>${L(t,"satuan")[0].toUpperCase()+L(t,"satuan").slice(1)}. ${L(t,"isi")}</small></li>`).join("")}</ul>`,
 media:()=>`<h2>${T("Galeri","Gallery")}</h2>${video()}<div class="grid">${C.galeri.map((g,i)=>g.tamu?"":thumb(i)).join("")}</div>${C.galeri.some(g=>g.tamu)?`<h3>${T("Foto tamu","Guest photos")}</h3>`:""}<div class="grid">${C.galeri.map((g,i)=>g.tamu?thumb(i):"").join("")}</div>
 <div class="links">${link("https://instagram.com/ranacampersite","Instagram","@ranacampersite")}${link("https://www.tiktok.com/@ranacampersite","TikTok","@ranacampersite")}</div>`,
 ulas:()=>`<h2>${T("Ulasan tamu","Guest reviews")}</h2>
 <div class="score"><strong>${T("5,0","5.0")}</strong><div><span class="stars" role="img" aria-label="${T("Bintang lima dari lima","Five out of five stars")}">★★★★★</span>${T("10 ulasan Google","10 Google reviews")}</div></div>
 <div class="links">${link("https://www.google.co.id/travel/hotels/entity/CgsI59yz0oLQ86LRARAB",T("Baca di Google","Read on Google"),T("Semua ulasan","All reviews"))}${link("https://www.agoda.com/id-id/rana-campersite","Agoda",T("Lihat halaman","View listing"))}${link("https://www.traveloka.com/id-id/hotel/indonesia/rana-campersite-9000008394707","Traveloka",T("Lihat halaman","View listing"))}</div>`,
 cal:()=>{const m=S.month,y=m.getFullYear(),n=m.getMonth();let cells=T("MSSRKJS","SMTWTFS").split("").map(x=>`<small>${x}</small>`).join("")+"<i></i>".repeat(m.getDay());
  for(let i=1;i<=new Date(y,n+1,0).getDate();i++){const d=iso(new Date(y,n,i,12)),f=full(S.room,d),checkoutOk=S.in&&!S.out&&d>S.in&&!clash(S.room,S.in,d);
   cells+=`<button data-day="${d}" class="${f?"full":""} ${d===S.in||d===S.out||(d>S.in&&d<S.out)?"pick":""}" ${d<today||(f&&!checkoutOk)?"disabled":""}>${i}</button>`}
  return `<h2>${T("Pilih tanggal","Choose dates")}</h2><select id="room" aria-label="${T("Jenis kamar","Stay type")}">${options()}</select><div class="month"><button data-month="-1" aria-label="${T("Bulan sebelumnya","Previous month")}">${T("Mundur","Previous")}</button><b>${m.toLocaleDateString(loc(),{month:"long",year:"numeric"})}</b><button data-month="1" aria-label="${T("Bulan berikutnya","Next month")}">${T("Maju","Next")}</button></div><div class="cal">${cells}</div>${stay()}<p class="note">${A.updated?T("Tanggal yang dicoret sudah penuh. ","Crossed-out dates are full. "):""}${status()}</p>${S.out?estimasi():""}${S.out?'<button class="main" data-go="book">'+T("Lanjut reservasi","Continue to reservation")+'</button>':""}`},
 book:()=>`<h2>${T("Reservasi","Reservation")}</h2><label>${T("Jenis kamar","Stay type")}<select id="room">${options()}</select></label>${stay()}<button class="ubah" data-go="cal">${T("Ubah tanggal","Change dates")}</button><label>${T("Nama lengkap","Full name")}<input id="name" autocomplete="name" value="${esc(S.name)}"></label><label>${T("Jumlah tamu","Guests")}<input id="guests" type="number" min="1" value="${esc(S.guests)}"></label><h3>${T("Tambahan","Add-ons")}</h3>${Object.entries(C.tambahan).map(([k,t])=>`<label class="qty"><span>${L(t,"nama")}<small>${rp(t.harga)} ${L(t,"satuan")}</small>${k==="sarapan"||k==="grill"?`<small class="batas">${T("Pesan paling lambat","Order by")} ${k==="sarapan"?"H-1":"H-2"}</small>`:""}</span><input type="number" min="0" inputmode="numeric" data-extra="${k}" value="${jumlah(S.extra[k])}"></label>`).join("")}<div id="total">${estimasi()}</div><button class="main" id="send">${T("Kirim lewat WhatsApp","Send via WhatsApp")}</button><p id="msg" role="alert"></p>`
};
let shown;
function render(){const v=views[location.hash.slice(1)]?location.hash.slice(1):"home",b=$("#body"),y=v===shown?b.scrollTop:0;shown=v;b.innerHTML=views[v]();b.scrollTop=y;$("#back").hidden=v==="home";document.querySelectorAll("nav button").forEach(x=>{const on=x.dataset.go===v;x.classList.toggle("on",on);on?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current")})}
let depth=0;
const go=v=>{if(location.hash==="#"+v)return;depth++;location.hash=v};
$("#back").onclick=()=>{if(depth>0){depth--;history.back()}else location.hash="home"};
addEventListener("hashchange",render);
$("#size").onclick=e=>{e.target.setAttribute("aria-expanded",$("#panel").classList.toggle("big"));label()};
$("#panel").addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if(d.go)go(d.go);
 if("video" in d)t.parentElement.innerHTML=`<iframe src="https://www.tiktok.com/player/v1/${C.video}?autoplay=1&rel=0&description=0&music_info=0" title="${T("Video Rana Campersite di TikTok","Rana Campersite video on TikTok")}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
 if(d.foto)buka(+d.foto);
 if(d.room){S.room=d.room;S.in=S.out="";go("cal")}
 if(d.month){S.month=new Date(S.month.getFullYear(),S.month.getMonth()+ +d.month,1);render()}
 if(d.day){if(!S.in||S.out||d.day<=S.in||clash(S.room,S.in,d.day)){if(full(S.room,d.day))return;S.in=d.day;S.out=""}else S.out=d.day;render()}
 if(t.id==="send"){if(!S.name.trim()||!S.out){$("#msg").textContent=T("Isi nama dan pilih tanggal masuk serta keluar dulu.","Enter your name and choose check-in and check-out dates first.");return}
  const muat=C.kamar[S.room].muat;if(muat&&jumlah(S.guests)>muat){$("#msg").textContent=T(`Maksimal ${muat} tamu untuk paket ini.`,`This package fits up to ${muat} guests.`);return}
  const tambah=pesananTambah().map(t=>`${L(t,"nama")} × ${t.n}${t.hitung?" "+L(t,"hitung"):""}`).join(", ");
  const nama=L(C.kamar[S.room],"nama"),total=rp(hitung().total);
  const text=T(`Halo Rana Campersite, saya ${S.name}. Mau pesan ${nama}, masuk ${tgl(S.in)}, keluar ${tgl(S.out)}, ${S.guests} tamu.${tambah?` Tambahan: ${tambah}.`:""} Perkiraan total ${total}. Apakah tersedia?`,
   `Hello Rana Campersite, my name is ${S.name}. I would like to book ${nama}, check-in ${tgl(S.in)}, check-out ${tgl(S.out)}, ${S.guests} guests.${tambah?` Add-ons: ${tambah}.`:""} Estimated total ${total}. Is it available?`);
  window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`,"_blank","noopener")}
});
$("#panel").addEventListener("input",e=>{const t=e.target;if(t.id==="name")S.name=t.value;if(t.id==="guests")S.guests=t.value;if(t.dataset.extra)S.extra[t.dataset.extra]=t.value;if(t.id==="guests"||t.dataset.extra)$("#total").innerHTML=estimasi();if(t.id==="room"){S.room=t.value;S.in=S.out="";render()}});
// geser judul panel ke atas/bawah untuk memperbesar/mengecilkan (HP)
let y0=null;const hd=$("#panel header");
hd.onpointerdown=e=>y0=e.clientY;
hd.onpointerup=e=>{if(y0===null||innerWidth>720)return;const dy=e.clientY-y0;y0=null;if(Math.abs(dy)>40&&(dy<0)!==$("#panel").classList.contains("big"))$("#size").click()};
// galeri layar penuh
let ke=0,asal;
const ring=$("#ring"),SUDUT=45,selisih=(j,n)=>{let d=(((j-ke)%n)+n)%n;return d>n/2?d-n:d};
ring.innerHTML=C.galeri.map((g,i)=>`<div class="kartu" data-i="${i}" style="--n:${i%5}"><img src="${g.file}" alt="" draggable="false"></div>`).join("");
const putar=(tambah=0)=>[...ring.children].forEach((k,j)=>{const d=selisih(j,C.galeri.length);k.style.setProperty("--a",`${d*SUDUT+tambah}deg`);k.style.visibility=Math.abs(d)>2?"hidden":"visible"});
function galeri(){const n=C.galeri.length,i=((ke%n)+n)%n,g=C.galeri[i];putar();[...ring.children].forEach((k,j)=>{k.classList.toggle("depan",j===i);k.firstChild.alt=j===i?L(g,"judul"):""});$("#judul").textContent=L(g,"judul");$("#cerita").textContent=L(g,"cerita");$("#urut").textContent=`${i+1} / ${n}`}
function buka(i=0){if($(".video iframe"))render(); // hentikan video di belakang galeri
 if($("#modal").hidden)asal=document.activeElement;ke=i;galeri();$("#modal").hidden=false;$("#panel").inert=$("#tools").inert=true;$("#close").focus()}
const tutup=()=>{if($("#modal").hidden)return;$("#modal").hidden=true;$("#panel").inert=$("#tools").inert=false;asal?.focus()};
const geser=n=>{ke+=n;galeri()};
$("#close").onclick=tutup;$("#prev").onclick=()=>geser(-1);$("#next").onclick=()=>geser(1);
$("#modal").onclick=e=>{if(e.target.id==="modal")tutup()};
// seret untuk memutar, ketuk foto samping untuk membawanya ke depan
const pg=$("#panggung");let x0=null,kena;
pg.onpointerdown=e=>{x0=e.clientX;kena=e.target.closest(".kartu");pg.setPointerCapture(e.pointerId);pg.classList.add("seret")};
pg.onpointermove=e=>{if(x0!==null)putar((e.clientX-x0)*.3)};
pg.onpointerup=e=>{if(x0===null)return;const dx=e.clientX-x0,n=C.galeri.length;x0=null;pg.classList.remove("seret");
 if(Math.abs(dx)>8)ke-=Math.round(dx*.3/SUDUT)||Math.sign(dx);else if(kena){let d=(((+kena.dataset.i-ke)%n)+n)%n;if(d>n/2)d-=n;ke+=d}galeri()};
pg.onpointercancel=()=>{x0=null;pg.classList.remove("seret");galeri()};
addEventListener("keydown",e=>{if($("#modal").hidden)return;if(e.key==="Escape")tutup();if(e.key==="ArrowLeft")geser(-1);if(e.key==="ArrowRight")geser(1)});addEventListener("hashchange",tutup);
fetch(`https://api.open-meteo.com/v1/forecast?latitude=${C.lokasi[1]}&longitude=${C.lokasi[0]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m&timezone=auto&forecast_days=3`)
 .then(r=>r.json()).then(({daily:d,current:c})=>{ramalan=d;kini=c?.temperature_2m}).catch(()=>{gagal=true}).finally(()=>{const w=$("#weather");if(w)w.innerHTML=cuaca()});

// Peta 3D: OpenFreeMap (peta) + Terrain Tiles AWS (ketinggian), tanpa API key
// malam otomatis pukul 17.00–06.00 WITA, langsung saat halaman dibuka
const jamRana=(new Date().getUTCHours()+8)%24;
const tema=m=>{document.documentElement.classList.toggle("malam",m);$('meta[name="theme-color"]').content=m?"#151917":"#ffffff"};
tema(jamRana>=17||jamRana<6);
let flat=false,dusk=false,jeda=[],adeganKe=-1;
const adegan=()=>[[T("Puncak Rinjani, 3.726 meter","Rinjani summit, 3,726 metres"),[116.4575,-8.4114],12.8,20],[T("Lembah Sembalun","Sembalun Valley"),C.lokasi,12.5,110],["Rana Campersite",C.lokasi,16.5,220]];
function label(){
 document.documentElement.lang=lang;
 const big=$("#panel").classList.contains("big"),set=(q,v)=>$(q).textContent=v,aria=(q,v)=>$(q).setAttribute("aria-label",v);
 set("#lang",T("EN","ID"));aria("#lang",T("Switch to English","Ganti ke bahasa Indonesia"));
 set("#back",T("Kembali","Back"));set("#size",big?T("Kecilkan","Shrink"):T("Perbesar","Expand"));
 [["rooms","Kamar","Rooms"],["cal","Kalender","Calendar"],["media","Galeri","Gallery"],["ulas","Ulasan","Reviews"],["book","Reservasi","Reserve"]].forEach(([k,a,b])=>set(`nav [data-go=${k}]`,T(a,b)));
 set("#pusat",T("Ke Rana","To Rana"));set("#tur",jeda.length?T("Hentikan","Stop"):T("Tur udara","Air tour"));
 set("#tilt",flat?T("Lihat 3D","3D view"):T("Lihat 2D","2D view"));set("#dusk",document.documentElement.classList.contains("malam")?T("Siang","Day"):T("Malam","Night"));set("#rute",T("Rute","Route"));
 set("#prev",T("Sebelumnya","Previous"));set("#next",T("Berikutnya","Next"));set("#close",T("Tutup","Close"));
 aria("#tools",T("Kontrol peta","Map controls"));aria("#modal",T("Galeri Rana","Rana gallery"));
 $(".pin")?.setAttribute("aria-label",T("Rana Campersite, lihat dari dekat","Rana Campersite, see it up close"));
 if(adeganKe>=0)set("#narasi",adegan()[adeganKe][0]);
}
$("#lang").onclick=()=>{lang=T("en","id");try{localStorage.setItem("lang",lang)}catch{}label();render()};
label();render(); // tampilkan panel dulu, supaya tidak kosong kalau peta gagal

// warna alam: ketinggian diberi warna sawah, hutan, lalu batuan puncak
function hutan(map){
 const cat=(id,k,v)=>{try{map.setPaintProperty(id,k,v)}catch(e){}};
 const lapis=map.getStyle().layers;
 lapis.forEach(l=>{const i=l.id;
  if(l.type==="background")cat(i,"background-color","#8fb46a");
  else if(l.type==="fill"){if(/water/.test(i))cat(i,"fill-color","#4f9aa8");else if(/wood|forest/.test(i)){cat(i,"fill-color","#2f6b3a");cat(i,"fill-opacity",.8)}else if(/grass|park|landcover|landuse/.test(i))cat(i,"fill-color","#7fae5a")}
  else if(l.type==="line"&&/water/.test(i))cat(i,"line-color","#4f9aa8");
  else if(l.type==="symbol"){cat(i,"text-color","#14301d");cat(i,"text-halo-color","#f3f6e8")}});
 try{map.addSource("warna",{type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14});
  map.addLayer({id:"tinggi",type:"color-relief",source:"warna",paint:{"color-relief-opacity":.85,"color-relief-color":["interpolate",["linear"],["elevation"],0,"#a9c778",900,"#8db862",1200,"#6f9f4c",1500,"#3f7d3c",2000,"#245c33",2500,"#1c4a2e",2900,"#5d6b3f",3300,"#8a7a5c",3726,"#d6cdbb"]}},lapis.find(l=>l.type==="line")?.id)}catch(e){}
}
$("#dusk").onclick=()=>{tema(!document.documentElement.classList.contains("malam"));label()};
if(window.maplibregl){
 const map=new maplibregl.Map({container:"map",style:"https://tiles.openfreemap.org/styles/liberty",center:C.lokasi,zoom:12.6,pitch:70,bearing:-125,maxPitch:80});
 const pad=()=>innerWidth>720?{left:408}:{bottom:innerHeight*.58};
 // pandangan awal: cari zoom yang memuat pin Rana dan puncak Rinjani di area yang tidak tertutup panel
 const PUNCAK=[116.4573,-8.4111];
 const home=()=>{
  const p=$("#panel").getBoundingClientRect(),w=innerWidth,h=innerHeight,hp=w<=720;
  // sasaran di layar: puncak di atas, pin Rana agak ke tengah bawah
  const x=hp?w/2:p.right+(w-p.right)*.38,yPuncak=hp?110:h*.21,yRana=hp?Math.max(p.top-22,yPuncak+120):h*.63;
  map.stop();
  map.jumpTo({center:[(C.lokasi[0]+PUNCAK[0])/2,(C.lokasi[1]+PUNCAK[1])/2],zoom:12,pitch:66,bearing:-126,padding:{left:0,top:0,right:0,bottom:0}});
  for(let i=0;i<8;i++){
   let a=map.project(C.lokasi),b=map.project(PUNCAK);
   const z=Math.log2((yRana-yPuncak)/Math.max(a.y-b.y,20));
   map.jumpTo({zoom:Math.min(14,Math.max(9.5,map.getZoom()+z*.7))});
   a=map.project(C.lokasi);b=map.project(PUNCAK);
   map.panBy([(a.x+b.x)/2-x,(a.y+b.y)/2-(yRana+yPuncak)/2],{duration:0});
  }
 };
 map.on("load",()=>{
  const dem={type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14,attribution:"Terrain Tiles (AWS)"};
  map.addSource("dem",dem);map.addSource("shade",dem);
  map.addLayer({id:"shade",type:"hillshade",source:"shade",paint:{"hillshade-exaggeration":.35}},map.getStyle().layers.find(l=>l.type==="symbol")?.id);
  map.setTerrain({source:"dem",exaggeration:1.6});
  hutan(map);
  map.setSky({"sky-color":"#7fb8e0","horizon-color":"#e8f2e4","fog-color":"#b9d1ba","sky-horizon-blend":.6,"horizon-fog-blend":.5});
  map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"bottom-right");
  // titik sekitar: hanya muncul kalau peta diperbesar
  const atur=()=>{const dekatkan=map.getZoom()>=14;$("#map").classList.toggle("dekat-titik",dekatkan);if(!dekatkan)document.querySelectorAll(".maplibregl-popup").forEach(x=>x.remove())};
  map.on("zoom",atur);
  // titik sekitar yang bisa diketuk
  [{nama:"Puncak Rinjani 3.726 m",nama_en:"Rinjani summit 3,726 m",titik:[-8.4111,116.4573]},...C.dekat].forEach(p=>{
   const t=document.createElement("button");t.type="button";t.className="titik"+(p.nama.startsWith("Puncak")?" tetap":"");setTimeout(atur);t.textContent=L(p,"nama");
   t.onclick=e=>{e.stopPropagation();stopTur();const at=[p.titik[1],p.titik[0]];
    const isi=document.createElement("div");isi.innerHTML=`<b>${L(p,"nama")}</b><a href="https://www.google.com/maps/dir/?api=1&origin=${C.lokasi[1]},${C.lokasi[0]}&destination=${p.titik}" target="_blank" rel="noopener">${T("Buka rute","Open route")} ↗</a>`;
    document.querySelectorAll(".maplibregl-popup").forEach(x=>x.remove());
    new maplibregl.Popup({offset:22,closeButton:false}).setLngLat(at).setDOMContent(isi).addTo(map);
    map.flyTo({center:at,zoom:14,pitch:70,padding:pad(),duration:2500,essential:true})};
   new maplibregl.Marker({element:t,anchor:"bottom"}).setLngLat([p.titik[1],p.titik[0]]).addTo(map)});
  const pin=document.createElement("button");pin.type="button";pin.className="pin";
  pin.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C7 5 3.500 11 3 22h6v-6h6v6h6C20.500 11 17 5 12 2Z"/></svg><span>Rana Campersite</span>`;
  pin.setAttribute("aria-label",T("Rana Campersite, lihat dari dekat","Rana Campersite, see it up close"));
  // foto melingkar 3D di atas titik Rana
  const orbit=document.createElement("div");orbit.className="orbit";orbit.hidden=true;
  orbit.innerHTML=`<div class="putaran">${[...new Set([0,2,...C.galeri.map((g,i)=>g.tamu?i:-1).filter(i=>i>=0).slice(0,6),1,3,4,5,6,7])].slice(0,8).map((i,n)=>{const g=C.galeri[i];return `<button type="button" data-i="${i}" style="--a:${n*45}deg" aria-label="${L(g,"judul")}"><img src="${g.file}" alt="" draggable="false"></button>`}).join("")}</div>`;
  const cincin=orbit.firstChild;let sdt=0,awalX=null,asalSdt,geserJauh=0,bingkai;
  const jalan=()=>{if(awalX===null&&!matchMedia("(prefers-reduced-motion:reduce)").matches)sdt+=.15;cincin.style.setProperty("--putar",sdt+"deg");bingkai=requestAnimationFrame(jalan)};
  ["mousedown","touchstart","dblclick","wheel"].forEach(x=>orbit.addEventListener(x,e=>e.stopPropagation()));
  orbit.onpointerdown=e=>{e.stopPropagation();awalX=e.clientX;asalSdt=sdt;geserJauh=0};
  addEventListener("pointermove",e=>{if(awalX===null)return;geserJauh=Math.max(geserJauh,Math.abs(e.clientX-awalX));sdt=asalSdt+(e.clientX-awalX)*.5});
  addEventListener("pointerup",()=>awalX=null);addEventListener("pointercancel",()=>awalX=null);
  orbit.onclick=e=>{e.stopPropagation();const f=e.target.closest("button");if(f&&geserJauh<8)buka(+f.dataset.i)};
  new maplibregl.Marker({element:orbit,anchor:"bottom",offset:[0,-80]}).setLngLat(C.lokasi).addTo(map);
  const dekat=()=>{cancelAnimationFrame(bingkai);
   if(!orbit.hidden){orbit.hidden=true;return}
   if(innerWidth<=720&&$("#panel").classList.contains("big"))$("#size").click();
   orbit.hidden=false;jalan();map.stop();map.flyTo({center:C.lokasi,zoom:17,pitch:60,bearing:-30,padding:pad(),offset:[0,130],duration:1800,essential:true})};
  pin.onclick=dekat;
  new maplibregl.Marker({element:pin,anchor:"bottom",offset:[0,-10]}).setLngLat(C.lokasi).addTo(map);
  // pandangan awal = tombol "Ke Rana". Tinggi gunung dimuat belakangan, jadi posisi dihitung ulang
  // tiap peta selesai memuat, sampai hasilnya tetap atau pengunjung mulai menyentuh peta
  let disentuh=false,lalu=null,kali=0;
  const sentuh=()=>{disentuh=true};
  ["pointerdown","touchstart","wheel","keydown"].forEach(x=>$("#map").addEventListener(x,sentuh,{capture:true,passive:true}));
  $("#tools").addEventListener("click",e=>{if(e.isTrusted)sentuh()}); // klik otomatis mode malam tidak dihitung
  const rapikan=()=>{
   if(disentuh){map.off("idle",rapikan);return}
   home();kali++;
   const c=map.getCenter(),kini=[map.getZoom(),c.lng,c.lat];
   if(kali>=8||(lalu&&kini.every((v,i)=>Math.abs(v-lalu[i])<[.02,.0005,.0005][i])))map.off("idle",rapikan);
   else map.triggerRepaint();
   lalu=kini};
  home();map.on("idle",rapikan);
  const jam=(new Date().getUTCHours()+8)%24;if(jam>=17||jam<6)$("#dusk").click();
 });
 $("#dusk").onclick=()=>{dusk=!dusk;tema(dusk);label();
  map.setSky({"sky-color":dusk?"#2b3566":"#8ec5ea","horizon-color":dusk?"#56688a":"#eaf4f8","fog-color":dusk?"#34465a":"#dfe9ec","sky-horizon-blend":.6,"horizon-fog-blend":.5});
  map.getCanvas().style.filter=dusk?"sepia(.35) saturate(1.3) brightness(.82)":""};
 const stopTur=()=>{if(!jeda.length)return;jeda.forEach(clearTimeout);jeda=[];adeganKe=-1;map.stop();$("#narasi").textContent="";label()};
 $("#tur").onclick=()=>{if(jeda.length)return stopTur();
  adegan().forEach(([,center,zoom,bearing],i)=>jeda.push(setTimeout(()=>{adeganKe=i;$("#narasi").textContent=adegan()[i][0];map.flyTo({center,zoom,bearing,pitch:70,padding:pad(),duration:5500,essential:true})},i*6500)));
  jeda.push(setTimeout(stopTur,19500));label()};
 ["mousedown","touchstart","wheel"].forEach(x=>map.on(x,stopTur));
 $("#rute").onclick=()=>window.open(`https://www.google.com/maps/dir/?api=1&destination=${C.lokasi[1]},${C.lokasi[0]}`,"_blank","noopener");
 $("#pusat").onclick=()=>{stopTur();home()};
 $("#tilt").onclick=()=>{flat=!flat;map.easeTo({pitch:flat?0:68});label()};
}else $("#map").textContent=T("Peta gagal dimuat. Periksa internet lalu muat ulang.","The map failed to load. Check your connection and reload.");

