# Rana Campersite
Website satu layar dengan peta 3D, cuaca Sembalun, kalender ketersediaan, dan pemesanan WhatsApp.

## Online gratis (GitHub Pages)
1. Upload semua file ke repository, termasuk folder .github.
2. Settings > Pages > Deploy from a branch > main > /(root).

## Sambungkan kalender
1. Agoda (YCS): Calendar > Calendar connections > Connect calendars > Copy calendar link.
2. GitHub: Settings > Secrets and variables > Actions, buat ICAL_CABIN, ICAL_KECIL, ICAL_BESAR.
3. Actions > Sinkron kalender > Run workflow.
4. Traveloka: gunakan link iCal jika tersedia dari TERA atau account manager.

Pesanan manual: isi manual.json, contoh {"cabin":[["2026-12-30","2027-01-02"]],"kecil":[],"besar":[]}. Tanggal kedua adalah hari check-out.
Pesanan manual tidak otomatis menutup tanggal di OTA; tutup juga di sana. Sinkron berjalan sekitar tiap jam dan bisa terlambat, jadi konfirmasi sebelum menerima pembayaran.
Foto: simpan foto kabin dengan nama foto.jpg di folder yang sama dengan index.html.

Koordinat peta saat ini masih perkiraan. Ganti di config.js dengan GPS yang tepat.
