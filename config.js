window.CONFIG={
  whatsapp:"6281973207871",
  lokasi:[116.5233636,-8.363107], // [bujur, lintang] dari Google Maps (JGPF+P9J, Sembalun Lawang)
  video:"7721475414593391873", // ID video TikTok (angka di ujung link videonya)
  galeri:[
    {file:"luar.jpg",judul:"Pulang ke kabin kayu",cerita:"Rana Campersite, Sembalun Lawang. Tempat alam terasa seperti rumah.",judul_en:"Come home to the cabin",cerita_en:"Rana Campersite, Sembalun Lawang. Where nature feels like home."},
    {file:"pintu.jpg",judul:"Buka pintunya",cerita:"Di balik pintu geser, atap kayu melengkung tinggi.",judul_en:"Open the door",cerita_en:"Behind the sliding door, a curved wooden roof rises high."},
    {file:"kamar.jpg",judul:"Tidur di bawah lengkung kayu",cerita:"Kasur besar, sofa santai, dan lampu hangat di samping tempat tidur.",judul_en:"Sleep under curved timber",cerita_en:"A large bed, a lounge sofa, and a warm lamp by your side."},
    {file:"twin.jpg",judul:"Berdua atau bersama teman",cerita:"Pilihan dua tempat tidur. Tanyakan susunan kamar saat memesan.",judul_en:"For two, or with friends",cerita_en:"Twin beds available. Ask about the room setup when you book."},
    {file:"teh.jpg",judul:"Seduh yang hangat",cerita:"Ketel, teh, gula, dan air mineral sudah disiapkan.",judul_en:"Brew something warm",cerita_en:"Kettle, tea, sugar, and mineral water are ready for you."},
    {file:"mandi.jpg",judul:"Kamar mandi di dalam",cerita:"Shower dan toilet duduk di dalam kabin.",judul_en:"Private bathroom inside",cerita_en:"Shower and sit-down toilet inside the cabin."},
    {file:"jendela.jpg",judul:"Pagi dari balik tirai",cerita:"Bangun dan lihat bukit hijau tepat di depan pintu.",judul_en:"Morning behind the curtains",cerita_en:"Wake up to green hills right outside the door."},
    {file:"senja.jpg",judul:"Sore bersama bulan",cerita:"Lampu teras menyala, gunung berdiri di kejauhan.",judul_en:"Evening with the moon",cerita_en:"Porch lights on, the mountain standing in the distance."}
  ],
  // Harga dalam rupiah per malam (dari highlight Pricelist Instagram)
  htm:40000, // tiket masuk per orang per malam; sudah termasuk di paket kemah
  // Titik tujuan sekitar (dari Google Maps): [lintang, bujur]
  dekat:[
    {nama:"Pos pendakian Rinjani (Resort TNGR)",nama_en:"Rinjani trek registration (TNGR)",titik:[-8.3597287,116.5242955]},
    {nama:"Gerbang Bukit Pergasingan",nama_en:"Pergasingan Hill trailhead",titik:[-8.3521804,116.5257787]},
    {nama:"Gerbang Bukit Anak Dara",nama_en:"Anak Dara Hill trailhead",titik:[-8.3680357,116.5371671]}
  ],
  kamar:{ // unit = jumlah yang tersedia, muat = kapasitas paket
    cabin:{nama:"Cabin",harga:390000,weekend:490000,unit:1,foto:"kamar.jpg",isi:"Kasur besar, kamar mandi dalam, ketel dan teh. Belum termasuk sarapan.",isi_en:"Large bed, private bathroom, kettle and tea. Breakfast not included."},
    kecil:{nama:"Standard Camp",harga:150000,muat:2,unit:1,isi:"2 orang, sudah termasuk tiket masuk.",isi_en:"2 guests, entry ticket included."},
    comfort:{nama:"Comfort Camp",harga:200000,muat:2,unit:1,isi:"2 orang, sudah termasuk tiket masuk.",isi_en:"2 guests, entry ticket included."},
    besar:{nama:"Family Camp",harga:350000,muat:4,unit:1,isi:"2 sampai 4 orang, sudah termasuk tiket masuk.",isi_en:"2 to 4 guests, entry ticket included."},
    campervan:{nama:"Campervan Ground",harga:150000,htm:true,unit:1,isi:"Per unit. Tiket masuk Rp40.000 per orang dihitung terpisah.",isi_en:"Per vehicle. Entry ticket of Rp40,000 per person is charged separately."},
    ground:{nama:"Sewa Ground / HTM",nama_en:"Camping Ground / Entry",harga:40000,perOrang:true,unit:99,isi:"Per orang.",isi_en:"Per person."}
  },
  tambahan:{
    sarapan:{nama:"Sarapan",nama_en:"Breakfast",harga:25000,satuan:"per orang",satuan_en:"per person",isi:"Nasi campur, nasi goreng, atau nasi ayam, dengan air mineral. Pesan paling lambat H-1.",isi_en:"Nasi campur, fried rice, or chicken rice, with mineral water. Order at least 1 day ahead."},
    grill:{nama:"Paket grill",nama_en:"Grill package",harga:125000,satuan:"untuk 2 sampai 4 orang",satuan_en:"for 2 to 4 people",isi:"Ayam fillet 250 g, daging iris 250 g, sayur, bumbu, mentega, sumpit, 1 gas portable. Pesan paling lambat H-2.",isi_en:"250 g chicken fillet, 250 g sliced beef, vegetables, seasoning, butter, chopsticks, 1 portable gas. Order at least 2 days ahead."},
    masak:{nama:"Sewa alat masak",nama_en:"Cooking set rental",harga:50000,satuan:"per set",satuan_en:"per set",isi:"Kompor portable tanpa gas, grill pan, panci, spatula, japit, 2 piring, 2 mangkok, 2 gelas, 2 sendok.",isi_en:"Portable stove without gas, grill pan, pot, spatula, tongs, 2 plates, 2 bowls, 2 cups, 2 spoons."},
    meja:{nama:"Sewa meja dan kursi",nama_en:"Table and chair rental",harga:50000,satuan:"untuk 2 sampai 4 orang",satuan_en:"for 2 to 4 people",isi:""},
    gas:{nama:"Gas portable",nama_en:"Portable gas",harga:25000,satuan:"per tabung",satuan_en:"per canister",isi:""}
  }
};
