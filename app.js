const CONFIG=window.CONFIG||{};
const AVAIL=window.AVAIL||{updated:null,booked:{cabin:[],kecil:[],besar:[]}};
const views=["discover","stay","booking"];
const labels={discover:"A HIDEAWAY IN THE HIGHLANDS",stay:"CHOOSE YOUR EXPERIENCE",booking:"MAKE IT A REAL GETAWAY"};
const $=s=>document.querySelector(s);
function showView(name){
 if(!views.includes(name))return;
 views.forEach(v=>$("#view"+v[0].toUpperCase()+v.slice(1))?.classList.toggle("active",v===name));
 $("#panelKicker").textContent=labels[name];
 document.querySelectorAll(".dock-item").forEach(b=>b.classList.toggle("selected",b.dataset.view===name));
 $(".panel-index").textContent="0"+(views.indexOf(name)+1)+" / 03";
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll(".stay-option").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".stay-option").forEach(x=>x.classList.remove("chosen"));
 b.classList.add("chosen");$("#stayType").value=b.dataset.choice;showView("booking");checkAvailability();
}));
const today=new Date(),localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const checkin=$("#checkin"),checkout=$("#checkout"),stayType=$("#stayType"),availability=$("#availabilityStatus");
if(checkin&&checkout){
 checkin.min=localDate;checkout.min=localDate;
 checkin.addEventListener("change",()=>{checkout.min=checkin.value||localDate;if(checkout.value&&checkout.value<=checkin.value)checkout.value="";checkAvailability();});
 checkout.addEventListener("change",checkAvailability);
 stayType.addEventListener("change",checkAvailability);
}
const typeKey=value=>value.startsWith("Small Tent")?"kecil":value.startsWith("Large Tent")?"besar":"cabin";
const dateLabel=value=>value?new Date(value+"T12:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}):"";
function hasConflict(key,start,end){
 const bookings=AVAIL.booked?.[key]||[],units=CONFIG.kamar?.[key]?.unit||1;
 for(let d=new Date(start+"T12:00:00");d<new Date(end+"T12:00:00");d.setDate(d.getDate()+1)){
  const day=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
  const occupied=bookings.filter(([a,b])=>day>=a&&day<b).length;
  if(occupied>=units)return true;
 }
 return false;
}
function checkAvailability(){
 if(!availability)return;
 if(!checkin.value||!checkout.value||checkout.value<=checkin.value){availability.textContent="Pilih tanggal check-in dan check-out untuk memeriksa kalender.";availability.className="availability-status neutral";return;}
 if(!AVAIL.updated){availability.textContent="Kalender belum diperbarui. Tanggal akan dikonfirmasi oleh tim Rana melalui WhatsApp.";availability.className="availability-status neutral";return;}
 const key=typeKey(stayType.value);
 if(hasConflict(key,checkin.value,checkout.value)){availability.textContent="Tanggal tersebut tercatat penuh pada kalender yang tersinkron. Silakan pilih tanggal lain atau hubungi tim Rana untuk konfirmasi.";availability.className="availability-status unavailable";}
 else{availability.textContent=(AVAIL.sources>0?"Tidak ada bentrok pada kalender iCal yang tersinkron.":"Tidak ada bentrok pada daftar pesanan manual yang tercatat.")+" Ketersediaan akhir tetap dikonfirmasi oleh tim Rana.";availability.className="availability-status available";}
}
$("#bookingForm")?.addEventListener("submit",event=>{
 event.preventDefault();
 const number=CONFIG.whatsapp||"";
 if(!number){alert("Nomor WhatsApp belum diatur.");return;}
 if(checkout.value<=checkin.value){alert("Tanggal check-out harus setelah check-in.");return;}
 const f=new FormData(event.currentTarget);
 const key=typeKey(f.get("stayType"));
 if(AVAIL.updated&&hasConflict(key,f.get("checkin"),f.get("checkout"))){alert("Tanggal tercatat penuh pada kalender tersinkron. Silakan pilih tanggal lain.");return;}
 const message=["Halo Rana Campersite, saya ingin bertanya tentang pemesanan.","",`Nama: ${f.get("guestName")}`,`Check-in: ${f.get("checkin")}`,`Check-out: ${f.get("checkout")}`,`Pilihan menginap: ${f.get("stayType")}`,`Jumlah tamu: ${f.get("guests")}`,"","Mohon konfirmasi ketersediaan dan detailnya. Terima kasih."].join("\n");
 window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
});
const weather=$("#weatherSummary");
if(weather&&CONFIG.lokasi){
 fetch(`https://api.open-meteo.com/v1/forecast?latitude=${CONFIG.lokasi[1]}&longitude=${CONFIG.lokasi[0]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`)
 .then(r=>{if(!r.ok)throw Error("Weather unavailable");return r.json();})
 .then(({daily})=>{weather.innerHTML=daily.time.map((d,i)=>`<span><b>${["Hari ini","Besok","Lusa"][i]}</b> ${Math.round(d.temperature_2m_min[i])}–${Math.round(d.temperature_2m_max[i])}°C · Hujan ${daily.precipitation_probability_max[i]??"-"}%</span>`).join("");})
 .catch(()=>{weather.textContent="Info cuaca sementara tidak tersedia.";});
}
const updated=$("#calendarUpdated");
if(updated)updated.textContent=AVAIL.updated?"Sinkron terakhir: "+new Date(AVAIL.updated).toLocaleString("id-ID"):"Kalender belum tersambung otomatis; konfirmasi via WhatsApp.";
showView("discover");
