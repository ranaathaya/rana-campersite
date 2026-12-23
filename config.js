window.CONFIG={
  whatsapp:"6281973207871",
  lokasi:[116.5330,-8.3650], // [bujur, lintang] GANTI dengan titik asli dari Google Maps
  galeri:[
    {file:"luar.jpg",judul:"Pulang ke kabin kayu",cerita:"Rana Campersite, Sembalun Lawang. Tempat alam terasa seperti rumah."},
    {file:"pintu.jpg",judul:"Buka pintunya",cerita:"Di balik pintu geser, atap kayu melengkung tinggi."},
    {file:"kamar.jpg",judul:"Tidur di bawah lengkung kayu",cerita:"Kasur besar, sofa santai, dan lampu hangat di samping tempat tidur."},
    {file:"twin.jpg",judul:"Berdua atau bersama teman",cerita:"Pilihan dua tempat tidur. Tanyakan susunan kamar saat memesan."},
    {file:"teh.jpg",judul:"Seduh yang hangat",cerita:"Ketel, teh, gula, dan air mineral sudah disiapkan."},
    {file:"mandi.jpg",judul:"Kamar mandi di dalam",cerita:"Shower dan toilet duduk di dalam kabin."},
    {file:"jendela.jpg",judul:"Pagi dari balik tirai",cerita:"Bangun dan lihat bukit hijau tepat di depan pintu."},
    {file:"senja.jpg",judul:"Sore bersama bulan",cerita:"Lampu teras menyala, gunung berdiri di kejauhan."}
  ],
  // Harga dalam rupiah per malam (dari highlight Pricelist Instagram)
  htm:40000, // tiket masuk per orang per malam; sudah termasuk di paket kemah
  kamar:{ // unit = jumlah yang tersedia, muat = kapasitas paket
    cabin:{nama:"Cabin",harga:390000,weekend:490000,unit:1,foto:"kamar.jpg",isi:"Kasur besar, kamar mandi dalam, ketel dan teh. Belum termasuk sarapan."},
    kecil:{nama:"Standard Camp",harga:150000,muat:2,unit:1,isi:"2 orang, sudah termasuk tiket masuk."},
    comfort:{nama:"Comfort Camp",harga:200000,muat:2,unit:1,isi:"2 orang, sudah termasuk tiket masuk."},
    besar:{nama:"Family Camp",harga:350000,muat:4,unit:1,isi:"2 sampai 4 orang, sudah termasuk tiket masuk."},
    campervan:{nama:"Campervan Ground",harga:150000,htm:true,unit:1,isi:"Per unit. Tiket masuk Rp40.000 per orang dihitung terpisah."},
    ground:{nama:"Sewa Ground / HTM",harga:40000,perOrang:true,unit:99,isi:"Per orang."}
  },
  tambahan:{
    sarapan:{nama:"Sarapan",harga:25000,satuan:"per orang",isi:"Nasi campur, nasi goreng, atau nasi ayam, dengan air mineral. Pesan paling lambat H-1."},
    grill:{nama:"Paket grill",harga:125000,satuan:"untuk 2 sampai 4 orang",isi:"Ayam fillet 250 g, daging iris 250 g, sayur, bumbu, mentega, sumpit, 1 gas portable. Pesan paling lambat H-2."},
    masak:{nama:"Sewa alat masak",harga:50000,satuan:"per set",isi:"Kompor portable tanpa gas, grill pan, panci, spatula, japit, 2 piring, 2 mangkok, 2 gelas, 2 sendok."},
    meja:{nama:"Sewa meja dan kursi",harga:50000,satuan:"untuk 2 sampai 4 orang",isi:""},
    gas:{nama:"Gas portable",harga:25000,satuan:"per tabung",isi:""}
  }
};
