# Rana Campersite

Website satu layar dengan peta MapLibre 3D, informasi cuaca, pilihan penginapan, dan formulir inquiry WhatsApp.

## Konfigurasi awal
- Nomor WhatsApp dan titik peta berada di `config.js`. Koordinat saat ini masih perkiraan; ganti dengan GPS lokasi yang sudah diverifikasi.
- Harga cabin belum dicantumkan karena belum dikonfirmasi.
- Cuaca memakai Open-Meteo.
- Peta memakai MapLibre GL JS dan OpenFreeMap.

## Sinkronisasi kalender iCal
1. Di GitHub, buka **Settings → Secrets and variables → Actions**.
2. Tambahkan secret `ICAL_CABIN`, `ICAL_KECIL`, dan `ICAL_BESAR`. Isi dengan URL iCal dari kanal pemesanan yang menyediakan tautan ekspor kalender. Jika lebih dari satu URL untuk tipe yang sama, pisahkan dengan spasi.
3. Buka **Actions → Sinkron kalender → Run workflow** untuk uji awal.
4. Workflow juga berjalan setiap jam dan ketika `manual.json` berubah.

## Pesanan manual
Tambahkan rentang tanggal ke `manual.json`, misalnya:
```json
{"cabin":[["2026-12-30","2027-01-02"]],"kecil":[],"besar":[]}
```
Tanggal kedua adalah tanggal check-out (tidak dihitung sebagai malam terisi). Setelah commit, workflow memperbarui `availability.js`.

## Batasan penting
- Pemeriksaan ketersediaan di website bersifat informatif; bukan sistem reservasi real-time atau penguncian unit. Konfirmasi akhir tetap melalui WhatsApp.
- Sinkronisasi hanya bekerja jika OTA menyediakan URL iCal yang dapat diakses. Ini bukan integrasi API resmi Traveloka/Agoda dan tidak otomatis menutup kalender di OTA.
- Sinkronisasi berjalan kira-kira setiap jam; perubahan dapat terlambat.
- Parser iCal ini membaca tanggal DTSTART/DTEND dasar. Kalender dengan aturan pengulangan kompleks/timezone khusus perlu diuji sebelum dipakai operasional.
- Jangan menaruh URL iCal di file publik; simpan hanya di GitHub Actions Secrets.

## GitHub Pages
Pilih **Settings → Pages → Deploy from a branch → main → /(root)**.
