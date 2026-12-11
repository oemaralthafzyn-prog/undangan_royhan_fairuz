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
    "Ahmad Umar", "Akbar Alvia", "Aji Andini", "Afif Supriyadi", "Agung Syahputra", "Akbar Latif", "Aditya Hamidah", "Afif Suherman", "Agung Kurnia", "Akbar Syahrani",
    "Aditya Sugiarto", "Afif Wijayanti", "Ahmad Ulfah", "Aldi Lestari", "Aditya Zulkifli", "Agung Wijayanti", "Ahmad Louisa", "Aji Wardhana", "Akmal Ningrum", "Aditya Azalia",
    "Agung Hutabarat", "Aldi Wijayanti", "Afif Cahyono", "Agus Ayuningtyas", "Alfian Nugroho", "Akmal Dewanto", "Aji Sulastri", "Aldo Utami", "Ahmad Dhani", "Agung Mubarak",
    "Agus Ningsih", "Akbar Syahputra", "Akmal Ramadhan", "Agung Bayu", "Aditya Wahid", "Ahmad Anggraini", "Aldi Kamil", "Akbar Saputra", "Agung Hamidah", "Akmal Anggraini",
    "Aldi Sudarsono", "Aditya Mubarak", "Ahmad Kamil", "Akbar Ruhiyan", "Agung Harjono", "Aldi Permatasari", "Ahmad Suwarno", "Aditya Sinulingga", "Agus Cahyono", "Afif Nugraha",
    "Agung Anggraini", "Aditya Kamila", "Aldi Harjono", "Aji Haikal", "Agung Nurhayati", "Akmal Prameswari", "Aldi Fauzi", "Akbar Permata", "Agung Murti", "Ahmad Kurnia",
    "Agus Sembada", "Aldi Harahap", "Agung Haryadi", "Ahmad Syah", "Aji Rahman", "Aldi Munandar", "Agung Iqbal", "Aditya Syah", "Aji Azizi", "Akbar Fadhilah",
    "Agung Handayani", "Aditya Sudarsono", "Ahmad Hamidah", "Akbar Subekti", "Agung Firdaus", "Aditya Priyanto", "Ahmad Suherman", "Akbar Octavia", "Aldo Wibowo", "Aldi Anggraini",
    "Aji Huda", "Ahmad Gunawan", "Akbar Astuti", "Agus Daulay", "Aldi Huda", "Ahmad Murti", "Agung Ibrahim", "Akmal Firdaus", "Agus Kamal", "Ahmad Mubarak",
    "Aldi Sari", "Akmal Nurjanah", "Aditya Safitri", "Aldo Rusady", "Afif Budiman", "Agus Sudarsono", "Akbar Prakoso", "Agung Syarief", "Ahmad Bayu", "Agus Perdana",
    "Aji Zatulini", "Afif Permana", "Akmal Kamil", "Akbar Sutrisno", "Alfian Efendi", "Afif Wahid", "Aji Taufik", "Ahmad Santoso", "Aldo Fauzan", "Akbar Fahira",
    "Aji Malik", "Aditya Wahyudi", "Aldi Rahma", "Agung Azzahra", "Ahmad Malik", "Aji Suwarno", "Afif Azalia", "Aditya Sembada", "Aldo Perdana", "Aji Prasetyo",
    "Akbar Wahid", "Akmal Andini", "Aldo Huda", "Afif Mahmud", "Akbar Safitri", "Akmal Nugroho", "Aldi Bahri", "Aji Bachtiar", "Akbar Daulay", "Akmal Louisa",
    "Aldi Christina", "Agus Gumilang", "Ahmad Kurniawan", "Afif Purwati", "Aldi Alwi", "Aldo Nabila", "Ahmad Amirin", "Agus Pangabean", "Akbar Ibrahim", "Agung Maulida",
    "Aditya Syahrani", "Akmal Prakoso", "Ahmad Sulistyowati", "Aji Chairunnisa", "Agung Wibowo", "Akmal Mansur", "Ahmad Darwis", "Aldo Suryadi", "Afif Setyawati", "Akmal Alwi",
    "Aldi Priyanto", "Akbar Darwis", "Afif Anggraini", "Akmal Saputra", "Aldo Permata", "Ahmad Ardiansyah", "Aldi Ibrahim", "Afif Haryadi", "Akmal Pertiwi", "Ahmad Lestari",
    "Agung Mahendra", "Agus Ningrum", "Aldi Sugiarto", "Afif Ibrahim", "Agung Saputra", "Ahmad Zahra", "Aji Hamidah", "Alfian Halim", "Aditya Cahyono", "Agus Pratama",
    "Akmal Ismail", "Ahmad Zatulini", "Akbar Kayam", "Agus Prameswari", "Akmal Kartika", "Aldo Halim", "Aditya Astuti", "Agus Safitri", "Akmal Azani", "Aji Yunus",
    "Agung Putra", "Aldi Gotik", "Akmal Triyono", "Afif Fahira", "Agung Halim", "Akbar Tsauri", "Akmal Wahid", "Aldi Zulkifli", "Agung Maharani", "Afif Malik",
    "Agus Haryadi", "Aldi Fahira", "Akmal Aqilah", "Afif Prameswari", "Alfian Prakoso", "Aldi Efendi", "Aditya Ayuningtyas", "Akmal Setiawan", "Aldo Tsauri", "Ahmad Rahmawati",
    "Aji Permana", "Akbar Pertiwi", "Agus Zatulini", "Aldo Prayitno", "Aji Utami", "Agung Kayam", "Agus Taufik", "Aldo Siregar", "Aji Wahid", "Aditya Bayu",
    "Agung Gumilang", "Aldo Rachmawati", "Aldi Umar", "Aditya Taufik", "Akbar Zatulini", "Aldo Kamal", "Ahmad Suryadi", "Agus Lubis", "Akmal Perdana", "Afif Mariana",
    "Ahmad Pratama", "Agus Yusuf", "Akmal Ardiansyah", "Aldo Kusumawati", "Afif Suryono", "Aditya Bahri", "Akmal Nasution", "Aji Handayani", "Agung Aqilah", "Aditya Fahira",
    "Akmal Pricilla", "Akbar Lestari", "Aldo Wulandari", "Aji Kusuma", "Akmal Fadhilah", "Aldi Ismail", "Agung Nasution", "Aditya Basri", "Akmal Suwarno", "Agus Prasetyo",
    "Akbar Mulyani", "Aldo Yunus", "Alfian Saputra", "Agus Firmansyah", "Akbar Wardhana", "Aldo Hasan", "Aji Alamsyah", "Agus Kartika", "Akbar Zaini", "Aldo Mahendra",
    "Agung Cahyono", "Aji Wahyudi", "Agus Santika", "Aditya Pratama", "Afif Haryanto", "Aldi Triyono", "Akmal Putra", "Aditya Azizi", "Afif Maulana", "Aldi Wibowo",
    "Akmal Sugiarto", "Aldo Mariana", "Akbar Yunus", "Aditya Yunita", "Akmal Purba", "Ahmad Nabila", "Aldo Ditto", "Aditya Maharani", "Aji Bayu", "Ahmad Kayam",
    "Akmal Fauzan", "Aldi Maharani", "Aldo Nurjanah", "Ahmad Hakim", "Akmal Prasetyo", "Aji Sabilillah", "Akbar Firmansyah", "Aldo Suwarno", "Aldi Daulay", "Aji Lestari",
    "Aditya Suherman", "Afif Suwarno", "Ahmad Purnomo", "Aji Tanoto", "Agung Alamsyah", "Akmal Mahmud", "Ahmad Kurniasih", "Alfian Kurniawan", "Agung Syahrani", "Aji Suryono",
    "Agus Alwi", "Aditya Wijayanti", "Akbar Utami", "Aji Kurniawan", "Akmal Murti", "Aldo Kusuma", "Akbar Firdaus", "Ahmad Cahyono", "Aditya Kartono", "Aldo Sembada",
    "Aji Putra", "Ahmad Kusuma", "Agus Bayu", "Aldi Aziz", "Afif Siregar", "Aldo Azani", "Aji Azalia", "Akbar Hidayat", "Agus Tsauri", "Agung Aziz",
    "Aji Arifin", "Aditya Gumilang", "Ahmad Hermawan", "Agung Huda", "Aji Haryanto", "Afif Putri", "Ahmad Lubis", "Aditya Natalia", "Aji Yusuf", "Agung Kamal",
    "Agus Ruhiyan", "Aldo Zatulini", "Akmal Zahra", "Ahmad Subekti", "Agus Rahman", "Aldo Saraswati", "Aditya Amelia", "Agung Gotik", "Agus Munandar", "Akbar Tanoto",
    "Aditya Santika", "Agung Kusuma", "Agus Azani", "Aldo Setyawati", "Aji Sulistyowati", "Akmal Saraswati", "Aldi Karmila", "Aldo Prakoso", "Aji Permata", "Akmal Widiastuti",
    "Aldi Astuti", "Afif Kamil", "Agus Andriani", "Akmal Wijaya", "Agung Utami", "Afif Astuti", "Agus Anggi", "Aditya Purba", "Aji Wijaya", "Afif Fauzi",
    "Agus Putra", "Ahmad Marwah", "Aldi Wijaya", "Afif Kamal", "Agus Nurjanah", "Akmal Hermawan", "Akbar Zahra", "Afif Kayam", "Agus Rachmawati", "Aji Zulkifli",
    "Akbar Ulfah", "Afif Andini", "Ahmad Fadhilah", "Alfian Fauzi", "Agung Fahira", "Akmal Ibrahim", "Agus Astuti", "Aji Safitri", "Ahmad Salim", "Akmal Hamidah",
    "Agus Ditto", "Aji Irawan", "Afif Santoso", "Akmal Azzahra", "Aldi Hasan", "Aji Nurjanah", "Agus Zaini", "Akmal Halim", "Aditya Alim", "Aji Dewanto",
    "Agung Bahri", "Akmal Tanoto", "Aldi Kurnia", "Aldo Alwi", "Akbar Supriyadi", "Akmal Kayam", "Ahmad Tanoto", "Aldo Maulida", "Akbar Iqbal", "Akmal Aziz",
    "Aji Susanto", "Ahmad Wahid", "Akbar Nurjanah", "Afif Munandar", "Aji Mubarak", "Aditya Suryadi", "Akbar Prasetyo", "Aldi Syahrani", "Akmal Ayuningtyas", "Aditya Suharto",
    "Akbar Kartika", "Aldi Kusuma", "Aldo Darwis", "Aditya Rahmawati", "Akbar Nabila", "Aldi Mulyadi", "Akmal Abidin", "Agus Setiawan", "Afif Ditto", "Akbar Damayanti",
    "Akmal Ruhiyan", "Agus Dewanto", "Aldo Sudarsono", "Akbar Dhani", "Aditya Zatulini", "Agus Maulana", "Afif Bakri", "Akbar Bachtiar", "Aditya Haryadi", "Agus Hidayat",
    "Afif Zahra", "Akbar Efendi", "Ahmad Maulida", "Akmal Syah", "Aji Khoirunnisa", "Akbar Sugiarto", "Aditya Zaini", "Afif Harjono", "Aji Kartono", "Aldo Syarief",
    "Akbar Irawan", "Ahmad Basri", "Aji Suharto", "Aditya Susanto", "Akbar Kartono", "Ahmad Hutabarat", "Aji Wibowo", "Aldo Purnomo", "Akbar Suwarno", "Ahmad Supriyadi",
    "Agus Kurniawan", "Afif Wibowo", "Akbar Priyanto", "Akmal Bahri", "Aji Anggraini", "Aldi Wahid", "Aditya Chairunnisa", "Aldo Aziz", "Agus Halim", "Agung Rachmawati",
    "Aldi Alim", "Aldo Pricilla", "Akmal Mardiana", "Aditya Latif", "Agus Octavia", "Aldi Mubarak", "Akmal Wijayanti", "Akbar Puspita", "Agus Malik", "Aditya Dewanto",
    "Akmal Alvia", "Akbar Rahman", "Agus Ismail", "Aldo Dewanto", "Akmal Rahmawati", "Aji Santika", "Afif Rahman", "Agung Efendi", "Aldo Hamidah", "Akmal Amirin",
    "Afif Octavia", "Aji Darwis", "Aldo Haikal", "Aldi Arifin", "Akbar Marwah", "Agus Herlina", "Aldo Alamsyah", "Aldi Kurniawan", "Afif Abidin", "Akbar Nurhayati",
    "Aditya Hutabarat", "Aldo Kurniawan", "Aldi Abidin", "Aji Ruhiyan", "Agus Rahayu", "Akbar Huda", "Aldi Perdana", "Aji Maulana", "Agung Suwandi", "Akbar Rahayu",
    "Aldi Latif", "Agus Wahid", "Aditya Andini", "Aji Hidayat", "Aldi Ramadhan", "Agung Dewanto", "Aditya Ismail", "Ahmad Melani", "Aji Maulida", "Agung Anam",
    "Aditya Ningsih", "Ahmad Mahmud", "Afif Wijaya", "Aji Ardiansyah", "Agung Sutrisno", "Akmal Santika", "Agus Sinulingga", "Aldo Ardiansyah", "Agung Marlina", "Akmal Maulida",
    "Aditya Prasetyo", "Afif Kartika", "Agung Melani", "Agus Febrianti", "Aldo Budiman", "Aditya Prakoso", "Afif Hermawan", "Aldi Suherman", "Aldo Chairunnisa", "Akmal Haryanto",
    "Agung Nugroho", "Agus Bahri", "Aldo Purwati", "Akmal Yunus", "Aji Louisa", "Ahmad Priyanto", "Aldo Bahri", "Afif Syahrani", "Aji Ismail", "Akmal Novita",
    "Aldo Harjono", "Afif Syahputra", "Agung Christina", "Aldi Chairunnisa", "Ahmad Harjono", "Afif Yusuf", "Alfian Bahri", "Aji Syarief", "Aldi Safitri", "Afif Sinulingga",
    "Akbar Kusuma", "Ahmad Haryadi", "Aji Setyawati", "Afif Ayuningtyas", "Akbar Pricilla", "Ahmad Syarief", "Agung Ditto", "Afif Hartono", "Aldi Marwah", "Akbar Bakri",
    "Agung Kurniawan", "Afif Irawan", "Aji Novita", "Akmal Wahyudi", "Agung Mulyani", "Afif Gunawan", "Aji Prakoso", "Ahmad Ayuningtyas", "Agus Kurnia", "Afif Mulyani",
    "Akbar Putra", "Agung Wahid", "Agus Ulfah", "Afif Halim", "Ahmad Firdaus", "Akbar Harahap", "Agus Pricilla", "Aldo Taufik", "Aldi Suharto", "Alfian Irawan",
    "Agus Iqbal", "Akmal Kurnia", "Aditya Halim", "Aji Kamil", "Afif Pangabean", "Akbar Nugroho", "Aditya Damayanti", "Aji Islamadina", "Agus Nugraha", "Afif Suwandi",
    "Aditya Setiawan", "Aji Azzahra", "Aldo Pangabean", "Akbar Alim", "Aditya Mulyadi", "Aji Ayuningtyas", "Agus Suherman", "Akbar Ningrum", "Aditya Irawan", "Agung Zatulini",
    "Alfian Tanoto", "Aldi Hidayat", "Agus Anam", "Ahmad Amelia", "Agung Wijaya", "Aldi Pricilla", "Agus Kartono", "Akbar Wahyudi", "Akmal Cahyono", "Alfian Maulana",
    "Afif Kartono", "Aji Puspita", "Akbar Anggraini", "Aditya Maulana", "Aldi Prakoso", "Akmal Sinulingga", "Aji Hutabarat", "Aditya Handayani", "Agus Karmila", "Akmal Lubis",
    "Akbar Azani", "Agung Fauzi", "Aldo Wijayanti", "Ahmad Wibowo", "Aji Febrianti", "Aldi Rahayu", "Aldo Ruhiyan", "Ahmad Oktaviani", "Akmal Febrianti", "Aditya Mansur",
    "Alfian Mulyadi", "Ahmad Efendi", "Akmal Firmansyah", "Aji Supriyadi", "Aldo Hermawan", "Ahmad Dewanto", "Agung Damayanti", "Aditya Salsabila", "Akmal Sulistyowati", "Ahmad Widiastuti",
    "Akbar Aziz", "Agung Haryanto", "Aldo Kamila", "Ahmad Herlina", "Akbar Dewanto", "Akmal Prayitno", "Aldi Wardana", "Ahmad Febrianti", "Afif Sulistyowati", "Agus Mulyani",
    "Akbar Purnomo", "Ahmad Putra", "Afif Rusady", "Agung Winata", "Agus Fauzi", "Ahmad Susanto", "Akmal Suherman", "Agung Novita", "Aditya Nasution", "Aji Ramadhan",
    "Agus Hartono", "Aldo Rahma", "Aditya Puspita", "Aji Purwati", "Agus Darwis", "Aldo Maharani", "Aditya Amirin", "Aji Prameswari", "Afif Saputra", "Agung Lestari",
    "Aditya Sabilillah", "Ahmad Haryanto", "Aldo Damayanti", "Aldi Andini", "Akmal Rahma", "Ahmad Munandar", "Agus Sabilillah", "Alfian Hidayat", "Afif Bachtiar", "Aji Rahayu",
    "Agus Utami", "Aldo Santika", "Aditya Oktaviani", "Afif Iqbal", "Aji Kayam", "Akmal Hakim", "Aditya Kurniasih", "Afif Suryadi", "Aldo Ayuningtyas", "Agus Alim",
    "Aditya Hermawan", "Afif Fadhilah", "Aldo Mahmud", "Aji Herlina", "Akmal Mutiara", "Ahmad Ditto", "Aldi Anggi", "Agung Hermawan", "Aji Mariana", "Ahmad Nurjanah",
    "Aditya Malik", "Agung Safitri", "Aji Hakim", "Aldi Pertiwi", "Akmal Sudarsono", "Agus Latif", "Ahmad Mariana", "Aldi Bachtiar", "Aldo Kartono", "Akbar Malik",
    "Akmal Maulana", "Aji Pratama", "Aldo Suwandi", "Agung Rahma", "Akmal Fahira", "Akbar Pratama", "Aldo Syah", "Agus Puspita", "Agung Azani", "Akbar Cahyono",
    "Aldi Aqilah", "Agus Yuliana", "Agung Suharto", "Ahmad Kamila", "Aldi Firmansyah", "Aji Suherman", "Akmal Harahap", "Ahmad Azani", "Agus Susanto", "Aji Siregar",
    "Afif Rahayu", "Ahmad Nasution", "Akmal Natalia", "Aji Ningsih", "Agung Ulfah", "Ahmad Syahrani", "Agus Marlina", "Aji Winata", "Aldo Aqilah", "Ahmad Tsauri",
    "Alfian Hartono", "Aji Kurnia", "Aldo Wahyudi", "Agus Wibowo", "Akbar Mahendra", "Aditya Kurnia", "Aldo Pertiwi", "Agus Nurhayati", "Akbar Louisa", "Alfian Anggraini",
    "Aldo Syahrani", "Agus Kurniasih", "Akbar Rusady", "Afif Alim", "Ahmad Arifin", "Aldi Andriani", "Aditya Kusumawati", "Agus Sulastri", "Aldo Amirin", "Afif Aziz",
    "Aldi Oktaviani", "Agus Natalia", "Aldo Nugroho", "Ahmad Islamadina", "Aldi Lubis", "Aji Setiawan", "Akbar Setyawati", "Afif Firdaus", "Ahmad Gumilang", "Akmal Suryadi",
    "Aldi Handayani", "Aldo Andriani", "Ahmad Suryono", "Akbar Karmila", "Aditya Aqilah", "Aldi Maulana", "Ahmad Alim", "Akbar Suryono", "Aldo Febrianti", "Agung Hidayat",
    "Aldi Sulistyowati", "Akbar Halim", "Aji Harjono", "Agung Herlina", "Agus Islamadina", "Aldi Fauzan", "Aldo Ismail", "Agung Prasetyo", "Ahmad Pangabean", "Aldi Louisa",
    "Aji Melani", "Aditya Siregar", "Ahmad Firmansyah", "Aldi Azalia", "Akmal Hidayat", "Aldo Kamil", "Agung Zulkifli", "Aldi Amirin", "Akmal Nurhayati", "Akbar Melani",
    "Afif Hasan", "Agung Anggi", "Aditya Lubis", "Akbar Oktaviani", "Ahmad Khoirunnisa", "Afif Sulastri", "Aditya Alwi", "Akmal Pratama", "Aldi Salim", "Aji Sudarsono",
    "Aditya Mahendra", "Akmal Rusady", "Aldi Pratama", "Aji Hermawan", "Aditya Febrianti", "Aldo Prasetyo", "Aldi Sabilillah", "Akmal Azizi", "Aditya Abidin", "Agung Setyawati",
    "Aldi Syarief", "Akmal Taufik", "Agus Subekti", "Afif Safitri", "Agung Marwah", "Aldi Malik", "Agus Winata", "Afif Santika", "Agung Khoirunnisa", "Aldi Mariana",
    "Aldo Zaini", "Akbar Ayuningtyas", "Aditya Maulida", "Akmal Astuti", "Ahmad Saputra", "Agus Harahap", "Aditya Wijaya", "Afif Subekti", "Aldo Kurniasih", "Aji Permatasari",
    "Agung Wardhana", "Aldi Hamidah", "Aldo Salsabila", "Akbar Alamsyah", "Aji Nasution", "Aldi Murti", "Afif Permata", "Aditya Melani", "Akmal Purwati", "Aldi Darwis",
    "Afif Damayanti", "Aji Kamila", "Aldo Sutrisno", "Aldi Prameswari", "Ahmad Perdana", "Akmal Puspita", "Aditya Ulfah", "Agus Alamsyah", "Akbar Pangabean", "Akmal Amelia",
    "Aditya Arifin", "Ahmad Zulkifli", "Agus Suwarno", "Akmal Mulyani", "Aji Daulay", "Ahmad Karmila", "Afif Wahyudi", "Akmal Chairunnisa", "Aji Hasan", "Akbar Yusuf",
    "Aditya Pangabean", "Akmal Safitri", "Agung Haikal", "Aldi Cahyono", "Aji Alim", "Aditya Purwati", "Agung Octavia", "Aldi Purnomo", "Aldo Ulfah", "Aji Gotik",
    "Ahmad Mansur", "Aldi Yunita", "Agus Mulyadi", "Akmal Umar", "Agung Putri", "Afif Yunita", "Aldi Setiawan", "Aditya Alamsyah", "Agung Santoso", "Ahmad Safitri",
    "Aldi Novita", "Aditya Tsauri", "Afif Gotik", "Akmal Sari", "Aji Rachmawati", "Aditya Triyono", "Ahmad Andriani", "Aldo Arifin", "Akbar Novita", "Aditya Ningrum",
    "Ahmad Puspita", "Aldo Azalia", "Aji Abidin", "Aldi Hutabarat", "Ahmad Sari", "Aldo Ningrum", "Akbar Kurnia", "Agus Wardana", "Ahmad Bahri", "Agung Kartika",
    "Aji Alvia", "Afif Syah", "Akmal Syarief", "Ahmad Kartika", "Aldi Rachmawati", "Afif Mulyadi", "Agus Oktaviani", "Aldo Rahmawati", "Agung Permata", "Ahmad Alvia",
    "Akbar Wardana", "Akmal Dhani", "Agung Suryono", "Agus Supriyadi", "Aldo Handayani", "Akmal Gotik", "Aditya Wulandari", "Aji Mulyadi", "Agung Hasan", "Afif Kamila",
    "Aldo Alvia", "Aji Ulfah", "Agus Hutabarat", "Afif Yuliana", "Aldo Susanto", "Aji Halim", "Agung Irawan", "Afif Prayitno", "Aldo Permatasari", "Akmal Salsabila",
    "Agus Putri", "Aditya Rahayu", "Afif Nurhayati", "Akmal Octavia", "Aji Fauzan", "Aldi Haryadi", "Agung Salsabila", "Aditya Hartono", "Akbar Lubis", "Aldo Widiastuti",
    "Akmal Permana", "Ahmad Abidin", "Aji Maharani", "Aldo Yuliana", "Akmal Wardhana", "Aldi Rahmawati", "Agung Ismail", "Aldo Hartono", "Akmal Malik", "Agus Lestari",
    "Agung Louisa", "Aditya Nabila", "Akbar Haikal", "Agus Alvia", "Afif Purnomo", "Ahmad Saraswati", "Aldi Bayu", "Akmal Khoirunnisa", "Aji Sutrisno", "Ahmad Kartono",
    "Akbar Sulastri", "Afif Khoirunnisa", "Aditya Suwandi", "Ahmad Mulyani", "Akmal Kamila", "Akbar Prayitno", "Aditya Khoirunnisa", "Aji Natalia", "Aldo Irawan", "Akbar Arifin",
    "Aditya Prayitno", "Aldi Syahputra", "Aji Mahendra", "Akbar Amelia", "Aditya Suwarno", "Aldi Sulastri", "Aji Mardiana", "Aldo Islamadina", "Akmal Susanto", "Agus Widiastuti",
    "Aji Amelia", "Aldo Santoso", "Akmal Subekti", "Agung Bakri", "Ahmad Wahyudi", "Aditya Fadhilah", "Aldo Mulyani", "Akmal Anggi", "Agus Suwandi", "Aldi Yunus",
    "Aditya Anggraini", "Agung Lubis", "Akmal Bachtiar", "Aldi Islamadina", "Aji Amirin", "Agus Saputra", "Aditya Novita", "Agung Tsauri", "Aji Suwandi", "Akbar Ismail",
    "Akmal Oktaviani", "Afif Azani", "Agus Umar", "Aldo Melani", "Akbar Prameswari", "Aji Zaini", "Ahmad Yusuf", "Aldi Wahyudi", "Agus Sugiarto", "Akbar Purba",
    "Ahmad Maulana", "Aldi Nurhayati", "Alfian Wijaya", "Aditya Putra", "Ahmad Alamsyah", "Aldi Kartika", "Aji Purba", "Afif Natalia", "Alfian Setiawan", "Aldi Sinulingga",
    "Aji Saraswati", "Afif Utami", "Alfian Maharani", "Aldi Ningsih", "Aji Syahrani", "Ahmad Nurhayati", "Akmal Sutrisno", "Aditya Subekti", "Aji Cahyono", "Afif Harahap",
    "Akbar Abidin", "Aditya Kamal", "Aldi Zahra", "Agung Budiman", "Akbar Herlina", "Aditya Kusuma", "Aldi Pangabean", "Agus Triyono", "Akmal Mubarak", "Aditya Murti",
    "Alfian Pratama", "Agung Maulana", "Afif Tanoto", "Ahmad Pertiwi", "Aldo Sinulingga", "Akmal Iqbal", "Afif Efendi", "Akbar Wulandari", "Aji Mutiara", "Aldi Kurniasih",
    "Alfian Gunawan", "Afif Rahma", "Aji Yunita", "Aldo Saputra", "Ahmad Rahman", "Afif Huda", "Aldi Firdaus", "Akbar Salsabila", "Ahmad Mahendra", "Afif Nurjanah",
    "Agung Hakim", "Aditya Lestari", "Ahmad Christina", "Afif Mubarak", "Agung Sinulingga", "Akmal Santoso", "Ahmad Octavia", "Afif Puspita", "Aldo Setiawan", "Agus Mariana",
    "Akmal Sabilillah", "Afif Andriani", "Aldi Santika", "Agus Kusumawati", "Aditya Ditto", "Afif Azizi", "Agung Zaini", "Aldo Malik", "Aditya Saraswati", "Afif Gumilang",
    "Aji Kusumawati", "Aldo Zahra", "Agung Purnomo", "Afif Syarief", "Agus Fadhilah", "Aldo Anam", "Agung Amirin", "Ahmad Sembada", "Aji Alwi", "Aldo Bachtiar",
    "Akmal Wardana", "Alfian Putri", "Akbar Alwi", "Aldo Salim", "Agung Andriani", "Ahmad Iqbal", "Aditya Yuliana", "Afif Salim", "Aldi Widiastuti", "Agung Yusuf",
    "Aditya Darwis", "Afif Sugiarto", "Ahmad Salsabila", "Akbar Haryanto", "Aldo Wijaya", "Afif Maharani", "Aldi Puspita", "Akbar Hartono", "Aditya Alvia", "Afif Wardana",
    "Agung Purwati", "Ahmad Putri", "Aditya Gotik", "Afif Arifin", "Akbar Syarief", "Aji Ibrahim", "Aditya Harjono", "Afif Rachmawati", "Ahmad Prakoso", "Aldo Abidin",
    "Aditya Herlina", "Afif Kurniasih", "Agus Rahmawati", "Alfian Hakim", "Aditya Permatasari", "Agung Bachtiar", "Aldi Mulyani", "Alfian Lubis", "Afif Darwis", "Agus Basri",
    "Aldi Fadhilah", "Agung Febrianti", "Afif Widiastuti", "Aditya Yunus", "Aldi Haikal", "Akbar Rahma", "Agus Permatasari", "Ahmad Latif", "Aldi Taufik", "Akbar Harjono",
    "Agus Maharani", "Aji Latif", "Aldi Ningrum", "Ahmad Sinulingga", "Agus Mubarak", "Agung Saraswati", "Aldi Halim", "Afif Christina", "Aditya Mahmud", "Agung Kusumawati",
    "Aldi Purba", "Afif Handayani", "Aldo Gotik", "Aditya Bakri", "Agus Prakoso", "Afif Ningsih", "Aji Prayitno", "Aditya Azzahra", "Agus Huda", "Aldo Kartika",
    "Agung Kamila", "Ahmad Azzahra", "Akbar Handayani", "Agus Syahrani", "Aditya Nugraha", "Ahmad Daulay", "Akbar Kamil", "Agus Yunita", "Agung Ningsih", "Aji Sari",
    "Akbar Suryadi", "Aditya Hidayat", "Akmal Lestari", "Aji Mansur", "Akbar Sudarsono", "Aldi Nugroho", "Akmal Zatulini", "Ahmad Purwati", "Akbar Mahmud", "Afif Prasetyo",
    "Akmal Setyawati", "Aldi Syah", "Akbar Hutabarat", "Aji Christina", "Aditya Suryono", "Agung Nabila", "Akmal Wulandari", "Afif Louisa", "Agus Wijaya", "Agung Pertiwi",
    "Akmal Sulastri", "Afif Bayu", "Akbar Nasution", "Agung Dhani", "Akmal Pangabean", "Afif Alvia", "Agus Rusady", "Agung Sabilillah", "Akmal Herlina", "Afif Basri",
    "Aji Budiman", "Agung Wardana", "Akbar Andriani", "Alfian Ramadhan", "Aji Syah", "Afif Taufik", "Aldo Fauzi", "Agus Amelia", "Aji Purnomo", "Akmal Zulkifli",
    "Aldi Sutrisno", "Aldo Lestari", "Alfian Yuliana", "Agung Permana", "Aldi Melani", "Aldo Sari", "Alfian Nasution", "Afif Susanto", "Akmal Yuliana", "Aldo Kayam",
    "Alfian Utami", "Aldi Octavia", "Akmal Suryono", "Afif Haikal", "Akbar Umar", "Aditya Kartika", "Aldi Herlina", "Afif Sabilillah", "Akbar Gunawan", "Aditya Pricilla",
    "Aji Dhani", "Afif Prakoso", "Akbar Amirin", "Aditya Wardhana", "Akmal Haikal", "Alfian Safitri", "Aji Nurhayati", "Ahmad Syahputra", "Akbar Rachmawati", "Akmal Supriyadi",
    "Aditya Marlina", "Agus Haikal", "Akbar Anggi", "Afif Zulkifli", "Aldi Saraswati", "Agus Firdaus", "Aji Putri", "Aldo Cahyono", "Aditya Islamadina", "Akbar Mardiana",
    "Akmal Darwis", "Ahmad Azalia", "Aldo Alim", "Aji Fahira", "Aditya Winata", "Ahmad Wijayanti", "Afif Firmansyah", "Aldi Yusuf", "Akbar Hakim", "Agung Nurjanah",
    "Aldo Winata", "Aldi Kusumawati", "Aditya Karmila", "Agus Sutrisno", "Aldo Purba", "Afif Mahendra", "Aditya Firmansyah", "Agus Hamidah", "Aldo Firdaus", "Ahmad Hasan",
    "Agung Umar", "Agus Tanoto", "Alfian Puspita", "Aji Hartono", "Agung Rusady", "Agus Mahmud", "Akmal Bakri", "Aldo Iqbal", "Afif Ulfah", "Agus Aqilah",
    "Aji Nabila", "Aldo Yunita", "Akbar Munandar", "Agus Fauzan", "Aditya Sari", "Afif Zaini", "Akbar Sabilillah", "Akmal Yusuf", "Ahmad Chairunnisa", "Aldo Karmila",
    "Akbar Permatasari", "Aji Anam", "Ahmad Yunus", "Alfian Lestari", "Agung Azizi", "Aldo Sabilillah", "Ahmad Utami", "Aji Astuti", "Agung Natalia", "Aldi Nugraha",
    "Ahmad Sulastri", "Agus Hakim", "Agung Wulandari", "Aditya Haryanto", "Akmal Mahendra", "Agus Purwati", "Agung Astuti", "Akbar Marlina", "Ahmad Sudarsono", "Aldo Mardiana",
    "Alfian Damayanti", "Aldi Putri", "Afif Hakim", "Aji Rahmawati", "Agus Syarief", "Alfian Rahayu", "Aditya Nugroho", "Afif Maulida", "Agung Puspita", "Ahmad Harahap",
    "Aditya Saputra", "Afif Nasution", "Aldi Marlina", "Ahmad Alwi", "Aji Yuliana", "Agung Triyono", "Akbar Widiastuti", "Aldi Zaini", "Ahmad Sabilillah", "Agung Ruhiyan",
    "Akbar Kusumawati", "Agus Arifin", "Aji Marwah", "Alfian Nurhayati", "Akbar Siregar", "Agus Mardiana", "Aji Pertiwi", "Agung Ramadhan", "Akbar Kamal", "Akmal Mariana",
    "Agus Setyawati", "Afif Amirin", "Agung Yunita", "Aldo Gunawan", "Agus Louisa", "Afif Febrianti", "Akmal Andriani", "Aji Priyanto", "Akbar Putri", "Alfian Permata",
    "Aldi Amelia", "Afif Dewanto", "Akbar Wijaya", "Ahmad Rahma", "Aldi Winata", "Afif Priyanto", "Agus Azzahra", "Ahmad Nugraha", "Aldi Ayuningtyas", "Afif Yunus",
    "Agus Zahra", "Aji Sembada", "Agung Mutiara", "Aldi Nasution", "Aldo Yusuf", "Afif Ningrum", "Aji Murti", "Aldi Salsabila", "Aldo Puspita", "Alfian Harahap",
    "Akbar Sari", "Agus Salim", "Ahmad Wijaya", "Akmal Rahayu", "Aditya Budiman", "Afif Bahri", "Aldo Azizi", "Akmal Permata", "Agung Sulistyowati", "Ahmad Handayani",
    "Agus Nasution", "Akbar Aqilah", "Agung Latif", "Ahmad Ningsih", "Aditya Salim", "Aji Ningrum", "Agung Sulastri", "Aldi Dewanto", "Aditya Mutiara", "Agus Sulistyowati",
    "Agung Pricilla", "Akbar Zulkifli", "Afif Sudarsono", "Agus Efendi", "Agung Fauzan", "Aldo Sulistyowati", "Akbar Andini", "Aldi Gumilang", "Ahmad Hidayat", "Aldo Hutabarat",
    "Akmal Permatasari", "Aldi Azzahra", "Akbar Suharto", "Aldo Nasution", "Akmal Hartono", "Ahmad Wardhana", "Aditya Nurhayati", "Aldi Hakim", "Agung Karmila", "Aji Kartika",
    "Aditya Syahputra", "Aldo Andini", "Agung Harahap", "Ahmad Gotik", "Afif Zatulini", "Akbar Hamidah", "Agung Priyanto", "Agus Saraswati", "Afif Ruhiyan", "Akbar Kamila",
    "Ahmad Sugiarto", "Aldo Rahayu", "Aldi Ditto", "Agus Novita", "Ahmad Halim", "Aldo Mansur", "Afif Hidayat", "Alfian Rahmawati", "Ahmad Taufik", "Akmal Suharto",
    "Agus Amirin", "Aldi Rahman", "Ahmad Ibrahim", "Agung Prameswari", "Agus Mansur", "Aldi Hermawan", "Ahmad Fahira", "Aldo Marlina", "Akbar Febrianti", "Aji Nugraha",
    "Ahmad Permana", "Aldo Octavia", "Agus Aziz", "Aji Harahap", "Ahmad Damayanti", "Aldo Daulay", "Afif Murti", "Aji Basri", "Ahmad Suwandi", "Aldo Firmansyah",
    "Akbar Ditto", "Akmal Ningsih", "Ahmad Budiman", "Aditya Santoso", "Akbar Santika", "Aji Bahri", "Alfian Handayani", "Akmal Kusumawati", "Akbar Kurniawan", "Agung Permatasari",
    "Aji Marlina", "Afif Rahmawati", "Akbar Murti", "Akmal Gumilang", "Aji Mulyani", "Aldo Subekti", "Alfian Wibowo", "Akmal Marlina", "Agus Irawan", "Afif Kurniawan",
    "Akbar Maulida", "Akmal Fauzi", "Agus Prayitno", "Agung Hartono", "Aditya Yusuf", "Ahmad Kamal", "Agus Hasan", "Agung Alim", "Aditya Daulay", "Ahmad Winata",
    "Aldo Ningsih", "Alfian Purnomo", "Akbar Gumilang", "Aldi Nurjanah", "Aji Karmila", "Aldo Pratama", "Alfian Oktaviani", "Ahmad Fauzan", "Aji Firmansyah", "Agus Sari",
    "Aditya Harahap", "Ahmad Ismail", "Akbar Permana", "Agus Wahyudi", "Aditya Mardiana", "Aldo Murti", "Afif Perdana", "Akbar Hasan", "Aditya Rusady", "Aldi Supriyadi",
    "Afif Aqilah", "Akbar Islamadina", "Aditya Kayam", "Agus Salsabila", "Akmal Sembada", "Aldi Wardhana", "Aldo Lubis", "Aji Fauzi", "Afif Pricilla", "Alfian Wardana",
    "Aldo Amelia", "Akbar Bayu", "Aldi Hartono", "Alfian Ningsih", "Aldo Putra", "Agung Alvia", "Aditya Sulastri", "Afif Hutabarat", "Ahmad Anam", "Agus Melani",
    "Aditya Andriani", "Afif Hamidah", "Aji Aqilah", "Aldo Basri", "Akmal Alim", "Afif Pratama", "Agus Azizi", "Aji Ditto", "Akmal Kusuma", "Afif Putra",
    "Aldi Permata", "Aditya Permana", "Ahmad Prayitno", "Afif Mardiana", "Aji Tsauri", "Alfian Susanto", "Aditya Pertiwi", "Afif Setiawan", "Aji Azani", "Aldi Bakri",
    "Aditya Huda", "Ahmad Azizi", "Aji Damayanti", "Agus Kamila", "Aldo Herlina", "Agung Subekti", "Aji Fadhilah", "Agus Siregar", "Ahmad Zaini", "Afif Fauzan",
    "Aji Wardana", "Agus Nugroho", "Aldo Marwah", "Akbar Wijayanti", "Afif Latif", "Agus Syahputra", "Aditya Efendi", "Agung Kurniasih", "Afif Islamadina", "Agus Suryadi",
    "Akbar Sembada", "Aldi Ruhiyan", "Aditya Firdaus", "Agus Gotik", "Aji Wijayanti", "Aldi Subekti", "Aditya Haikal", "Agus Suryono", "Aldo Suherman", "Ahmad Aziz",
    "Aditya Hakim", "Agus Abidin", "Afif Triyono", "Ahmad Wulandari", "Aditya Gunawan", "Agus Nabila", "Aldi Tanoto", "Aldo Astuti", "Ahmad Aqilah", "Agus Permata",
    "Aditya Setyawati", "Aldi Maulida", "Ahmad Rusady", "Aji Rahma", "Aditya Fauzi", "Afif Anam", "Aldi Kayam", "Ahmad Bakri", "Aditya Perdana", "Afif Sembada",
    "Agus Harjono", "Akmal Ditto", "Aditya Syarief", "Afif Purba", "Agus Rahma", "Akbar Maharani", "Aditya Utami", "Agung Rahmawati", "Aji Andriani", "Aldo Kurnia",
    "Aditya Louisa", "Aldi Iqbal", "Aji Zahra", "Afif Dhani", "Aditya Rachmawati", "Akmal Budiman", "Aji Aziz", "Afif Mansur", "Agung Prakoso", "Ahmad Mutiara",
    "Akmal Maharani", "Afif Kusuma", "Agung Prayitno", "Agus Zulkifli", "Akmal Priyanto", "Alfian Kusuma", "Agung Malik", "Aldo Oktaviani", "Akmal Efendi", "Aldi Purwati",
    "Agung Sembada", "Ahmad Novita", "Agus Kamil", "Aji Kamal", "Agung Andini", "Ahmad Wardana", "Aditya Zahra", "Akmal Kamal", "Aji Mahmud", "Afif Herlina",
    "Akbar Saraswati", "Aditya Iqbal", "Akmal Zaini", "Aldo Munandar", "Aldi Suryono", "Afif Chairunnisa", "Aditya Ardiansyah", "Aldo Fahira", "Agung Yunus", "Akmal Rahman",
    "Akbar Fauzi", "Aldo Wahid", "Afif Tsauri", "Agung Zahra", "Akmal Kurniasih", "Aldo Suryono", "Afif Lubis", "Agung Sari", "Aldi Permana", "Akbar Santoso",
    "Aji Oktaviani", "Ahmad Santika", "Aldi Zatulini", "Alfian Santoso", "Aji Lubis", "Agus Ardiansyah", "Agung Munandar", "Aldo Christina", "Ahmad Triyono", "Akbar Mansur",
    "Afif Sari", "Aji Saputra", "Ahmad Anggi", "Akbar Suherman", "Agus Purba", "Afif Ardiansyah", "Agung Taufik", "Alfian Sari", "Akbar Kurniasih", "Afif Daulay",
    "Agung Setiawan", "Aditya Supriyadi", "Agus Wardhana", "Aldo Gumilang", "Agung Mansur", "Aldi Santoso", "Ahmad Permatasari", "Afif Novita", "Agung Nugraha", "Aldi Sembada",
    "Aldo Syahputra", "Afif Wulandari", "Ahmad Haikal", "Aldi Azani", "Akbar Budiman", "Alfian Firmansyah", "Ahmad Maharani", "Aldi Yuliana", "Agung Syah", "Aditya Prameswari",
    "Ahmad Purba", "Aldo Latif", "Aji Haryadi", "Afif Permatasari", "Akbar Azizi", "Aditya Ibrahim", "Aldo Suharto", "Afif Alamsyah", "Akbar Mariana", "Aldi Azizi",
    "Aji Bakri", "Afif Umar", "Aditya Purnomo", "Aldi Suwandi", "Aji Syahputra", "Aldo Hakim", "Aditya Putri", "Aldi Febrianti", "Aji Pangabean", "Agus Azalia",
    "Aditya Mariana", "Aldo Khoirunnisa", "Aji Octavia", "Agung Mahmud", "Agus Andini", "Afif Marlina", "Akbar Azzahra", "Aji Iqbal", "Aditya Tanoto", "Afif Alwi",
    "Aldo Putri", "Aji Widiastuti", "Aditya Octavia", "Agus Permana", "Agung Mariana", "Akmal Munandar", "Aditya Fauzan", "Agus Syah", "Aldo Wardana", "Aji Gumilang",
    "Akmal Islamadina", "Agus Hermawan", "Aldo Mulyadi", "Agung Amelia", "Akmal Christina", "Aditya Dhani", "Akbar Bahri", "Agung Susanto", "Aldi Anam", "Alfian Siregar",
    "Aldo Nurhayati", "Agung Abidin", "Aldi Damayanti", "Agus Wijayanti", "Ahmad Ruhiyan", "Akbar Yunita", "Aldi Utami", "Agus Suharto", "Aditya Kamil", "Afif Wardhana",
    "Aldi Mahendra", "Aji Sugiarto", "Aditya Mulyani", "Akbar Setiawan", "Aldi Suwarno", "Aji Salim", "Agus Damayanti", "Akbar Winata", "Aditya Sutrisno", "Akmal Ulfah",
    "Aldo Hidayat", "Afif Winata", "Akbar Maulana", "Akmal Syahrani", "Agus Priyanto", "Afif Ramadhan", "Ahmad Pricilla", "Akmal Gunawan", "Aji Santoso", "Akbar Ramadhan",
    "Ahmad Siregar", "Akmal Huda", "Aji Efendi", "Aldi Prayitno", "Akbar Chairunnisa", "Akmal Wibowo", "Afif Kurnia", "Agung Widiastuti", "Aldi Saputra", "Alfian Rahman",
    "Afif Nabila", "Akbar Mubarak", "Agung Perdana", "Alfian Wulandari", "Aldo Haryadi", "Akbar Salim", "Aji Nugroho", "Aditya Aziz", "Aldo Novita", "Akbar Mutiara",
    "Aji Perdana", "Aditya Ramadhan", "Aldo Harahap", "Akbar Taufik", "Aji Subekti", "Agung Darwis", "Aldi Mutiara", "Ahmad Natalia", "Aji Gunawan", "Aldo Wardhana",
    "Aldi Mahmud", "Akmal Mulyadi", "Akbar Ningsih", "Aji Anggi", "Aldi Mardiana", "Akmal Kurniawan", "Akbar Mulyadi", "Afif Melani", "Aldi Tsauri", "Akmal Hasan",
    "Aji Suryadi", "Afif Nugroho", "Agus Khoirunnisa", "Akmal Karmila", "Aldi Budiman", "Afif Salsabila", "Agus Fahira", "Aditya Rahman", "Agung Daulay", "Aldo Permana",
    "Ahmad Prasetyo", "Akbar Rahmawati", "Aldi Nabila", "Agung Islamadina", "Ahmad Astuti", "Akbar Sulistyowati", "Aldi Natalia", "Akmal Basri", "Afif Suharto", "Aditya Azani",
    "Aldi Prasetyo", "Akbar Anam", "Agung Chairunnisa", "Aditya Wibowo", "Agus Budiman", "Akmal Daulay", "Aldo Mutiara", "Aditya Wardana", "Afif Oktaviani", "Akmal Winata",
    "Alfian Sudarsono", "Aditya Umar", "Afif Sutrisno", "Agung Tanoto", "Aldo Anggraini", "Aditya Marwah", "Afif Lestari", "Agung Rahayu", "Aldo Efendi", "Agus Dhani",
    "Aji Umar", "Akmal Siregar", "Aldo Supriyadi", "Ahmad Nugroho", "Afif Azzahra", "Aditya Anggi", "Aldo Bakri", "Aldi Ulfah", "Agus Handayani", "Akbar Suwandi",
    "Aldo Anggi", "Ahmad Permata", "Aji Firdaus", "Akbar Perdana", "Aldo Mubarak", "Aldi Setyawati", "Akmal Haryadi", "Aditya Sulistyowati", "Aldo Fadhilah", "Agus Gunawan",
    "Akbar Haryadi", "Aditya Nurjanah", "Aldo Dhani", "Akmal Putri", "Agus Bakri", "Ahmad Yuliana", "Aldo Umar", "Akmal Purnomo", "Agus Christina", "Agung Alwi",
    "Aldo Rahman", "Akmal Handayani", "Ahmad Rachmawati", "Agus Chairunnisa", "Aditya Christina", "Akbar Susanto", "Aldo Haryanto", "Agung Fadhilah", "Aji Salsabila", "Aditya Kurniawan",
    "Aldo Safitri", "Agung Pangabean", "Agus Haryanto", "Akmal Utami", "Aji Sinulingga", "Agung Basri", "Akbar Wibowo", "Ahmad Setiawan", "Akmal Salim", "Agung Siregar",
    "Aji Munandar", "Ahmad Hartono", "Aldo Maulana", "Agung Pratama", "Akmal Harjono", "Aditya Munandar", "Aji Triyono", "Agung Ardiansyah", "Aldi Dhani", "Akmal Suwandi",
    "Akbar Azalia", "Aditya Anam", "Aldi Alvia", "Akmal Bayu", "Akbar Hermawan", "Agung Arifin", "Aldi Rusady", "Aldo Azzahra", "Akmal Yunita", "Agung Kamil",
    "Aldi Suryadi", "Aldo Louisa", "Akmal Latif", "Agung Mardiana", "Aldi Susanto", "Ahmad Ningrum", "Akmal Damayanti", "Agung Wahyudi", "Aldi Alamsyah", "Agus Ramadhan",
    "Aditya Bachtiar", "Agung Suwarno", "Akmal Melani", "Akbar Christina", "Afif Saraswati", "Aldo Sugiarto", "Aji Pricilla", "Akbar Purwati", "Ahmad Mardiana", "Afif Pertiwi",
    "Akmal Hutabarat", "Akbar Ardiansyah", "Ahmad Prameswari", "Afif Kusumawati", "Aldo Bayu", "Aldi Ardiansyah", "Akbar Gotik", "Ahmad Rahayu", "Aldo Nugraha", "Agus Marwah",
    "Akmal Rachmawati", "Ahmad Ramadhan", "Aldi Gunawan", "Agus Anggraini", "Akbar Triyono", "Ahmad Andini", "Aji Kurniasih", "Agung Salim", "Aditya Permata", "Agus Murti",
    "Aldi Kamila", "Agung Firmansyah", "Aditya Widiastuti", "Agus Mahendra", "Ahmad Setyawati", "Agung Sugiarto", "Aldi Irawan", "Akmal Alamsyah", "Ahmad Kusumawati", "Agung Ningrum",
    "Aldi Siregar", "Akmal Kartono", "Agus Wulandari", "Agung Azalia", "Aji Rusady", "Aditya Hasan", "Akbar Natalia", "Agung Ayuningtyas", "Aldi Haryanto", "Agus Maulida",
    "Ahmad Mulyadi", "Agung Oktaviani", "Aldo Sulastri", "Agus Bachtiar", "Ahmad Yunita", "Akmal Anam", "Aldo Tanoto", "Agus Kayam", "Ahmad Bachtiar", "Afif Karmila",
    "Aldo Priyanto", "Agus Santoso", "Ahmad Suharto", "Akbar Basri", "Agung Rahman", "Afif Amelia", "Ahmad Sutrisno", "Akbar Nugraha", "Akmal Irawan", "Aldo Ibrahim",
    "Afif Anggi", "Agung Suherman", "Akmal Marwah", "Aldi Kamal", "Agus Pertiwi", "Agung Santika", "Akmal Tsauri", "Aditya Rahma", "Aldi Mansur", "Agung Suryadi",
    "Agus Yunus", "Aditya Ruhiyan", "Aldi Wulandari", "Agung Purba", "Agus Purnomo", "Akmal Nabila", "Aldi Kartono", "Akbar Fauzan", "Aldo Natalia", "Afif Marwah",
    "Aldi Putra", "Akbar Sinulingga", "Agus Ibrahim", "Aji Wulandari", "Afif Mutiara", "Aldo Prameswari", "Akmal Arifin", "Agung Sudarsono", "Agus Mutiara", "Aldo Triyono",
    "Akmal Syahputra", "Ahmad Marlina", "Agung Gunawan", "Aldi Basri", "Akmal Nugraha", "Akbar Yuliana", "Ahmad Huda", "Aldi Khoirunnisa", "Afif Ismail", "Agung Yuliana",
    "Akbar Syah", "Ahmad Irawan", "Akmal Azalia", "Agung Kartono", "Akbar Khoirunnisa", "Ahmad Fauzi", "Agus Kusuma", "Agung Supriyadi", "Aldo Zulkifli", "Agung Mulyadi"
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

    function flushNikenSandraJaehan() {
      if (pendingNiken) {
        result.push(pendingNiken);
        pendingNiken = null;
      }
      if (pendingSandra) {
        result.push(pendingSandra);
        pendingSandra = null;
      }
      if (!reactionInserted) {
        result.push(jaehanReactionToSandraNiken);
        reactionInserted = true;
      }
    }

    for (const item of cleaned) {
      if (item.isNiken) {
        pendingNiken = item;
        if (pendingNiken && pendingSandra && !reactionInserted) {
          flushNikenSandraJaehan();
        }
        continue;
      }

      if (item.isSandra) {
        pendingSandra = item;
        if (pendingNiken && pendingSandra && !reactionInserted) {
          flushNikenSandraJaehan();
        }
        continue;
      }

      result.push(item);
    }

    if (pendingNiken || pendingSandra) {
      flushNikenSandraJaehan();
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
