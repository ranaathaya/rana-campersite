const WHATSAPP_NUMBER = "628XXXXXXXXXX"; // Ganti dengan nomor WhatsApp Rana Campersite.

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");

if (checkinInput && checkoutInput) {
  checkinInput.min = localDate;
  checkoutInput.min = localDate;

  checkinInput.addEventListener("change", () => {
    checkoutInput.min = checkinInput.value || localDate;
    if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
      checkoutInput.value = "";
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (WHATSAPP_NUMBER === "628XXXXXXXXXX") {
    alert("Nomor WhatsApp belum diatur. Silakan hubungi pengelola Rana Campersite.");
    return;
  }

  const form = new FormData(event.currentTarget);
  const message = [
    "Halo Rana Campersite, saya ingin bertanya tentang pemesanan.",
    "",
    `Nama: ${form.get("guestName")}`,
    `Check-in: ${form.get("checkin")}`,
    `Check-out: ${form.get("checkout")}`,
    `Pilihan menginap: ${form.get("stayType")}`,
    `Jumlah tamu: ${form.get("guests")}`,
    "",
    "Mohon info ketersediaan dan detailnya. Terima kasih."
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
