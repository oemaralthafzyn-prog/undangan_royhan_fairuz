(function initWeddingWishes() {
  "use strict";

  const sandraWish = {
    name: "Sandra",
    badge: "Becanda & Wanti-wanti",
    category: "becanda",
    isSandra: true,
    text: "Yaah telat eh, telat keduluan deh. Mbak Fairuz selamat yah,, aku hanyalah temen si buat Bang Roy..sayangnya aku ga dibukain pintu huhu"
  };

  const nikenWish = {
    name: "Niken",
    badge: "Becanda & Wanti-wanti",
    category: "becanda",
    isNiken: true,
    text: "Nggak nyangka beneran ditinggal nikah duluan sama lu, Roy... padahal selama jadi temen deket, rasa sayang ini udah lama ke-simpen di hati. Selamat ya Roy, semoga lu beneran bahagia."
  };

  const jaehanReactionToSandraNiken = {
    name: "Jaehan",
    badge: "Becanda & Wanti-wanti",
    category: "becanda",
    isJaehanReaction: true,
    text: "Ehh itu siapaa tolong kondisikan dong jangan komen aneh\" disini ini untuk ucapan ya bukan kolom komentar netizen @Sandra, @Niken"
  };

  const ROY_THANKS_PRAYER_WISHES = [
    {
      name: "Rizky Hakim",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih banyak ya Roy, dulu sempat ngasih ide usaha jitu pas lagi buntu dan bikin arahnya langsung kebuka. Semoga Allah selalu melancarkan urusanmu, melapangkan rezekimu, dan menjagamu ke mana pun melangkah."
    },
    {
      name: "Arif Budiman",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih ya Roy atas dukungan modal dan kepercayaannya dulu—nggak semua orang mau bantu di saat genting kayak gitu. Sukses terus buat kamu, semoga selalu diberi kesehatan, ketenangan hati, dan keberkahan di setiap langkah."
    },
    {
      name: "Bagus Triyono",
      badge: "Haru & Doa",
      category: "haru",
      text: "Padahal waktu itu kita belum lama kenal, tapi makasih banget ya Roy udah mau ngeluarin waktu buat ngarahin langkahku. Semoga segala kebaikanmu dibalas Allah dengan rezeki yang luas dan kehidupan yang penuh berkah."
    },
    {
      name: "Dicky Kurnia",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih banyak Roy udah sabar bantuin belajar dan ngejelasin hal-hal yang tadinya bikin pusing sampai paham. Semoga langkahmu ke depan makin mantap, dimudahkan segala rencana baiknya, dan selalu dalam lindungan-Nya."
    },
    {
      name: "Fajar Nugroho",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih ya Roy atas arahan dan dorongannya yang bikin banyak hal jadi lebih terarah dan ringan. Semoga Allah karuniakan keteguhan hati, kebahagiaan, dan keberkahan yang terus mengalir buat kamu dan Fairuz."
    }
  ];

  const FAY_THANKS_PRAYER_WISHES = [
    {
      name: "Aisyah Zahra",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih banyak ya Kak Fay, dulu udah sabar ngajarin ngaji privat pelan-pelan dari iqra sampai ngaji lancar. Semoga Allah Subhanahu wa Ta'ala senantiasa melimpahkan rahmat, taufiq, dan hidayah-Nya kepada Kak Fay, menenangkan hati Kak Fay dalam setiap keadaan, serta menjadikan setiap huruf dan ilmu yang pernah diajarkan menjadi amal jariyah dan keberkahan yang terus mengalir."
    },
    {
      name: "Salma Kamila",
      badge: "Haru & Doa",
      category: "haru",
      text: "Makasih ya Kak Fay atas waktu, kesabaran, dan bimbingannya selama ngaji privat dulu. Semoga Allah SWT menjaga Kak Fay dalam lindungan-Nya, mengokohkan iman dan ketakwaan Kak Fay, melapangkan jalan kebaikan di rumah tangga yang baru, serta mengabulkan doa-doa terbaik Kak Fay dengan cara yang paling indah."
    }
  ];

  const OFFICE_AND_SUPERVISOR_WISHES = [
    {
      name: "Rizky Pratama",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Boskuuu akhirnya sah juga! Di kantor biasanya ngebut ngejar jadwal, nah sekarang ngebut ke pelaminan bareng Fairuz. Sehat dan langgeng terus ya Bos!"
    },
    {
      name: "Bpk. Hendra Wijaya (Supervisor)",
      badge: "Haru & Doa",
      category: "haru",
      text: "Wah akhirnya jadi saksi juga nih! Jujur ikutan penasaran pernikahan orang Pakistan gimana nih nuansanya—pasti meriah dan hangat. Selamat ya Royhan dan Fairuz, semoga sakinah mawaddah warahmah."
    },
    {
      name: "Siti Rahmawati",
      badge: "Haru & Doa",
      category: "haru",
      text: "Ikut terharu ngelihat Royhan melangkah ke jenjang pernikahan. Tim kantor ikut mendoakan semoga rumah tangga Roy dan Fairuz selalu penuh keberkahan dan saling menguatkan."
    },
    {
      name: "Dimas Anggara",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Boskuuu, besok-besok kalau lagi bahas rencana kerja jangan lupa izin dulu ke istri ya Bos, hehe. Lancar sampai hari H di Malang!"
    },
    {
      name: "Ibu Ratna Sari (Supervisor)",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Akhirnya jadi saksi nikah anak buah sendiri juga nih! Sambil penasaran pernikahan orang Pakistan gimana sih adat dan suasananya—semoga acaranya lancar dan rumahnya adem ayem ya Roy & Fay."
    }
  ];

  const JAKARTA_LU_GUE_WISHES = [
    {
      name: "Kevin Saputra",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Gokil sih lu Roy, tau-tau udah mau akad aja! Anak cabang Jakarta ikut ngerayain dari jauh, awas lu lupa ngabarin pas main ke JKT lagi."
    },
    {
      name: "Nadya Putri",
      badge: "Haru & Doa",
      category: "haru",
      text: "Ikut seneng banget liat lu akhirnya nemu yang pas, Roy. Semoga lu sama Fairuz makin solid, saling jaga, dan selalu dikasih rezeki yang berkah."
    },
    {
      name: "Bimo Aditya",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Congrats ya bro! Gue sama anak-anak Jakarta udah siap gas doa bareng, pokoknya lu jangan tegang pas ijab, tarik napas aja dulu."
    },
    {
      name: "Tari Kusuma",
      badge: "Haru & Doa",
      category: "haru",
      text: "Turut bahagia banget buat lu dan Fairuz! Semoga rumah tangga kalian isinya adem, ngobrolnya nyambung terus, dan nggak kehabisan alasan buat saling sayang."
    },
    {
      name: "Aldo Ramadhan",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Wihh akhirnya gue keduluan juga sama lu Roy! Sukses terus buat acara di Malang, ditunggu cerita seru lu sama Fairuz pas ketemu di kantor Jakarta."
    }
  ];

  const JAVANESE_DIALECT_WISHES = [
    {
      name: "Cak Yanto",
      badge: "Haru & Doa",
      category: "haru",
      text: "Mugi-mugi diparingi lancar kabeh tekan dina H, Royhan lan Fairuz. Sing rukun, ayem tentrem, lan saling njaga nganti tuwek yo rek."
    },
    {
      name: "Mbak Luluk",
      badge: "Keluarga",
      category: "keluarga",
      text: "Alhamdulillah wis gathuk tenan iki, mugi-mugi dadi keluarga sakinah mawaddah warahmah. Sing sabar lan ngemong yo mas, mugi tansah pinaringan berkah."
    },
    {
      name: "Mas Bayu",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Waduh manteb tenan iki, nang Malang pisan acarane! Ojo lali mangan sek sadurunge akad ben ora ndredeg, mugi lancar pol yo!"
    },
    {
      name: "Bu Endang",
      badge: "Keluarga",
      category: "keluarga",
      text: "Nderek bungah sanget nggih Nak Royhan lan Fairuz. Mugi Gusti Allah paring kabagyan, kesehatan, lan rezeki sing barokah kangge bebrayan anyar."
    },
    {
      name: "Ari Wibowo",
      badge: "Haru & Doa",
      category: "haru",
      text: "Suwun wis dadi kanca sing apik selama iki, Roy. Mugi-mugi omah-omahmu karo Fairuz tansah tentrem lan adoh saking rubeda."
    }
  ];

  const OVERSEAS_TRAVEL_ENGLISH_WISHES = [
    {
      name: "Liam Bennett",
      badge: "Haru & Doa",
      category: "haru",
      text: "I am so grateful to have met Roy through our overseas travel work—his calm coordination and genuine kindness made every trip smoother. Wishing Royhan and Fairuz a lifetime of peace and happiness."
    },
    {
      name: "Noah Miller",
      badge: "Haru & Doa",
      category: "haru",
      text: "So grateful to know Roy from our international travel projects! Always steady under pressure and generous with help. Warmest blessings to Royhan and Fairuz."
    },
    {
      name: "Oliver Hayes",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Grateful to have worked with Roy on foreign travel routes—Fairuz, if Roy starts checking itineraries and schedules in his sleep, just tell him the flight is already on time!"
    },
    {
      name: "Ethan Brooks",
      badge: "Haru & Doa",
      category: "haru",
      text: "Knowing Roy through overseas travel work has truly been a blessing. May Allah fill Royhan and Fairuz's home with barakah, harmony, and lasting joy."
    },
    {
      name: "Sophia Carter",
      badge: "Haru & Doa",
      category: "haru",
      text: "I feel deeply grateful to know Roy from our overseas travel collaborations. Wishing Royhan and Fairuz endless warmth, mutual respect, and grace in every season."
    },
    {
      name: "Chloe Foster",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Grateful for every overseas travel coordination with Roy! Just a friendly reminder to Roy and Fay: married life is a journey to enjoy, not a tight transfer window."
    },
    {
      name: "Hannah Reid",
      badge: "Haru & Doa",
      category: "haru",
      text: "So grateful to have crossed paths with Roy through international travel work—such a thoughtful colleague. Sending heartfelt prayers for Royhan and Fairuz."
    },
    {
      name: "Lucas Morgan",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Grateful for all the overseas travel teamwork with Roy! Wishing you both smooth sailing ahead with plenty of laughs along the way."
    },
    {
      name: "Maya Patel",
      badge: "Haru & Doa",
      category: "haru",
      text: "Truly grateful to know Roy through our foreign travel connections. May Royhan and Fairuz be blessed with serenity, wisdom, and deep affection."
    },
    {
      name: "Daniel Vance",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Grateful to know Roy from our international travel work—cheers to Royhan and Fairuz on this big day, wishing you comfort and joy wherever life takes you!"
    },
    {
      name: "Grace Mitchell",
      badge: "Haru & Doa",
      category: "haru",
      text: "I'm so grateful to know Roy through our overseas travel work—his patience and care stood out every single time. Wishing Royhan and Fairuz a truly blessed marriage."
    },
    {
      name: "Caleb Turner",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Grateful for working with Roy on overseas travel—now Roy has a lifelong co-pilot in Fairuz. Congratulations to you both!"
    }
  ];

  const PROGRAMMED_WISHES = [
    sandraWish,
    nikenWish,
    jaehanReactionToSandraNiken,
    ...ROY_THANKS_PRAYER_WISHES,
    ...FAY_THANKS_PRAYER_WISHES,
    {
      name: "Camelia",
      badge: "Keluarga",
      category: "keluarga",
      text: "Akhirnya ya Abaang sama Kak Faay! Dari dulu lihat Abaang naik turun sendiri, sekarang udah nemu rumah pulang yang pas bangeet bangeet..my princess Kak Faaya, titip Abaangku yang bawel dan gemoy ini ya, kemaren lihat kalian di acara lamaran udah banyak yang bilang cocok banget udah kaya pasangan Sorgaa,semoga sampai surga kalian!!."
    },
    {
      name: "Jihan and Family",
      badge: "Keluarga",
      category: "keluarga",
      text: "Barakallahu lakuma ya Bang Royhan dan Fay! Semoga sakinah, mawaddah, warahmah selalu. Kami sekeluarga mendoakan yang terbaik dan siap hadir meramaikan hari bahagia di Malang!"
    },
    {
      name: "Om Farhan & Keluarga",
      badge: "Keluarga",
      category: "keluarga",
      text: "Om bangga sm kamu Roy 🥺 Alhamdulillah akhirnyaaa om bisa lihat kamu nikah ini.. Semoga jadi imam yang sabar, bijak, dan membahagiakan Fairuz seumur hidup, Fairuz yakin yah percaya sama om kamu ga salah nikahi orang mungkin kamu beruntung dapat dia..luarbiasa ini anak 1 selalu bikin orang geleng kepala hhaha.."
    },
    {
      name: "Surabaya Mengaji",
      badge: "Haru & Doa",
      category: "haru",
      arabic: "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      text: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Dari Surabaya Mengaji, kami mendoakan Royhan Omar Althaf dan Fairuz Aulia Humaira menjadi keluarga yang kokoh di atas ilmu, taqwa, dan saling menuntun ke surga."
    },
    {
      name: "Malang Mengaji",
      badge: "Haru & Doa",
      category: "haru",
      arabic: "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِهِمَا وَأَصْلِحْ ذَاتَ بَيْنِهِمَا",
      text: "Allahumma allif baina qulubihima wa ashlih dzata bainihima. Selamat menempuh hidup baru di Bumi Arema, Malang Mengaji turut mendoakan rumah tangga Roy & Fay penuh sakinah, mawaddah, warahmah, serta keberkahan rezeki."
    },
    {
      name: "Bagas",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Waahwahwaaah mbaak hatii\" nii klo udh motoran aura farmingnya meluapluap dimaskerin aja mbak kalo dah nikah hahahahaaa🤭Peace✌🏼"
    },
    {
      name: "Nisa",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Eeh Faaayruuz udaah benerran niih🤭🤭 Kemarin masih pada nebak-nebak, tau-tau udah nyebar undangan aja. Lancar-lancar sampai hari H ya kalian!"
    },
    {
      name: "Dina",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Duduuuh inisih kaya nikahan Arabic atau Indiaa Atauu Malay yg manaaniii hehehe🤭✌🏼 Pokoknya yang penting undangan makan & doa restunya valid, gaskeun ke Malang!"
    },
    {
      name: "Ayu",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Baang Roy jangan lupa nyanyiin buat dia juga ntar yaa di nikahaan ditungguuuu abaangkuh! Jangan grogi ya Bang, anggap aja lagi soundcheck depan pasukan!"
    },
    {
      name: "Tasya",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      text: "Faaay jangan sampe kendoor kencangiin😂🤭🤭 Pegang komandonya yang solid ya Fay, biar kapal jalan lurus terus ke pelaminan dan seterusnya!"
    },
    {
      name: "Jaehan",
      badge: "Haru & Doa",
      category: "haru",
      text: "Jujur ngetik ini sambil senyum dan mata ikutan panas, Bang. Kita pernah ada di fase di mana rasanya semuanya berat dan penuh tanya, pernah jadi bagian terindah di masa lalu yang akhirnya belajar saling merelakan. Hari ini ngelihat Abang berdiri di titik ini, aku bangga banget sama Abang—bangga karena Abang nggak berhenti bertumbuh dan tetap milih jadi laki-laki yang baik. Tumbuhin cintamu di tempat yang bener ya, Bang. Aku yakin ini saatnya, dan semoga sama Fay, Abang nemuin rumah yang bikin hati tenang selamanya."
    },
    ...OFFICE_AND_SUPERVISOR_WISHES,
    ...JAKARTA_LU_GUE_WISHES,
    ...JAVANESE_DIALECT_WISHES,
    ...OVERSEAS_TRAVEL_ENGLISH_WISHES
  ];

  const INDIVIDUAL_STORIES = [
    { badge: "Haru & Doa", category: "haru", text: "Dari sudut ruang belajar lama, melihat Royhan akhirnya menambatkan hati pada Fairuz terasa seperti melihat halaman paling tenang." },
    { badge: "Keluarga", category: "keluarga", text: "Keluarga di rumah ikut menyiapkan doa sejak jauh-jauh hari agar langkah Roy & Fay menuju akad di Malang dimudahkan." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Fay, siap-siap ya kalau Althaf mendadak punya lima ide proyek baru di sela obrolan santai—cukup senyum dan arahkan perlahan!" },
    { badge: "Haru & Doa", category: "haru", text: "Semoga setiap percakapan kecil antara Royhan dan Fairuz kelak selalu berujung pada saling mengerti walau sama-sama lelah." },
    { badge: "Keluarga", category: "keluarga", text: "Selamat bergabung ke keluarga besar Fairuz, Royhan; semoga kehangatan rumah tangga kalian terus tumbuh seiring waktu." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Bang Roy, jangan lupa minum air putih dan sarapan sebelum ijab qabul supaya suara mantap tanpa grogi di depan tamu!" },
    { badge: "Haru & Doa", category: "haru", text: "Menyaksikan perjalanan kalian sampai ke titik ini membuat kami ikut bersyukur—semoga cinta Roy dan Fay terjaga dalam ridha-Nya." },
    { badge: "Keluarga", category: "keluarga", text: "Dari keluarga besar Royhan, doa tulus menyertai Althaf dan Fairuz agar selalu rukun, sabar, dan saling menjaga amanah." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Wah Al, status udah mau naik kelas—jangan sampai lupa jatah ngopi santai bareng teman sirkel kalau sudah resmi beristri!" },
    { badge: "Haru & Doa", category: "haru", text: "Semoga rumah tangga Royhan & Fairuz menjadi tempat berteduh yang lembut bagi siapa saja yang singgah membawa kebaikan." },
    { badge: "Keluarga", category: "keluarga", text: "Ikut terharu melihat Kak Fay akhirnya menemukan pasangan yang seirama; semoga Royhan selalu sabar mendampingi langkahnya." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Fay, kalau Royhan lagi mode serius mikirin detail teknis acara, senggol pelan aja biar balik ke mode pengantin yang hangat!" },
    { badge: "Haru & Doa", category: "haru", text: "Semoga Allah limpahkan ketenangan hati untuk Royhan dan Fairuz di setiap musim kehidupan yang akan dilalui bersama." },
    { badge: "Keluarga", category: "keluarga", text: "Doa terbaik dari om dan tante agar pernikahan Roy & Fay dipenuhi keberkahan rezeki, kesehatan, dan keturunan sholih." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Bang Roy, latihan tarik napas panjang sebelum akad—satu ballroom udah siap tepuk tangan begitu sah!" },
    { badge: "Haru & Doa", category: "haru", text: "Kak Royyy... makasih ya dulu sering bantuin ngerjain tugas dan nyemangatin belajar sampai malam; semoga bahagia sama Kak Fay!" },
    { badge: "Haru & Doa", category: "haru", text: "Bang Roy, makasih udah pernah bantu usaha dan uluran tangan pas kami lagi kesusahan dulu; langgeng terus ya sama Kak Fay!" },
    { badge: "Keluarga", category: "keluarga", text: "Selamat datang di keluarga besar, Royhan, semoga menjadi pasangan yang saling menguatkan dalam ibadah dan kehidupan." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Fay, pegang kendali setirnya yang solid ya biar perjalanan rumah tangga tetap lurus dan seru sampai hari tua!" },
    { badge: "Haru & Doa", category: "haru", text: "Semoga setiap langkah menuju 20 Desember 2026 dilancarkan Allah dan menjadi awal cerita indah yang tak lekang waktu." },
    { badge: "Keluarga", category: "keluarga", text: "Dari sepupu di rumah, ikut bahagia banget lihat Roy & Fay bersanding; semoga selalu rukun dan saling menyayangi." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Eh Al, beneran nih udah mau sah? Kemarin masih dikira tebak-tebakan, tau-tau udah nyebar undangan aja ke mana-mana!" },
    { badge: "Haru & Doa", category: "haru", text: "Semoga cinta Royhan dan Fairuz semakin matang, saling memaafkan dengan lapang, dan selalu dekat dengan rahmat Allah." },
    { badge: "Keluarga", category: "keluarga", text: "Titip saling jaga ya Nak, Royhan dan Fairuz; komunikasi yang jujur dan lembut akan selalu jadi kunci rumah tangga." },
    { badge: "Becanda & Wanti-wanti", category: "becanda", text: "Jangan lupa sisain jatah foto bareng sirkel sebelum rombongan tamu menyerbu ke area prasmanan di Grand Ballroom ya!" }
  ];

  const FULL_UNIQUE_NAMES = [
    "Dika Fauzi", "Heni Ardiansyah", "Vanya Utami", "Annisa Huda", "Robby Yunus", "Dika Wijayanti", "Heni Iqbal", "Vina Ruhiyan", "Annisa Sudarsono", "Farah Daulay",
    "Dika Amirin", "Heri Wijaya", "Vina Nugraha", "Robby Harahap", "Farah Kayam", "Dika Andriani", "Heni Ningrum", "Vina Chairunnisa", "Luthfi Permatasari", "Farah Ayuningtyas",
    "Annisa Ningsih", "Heni Rahayu", "Vina Malik", "Dika Hutabarat", "Farah Kurniawan", "Sudirman Darwis", "Heri Syarief", "Vina Daulay", "Robby Louisa", "Farah Rachmawati",
    "Sudirman Anam", "Heri Firmansyah", "Vina Harahap", "Dika Munandar", "Farah Saraswati", "Sudirman Mahmud", "Heri Prasetyo", "Vina Nurhayati", "Luthfi Amelia", "Farah Ramadhan",
    "Sudirman Sutrisno", "Heni Christina", "Vina Azzahra", "Dika Firdaus", "Luthfi Syah", "Farah Ningsih", "Heri Murti", "Vanya Fauzi", "Robby Susanto", "Luthfi Hutabarat",
    "Sudirman Hakim", "Heni Hartono", "Vina Ardiansyah", "Farah Sabilillah", "Dika Alvia", "Sudirman Saraswati", "Heni Priyanto", "Vina Octavia", "Luthfi Hartono", "Dika Bachtiar",
    "Sudirman Wardhana", "Heni Permana", "Annisa Suryono", "Vanya Permatasari", "Robby Azalia", "Sudirman Nabila", "Heni Murti", "Dika Latif", "Vanya Sabilillah", "Luthfi Firdaus",
    "Robby Nugraha", "Heri Permatasari", "Farah Gotik", "Vina Rahayu", "Annisa Handayani", "Dika Utami", "Heri Bayu", "Robby Maulida", "Vina Kurniawan", "Farah Maulana",
    "Annisa Pangabean", "Heri Marlina", "Robby Budiman", "Vina Sari", "Farah Wijayanti", "Annisa Amelia", "Heri Pricilla", "Robby Basri", "Vina Hasan", "Farah Puspita",
    "Dika Azizi", "Heri Sabilillah", "Robby Rahayu", "Vina Arifin", "Annisa Tanoto", "Sudirman Azalia", "Heri Winata", "Dika Fauzan", "Luthfi Nurjanah", "Robby Mubarak",
    "Sudirman Suryono", "Heni Sembada", "Dika Marwah", "Farah Bayu", "Vina Louisa", "Prima Novita", "Heni Alwi", "Dika Rahma", "Farah Nugroho", "Vina Supriyadi",
    "Luthfi Sembada", "Heri Sutrisno", "Annisa Haikal", "Farah Tanoto", "Vanya Sugiarto", "Luthfi Rachmawati", "Heni Daulay", "Robby Kamil", "Farah Handayani", "Vanya Aqilah",
    "Luthfi Tanoto", "Heri Malik", "Robby Nurjanah", "Farah Ibrahim", "Vina Kusumawati", "Annisa Wijaya", "Heri Azalia", "Robby Puspita", "Sudirman Azani", "Vanya Kartono",
    "Annisa Fauzan", "Heni Latif", "Robby Prameswari", "Sudirman Sudarsono", "Vanya Dewanto", "Annisa Amirin", "Heni Anggraini", "Robby Arifin", "Luthfi Sutrisno", "Prima Kusuma",
    "Annisa Kartono", "Heni Bayu", "Vanya Setiawan", "Luthfi Mulyadi", "Dika Arifin", "Sudirman Islamadina", "Heni Andini", "Vina Lestari", "Luthfi Handayani", "Dika Dhani",
    "Annisa Efendi", "Heri Yuliana", "Vanya Umar", "Luthfi Saputra", "Farah Ismail", "Prima Gumilang", "Heni Rahman", "Vina Latif", "Luthfi Azizi", "Dika Yuliana",
    "Robby Fadhilah", "Heni Amelia", "Vanya Nurjanah", "Luthfi Huda", "Sudirman Wibowo", "Annisa Bayu", "Heri Ningrum", "Vina Azizi", "Luthfi Fadhilah", "Farah Haikal",
    "Annisa Novita", "Heri Anggraini", "Vanya Oktaviani", "Dika Triyono", "Prima Gunawan", "Sudirman Basri", "Heri Nabila", "Vina Tsauri", "Dika Halim", "Luthfi Kurniawan",
    "Robby Utami", "Heni Sugiarto", "Vina Gunawan", "Dika Syahrani", "Annisa Bachtiar", "Luthfi Wardhana", "Heri Lubis", "Vanya Nasution", "Sudirman Pratama", "Farah Syah",
    "Luthfi Ramadhan", "Heni Hasan", "Vina Oktaviani", "Sudirman Purwati", "Farah Fahira", "Dika Suwandi", "Heni Wahyudi", "Vanya Setyawati", "Robby Gotik", "Prima Alwi",
    "Farah Santoso", "Heni Perdana", "Vina Kamila", "Annisa Hartono", "Sudirman Cahyono", "Farah Triyono", "Heri Wahid", "Vanya Yusuf", "Luthfi Alwi", "Sudirman Fahira",
    "Prima Hermawan", "Heri Wulandari", "Vanya Susanto", "Dika Hartono", "Sudirman Salim", "Robby Lestari", "Heni Fauzan", "Vina Bayu", "Farah Ulfah", "Sudirman Haikal",
    "Robby Priyanto", "Heni Yunus", "Vanya Ramadhan", "Annisa Wahyudi", "Farah Iqbal", "Sudirman Maulana", "Heri Andriani", "Vina Santika", "Annisa Supriyadi", "Dika Daulay",
    "Sudirman Chairunnisa", "Heri Safitri", "Vanya Nabila", "Annisa Halim", "Farah Herlina", "Dika Hermawan", "Heni Rahma", "Vanya Wardhana", "Annisa Marlina", "Prima Mansur",
    "Sudirman Prasetyo", "Heri Alamsyah", "Vanya Haryanto", "Luthfi Kamal", "Farah Rahayu", "Dika Prayitno", "Heni Ulfah", "Vanya Abidin", "Luthfi Setyawati", "Farah Khoirunnisa",
    "Sudirman Karmila", "Heri Mulyani", "Vanya Fauzan", "Robby Azizi", "Farah Malik", "Sudirman Yunita", "Heri Harahap", "Vanya Mulyani", "Robby Chairunnisa", "Prima Salim",
    "Sudirman Zatulini", "Heri Fauzan", "Vanya Louisa", "Dika Chairunnisa", "Robby Purnomo", "Luthfi Anggraini", "Heni Mulyadi", "Vina Siregar", "Farah Lubis", "Robby Taufik",
    "Annisa Tsauri", "Heni Amirin", "Vina Murti", "Luthfi Marlina", "Robby Fahira", "Sudirman Kusumawati", "Heni Nurjanah", "Vina Wardhana", "Annisa Malik", "Dika Cahyono",
    "Sudirman Haryadi", "Heni Safitri", "Vina Priyanto", "Luthfi Malik", "Robby Pricilla", "Farah Gumilang", "Heni Nugroho", "Vina Saputra", "Luthfi Kusumawati", "Sudirman Prameswari",
    "Farah Fadhilah", "Heni Kurniasih", "Vina Syahrani", "Robby Putra", "Dika Gotik", "Annisa Maulida", "Heni Alim", "Vanya Wijayanti", "Farah Hermawan", "Robby Perdana",
    "Dika Umar", "Heri Arifin", "Vina Mulyani", "Annisa Bakri", "Robby Rusady", "Farah Sulistyowati", "Heri Ibrahim", "Vina Handayani", "Annisa Cahyono", "Sudirman Ningsih",
    "Luthfi Kartika", "Heri Taufik", "Vina Andini", "Annisa Ramadhan", "Farah Kamal", "Robby Bakri", "Heni Suwarno", "Vanya Perdana", "Annisa Harahap", "Sudirman Hartono",
    "Robby Sudarsono", "Heni Syarief", "Vanya Saputra", "Dika Azalia", "Luthfi Harjono", "Robby Astuti", "Heni Mahendra", "Vina Sulastri", "Annisa Ayuningtyas", "Dika Sutrisno",
    "Luthfi Lestari", "Heri Octavia", "Vina Alvia", "Annisa Marwah", "Dika Kusumawati", "Farah Alwi", "Heni Melani", "Vina Sembada", "Annisa Andini", "Dika Putri",
    "Sudirman Pricilla", "Heni Yusuf", "Vina Mahendra", "Luthfi Puspita", "Dika Nurhayati", "Sudirman Sabilillah", "Heri Triyono", "Vanya Syarief", "Luthfi Suryono", "Dika Purba",
    "Sudirman Amirin", "Heri Santoso", "Vina Marlina", "Luthfi Nugraha", "Farah Aqilah", "Annisa Dhani", "Heri Nurhayati", "Vanya Triyono", "Robby Dewanto", "Sudirman Kamila",
    "Dika Harahap", "Heni Ayuningtyas", "Vanya Nurhayati", "Annisa Nugraha", "Sudirman Firdaus", "Dika Permana", "Heri Suryadi", "Vanya Munandar", "Luthfi Herlina", "Sudirman Ramadhan",
    "Robby Damayanti", "Heni Kartika", "Vina Christina", "Dika Hakim", "Sudirman Abidin", "Robby Kurniasih", "Heni Lubis", "Vanya Gotik", "Annisa Ardiansyah", "Sudirman Rahman",
    "Robby Mahendra", "Heri Bahri", "Luthfi Susanto", "Annisa Alim", "Sudirman Bachtiar", "Vanya Haikal", "Heni Purwati", "Farah Damayanti", "Annisa Perdana", "Sudirman Mulyani",
    "Vanya Alamsyah", "Heri Rahayu", "Robby Iqbal", "Annisa Ulfah", "Dika Budiman", "Prima Permatasari", "Heri Kurniasih", "Farah Siregar", "Annisa Putra", "Robby Kartika",
    "Dika Ayuningtyas", "Heri Salsabila", "Farah Tsauri", "Sudirman Alwi", "Robby Wahyudi", "Vanya Harahap", "Heni Kamila", "Luthfi Rahman", "Sudirman Triyono", "Robby Umar",
    "Vina Kurnia", "Heni Utami", "Luthfi Pangabean", "Farah Nabila", "Robby Marlina", "Vanya Khoirunnisa", "Heni Prasetyo", "Luthfi Prayitno", "Sudirman Susanto", "Robby Mansur",
    "Vina Mardiana", "Heni Oktaviani", "Luthfi Utami", "Annisa Maharani", "Dika Ningrum", "Vina Harjono", "Heni Maulana", "Luthfi Gotik", "Robby Andini", "Annisa Kusumawati",
    "Vanya Permata", "Heri Kurnia", "Luthfi Nurhayati", "Sudirman Setiawan", "Farah Irawan", "Vanya Andini", "Heni Pertiwi", "Luthfi Natalia", "Annisa Utami", "Farah Andriani",
    "Vina Haryadi", "Heni Wibowo", "Luthfi Sudarsono", "Prima Permata", "Annisa Yunita", "Vina Anggi", "Heni Darwis", "Luthfi Basri", "Prima Rahayu", "Annisa Salsabila",
    "Vanya Rusady", "Heni Triyono", "Luthfi Nasution", "Dika Khoirunnisa", "Sudirman Hidayat", "Vina Wibowo", "Heri Alvia", "Annisa Sari", "Dika Santika", "Robby Suharto",
    "Vina Yusuf", "Heni Karmila", "Sudirman Syahputra", "Dika Abidin", "Prima Subekti", "Vanya Cahyono", "Heri Pangabean", "Annisa Louisa", "Dika Suryadi", "Luthfi Haryanto",
    "Vanya Syahputra", "Heri Anggi", "Robby Purba", "Dika Santoso", "Annisa Lubis", "Vanya Hamidah", "Heri Novita", "Robby Mulyadi", "Dika Nugroho", "Farah Abidin",
    "Vanya Putra", "Heni Purba", "Annisa Suharto", "Robby Murti", "Luthfi Wulandari", "Vina Suherman", "Heni Sinulingga", "Sudirman Rusady", "Robby Amelia", "Farah Putra",
    "Vina Zaini", "Heri Andini", "Sudirman Nurhayati", "Robby Ulfah", "Farah Maulida", "Vanya Safitri", "Heni Ramadhan", "Sudirman Yuliana", "Annisa Sembada", "Robby Irawan",
    "Dika Mulyadi", "Heri Haryanto", "Farah Zaini", "Annisa Widiastuti", "Luthfi Rusady", "Dika Irawan", "Heni Syahputra", "Farah Anggraini", "Robby Alvia", "Vina Ningsih",
    "Luthfi Kurnia", "Heni Hamidah", "Farah Fauzan", "Robby Alwi", "Vanya Wijaya", "Annisa Yunus", "Heni Alamsyah", "Luthfi Ningsih", "Robby Novita", "Vanya Kamal",
    "Dika Aqilah", "Heni Permatasari", "Luthfi Kusuma", "Robby Ardiansyah", "Vina Darwis", "Dika Kamal", "Heni Azalia", "Prima Lestari", "Robby Sabilillah", "Vina Aqilah",
    "Luthfi Harahap", "Heri Suharto", "Farah Mansur", "Dika Huda", "Vina Fadhilah", "Robby Zatulini", "Heni Supriyadi", "Farah Pratama", "Luthfi Bayu", "Vanya Iqbal",
    "Annisa Pertiwi", "Heni Gunawan", "Farah Purnomo", "Luthfi Setiawan", "Vanya Ulfah", "Annisa Winata", "Heni Malik", "Robby Mariana", "Luthfi Zulkifli", "Vina Haryanto",
    "Dika Alwi", "Heni Novita", "Farah Kamila", "Luthfi Ismail", "Vanya Supriyadi", "Dika Mahmud", "Heni Gumilang", "Robby Hasan", "Farah Gunawan", "Vina Sudarsono",
    "Dika Sulistyowati", "Heni Herlina", "Robby Purwati", "Farah Kamil", "Vanya Kusuma", "Sudirman Kartono", "Heni Budiman", "Robby Permata", "Dika Ditto", "Vina Saraswati",
    "Farah Hakim", "Heni Efendi", "Robby Kusuma", "Luthfi Ayuningtyas", "Vanya Sulistyowati", "Farah Louisa", "Heri Mansur", "Robby Hartono", "Dika Damayanti", "Vanya Ardiansyah",
    "Sudirman Budiman", "Heni Febrianti", "Robby Haikal", "Farah Munandar", "Vanya Rahayu", "Luthfi Wibowo", "Heni Putri", "Robby Ditto", "Sudirman Christina", "Vina Marwah",
    "Dika Islamadina", "Heri Karmila", "Robby Ningsih", "Annisa Mahmud", "Vina Putri", "Sudirman Kurniasih", "Heni Suryono", "Robby Aziz", "Dika Priyanto", "Vina Anam",
    "Annisa Zulkifli", "Heni Fahira", "Luthfi Halim", "Farah Wahyudi", "Vina Triyono", "Robby Anam", "Heni Rusady", "Annisa Iqbal", "Luthfi Yuliana", "Vanya Amelia",
    "Sudirman Wardana", "Heni Suherman", "Farah Syahrani", "Dika Putra", "Vanya Saraswati", "Luthfi Rahma", "Heri Permana", "Annisa Suherman", "Prima Setiawan", "Vanya Salsabila",
    "Luthfi Oktaviani", "Heni Kusumawati", "Sudirman Kamil", "Robby Bahri", "Vanya Subekti", "Annisa Hamidah", "Heni Prayitno", "Sudirman Ruhiyan", "Dika Setyawati", "Vina Efendi",
    "Farah Astuti", "Heri Hartono", "Annisa Febrianti", "Dika Purnomo", "Vanya Firdaus", "Robby Salim", "Heri Sulistyowati", "Luthfi Dhani", "Farah Chairunnisa", "Vina Puspita",
    "Sudirman Alamsyah", "Heni Zulkifli", "Robby Siregar", "Farah Yunita", "Vanya Ayuningtyas", "Dika Ismail", "Heri Rachmawati", "Luthfi Syahrani", "Farah Octavia", "Vina Fauzi",
    "Dika Sembada", "Heri Ningsih", "Annisa Dewanto", "Robby Sulistyowati", "Vina Salsabila", "Dika Sabilillah", "Heri Aqilah", "Annisa Suwandi", "Luthfi Fahira", "Vina Maulida",
    "Dika Supriyadi", "Heri Mariana", "Farah Harahap", "Annisa Darwis", "Vina Wulandari", "Dika Murti", "Heri Priyanto", "Farah Pertiwi", "Annisa Triyono", "Vanya Herlina",
    "Dika Wulandari", "Heri Sugiarto", "Farah Murti", "Robby Tanoto", "Vina Wijayanti", "Prima Sutrisno", "Heni Natalia", "Sudirman Mubarak", "Robby Maharani", "Vanya Suryono",
    "Luthfi Putra", "Heri Amirin", "Sudirman Yusuf", "Robby Wardhana", "Vanya Sudarsono", "Farah Sugiarto", "Heri Mutiara", "Sudirman Handayani", "Annisa Wahid", "Vanya Azalia",
    "Luthfi Ibrahim", "Heni Hutabarat", "Sudirman Siregar", "Dika Setiawan", "Vina Bakri", "Farah Huda", "Heni Sulastri", "Luthfi Zaini", "Dika Yusuf", "Vanya Efendi",
    "Robby Sinulingga", "Heri Susanto", "Sudirman Alim", "Dika Firmansyah", "Vanya Murti", "Farah Novita", "Heni Salim", "Annisa Putri", "Dika Pangabean", "Vanya Mahendra",
    "Robby Nasution", "Heni Harahap", "Luthfi Pertiwi", "Dika Suwarno", "Vanya Zahra", "Annisa Aqilah", "Heni Fadhilah", "Luthfi Anam", "Farah Suwandi", "Vina Wahyudi",
    "Sudirman Fauzi", "Heni Handayani", "Luthfi Efendi", "Farah Andini", "Vanya Prasetyo", "Annisa Kurnia", "Heri Subekti", "Luthfi Kurniasih", "Farah Fauzi", "Vanya Anggraini",
    "Dika Salim", "Heri Fadhilah", "Prima Sugiarto", "Farah Safitri", "Vanya Halim", "Luthfi Maulana", "Heni Permata", "Dika Salsabila", "Sudirman Kamal", "Vina Hermawan",
    "Luthfi Febrianti", "Heni Prakoso", "Dika Novita", "Annisa Maulana", "Vina Purnomo", "Luthfi Latif", "Heni Sudarsono", "Dika Octavia", "Sudirman Nasution", "Vanya Suharto",
    "Luthfi Kamil", "Heri Purba", "Dika Iqbal", "Robby Putri", "Vina Mariana", "Farah Yusuf", "Heri Rahman", "Dika Bayu", "Sudirman Sari", "Vanya Ditto",
    "Robby Suwarno", "Heni Widiastuti", "Dika Fadhilah", "Sudirman Zahra", "Vanya Lubis", "Annisa Firmansyah", "Heri Putri", "Dika Pratama", "Sudirman Prayitno", "Vanya Kamila",
    "Luthfi Irawan", "Heri Zulkifli", "Dika Melani", "Sudirman Yunus", "Vanya Pricilla", "Luthfi Ulfah", "Heni Susanto", "Dika Saraswati", "Annisa Mardiana", "Vanya Santika",
    "Sudirman Andriani", "Heni Aziz", "Prima Sulastri", "Annisa Kartika", "Vina Widiastuti", "Farah Wulandari", "Luthfi Salim", "Heri Ayuningtyas", "Annisa Harjono", "Vina Melani",
    "Dika Handayani", "Luthfi Purnomo", "Heri Utami", "Annisa Islamadina", "Vina Zatulini", "Farah Kurniasih", "Dika Sugiarto", "Heni Firdaus", "Luthfi Santika", "Vanya Christina",
    "Farah Rusady", "Robby Subekti", "Heri Budiman", "Annisa Fadhilah", "Vina Azani", "Farah Ardiansyah", "Dika Rusady", "Heri Mahmud", "Luthfi Ningrum", "Vina Suharto",
    "Robby Fauzan", "Annisa Hakim", "Heri Christina", "Farah Widiastuti", "Vanya Astuti", "Luthfi Dewanto", "Dika Winata", "Heri Azani", "Farah Mulyadi", "Vina Gumilang",
    "Sudirman Santoso", "Robby Ayuningtyas", "Heri Chairunnisa", "Dika Safitri", "Vanya Alim", "Prima Hasan", "Robby Marwah", "Heri Melani", "Dika Haryanto", "Vanya Kartika",
    "Sudirman Syahrani", "Luthfi Permana", "Annisa Saputra", "Dika Karmila", "Vina Subekti", "Heri Nurjanah", "Robby Haryanto", "Sudirman Bahri", "Dika Anggraini", "Vanya Suryadi",
    "Heri Damayanti", "Luthfi Karmila", "Robby Mutiara", "Prima Louisa", "Vanya Marwah", "Heni Bahri", "Dika Anam", "Luthfi Haryadi", "Annisa Hasan", "Vina Dhani",
    "Heri Rahmawati", "Farah Melani", "Robby Firmansyah", "Annisa Khoirunnisa", "Vina Taufik", "Heni Nasution", "Luthfi Yunus", "Robby Syarief", "Annisa Kayam", "Vina Ditto",
    "Heni Suryadi", "Dika Wahyudi", "Farah Sinulingga", "Annisa Mulyani", "Vanya Sutrisno", "Heri Kurniawan", "Dika Aziz", "Sudirman Bayu", "Annisa Gotik", "Vina Ismail",
    "Heni Umar", "Luthfi Budiman", "Dika Widiastuti", "Annisa Syarief", "Vina Cahyono", "Heni Rachmawati", "Farah Susanto", "Sudirman Arifin", "Annisa Prasetyo", "Vina Ningrum",
    "Heni Haikal", "Farah Nugraha", "Robby Nugroho", "Annisa Ibrahim", "Vanya Rahmawati", "Heri Efendi", "Farah Wijaya", "Robby Yuliana", "Annisa Setyawati", "Vanya Gumilang",
    "Heri Puspita", "Farah Maharani", "Robby Hakim", "Annisa Basri", "Vanya Azani", "Heni Santoso", "Farah Umar", "Luthfi Hakim", "Annisa Alvia", "Vina Nugroho",
    "Heri Kartono", "Farah Azani", "Luthfi Wijaya", "Annisa Andriani", "Vanya Zaini", "Heri Wardhana", "Farah Priyanto", "Luthfi Fauzi", "Robby Setyawati", "Vina Permatasari",
    "Heni Pricilla", "Sudirman Rachmawati", "Luthfi Iqbal", "Annisa Haryanto", "Vina Astuti", "Heni Irawan", "Sudirman Pangabean", "Robby Mardiana", "Luthfi Kartono", "Vina Permana",
    "Heri Halim", "Sudirman Purnomo", "Robby Kamila", "Farah Hidayat", "Vina Permata", "Heri Sulastri", "Sudirman Prakoso", "Luthfi Khoirunnisa", "Dika Mardiana", "Vina Mubarak",
    "Heni Bachtiar", "Sudirman Gunawan", "Prima Daulay", "Annisa Subekti", "Vina Sulistyowati", "Heri Nugroho", "Sudirman Rahmawati", "Luthfi Suwarno", "Annisa Kurniawan", "Vanya Islamadina",
    "Heri Fauzi", "Farah Mahendra", "Dika Zulkifli", "Annisa Anggraini", "Vina Kurniasih", "Heri Ditto", "Luthfi Prakoso", "Robby Wibowo", "Sudirman Maharani", "Vanya Pertiwi",
    "Heri Kusuma", "Dika Susanto", "Robby Azzahra", "Sudirman Sugiarto", "Vina Khoirunnisa", "Heni Huda", "Annisa Gunawan", "Farah Mariana", "Sudirman Saputra", "Vina Basri",
    "Heri Marwah", "Prima Rahma", "Dika Suherman", "Sudirman Zulkifli", "Vanya Suwarno", "Heri Saputra", "Farah Dewanto", "Annisa Pricilla", "Sudirman Permana", "Vina Syarief",
    "Heri Anam", "Farah Winata", "Annisa Fahira", "Sudirman Rahma", "Vanya Anggi", "Heni Mulyani", "Robby Permatasari", "Dika Ulfah", "Sudirman Ningrum", "Vina Irawan",
    "Heni Zatulini", "Robby Prayitno", "Dika Hamidah", "Farah Wardana", "Vina Kamal", "Heni Hidayat", "Robby Amirin", "Dika Suharto", "Sudirman Herlina", "Vanya Ningrum",
    "Heri Yunus", "Robby Andriani", "Dika Tsauri", "Sudirman Wijayanti", "Vanya Hidayat", "Heni Harjono", "Annisa Mahendra", "Dika Zaini", "Sudirman Alvia", "Vina Firdaus",
    "Heri Supriyadi", "Annisa Rahmawati", "Luthfi Mulyani", "Robby Kusumawati", "Vanya Damayanti", "Heni Wijaya", "Annisa Santoso", "Luthfi Syahputra", "Dika Yunita", "Vina Islamadina",
    "Heri Setiawan", "Annisa Nasution", "Farah Mutiara", "Dika Hasan", "Vanya Pangabean", "Heri Rusady", "Robby Ramadhan", "Sudirman Louisa", "Farah Prayitno", "Vina Prasetyo",
    "Heri Mubarak", "Robby Rahman", "Dika Mariana", "Farah Dhani", "Vanya Azzahra", "Heri Handayani", "Robby Sutrisno", "Annisa Damayanti", "Farah Zatulini", "Vina Umar",
    "Heri Zahra", "Robby Gunawan", "Annisa Daulay", "Luthfi Putri", "Vina Tanoto", "Heni Santika", "Robby Saputra", "Dika Lestari", "Luthfi Suharto", "Vina Ramadhan",
    "Heri Huda", "Annisa Setiawan", "Dika Dewanto", "Sudirman Umar", "Vanya Zatulini", "Heni Kamal", "Annisa Chairunnisa", "Prima Halim", "Sudirman Mansur", "Vina Syahputra",
    "Heri Azizi", "Annisa Hutabarat", "Farah Hartono", "Sudirman Ulfah", "Vina Aziz", "Heni Gotik", "Dika Subekti", "Farah Anggi", "Sudirman Permata", "Vina Fauzan",
    "Heni Salsabila", "Dika Kurniawan", "Farah Setiawan", "Sudirman Andini", "Vanya Maharani", "Heri Abidin", "Dika Kartono", "Luthfi Zahra", "Sudirman Nugraha", "Vina Azalia",
    "Heni Zaini", "Dika Alamsyah", "Luthfi Perdana", "Sudirman Kartika", "Vanya Wardana", "Heri Aziz", "Robby Octavia", "Farah Rahma", "Sudirman Tsauri", "Vanya Hakim",
    "Heni Firmansyah", "Luthfi Wardana", "Farah Azzahra", "Sudirman Irawan", "Vina Alwi", "Heri Santika", "Luthfi Sinulingga", "Dika Wibowo", "Sudirman Nurjanah", "Vanya Prameswari",
    "Heri Haikal", "Luthfi Siregar", "Robby Firdaus", "Sudirman Priyanto", "Vina Suryadi", "Heri Astuti", "Luthfi Melani", "Dika Kusuma", "Sudirman Santika", "Vanya Dhani",
    "Heri Purnomo", "Luthfi Rahmawati", "Prima Wahid", "Farah Oktaviani", "Vanya Hutabarat", "Heni Wulandari", "Luthfi Suwandi", "Prima Suharto", "Robby Anggraini", "Vina Nabila",
    "Heni Nugraha", "Luthfi Permata", "Farah Cahyono", "Annisa Wulandari", "Vanya Mahmud", "Heri Perdana", "Sudirman Malik", "Farah Putri", "Luthfi Hidayat", "Vina Mahmud",
    "Heni Damayanti", "Dika Kurnia", "Farah Kartono", "Luthfi Widiastuti", "Vanya Putri", "Heri Harjono", "Dika Taufik", "Farah Wahid", "Luthfi Safitri", "Vina Sugiarto",
    "Heni Rahmawati", "Sudirman Widiastuti", "Farah Haryadi", "Luthfi Alvia", "Vina Wahid", "Heri Ruhiyan", "Sudirman Azzahra", "Robby Bayu", "Luthfi Mardiana", "Vanya Sinulingga",
    "Heri Salim", "Sudirman Halim", "Robby Suryadi", "Farah Firdaus", "Vanya Aziz", "Heri Gumilang", "Annisa Munandar", "Robby Lubis", "Dika Kamila", "Vanya Purba",
    "Heni Ibrahim", "Annisa Suryadi", "Robby Dhani", "Luthfi Azani", "Vanya Taufik", "Heri Mardiana", "Annisa Ruhiyan", "Robby Setiawan", "Prima Kamal", "Vanya Febrianti",
    "Heni Suwandi", "Annisa Salim", "Robby Hermawan", "Luthfi Triyono", "Vanya Rahma", "Heni Kamil", "Annisa Bahri", "Sudirman Mariana", "Farah Taufik", "Vanya Siregar",
    "Heri Louisa", "Luthfi Arifin", "Robby Wardana", "Sudirman Fadhilah", "Vanya Bahri", "Annisa Siregar", "Heri Zaini", "Robby Syahrani", "Farah Mardiana", "Vanya Chairunnisa",
    "Annisa Nurjanah", "Heri Kamila", "Dika Sari", "Luthfi Winata", "Vina Hakim", "Sudirman Kurnia", "Heni Syahrani", "Dika Andini", "Farah Suryadi", "Vina Susanto",
    "Sudirman Ayuningtyas", "Heni Azani", "Luthfi Lubis", "Robby Supriyadi", "Vina Rahmawati", "Annisa Prameswari", "Heri Hermawan", "Dika Ruhiyan", "Sudirman Utami", "Vanya Bayu",
    "Luthfi Salsabila", "Heri Syahputra", "Dika Permata", "Sudirman Gotik", "Vina Kartono", "Prima Melani", "Heri Islamadina", "Dika Malik", "Sudirman Salsabila", "Vina Abidin",
    "Annisa Purwati", "Heri Hidayat", "Dika Lubis", "Robby Khoirunnisa", "Vanya Winata", "Sudirman Sulastri", "Heri Hasan", "Dika Sinulingga", "Robby Huda", "Vanya Syahrani",
    "Sudirman Taufik", "Heri Oktaviani", "Dika Maulana", "Robby Gumilang", "Vina Bahri", "Luthfi Ardiansyah", "Heni Fauzi", "Dika Alim", "Robby Pangabean", "Vina Huda",
    "Farah Subekti", "Heni Kurnia", "Dika Maulida", "Annisa Sinulingga", "Vina Iqbal", "Robby Azani", "Heni Saraswati", "Sudirman Febrianti", "Farah Mahmud", "Vanya Pratama",
    "Robby Wulandari", "Luthfi Rahayu", "Heni Sulistyowati", "Farah Purwati", "Vanya Santoso", "Robby Kurniawan", "Luthfi Fauzan", "Heni Andriani", "Farah Alamsyah", "Vanya Zulkifli",
    "Sudirman Ditto", "Dika Sulastri", "Robby Tsauri", "Farah Haryanto", "Vanya Azizi", "Annisa Azzahra", "Heri Umar", "Robby Wahid", "Farah Rahman", "Vanya Marlina",
    "Prima Sulistyowati", "Annisa Kamal", "Heri Pertiwi", "Farah Bahri", "Vina Pangabean", "Dika Puspita", "Luthfi Sugiarto", "Heni Ruhiyan", "Farah Hamidah", "Vanya Kayam",
    "Robby Daulay", "Annisa Mariana", "Heri Khoirunnisa", "Farah Nurhayati", "Vanya Hermawan", "Robby Yunita", "Luthfi Munandar", "Heni Dhani", "Dika Marlina", "Vanya Permana",
    "Prima Suherman", "Farah Suwarno", "Heni Yuliana", "Robby Triyono", "Vanya Budiman", "Dika Anggi", "Farah Christina", "Luthfi Abidin", "Robby Mulyani", "Vanya Andriani",
    "Annisa Pratama", "Dika Prameswari", "Heni Hakim", "Robby Munandar", "Vina Hamidah", "Annisa Wibowo", "Prima Bakri", "Farah Prakoso", "Sudirman Fauzan", "Vanya Anam",
    "Annisa Aziz", "Prima Wibowo", "Farah Mulyani", "Dika Febrianti", "Vanya Kamil", "Heri Kamal", "Luthfi Sulistyowati", "Annisa Ditto", "Dika Nugraha", "Vina Fahira",
    "Heni Mardiana", "Luthfi Aziz", "Sudirman Latif", "Farah Supriyadi", "Vanya Fahira", "Heri Hakim", "Luthfi Hamidah", "Annisa Mubarak", "Sudirman Suharto", "Vanya Bakri",
    "Heri Kayam", "Farah Utami", "Robby Pertiwi", "Sudirman Mulyadi", "Vanya Fadhilah", "Heni Chairunnisa", "Luthfi Syarief", "Robby Winata", "Sudirman Purba", "Vina Nurjanah",
    "Heri Tanoto", "Luthfi Islamadina", "Farah Permata", "Sudirman Amelia", "Vanya Suherman", "Heri Maharani", "Luthfi Wijayanti", "Farah Rahmawati", "Sudirman Aqilah", "Vina Pratama",
    "Heni Islamadina", "Robby Hutabarat", "Farah Aziz", "Sudirman Damayanti", "Vanya Melani", "Heri Zatulini", "Luthfi Yunita", "Farah Ningrum", "Robby Yusuf", "Vina Karmila",
    "Heri Prameswari", "Prima Zatulini", "Farah Yunus", "Dika Maharani", "Vina Purba", "Heni Tanoto", "Annisa Latif", "Luthfi Pricilla", "Dika Ningsih", "Vina Prameswari",
    "Heri Rahma", "Annisa Oktaviani", "Luthfi Suryadi", "Dika Herlina", "Vanya Handayani", "Heri Suherman", "Annisa Gumilang", "Farah Zahra", "Robby Oktaviani", "Vanya Mardiana",
    "Dika Kamil", "Luthfi Nabila", "Annisa Lestari", "Robby Bachtiar", "Vina Winata", "Farah Basri", "Dika Zahra", "Annisa Santika", "Robby Kurnia", "Vina Putra",
    "Heri Bachtiar", "Sudirman Anggi", "Annisa Fauzi", "Robby Syahputra", "Vina Pricilla", "Heni Munandar", "Luthfi Gunawan", "Annisa Ismail", "Robby Kartono", "Vanya Nugraha",
    "Farah Marwah", "Luthfi Taufik", "Heni Ismail", "Robby Hamidah", "Vanya Sari", "Dika Sudarsono", "Luthfi Purwati", "Heri Irawan", "Robby Suherman", "Vanya Ismail",
    "Dika Mahendra", "Luthfi Pratama", "Heni Kusuma", "Robby Widiastuti", "Vanya Mulyadi", "Annisa Umar", "Farah Karmila", "Luthfi Darwis", "Robby Suwandi", "Vina Febrianti",
    "Sudirman Natalia", "Farah Mubarak", "Annisa Sulistyowati", "Robby Ruhiyan", "Vina Mulyadi", "Sudirman Ibrahim", "Farah Pricilla", "Heri Tsauri", "Robby Santika", "Vanya Prakoso",
    "Annisa Herlina", "Sudirman Safitri", "Heni Aqilah", "Dika Kartika", "Vanya Sulastri", "Annisa Wardhana", "Sudirman Permatasari", "Luthfi Purba", "Dika Siregar", "Vanya Haryadi",
    "Annisa Safitri", "Farah Alvia", "Robby Prakoso", "Dika Wijaya", "Vanya Mansur", "Prima Ayuningtyas", "Annisa Yusuf", "Robby Sembada", "Sudirman Wijaya", "Vina Maulana",
    "Heri Munandar", "Annisa Mansur", "Luthfi Haikal", "Robby Wijaya", "Vanya Yunus", "Sudirman Dhani", "Dika Perdana", "Heri Dewanto", "Annisa Mulyadi", "Vina Ayuningtyas",
    "Robby Suryono", "Dika Tanoto", "Prima Wardana", "Luthfi Firmansyah", "Vina Suwandi", "Heri Suryono", "Farah Syarief", "Dika Prasetyo", "Annisa Rahayu", "Vina Rachmawati",
    "Robby Alim", "Prima Marlina", "Sudirman Hermawan", "Dika Permatasari", "Vina Safitri", "Robby Sari", "Luthfi Priyanto", "Sudirman Khoirunnisa", "Heri Siregar", "Vanya Darwis",
    "Robby Febrianti", "Annisa Purnomo", "Farah Budiman", "Heri Amelia", "Vanya Daulay", "Robby Ismail", "Annisa Ningrum", "Farah Febrianti", "Heri Sari", "Vina Haikal",
    "Robby Rahma", "Annisa Nugroho", "Sudirman Pertiwi", "Heni Marwah", "Vanya Wibowo", "Robby Safitri", "Luthfi Prameswari", "Dika Saputra", "Heri Syahrani", "Vina Ibrahim",
    "Farah Kusumawati", "Luthfi Octavia", "Sudirman Syah", "Heni Wardana", "Vina Rusady", "Dika Rahayu", "Luthfi Hasan", "Annisa Firdaus", "Heni Lestari", "Vina Wijaya",
    "Sudirman Maulida", "Luthfi Zatulini", "Farah Perdana", "Heni Alvia", "Vina Hidayat", "Dika Kayam", "Luthfi Anggi", "Farah Darwis", "Heri Sembada", "Vanya Arifin",
    "Dika Wardhana", "Robby Sulastri", "Farah Amelia", "Heri Ulfah", "Vina Damayanti", "Annisa Anam", "Sudirman Sembada", "Dika Rahman", "Heri Kartika", "Vina Halim",
    "Annisa Sutrisno", "Robby Zulkifli", "Prima Aziz", "Heri Wahyudi", "Vanya Ruhiyan", "Annisa Rahman", "Robby Mahmud", "Sudirman Kayam", "Heni Nurhayati", "Vanya Hartono",
    "Annisa Anggi", "Luthfi Wahyudi", "Sudirman Sinulingga", "Heni Suharto", "Vina Andriani", "Dika Darwis", "Annisa Kamila", "Sudirman Suryadi", "Heni Dewanto", "Vanya Sembada",
    "Luthfi Murti", "Farah Permatasari", "Sudirman Astuti", "Heri Cahyono", "Vina Alamsyah", "Luthfi Yusuf", "Robby Zaini", "Sudirman Tanoto", "Heri Mulyadi", "Vanya Widiastuti",
    "Annisa Kamil", "Robby Haryadi", "Sudirman Zaini", "Heri Gotik", "Vina Zahra", "Prima Efendi", "Robby Anggi", "Sudirman Marlina", "Heni Kayam", "Vina Dewanto",
    "Luthfi Alim", "Robby Alamsyah", "Sudirman Efendi", "Heri Daulay", "Vanya Harjono", "Luthfi Maharani", "Annisa Syahrani", "Robby Rahmawati", "Heni Mariana", "Vanya Karmila",
    "Sudirman Harjono", "Luthfi Prasetyo", "Robby Malik", "Heni Bakri", "Vina Mansur", "Sudirman Novita", "Luthfi Saraswati", "Robby Maulana", "Annisa Hidayat", "Vanya Firmansyah",
    "Heri Firdaus", "Sudirman Supriyadi", "Dika Ramadhan", "Farah Azalia", "Vina Prayitno", "Robby Hidayat", "Sudirman Daulay", "Heni Octavia", "Farah Sudarsono", "Vanya Natalia",
    "Annisa Saraswati", "Dika Oktaviani", "Heni Mubarak", "Farah Halim", "Vanya Octavia", "Sudirman Setyawati", "Dika Hidayat", "Heri Gunawan", "Farah Salim", "Vanya Huda",
    "Annisa Kurniasih", "Luthfi Mansur", "Heni Pratama", "Farah Permana", "Vanya Kusumawati", "Dika Mutiara", "Luthfi Supriyadi", "Heni Sari", "Sudirman Munandar", "Vanya Maulana",
    "Dika Nabila", "Luthfi Bachtiar", "Heri Hamidah", "Farah Firmansyah", "Vanya Alvia", "Robby Christina", "Sudirman Suherman", "Heni Astuti", "Farah Arifin", "Vanya Yunita",
    "Robby Kamal", "Prima Karmila", "Heri Suwarno", "Farah Marlina", "Vanya Ningsih", "Dika Yunus", "Robby Ningrum", "Heri Purwati", "Annisa Arifin", "Vanya Kurniawan",
    "Dika Bahri", "Sudirman Putri", "Heri Natalia", "Annisa Haryadi", "Vanya Purnomo", "Luthfi Mahendra", "Dika Basri", "Heni Halim", "Annisa Murti", "Vina Bachtiar",
    "Sudirman Iqbal", "Farah Suherman", "Heni Haryadi", "Annisa Rahma", "Vina Alim", "Luthfi Amirin", "Farah Prasetyo", "Heni Setiawan", "Sudirman Hamidah", "Vina Utami",
    "Prima Sudarsono", "Farah Sembada", "Heni Puspita", "Sudirman Oktaviani", "Vina Wardana", "Luthfi Ditto", "Farah Sutrisno", "Dika Pertiwi", "Sudirman Lestari", "Vina Suryono",
    "Luthfi Bakri", "Heni Sutrisno", "Farah Azizi", "Sudirman Hasan", "Vanya Syah", "Dika Syarief", "Heri Widiastuti", "Annisa Syahputra", "Luthfi Tsauri", "Vanya Kurniasih",
    "Robby Nabila", "Heni Yunita", "Annisa Hermawan", "Sudirman Ismail", "Vanya Priyanto", "Farah Wibowo", "Luthfi Kayam", "Annisa Mutiara", "Heri Hutabarat", "Vanya Hasan",
    "Dika Haryadi", "Farah Harjono", "Annisa Christina", "Sudirman Nugroho", "Vina Rahma", "Dika Mansur", "Heni Cahyono", "Annisa Zahra", "Sudirman Hutabarat", "Vina Amirin",
    "Dika Gumilang", "Heri Saraswati", "Annisa Sulastri", "Luthfi Azalia", "Vanya Puspita", "Farah Amirin", "Sudirman Azizi", "Annisa Yuliana", "Luthfi Andini", "Vina Natalia",
    "Heri Nasution", "Farah Alim", "Annisa Wardana", "Luthfi Mutiara", "Vina Suwarno", "Heni Maulida", "Robby Pratama", "Sudirman Syarief", "Farah Kurnia", "Vina Purwati",
    "Heni Tsauri", "Robby Salsabila", "Sudirman Sulistyowati", "Annisa Octavia", "Vina Ulfah", "Heni Purnomo", "Dika Haikal", "Robby Herlina", "Annisa Azizi", "Vina Lubis",
    "Heni Putra", "Luthfi Kamila", "Robby Zahra", "Annisa Nurhayati", "Vanya Latif", "Heri Yusuf", "Luthfi Nugroho", "Sudirman Rahayu", "Annisa Irawan", "Vina Kusuma",
    "Dika Syah", "Luthfi Mahmud", "Robby Kayam", "Annisa Abidin", "Vina Setiawan", "Farah Nurjanah", "Luthfi Daulay", "Robby Saraswati", "Heni Maharani", "Vina Gotik",
    "Sudirman Suwandi", "Farah Lestari", "Luthfi Damayanti", "Heri Latif", "Vina Mutiara", "Dika Mubarak", "Prima Anggi", "Annisa Alwi", "Heri Permata", "Vina Sinulingga",
    "Farah Saputra", "Sudirman Huda", "Dika Efendi", "Heni Kurniawan", "Robby Harjono", "Farah Bachtiar", "Prima Syarief", "Dika Louisa", "Heni Wahid", "Sudirman Anggraini",
    "Farah Wardhana", "Robby Latif", "Vina Novita", "Heni Louisa", "Dika Suryono", "Farah Kartika", "Robby Fauzi", "Luthfi Sari", "Heni Ningsih", "Sudirman Mardiana",
    "Vanya Basri", "Annisa Nabila", "Robby Halim", "Heni Winata", "Sudirman Marwah", "Vanya Nugroho", "Annisa Rusady", "Luthfi Alamsyah", "Heri Alwi", "Farah Purba",
    "Vina Amelia", "Robby Cahyono", "Luthfi Marwah", "Heri Lestari", "Annisa Zaini", "Vina Syah", "Sudirman Lubis", "Dika Wardana", "Heri Wibowo", "Annisa Kusuma",
    "Vina Rahman", "Sudirman Mutiara", "Luthfi Chairunnisa", "Heni Arifin", "Annisa Astuti", "Farah Islamadina", "Vanya Wahid", "Sudirman Aziz", "Heri Sinulingga", "Annisa Natalia",
    "Farah Salsabila", "Vanya Novita", "Dika Nasution", "Heri Nugraha", "Annisa Prakoso", "Farah Pangabean", "Vanya Suwandi", "Dika Syahputra", "Heni Anam", "Annisa Sabilillah",
    "Robby Aqilah", "Vanya Bachtiar", "Dika Prakoso", "Heri Herlina", "Annisa Taufik", "Sudirman Perdana", "Vina Pertiwi", "Dika Amelia", "Heri Prakoso", "Annisa Sugiarto",
    "Sudirman Subekti", "Vina Yunita", "Dika Astuti", "Heni Mansur", "Farah Hasan", "Robby Santoso", "Vanya Malik", "Luthfi Mubarak", "Heri Mahendra", "Annisa Karmila",
    "Sudirman Puspita", "Vanya Ibrahim", "Luthfi Louisa", "Heri Bakri", "Robby Karmila", "Annisa Susanto", "Vina Santoso", "Dika Ibrahim", "Heri Ardiansyah", "Sudirman Bakri",
    "Prima Fadhilah", "Vina Yuliana", "Robby Ibrahim", "Heri Maulida", "Sudirman Kusuma", "Prima Purba", "Vanya Gunawan", "Robby Rachmawati", "Heri Darwis", "Annisa Alamsyah",
    "Luthfi Wahid", "Vina Maharani", "Robby Natalia", "Heni Zahra", "Annisa Puspita", "Farah Yuliana", "Vina Kamil", "Robby Nurhayati", "Heni Hermawan", "Dika Azzahra",
    "Luthfi Santoso", "Vina Prakoso", "Robby Handayani", "Heni Marlina", "Annisa Permata", "Prima Mardiana", "Luthfi Mariana", "Farah Natalia", "Heri Basri", "Annisa Syah",
    "Vina Hartono", "Luthfi Maulida", "Farah Hutabarat", "Heni Siregar", "Annisa Permatasari", "Vanya Lestari", "Luthfi Andriani", "Farah Sulastri", "Heni Taufik", "Annisa Priyanto",
    "Vanya Maulida", "Prima Yusuf", "Dika Harjono", "Heri Haryadi", "Annisa Zatulini", "Vina Firmansyah", "Sudirman Suwarno", "Dika Ardiansyah", "Heri Setyawati", "Robby Permana",
    "Vina Munandar", "Annisa Azalia", "Farah Prameswari", "Heni Sabilillah", "Sudirman Mahendra", "Vina Kayam", "Robby Wijayanti", "Farah Bakri", "Heni Mahmud", "Sudirman Putra",
    "Vanya Tsauri", "Robby Syah", "Dika Mulyani", "Heri Suwandi", "Sudirman Wahyudi", "Vanya Mutiara", "Farah Santika", "Luthfi Suherman", "Heri Azzahra", "Dika Natalia",
    "Vanya Wahyudi", "Robby Sugiarto", "Annisa Suwarno", "Heri Pratama", "Luthfi Azzahra", "Vina Setyawati", "Robby Efendi", "Dika Pricilla", "Heri Yunita", "Luthfi Christina",
    "Vina Herlina", "Farah Ruhiyan", "Sudirman Octavia", "Heni Wijayanti", "Luthfi Novita", "Vanya Amirin", "Farah Syahputra", "Sudirman Wahid", "Heri Prayitno", "Luthfi Aqilah",
    "Vina Salim", "Dika Gunawan", "Prima Kamil", "Heni Anggi", "Luthfi Bahri", "Vanya Wulandari", "Robby Islamadina", "Sudirman Firmansyah", "Heri Maulana", "Annisa Wijayanti",
    "Vina Kartika", "Robby Prasetyo", "Sudirman Winata", "Heni Azizi", "Dika Nurjanah", "Vanya Rachmawati", "Luthfi Hermawan", "Sudirman Murti", "Heri Syah", "Annisa Permana",
    "Vina Perdana", "Prima Budiman", "Sudirman Dewanto", "Heni Wardhana", "Annisa Azani", "Vanya Purwati", "Luthfi Subekti", "Sudirman Melani", "Heni Syah", "Annisa Budiman",
    "Vanya Kurnia", "Luthfi Gumilang", "Sudirman Harahap", "Heni Haryanto", "Annisa Melani", "Vina Anggraini", "Farah Suryono", "Sudirman Ardiansyah", "Heri Wardana", "Prima Huda",
    "Vanya Mariana", "Annisa Rachmawati", "Sudirman Haryanto", "Heri Fahira", "Farah Kusuma", "Vina Sutrisno", "Luthfi Cahyono", "Sudirman Gumilang", "Heni Subekti", "Dika Fahira",
    "Vanya Yuliana", "Farah Setyawati", "Sudirman Wulandari", "Heri Ramadhan", "Robby Abidin", "Vanya Irawan", "Luthfi Ruhiyan", "Sudirman Kurniawan", "Heri Dhani", "Farah Zulkifli",
    "Vanya Salim", "Robby Melani", "Dika Wahid", "Heni Kartono", "Farah Ditto", "Vina Hutabarat", "Prima Putra", "Dika Rachmawati", "Heri Iqbal", "Farah Sari",
    "Vanya Alwi", "Annisa Purba", "Dika Purwati", "Heni Pangabean", "Farah Anam", "Vina Nasution", "Luthfi Umar", "Dika Christina", "Heni Azzahra", "Farah Efendi",
    "Vina Sabilillah", "Luthfi Astuti", "Dika Rahmawati", "Heri Kusumawati", "Farah Nasution", "Vina Yunus", "Luthfi Sabilillah", "Dika Kurniasih", "Heri Ismail", "Farah Latif",
    "Vanya Tanoto", "Luthfi Sulastri", "Dika Bakri", "Heri Putra", "Farah Suharto", "Vina Budiman", "Annisa Prayitno", "Dika Azani", "Heni Saputra", "Prima Tanoto",
    "Vanya Mubarak", "Robby Darwis", "Dika Zatulini", "Heri Sudarsono", "Prima Suryadi", "Vanya Prayitno", "Heni Basri", "Vina Zulkifli", "Heni Ditto", "Vanya Rahman",
    "Heri Febrianti", "Heri Alim", "Heni Mutiara", "Heni Nabila", "Heni Khoirunnisa", "Heri Wijayanti", "Heni Abidin", "Heni Prameswari", "Heri Kamil", "Heni Setyawati"
  ];

  const ARABIC_PRAYERS = [
    {
      arabic: "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      text: "Semoga Allah memberkahi kalian berdua, melimpahkan berkah atas kalian, dan menyatukan kalian dalam kebaikan."
    },
    {
      arabic: "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِهِمَا وَأَصْلِحْ ذَاتَ بَيْنِهِمَا",
      text: "Semoga Allah menyatukan hati Royhan dan Fairuz serta memperbaiki dan menguatkan hubungan di antara keduanya."
    },
    {
      arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
      text: "Doa terbaik agar pasangan dan keturunan Roy & Fay menjadi penyejuk mata serta penenang jiwa."
    },
    {
      arabic: "اللَّهُمَّ اجْعَلْهُ زَوَاجًا مَبْرُورًا وَعِيشَةً هَنِيئَةً",
      text: "Semoga menjadi pernikahan yang penuh keberkahan serta kehidupan rumah tangga yang tenteram dan bahagia."
    }
  ];

  const ONE_TIME_CLOSINGS = [
    "Mugi-mugi tansah pinaringan berkah lan rahmat.",
    "Ikut mendoakan dari jauh semoga lancar sampai hari H.",
    "Selamat menempuh hidup baru, semoga makin nyambung terus.",
    "Ditunggu cerita serunya setelah acara di Malang selesai!",
    "Semoga rumah tangga kalian selalu adem dan saling menguatkan.",
    "Barakallahu lakuma, semoga setiap langkahnya dimudahkan.",
    "Turut berbahagia melihat Roy dan Fairuz melangkah sejauh ini.",
    "Semoga rezeki dan kebahagiaan selalu menyertai kalian berdua.",
    "Mugi-mugi gathuk ing panggalih lan langgeng tekaning pati.",
    "Semoga selalu kompak, sabar, dan saling menjaga amanah.",
    "Ikut senang melihat perjalanan kalian sampai ke titik ini.",
    "Semoga hari akad dan resepsinya berjalan mulus tanpa kendala.",
    "Semoga menjadi pasangan yang saling melengkapi tiap harinya.",
    "Doa terbaik menyertai Royhan dan Fairuz di setiap musim hidup.",
    "Semoga selalu diberikan ketenangan hati dan keberkahan umur.",
    "Selamat ya Roy dan Fay, semoga makin hangat ke depannya.",
    "Mugi-mugi tansah rukun, guyub, lan adoh saking sambikala.",
    "Semoga cinta kalian tumbuh semakin matang dan menenangkan.",
    "Ikut menyemangati dari jauh menjelang hari istimewa di Malang.",
    "Semoga setiap doa baik yang dipanjatkan berbalik jadi berkah."
  ];

  function shuffleOnce(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const allUniquePool = (() => {
    const reservedNames = new Set(PROGRAMMED_WISHES.map((w) => w.name.toLowerCase()));
    const seenNames = new Set();
    const cleanNames = [];

    for (const fullName of FULL_UNIQUE_NAMES) {
      const key = fullName.trim().toLowerCase();
      if (!reservedNames.has(key) && !seenNames.has(key)) {
        seenNames.add(key);
        cleanNames.push(fullName.trim());
      }
    }

    const shuffledStories = shuffleOnce(INDIVIDUAL_STORIES);
    const shuffledClosings = shuffleOnce(ONE_TIME_CLOSINGS);
    const pool = [];

    for (let n = 0; n < cleanNames.length; n++) {
      const sender = cleanNames[n];
      const closing = n < shuffledClosings.length ? ` ${shuffledClosings[n]}` : "";

      if (n % 10 === 0) {
        const p = ARABIC_PRAYERS[Math.floor(n / 10) % ARABIC_PRAYERS.length];
        pool.push({
          name: sender,
          badge: "Haru & Doa",
          category: "haru",
          arabic: p.arabic,
          text: `${p.text}${closing}`
        });
      } else {
        const base = shuffledStories[n % shuffledStories.length];
        pool.push({
          name: sender,
          badge: base.badge,
          category: base.category,
          text: `${base.text}${closing}`
        });
      }
    }

    return shuffleOnce(pool);
  })();

  const wishesData = [
    ...PROGRAMMED_WISHES,
    ...allUniquePool.slice(0, 1209)
  ];

  const liveStreamQueue = allUniquePool.slice(1209);

  function normalizeSequence(list) {
    const cleaned = list.filter((w) => !w.isJaehanReaction);
    const result = [];
    let pendingNiken = null;
    let pendingSandra = null;
    let reactionInserted = false;

    function flushTopNewestFirst() {
      if (!reactionInserted) {
        result.push(jaehanReactionToSandraNiken);
        reactionInserted = true;
      }
      if (pendingSandra) {
        result.push(pendingSandra);
        pendingSandra = null;
      }
      if (pendingNiken) {
        result.push(pendingNiken);
        pendingNiken = null;
      }
    }

    for (const item of cleaned) {
      if (item.isNiken) {
        pendingNiken = item;
        if (pendingNiken && pendingSandra && !reactionInserted) {
          flushTopNewestFirst();
        }
        continue;
      }

      if (item.isSandra) {
        pendingSandra = item;
        if (pendingNiken && pendingSandra && !reactionInserted) {
          flushTopNewestFirst();
        }
        continue;
      }

      result.push(item);
    }

    if (pendingNiken || pendingSandra) {
      flushTopNewestFirst();
    }

    return result;
  }
  window.WeddingWishesStore = {
    wishesData,
    liveStreamQueue,
    normalizeSequence,
    sandraWish,
    nikenWish,
    jaehanReactionToSandraNiken
  };
})();
