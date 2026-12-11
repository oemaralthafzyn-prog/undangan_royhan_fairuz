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
    "Aditya Pratama", "Aditya Wijaya", "Aditya Kusuma", "Aditya Santoso", "Aditya Hakim", "Aditya Saputra", "Aditya Rahmawati", "Aditya Putri", "Aditya Hidayat", "Aditya Nugroho",
    "Aditya Kurniawan", "Aditya Ramadhan", "Aditya Wulandari", "Aditya Lestari", "Aditya Setiawan", "Aditya Maulana", "Aditya Permata", "Aditya Firmansyah", "Aditya Utami", "Aditya Sari",
    "Aditya Purnomo", "Aditya Gunawan", "Aditya Fauzi", "Aditya Rahman", "Aditya Mulyadi", "Aditya Susanto", "Aditya Prakoso", "Aditya Wardana", "Aditya Ningsih", "Aditya Maharani",
    "Aditya Oktaviani", "Aditya Anggraini", "Aditya Safitri", "Aditya Damayanti", "Aditya Yuliana", "Aditya Nurhayati", "Aditya Handayani", "Aditya Rahayu", "Aditya Puspita", "Aditya Hartono",
    "Aditya Sudarsono", "Aditya Wibowo", "Aditya Irawan", "Aditya Efendi", "Aditya Bahri", "Aditya Harahap", "Aditya Siregar", "Aditya Nasution", "Aditya Lubis", "Aditya Tanoto",
    "Aditya Halim", "Aditya Salim", "Aditya Alamsyah", "Aditya Syahrani", "Aditya Aziz", "Aditya Fadhilah", "Aditya Mansur", "Aditya Yusuf", "Aditya Ismail", "Aditya Latif",
    "Aditya Basri", "Aditya Kamal", "Aditya Munandar", "Aditya Syahputra", "Aditya Ardiansyah", "Aditya Triyono", "Aditya Priyanto", "Aditya Haryanto", "Aditya Cahyono", "Aditya Budiman",
    "Aditya Sulistyowati", "Aditya Mardiana", "Aditya Novita", "Aditya Febrianti", "Aditya Melani", "Aditya Permatasari", "Aditya Salsabila", "Aditya Azzahra", "Aditya Kamila", "Aditya Zahra",
    "Aditya Maulida", "Aditya Khoirunnisa", "Aditya Andriani", "Aditya Huda", "Aditya Winata", "Aditya Rusady", "Aditya Mahendra", "Aditya Ayuningtyas", "Aditya Azalia", "Aditya Octavia",
    "Aditya Amelia", "Aditya Mutiara", "Aditya Marwah", "Aditya Natalia", "Aditya Yunita", "Aditya Wardhana", "Aditya Rachmawati", "Aditya Rahma", "Aditya Abidin", "Aditya Arifin",
    "Aditya Mubarak", "Aditya Daulay", "Aditya Amirin", "Aditya Zaini", "Aditya Azani", "Aditya Syarief", "Aditya Islamadina", "Aditya Kurnia", "Aditya Nugraha", "Aditya Haikal",
    "Aditya Alim", "Aditya Azizi", "Aditya Perdana", "Aditya Pertiwi", "Aditya Purwati", "Aditya Syah", "Aditya Alwi", "Aditya Umar", "Aditya Kamil", "Aditya Sembada",
    "Aditya Malik", "Aditya Fahira", "Aditya Anam", "Aditya Bayu", "Aditya Murti", "Aditya Herlina", "Aditya Prameswari", "Aditya Yunus", "Aditya Ibrahim", "Aditya Ulfah",
    "Aditya Christina", "Aditya Karmila", "Aditya Santika", "Aditya Iqbal", "Aditya Zatulini", "Aditya Bakri", "Aditya Gumilang", "Aditya Sinulingga", "Aditya Dewanto", "Aditya Saraswati",
    "Aditya Purba", "Aditya Chairunnisa", "Aditya Sabilillah", "Aditya Nabila", "Aditya Tsauri", "Aditya Mulyani", "Aditya Pangabean", "Aditya Andini", "Aditya Kayam", "Aditya Louisa",
    "Aditya Prasetyo", "Aditya Alvia", "Aditya Hamidah", "Aditya Ningrum", "Aditya Ruhiyan", "Aditya Wahid", "Aditya Anggi", "Aditya Hutabarat", "Aditya Gotik", "Aditya Hasan",
    "Aditya Putra", "Aditya Pricilla", "Aditya Dhani", "Aditya Aqilah", "Aditya Ditto", "Aditya Hermawan", "Aditya Nurjanah", "Aditya Fauzan", "Aditya Permana", "Aditya Mahmud",
    "Aditya Mariana", "Aditya Haryadi", "Aditya Suharto", "Aditya Wahyudi", "Aditya Subekti", "Aditya Suwarno", "Aditya Prayitno", "Aditya Sugiarto", "Aditya Suwandi", "Aditya Darwis",
    "Aditya Firdaus", "Aditya Zulkifli", "Aditya Bachtiar", "Aditya Kurniasih", "Aditya Wijayanti", "Aditya Kusumawati", "Aditya Setyawati", "Aditya Astuti", "Aditya Widiastuti", "Aditya Marlina",
    "Aditya Kartika", "Aditya Sulastri", "Aditya Supriyadi", "Aditya Suryono", "Aditya Taufik", "Aditya Harjono", "Aditya Suryadi", "Aditya Kartono", "Aditya Suherman", "Aditya Sutrisno",
    "Afif Pratama", "Afif Wijaya", "Afif Kusuma", "Afif Santoso", "Afif Hakim", "Afif Saputra", "Afif Rahmawati", "Afif Putri", "Afif Hidayat", "Afif Nugroho",
    "Afif Kurniawan", "Afif Ramadhan", "Afif Wulandari", "Afif Lestari", "Afif Setiawan", "Afif Maulana", "Afif Permata", "Afif Firmansyah", "Afif Utami", "Afif Sari",
    "Afif Purnomo", "Afif Gunawan", "Afif Fauzi", "Afif Rahman", "Afif Mulyadi", "Afif Susanto", "Afif Prakoso", "Afif Wardana", "Afif Ningsih", "Afif Maharani",
    "Afif Oktaviani", "Afif Anggraini", "Afif Safitri", "Afif Damayanti", "Afif Yuliana", "Afif Nurhayati", "Afif Handayani", "Afif Rahayu", "Afif Puspita", "Afif Hartono",
    "Afif Sudarsono", "Afif Wibowo", "Afif Irawan", "Afif Efendi", "Afif Bahri", "Afif Harahap", "Afif Siregar", "Afif Nasution", "Afif Lubis", "Afif Tanoto",
    "Afif Halim", "Afif Salim", "Afif Alamsyah", "Afif Syahrani", "Afif Aziz", "Afif Fadhilah", "Afif Mansur", "Afif Yusuf", "Afif Ismail", "Afif Latif",
    "Afif Basri", "Afif Kamal", "Afif Munandar", "Afif Syahputra", "Afif Ardiansyah", "Afif Triyono", "Afif Priyanto", "Afif Haryanto", "Afif Cahyono", "Afif Budiman",
    "Afif Sulistyowati", "Afif Mardiana", "Afif Novita", "Afif Febrianti", "Afif Melani", "Afif Permatasari", "Afif Salsabila", "Afif Azzahra", "Afif Kamila", "Afif Zahra",
    "Afif Maulida", "Afif Khoirunnisa", "Afif Andriani", "Afif Huda", "Afif Winata", "Afif Rusady", "Afif Mahendra", "Afif Ayuningtyas", "Afif Azalia", "Afif Octavia",
    "Afif Amelia", "Afif Mutiara", "Afif Marwah", "Afif Natalia", "Afif Yunita", "Afif Wardhana", "Afif Rachmawati", "Afif Rahma", "Afif Abidin", "Afif Arifin",
    "Afif Mubarak", "Afif Daulay", "Afif Amirin", "Afif Zaini", "Afif Azani", "Afif Syarief", "Afif Islamadina", "Afif Kurnia", "Afif Nugraha", "Afif Haikal",
    "Afif Alim", "Afif Azizi", "Afif Perdana", "Afif Pertiwi", "Afif Purwati", "Afif Syah", "Afif Alwi", "Afif Umar", "Afif Kamil", "Afif Sembada",
    "Afif Malik", "Afif Fahira", "Afif Anam", "Afif Bayu", "Afif Murti", "Afif Herlina", "Afif Prameswari", "Afif Yunus", "Afif Ibrahim", "Afif Ulfah",
    "Afif Christina", "Afif Karmila", "Afif Santika", "Afif Iqbal", "Afif Zatulini", "Afif Bakri", "Afif Gumilang", "Afif Sinulingga", "Afif Dewanto", "Afif Saraswati",
    "Afif Purba", "Afif Chairunnisa", "Afif Sabilillah", "Afif Nabila", "Afif Tsauri", "Afif Mulyani", "Afif Pangabean", "Afif Andini", "Afif Kayam", "Afif Louisa",
    "Afif Prasetyo", "Afif Alvia", "Afif Hamidah", "Afif Ningrum", "Afif Ruhiyan", "Afif Wahid", "Afif Anggi", "Afif Hutabarat", "Afif Gotik", "Afif Hasan",
    "Afif Putra", "Afif Pricilla", "Afif Dhani", "Afif Aqilah", "Afif Ditto", "Afif Hermawan", "Afif Nurjanah", "Afif Fauzan", "Afif Permana", "Afif Mahmud",
    "Afif Mariana", "Afif Haryadi", "Afif Suharto", "Afif Wahyudi", "Afif Subekti", "Afif Suwarno", "Afif Prayitno", "Afif Sugiarto", "Afif Suwandi", "Afif Darwis",
    "Afif Firdaus", "Afif Zulkifli", "Afif Bachtiar", "Afif Kurniasih", "Afif Wijayanti", "Afif Kusumawati", "Afif Setyawati", "Afif Astuti", "Afif Widiastuti", "Afif Marlina",
    "Afif Kartika", "Afif Sulastri", "Afif Supriyadi", "Afif Suryono", "Afif Taufik", "Afif Harjono", "Afif Suryadi", "Afif Kartono", "Afif Suherman", "Afif Sutrisno",
    "Agung Pratama", "Agung Wijaya", "Agung Kusuma", "Agung Santoso", "Agung Hakim", "Agung Saputra", "Agung Rahmawati", "Agung Putri", "Agung Hidayat", "Agung Nugroho",
    "Agung Kurniawan", "Agung Ramadhan", "Agung Wulandari", "Agung Lestari", "Agung Setiawan", "Agung Maulana", "Agung Permata", "Agung Firmansyah", "Agung Utami", "Agung Sari",
    "Agung Purnomo", "Agung Gunawan", "Agung Fauzi", "Agung Rahman", "Agung Mulyadi", "Agung Susanto", "Agung Prakoso", "Agung Wardana", "Agung Ningsih", "Agung Maharani",
    "Agung Oktaviani", "Agung Anggraini", "Agung Safitri", "Agung Damayanti", "Agung Yuliana", "Agung Nurhayati", "Agung Handayani", "Agung Rahayu", "Agung Puspita", "Agung Hartono",
    "Agung Sudarsono", "Agung Wibowo", "Agung Irawan", "Agung Efendi", "Agung Bahri", "Agung Harahap", "Agung Siregar", "Agung Nasution", "Agung Lubis", "Agung Tanoto",
    "Agung Halim", "Agung Salim", "Agung Alamsyah", "Agung Syahrani", "Agung Aziz", "Agung Fadhilah", "Agung Mansur", "Agung Yusuf", "Agung Ismail", "Agung Latif",
    "Agung Basri", "Agung Kamal", "Agung Munandar", "Agung Syahputra", "Agung Ardiansyah", "Agung Triyono", "Agung Priyanto", "Agung Haryanto", "Agung Cahyono", "Agung Budiman",
    "Agung Sulistyowati", "Agung Mardiana", "Agung Novita", "Agung Febrianti", "Agung Melani", "Agung Permatasari", "Agung Salsabila", "Agung Azzahra", "Agung Kamila", "Agung Zahra",
    "Agung Maulida", "Agung Khoirunnisa", "Agung Andriani", "Agung Huda", "Agung Winata", "Agung Rusady", "Agung Mahendra", "Agung Ayuningtyas", "Agung Azalia", "Agung Octavia",
    "Agung Amelia", "Agung Mutiara", "Agung Marwah", "Agung Natalia", "Agung Yunita", "Agung Wardhana", "Agung Rachmawati", "Agung Rahma", "Agung Abidin", "Agung Arifin",
    "Agung Mubarak", "Agung Daulay", "Agung Amirin", "Agung Zaini", "Agung Azani", "Agung Syarief", "Agung Islamadina", "Agung Kurnia", "Agung Nugraha", "Agung Haikal",
    "Agung Alim", "Agung Azizi", "Agung Perdana", "Agung Pertiwi", "Agung Purwati", "Agung Syah", "Agung Alwi", "Agung Umar", "Agung Kamil", "Agung Sembada",
    "Agung Malik", "Agung Fahira", "Agung Anam", "Agung Bayu", "Agung Murti", "Agung Herlina", "Agung Prameswari", "Agung Yunus", "Agung Ibrahim", "Agung Ulfah",
    "Agung Christina", "Agung Karmila", "Agung Santika", "Agung Iqbal", "Agung Zatulini", "Agung Bakri", "Agung Gumilang", "Agung Sinulingga", "Agung Dewanto", "Agung Saraswati",
    "Agung Purba", "Agung Chairunnisa", "Agung Sabilillah", "Agung Nabila", "Agung Tsauri", "Agung Mulyani", "Agung Pangabean", "Agung Andini", "Agung Kayam", "Agung Louisa",
    "Agung Prasetyo", "Agung Alvia", "Agung Hamidah", "Agung Ningrum", "Agung Ruhiyan", "Agung Wahid", "Agung Anggi", "Agung Hutabarat", "Agung Gotik", "Agung Hasan",
    "Agung Putra", "Agung Pricilla", "Agung Dhani", "Agung Aqilah", "Agung Ditto", "Agung Hermawan", "Agung Nurjanah", "Agung Fauzan", "Agung Permana", "Agung Mahmud",
    "Agung Mariana", "Agung Haryadi", "Agung Suharto", "Agung Wahyudi", "Agung Subekti", "Agung Suwarno", "Agung Prayitno", "Agung Sugiarto", "Agung Suwandi", "Agung Darwis",
    "Agung Firdaus", "Agung Zulkifli", "Agung Bachtiar", "Agung Kurniasih", "Agung Wijayanti", "Agung Kusumawati", "Agung Setyawati", "Agung Astuti", "Agung Widiastuti", "Agung Marlina",
    "Agung Kartika", "Agung Sulastri", "Agung Supriyadi", "Agung Suryono", "Agung Taufik", "Agung Harjono", "Agung Suryadi", "Agung Kartono", "Agung Suherman", "Agung Sutrisno",
    "Agus Pratama", "Agus Wijaya", "Agus Kusuma", "Agus Santoso", "Agus Hakim", "Agus Saputra", "Agus Rahmawati", "Agus Putri", "Agus Hidayat", "Agus Nugroho",
    "Agus Kurniawan", "Agus Ramadhan", "Agus Wulandari", "Agus Lestari", "Agus Setiawan", "Agus Maulana", "Agus Permata", "Agus Firmansyah", "Agus Utami", "Agus Sari",
    "Agus Purnomo", "Agus Gunawan", "Agus Fauzi", "Agus Rahman", "Agus Mulyadi", "Agus Susanto", "Agus Prakoso", "Agus Wardana", "Agus Ningsih", "Agus Maharani",
    "Agus Oktaviani", "Agus Anggraini", "Agus Safitri", "Agus Damayanti", "Agus Yuliana", "Agus Nurhayati", "Agus Handayani", "Agus Rahayu", "Agus Puspita", "Agus Hartono",
    "Agus Sudarsono", "Agus Wibowo", "Agus Irawan", "Agus Efendi", "Agus Bahri", "Agus Harahap", "Agus Siregar", "Agus Nasution", "Agus Lubis", "Agus Tanoto",
    "Agus Halim", "Agus Salim", "Agus Alamsyah", "Agus Syahrani", "Agus Aziz", "Agus Fadhilah", "Agus Mansur", "Agus Yusuf", "Agus Ismail", "Agus Latif",
    "Agus Basri", "Agus Kamal", "Agus Munandar", "Agus Syahputra", "Agus Ardiansyah", "Agus Triyono", "Agus Priyanto", "Agus Haryanto", "Agus Cahyono", "Agus Budiman",
    "Agus Sulistyowati", "Agus Mardiana", "Agus Novita", "Agus Febrianti", "Agus Melani", "Agus Permatasari", "Agus Salsabila", "Agus Azzahra", "Agus Kamila", "Agus Zahra",
    "Agus Maulida", "Agus Khoirunnisa", "Agus Andriani", "Agus Huda", "Agus Winata", "Agus Rusady", "Agus Mahendra", "Agus Ayuningtyas", "Agus Azalia", "Agus Octavia",
    "Agus Amelia", "Agus Mutiara", "Agus Marwah", "Agus Natalia", "Agus Yunita", "Agus Wardhana", "Agus Rachmawati", "Agus Rahma", "Agus Abidin", "Agus Arifin",
    "Agus Mubarak", "Agus Daulay", "Agus Amirin", "Agus Zaini", "Agus Azani", "Agus Syarief", "Agus Islamadina", "Agus Kurnia", "Agus Nugraha", "Agus Haikal",
    "Agus Alim", "Agus Azizi", "Agus Perdana", "Agus Pertiwi", "Agus Purwati", "Agus Syah", "Agus Alwi", "Agus Umar", "Agus Kamil", "Agus Sembada",
    "Agus Malik", "Agus Fahira", "Agus Anam", "Agus Bayu", "Agus Murti", "Agus Herlina", "Agus Prameswari", "Agus Yunus", "Agus Ibrahim", "Agus Ulfah",
    "Agus Christina", "Agus Karmila", "Agus Santika", "Agus Iqbal", "Agus Zatulini", "Agus Bakri", "Agus Gumilang", "Agus Sinulingga", "Agus Dewanto", "Agus Saraswati",
    "Agus Purba", "Agus Chairunnisa", "Agus Sabilillah", "Agus Nabila", "Agus Tsauri", "Agus Mulyani", "Agus Pangabean", "Agus Andini", "Agus Kayam", "Agus Louisa",
    "Agus Prasetyo", "Agus Alvia", "Agus Hamidah", "Agus Ningrum", "Agus Ruhiyan", "Agus Wahid", "Agus Anggi", "Agus Hutabarat", "Agus Gotik", "Agus Hasan",
    "Agus Putra", "Agus Pricilla", "Agus Dhani", "Agus Aqilah", "Agus Ditto", "Agus Hermawan", "Agus Nurjanah", "Agus Fauzan", "Agus Permana", "Agus Mahmud",
    "Agus Mariana", "Agus Haryadi", "Agus Suharto", "Agus Wahyudi", "Agus Subekti", "Agus Suwarno", "Agus Prayitno", "Agus Sugiarto", "Agus Suwandi", "Agus Darwis",
    "Agus Firdaus", "Agus Zulkifli", "Agus Bachtiar", "Agus Kurniasih", "Agus Wijayanti", "Agus Kusumawati", "Agus Setyawati", "Agus Astuti", "Agus Widiastuti", "Agus Marlina",
    "Agus Kartika", "Agus Sulastri", "Agus Supriyadi", "Agus Suryono", "Agus Taufik", "Agus Harjono", "Agus Suryadi", "Agus Kartono", "Agus Suherman", "Agus Sutrisno",
    "Ahmad Pratama", "Ahmad Wijaya", "Ahmad Kusuma", "Ahmad Santoso", "Ahmad Hakim", "Ahmad Saputra", "Ahmad Rahmawati", "Ahmad Putri", "Ahmad Hidayat", "Ahmad Nugroho",
    "Ahmad Kurniawan", "Ahmad Ramadhan", "Ahmad Wulandari", "Ahmad Lestari", "Ahmad Setiawan", "Ahmad Maulana", "Ahmad Permata", "Ahmad Firmansyah", "Ahmad Utami", "Ahmad Sari",
    "Ahmad Purnomo", "Ahmad Gunawan", "Ahmad Fauzi", "Ahmad Rahman", "Ahmad Mulyadi", "Ahmad Susanto", "Ahmad Prakoso", "Ahmad Wardana", "Ahmad Ningsih", "Ahmad Maharani",
    "Ahmad Oktaviani", "Ahmad Anggraini", "Ahmad Safitri", "Ahmad Damayanti", "Ahmad Yuliana", "Ahmad Nurhayati", "Ahmad Handayani", "Ahmad Rahayu", "Ahmad Puspita", "Ahmad Hartono",
    "Ahmad Sudarsono", "Ahmad Wibowo", "Ahmad Irawan", "Ahmad Efendi", "Ahmad Bahri", "Ahmad Harahap", "Ahmad Siregar", "Ahmad Nasution", "Ahmad Lubis", "Ahmad Tanoto",
    "Ahmad Halim", "Ahmad Salim", "Ahmad Alamsyah", "Ahmad Syahrani", "Ahmad Aziz", "Ahmad Fadhilah", "Ahmad Mansur", "Ahmad Yusuf", "Ahmad Ismail", "Ahmad Latif",
    "Ahmad Basri", "Ahmad Kamal", "Ahmad Munandar", "Ahmad Syahputra", "Ahmad Ardiansyah", "Ahmad Triyono", "Ahmad Priyanto", "Ahmad Haryanto", "Ahmad Cahyono", "Ahmad Budiman",
    "Ahmad Sulistyowati", "Ahmad Mardiana", "Ahmad Novita", "Ahmad Febrianti", "Ahmad Melani", "Ahmad Permatasari", "Ahmad Salsabila", "Ahmad Azzahra", "Ahmad Kamila", "Ahmad Zahra",
    "Ahmad Maulida", "Ahmad Khoirunnisa", "Ahmad Andriani", "Ahmad Huda", "Ahmad Winata", "Ahmad Rusady", "Ahmad Mahendra", "Ahmad Ayuningtyas", "Ahmad Azalia", "Ahmad Octavia",
    "Ahmad Amelia", "Ahmad Mutiara", "Ahmad Marwah", "Ahmad Natalia", "Ahmad Yunita", "Ahmad Wardhana", "Ahmad Rachmawati", "Ahmad Rahma", "Ahmad Abidin", "Ahmad Arifin",
    "Ahmad Mubarak", "Ahmad Daulay", "Ahmad Amirin", "Ahmad Zaini", "Ahmad Azani", "Ahmad Syarief", "Ahmad Islamadina", "Ahmad Kurnia", "Ahmad Nugraha", "Ahmad Haikal",
    "Ahmad Alim", "Ahmad Azizi", "Ahmad Perdana", "Ahmad Pertiwi", "Ahmad Purwati", "Ahmad Syah", "Ahmad Alwi", "Ahmad Umar", "Ahmad Kamil", "Ahmad Sembada",
    "Ahmad Malik", "Ahmad Fahira", "Ahmad Anam", "Ahmad Bayu", "Ahmad Murti", "Ahmad Herlina", "Ahmad Prameswari", "Ahmad Yunus", "Ahmad Ibrahim", "Ahmad Ulfah",
    "Ahmad Christina", "Ahmad Karmila", "Ahmad Santika", "Ahmad Iqbal", "Ahmad Zatulini", "Ahmad Bakri", "Ahmad Gumilang", "Ahmad Sinulingga", "Ahmad Dewanto", "Ahmad Saraswati",
    "Ahmad Purba", "Ahmad Chairunnisa", "Ahmad Sabilillah", "Ahmad Nabila", "Ahmad Tsauri", "Ahmad Mulyani", "Ahmad Pangabean", "Ahmad Andini", "Ahmad Kayam", "Ahmad Louisa",
    "Ahmad Prasetyo", "Ahmad Alvia", "Ahmad Hamidah", "Ahmad Ningrum", "Ahmad Ruhiyan", "Ahmad Wahid", "Ahmad Anggi", "Ahmad Hutabarat", "Ahmad Gotik", "Ahmad Hasan",
    "Ahmad Putra", "Ahmad Pricilla", "Ahmad Dhani", "Ahmad Aqilah", "Ahmad Ditto", "Ahmad Hermawan", "Ahmad Nurjanah", "Ahmad Fauzan", "Ahmad Permana", "Ahmad Mahmud",
    "Ahmad Mariana", "Ahmad Haryadi", "Ahmad Suharto", "Ahmad Wahyudi", "Ahmad Subekti", "Ahmad Suwarno", "Ahmad Prayitno", "Ahmad Sugiarto", "Ahmad Suwandi", "Ahmad Darwis",
    "Ahmad Firdaus", "Ahmad Zulkifli", "Ahmad Bachtiar", "Ahmad Kurniasih", "Ahmad Wijayanti", "Ahmad Kusumawati", "Ahmad Setyawati", "Ahmad Astuti", "Ahmad Widiastuti", "Ahmad Marlina",
    "Ahmad Kartika", "Ahmad Sulastri", "Ahmad Supriyadi", "Ahmad Suryono", "Ahmad Taufik", "Ahmad Harjono", "Ahmad Suryadi", "Ahmad Kartono", "Ahmad Suherman", "Ahmad Sutrisno",
    "Aji Pratama", "Aji Wijaya", "Aji Kusuma", "Aji Santoso", "Aji Hakim", "Aji Saputra", "Aji Rahmawati", "Aji Putri", "Aji Hidayat", "Aji Nugroho",
    "Aji Kurniawan", "Aji Ramadhan", "Aji Wulandari", "Aji Lestari", "Aji Setiawan", "Aji Maulana", "Aji Permata", "Aji Firmansyah", "Aji Utami", "Aji Sari",
    "Aji Purnomo", "Aji Gunawan", "Aji Fauzi", "Aji Rahman", "Aji Mulyadi", "Aji Susanto", "Aji Prakoso", "Aji Wardana", "Aji Ningsih", "Aji Maharani",
    "Aji Oktaviani", "Aji Anggraini", "Aji Safitri", "Aji Damayanti", "Aji Yuliana", "Aji Nurhayati", "Aji Handayani", "Aji Rahayu", "Aji Puspita", "Aji Hartono",
    "Aji Sudarsono", "Aji Wibowo", "Aji Irawan", "Aji Efendi", "Aji Bahri", "Aji Harahap", "Aji Siregar", "Aji Nasution", "Aji Lubis", "Aji Tanoto",
    "Aji Halim", "Aji Salim", "Aji Alamsyah", "Aji Syahrani", "Aji Aziz", "Aji Fadhilah", "Aji Mansur", "Aji Yusuf", "Aji Ismail", "Aji Latif",
    "Aji Basri", "Aji Kamal", "Aji Munandar", "Aji Syahputra", "Aji Ardiansyah", "Aji Triyono", "Aji Priyanto", "Aji Haryanto", "Aji Cahyono", "Aji Budiman",
    "Aji Sulistyowati", "Aji Mardiana", "Aji Novita", "Aji Febrianti", "Aji Melani", "Aji Permatasari", "Aji Salsabila", "Aji Azzahra", "Aji Kamila", "Aji Zahra",
    "Aji Maulida", "Aji Khoirunnisa", "Aji Andriani", "Aji Huda", "Aji Winata", "Aji Rusady", "Aji Mahendra", "Aji Ayuningtyas", "Aji Azalia", "Aji Octavia",
    "Aji Amelia", "Aji Mutiara", "Aji Marwah", "Aji Natalia", "Aji Yunita", "Aji Wardhana", "Aji Rachmawati", "Aji Rahma", "Aji Abidin", "Aji Arifin",
    "Aji Mubarak", "Aji Daulay", "Aji Amirin", "Aji Zaini", "Aji Azani", "Aji Syarief", "Aji Islamadina", "Aji Kurnia", "Aji Nugraha", "Aji Haikal",
    "Aji Alim", "Aji Azizi", "Aji Perdana", "Aji Pertiwi", "Aji Purwati", "Aji Syah", "Aji Alwi", "Aji Umar", "Aji Kamil", "Aji Sembada",
    "Aji Malik", "Aji Fahira", "Aji Anam", "Aji Bayu", "Aji Murti", "Aji Herlina", "Aji Prameswari", "Aji Yunus", "Aji Ibrahim", "Aji Ulfah",
    "Aji Christina", "Aji Karmila", "Aji Santika", "Aji Iqbal", "Aji Zatulini", "Aji Bakri", "Aji Gumilang", "Aji Sinulingga", "Aji Dewanto", "Aji Saraswati",
    "Aji Purba", "Aji Chairunnisa", "Aji Sabilillah", "Aji Nabila", "Aji Tsauri", "Aji Mulyani", "Aji Pangabean", "Aji Andini", "Aji Kayam", "Aji Louisa",
    "Aji Prasetyo", "Aji Alvia", "Aji Hamidah", "Aji Ningrum", "Aji Ruhiyan", "Aji Wahid", "Aji Anggi", "Aji Hutabarat", "Aji Gotik", "Aji Hasan",
    "Aji Putra", "Aji Pricilla", "Aji Dhani", "Aji Aqilah", "Aji Ditto", "Aji Hermawan", "Aji Nurjanah", "Aji Fauzan", "Aji Permana", "Aji Mahmud",
    "Aji Mariana", "Aji Haryadi", "Aji Suharto", "Aji Wahyudi", "Aji Subekti", "Aji Suwarno", "Aji Prayitno", "Aji Sugiarto", "Aji Suwandi", "Aji Darwis",
    "Aji Firdaus", "Aji Zulkifli", "Aji Bachtiar", "Aji Kurniasih", "Aji Wijayanti", "Aji Kusumawati", "Aji Setyawati", "Aji Astuti", "Aji Widiastuti", "Aji Marlina",
    "Aji Kartika", "Aji Sulastri", "Aji Supriyadi", "Aji Suryono", "Aji Taufik", "Aji Harjono", "Aji Suryadi", "Aji Kartono", "Aji Suherman", "Aji Sutrisno",
    "Akbar Pratama", "Akbar Wijaya", "Akbar Kusuma", "Akbar Santoso", "Akbar Hakim", "Akbar Saputra", "Akbar Rahmawati", "Akbar Putri", "Akbar Hidayat", "Akbar Nugroho",
    "Akbar Kurniawan", "Akbar Ramadhan", "Akbar Wulandari", "Akbar Lestari", "Akbar Setiawan", "Akbar Maulana", "Akbar Permata", "Akbar Firmansyah", "Akbar Utami", "Akbar Sari",
    "Akbar Purnomo", "Akbar Gunawan", "Akbar Fauzi", "Akbar Rahman", "Akbar Mulyadi", "Akbar Susanto", "Akbar Prakoso", "Akbar Wardana", "Akbar Ningsih", "Akbar Maharani",
    "Akbar Oktaviani", "Akbar Anggraini", "Akbar Safitri", "Akbar Damayanti", "Akbar Yuliana", "Akbar Nurhayati", "Akbar Handayani", "Akbar Rahayu", "Akbar Puspita", "Akbar Hartono",
    "Akbar Sudarsono", "Akbar Wibowo", "Akbar Irawan", "Akbar Efendi", "Akbar Bahri", "Akbar Harahap", "Akbar Siregar", "Akbar Nasution", "Akbar Lubis", "Akbar Tanoto",
    "Akbar Halim", "Akbar Salim", "Akbar Alamsyah", "Akbar Syahrani", "Akbar Aziz", "Akbar Fadhilah", "Akbar Mansur", "Akbar Yusuf", "Akbar Ismail", "Akbar Latif",
    "Akbar Basri", "Akbar Kamal", "Akbar Munandar", "Akbar Syahputra", "Akbar Ardiansyah", "Akbar Triyono", "Akbar Priyanto", "Akbar Haryanto", "Akbar Cahyono", "Akbar Budiman",
    "Akbar Sulistyowati", "Akbar Mardiana", "Akbar Novita", "Akbar Febrianti", "Akbar Melani", "Akbar Permatasari", "Akbar Salsabila", "Akbar Azzahra", "Akbar Kamila", "Akbar Zahra",
    "Akbar Maulida", "Akbar Khoirunnisa", "Akbar Andriani", "Akbar Huda", "Akbar Winata", "Akbar Rusady", "Akbar Mahendra", "Akbar Ayuningtyas", "Akbar Azalia", "Akbar Octavia",
    "Akbar Amelia", "Akbar Mutiara", "Akbar Marwah", "Akbar Natalia", "Akbar Yunita", "Akbar Wardhana", "Akbar Rachmawati", "Akbar Rahma", "Akbar Abidin", "Akbar Arifin",
    "Akbar Mubarak", "Akbar Daulay", "Akbar Amirin", "Akbar Zaini", "Akbar Azani", "Akbar Syarief", "Akbar Islamadina", "Akbar Kurnia", "Akbar Nugraha", "Akbar Haikal",
    "Akbar Alim", "Akbar Azizi", "Akbar Perdana", "Akbar Pertiwi", "Akbar Purwati", "Akbar Syah", "Akbar Alwi", "Akbar Umar", "Akbar Kamil", "Akbar Sembada",
    "Akbar Malik", "Akbar Fahira", "Akbar Anam", "Akbar Bayu", "Akbar Murti", "Akbar Herlina", "Akbar Prameswari", "Akbar Yunus", "Akbar Ibrahim", "Akbar Ulfah",
    "Akbar Christina", "Akbar Karmila", "Akbar Santika", "Akbar Iqbal", "Akbar Zatulini", "Akbar Bakri", "Akbar Gumilang", "Akbar Sinulingga", "Akbar Dewanto", "Akbar Saraswati",
    "Akbar Purba", "Akbar Chairunnisa", "Akbar Sabilillah", "Akbar Nabila", "Akbar Tsauri", "Akbar Mulyani", "Akbar Pangabean", "Akbar Andini", "Akbar Kayam", "Akbar Louisa",
    "Akbar Prasetyo", "Akbar Alvia", "Akbar Hamidah", "Akbar Ningrum", "Akbar Ruhiyan", "Akbar Wahid", "Akbar Anggi", "Akbar Hutabarat", "Akbar Gotik", "Akbar Hasan",
    "Akbar Putra", "Akbar Pricilla", "Akbar Dhani", "Akbar Aqilah", "Akbar Ditto", "Akbar Hermawan", "Akbar Nurjanah", "Akbar Fauzan", "Akbar Permana", "Akbar Mahmud",
    "Akbar Mariana", "Akbar Haryadi", "Akbar Suharto", "Akbar Wahyudi", "Akbar Subekti", "Akbar Suwarno", "Akbar Prayitno", "Akbar Sugiarto", "Akbar Suwandi", "Akbar Darwis",
    "Akbar Firdaus", "Akbar Zulkifli", "Akbar Bachtiar", "Akbar Kurniasih", "Akbar Wijayanti", "Akbar Kusumawati", "Akbar Setyawati", "Akbar Astuti", "Akbar Widiastuti", "Akbar Marlina",
    "Akbar Kartika", "Akbar Sulastri", "Akbar Supriyadi", "Akbar Suryono", "Akbar Taufik", "Akbar Harjono", "Akbar Suryadi", "Akbar Kartono", "Akbar Suherman", "Akbar Sutrisno",
    "Akmal Pratama", "Akmal Wijaya", "Akmal Kusuma", "Akmal Santoso", "Akmal Hakim", "Akmal Saputra", "Akmal Rahmawati", "Akmal Putri", "Akmal Hidayat", "Akmal Nugroho",
    "Akmal Kurniawan", "Akmal Ramadhan", "Akmal Wulandari", "Akmal Lestari", "Akmal Setiawan", "Akmal Maulana", "Akmal Permata", "Akmal Firmansyah", "Akmal Utami", "Akmal Sari",
    "Akmal Purnomo", "Akmal Gunawan", "Akmal Fauzi", "Akmal Rahman", "Akmal Mulyadi", "Akmal Susanto", "Akmal Prakoso", "Akmal Wardana", "Akmal Ningsih", "Akmal Maharani",
    "Akmal Oktaviani", "Akmal Anggraini", "Akmal Safitri", "Akmal Damayanti", "Akmal Yuliana", "Akmal Nurhayati", "Akmal Handayani", "Akmal Rahayu", "Akmal Puspita", "Akmal Hartono",
    "Akmal Sudarsono", "Akmal Wibowo", "Akmal Irawan", "Akmal Efendi", "Akmal Bahri", "Akmal Harahap", "Akmal Siregar", "Akmal Nasution", "Akmal Lubis", "Akmal Tanoto",
    "Akmal Halim", "Akmal Salim", "Akmal Alamsyah", "Akmal Syahrani", "Akmal Aziz", "Akmal Fadhilah", "Akmal Mansur", "Akmal Yusuf", "Akmal Ismail", "Akmal Latif",
    "Akmal Basri", "Akmal Kamal", "Akmal Munandar", "Akmal Syahputra", "Akmal Ardiansyah", "Akmal Triyono", "Akmal Priyanto", "Akmal Haryanto", "Akmal Cahyono", "Akmal Budiman",
    "Akmal Sulistyowati", "Akmal Mardiana", "Akmal Novita", "Akmal Febrianti", "Akmal Melani", "Akmal Permatasari", "Akmal Salsabila", "Akmal Azzahra", "Akmal Kamila", "Akmal Zahra",
    "Akmal Maulida", "Akmal Khoirunnisa", "Akmal Andriani", "Akmal Huda", "Akmal Winata", "Akmal Rusady", "Akmal Mahendra", "Akmal Ayuningtyas", "Akmal Azalia", "Akmal Octavia",
    "Akmal Amelia", "Akmal Mutiara", "Akmal Marwah", "Akmal Natalia", "Akmal Yunita", "Akmal Wardhana", "Akmal Rachmawati", "Akmal Rahma", "Akmal Abidin", "Akmal Arifin",
    "Akmal Mubarak", "Akmal Daulay", "Akmal Amirin", "Akmal Zaini", "Akmal Azani", "Akmal Syarief", "Akmal Islamadina", "Akmal Kurnia", "Akmal Nugraha", "Akmal Haikal",
    "Akmal Alim", "Akmal Azizi", "Akmal Perdana", "Akmal Pertiwi", "Akmal Purwati", "Akmal Syah", "Akmal Alwi", "Akmal Umar", "Akmal Kamil", "Akmal Sembada",
    "Akmal Malik", "Akmal Fahira", "Akmal Anam", "Akmal Bayu", "Akmal Murti", "Akmal Herlina", "Akmal Prameswari", "Akmal Yunus", "Akmal Ibrahim", "Akmal Ulfah",
    "Akmal Christina", "Akmal Karmila", "Akmal Santika", "Akmal Iqbal", "Akmal Zatulini", "Akmal Bakri", "Akmal Gumilang", "Akmal Sinulingga", "Akmal Dewanto", "Akmal Saraswati",
    "Akmal Purba", "Akmal Chairunnisa", "Akmal Sabilillah", "Akmal Nabila", "Akmal Tsauri", "Akmal Mulyani", "Akmal Pangabean", "Akmal Andini", "Akmal Kayam", "Akmal Louisa",
    "Akmal Prasetyo", "Akmal Alvia", "Akmal Hamidah", "Akmal Ningrum", "Akmal Ruhiyan", "Akmal Wahid", "Akmal Anggi", "Akmal Hutabarat", "Akmal Gotik", "Akmal Hasan",
    "Akmal Putra", "Akmal Pricilla", "Akmal Dhani", "Akmal Aqilah", "Akmal Ditto", "Akmal Hermawan", "Akmal Nurjanah", "Akmal Fauzan", "Akmal Permana", "Akmal Mahmud",
    "Akmal Mariana", "Akmal Haryadi", "Akmal Suharto", "Akmal Wahyudi", "Akmal Subekti", "Akmal Suwarno", "Akmal Prayitno", "Akmal Sugiarto", "Akmal Suwandi", "Akmal Darwis",
    "Akmal Firdaus", "Akmal Zulkifli", "Akmal Bachtiar", "Akmal Kurniasih", "Akmal Wijayanti", "Akmal Kusumawati", "Akmal Setyawati", "Akmal Astuti", "Akmal Widiastuti", "Akmal Marlina",
    "Akmal Kartika", "Akmal Sulastri", "Akmal Supriyadi", "Akmal Suryono", "Akmal Taufik", "Akmal Harjono", "Akmal Suryadi", "Akmal Kartono", "Akmal Suherman", "Akmal Sutrisno",
    "Aldi Pratama", "Aldi Wijaya", "Aldi Kusuma", "Aldi Santoso", "Aldi Hakim", "Aldi Saputra", "Aldi Rahmawati", "Aldi Putri", "Aldi Hidayat", "Aldi Nugroho",
    "Aldi Kurniawan", "Aldi Ramadhan", "Aldi Wulandari", "Aldi Lestari", "Aldi Setiawan", "Aldi Maulana", "Aldi Permata", "Aldi Firmansyah", "Aldi Utami", "Aldi Sari",
    "Aldi Purnomo", "Aldi Gunawan", "Aldi Fauzi", "Aldi Rahman", "Aldi Mulyadi", "Aldi Susanto", "Aldi Prakoso", "Aldi Wardana", "Aldi Ningsih", "Aldi Maharani",
    "Aldi Oktaviani", "Aldi Anggraini", "Aldi Safitri", "Aldi Damayanti", "Aldi Yuliana", "Aldi Nurhayati", "Aldi Handayani", "Aldi Rahayu", "Aldi Puspita", "Aldi Hartono",
    "Aldi Sudarsono", "Aldi Wibowo", "Aldi Irawan", "Aldi Efendi", "Aldi Bahri", "Aldi Harahap", "Aldi Siregar", "Aldi Nasution", "Aldi Lubis", "Aldi Tanoto",
    "Aldi Halim", "Aldi Salim", "Aldi Alamsyah", "Aldi Syahrani", "Aldi Aziz", "Aldi Fadhilah", "Aldi Mansur", "Aldi Yusuf", "Aldi Ismail", "Aldi Latif",
    "Aldi Basri", "Aldi Kamal", "Aldi Munandar", "Aldi Syahputra", "Aldi Ardiansyah", "Aldi Triyono", "Aldi Priyanto", "Aldi Haryanto", "Aldi Cahyono", "Aldi Budiman",
    "Aldi Sulistyowati", "Aldi Mardiana", "Aldi Novita", "Aldi Febrianti", "Aldi Melani", "Aldi Permatasari", "Aldi Salsabila", "Aldi Azzahra", "Aldi Kamila", "Aldi Zahra",
    "Aldi Maulida", "Aldi Khoirunnisa", "Aldi Andriani", "Aldi Huda", "Aldi Winata", "Aldi Rusady", "Aldi Mahendra", "Aldi Ayuningtyas", "Aldi Azalia", "Aldi Octavia",
    "Aldi Amelia", "Aldi Mutiara", "Aldi Marwah", "Aldi Natalia", "Aldi Yunita", "Aldi Wardhana", "Aldi Rachmawati", "Aldi Rahma", "Aldi Abidin", "Aldi Arifin",
    "Aldi Mubarak", "Aldi Daulay", "Aldi Amirin", "Aldi Zaini", "Aldi Azani", "Aldi Syarief", "Aldi Islamadina", "Aldi Kurnia", "Aldi Nugraha", "Aldi Haikal",
    "Aldi Alim", "Aldi Azizi", "Aldi Perdana", "Aldi Pertiwi", "Aldi Purwati", "Aldi Syah", "Aldi Alwi", "Aldi Umar", "Aldi Kamil", "Aldi Sembada",
    "Aldi Malik", "Aldi Fahira", "Aldi Anam", "Aldi Bayu", "Aldi Murti", "Aldi Herlina", "Aldi Prameswari", "Aldi Yunus", "Aldi Ibrahim", "Aldi Ulfah",
    "Aldi Christina", "Aldi Karmila", "Aldi Santika", "Aldi Iqbal", "Aldi Zatulini", "Aldi Bakri", "Aldi Gumilang", "Aldi Sinulingga", "Aldi Dewanto", "Aldi Saraswati",
    "Aldi Purba", "Aldi Chairunnisa", "Aldi Sabilillah", "Aldi Nabila", "Aldi Tsauri", "Aldi Mulyani", "Aldi Pangabean", "Aldi Andini", "Aldi Kayam", "Aldi Louisa",
    "Aldi Prasetyo", "Aldi Alvia", "Aldi Hamidah", "Aldi Ningrum", "Aldi Ruhiyan", "Aldi Wahid", "Aldi Anggi", "Aldi Hutabarat", "Aldi Gotik", "Aldi Hasan",
    "Aldi Putra", "Aldi Pricilla", "Aldi Dhani", "Aldi Aqilah", "Aldi Ditto", "Aldi Hermawan", "Aldi Nurjanah", "Aldi Fauzan", "Aldi Permana", "Aldi Mahmud",
    "Aldi Mariana", "Aldi Haryadi", "Aldi Suharto", "Aldi Wahyudi", "Aldi Subekti", "Aldi Suwarno", "Aldi Prayitno", "Aldi Sugiarto", "Aldi Suwandi", "Aldi Darwis",
    "Aldi Firdaus", "Aldi Zulkifli", "Aldi Bachtiar", "Aldi Kurniasih", "Aldi Wijayanti", "Aldi Kusumawati", "Aldi Setyawati", "Aldi Astuti", "Aldi Widiastuti", "Aldi Marlina",
    "Aldi Kartika", "Aldi Sulastri", "Aldi Supriyadi", "Aldi Suryono", "Aldi Taufik", "Aldi Harjono", "Aldi Suryadi", "Aldi Kartono", "Aldi Suherman", "Aldi Sutrisno",
    "Aldo Pratama", "Aldo Wijaya", "Aldo Kusuma", "Aldo Santoso", "Aldo Hakim", "Aldo Saputra", "Aldo Rahmawati", "Aldo Putri", "Aldo Hidayat", "Aldo Nugroho",
    "Aldo Kurniawan", "Aldo Wulandari", "Aldo Lestari", "Aldo Setiawan", "Aldo Maulana", "Aldo Permata", "Aldo Firmansyah", "Aldo Utami", "Aldo Sari", "Aldo Purnomo",
    "Aldo Gunawan", "Aldo Fauzi", "Aldo Rahman", "Aldo Mulyadi", "Aldo Susanto", "Aldo Prakoso", "Aldo Wardana", "Aldo Ningsih", "Aldo Maharani", "Aldo Oktaviani",
    "Aldo Anggraini", "Aldo Safitri", "Aldo Damayanti", "Aldo Yuliana", "Aldo Nurhayati", "Aldo Handayani", "Aldo Rahayu", "Aldo Puspita", "Aldo Hartono", "Aldo Sudarsono",
    "Aldo Wibowo", "Aldo Irawan", "Aldo Efendi", "Aldo Bahri", "Aldo Harahap", "Aldo Siregar", "Aldo Nasution", "Aldo Lubis", "Aldo Tanoto", "Aldo Halim",
    "Aldo Salim", "Aldo Alamsyah", "Aldo Syahrani", "Aldo Aziz", "Aldo Fadhilah", "Aldo Mansur", "Aldo Yusuf", "Aldo Ismail", "Aldo Latif", "Aldo Basri",
    "Aldo Kamal", "Aldo Munandar", "Aldo Syahputra", "Aldo Ardiansyah", "Aldo Triyono", "Aldo Priyanto", "Aldo Haryanto", "Aldo Cahyono", "Aldo Budiman", "Aldo Sulistyowati",
    "Aldo Mardiana", "Aldo Novita", "Aldo Febrianti", "Aldo Melani", "Aldo Permatasari", "Aldo Salsabila", "Aldo Azzahra", "Aldo Kamila", "Aldo Zahra", "Aldo Maulida",
    "Aldo Khoirunnisa", "Aldo Andriani", "Aldo Huda", "Aldo Winata", "Aldo Rusady", "Aldo Mahendra", "Aldo Ayuningtyas", "Aldo Azalia", "Aldo Octavia", "Aldo Amelia",
    "Aldo Mutiara", "Aldo Marwah", "Aldo Natalia", "Aldo Yunita", "Aldo Wardhana", "Aldo Rachmawati", "Aldo Rahma", "Aldo Abidin", "Aldo Arifin", "Aldo Mubarak",
    "Aldo Daulay", "Aldo Amirin", "Aldo Zaini", "Aldo Azani", "Aldo Syarief", "Aldo Islamadina", "Aldo Kurnia", "Aldo Nugraha", "Aldo Haikal", "Aldo Alim",
    "Aldo Azizi", "Aldo Perdana", "Aldo Pertiwi", "Aldo Purwati", "Aldo Syah", "Aldo Alwi", "Aldo Umar", "Aldo Kamil", "Aldo Sembada", "Aldo Malik",
    "Aldo Fahira", "Aldo Anam", "Aldo Bayu", "Aldo Murti", "Aldo Herlina", "Aldo Prameswari", "Aldo Yunus", "Aldo Ibrahim", "Aldo Ulfah", "Aldo Christina",
    "Aldo Karmila", "Aldo Santika", "Aldo Iqbal", "Aldo Zatulini", "Aldo Bakri", "Aldo Gumilang", "Aldo Sinulingga", "Aldo Dewanto", "Aldo Saraswati", "Aldo Purba",
    "Aldo Chairunnisa", "Aldo Sabilillah", "Aldo Nabila", "Aldo Tsauri", "Aldo Mulyani", "Aldo Pangabean", "Aldo Andini", "Aldo Kayam", "Aldo Louisa", "Aldo Prasetyo",
    "Aldo Alvia", "Aldo Hamidah", "Aldo Ningrum", "Aldo Ruhiyan", "Aldo Wahid", "Aldo Anggi", "Aldo Hutabarat", "Aldo Gotik", "Aldo Hasan", "Aldo Putra",
    "Aldo Pricilla", "Aldo Dhani", "Aldo Aqilah", "Aldo Ditto", "Aldo Hermawan", "Aldo Nurjanah", "Aldo Fauzan", "Aldo Permana", "Aldo Mahmud", "Aldo Mariana",
    "Aldo Haryadi", "Aldo Suharto", "Aldo Wahyudi", "Aldo Subekti", "Aldo Suwarno", "Aldo Prayitno", "Aldo Sugiarto", "Aldo Suwandi", "Aldo Darwis", "Aldo Firdaus",
    "Aldo Zulkifli", "Aldo Bachtiar", "Aldo Kurniasih", "Aldo Wijayanti", "Aldo Kusumawati", "Aldo Setyawati", "Aldo Astuti", "Aldo Widiastuti", "Aldo Marlina", "Aldo Kartika",
    "Aldo Sulastri", "Aldo Supriyadi", "Aldo Suryono", "Aldo Taufik", "Aldo Harjono", "Aldo Suryadi", "Aldo Kartono", "Aldo Suherman", "Aldo Sutrisno", "Alfian Pratama",
    "Alfian Wijaya", "Alfian Kusuma", "Alfian Santoso", "Alfian Hakim", "Alfian Saputra", "Alfian Rahmawati", "Alfian Putri", "Alfian Hidayat", "Alfian Nugroho", "Alfian Kurniawan",
    "Alfian Ramadhan", "Alfian Wulandari", "Alfian Lestari", "Alfian Setiawan", "Alfian Maulana", "Alfian Permata", "Alfian Firmansyah", "Alfian Utami", "Alfian Sari", "Alfian Purnomo",
    "Alfian Gunawan", "Alfian Fauzi", "Alfian Rahman", "Alfian Mulyadi", "Alfian Susanto", "Alfian Prakoso", "Alfian Wardana", "Alfian Ningsih", "Alfian Maharani", "Alfian Oktaviani",
    "Alfian Anggraini", "Alfian Safitri", "Alfian Damayanti", "Alfian Yuliana", "Alfian Nurhayati", "Alfian Handayani", "Alfian Rahayu", "Alfian Puspita", "Alfian Hartono", "Alfian Sudarsono",
    "Alfian Wibowo", "Alfian Irawan", "Alfian Efendi", "Alfian Bahri", "Alfian Harahap", "Alfian Siregar", "Alfian Nasution", "Alfian Lubis", "Alfian Tanoto", "Alfian Halim"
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
    let pendingSandra = null;
    let pendingNiken = null;
    let reactionPlaced = false;

    for (const item of cleaned) {
      if (item.isSandra) {
        pendingSandra = item;
        if (pendingNiken && !reactionPlaced) {
          result.push(pendingSandra);
          result.push(pendingNiken);
          result.push(jaehanReactionToSandraNiken);
          pendingSandra = null;
          pendingNiken = null;
          reactionPlaced = true;
        }
        continue;
      }

      if (item.isNiken) {
        pendingNiken = item;
        if (pendingSandra && !reactionPlaced) {
          result.push(pendingSandra);
          result.push(pendingNiken);
          result.push(jaehanReactionToSandraNiken);
          pendingSandra = null;
          pendingNiken = null;
          reactionPlaced = true;
        }
        continue;
      }

      result.push(item);
    }

    if (pendingSandra) result.push(pendingSandra);
    if (pendingNiken) result.push(pendingNiken);
    if (pendingSandra && pendingNiken && !reactionPlaced) {
      result.push(jaehanReactionToSandraNiken);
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
