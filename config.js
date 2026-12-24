window.CONFIG={
  whatsapp:"6281973207871",
  lokasi:[116.5233636,-8.363107], // [bujur, lintang] dari Google Maps (JGPF+P9J, Sembalun Lawang)
  video:"7721475414593391873", // ID video TikTok (angka di ujung link videonya)
  galeri:[
    {file:"luar.jpg",judul:"Cabin",judul_en:"Cabin",cerita:""},
    {file:"pintu.jpg",judul:"Pintu masuk",judul_en:"Entrance",cerita:""},
    {file:"kamar.jpg",judul:"Kamar tidur",judul_en:"Bedroom",cerita:""},
    {file:"twin.jpg",judul:"Tempat tidur",judul_en:"Beds",cerita:""},
    {file:"teh.jpg",judul:"Teh dan air minum",judul_en:"Tea and water",cerita:""},
    {file:"mandi.jpg",judul:"Kamar mandi",judul_en:"Bathroom",cerita:""},
    {file:"jendela.jpg",judul:"Jendela",judul_en:"Window",cerita:""},
    {file:"senja.jpg",judul:"Senja",judul_en:"Dusk",cerita:""}
  ],
  // Harga dalam rupiah per malam (dari highlight Pricelist Instagram)
  htm:40000, // tiket masuk per orang per malam; sudah termasuk di paket kemah
  // Titik tujuan sekitar (dari Google Maps): [lintang, bujur]
  dekat:[
    {nama:"Taman Nasional Gunung Rinjani",nama_en:"Mount Rinjani National Park",titik:[-8.3597287,116.5242955]},
    {nama:"Pendakian Bukit Pergasingan",nama_en:"Pergasingan Hill hike",titik:[-8.3521804,116.5257787]},
    {nama:"Pendakian Bukit Anak Dara",nama_en:"Anak Dara Hill hike",titik:[-8.3680357,116.5371671]}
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
    gas:{nama:"Gas portable",nama_en:"Portable gas",harga:25000,satuan:"per tabung",satuan_en:"per canister",isi:""},
    sepeda:{nama:"Sewa sepeda/sekuter listrik",nama_en:"Electric bike/scooter rental",harga:40000,satuan:"per jam",satuan_en:"per hour",hitung:"jam",hitung_en:"hours",isi:""},
    trip:{nama:"Trip Bukit Telu",nama_en:"Bukit Telu trip",harga:300000,satuan:"untuk 1 sampai 7 orang",satuan_en:"for 1 to 7 people",isi:""}
  }
};
