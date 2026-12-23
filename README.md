# Rana Campersite
Coba: klik dua kali index.html (perlu internet).

## Online gratis (GitHub Pages)
1. Upload SEMUA isi folder ini, termasuk folder .github, ke repository.
2. Settings > Pages > Deploy from a branch > main.

## Sambungkan kalender
1. Agoda (YCS): Calendar > Calendar connections > Connect calendars > Copy calendar link.
2. GitHub: Settings > Secrets and variables > Actions, buat ICAL_CABIN, ICAL_KECIL, ICAL_BESAR (satu link per baris).
3. Actions > Sinkron kalender > Run workflow.
4. Traveloka: cek di TERA atau tanya account manager apakah ada link iCal. Kalau ada, tambahkan di secret yang sama.

Pesanan langsung / WhatsApp: isi manual.json, contoh {"cabin":[["2026-12-30","2027-01-02"]],"kecil":[],"besar":[]}
(tanggal kedua = hari keluar). Pesanan ini TIDAK otomatis menutup tanggal di OTA, tutup juga di sana.
Sinkron sekitar tiap jam dan bisa terlambat, jadi tetap konfirmasi sebelum menerima pembayaran.
Foto: simpan foto kabin dengan nama foto.jpg di folder yang sama dengan index.html.
Layar pembuka: taruh logo.png (latar transparan) dan video.mp4 di folder yang sama.
