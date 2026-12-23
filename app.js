const WHATSAPP_NUMBER = "628XXXXXXXXXX"; // Ganti dengan nomor WhatsApp resmi Rana Campersite.
const views = ["discover","stay","booking"];
const labels = {discover:"A HIDEAWAY IN THE HIGHLANDS",stay:"CHOOSE YOUR EXPERIENCE",booking:"MAKE IT A REAL GETAWAY"};
function showView(name){
  if(!views.includes(name)) return;
  views.forEach(v=>document.getElementById("view"+v[0].toUpperCase()+v.slice(1))?.classList.toggle("active",v===name));
  document.getElementById("panelKicker").textContent=labels[name];
  document.querySelectorAll(".dock-item").forEach(b=>b.classList.toggle("selected",b.dataset.view===name));
  const index=views.indexOf(name)+1;
  document.querySelector(".panel-index").textContent="0"+index+" / 03";
}
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));
document.querySelectorAll(".stay-option").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".stay-option").forEach(b=>b.classList.remove("chosen"));
  button.classList.add("chosen");
  const select=document.getElementById("stayType");
  if(select) select.value=button.dataset.choice;
  showView("booking");
}));
const today=new Date();
const localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const checkin=document.getElementById("checkin"),checkout=document.getElementById("checkout");
if(checkin&&checkout){checkin.min=localDate;checkout.min=localDate;checkin.addEventListener("change",()=>{checkout.min=checkin.value||localDate;if(checkout.value&&checkout.value<=checkin.value)checkout.value="";});}
document.getElementById("bookingForm")?.addEventListener("submit",event=>{
  event.preventDefault();
  if(WHATSAPP_NUMBER==="628XXXXXXXXXX"){alert("Nomor WhatsApp belum diatur. Hubungi pengelola Rana Campersite.");return;}
  const f=new FormData(event.currentTarget);
  const message=["Halo Rana Campersite, saya ingin bertanya tentang pemesanan.","",`Nama: ${f.get("guestName")}`,`Check-in: ${f.get("checkin")}`,`Check-out: ${f.get("checkout")}`,`Pilihan menginap: ${f.get("stayType")}`,`Jumlah tamu: ${f.get("guests")}`,"","Mohon info ketersediaan dan detailnya. Terima kasih."].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
});
