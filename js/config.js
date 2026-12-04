/**
 * ============================================================================
 * KONFIGURASI ASET & KONTEN GAME - TAMAN KECIL (HD-2D DIORAMA)
 * ============================================================================
 * Mengatur konfigurasi custom assets/ dengan auto-fallback aman,
 * alur quest bergaya video referensi, surat parchment, dan dialog NPC.
 */

// --- 1. KONFIGURASI SPRITE SHEET KARAKTER UTAMA (4 KOLOM x 5 BARIS) ---
window.PLAYER_SPRITE_CONFIG = {
  src: "assets/player/character.png",
  cols: 4,
  rows: 5,
  darkThreshold: 20, // Hapus piksel hitam pekat (R, G, B <= threshold) menjadi transparan (alpha = 0)
  rowsMap: {
    idle: 0,      // Baris 0 (teratas): animasi diam / idle menghadap depan (4 frame)
    walkDown: 1,  // Baris 1: animasi jalan ke depan / bawah (4 frame)
    walkUp: 2,    // Baris 2: animasi jalan ke belakang / atas (4 frame)
    walkRight: 3, // Baris 3: animasi jalan ke kanan (4 frame)
    walkLeft: 4   // Baris 4: animasi jalan ke kiri (4 frame)
  },
  idleFps: 4.0,   // Kecepatan loop santai saat idle
  walkFps: 8.5    // Kecepatan loop langkah saat berjalan
};

// --- KONFIGURASI CUSTOM ASET (assets/) DENGAN AUTO-FALLBACK AMAN ---
window.ASSET_CONFIG = {
  player: window.PLAYER_SPRITE_CONFIG,
  npcs: {
    paman: { path: "assets/npcs/paman.png", cols: 1, rows: 1 },
    kakek: { path: "assets/npcs/kakek.png", cols: 1, rows: 1 },
    dito: { path: "assets/npcs/dito.png", cols: 1, rows: 1 },
    rina: { path: "assets/npcs/rina.png", cols: 1, rows: 1 }
  },
  pets: {
    chicken: { path: "assets/pets/chicken.png", cols: 1, rows: 1 },
    catOrange: { path: "assets/pets/cat.png", cols: 1, rows: 1 }
  }
};

// --- 2. KONFIGURASI GAME & CERITA ---
window.GAME_CONFIG = {
  recipientName: "Keyzha",
  senderName: "Nugua",
  gameTitle: "Taman Kecil.",
  gameSubtitle: "HADIAH UNTUK KEYZHA",
  welcomeMessage: "Hai Keyzha, ada taman kecil yang aku siapin buat kamu. Jalan pelan-pelan aja, nggak usah buru-buru. Beberapa hal baik lagi nungguin kamu.",

  // Pesan Pintu Terkunci
  lockedDoorMessage: {
    title: "Pintu Depan Terkunci",
    text: "Pintu rumah kayu ini terkunci rapat. Kunci kuningan dipegang oleh salah satu warga desa... Coba mulai perjalananmu dengan membaca Surat Sambutan di peti taman depan, lalu ikuti petunjuk warga!"
  },

  // Item Kunci Rumah Kuningan
  houseKeyItem: {
    id: "item_house_key",
    name: "Kunci Rumah Kuningan",
    iconType: "key",
    summary: "Kunci kuningan berukir halus titipan Nugua melalui Kakek Bijak.",
    story: "Kunci kuningan yang dititipkan Nugua kepada Kakek Bijak di gubuk kebun barat untuk diserahkan langsung kepadamu setelah kamu menyapa para warga desa. Dengan kunci ini, pintu rumah hangat di atas tangga kini bisa dibuka.",
    color: "#f6c445"
  },

  // Quest 1: Surat di Peti Pelataran (Opening Letter)
  openingLetter: {
    badge: "SEPUCUK SURAT UNTUKMU",
    title: "Selamat datang di Taman Kecil, Keyzha.",
    date: "Sebuah Hari yang Damai",
    greeting: "Untuk Keyzha tersayang,",
    paragraphs: [
      "Selamat datang di Taman Kecil! Aku sengaja membuat sudut diorama ini spesial untukmu—sebuah ruang yang tenang untuk rehat sejenak dari lelah dan padatnya hari-harimu.",
      "Aku sudah menyiapkan sebuah kejutan manis untukmu di dalam rumah kayu di atas teras tangga. Tapi pintunya sengaja dikunci rapat agar menjadi rahasia.",
      "Kuncinya tidak tergeletak di tanah, melainkan kutitipkan pada warga desa yang bisa kamu percaya. Untuk mencarinya, coba seberangi jalan dan sapa Paman Jembatan di sebelah barat—beliau punya petunjuk pertama untukmu!"
    ],
    hint: "Petunjuk: Sapa Paman di jembatan kayu di sebelah barat untuk mencari tahu petunjuk kunci rumah.",
    signature: "Dengan tulus dan penuh cinta,",
    closing: "- Nugua"
  },

  // Item Kenangan Tambahan di Taman
  questItems: [
    {
      id: "item_ticket",
      name: "Tiket Jalan Santai",
      iconType: "ticket",
      locationHint: "Di dalam keranjang sepeda mint vintage di seberang jembatan kayu barat",
      summary: "Tiket simbolis untuk jalan santai tanpa perlu terburu-buru.",
      story: "Mengingatkan kita bahwa tidak semua hal harus dikejar dengan tergesa-gesa. Terkadang, momen terbaik tercipta saat kita melangkah pelan sambil menikmati percakapan sederhana bersama Nugua.",
      color: "#f6c445"
    },
    {
      id: "item_polaroid",
      name: "Foto Kenangan Hangat",
      iconType: "polaroid",
      image: "assets/photos/collectibles/photo_1.jpg",
      title: "Foto Kenangan Hangat",
      subtitle: "Kenangan Spesial · Nugua & Keyzha",
      caption: "Foto sederhana yang merekam tawa lepas di sore hari. Kenangan-kenangan kecil seperti inilah yang selalu menghangatkan hati kapan pun kita mengingatnya kembali.",
      locationHint: "Di pelataran kayu samping Photobooth",
      summary: "Potret kecil yang mengabadikan tawa tulus.",
      story: "Foto sederhana yang merekam tawa lepas di sore hari. Kenangan-kenangan kecil seperti inilah yang selalu menghangatkan hati kapan pun kita mengingatnya kembali.",
      color: "#68d8d6"
    },
    {
      id: "item_flower",
      name: "Bunga Daisy Mekar",
      iconType: "flower",
      locationHint: "Di antara semak bunga putih dekat tangga teras",
      summary: "Bunga segar yang mekar dengan anggun di tepi jalan batu.",
      story: "Bunga putih yang tumbuh tenang di tepi undakan batu. Sama seperti hal-hal baik dalam hidup, ia mekar dengan indah pada waktunya.",
      color: "#a0e426"
    }
  ],

  // Dialog NPC Ramah, Manis & Menghibur (Penuh Pujian & Cerita Manis tentang Nugua)
  npcs: {
    paman: {
      name: "Paman Jembatan",
      role: "Penjaga Aliran Sungai",
      avatarColor: "#b07d62",
      avatarIcon: "👨",
      greeting: "Halo neng Keyzha manis! Senang sekali kamu mampir ke jembatan sungai ini. Ada yang ingin kamu tanyakan atau mau ngobrol santai?",
      casualDialogue: "Halo neng Keyzha manis! Senyum kamu itu lho, cerah banget sampai suara gemericik air sungai aja kalah merdu. Tahu nggak, kemarin mas Nugua berdiri lama di jembatan ini, senyum-senyum sendiri sambil ngebayangin kamu lewat sini. Katanya, 'Keyzha pasti suka banget pemandangan sungai ini, Paman.' Manis banget ya dia!",
      questDialogue: "Halo nak Keyzha yang baik! Nugua dari kemarin wanti-wanti ke paman... katanya dia lagi menyiapkan kejutan manis buat kamu di dalam rumah kayu teras atas. Tapi sebelum ke sana, coba seberangi jembatan dan temui anak muda bernama Dito di pelataran arcade & bilik foto timur. Dito punya petunjuk berikutnya buatmu!",
      clueReminder: "Pengingat dari Paman: Seberangi jembatan ke arah timur menuju pelataran arcade & bilik foto, temui anak muda bernama Dito di sana! Dito tahu petunjuk langkah berikutnya untuk membuka rumah kayu atas.",
      topicOptionLabel: "🌊 Cerita Sungai & Jembatan Kayu",
      topicDialogue: "Jembatan kayu ini dirakit kokoh oleh warga bersama mas Nugua. Kemarin sore dia berdiri lama di sini sambil memandangi riak air sungai yang memantulkan cahaya senja. Katanya, dia ingin kamu bisa berdiri santai di jembatan ini sambil mendengarkan gemericik air sungai yang menyejukkan hati.",
      postKeyDialogue: "Wah nak Keyzha, kuncinya sudah berhasil kamu dapatkan dari Kakek Bijak ya! Lekaslah naik tangga ke teras rumah, mas Nugua sudah menyiapkan ruangan hangat dan hadiah spesial khusus untukmu!"
    },
    dito: {
      name: "Dito",
      role: "Pemain Arcade Santai",
      avatarColor: "#457b9d",
      avatarIcon: "🎮",
      greeting: "Yo Keyzha! Selamat datang di pelataran bermain! Asik banget kan suasananya di sini? Mau ngobrolin apa nih?",
      casualDialogue: "Hai Keyzha! Aslinya kamu lebih manis ya daripada yang diceritain Nugua! Kemarin dia pasang mesin Tetris ini sambil curhat, katanya kamu itu orang paling berharga buat dia dan dia pengen banget bikin kamu ketawa lepas hari ini. Gimana, seru kan jalan-jalan di sini?",
      questDialogue: "Aha, kamu Keyzha ya! Nugua sudah wanti-wanti ke aku dari tadi pagi. Dia cerita banyak banget tentang kamu dan bilang kalau hari ini satu desa mau bikin kamu bahagia. Nah, orang yang tahu rahasia kunci rumah itu adalah Pak RT Broto yang lagi kumpul santai di dekat api unggun timur laut! Temui Pak RT ya, beliau punya arahan penting buatmu!",
      clueReminder: "Pengingat dari Dito: Pak RT Broto sedang santai bersama warga di dekat api unggun hangat timur laut! Temui Pak RT di sana ya, beliau yang tahu rahasia kunci rumah kayu!",
      topicOptionLabel: "🎮 Rahasia Tetris & Bilik Foto",
      topicDialogue: "Di samping kita ada mesin Tetris HEYTML PLAY dan bilik photobooth! Nugua tuh kemarin sengaja bikin mesin balok ini biar kamu bisa santai main game. Kalau kamu berhasil hapus 2 baris balok, ada rekor manis yang terbuka lho. Jangan lupa juga abadikan momen di bilik foto ya!",
      postKeyDialogue: "Keren banget Keyzha! Kunci kuningan dari Kakek Bijak sudah kamu pegang. Cepat susul ke rumah kayu atas ya, Nugua pasti sudah nggak sabar menyambutmu!"
    },
    pak_rt: {
      name: "Pak RT Broto",
      role: "Ketua RT Desa",
      avatarColor: "#4a6b82",
      avatarIcon: "🧔",
      greeting: "Selamat sore neng Keyzha yang ayu. Senang sekali melihat neng singgah di area warga desa. Ada hal yang bisa Pak RT bantu?",
      casualDialogue: "Selamat sore neng Keyzha yang ayu. Jarang-jarang desa kita kedatangan gadis semanis dan sehangat neng. Mas Nugua itu kemarin heboh banget lapor ke Pak RT, katanya 'Pak RT, tolong bantu jaga desa ya, hari ini orang paling spesial di hidup saya mau datang.' Warga desa sampai ikut senyum-senyum lihat dia salting!",
      questDialogue: "Haha! Akhirnya nak Keyzha sampai di sini! Sebenarnya satu warga desa ini sudah tahu rencana rahasia Nugua kalau dia mau kasih kejutan terindah buat kamu di dalam rumah teras. Mas Nugua menitipkan kunci rumah kuningan itu ke sesepuh desa kita, yaitu Kakek Bijak di kebun barat. Beliau baru saja kembali ke gubuk kebunnya setelah menyiram bunga. Temui Kakek Bijak di gubuk kebun barat ya nak, kuncinya ada di tangan beliau!",
      clueReminder: "Pengingat dari Pak RT: Kakek Bijak sedang bersantai di gubuk kebun barat (di seberang barat jembatan sungai, dekat deretan pohon buah). Temui beliau untuk mengambil kunci rumah kuningan titipan Nugua!",
      topicOptionLabel: "🏘️ Gotong Royong Warga Desa",
      topicDialogue: "Desa Taman Kecil ini warganya kompak sekali, neng. Dari kemarin sore kami semua gotong royong membersihkan jalan setapak, menyalakan api unggun, dan menata bunga demi menyambut kedatangan neng Keyzha. Melihat senyum manis neng sore ini, seluruh warga desa ikut merasa bahagia!",
      postKeyDialogue: "Kakek Bijak sudah menyerahkan kuncinya ke tanganmu ya nak Keyzha. Sekarang lekaslah naik ke teras dan buka pintu rumah kayu itu. Nugua sudah menyiapkan ruangan hangat khusus untukmu!"
    },
    kakek: {
      name: "Kakek Bijak",
      role: "Tetua Taman di Gubuk Kebun",
      avatarColor: "#588157",
      avatarIcon: "👴",
      greeting: "Selamat sore, cucuku nak Keyzha yang manis. Sejuk sekali langkahmu tiba di gubuk kebun barat ini. Duduklah sejenak nak, apa yang ingin kamu tanyakan pada kakek?",
      casualDialogue: "Selamat sore, cucuku nak Keyzha. Senyumanmu yang tulus ini mengingatkan kakek pada embun pagi yang menyejukkan jiwa. Nugua anak yang langka nak... Ketulusannya menata setiap batu dan daun di taman ini membuktikan betapa dalamnya rasa sayangnya padamu. Kakek doakan kalian berdua selalu dinaungi kebahagiaan yang abadi ya.",
      questDialogue: "Halo nak Keyzha yang manis... Kakek sudah mendengar kabar dari Paman, Dito, dan Pak RT bahwa kamu sudah menyapa mereka semua dengan hangat. Kakek senang sekali melihat ketulusan hatimu. Ini dia nak... Kunci Rumah Kuningan yang dititipkan Nugua dengan penuh rasa cinta untukmu. Bawalah, naiklah ke teras atas, dan bukalah pintu rumah itu. Nugua sudah menyiapkan ruangan hangat dan hadiah terindah khusus untukmu!",
      clueReminder: "Nasihat Kakek Bijak: Kuncinya sudah Kakek serahkan ke tanganmu nak. Naiklah tangga ke teras rumah kayu, lalu gunakan kuncinya untuk membuka pintu depan. Nugua sudah menunggumu di dalam dengan senyuman terbaiknya!",
      topicOptionLabel: "🍵 Kisah Gubuk Kebun & Teh Melati",
      topicDialogue: "Gubuk kebun ini tempat kakek berteduh setelah menyiram tanaman buah di kebun barat. Nugua kemarin sempat duduk di sini minum teh melati hangat bersama kakek. Anak itu terus menceritakan betapa bangganya dia punya pasangan seperti Keyzha yang selalu tulus dan penuh pengertian. Hati yang tulus selalu menemukan ketenangan sejati, cucuku.",
      postKeyDialogue: "Kuncinya sudah Kakek serahkan ya nak Keyzha. Sekarang lekaslah naik ke teras rumah kayu, buka pintunya. Nugua sudah menunggumu di dalam dengan senyuman terbaiknya!"
    },
    rina: {
      name: "Bibi Rina",
      role: "Perawat Bunga & Rumah",
      avatarColor: "#e07a5f",
      avatarIcon: "👩",
      greeting: "Halo neng Keyzha sayang! Senang sekali melihat langkah manismu tiba di teras rumah kayu ini. Ada yang bisa bibi bantu?",
      casualDialogue: "Halo Keyzha sayang! Senang sekali melihat langkah manismu menaiki tangga teras ini. Nugua kemarin sempat latihan berkali-kali nulis surat buat kamu di teras ini, kalau salah sedikit dia ganti kertas baru biar tulisannya rapi dan sampai ke hatimu. Rumah kayu ini sudah dia tata dengan wangi vanila dan kayu hangat khusus untuk menyambutmu!",
      questDialogue: "Wah, kuncinya sudah ada di tanganmu ya nak Keyzha? Pintu rumahnya sudah bisa dibuka sekarang. Masuklah sayang, perapian di dalam sudah hangat, dan Nugua sudah menyiapkan kado serta surat istimewa di atas meja belajar!",
      clueReminder: "Petunjuk Bibi Rina: Pintu rumah kayu ini dikunci dengan gembok kuningan. Kuncinya dititipkan mas Nugua ke Kakek Bijak di gubuk kebun barat. Coba telusuri alur petunjuk dari Paman, Dito, dan Pak RT untuk menemuinya ya!",
      topicOptionLabel: "🌸 Bunga Teras & Dekorasi Rumah",
      topicDialogue: "Bunga aster dan mawar di pagar parapet ini dirawat setiap pagi. Nugua wanti-wanti agar tidak ada kelopak yang layu saat Keyzha datang. Di dalam rumah juga ada foto-foto kenangan berbingkai di dinding yang dipajang Nugua. Pasti kamu suka!",
      postKeyDialogue: "Wah, kuncinya sudah ada di tanganmu ya nak Keyzha? Pintu rumahnya sudah bisa dibuka sekarang. Masuklah sayang, perapian di dalam sudah hangat, dan Nugua sudah menyiapkan kado serta surat istimewa di atas meja belajar!"
    },
    bu_rt: {
      name: "Bu RT",
      role: "Warga Desa yang Ramah",
      avatarColor: "#c97b63",
      avatarIcon: "👵",
      greeting: "Halo neng Keyzha manis! Hangat sekali ya kumpul di dekat api unggun ini. Mau ngobrol apa sama ibu?",
      casualDialogue: "Aduh neng Keyzha... cantiknya neng! Pantesan mas Nugua itu kalau nyebut nama 'Keyzha' matanya langsung berbinar-binar kayak lampu hias. Kemarin dia bolak-balik nanya ke ibu, 'Bu RT, bunga di pot teras itu udah wangi dan cukup cantik belum ya buat Keyzha?' Romantis banget anak itu, bikin ibu baper sendiri!",
      clueReminder: "Petunjuk Bu RT: Rahasia kunci rumah kayu dipegang oleh sesepuh desa kita, Kakek Bijak di kebun barat! Tapi bicara dulu dengan suami ibu, Pak RT Broto yang berdiri di samping api unggun ya!",
      topicOptionLabel: "🌽 Suasana Hangat Warga Desa",
      topicDialogue: "Di desa ini udaranya segar dan tenang sekali kan neng? Tadi ibu dan warga menyiapkan camilan buah dan jagung manis. Pokoknya neng Keyzha jangan sungkan-sungkan ya, anggap desa ini seperti rumah sendiri!",
      postKeyDialogue: "Aduh senangnya... kuncinya sudah kamu terima dari Kakek ya nak? Mas Nugua itu kemarin sibuk sekali menata ruangan di atas khusus buat kamu. Lekas masuk ke rumah ya, perapiannya sudah menyala hangat."
    },
    mbak_tari: {
      name: "Mbak Tari",
      role: "Sahabat Warga",
      avatarColor: "#9b5de5",
      avatarIcon: "👧",
      greeting: "Hai Keyzha! Duh senang banget akhirnya bisa ketemu langsung sama cewek yang bikin Nugua salting seharian kemarin!",
      casualDialogue: "Hai Keyzha! Duh gayamu manis banget deh hari ini! Bunga-bunga di taman ini sampai insecure lihat senyuman kamu tahu! Nugua tuh sering banget cerita ke aku, katanya kamu itu orangnya pekerja keras dan penyayang banget. Makanya dia niat banget bikin taman kecil ini biar kamu bisa istirahat dan senyum bahagia hari ini!",
      clueReminder: "Petunjuk Mbak Tari: Kunci kuningan rumah disimpan oleh Kakek Bijak di kebun barat! Telusuri langkahnya lewat Paman di jembatan, Dito di arcade, lalu Pak RT di api unggun ya!",
      topicOptionLabel: "🎵 Alunan Musik & Senja Damai",
      topicDialogue: "Kalau sore begini enaknya dengerin instrumen santai sambil lihat matahari terbenam di balik bukit. Nugua tahu banget kamu butuh suasana damai kayak gini setelah lelah beraktivitas!",
      postKeyDialogue: "Wah Keyzha! Nugua romantis banget ya, sampai-sampai satu warga desa diajak kompak merahasiakan ini buat kamu! Cepat buka pintunya, ada kado manis yang menunggumu di dalam!"
    },
    mang_ujang: {
      name: "Mang Ujang",
      role: "Penjaga Api & Jagung Bakar",
      avatarColor: "#d97706",
      avatarIcon: "👨‍🍳",
      greeting: "Sampurasun neng Keyzha geulis! Mau menghangatkan badan di api unggun atau cicip jagung bakar mang Ujang?",
      casualDialogue: "Sampurasun neng Keyzha geulis! Senyumnya manis pisan euy! Tadi mas Nugua bisik-bisik ke mang Ujang, katanya kalau neng Keyzha kedinginan suruh diangetin di dekat api unggun ini. Jagung bakarnya juga mang Ujang pilihkan yang paling manis, tapi kayaknya masih kalah manis sama senyuman neng Keyzha!",
      clueReminder: "Petunjuk Mang Ujang: Kuncinya aman dipegang sesepuh kita, Kakek Bijak! Tanya ke Pak RT Broto dulu kalau mau tahu kapan Kakek bisa ditemui di kebun barat ya neng!",
      topicOptionLabel: "🔥 Rahasia Jagung Bakar Madu",
      topicDialogue: "Kuncinya ada di olesan mentega dan madu hutan alami, neng! Dipanggang perlahan di atas bara arang kayu jati. Baunya wangi banget, pas banget dinikmati saat senja dingin di taman ini!",
      postKeyDialogue: "Wah neng Keyzha sudah bawa kunci emasnya ya! Jagung bakarnya nanti dulu deh, buruan naik ke teras rumah, mas Nugua sudah nungguin dengan senyum lebar di dalam!"
    },
    nenek_minah: {
      name: "Nenek Minah",
      role: "Sesepuh Kebun Barat",
      avatarColor: "#6b705c",
      avatarIcon: "👵",
      greeting: "Aduh cucu nenek yang ayu... Mendekat sini nak, sejuk sekali wajahmu. Ada apa nak Keyzha?",
      casualDialogue: "Aduh cucu nenek yang ayu... Mendekat sini nak, sejuk sekali wajahmu. Nugua kemarin seharian bantu nenek timba air di sumur ini sambil cerita terus soal kamu. Dia bilang, senyuman kamu itu obat capek paling ampuh sedunia. Nenek ikut bahagia lihat anak muda saling menyayangi dengan begitu tulus seperti kalian.",
      clueReminder: "Petunjuk Nenek Minah: Kuncinya dititipkan mas Nugua ke Kakek Bijak di gubuk kebun barat dekat sini nak. Pastikan nak Keyzha sudah menyapa Pak RT dan warga lainnya ya sebelum ke sana.",
      topicOptionLabel: "💧 Sumur Tua & Mata Air Alami",
      topicDialogue: "Sumur tua ini airnya asli dari mata air pegunungan, nak Keyzha. Sejak zaman dulu airnya tidak pernah kering, selalu dingin dan menyegarkan. Kalau kamu lelah, basuhlah tanganmu di timba air sumur itu.",
      postKeyDialogue: "Alhamdulillah nak Keyzha... kuncinya sudah kamu pegang dari Kakek! Dari kemarin mas Nugua cerita terus soal kamu sambil bantu nenek timba air. Sekarang lekas naik ke rumah kayu ya sayang!"
    },
    mas_bayu: {
      name: "Mas Bayu",
      role: "Pemancing Santai Pinggir Sungai",
      avatarColor: "#2a9d8f",
      avatarIcon: "🎣",
      greeting: "Sore Keyzha! Menikmati angin sore di tepi sungai? Mau ngobrol santai?",
      casualDialogue: "Sore Keyzha! Pantesan air sungai sore ini tenang dan sejuk banget, ternyata ada bidadari lagi jalan-jalan di tepi sungai! Nugua kemarin waktu nemenin aku mancing di sini bilang, 'Mas Bayu, Keyzha itu orangnya istimewa banget, aku mau bikin hari ini jadi hari yang paling bikin dia tersenyum.' Beruntung banget kalian berdua ya!",
      clueReminder: "Petunjuk Mas Bayu: Kuncinya ada di daratan seberang, tepatnya di Kakek Bijak di kebun barat! Coba telusuri alur petunjuk warga ya, seru lho kejutan yang disiapkan Nugua!",
      topicOptionLabel: "🎣 Ketenangan Tepi Sungai",
      topicDialogue: "Mancing di sungai ini bukan cuma cari ikan, tapi cari ketenangan batin, Keyzha. Aliran airnya pelan, ikan-ikan kecil suka berenang di dekat bebatuan. Nugua suka banget duduk di sini kalau lagi cari inspirasi.",
      postKeyDialogue: "Keren euy kuncinya sudah dapet! Selamat ya Keyzha, mas Nugua kemarin seharian ngecek dekorasi di dalam rumah biar pas kamu datang semuanya sempurna!"
    },
    teh_sarah: {
      name: "Teh Sarah",
      role: "Pecinta Bunga Taman",
      avatarColor: "#e76f51",
      avatarIcon: "🌷",
      greeting: "Halo Keyzha sayang! Ya ampun, aslinya imut dan anggun banget! Mau nanya apa nih seputar bunga atau desa?",
      casualDialogue: "Halo Keyzha sayang! Ya ampun, aslinya imut dan anggun banget! Tadi aku lagi petik bunga mawar dan daisy putih, tapi pas kamu lewat langsung kebanting deh bunganya! Nugua tuh kemarin cerewet banget milih warna kelopak bunga, maunya yang warnanya lembut kayak warna kesukaan kamu. Dia perhatian banget kan?",
      clueReminder: "Petunjuk Teh Sarah: Kunci kuningan rumah ada di Kakek Bijak di kebun barat, Keyzha! Tapi Kakek hanya mau kasih kalau kamu sudah ikuti petunjuk dari Paman, Dito, dan Pak RT ya!",
      topicOptionLabel: "🌷 Menanam Mawar Penuh Cinta",
      topicDialogue: "Bunga mawar dan aster di kebun depan ini disiram setiap pagi dan sore dengan air sumur yang segar. Kata mas Nugua, tanaman yang dirawat dengan cinta akan tumbuh lebih wangi dan awet, persis seperti rasa sayangnya ke kamu!",
      postKeyDialogue: "Aaa Keyzha kuncinya sudah ada di tanganmu! Mas Nugua tuh niat banget ya nyiapin kejutan ini. Sana cepat naik tangga teras, buka kadonya!"
    },
    adit: {
      name: "Adit",
      role: "Bocah Penggemar Game",
      avatarColor: "#e63946",
      avatarIcon: "🧢",
      greeting: "Kak Keyzha! Horeee akhirnya ketemu Kak Keyzha beneran! Mau ngobrol apa Kak?",
      casualDialogue: "Kak Keyzha! Kakak tuh cantik banget deh kayak putri di game! Tahu nggak, kemarin Kak Nugua pamer ke aku, katanya 'Nanti ada cewek paling hebat dan paling manis di dunia yang main ke sini!' Aku kirain siapa, ternyata Kak Keyzha beneran! Kak Nugua sayang banget lho sama Kakak!",
      clueReminder: "Petunjuk Adit: Kunci rumah yang warna emas kuningan itu disimpan sama Kakek Bijak di kebun barat, Kak! Tapi Kakak harus sapa Kak Dito dan Pak RT dulu biar Kakek mau kasih kuncinya!",
      topicOptionLabel: "🕹️ Keseruan Main Game Bareng Nugua",
      topicDialogue: "Kemarin Kak Nugua ngajarin aku main mesin balok Tetris di pelataran itu Kak! Kak Nugua jago banget, tapi dia bilang kalau Kak Keyzha yang main pasti bisa dapet skor lebih tinggi. Kak Keyzha cobain deh!",
      postKeyDialogue: "Horeee Kak Keyzha berhasil dapetin kuncinya! Tadi Kak Nugua pesen, kalau Kak Keyzha lewat suruh cepet-cepet masuk rumah, ada kado besar di dalem!"
    }
  },

  // Hewan Peliharaan
  animals: {
    chicken1: {
      name: "Ayam Putih",
      petMessage: "Petok! Ayam putih ini melompat kecil lalu mematuk rumput dengan riang di dekat kakimu.",
      sound: "cluck"
    },
    chicken2: {
      name: "Ayam Jago Kecil",
      petMessage: "Ayam ini mengepakkan sayapnya pelan dan berkokok riang menyambut kedatanganmu.",
      sound: "cluck"
    },
    catOrange: {
      name: "Miko si Kucing Oranye",
      petMessage: "Miko mendengkur hangat (purrr...) sambil menggosokkan kepalanya dengan manja ke tanganmu.",
      sound: "meow"
    }
  },

  // Mini-Game Arcade (Tetris HEYTML PLAY)
  arcadeConfig: {
    title: "HEYTML PLAY · TETRIS",
    subtitle: "Raih skor setinggi mungkin untuk membuka hadiah romantis dari Nugua!",
    targetLines: 2,
    scoreTiers: {
      low: {
        id: "tier_low",
        maxScore: 499,
        badge: "🥉 SKOR RENDAH (< 500 PT)",
        rewardName: "Pelukan Hangat (Hug) Spesial 🤗",
        rewardDesc: "Keyzha berhak mendapatkan pelukan paling erat dan hangat dari Nugua kapan pun kamu mau!",
        couponId: "voucher_tetris_hug",
        icon: "🤗",
        color: "#f4a261"
      },
      mid: {
        id: "tier_mid",
        minScore: 500,
        maxScore: 999,
        badge: "🥈 SKOR SEDANG (500 - 999 PT)",
        rewardName: "Uang Jajan Rp 100.000 💵",
        rewardDesc: "Nugua siap mentransfer atau memberikan uang jajan tunai Rp 100.000 untuk jajan manis favorit Keyzha!",
        couponId: "voucher_tetris_100k",
        icon: "💵",
        color: "#2a9d8f"
      },
      high: {
        id: "tier_high",
        minScore: 1000,
        badge: "🥇 SKOR TINGGI (1.000+ PT)",
        rewardName: "1 Permintaan Bebas Apapun yang Keyzha Mau! 👑✨",
        rewardDesc: "GOLDEN TICKET! Nugua wajib mengabulkan 1 permintaan bebas apa pun yang Keyzha minta tanpa syarat!",
        couponId: "voucher_tetris_request",
        icon: "👑",
        color: "#e76f51"
      }
    }
  },

  // Photobooth Studio
  photoboothConfig: {
    title: "Photobooth Kenangan",
    subtitle: "Abadikan sudut diorama saat ini menjadi cetakan foto polaroid retro.",
    stickers: [
      "✨ Momen Indah",
      "☕ Hari yang Tenang",
      "🌿 Sudut Favorit",
      "💛 Terima Kasih"
    ],
    defaultNote: "Diambil di sudut taman diorama yang damai."
  },

  // Quest 6: Surat Penutup & Hadiah Utama (Di Meja Belajar Dalam Rumah)
  closingLetter: {
    badge: "KADO & SURAT UTAMA",
    title: "Surat di Bawah Lampu Meja Belajar",
    date: "Hari yang Istimewa",
    greeting: "Untuk Keyzha tersayang,",
    paragraphs: [
      "Terima kasih banyak sudah meluangkan waktu untuk berjalan keliling, menemukan kunci kuningan dari Kakek Bijak, dan sampai di ruangan hangat ini.",
      "Diorama kecil ini mungkin hanya sebuah dunia piksel sederhana, tapi setiap sudut, tanaman, dan detail di dalamnya dibuat dengan tulus untuk menggambarkan betapa berharganya setiap obrolan, tawa, dan waktu yang kita lalui bersama.",
      "Hidup mungkin sering kali penuh dengan dinamika dan kesibukan, tapi kuharap kamu selalu ingat bahwa kamu selalu punya ruang aman untuk beristirahat, menjadi dirimu sendiri apa adanya, dan merasa dihargai.",
      "Semoga hari-harimu ke depan selalu dinaungi ketenangan, langkahmu dimudahkan, dan hal-hal baik selalu menemukan jalannya kepadamu."
    ],
    couponsTitle: "Daftar Kupon Kenangan Spesial Untukmu:",
    coupons: [
      {
        code: "KUPON-NGOPI-01",
        title: "Kupon Ngopi & Obrolan Santai",
        desc: "Berlaku kapan saja untuk satu sesi ngopi hangat dan mendengarkan semua ceritamu tanpa batasan waktu."
      },
      {
        code: "KUPON-JALAN-02",
        title: "Kupon Rute Jalan Bebas Pilihanmu",
        desc: "Pilih destinasi jalan sore atau tempat makan mana pun yang sedang ingin kamu kunjungi minggu ini."
      },
      {
        code: "KUPON-REHAT-03",
        title: "Kupon Hari Bebas Penat",
        desc: "Satu hari tenang dengan camilan favorit, playlist santai, dan tanpa obrolan yang membebani pikiran."
      }
    ],
    signature: "Dengan tulus dan penuh kasih,",
    closingSender: "Nugua"
  },

  // --- KOLEKSI FOTO KENANGAN TERSEBAR (SIDE JOB: 8 FOTO TOTAL) ---
  // Bab 1: 4 Foto di Map Taman Kecil
  // Bab 2: 4 Foto di Map Kedua (Nanti saat Bab 2 dirilis)
  collectiblePhotos: [
    {
      id: "photo_col_1",
      number: 1,
      chapter: 1,
      name: "Foto Kenangan #1: Tawa di Tepi Sungai",
      title: "Tawa di Tepi Sungai",
      subtitle: "Kenangan Bab 1 · Sisi Piknik Tepi Sungai",
      image: "assets/photos/collectibles/photo_1.jpg",
      icon: "📸",
      locationHint: "Di area santai piknik tepi sungai (samping tikar merah-putih)",
      summary: "Foto manis yang merekam tawa lepas berdua di tepi aliran sungai yang jernih.",
      story: "Foto sederhana yang merekam tawa lepas kita di sore hari. Kenangan-kenangan kecil seperti inilah yang selalu menghangatkan hati kapan pun kita mengingatnya kembali bersama.",
      caption: "Tawa tulusmu di tepi sungai selalu jadi melodi paling indah untuk didengar.",
      x: -6.2,
      z: 8.5,
      y: 0.45,
      // Posisi di Galeri Dinding Rumah Dalam
      wallPos: { x: 96.0, y: 2.35, z: 95.06, rotY: 0, width: 2.2, height: 1.47, wallName: "Dinding Utara" }
    },
    {
      id: "photo_col_2",
      number: 2,
      chapter: 1,
      name: "Foto Kenangan #2: Senyuman di Kebun Bunga",
      title: "Senyuman Paling Teduh",
      subtitle: "Kenangan Bab 1 · Sudut Gazebo Bunga",
      image: "assets/photos/collectibles/photo_2.jpg",
      icon: "📸",
      locationHint: "Di antara semak bunga bermekaran dekat gazebo kebun barat",
      summary: "Potret senyum teduh Keyzha yang selalu membawa rasa damai di segala situasi.",
      story: "Di antara semerbak bunga yang mekar, senyumanmu selalu menjadi yang paling menyejukkan hati. Terima kasih sudah menjadi tempat ternyaman untuk pulang.",
      caption: "Di antara semua hal di dunia, senyumanmu yang paling bisa bikin hariku tenang.",
      x: -14.8,
      z: -8.5,
      y: 0.45,
      wallPos: { x: 103.8, y: 2.35, z: 95.06, rotY: 0, width: 2.2, height: 1.47, wallName: "Dinding Utara" }
    },
    {
      id: "photo_col_3",
      number: 3,
      chapter: 1,
      name: "Foto Kenangan #3: Ceria di Pelataran Arcade",
      title: "Keseruan Bersama di Arena Game",
      subtitle: "Kenangan Bab 1 · Panggung Arcade & Photobooth",
      image: "assets/photos/collectibles/photo_3.jpg",
      icon: "📸",
      locationHint: "Di pelataran festival kayu dekat panggung Arcade & Photobooth",
      summary: "Foto candid ceria saat bermain dan tertawa bersama di panggung hiburan.",
      story: "Gaya lucu, keusilan manis, dan rasa bahagia tanpa jeda. Nggak pernah ada momen yang membosankan kalau kita menghabiskan waktu berdua.",
      caption: "Tiga pose, jutaan tawa, dan rasa sayang yang selalu bertambah setiap harinya.",
      x: 13.5,
      z: 3.2,
      y: 0.45,
      wallPos: { x: 93.06, y: 2.35, z: 97.2, rotY: Math.PI / 2, width: 2.2, height: 1.47, wallName: "Dinding Barat" }
    },
    {
      id: "photo_col_4",
      number: 4,
      chapter: 1,
      name: "Foto Kenangan #4: Hangatnya Senja Api Unggun",
      title: "Kenyamanan di Bawah Cahaya Senja",
      subtitle: "Kenangan Bab 1 · Area Api Unggun Warga",
      image: "assets/photos/collectibles/photo_4.jpg",
      icon: "📸",
      locationHint: "Di bawah keteduhan pohon rindang dekat area kumpul api unggun",
      summary: "Kenangan hangat di waktu senja saat duduk bersandar menatap kerlip bintang.",
      story: "Gemeretak api unggun dan obrolan hangat tanpa henti. Di mana pun kita berada, kehangatan itu selalu ada selama aku berada di sampingmu.",
      caption: "Hangatnya cinta dan ketenangan yang selalu membuat hati merasa cukup dan bersyukur.",
      x: 16.8,
      z: -7.5,
      y: 0.45,
      wallPos: { x: 93.06, y: 2.35, z: 101.8, rotY: Math.PI / 2, width: 2.2, height: 1.47, wallName: "Dinding Barat" }
    },

    // --- BAB 2: MAP KEDUA (4 Foto Terkunci - Segera Hadir di Bab 2) ---
    {
      id: "photo_col_5",
      number: 5,
      chapter: 2,
      name: "Foto Kenangan #5: Langkah Babak Baru",
      title: "Langkah Awal Menuju Tempat Baru",
      subtitle: "Kenangan Bab 2 · Segera Terbuka di Map Berikutnya",
      image: "assets/photos/collectibles/photo_5.jpg",
      icon: "🔒",
      locationHint: "Terkunci: Foto ini akan tersebar dan dapat dikumpulkan di Map Bab 2 nanti!",
      summary: "Potret kenangan babak kedua yang menanti untuk dijelajahi.",
      story: "Babak baru penuh petualangan dan kejutan manis lainnya yang sedang disiapkan Nugua khusus untuk Keyzha di Map Bab 2.",
      caption: "Perjalanan indah kita belum selesai, masih banyak cerita manis yang akan kita ukir bersama di bab berikutnya!",
      locked: true,
      wallPos: { x: 106.94, y: 2.35, z: 96.0, rotY: -Math.PI / 2, width: 2.0, height: 1.35, wallName: "Dinding Timur" }
    },
    {
      id: "photo_col_6",
      number: 6,
      chapter: 2,
      name: "Foto Kenangan #6: Jejak Petualangan Manis",
      title: "Jejak Petualangan Kita",
      subtitle: "Kenangan Bab 2 · Segera Terbuka di Map Berikutnya",
      image: "assets/photos/collectibles/photo_6.jpg",
      icon: "🔒",
      locationHint: "Terkunci: Foto ini akan tersebar dan dapat dikumpulkan di Map Bab 2 nanti!",
      summary: "Momen seru saat menjelajahi sudut-sudut baru bersama Nugua.",
      story: "Setiap langkah bersamamu selalu terasa seperti petualangan yang menyenangkan. Nantikan di Bab 2!",
      caption: "Ke mana pun arah melangkah, selama bergandengan tangan denganmu, setiap jalan terasa indah.",
      locked: true,
      wallPos: { x: 106.94, y: 2.35, z: 98.5, rotY: -Math.PI / 2, width: 2.0, height: 1.35, wallName: "Dinding Timur" }
    },
    {
      id: "photo_col_7",
      number: 7,
      chapter: 2,
      name: "Foto Kenangan #7: Momen Paling Berharga",
      title: "Detik-Detik yang Paling Berharga",
      subtitle: "Kenangan Bab 2 · Segera Terbuka di Map Berikutnya",
      image: "assets/photos/collectibles/photo_7.jpg",
      icon: "🔒",
      locationHint: "Terkunci: Foto ini akan tersebar dan dapat dikumpulkan di Map Bab 2 nanti!",
      summary: "Potret kebersamaan yang penuh kehangatan dan rasa syukur mendalam.",
      story: "Ada begitu banyak hal yang ingin selalu aku jaga, dan yang nomor satu adalah kebahagiaanmu, Keyzha.",
      caption: "Terima kasih sudah memilih untuk terus melangkah bersama sampai hari ini dan seterusnya.",
      locked: true,
      wallPos: { x: 106.94, y: 2.35, z: 101.0, rotY: -Math.PI / 2, width: 2.0, height: 1.35, wallName: "Dinding Timur" }
    },
    {
      id: "photo_col_8",
      number: 8,
      chapter: 2,
      name: "Foto Kenangan #8: Bahagia Selamanya",
      title: "Selalu Bersamamu, Keyzha",
      subtitle: "Kenangan Bab 2 · Puncak Koleksi Galeri",
      image: "assets/photos/collectibles/photo_8.jpg",
      icon: "🔒",
      locationHint: "Terkunci: Puncak kenangan yang akan terbuka saat Bab 2 rampung!",
      summary: "Foto puncak pelengkap galeri kenangan cinta Nugua & Keyzha.",
      story: "Taman ini hanyalah simbol kecil dari rasa sayang yang begitu besar. I love you to the moon and back, Keyzha!",
      caption: "Dari awal hingga selamanya, hatiku selalu ada untukmu. Selamat mengoleksi semua kenangan kita!",
      locked: true,
      wallPos: { x: 106.94, y: 2.35, z: 103.5, rotY: -Math.PI / 2, width: 2.0, height: 1.35, wallName: "Dinding Timur" }
    }
  ],

  // Koleksi Foto Kenangan Berbingkai di Dinding Rumah Dalam (Nugua & Keyzha)
  // Menghubungkan secara dinamis ke 8 foto koleksi
  get wallPhotos() {
    return this.collectiblePhotos.map(p => ({
      id: p.id,
      number: p.number,
      chapter: p.chapter,
      image: p.image,
      title: p.title,
      subtitle: p.subtitle,
      caption: p.caption,
      locationHint: p.locationHint,
      locked: !!p.locked,
      x: p.wallPos.x,
      y: p.wallPos.y,
      z: p.wallPos.z,
      rotY: p.wallPos.rotY,
      width: p.wallPos.width,
      height: p.wallPos.height,
      interactX: p.wallPos.x + (p.wallPos.rotY === 0 ? 0 : (p.wallPos.rotY > 0 ? 1.4 : -1.4)),
      interactZ: p.wallPos.z + (p.wallPos.rotY === 0 ? 1.4 : 0)
    }));
  }
};
