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
    "Aditia Pratama", "Afiq Rahman", "Agung Santoso", "Aini Zahra", "Ajeng Kusuma", "Akbar Wijaya", "Aldi Saputra", "Alia Maharani", "Alif Hidayat", "Amalia Putri",
    "Anas Maulana", "Andi Nugroho", "Anggi Permata", "Anis Rahmawati", "Arfan Hakim", "Arini Lestari", "Arman Siregar", "Asri Wulandari", "Astri Anggraini", "Atta Ramadhan",
    "Aulia Safitri", "Azhar Malik", "Aziz Kurniawan", "Bahrul Ulum", "Bambang Sudarsono", "Bara Pratama", "Basri Abdullah", "Bayu Setiawan", "Bela Kartika", "Benny Gunawan",
    "Bintang Pratama", "Budi Hartono", "Cahya Ningsih", "Cakra Wardana", "Candra Kirana", "Carissa Amelia", "Chandra Wijaya", "Citra Dewi", "Daffa Alvaro", "Dahlia Oktaviani",
    "Danang Prabowo", "Dani Firmansyah", "Danu Ardiansyah", "Darryl Pratama", "Davin Kurnia", "Dea Ananda", "Dedi Mulyadi", "Defi Rahma", "Denny Cahyono", "Desi Ratnasari",
    "Desti Wahyuni", "Deva Mahendra", "Devi Novita", "Dewi Sartika", "Dhea Kirana", "Dhika Pratama", "Diah Puspita", "Dian Cahyani", "Didik Susanto", "Dimas Prakoso",
    "Dini Melani", "Dion Saputra", "Dita Permatasari", "Doni Kurniawan", "Dwi Utami", "Dyah Ayuningtyas", "Edo Ramadhan", "Eka Febrianti", "Eko Prasetyo", "Elisa Putri",
    "Ella Nurhayati", "Elsa Oktavia", "Elvira Damayanti", "Emil Salim", "Endah Sulistyowati", "Eni Mardiana", "Erick Wijaya", "Erika Safira", "Erlangga Putra", "Ersa Maulida",
    "Erwin Haryanto", "Esti Rahayu", "Eva Mariana", "Evan Pratama", "Fadhil Muhammad", "Fadliansyah Putra", "Fahmi Idris", "Faisal Akbar", "Fajar Sidik", "Fakhri Alamsyah",
    "Fanny Oktaviani", "Farah Salsabila", "Farhan Rizki", "Farid Wajdi", "Faris Maulana", "Fariz Hakim", "Fathur Rohman", "Fauzan Azima", "Fauzi Rahman", "Febri Kurniawan",
    "Fendi Pratama", "Fera Yuliana", "Ferdiansyah Putra", "Ferdy Setiawan", "Feri Irawan", "Fian Nugraha", "Fikri Haikal", "Fina Amelia", "Firda Kusuma", "Firdaus Akbar",
    "Fitra Ramadhan", "Fitri Handayani", "Fransiskus Xaverius", "Fredi Kurniawan", "Fuad Hasan", "Gading Mahesa", "Galang Samudra", "Galih Rakasiwi", "Gama Putra", "Gani Wijaya",
    "Genta Pratama", "Ghani Ramadhan", "Ghazi Althaf", "Ghea Indrawari", "Gilang Ramadhan", "Gina Oktaviani", "Gita Pertiwi", "Guntur Prakoso", "Habibie Rahman", "Habibi Abdullah",
    "Hadi Susilo", "Hadid Pratama", "Hafiz Maulana", "Hafizh Alim", "Haikal Azizi", "Hakim Nasution", "Halim Perdana", "Hana Pertiwi", "Hanif Fadhilah", "Hanifa Azzahra",
    "Hani Wijaya", "Haris Munandar", "Harits Pratama", "Harris Setiawan", "Hasan Basri", "Hasbi Assiddiqi", "Hasna Kamila", "Hendra Gunawan", "Heni Purwati", "Herdiansyah Putra",
    "Heri Santoso", "Herman Efendi", "Hilda Nurul", "Hilman Syah", "Hilmi Farhan", "Hisyam Alwi", "Husain Umar", "Husni Mubarak", "Ihsan Kamil", "Irfan Hakim",
    "Ismail Marzuki", "Ivan Gunawan", "Iwan Setiawan", "Jaka Sembada", "Jamaludin Malik", "Jasmin Azzahra", "Jihan Fahira", "Joko Widodo", "Julian Pratama", "Kamaludin Yusuf",
    "Karina Putri", "Kartika Sari", "Kevin Ardiansyah", "Khairul Anam", "Kiki Amalia", "Kirana Larasati", "Kresna Bayu", "Krisna Murti", "Laila Sari", "Laksono Putra",
    "Larasati Dewi", "Lestari Wulandari", "Lia Marlina", "Lina Herlina", "Linda Kusuma", "Lintang Prameswari", "Lisa Anggraini", "Lutfi Hakim", "Luthfi Ramadhan", "Mahmud Yunus",
    "Malik Ibrahim", "Maria Ulfah", "Marisa Putri", "Martha Christina", "Maulana Yusuf", "Maya Sari", "Mega Puspita", "Melani Putri", "Melati Ayu",
    "Mila Karmila", "Mira Santika", "Mita Wulandari", "Mohamad Hatta", "Monica Putri", "Muhammad Iqbal", "Mulyadi Santoso", "Murni Rahayu", "Mustofa Kamil", "Nabila Syakieb",
    "Nada Salsabila", "Nadia Maulida", "Nafisa Putri", "Nailah Zahra", "Nanda Pratama", "Naufal Zaki", "Nina Zatulini", "Nindya Kusuma", "Nisa Khoirunnisa",
    "Novi Andriani", "Novita Sari", "Nugroho Adi", "Nurul Huda", "Octavia Putri", "Okta Pratama", "Oki Setiana", "Omar Bakri", "Ovi Sovianti", "Pandu Winata",
    "Panji Gumilang", "Paramita Rusady", "Permata Sari", "Raka Pratama", "Prima Kusuma", "Putra Mahendra", "Putri Ayuningtyas", "Qori Sandioriva", "Raden Saleh",
    "Rafiq Hakim", "Rahma Azalia", "Rahmad Hidayat", "Rahmat Efendi", "Raihan Maulana", "Ramadhan Putra", "Rani Maharani", "Rasyid Ridho", "Rendy Pratama", "Resa Octavia",
    "Restu Sinulingga", "Rika Amelia", "Rini Wulandari", "Rio Dewanto", "Risa Saraswati", "Riska Amelia", "Robby Purba",
    "Roni Setiawan", "Rosa Meldianti", "Rosalina Putri", "Rudi Hartono", "Ruslan Abdul", "Sabrina Chairunnisa", "Salsa Sabilillah", "Salwa Nabila", "Sandiaga Uno", "Santi Kusuma",
    "Sari Mutiara", "Satria Baja", "Sefira Putri", "Sekar Ayu", "Selvia Putri", "Septian Dwi", "Shafa Marwah", "Shinta Dewi",
    "Sigit Purnomo", "Silvia Sari", "Siska Kohl", "Sofyan Tsauri", "Sri Mulyani", "Stefan William", "Suci Rahayu", "Suherman Putra", "Surya Saputra",
    "Syahrini Putri", "Syarif Hidayatullah", "Tania Putri", "Taufiq Hidayat", "Teguh Santoso", "Tia Ivanka", "Tika Pangabean", "Tiara Andini", "Tommy Kurniawan", "Tri Utami",
    "Tulus Prabowo", "Udin Sedunia", "Ulfa Damayanti", "Umar Kayam", "Usman Bin Affan", "Utami Dewi", "Vanya Larissa", "Vera Louisa", "Vicky Prasetyo",
    "Vita Alvia", "Wahyu Hidayat", "Wanda Hamidah", "Wawan Kurniawan", "Weni Wahyuni", "Widya Ningrum", "Wina Natalia", "Windy Yunita", "Wisnu Wardhana", "Wulan Guritno",
    "Yanti Kusuma", "Yayan Ruhiyan", "Yenni Wahid", "Yogi Pratama", "Yola Octavia", "Yoseph Anggi", "Yosua Hutabarat", "Yuda Pratama", "Yudi Latif", "Yuli Rachmawati",
    "Yulia Rahma", "Yusuf Mansur", "Zaenal Abidin", "Zahra Putri", "Zainal Arifin", "Zaki Mubarak", "Zaskia Gotik", "Zebra Pratama", "Zelda Putri",
    "Zidan Maulana", "Zihan Putri", "Zikri Daulay", "Zoya Amirin", "Zulfa Maharani", "Zulkifli Hasan", "Abimanyu Putra", "Achmad Zaini", "Adinda Azani",
    "Agatha Pricilla", "Ahmad Dhani", "Aisyah Aqilah", "Ajil Ditto", "Akmal Maulana", "Al Ghazali", "Aldi Taher", "Alexa Key", "Aliando Syarief", "Alika Islamadina"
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
    ...allUniquePool.slice(0, 120)
  ];

  const liveStreamQueue = allUniquePool.slice(120);

  /**
   * Menjaga urutan tertata antara Sandra, Niken, dan reaksi Jaehan:
   * - Jika Sandra & Niken ada, keduanya ditempatkan berurutan lalu diikuti reaksi Jaehan
   *   tepat setelah pasangan Sandra & Niken (bukan sebelum keduanya lengkap).
   * - Reaksi Jaehan tidak akan muncul yatim jika Sandra/Niken belum lengkap.
   */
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
