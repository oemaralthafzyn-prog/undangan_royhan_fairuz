(function initWeddingWishes() {
  "use strict";
  const WEDDING_WISHES_DATA =  [
    // --- ROY_THANKS_PRAYER_WISHES ---
    {
      id: "wish-custom-001",
      name: "Rizky Hakim",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "ROY_THANKS_PRAYER_WISHES",
      text: "Makasih banyak ya Roy, dulu sempat ngasih ide usaha jitu pas lagi buntu dan bikin arahnya langsung kebuka. Semoga Allah selalu melancarkan urusanmu, melapangkan rezekimu, dan menjagamu ke mana pun melangkah."
    },
    {
      id: "wish-custom-002",
      name: "Arif Budiman",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "ROY_THANKS_PRAYER_WISHES",
      text: "Makasih ya Roy atas dukungan modal dan kepercayaannya dulu—nggak semua orang mau bantu di saat genting kayak gitu. Sukses terus buat kamu, semoga selalu diberi kesehatan, ketenangan hati, dan keberkahan di setiap langkah."
    },
    {
      id: "wish-custom-003",
      name: "Bagus Triyono",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "ROY_THANKS_PRAYER_WISHES",
      text: "Padahal waktu itu kita belum lama kenal, tapi makasih banget ya Roy udah mau ngeluarin waktu buat ngarahin langkahku. Semoga segala kebaikanmu dibalas Allah dengan rezeki yang luas dan kehidupan yang penuh berkah."
    },
    {
      id: "wish-custom-004",
      name: "Dicky Kurnia",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "ROY_THANKS_PRAYER_WISHES",
      text: "Makasih banyak Roy udah sabar bantuin belajar dan ngejelasin hal-hal yang tadinya bikin pusing sampai paham. Semoga langkahmu ke depan makin mantap, dimudahkan segala rencana baiknya, dan selalu dalam lindungan-Nya."
    },
    {
      id: "wish-custom-005",
      name: "Fajar Nugroho",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "ROY_THANKS_PRAYER_WISHES",
      text: "Makasih ya Roy atas arahan dan dorongannya yang bikin banyak hal jadi lebih terarah dan ringan. Semoga Allah karuniakan keteguhan hati, kebahagiaan, dan keberkahan yang terus mengalir buat kamu dan Fairuz."
    },

    // --- FAY_THANKS_PRAYER_WISHES ---
    {
      id: "wish-custom-006",
      name: "Aisyah Zahra",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "FAY_THANKS_PRAYER_WISHES",
      text: "Makasih banyak ya Kak Fay, dulu udah sabar ngajarin ngaji privat pelan-pelan dari iqra sampai ngaji lancar. Semoga Allah Subhanahu wa Ta'ala senantiasa melimpahkan rahmat, taufiq, dan hidayah-Nya kepada Kak Fay, menenangkan hati Kak Fay dalam setiap keadaan, serta menjadikan setiap huruf dan ilmu yang pernah diajarkan menjadi amal jariyah dan keberkahan yang terus mengalir."
    },
    {
      id: "wish-custom-007",
      name: "Salma Kamila",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "FAY_THANKS_PRAYER_WISHES",
      text: "Makasih ya Kak Fay atas waktu, kesabaran, dan bimbingannya selama ngaji privat dulu. Semoga Allah SWT menjaga Kak Fay dalam lindungan-Nya, mengokohkan iman dan ketakwaan Kak Fay, melapangkan jalan kebaikan di rumah tangga yang baru, serta mengabulkan doa-doa terbaik Kak Fay dengan cara yang paling indah."
    },

    // --- OFFICE_AND_SUPERVISOR_WISHES ---
    {
      id: "wish-custom-008",
      name: "Rizky Pratama",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OFFICE_AND_SUPERVISOR_WISHES",
      text: "Boskuuu akhirnya sah juga! Di kantor biasanya ngebut ngejar jadwal, nah sekarang ngebut ke pelaminan bareng Fairuz. Sehat dan langgeng terus ya Bos!"
    },
    {
      id: "wish-custom-009",
      name: "Bpk. Hendra Wijaya (Supervisor)",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OFFICE_AND_SUPERVISOR_WISHES",
      text: "Wah akhirnya jadi saksi juga nih! Jujur ikutan penasaran pernikahan orang Pakistan gimana nih nuansanya—pasti meriah dan hangat. Selamat ya Royhan dan Fairuz, semoga sakinah mawaddah warahmah."
    },
    {
      id: "wish-custom-010",
      name: "Siti Rahmawati",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OFFICE_AND_SUPERVISOR_WISHES",
      text: "Ikut terharu ngelihat Royhan melangkah ke jenjang pernikahan. Tim kantor ikut mendoakan semoga rumah tangga Roy dan Fairuz selalu penuh keberkahan dan saling menguatkan."
    },
    {
      id: "wish-custom-011",
      name: "Dimas Anggara",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OFFICE_AND_SUPERVISOR_WISHES",
      text: "Boskuuu, besok-besok kalau lagi bahas rencana kerja jangan lupa izin dulu ke istri ya Bos, hehe. Lancar sampai hari H di Malang!"
    },
    {
      id: "wish-custom-012",
      name: "Ibu Ratna Sari (Supervisor)",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OFFICE_AND_SUPERVISOR_WISHES",
      text: "Akhirnya jadi saksi nikah anak buah sendiri juga nih! Sambil penasaran pernikahan orang Pakistan gimana sih adat dan suasananya—semoga acaranya lancar dan rumahnya adem ayem ya Roy & Fay."
    },

    // --- JAKARTA_LU_GUE_WISHES ---
    {
      id: "wish-custom-013",
      name: "Kevin Saputra",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "JAKARTA_LU_GUE_WISHES",
      text: "Gokil sih lu Roy, tau-tau udah mau akad aja! Anak cabang Jakarta ikut ngerayain dari jauh, awas lu lupa ngabarin pas main ke JKT lagi."
    },
    {
      id: "wish-custom-014",
      name: "Nadya Putri",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "JAKARTA_LU_GUE_WISHES",
      text: "Ikut seneng banget liat lu akhirnya nemu yang pas, Roy. Semoga lu sama Fairuz makin solid, saling jaga, dan selalu dikasih rezeki yang berkah."
    },
    {
      id: "wish-custom-015",
      name: "Bimo Aditya",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "JAKARTA_LU_GUE_WISHES",
      text: "Congrats ya bro! Gue sama anak-anak Jakarta udah siap gas doa bareng, pokoknya lu jangan tegang pas ijab, tarik napas aja dulu."
    },
    {
      id: "wish-custom-016",
      name: "Tari Kusuma",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "JAKARTA_LU_GUE_WISHES",
      text: "Turut bahagia banget buat lu dan Fairuz! Semoga rumah tangga kalian isinya adem, ngobrolnya nyambung terus, dan nggak kehabisan alasan buat saling sayang."
    },
    {
      id: "wish-custom-017",
      name: "Aldo Ramadhan",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "JAKARTA_LU_GUE_WISHES",
      text: "Wihh akhirnya gue keduluan juga sama lu Roy! Sukses terus buat acara di Malang, ditunggu cerita seru lu sama Fairuz pas ketemu di kantor Jakarta."
    },

    // --- JAVANESE_DIALECT_WISHES ---
    {
      id: "wish-custom-018",
      name: "Cak Yanto",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "JAVANESE_DIALECT_WISHES",
      text: "Mugi-mugi diparingi lancar kabeh tekan dina H, Royhan lan Fairuz. Sing rukun, ayem tentrem, lan saling njaga nganti tuwek yo rek."
    },
    {
      id: "wish-custom-019",
      name: "Mbak Luluk",
      badge: "Keluarga",
      category: "keluarga",
      stream: "initial",
      sourceGroup: "JAVANESE_DIALECT_WISHES",
      text: "Alhamdulillah wis gathuk tenan iki, mugi-mugi dadi keluarga sakinah mawaddah warahmah. Sing sabar lan ngemong yo mas, mugi tansah pinaringan berkah."
    },
    {
      id: "wish-custom-020",
      name: "Mas Bayu",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "JAVANESE_DIALECT_WISHES",
      text: "Waduh manteb tenan iki, nang Malang pisan acarane! Ojo lali mangan sek sadurunge akad ben ora ndredeg, mugi lancar pol yo!"
    },
    {
      id: "wish-custom-021",
      name: "Bu Endang",
      badge: "Keluarga",
      category: "keluarga",
      stream: "initial",
      sourceGroup: "JAVANESE_DIALECT_WISHES",
      text: "Nderek bungah sanget nggih Nak Royhan lan Fairuz. Mugi Gusti Allah paring kabagyan, kesehatan, lan rezeki sing barokah kangge bebrayan anyar."
    },
    {
      id: "wish-custom-022",
      name: "Ari Wibowo",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "JAVANESE_DIALECT_WISHES",
      text: "Suwun wis dadi kanca sing apik selama iki, Roy. Mugi-mugi omah-omahmu karo Fairuz tansah tentrem lan adoh saking rubeda."
    },

    // --- OVERSEAS_TRAVEL_ENGLISH_WISHES ---
    {
      id: "wish-custom-023",
      name: "Liam Bennett",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "I am so grateful to have met Roy through our overseas travel work—his calm coordination and genuine kindness made every trip smoother. Wishing Royhan and Fairuz a lifetime of peace and happiness."
    },
    {
      id: "wish-custom-024",
      name: "Noah Miller",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "So grateful to know Roy from our international travel projects! Always steady under pressure and generous with help. Warmest blessings to Royhan and Fairuz."
    },
    {
      id: "wish-custom-025",
      name: "Oliver Hayes",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Grateful to have worked with Roy on foreign travel routes—Fairuz, if Roy starts checking itineraries and schedules in his sleep, just tell him the flight is already on time!"
    },
    {
      id: "wish-custom-026",
      name: "Ethan Brooks",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Knowing Roy through overseas travel work has truly been a blessing. May Allah fill Royhan and Fairuz's home with barakah, harmony, and lasting joy."
    },
    {
      id: "wish-custom-027",
      name: "Sophia Carter",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "I feel deeply grateful to know Roy from our overseas travel collaborations. Wishing Royhan and Fairuz endless warmth, mutual respect, and grace in every season."
    },
    {
      id: "wish-custom-028",
      name: "Chloe Foster",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Grateful for every overseas travel coordination with Roy! Just a friendly reminder to Roy and Fay: married life is a journey to enjoy, not a tight transfer window."
    },
    {
      id: "wish-custom-029",
      name: "Hannah Reid",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "So grateful to have crossed paths with Roy through international travel work—such a thoughtful colleague. Sending heartfelt prayers for Royhan and Fairuz."
    },
    {
      id: "wish-custom-030",
      name: "Lucas Morgan",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Grateful for all the overseas travel teamwork with Roy! Wishing you both smooth sailing ahead with plenty of laughs along the way."
    },
    {
      id: "wish-custom-031",
      name: "Maya Patel",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Truly grateful to know Roy through our foreign travel connections. May Royhan and Fairuz be blessed with serenity, wisdom, and deep affection."
    },
    {
      id: "wish-custom-032",
      name: "Daniel Vance",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Grateful to know Roy from our international travel work—cheers to Royhan and Fairuz on this big day, wishing you comfort and joy wherever life takes you!"
    },
    {
      id: "wish-custom-033",
      name: "Grace Mitchell",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "I'm so grateful to know Roy through our overseas travel work—his patience and care stood out every single time. Wishing Royhan and Fairuz a truly blessed marriage."
    },
    {
      id: "wish-custom-034",
      name: "Caleb Turner",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "OVERSEAS_TRAVEL_ENGLISH_WISHES",
      text: "Grateful for working with Roy on overseas travel—now Roy has a lifelong co-pilot in Fairuz. Congratulations to you both!"
    },

    // --- FAMILY_AND_CLOSE_FRIENDS ---
    {
      id: "wish-custom-035",
      name: "Camelia",
      badge: "Keluarga",
      category: "keluarga",
      stream: "initial",
      sourceGroup: "FAMILY_AND_CLOSE_FRIENDS",
      text: "Akhirnya ya Abaang sama Kak Faay! Dari dulu lihat Abaang naik turun sendiri, sekarang udah nemu rumah pulang yang pas bangeet bangeet..my princess Kak Faaya, titip Abaangku yang bawel dan gemoy ini ya, kemaren lihat kalian di acara lamaran udah banyak yang bilang cocok banget udah kaya pasangan Sorgaa,semoga sampai surga kalian!!."
    },
    {
      id: "wish-custom-036",
      name: "Jihan and Family",
      badge: "Keluarga",
      category: "keluarga",
      stream: "initial",
      sourceGroup: "FAMILY_AND_CLOSE_FRIENDS",
      text: "Barakallahu lakuma ya Bang Royhan dan Fay! Semoga sakinah, mawaddah, warahmah selalu. Kami sekeluarga mendoakan yang terbaik dan siap hadir meramaikan hari bahagia di Malang!"
    },
    {
      id: "wish-custom-037",
      name: "Om Farhan & Keluarga",
      badge: "Keluarga",
      category: "keluarga",
      stream: "initial",
      sourceGroup: "FAMILY_AND_CLOSE_FRIENDS",
      text: "Om bangga sm kamu Roy 🥺 Alhamdulillah akhirnyaaa om bisa lihat kamu nikah ini.. Semoga jadi imam yang sabar, bijak, dan membahagiakan Fairuz seumur hidup, Fairuz yakin yah percaya sama om kamu ga salah nikahi orang mungkin kamu beruntung dapat dia..luarbiasa ini anak 1 selalu bikin orang geleng kepala hhaha.."
    },

    // --- COMMUNITY_AND_PENGAJIAN ---
    {
      id: "wish-custom-038",
      name: "Surabaya Mengaji",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "COMMUNITY_AND_PENGAJIAN",
      arabic: "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      text: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Dari Surabaya Mengaji, kami mendoakan Royhan Omar Althaf dan Fairuz Aulia Humaira menjadi keluarga yang kokoh di atas ilmu, taqwa, dan saling menuntun ke surga."
    },
    {
      id: "wish-custom-039",
      name: "Malang Mengaji",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "COMMUNITY_AND_PENGAJIAN",
      arabic: "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِهِمَا وَأَصْلِحْ ذَاتَ بَيْنِهِمَا",
      text: "Allahumma allif baina qulubihima wa ashlih dzata bainihima. Selamat menempuh hidup baru di Bumi Arema, Malang Mengaji turut mendoakan rumah tangga Roy & Fay penuh sakinah, mawaddah, warahmah, serta keberkahan rezeki."
    },

    // --- FRIENDS_BANTER ---
    {
      id: "wish-custom-040",
      name: "Bagas",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "FRIENDS_BANTER",
      text: "Waahwahwaaah mbaak hatii\" nii klo udh motoran aura farmingnya meluapluap dimaskerin aja mbak kalo dah nikah hahahahaaa🤭Peace✌🏼"
    },
    {
      id: "wish-custom-041",
      name: "Nisa",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "FRIENDS_BANTER",
      text: "Eeh Faaayruuz udaah benerran niih🤭🤭 Kemarin masih pada nebak-nebak, tau-tau udah nyebar undangan aja. Lancar-lancar sampai hari H ya kalian!"
    },
    {
      id: "wish-custom-042",
      name: "Dina",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "FRIENDS_BANTER",
      text: "Duduuuh inisih kaya nikahan Arabic atau Indiaa Atauu Malay yg manaaniii hehehe🤭✌🏼 Pokoknya yang penting undangan makan & doa restunya valid, gaskeun ke Malang!"
    },
    {
      id: "wish-custom-043",
      name: "Ayu",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "FRIENDS_BANTER",
      text: "Baang Roy jangan lupa nyanyiin buat dia juga ntar yaa di nikahaan ditungguuuu abaangkuh! Jangan grogi ya Bang, anggap aja lagi soundcheck depan pasukan!"
    },
    {
      id: "wish-custom-044",
      name: "Tasya",
      badge: "Becanda & Wanti-wanti",
      category: "becanda",
      stream: "initial",
      sourceGroup: "FRIENDS_BANTER",
      text: "Faaay jangan sampe kendoor kencangiin😂🤭🤭 Pegang komandonya yang solid ya Fay, biar kapal jalan lurus terus ke pelaminan dan seterusnya!"
    },

    // --- SPECIAL_REFLECTION ---
    {
      id: "wish-custom-045",
      name: "Jaehan",
      badge: "Haru & Doa",
      category: "haru",
      stream: "initial",
      sourceGroup: "SPECIAL_REFLECTION",
      text: "Jujur ngetik ini sambil senyum dan mata ikutan panas, Bang. Kita pernah ada di fase di mana rasanya semuanya berat dan penuh tanya, pernah jadi bagian terindah di masa lalu yang akhirnya belajar saling merelakan. Hari ini ngelihat Abang berdiri di titik ini, aku bangga banget sama Abang—bangga karena Abang nggak berhenti bertumbuh dan tetap milih jadi laki-laki yang baik. Tumbuhin cintamu di tempat yang bener ya, Bang. Aku yakin ini saatnya, dan semoga sama Fay, Abang nemuin rumah yang bikin hati tenang selamanya."
    }
  ];
      {
  "meta": {
    "title": "Royhan & Fairuz Wedding Wishes",
    "version": "2.1.0",
    "updated_at": "2026-12-12",
    "total_wishes": 2098,
    "initial_render_count": 1257,
    "live_stream_count": 841,
    "special_wishes_count": 12,
    "initial_extra_count": 1245,
    "duplicate_names_count": 0,
    "repeated_sentences_count": 0,
    "looping_sentences": false
  },
  "initial_wishes": [
    {
      "id": "wish-0001",
      "name": "Jaehan Wahyu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isJaehanReaction": true,
      "text": "Ehh itu siapaa tolong kondisikan dong jangan komen aneh\" disini ini untuk ucapan ya bukan kolom komentar netizen @Sandra, @Niken"
    },
    {
      "id": "wish-0002",
      "name": "Sandra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isSandra": true,
      "text": "Yaah telat eh, telat keduluan deh. Mbak Fairuz selamat yah,, aku hanyalah temen si buat Bang Roy..sayangnya aku ga dibukain pintu huhu"
    },
    {
      "id": "wish-0003",
      "name": "Niken",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isNiken": true,
      "text": "Nggak nyangka beneran ditinggal nikah duluan sama lu, Roy... padahal selama jadi temen deket, rasa sayang ini udah lama ke-simpen di hati. Selamat ya Roy, semoga lu beneran bahagia."
    },
    {
      "id": "wish-0004",
      "name": "Rizky Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Makasih banyak ya Roy, dulu sempat ngasih ide usaha jitu pas lagi buntu dan bikin arahnya langsung kebuka. Semoga Allah selalu melancarkan urusanmu, melapangkan rezekimu, dan menjagamu ke mana pun melangkah."
    },
    {
      "id": "wish-0005",
      "name": "Arif Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga yang dibangun penuh sakinah, mawaddah, dan rahmah."
    },
    {
      "id": "wish-0006",
      "name": "Naufal Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Baang Roy jangan lupa nyanyiin buat dia juga ntar yaa di nikahaan ditungguuuu abaangkuh! Jangan grogi ya Bang, anggap aja lagi soundcheck depan pasukan!"
    },
    {
      "id": "wish-0007",
      "name": "Tasya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Faaay jangan sampe kendoor kencangiin 😉🫶 Pegang komandonya yang solid ya Fay, biar kapal jalan lurus terus ke pelaminan dan seterusnya!"
    },
    {
      "id": "wish-0008",
      "name": "Jaehan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Jujur ngetik ini sambil senyum dan mata ikutan panas, Bang. Kita pernah ada di fase di mana rasanya semuanya berat dan penuh tanya, pernah jadi bagian terindah di masa lalu yang akhirnya belajar saling merelakan. Hari ini ngelihat Abang berdiri di titik ini, aku bangga banget sama Abang-bangga karena Abang nggak berhenti bertumbuh dan tetap milih jadi laki-laki yang baik. Tumbuhin cintamu di tempat yang bener ya, Bang. Aku yakin ini saatnya, dan semoga sama Fay, Abang nemuin rumah yang bikin hati tenang selamanya."
    },
    {
      "id": "wish-0009",
      "name": "Rizky Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Boskuuu akhirnya sah juga! Di kantor biasanya ngebut ngejar jadwal, nah sekarang ngebut ke pelaminan bareng Fairuz. Sehat dan langgeng terus ya Bos!"
    },
    {
      "id": "wish-0010",
      "name": "Bpk. Hendra Wijaya (Supervisor)",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Wah akhirnya jadi saksi juga nih! Jujur ikutan penasaran pernikahan orang Pakistan gimana nih nuansanya-pasti meriah dan hangat. Selamat ya Royhan dan Fairuz, semoga sakinah mawaddah warahmah."
    },
    {
      "id": "wish-0011",
      "name": "Siti Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut terharu ngelihat Royhan melangkah ke jenjang pernikahan. Tim kantor ikut mendoakan semoga rumah tangga Roy dan Fairuz selalu penuh keberkahan dan saling menguatkan."
    },
    {
      "id": "wish-0012",
      "name": "Dimas Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz! Semoga makin solid ke depannya, nggak cuma kompak pas nyusun rencana, tapi juga kompak pas ngadepin drama kecil sehari-hari."
    },
    {
      "id": "wish-0013",
      "name": "Aditya Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0014",
      "name": "Permana Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0015",
      "name": "Gunawan Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0016",
      "name": "Ulfa Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0017",
      "name": "Wijaya Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0018",
      "name": "Hilda Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0019",
      "name": "Risma Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0020",
      "name": "Kurnia Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0021",
      "name": "Daffa Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0022",
      "name": "Setiawan Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0023",
      "name": "Zaki Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0024",
      "name": "Imam Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0025",
      "name": "Intan Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0026",
      "name": "Gita Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0027",
      "name": "Zahra Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0028",
      "name": "Ardi Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0029",
      "name": "Cahya Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0030",
      "name": "Dicko Khairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0031",
      "name": "Rudi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0032",
      "name": "Fauzi Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0033",
      "name": "Tio Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0034",
      "name": "Endah Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0035",
      "name": "Andika Fauzi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0036",
      "name": "Dwi Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0037",
      "name": "Desi Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0038",
      "name": "Putra Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0039",
      "name": "Iman Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0040",
      "name": "Dwi Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0041",
      "name": "Deni Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0042",
      "name": "Pandu Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0043",
      "name": "Yudha Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0044",
      "name": "Sari Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0045",
      "name": "Dina Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0046",
      "name": "Eko Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0047",
      "name": "Ibnu Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0048",
      "name": "Ardi Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0049",
      "name": "Satria Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0050",
      "name": "Diana Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0051",
      "name": "Irfan Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0052",
      "name": "Bambang Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0053",
      "name": "Gunawan Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0054",
      "name": "Panji Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0055",
      "name": "Mega Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0056",
      "name": "Nia Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0057",
      "name": "Doni Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0058",
      "name": "Rahma Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0059",
      "name": "Wisnu Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0060",
      "name": "Tiara Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0061",
      "name": "Erwin Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0062",
      "name": "Iman Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0063",
      "name": "Bima Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0064",
      "name": "Anisa Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0065",
      "name": "Intan Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0066",
      "name": "Dewi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0067",
      "name": "Kurnia Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0068",
      "name": "Rachmat Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0069",
      "name": "Ferry Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0070",
      "name": "Ratna Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0071",
      "name": "Bambang Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0072",
      "name": "Ridho Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0073",
      "name": "Bintang Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0074",
      "name": "Bella Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0075",
      "name": "Sulaiman Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0076",
      "name": "Raka Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0077",
      "name": "Indah Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0078",
      "name": "Amalia Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0079",
      "name": "Candra Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0080",
      "name": "Fikri Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0081",
      "name": "Andika Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0082",
      "name": "Taufik Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0083",
      "name": "Deni Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0084",
      "name": "Iqbal Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0085",
      "name": "Luthfi Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0086",
      "name": "Devi Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0087",
      "name": "Alvin Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0088",
      "name": "Siska Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0089",
      "name": "Herman Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0090",
      "name": "Fitri Saefulloh",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0091",
      "name": "Irma Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0092",
      "name": "Iqbal Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0093",
      "name": "Eko Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0094",
      "name": "Syahrul Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0095",
      "name": "Eko Saefulloh",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0096",
      "name": "Maya Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0097",
      "name": "Novita Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0098",
      "name": "Desi Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0099",
      "name": "Dani Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0100",
      "name": "Sabrina Susanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0101",
      "name": "Rizka Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0102",
      "name": "Ferry Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0103",
      "name": "Ridwan Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0104",
      "name": "Hafiz Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0105",
      "name": "Darma Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0106",
      "name": "Amalia Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0107",
      "name": "Satria Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0108",
      "name": "Widi Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0109",
      "name": "Hilda Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0110",
      "name": "Siti Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0111",
      "name": "Doni Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0112",
      "name": "Rahmat Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0113",
      "name": "Siti Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0114",
      "name": "Satria Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0115",
      "name": "Desi Hermawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0116",
      "name": "Bagus Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0117",
      "name": "Safira Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0118",
      "name": "Devi Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0119",
      "name": "Farhan Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0120",
      "name": "Mulyadi Maulana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0121",
      "name": "Diana Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0122",
      "name": "Dini Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0123",
      "name": "Kurnia Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0124",
      "name": "Nia Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0125",
      "name": "Chandra Indrawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0126",
      "name": "Hendra Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0127",
      "name": "Winda Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0128",
      "name": "Gilang Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0129",
      "name": "Naufal Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0130",
      "name": "Dicky Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0131",
      "name": "Ihsan Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0132",
      "name": "Hadi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0133",
      "name": "Irma Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0134",
      "name": "Rosa Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0135",
      "name": "Ahmad Saefulloh",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0136",
      "name": "Sulaiman Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0137",
      "name": "Muhamad Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0138",
      "name": "Wijaya Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0139",
      "name": "Satria Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0140",
      "name": "Dina Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0141",
      "name": "Gunawan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0142",
      "name": "Alif Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0143",
      "name": "Siska Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0144",
      "name": "Miftah Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0145",
      "name": "Citra Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0146",
      "name": "Suci Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0147",
      "name": "Dedi Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0148",
      "name": "Fajar Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0149",
      "name": "Putri Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0150",
      "name": "Setiawan Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0151",
      "name": "Bayu Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0152",
      "name": "Dinda Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0153",
      "name": "Ibnu Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0154",
      "name": "Nur Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0155",
      "name": "Siska Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0156",
      "name": "Putri Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0157",
      "name": "Qori Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0158",
      "name": "Ryan Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0159",
      "name": "Nisa Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0160",
      "name": "Mahmud Wibowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0161",
      "name": "Rizki Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0162",
      "name": "Arya Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0163",
      "name": "Darma Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0164",
      "name": "Dina Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0165",
      "name": "Rifki Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0166",
      "name": "Wawan Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0167",
      "name": "Vina Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0168",
      "name": "Naufal Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0169",
      "name": "Septian Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0170",
      "name": "Tio Kurniawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0171",
      "name": "Dedi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0172",
      "name": "Elsa Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0173",
      "name": "Rahma Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0174",
      "name": "Riska Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0175",
      "name": "Susilo Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0176",
      "name": "Bagus Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0177",
      "name": "Dian Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0178",
      "name": "Syarif Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0179",
      "name": "Tono Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0180",
      "name": "Devi Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0181",
      "name": "Firman Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0182",
      "name": "Panji Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0183",
      "name": "Hanif Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0184",
      "name": "Surya Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0185",
      "name": "Wisnu Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0186",
      "name": "Aditya Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0187",
      "name": "Laila Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0188",
      "name": "Nanda Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0189",
      "name": "Widya Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0190",
      "name": "Aulia Hermawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0191",
      "name": "Irwan Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0192",
      "name": "Fitri Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0193",
      "name": "Taufik Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0194",
      "name": "Nadia Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0195",
      "name": "Irwan Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0196",
      "name": "Tiara Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0197",
      "name": "Tari Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0198",
      "name": "Aulia Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0199",
      "name": "Irfan Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0200",
      "name": "Intan Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0201",
      "name": "Joko Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0202",
      "name": "Febri Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0203",
      "name": "Astri Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0204",
      "name": "Bima Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0205",
      "name": "Widi Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0206",
      "name": "Galih Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0207",
      "name": "Umar Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0208",
      "name": "Eri Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0209",
      "name": "Ratna Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0210",
      "name": "Dedi Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0211",
      "name": "Fatimah Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0212",
      "name": "Wildan Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0213",
      "name": "Muhammad Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0214",
      "name": "Candra Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0215",
      "name": "Bagas Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0216",
      "name": "Ihsan Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0217",
      "name": "Linda Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0218",
      "name": "Sari Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0219",
      "name": "Bambang Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0220",
      "name": "Utami Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0221",
      "name": "Ayu Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0222",
      "name": "Husna Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0223",
      "name": "Febri Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0224",
      "name": "Salma Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0225",
      "name": "Ahmad Indrawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0226",
      "name": "Riyan Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0227",
      "name": "Utami Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0228",
      "name": "Permana Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0229",
      "name": "Cahya Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0230",
      "name": "Gunawan Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0231",
      "name": "Rifki Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0232",
      "name": "Doni Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0233",
      "name": "Sugeng Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0234",
      "name": "Pratama Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0235",
      "name": "Erik Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0236",
      "name": "Nia Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0237",
      "name": "Yoga Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0238",
      "name": "Laila Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0239",
      "name": "Kiki Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0240",
      "name": "Surya Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0241",
      "name": "Bambang Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0242",
      "name": "Dian Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0243",
      "name": "Arya Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0244",
      "name": "Rachmat Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0245",
      "name": "Rahma Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0246",
      "name": "Zulfikar Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0247",
      "name": "Slamet Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0248",
      "name": "Rachmat Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0249",
      "name": "Qori Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0250",
      "name": "Wahyu Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0251",
      "name": "Chandra Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0252",
      "name": "Siti Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0253",
      "name": "Rizal Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0254",
      "name": "Deni Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0255",
      "name": "Muhamad Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0256",
      "name": "Ikhsan Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0257",
      "name": "Zahra Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0258",
      "name": "Astri Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0259",
      "name": "Nurul Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0260",
      "name": "Sari Maharani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0261",
      "name": "Zahra Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0262",
      "name": "Dina Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0263",
      "name": "Safira Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0264",
      "name": "Novi Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0265",
      "name": "Rifki Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0266",
      "name": "Doni Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0267",
      "name": "Yuni Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0268",
      "name": "Febri Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0269",
      "name": "Deni Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0270",
      "name": "Susanti Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0271",
      "name": "Rama Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0272",
      "name": "Vina Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0273",
      "name": "Suharto Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0274",
      "name": "Doni Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0275",
      "name": "Febri Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0276",
      "name": "Husna Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0277",
      "name": "Aris Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0278",
      "name": "Rudi Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0279",
      "name": "Nurul Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0280",
      "name": "Wahyu Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0281",
      "name": "Intan Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0282",
      "name": "Rizki Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0283",
      "name": "Rosita Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0284",
      "name": "Ridho Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0285",
      "name": "Hadi Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0286",
      "name": "Alif Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0287",
      "name": "Yani Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0288",
      "name": "Bagas Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0289",
      "name": "Ismail Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0290",
      "name": "Novita Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0291",
      "name": "Fauzan Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0292",
      "name": "Taufik Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0293",
      "name": "Firman Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0294",
      "name": "Agung Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0295",
      "name": "Ricki Nugroho",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0296",
      "name": "Hilda Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0297",
      "name": "Novita Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0298",
      "name": "Ikhsan Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0299",
      "name": "Hendra Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0300",
      "name": "Mulyadi Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0301",
      "name": "Teguh Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0302",
      "name": "Rayhan Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0303",
      "name": "Bambang Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0304",
      "name": "Miftah Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0305",
      "name": "Mega Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0306",
      "name": "Saputra Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0307",
      "name": "Yohanes Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0308",
      "name": "Gunawan Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0309",
      "name": "Tono Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0310",
      "name": "Siti Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0311",
      "name": "Nurul Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0312",
      "name": "Ilham Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0313",
      "name": "Surya Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0314",
      "name": "Slamet Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0315",
      "name": "Oki Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0316",
      "name": "Tono Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0317",
      "name": "Sabrina Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0318",
      "name": "Diana Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0319",
      "name": "Putri Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0320",
      "name": "Anisa Maharani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0321",
      "name": "Lina Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0322",
      "name": "Dwi Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0323",
      "name": "Bambang Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0324",
      "name": "Ihsan Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0325",
      "name": "Erwin Indrawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0326",
      "name": "Raka Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0327",
      "name": "Suci Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0328",
      "name": "Rafi Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0329",
      "name": "Riska Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0330",
      "name": "Darma Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0331",
      "name": "Devi Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0332",
      "name": "Rosita Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0333",
      "name": "Nabila Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0334",
      "name": "Laras Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0335",
      "name": "Aris Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0336",
      "name": "Desi Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0337",
      "name": "Nita Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0338",
      "name": "Safira Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0339",
      "name": "Zahra Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0340",
      "name": "Teguh Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0341",
      "name": "Dina Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0342",
      "name": "Miftah Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0343",
      "name": "Novi Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0344",
      "name": "Hadi Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0345",
      "name": "Hana Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0346",
      "name": "Ihsan Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0347",
      "name": "Heri Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0348",
      "name": "Astri Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0349",
      "name": "Robby Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0350",
      "name": "Wawan Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0351",
      "name": "Permana Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0352",
      "name": "Tio Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0353",
      "name": "Kurnia Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0354",
      "name": "Amanda Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0355",
      "name": "Bayu Nasution",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0356",
      "name": "Iman Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0357",
      "name": "Elsa Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0358",
      "name": "Rizki Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0359",
      "name": "Surya Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0360",
      "name": "Yudha Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0361",
      "name": "Hafiz Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0362",
      "name": "Aris Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0363",
      "name": "Eka Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0364",
      "name": "Eri Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0365",
      "name": "Cahya Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0366",
      "name": "Oki Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0367",
      "name": "Lia Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0368",
      "name": "Rika Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0369",
      "name": "Imam Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0370",
      "name": "Slamet Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0371",
      "name": "Oktavia Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0372",
      "name": "Rayhan Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0373",
      "name": "Panji Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0374",
      "name": "Putri Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0375",
      "name": "Susilo Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0376",
      "name": "Tiara Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0377",
      "name": "Umar Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0378",
      "name": "Laras Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0379",
      "name": "Putri Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0380",
      "name": "Saputra Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0381",
      "name": "Zaki Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0382",
      "name": "Rosa Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0383",
      "name": "Citra Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0384",
      "name": "Citra Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0385",
      "name": "Pandu Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0386",
      "name": "Reza Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0387",
      "name": "Dicko Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0388",
      "name": "Zulfikar Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0389",
      "name": "Rizal Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0390",
      "name": "Gita Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0391",
      "name": "Riyan Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0392",
      "name": "Reza Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0393",
      "name": "Rafi Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0394",
      "name": "Iman Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0395",
      "name": "Alvin Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0396",
      "name": "Farhan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0397",
      "name": "Panji Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0398",
      "name": "Fitri Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0399",
      "name": "Zahra Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0400",
      "name": "Rifki Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0401",
      "name": "Zahra Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0402",
      "name": "Bagas Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0403",
      "name": "Husna Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0404",
      "name": "Suci Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0405",
      "name": "Rifki Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0406",
      "name": "Farhan Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0407",
      "name": "Slamet Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0408",
      "name": "Muhamad Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0409",
      "name": "Akbar Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0410",
      "name": "Linda Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0411",
      "name": "Farhan Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0412",
      "name": "Riza Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0413",
      "name": "Gunawan Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0414",
      "name": "Linda Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0415",
      "name": "Bagus Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0416",
      "name": "Syahrul Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0417",
      "name": "Dani Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0418",
      "name": "Oki Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0419",
      "name": "Teguh Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0420",
      "name": "Sulaiman Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0421",
      "name": "Imam Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0422",
      "name": "Wisnu Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0423",
      "name": "Santi Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0424",
      "name": "Cindy Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0425",
      "name": "Candra Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0426",
      "name": "Bagus Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0427",
      "name": "Bagas Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0428",
      "name": "Arya Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0429",
      "name": "Rini Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0430",
      "name": "Aditya Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0431",
      "name": "Reza Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0432",
      "name": "Dini Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0433",
      "name": "Arif Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0434",
      "name": "Fatimah Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0435",
      "name": "Kurnia Latief",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0436",
      "name": "Desi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0437",
      "name": "Rosa Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0438",
      "name": "Mira Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0439",
      "name": "Melati Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0440",
      "name": "Dwi Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0441",
      "name": "Rama Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0442",
      "name": "Bintang Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0443",
      "name": "Ibnu Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0444",
      "name": "Satria Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0445",
      "name": "Amanda Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0446",
      "name": "Nisa Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0447",
      "name": "Novita Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0448",
      "name": "Putri Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0449",
      "name": "Anton Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0450",
      "name": "Anisa Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0451",
      "name": "Bella Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0452",
      "name": "Darma Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0453",
      "name": "Desi Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0454",
      "name": "Tri Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0455",
      "name": "Ridwan Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0456",
      "name": "Risma Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0457",
      "name": "Dinda Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0458",
      "name": "Ahmad Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0459",
      "name": "Yudi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0460",
      "name": "Widya Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0461",
      "name": "Arif Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0462",
      "name": "Budi Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0463",
      "name": "Oki Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0464",
      "name": "Lia Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0465",
      "name": "Intan Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0466",
      "name": "Latifah Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0467",
      "name": "Febri Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0468",
      "name": "Dina Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0469",
      "name": "Ulfa Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0470",
      "name": "Farah Nasution",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0471",
      "name": "Taufik Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0472",
      "name": "Mira Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0473",
      "name": "Novi Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0474",
      "name": "Rachmat Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0475",
      "name": "Irma Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0476",
      "name": "Mira Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0477",
      "name": "Suci Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0478",
      "name": "Ratih Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0479",
      "name": "Rahmat Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0480",
      "name": "Ridho Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0481",
      "name": "Laila Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0482",
      "name": "Farid Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0483",
      "name": "Doni Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0484",
      "name": "Yudha Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0485",
      "name": "Rayhan Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0486",
      "name": "Rayhan Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0487",
      "name": "Fakhri Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0488",
      "name": "Amanda Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0489",
      "name": "Bayu Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0490",
      "name": "Melati Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0491",
      "name": "Ikhsan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0492",
      "name": "Yuli Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0493",
      "name": "Rika Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0494",
      "name": "Reza Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0495",
      "name": "Aris Fauzi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0496",
      "name": "Kevin Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0497",
      "name": "Irfan Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0498",
      "name": "Andika Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0499",
      "name": "Desi Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0500",
      "name": "Maya Nugroho",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0501",
      "name": "Heri Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0502",
      "name": "Susanti Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0503",
      "name": "Hadi Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0504",
      "name": "Riza Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0505",
      "name": "Yani Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0506",
      "name": "Susanti Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0507",
      "name": "Iqbal Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0508",
      "name": "Anton Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0509",
      "name": "Nugroho Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0510",
      "name": "Ulfa Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0511",
      "name": "Amanda Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0512",
      "name": "Yohanes Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0513",
      "name": "Setiawan Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0514",
      "name": "Amanda Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0515",
      "name": "Wulan Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0516",
      "name": "Novita Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0517",
      "name": "Wahyu Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0518",
      "name": "Rizki Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0519",
      "name": "Yuni Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0520",
      "name": "Deni Ardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0521",
      "name": "Dwi Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0522",
      "name": "Maya Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0523",
      "name": "Ibnu Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0524",
      "name": "Ratih Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0525",
      "name": "Rachmat Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0526",
      "name": "Wahyu Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0527",
      "name": "Febri Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0528",
      "name": "Vina Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0529",
      "name": "Nur Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0530",
      "name": "Shinta Maharani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0531",
      "name": "Ridwan Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0532",
      "name": "Sandi Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0533",
      "name": "Rahmat Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0534",
      "name": "Eri Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0535",
      "name": "Wildan Fauzi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0536",
      "name": "Nita Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0537",
      "name": "Siska Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0538",
      "name": "Kartika Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0539",
      "name": "Irwan Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0540",
      "name": "Rachmat Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0541",
      "name": "Oki Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0542",
      "name": "Rosita Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0543",
      "name": "Novi Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0544",
      "name": "Latifah Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0545",
      "name": "Risma Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0546",
      "name": "Putri Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0547",
      "name": "Roni Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0548",
      "name": "Gunawan Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0549",
      "name": "Sari Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0550",
      "name": "Rian Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0551",
      "name": "Fadhil Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0552",
      "name": "Risma Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0553",
      "name": "Rizki Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0554",
      "name": "Nanda Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0555",
      "name": "Yudi Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0556",
      "name": "Wawan Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0557",
      "name": "Darma Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0558",
      "name": "Surya Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0559",
      "name": "Raden Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0560",
      "name": "Alif Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0561",
      "name": "Rini Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0562",
      "name": "Ayu Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0563",
      "name": "Shinta Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0564",
      "name": "Shinta Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0565",
      "name": "Gita Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0566",
      "name": "Dedi Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0567",
      "name": "Dewi Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0568",
      "name": "Dicky Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0569",
      "name": "Nabila Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0570",
      "name": "Agung Ardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0571",
      "name": "Qori Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0572",
      "name": "Fakhri Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0573",
      "name": "Oktavia Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0574",
      "name": "Novi Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0575",
      "name": "Muhammad Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0576",
      "name": "Yuli Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0577",
      "name": "Widya Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0578",
      "name": "Anton Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0579",
      "name": "Syahputra Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0580",
      "name": "Dian Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0581",
      "name": "Bagus Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0582",
      "name": "Panji Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0583",
      "name": "Linda Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0584",
      "name": "Lina Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0585",
      "name": "Dian Permana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0586",
      "name": "Aisyah Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0587",
      "name": "Tiara Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0588",
      "name": "Citra Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0589",
      "name": "Sandi Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0590",
      "name": "Daffa Lestari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0591",
      "name": "Tari Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0592",
      "name": "Hanif Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0593",
      "name": "Saputra Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0594",
      "name": "Dicky Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0595",
      "name": "Yudi Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0596",
      "name": "Syahputra Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0597",
      "name": "Gita Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0598",
      "name": "Laras Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0599",
      "name": "Rosita Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0600",
      "name": "Risma Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0601",
      "name": "Yani Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0602",
      "name": "Zulfikar Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0603",
      "name": "Angga Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0604",
      "name": "Sari Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0605",
      "name": "Yoga Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0606",
      "name": "Ahmad Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0607",
      "name": "Ikhsan Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0608",
      "name": "Syahputra Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0609",
      "name": "Amalia Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0610",
      "name": "Yani Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0611",
      "name": "Indah Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0612",
      "name": "Mega Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0613",
      "name": "Umar Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0614",
      "name": "Utami Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0615",
      "name": "Rahma Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0616",
      "name": "Riska Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0617",
      "name": "Risma Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0618",
      "name": "Risma Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0619",
      "name": "Syarif Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0620",
      "name": "Naufal Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0621",
      "name": "Rayhan Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0622",
      "name": "Rachmat Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0623",
      "name": "Indah Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0624",
      "name": "Risma Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0625",
      "name": "Sri Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0626",
      "name": "Sabrina Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0627",
      "name": "Fatimah Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0628",
      "name": "Eko Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0629",
      "name": "Hana Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0630",
      "name": "Wulan Indrawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0631",
      "name": "Sabrina Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0632",
      "name": "Rahma Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0633",
      "name": "Bayu Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0634",
      "name": "Hafiz Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0635",
      "name": "Bambang Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0636",
      "name": "Winda Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0637",
      "name": "Anisa Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0638",
      "name": "Fikri Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0639",
      "name": "Galih Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0640",
      "name": "Anton Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0641",
      "name": "Ismail Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0642",
      "name": "Sandi Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0643",
      "name": "Ismail Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0644",
      "name": "Dini Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0645",
      "name": "Yusuf Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0646",
      "name": "Riska Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0647",
      "name": "Heri Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0648",
      "name": "Rina Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0649",
      "name": "Angga Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0650",
      "name": "Rio Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0651",
      "name": "Panji Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0652",
      "name": "Alif Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0653",
      "name": "Bintang Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0654",
      "name": "Alvin Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0655",
      "name": "Rizal Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0656",
      "name": "Latifah Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0657",
      "name": "Ryan Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0658",
      "name": "Latifah Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0659",
      "name": "Zainal Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0660",
      "name": "Galih Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0661",
      "name": "Dicky Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0662",
      "name": "Nugroho Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0663",
      "name": "Wijaya Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0664",
      "name": "Erik Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0665",
      "name": "Pratama Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0666",
      "name": "Syarif Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0667",
      "name": "Panji Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0668",
      "name": "Rama Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0669",
      "name": "Firman Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0670",
      "name": "Aisyah Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0671",
      "name": "Naufal Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0672",
      "name": "Aditya Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0673",
      "name": "Tono Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0674",
      "name": "Zainal Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0675",
      "name": "Laras Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0676",
      "name": "Riza Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0677",
      "name": "Alif Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0678",
      "name": "Endah Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0679",
      "name": "Miftah Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0680",
      "name": "Dicky Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0681",
      "name": "Wijaya Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0682",
      "name": "Hadi Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0683",
      "name": "Tri Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0684",
      "name": "Endah Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0685",
      "name": "Anisa Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0686",
      "name": "Cindy Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0687",
      "name": "Anisa Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0688",
      "name": "Agung Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0689",
      "name": "Yuni Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0690",
      "name": "Oki Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0691",
      "name": "Fitria Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0692",
      "name": "Miftah Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0693",
      "name": "Lina Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0694",
      "name": "Ryan Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0695",
      "name": "Nanda Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0696",
      "name": "Yulia Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0697",
      "name": "Diana Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0698",
      "name": "Nugroho Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0699",
      "name": "Yohanes Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0700",
      "name": "Rina Khairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0701",
      "name": "Danang Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0702",
      "name": "Syahrul Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0703",
      "name": "Maya Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0704",
      "name": "Alvin Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0705",
      "name": "Nita Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0706",
      "name": "Siti Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0707",
      "name": "Annisa Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0708",
      "name": "Fakhri Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0709",
      "name": "Febri Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0710",
      "name": "Indra Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0711",
      "name": "Rina Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0712",
      "name": "Widi Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0713",
      "name": "Gilang Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0714",
      "name": "Irma Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0715",
      "name": "Wina Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0716",
      "name": "Mega Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0717",
      "name": "Astri Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0718",
      "name": "Intan Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0719",
      "name": "Melati Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0720",
      "name": "Nisa Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0721",
      "name": "Syahrul Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0722",
      "name": "Satria Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0723",
      "name": "Annisa Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0724",
      "name": "Rahma Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0725",
      "name": "Farid Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0726",
      "name": "Joko Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0727",
      "name": "Saputra Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0728",
      "name": "Raka Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0729",
      "name": "Robby Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0730",
      "name": "Annisa Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0731",
      "name": "Kartika Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0732",
      "name": "Mulyadi Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0733",
      "name": "Erik Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0734",
      "name": "Angga Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0735",
      "name": "Rani Wijaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0736",
      "name": "Ahmad Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0737",
      "name": "Dinda Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0738",
      "name": "Rafi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0739",
      "name": "Kiki Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0740",
      "name": "Roni Wijaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0741",
      "name": "Hendra Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0742",
      "name": "Wildan Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0743",
      "name": "Farah Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0744",
      "name": "Rayhan Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0745",
      "name": "Yudha Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0746",
      "name": "Wijaya Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0747",
      "name": "Slamet Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0748",
      "name": "Rafi Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0749",
      "name": "Eko Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0750",
      "name": "Fakhri Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0751",
      "name": "Rifki Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0752",
      "name": "Kevin Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0753",
      "name": "Desi Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0754",
      "name": "Erik Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0755",
      "name": "Lia Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0756",
      "name": "Rini Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0757",
      "name": "Irwan Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0758",
      "name": "Laras Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0759",
      "name": "Rizka Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0760",
      "name": "Rahma Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0761",
      "name": "Yusuf Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0762",
      "name": "Iman Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0763",
      "name": "Umar Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0764",
      "name": "Mira Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0765",
      "name": "Lina Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0766",
      "name": "Rizal Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0767",
      "name": "Ikhsan Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0768",
      "name": "Ratna Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0769",
      "name": "Bambang Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0770",
      "name": "Eko Wibowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0771",
      "name": "Aris Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0772",
      "name": "Iman Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0773",
      "name": "Permana Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0774",
      "name": "Husna Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0775",
      "name": "Ridwan Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0776",
      "name": "Miftah Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0777",
      "name": "Bintang Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0778",
      "name": "Farah Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0779",
      "name": "Ratih Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0780",
      "name": "Syarif Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0781",
      "name": "Rudi Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0782",
      "name": "Fauzan Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0783",
      "name": "Ihsan Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0784",
      "name": "Hafiz Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0785",
      "name": "Rika Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0786",
      "name": "Ahmad Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0787",
      "name": "Sandi Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0788",
      "name": "Salsabila Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0789",
      "name": "Rifki Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0790",
      "name": "Irma Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0791",
      "name": "Ilham Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0792",
      "name": "Yudi Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0793",
      "name": "Endah Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0794",
      "name": "Iqbal Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0795",
      "name": "Irma Effendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0796",
      "name": "Ricki Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0797",
      "name": "Wijaya Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0798",
      "name": "Alif Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0799",
      "name": "Galih Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0800",
      "name": "Novita Lestari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0801",
      "name": "Bima Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0802",
      "name": "Dinda Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0803",
      "name": "Erwin Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0804",
      "name": "Yusuf Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0805",
      "name": "Nurul Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0806",
      "name": "Ratih Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0807",
      "name": "Sari Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0808",
      "name": "Fitria Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0809",
      "name": "Yudi Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0810",
      "name": "Rifki Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0811",
      "name": "Dinda Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0812",
      "name": "Hadi Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0813",
      "name": "Novita Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0814",
      "name": "Wildan Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0815",
      "name": "Mahmud Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-0816",
      "name": "Farhan Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0817",
      "name": "Setiawan Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0818",
      "name": "Dwi Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0819",
      "name": "Nabila Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0820",
      "name": "Robby Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0821",
      "name": "Amanda Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0822",
      "name": "Rizki Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0823",
      "name": "Febri Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0824",
      "name": "Fitria Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0825",
      "name": "Widi Khairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0826",
      "name": "Nabila Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0827",
      "name": "Andika Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0828",
      "name": "Rifki Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0829",
      "name": "Rachmat Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0830",
      "name": "Muhammad Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0831",
      "name": "Tio Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0832",
      "name": "Farah Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0833",
      "name": "Sri Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0834",
      "name": "Tiara Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0835",
      "name": "Ivan Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-0836",
      "name": "Ismail Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0837",
      "name": "Bintang Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0838",
      "name": "Darma Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0839",
      "name": "Safira Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0840",
      "name": "Laila Fauzi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0841",
      "name": "Annisa Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0842",
      "name": "Aisyah Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0843",
      "name": "Ulfa Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0844",
      "name": "Candra Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0845",
      "name": "Nita Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0846",
      "name": "Yoga Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0847",
      "name": "Yogi Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0848",
      "name": "Widi Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0849",
      "name": "Ayu Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0850",
      "name": "Salsabila Pambudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0851",
      "name": "Iman Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0852",
      "name": "Aditya Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0853",
      "name": "Widi Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0854",
      "name": "Sri Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0855",
      "name": "Bambang Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0856",
      "name": "Zahra Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0857",
      "name": "Danang Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0858",
      "name": "Mulyadi Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0859",
      "name": "Hanif Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0860",
      "name": "Fitria Wijaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0861",
      "name": "Zaki Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0862",
      "name": "Kurnia Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0863",
      "name": "Riza Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0864",
      "name": "Aditya Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0865",
      "name": "Rika Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0866",
      "name": "Ratih Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0867",
      "name": "Ahmad Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0868",
      "name": "Rudi Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0869",
      "name": "Widi Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0870",
      "name": "Yulia Lestari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0871",
      "name": "Doni Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0872",
      "name": "Doni Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0873",
      "name": "Joko Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0874",
      "name": "Novi Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0875",
      "name": "Mulyadi Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0876",
      "name": "Luthfi Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0877",
      "name": "Rayhan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0878",
      "name": "Muhamad Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0879",
      "name": "Yogi Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0880",
      "name": "Rudi Taufik",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0881",
      "name": "Diana Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0882",
      "name": "Wisnu Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0883",
      "name": "Latifah Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0884",
      "name": "Joko Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0885",
      "name": "Tri Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0886",
      "name": "Fadil Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0887",
      "name": "Sari Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0888",
      "name": "Raden Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0889",
      "name": "Amalia Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0890",
      "name": "Rama Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0891",
      "name": "Ratna Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0892",
      "name": "Danang Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0893",
      "name": "Rian Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0894",
      "name": "Latifah Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0895",
      "name": "Eko Hermawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0896",
      "name": "Hilda Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0897",
      "name": "Ratna Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0898",
      "name": "Fakhri Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0899",
      "name": "Susanti Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0900",
      "name": "Ilham Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0901",
      "name": "Nurul Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0902",
      "name": "Yogi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0903",
      "name": "Dwi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0904",
      "name": "Fajar Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0905",
      "name": "Mega Maharani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0906",
      "name": "Gilang Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0907",
      "name": "Doni Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0908",
      "name": "Widya Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0909",
      "name": "Dewi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0910",
      "name": "Panji Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0911",
      "name": "Farhan Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0912",
      "name": "Chandra Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0913",
      "name": "Winda Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0914",
      "name": "Elsa Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0915",
      "name": "Kurnia Effendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0916",
      "name": "Dedi Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0917",
      "name": "Yogi Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0918",
      "name": "Ulfa Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0919",
      "name": "Dimas Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0920",
      "name": "Sabrina Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-0921",
      "name": "Eka Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0922",
      "name": "Husna Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0923",
      "name": "Teguh Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0924",
      "name": "Nadia Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0925",
      "name": "Yuni Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0926",
      "name": "Nurul Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0927",
      "name": "Fikri Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0928",
      "name": "Doni Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0929",
      "name": "Rahmat Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0930",
      "name": "Lina Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-0931",
      "name": "Arya Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0932",
      "name": "Salsabila Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0933",
      "name": "Darma Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0934",
      "name": "Umar Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0935",
      "name": "Bambang Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0936",
      "name": "Gita Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0937",
      "name": "Lia Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0938",
      "name": "Ihsan Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0939",
      "name": "Hanif Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0940",
      "name": "Putri Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0941",
      "name": "Arya Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0942",
      "name": "Daffa Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0943",
      "name": "Luthfi Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0944",
      "name": "Febri Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0945",
      "name": "Fahmi Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-0946",
      "name": "Yani Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0947",
      "name": "Wawan Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0948",
      "name": "Fadhil Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0949",
      "name": "Yani Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0950",
      "name": "Pandu Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0951",
      "name": "Erik Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0952",
      "name": "Tono Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0953",
      "name": "Cahya Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0954",
      "name": "Erna Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0955",
      "name": "Mahmud Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0956",
      "name": "Annisa Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0957",
      "name": "Agung Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0958",
      "name": "Siti Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0959",
      "name": "Rina Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0960",
      "name": "Akbar Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-0961",
      "name": "Nia Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0962",
      "name": "Anisa Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0963",
      "name": "Fakhri Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0964",
      "name": "Fadil Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0965",
      "name": "Melati Khairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-0966",
      "name": "Oktavia Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0967",
      "name": "Nia Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0968",
      "name": "Rosa Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0969",
      "name": "Salma Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0970",
      "name": "Bayu Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-0971",
      "name": "Panji Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-0972",
      "name": "Fadil Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0973",
      "name": "Eko Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0974",
      "name": "Risma Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0975",
      "name": "Erik Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0976",
      "name": "Farid Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-0977",
      "name": "Laras Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0978",
      "name": "Fadhil Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0979",
      "name": "Widi Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0980",
      "name": "Rio Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-0981",
      "name": "Budi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-0982",
      "name": "Andi Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-0983",
      "name": "Ricki Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0984",
      "name": "Irfan Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0985",
      "name": "Annisa Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-0986",
      "name": "Wijaya Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0987",
      "name": "Ibnu Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-0988",
      "name": "Sri Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-0989",
      "name": "Anton Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0990",
      "name": "Elsa Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-0991",
      "name": "Linda Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-0992",
      "name": "Mega Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0993",
      "name": "Desi Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-0994",
      "name": "Safira Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0995",
      "name": "Fauzan Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-0996",
      "name": "Lina Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-0997",
      "name": "Bintang Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-0998",
      "name": "Hendra Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-0999",
      "name": "Irwan Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1000",
      "name": "Putri Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1001",
      "name": "Mega Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1002",
      "name": "Candra Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1003",
      "name": "Wijaya Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1004",
      "name": "Bayu Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1005",
      "name": "Bayu Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1006",
      "name": "Lina Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1007",
      "name": "Rizal Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1008",
      "name": "Rian Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1009",
      "name": "Syahputra Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1010",
      "name": "Wijaya Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1011",
      "name": "Novi Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1012",
      "name": "Yogi Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1013",
      "name": "Nabila Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1014",
      "name": "Joko Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1015",
      "name": "Mahmud Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1016",
      "name": "Laila Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1017",
      "name": "Syarif Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1018",
      "name": "Nadia Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1019",
      "name": "Endah Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1020",
      "name": "Nur Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1021",
      "name": "Rika Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1022",
      "name": "Ivan Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1023",
      "name": "Firman Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1024",
      "name": "Lia Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1025",
      "name": "Bintang Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1026",
      "name": "Yulia Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1027",
      "name": "Rina Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1028",
      "name": "Susanti Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1029",
      "name": "Galih Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1030",
      "name": "Suci Taufik",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1031",
      "name": "Akbar Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1032",
      "name": "Novi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1033",
      "name": "Rahmat Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1034",
      "name": "Citra Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1035",
      "name": "Fikri Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1036",
      "name": "Raka Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1037",
      "name": "Raden Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1038",
      "name": "Sri Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1039",
      "name": "Syahrul Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1040",
      "name": "Yohanes Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1041",
      "name": "Elsa Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1042",
      "name": "Raka Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1043",
      "name": "Rosa Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1044",
      "name": "Lina Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1045",
      "name": "Endah Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1046",
      "name": "Taufik Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1047",
      "name": "Farid Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1048",
      "name": "Syahrul Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1049",
      "name": "Widi Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1050",
      "name": "Kurnia Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1051",
      "name": "Rafi Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1052",
      "name": "Ferry Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1053",
      "name": "Pratama Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1054",
      "name": "Ryan Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1055",
      "name": "Candra Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1056",
      "name": "Elsa Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1057",
      "name": "Nabila Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1058",
      "name": "Dicko Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1059",
      "name": "Joko Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1060",
      "name": "Nita Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1061",
      "name": "Nur Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1062",
      "name": "Hendra Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1063",
      "name": "Bagas Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1064",
      "name": "Susanti Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1065",
      "name": "Amanda Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1066",
      "name": "Yohanes Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1067",
      "name": "Novita Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1068",
      "name": "Eri Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1069",
      "name": "Fadil Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1070",
      "name": "Ricki Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1071",
      "name": "Sandi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1072",
      "name": "Andi Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1073",
      "name": "Yuli Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1074",
      "name": "Rahmat Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1075",
      "name": "Dinda Wibowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1076",
      "name": "Melati Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1077",
      "name": "Septian Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1078",
      "name": "Ardi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1079",
      "name": "Imam Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1080",
      "name": "Elsa Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1081",
      "name": "Indra Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1082",
      "name": "Lina Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1083",
      "name": "Luthfi Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1084",
      "name": "Fitria Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1085",
      "name": "Ridho Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1086",
      "name": "Bima Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1087",
      "name": "Nabila Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1088",
      "name": "Bima Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1089",
      "name": "Zainal Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1090",
      "name": "Raden Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1091",
      "name": "Rosita Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1092",
      "name": "Nia Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1093",
      "name": "Syahputra Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1094",
      "name": "Devi Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1095",
      "name": "Riza Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1096",
      "name": "Rahmat Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1097",
      "name": "Rahmat Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1098",
      "name": "Kurnia Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1099",
      "name": "Tiara Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1100",
      "name": "Setiawan Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1101",
      "name": "Ayu Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1102",
      "name": "Ihsan Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1103",
      "name": "Danang Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1104",
      "name": "Anton Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1105",
      "name": "Novi Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1106",
      "name": "Siti Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1107",
      "name": "Permana Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1108",
      "name": "Dini Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1109",
      "name": "Aulia Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1110",
      "name": "Erna Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1111",
      "name": "Suci Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1112",
      "name": "Tono Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1113",
      "name": "Wulan Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1114",
      "name": "Galih Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1115",
      "name": "Gita Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1116",
      "name": "Aris Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1117",
      "name": "Reza Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1118",
      "name": "Laras Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1119",
      "name": "Lina Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1120",
      "name": "Mahmud Permana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1121",
      "name": "Qori Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1122",
      "name": "Kurnia Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1123",
      "name": "Yudi Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1124",
      "name": "Gilang Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1125",
      "name": "Gita Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1126",
      "name": "Rika Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1127",
      "name": "Rizki Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1128",
      "name": "Dina Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1129",
      "name": "Eri Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1130",
      "name": "Rio Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1131",
      "name": "Rudi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1132",
      "name": "Agung Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1133",
      "name": "Widya Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1134",
      "name": "Qori Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1135",
      "name": "Septian Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1136",
      "name": "Saputra Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1137",
      "name": "Yoga Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1138",
      "name": "Arif Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1139",
      "name": "Fikri Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1140",
      "name": "Rama Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1141",
      "name": "Wisnu Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1142",
      "name": "Firman Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1143",
      "name": "Heri Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1144",
      "name": "Fadhil Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1145",
      "name": "Satria Pambudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1146",
      "name": "Ferry Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1147",
      "name": "Widi Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1148",
      "name": "Yuli Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1149",
      "name": "Salma Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1150",
      "name": "Gunawan Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1151",
      "name": "Rama Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1152",
      "name": "Yulia Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1153",
      "name": "Aditya Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1154",
      "name": "Yohanes Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1155",
      "name": "Iqbal Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1156",
      "name": "Setiawan Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1157",
      "name": "Wahyu Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1158",
      "name": "Endah Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1159",
      "name": "Rian Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1160",
      "name": "Rizki Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1161",
      "name": "Amanda Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1162",
      "name": "Dinda Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1163",
      "name": "Erna Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1164",
      "name": "Mega Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1165",
      "name": "Rachmat Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1166",
      "name": "Ahmad Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1167",
      "name": "Wulan Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1168",
      "name": "Danang Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1169",
      "name": "Wahyu Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1170",
      "name": "Sabrina Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1171",
      "name": "Taufik Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1172",
      "name": "Citra Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1173",
      "name": "Wina Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1174",
      "name": "Rizal Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1175",
      "name": "Santi Wibowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1176",
      "name": "Ridwan Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1177",
      "name": "Ryan Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1178",
      "name": "Fakhri Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1179",
      "name": "Hendra Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1180",
      "name": "Siska Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1181",
      "name": "Iqbal Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1182",
      "name": "Rika Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1183",
      "name": "Firman Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1184",
      "name": "Andika Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1185",
      "name": "Budi Saefulloh",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1186",
      "name": "Risma Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1187",
      "name": "Tono Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1188",
      "name": "Riyan Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1189",
      "name": "Indra Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1190",
      "name": "Maya Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1191",
      "name": "Astri Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1192",
      "name": "Ardi Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1193",
      "name": "Eko Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1194",
      "name": "Kurnia Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1195",
      "name": "Yusuf Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1196",
      "name": "Candra Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1197",
      "name": "Indah Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1198",
      "name": "Cahya Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1199",
      "name": "Rama Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1200",
      "name": "Andika Wibowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1201",
      "name": "Salsabila Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1202",
      "name": "Erwin Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1203",
      "name": "Devi Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1204",
      "name": "Hilda Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1205",
      "name": "Maya Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1206",
      "name": "Rina Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1207",
      "name": "Bima Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1208",
      "name": "Setiawan Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1209",
      "name": "Yuni Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1210",
      "name": "Sandi Yusuf",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1211",
      "name": "Nia Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1212",
      "name": "Zainal Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1213",
      "name": "Tio Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1214",
      "name": "Nita Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1215",
      "name": "Siti Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1216",
      "name": "Novita Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1217",
      "name": "Ikhsan Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1218",
      "name": "Rizal Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1219",
      "name": "Winda Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1220",
      "name": "Rama Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1221",
      "name": "Surya Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1222",
      "name": "Hanif Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1223",
      "name": "Santi Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1224",
      "name": "Bella Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1225",
      "name": "Ivan Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1226",
      "name": "Widya Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1227",
      "name": "Rachmat Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1228",
      "name": "Nabila Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1229",
      "name": "Laila Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1230",
      "name": "Alif Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1231",
      "name": "Risma Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1232",
      "name": "Zahra Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1233",
      "name": "Kurnia Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1234",
      "name": "Dimas Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1235",
      "name": "Rina Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1236",
      "name": "Riska Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1237",
      "name": "Siska Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1238",
      "name": "Gilang Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1239",
      "name": "Hendra Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1240",
      "name": "Dedi Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1241",
      "name": "Irwan Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1242",
      "name": "Kurnia Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1243",
      "name": "Amanda Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1244",
      "name": "Saputra Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1245",
      "name": "Pandu Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1246",
      "name": "Anton Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1247",
      "name": "Rifki Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1248",
      "name": "Fauzi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1249",
      "name": "Wisnu Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1250",
      "name": "Oktavia Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1251",
      "name": "Mahmud Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1252",
      "name": "Surya Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1253",
      "name": "Citra Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1254",
      "name": "Putra Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1255",
      "name": "Irwan Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1256",
      "name": "Yusuf Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1257",
      "name": "Yusuf Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    }
  ],
  "live_stream_wishes": [
    {
      "id": "wish-1258",
      "name": "Hafiz Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1259",
      "name": "Riska Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1260",
      "name": "Oki Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1261",
      "name": "Bella Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1262",
      "name": "Wahyu Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1263",
      "name": "Nur Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1264",
      "name": "Wina Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1265",
      "name": "Miftah Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1266",
      "name": "Siska Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1267",
      "name": "Andi Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1268",
      "name": "Dewi Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1269",
      "name": "Riska Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1270",
      "name": "Rizka Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1271",
      "name": "Wahyu Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1272",
      "name": "Yudha Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1273",
      "name": "Heri Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1274",
      "name": "Galih Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1275",
      "name": "Utami Hermawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1276",
      "name": "Irma Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1277",
      "name": "Gunawan Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1278",
      "name": "Erna Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1279",
      "name": "Dian Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1280",
      "name": "Kiki Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1281",
      "name": "Robby Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1282",
      "name": "Heri Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1283",
      "name": "Syahrul Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1284",
      "name": "Fauzi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1285",
      "name": "Rizka Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1286",
      "name": "Elsa Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1287",
      "name": "Shinta Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1288",
      "name": "Teguh Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1289",
      "name": "Dicko Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1290",
      "name": "Desi Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1291",
      "name": "Ihsan Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1292",
      "name": "Teguh Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1293",
      "name": "Akbar Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1294",
      "name": "Lia Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1295",
      "name": "Danang Effendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1296",
      "name": "Akbar Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1297",
      "name": "Ratih Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1298",
      "name": "Aris Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1299",
      "name": "Shinta Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1300",
      "name": "Winda Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1301",
      "name": "Riyan Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1302",
      "name": "Tiara Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1303",
      "name": "Syahrul Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1304",
      "name": "Ricki Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1305",
      "name": "Fahmi Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1306",
      "name": "Amalia Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1307",
      "name": "Mira Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1308",
      "name": "Ferry Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1309",
      "name": "Riska Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1310",
      "name": "Nabila Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1311",
      "name": "Syarif Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1312",
      "name": "Ahmad Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1313",
      "name": "Riyan Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1314",
      "name": "Ardi Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1315",
      "name": "Sulaiman Nasution",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1316",
      "name": "Rafi Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1317",
      "name": "Danang Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1318",
      "name": "Chandra Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1319",
      "name": "Doni Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1320",
      "name": "Eko Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1321",
      "name": "Umar Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1322",
      "name": "Tiara Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1323",
      "name": "Febri Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1324",
      "name": "Irwan Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1325",
      "name": "Husna Susanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1326",
      "name": "Cahya Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1327",
      "name": "Syarif Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1328",
      "name": "Fatimah Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1329",
      "name": "Yuli Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1330",
      "name": "Bagas Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1331",
      "name": "Ikhsan Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1332",
      "name": "Vina Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1333",
      "name": "Deni Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1334",
      "name": "Yohanes Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1335",
      "name": "Husna Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1336",
      "name": "Hana Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1337",
      "name": "Rudi Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1338",
      "name": "Farid Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1339",
      "name": "Zaki Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1340",
      "name": "Nita Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1341",
      "name": "Amanda Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1342",
      "name": "Dewi Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1343",
      "name": "Susanti Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1344",
      "name": "Roni Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1345",
      "name": "Farhan Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1346",
      "name": "Ivan Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1347",
      "name": "Wildan Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1348",
      "name": "Rani Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1349",
      "name": "Farah Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1350",
      "name": "Kevin Taufik",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1351",
      "name": "Ahmad Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1352",
      "name": "Zahra Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1353",
      "name": "Miftah Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1354",
      "name": "Ivan Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1355",
      "name": "Rama Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1356",
      "name": "Oktavia Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1357",
      "name": "Firman Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1358",
      "name": "Lia Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1359",
      "name": "Zulfikar Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1360",
      "name": "Anisa Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1361",
      "name": "Kevin Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1362",
      "name": "Santi Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1363",
      "name": "Kurnia Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1364",
      "name": "Susanti Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1365",
      "name": "Wawan Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1366",
      "name": "Herman Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1367",
      "name": "Fitria Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1368",
      "name": "Wahyu Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1369",
      "name": "Diana Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1370",
      "name": "Lia Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1371",
      "name": "Yuni Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1372",
      "name": "Yogi Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1373",
      "name": "Yudi Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1374",
      "name": "Dicko Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1375",
      "name": "Yuni Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1376",
      "name": "Sugeng Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1377",
      "name": "Muhammad Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1378",
      "name": "Farah Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1379",
      "name": "Lia Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1380",
      "name": "Ibnu Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1381",
      "name": "Fajar Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1382",
      "name": "Novi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1383",
      "name": "Citra Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1384",
      "name": "Fitri Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1385",
      "name": "Iman Susanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1386",
      "name": "Indra Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1387",
      "name": "Alvin Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1388",
      "name": "Qori Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1389",
      "name": "Ratih Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1390",
      "name": "Rian Santoso",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1391",
      "name": "Hanif Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1392",
      "name": "Diana Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1393",
      "name": "Wahyu Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1394",
      "name": "Erna Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1395",
      "name": "Nugroho Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1396",
      "name": "Fitria Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1397",
      "name": "Panji Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1398",
      "name": "Doni Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1399",
      "name": "Rafi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1400",
      "name": "Wulan Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1401",
      "name": "Rosa Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1402",
      "name": "Nurul Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1403",
      "name": "Akbar Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1404",
      "name": "Setiawan Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1405",
      "name": "Bagus Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1406",
      "name": "Nur Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1407",
      "name": "Bayu Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1408",
      "name": "Dian Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1409",
      "name": "Setiawan Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1410",
      "name": "Susanti Ardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1411",
      "name": "Laila Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1412",
      "name": "Nita Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1413",
      "name": "Fauzi Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1414",
      "name": "Wina Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1415",
      "name": "Fajar Latief",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1416",
      "name": "Imam Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1417",
      "name": "Astri Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1418",
      "name": "Hendra Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1419",
      "name": "Widya Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1420",
      "name": "Mahmud Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1421",
      "name": "Umar Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1422",
      "name": "Ikhsan Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1423",
      "name": "Aris Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1424",
      "name": "Tari Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1425",
      "name": "Gunawan Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1426",
      "name": "Bagas Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1427",
      "name": "Rafi Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1428",
      "name": "Yulia Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1429",
      "name": "Yohanes Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1430",
      "name": "Dimas Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1431",
      "name": "Ratih Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1432",
      "name": "Iqbal Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1433",
      "name": "Indah Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1434",
      "name": "Putri Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1435",
      "name": "Fitri Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1436",
      "name": "Dewi Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1437",
      "name": "Rio Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1438",
      "name": "Raden Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1439",
      "name": "Eka Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1440",
      "name": "Widi Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1441",
      "name": "Nur Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1442",
      "name": "Iqbal Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1443",
      "name": "Hafiz Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1444",
      "name": "Ferry Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1445",
      "name": "Pandu Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1446",
      "name": "Sandi Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1447",
      "name": "Sari Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1448",
      "name": "Amalia Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1449",
      "name": "Widi Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1450",
      "name": "Rina Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1451",
      "name": "Tio Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1452",
      "name": "Eko Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1453",
      "name": "Sugeng Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1454",
      "name": "Mira Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1455",
      "name": "Ridwan Latief",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1456",
      "name": "Ayu Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1457",
      "name": "Linda Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1458",
      "name": "Oktavia Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1459",
      "name": "Nabila Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1460",
      "name": "Syahputra Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1461",
      "name": "Qori Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1462",
      "name": "Agung Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1463",
      "name": "Tri Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1464",
      "name": "Galih Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1465",
      "name": "Winda Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1466",
      "name": "Wildan Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1467",
      "name": "Novita Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1468",
      "name": "Rahma Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1469",
      "name": "Erik Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1470",
      "name": "Anisa Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1471",
      "name": "Gita Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1472",
      "name": "Riska Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1473",
      "name": "Yudha Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1474",
      "name": "Aulia Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1475",
      "name": "Utami Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1476",
      "name": "Herman Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1477",
      "name": "Bima Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1478",
      "name": "Ayu Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1479",
      "name": "Bintang Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1480",
      "name": "Dedi Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1481",
      "name": "Hadi Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1482",
      "name": "Rika Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1483",
      "name": "Irma Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1484",
      "name": "Rini Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1485",
      "name": "Chandra Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1486",
      "name": "Eko Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1487",
      "name": "Kevin Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1488",
      "name": "Eka Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1489",
      "name": "Bima Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1490",
      "name": "Indah Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1491",
      "name": "Ihsan Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1492",
      "name": "Arya Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1493",
      "name": "Cindy Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1494",
      "name": "Aisyah Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1495",
      "name": "Bima Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1496",
      "name": "Reza Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1497",
      "name": "Miftah Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1498",
      "name": "Riyan Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1499",
      "name": "Yuni Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1500",
      "name": "Zainal Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1501",
      "name": "Widya Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1502",
      "name": "Ikhsan Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1503",
      "name": "Dedi Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1504",
      "name": "Safira Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1505",
      "name": "Desi Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1506",
      "name": "Annisa Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1507",
      "name": "Teguh Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1508",
      "name": "Hendra Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1509",
      "name": "Rosita Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1510",
      "name": "Bella Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1511",
      "name": "Hanif Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1512",
      "name": "Ratna Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1513",
      "name": "Fakhri Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1514",
      "name": "Putra Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1515",
      "name": "Mira Lubis",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1516",
      "name": "Dedi Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1517",
      "name": "Sugeng Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1518",
      "name": "Devi Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1519",
      "name": "Amalia Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1520",
      "name": "Rosita Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1521",
      "name": "Gilang Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1522",
      "name": "Naufal Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1523",
      "name": "Riyan Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1524",
      "name": "Rosa Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1525",
      "name": "Mulyadi Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1526",
      "name": "Hendra Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1527",
      "name": "Riska Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1528",
      "name": "Umar Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1529",
      "name": "Erna Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1530",
      "name": "Gilang Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1531",
      "name": "Cindy Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1532",
      "name": "Yudi Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1533",
      "name": "Tiara Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1534",
      "name": "Widi Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1535",
      "name": "Hadi Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1536",
      "name": "Eri Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1537",
      "name": "Raka Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1538",
      "name": "Sabrina Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1539",
      "name": "Ibnu Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1540",
      "name": "Rahma Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1541",
      "name": "Tono Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1542",
      "name": "Lia Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1543",
      "name": "Rika Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1544",
      "name": "Lia Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1545",
      "name": "Septian Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1546",
      "name": "Zainal Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1547",
      "name": "Shinta Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1548",
      "name": "Alif Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1549",
      "name": "Yudha Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1550",
      "name": "Qori Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1551",
      "name": "Devi Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1552",
      "name": "Widi Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1553",
      "name": "Safira Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1554",
      "name": "Mulyadi Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1555",
      "name": "Bambang Khairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1556",
      "name": "Yuni Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1557",
      "name": "Daffa Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1558",
      "name": "Dimas Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1559",
      "name": "Fadhil Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1560",
      "name": "Bella Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1561",
      "name": "Surya Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1562",
      "name": "Ilham Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1563",
      "name": "Surya Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1564",
      "name": "Winda Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1565",
      "name": "Bella Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1566",
      "name": "Hilda Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1567",
      "name": "Nisa Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1568",
      "name": "Ibnu Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1569",
      "name": "Surya Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1570",
      "name": "Tio Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1571",
      "name": "Rachmat Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1572",
      "name": "Fahmi Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1573",
      "name": "Anisa Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1574",
      "name": "Rafi Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1575",
      "name": "Nadia Lubis",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1576",
      "name": "Sulaiman Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1577",
      "name": "Elsa Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1578",
      "name": "Tari Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1579",
      "name": "Febri Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1580",
      "name": "Deni Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1581",
      "name": "Septian Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1582",
      "name": "Dini Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1583",
      "name": "Ismail Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1584",
      "name": "Amalia Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1585",
      "name": "Ikhsan Lubis",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1586",
      "name": "Fikri Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1587",
      "name": "Laila Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1588",
      "name": "Siska Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1589",
      "name": "Andi Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1590",
      "name": "Febri Kurniawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1591",
      "name": "Dicko Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1592",
      "name": "Farhan Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1593",
      "name": "Salsabila Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1594",
      "name": "Kartika Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1595",
      "name": "Cindy Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1596",
      "name": "Alif Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1597",
      "name": "Iqbal Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1598",
      "name": "Ridho Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1599",
      "name": "Yusuf Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1600",
      "name": "Sandi Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1601",
      "name": "Widya Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1602",
      "name": "Nanda Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1603",
      "name": "Linda Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1604",
      "name": "Herman Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1605",
      "name": "Fikri Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1606",
      "name": "Andika Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1607",
      "name": "Utami Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1608",
      "name": "Riska Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1609",
      "name": "Rama Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1610",
      "name": "Cahya Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1611",
      "name": "Yulia Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1612",
      "name": "Tari Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1613",
      "name": "Salma Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1614",
      "name": "Bambang Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1615",
      "name": "Ulfa Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1616",
      "name": "Anton Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1617",
      "name": "Susilo Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1618",
      "name": "Dicky Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1619",
      "name": "Fakhri Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1620",
      "name": "Alif Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1621",
      "name": "Ilham Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1622",
      "name": "Darma Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1623",
      "name": "Chandra Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1624",
      "name": "Rizal Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1625",
      "name": "Tio Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1626",
      "name": "Wisnu Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1627",
      "name": "Zulfikar Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1628",
      "name": "Herman Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1629",
      "name": "Rosa Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1630",
      "name": "Elsa Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1631",
      "name": "Wulan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1632",
      "name": "Rizka Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1633",
      "name": "Kevin Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1634",
      "name": "Wahyu Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1635",
      "name": "Amanda Maulana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1636",
      "name": "Yohanes Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1637",
      "name": "Miftah Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1638",
      "name": "Yudi Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1639",
      "name": "Luthfi Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1640",
      "name": "Fajar Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1641",
      "name": "Dicko Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1642",
      "name": "Yudi Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1643",
      "name": "Rachmat Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1644",
      "name": "Rizka Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1645",
      "name": "Salma Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1646",
      "name": "Syahrul Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1647",
      "name": "Alvin Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1648",
      "name": "Rosa Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1649",
      "name": "Fahmi Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1650",
      "name": "Maya Indrawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1651",
      "name": "Erna Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1652",
      "name": "Satria Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1653",
      "name": "Fakhri Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1654",
      "name": "Fahmi Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1655",
      "name": "Susilo Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1656",
      "name": "Ardi Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1657",
      "name": "Sabrina Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1658",
      "name": "Utami Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1659",
      "name": "Dedi Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1660",
      "name": "Septian Lestari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1661",
      "name": "Muhamad Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1662",
      "name": "Widi Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1663",
      "name": "Panji Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1664",
      "name": "Dina Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1665",
      "name": "Rayhan Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1666",
      "name": "Nabila Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1667",
      "name": "Joko Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1668",
      "name": "Rahmat Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1669",
      "name": "Amalia Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1670",
      "name": "Sandi Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1671",
      "name": "Wulan Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1672",
      "name": "Herman Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1673",
      "name": "Ismail Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1674",
      "name": "Erwin Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1675",
      "name": "Nur Fadillah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1676",
      "name": "Bambang Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1677",
      "name": "Diana Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1678",
      "name": "Bagus Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1679",
      "name": "Yuli Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1680",
      "name": "Lina Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1681",
      "name": "Ridwan Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1682",
      "name": "Riska Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1683",
      "name": "Siska Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1684",
      "name": "Ratih Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1685",
      "name": "Kurnia Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1686",
      "name": "Maya Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1687",
      "name": "Wisnu Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1688",
      "name": "Rini Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1689",
      "name": "Eka Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1690",
      "name": "Dani Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1691",
      "name": "Herman Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1692",
      "name": "Bintang Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1693",
      "name": "Fakhri Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1694",
      "name": "Latifah Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1695",
      "name": "Galih Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1696",
      "name": "Ratna Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1697",
      "name": "Rosa Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1698",
      "name": "Alif Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1699",
      "name": "Setiawan Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1700",
      "name": "Ardi Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1701",
      "name": "Risma Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1702",
      "name": "Candra Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1703",
      "name": "Yani Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1704",
      "name": "Sri Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1705",
      "name": "Gunawan Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1706",
      "name": "Iman Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1707",
      "name": "Fauzan Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1708",
      "name": "Wildan Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1709",
      "name": "Pandu Mansyur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1710",
      "name": "Linda Utami",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1711",
      "name": "Annisa Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1712",
      "name": "Utami Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1713",
      "name": "Rizal Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1714",
      "name": "Ridho Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1715",
      "name": "Hafiz Wahyudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1716",
      "name": "Zaki Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1717",
      "name": "Sri Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1718",
      "name": "Bella Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1719",
      "name": "Vina Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1720",
      "name": "Bella Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1721",
      "name": "Dinda Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1722",
      "name": "Fauzi Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1723",
      "name": "Widi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1724",
      "name": "Widya Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1725",
      "name": "Rio Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1726",
      "name": "Iqbal Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1727",
      "name": "Ismail Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1728",
      "name": "Anton Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1729",
      "name": "Eri Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1730",
      "name": "Deni Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1731",
      "name": "Kiki Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1732",
      "name": "Riyan Wahyudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1733",
      "name": "Iman Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1734",
      "name": "Widi Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1735",
      "name": "Riyan Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1736",
      "name": "Arif Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1737",
      "name": "Naufal Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1738",
      "name": "Sandi Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1739",
      "name": "Septian Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1740",
      "name": "Lina Gunawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1741",
      "name": "Shinta Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1742",
      "name": "Vina Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1743",
      "name": "Desi Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1744",
      "name": "Hilda Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1745",
      "name": "Qori Zulkarnain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1746",
      "name": "Utami Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1747",
      "name": "Rosita Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1748",
      "name": "Ahmad Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1749",
      "name": "Fauzi Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1750",
      "name": "Alvin Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1751",
      "name": "Fitri Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1752",
      "name": "Susilo Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1753",
      "name": "Indah Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1754",
      "name": "Novi Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1755",
      "name": "Erna Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1756",
      "name": "Teguh Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1757",
      "name": "Indra Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1758",
      "name": "Farah Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1759",
      "name": "Devi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1760",
      "name": "Septian Lubis",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1761",
      "name": "Ardi Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1762",
      "name": "Sugeng Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1763",
      "name": "Hadi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1764",
      "name": "Intan Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1765",
      "name": "Astri Latief",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1766",
      "name": "Safira Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1767",
      "name": "Widi Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1768",
      "name": "Yuli Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1769",
      "name": "Firman Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1770",
      "name": "Dian Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1771",
      "name": "Devi Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1772",
      "name": "Salsabila Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1773",
      "name": "Rizal Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1774",
      "name": "Rudi Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1775",
      "name": "Permana Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1776",
      "name": "Ihsan Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1777",
      "name": "Febri Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1778",
      "name": "Sulaiman Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1779",
      "name": "Wulan Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1780",
      "name": "Rayhan Ardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1781",
      "name": "Oktavia Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1782",
      "name": "Wijaya Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1783",
      "name": "Amalia Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1784",
      "name": "Bagus Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1785",
      "name": "Safira Tanjung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1786",
      "name": "Wulan Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1787",
      "name": "Tri Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1788",
      "name": "Dina Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1789",
      "name": "Novi Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1790",
      "name": "Cindy Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-1791",
      "name": "Rudi Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1792",
      "name": "Oki Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1793",
      "name": "Rafi Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1794",
      "name": "Roni Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1795",
      "name": "Dinda Syahputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-1796",
      "name": "Kurnia Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1797",
      "name": "Kurnia Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1798",
      "name": "Pratama Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1799",
      "name": "Anisa Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1800",
      "name": "Syahputra Hakim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1801",
      "name": "Fitri Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1802",
      "name": "Anton Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1803",
      "name": "Ridwan Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1804",
      "name": "Maya Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1805",
      "name": "Irfan Latief",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1806",
      "name": "Pandu Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1807",
      "name": "Dina Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1808",
      "name": "Akbar Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1809",
      "name": "Ayu Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1810",
      "name": "Fikri Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1811",
      "name": "Luthfi Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1812",
      "name": "Dedi Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1813",
      "name": "Ratna Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1814",
      "name": "Sabrina Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1815",
      "name": "Ihsan Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1816",
      "name": "Saputra Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1817",
      "name": "Naufal Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1818",
      "name": "Salma Darmawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1819",
      "name": "Dedi Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1820",
      "name": "Rani Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1821",
      "name": "Agung Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1822",
      "name": "Fadil Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1823",
      "name": "Yohanes Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1824",
      "name": "Putri Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1825",
      "name": "Luthfi Purnama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1826",
      "name": "Yohanes Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1827",
      "name": "Angga Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1828",
      "name": "Bima Firmansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1829",
      "name": "Permana Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1830",
      "name": "Nia Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1831",
      "name": "Annisa Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1832",
      "name": "Surya Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1833",
      "name": "Yulia Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1834",
      "name": "Nurul Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1835",
      "name": "Surya Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1836",
      "name": "Rayhan Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1837",
      "name": "Surya Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1838",
      "name": "Yohanes Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1839",
      "name": "Deni Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1840",
      "name": "Miftah Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1841",
      "name": "Riska Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1842",
      "name": "Heri Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1843",
      "name": "Rina Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1844",
      "name": "Diana Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1845",
      "name": "Yogi Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1846",
      "name": "Mira Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1847",
      "name": "Ihsan Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1848",
      "name": "Salma Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1849",
      "name": "Ratih Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1850",
      "name": "Irfan Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1851",
      "name": "Kurnia Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1852",
      "name": "Nisa Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1853",
      "name": "Sabrina Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1854",
      "name": "Hendra Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1855",
      "name": "Riyan Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-1856",
      "name": "Dicky Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1857",
      "name": "Ulfa Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1858",
      "name": "Bella Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1859",
      "name": "Cahya Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1860",
      "name": "Ryan Prasetyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1861",
      "name": "Fakhri Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1862",
      "name": "Amalia Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1863",
      "name": "Ridho Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1864",
      "name": "Fauzan Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1865",
      "name": "Hilda Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-1866",
      "name": "Lia Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1867",
      "name": "Erik Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1868",
      "name": "Iqbal Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1869",
      "name": "Ilham Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1870",
      "name": "Intan Lubis",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1871",
      "name": "Deni Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1872",
      "name": "Ardi Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1873",
      "name": "Wisnu Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1874",
      "name": "Pandu Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1875",
      "name": "Ulfa Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1876",
      "name": "Ibnu Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1877",
      "name": "Fadil Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1878",
      "name": "Mega Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1879",
      "name": "Fitria Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1880",
      "name": "Raka Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1881",
      "name": "Raden Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1882",
      "name": "Fauzi Utami",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1883",
      "name": "Rizal Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1884",
      "name": "Hanif Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1885",
      "name": "Fahmi Taufik",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1886",
      "name": "Devi Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1887",
      "name": "Angga Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1888",
      "name": "Ahmad Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1889",
      "name": "Hafiz Hidayat",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1890",
      "name": "Ardi Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1891",
      "name": "Ivan Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1892",
      "name": "Syarif Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1893",
      "name": "Gita Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1894",
      "name": "Widya Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1895",
      "name": "Iqbal Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1896",
      "name": "Riska Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1897",
      "name": "Muhamad Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1898",
      "name": "Ahmad Qodir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1899",
      "name": "Eri Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1900",
      "name": "Zainal Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1901",
      "name": "Risma Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1902",
      "name": "Pratama Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1903",
      "name": "Shinta Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1904",
      "name": "Pratama Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1905",
      "name": "Irwan Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1906",
      "name": "Zahra Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1907",
      "name": "Dani Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1908",
      "name": "Yuli Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1909",
      "name": "Ryan Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1910",
      "name": "Husna Sulistyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1911",
      "name": "Salsabila Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1912",
      "name": "Fauzi Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1913",
      "name": "Dedi Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1914",
      "name": "Ihsan Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1915",
      "name": "Rizal Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-1916",
      "name": "Tiara Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1917",
      "name": "Surya Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1918",
      "name": "Yani Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1919",
      "name": "Yani Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1920",
      "name": "Nugroho Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1921",
      "name": "Rizki Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1922",
      "name": "Budi Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1923",
      "name": "Tiara Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1924",
      "name": "Dimas Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1925",
      "name": "Diana Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-1926",
      "name": "Kevin Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1927",
      "name": "Rizal Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1928",
      "name": "Raden Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1929",
      "name": "Fadhil Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1930",
      "name": "Cahya Lesmana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Jangan lupa sisain waktu buat ketawa bareng walau jadwal kerjaan dan urusan harian lagi padat-padatnya. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1931",
      "name": "Zahra Yusuf",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1932",
      "name": "Riyan Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1933",
      "name": "Darma Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1934",
      "name": "Nisa Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1935",
      "name": "Rina Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Salam kompak dari barisan tamu yang ikut berbahagia!"
    },
    {
      "id": "wish-1936",
      "name": "Rika Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1937",
      "name": "Tri Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1938",
      "name": "Dwi Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1939",
      "name": "Wahyu Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1940",
      "name": "Rian Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Dari wacana ngopi bareng akhirnya sekarang duduk di pelaminan beneran! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1941",
      "name": "Tono Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1942",
      "name": "Erik Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1943",
      "name": "Lina Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1944",
      "name": "Rafi Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1945",
      "name": "Zainal Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1946",
      "name": "Ulfa Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1947",
      "name": "Wisnu Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1948",
      "name": "Ardi Tanjung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1949",
      "name": "Erwin Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1950",
      "name": "Wildan Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga dompet selalu tebal, kulkas selalu penuh, dan drama rumah tangga cuma sebatas bingung mau makan apa malam ini. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1951",
      "name": "Septian Pambudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1952",
      "name": "Angga Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1953",
      "name": "Septian Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1954",
      "name": "Widya Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1955",
      "name": "Cindy Setiawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Gokil akhirnya pecah telor juga, selamat berbahagia Roy dan Fairuz! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1956",
      "name": "Septian Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1957",
      "name": "Ferry Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1958",
      "name": "Mega Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1959",
      "name": "Dwi Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1960",
      "name": "Bella Mulyana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1961",
      "name": "Wawan Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1962",
      "name": "Lina Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1963",
      "name": "Angga Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1964",
      "name": "Aris Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1965",
      "name": "Reza Putra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Jangan grogi senyum depan kamera terus ya Roy, anggap aja lagi latihan jadi bintang iklan bahagia selamanya. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1966",
      "name": "Candra Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1967",
      "name": "Rani Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1968",
      "name": "Danang Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1969",
      "name": "Zaki Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1970",
      "name": "Rina Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-1971",
      "name": "Oktavia Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-1972",
      "name": "Riza Saputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1973",
      "name": "Ulfa Handayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1974",
      "name": "Santi Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1975",
      "name": "Rahmat Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Hadir membawa doa sekaligus memastikan Roy nggak grogi pas ijab kabul! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-1976",
      "name": "Reza Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-1977",
      "name": "Fadil Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1978",
      "name": "Reza Nugraha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1979",
      "name": "Rani Effendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1980",
      "name": "Iman Mansyur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1981",
      "name": "Rini Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-1982",
      "name": "Budi Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1983",
      "name": "Fikri Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-1984",
      "name": "Fahmi Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-1985",
      "name": "Siti Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Langgeng terus sampai kakek nenek dan jangan lupa traktirannya!"
    },
    {
      "id": "wish-1986",
      "name": "Gilang Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1987",
      "name": "Fitri Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-1988",
      "name": "Salma Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1989",
      "name": "Widya Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-1990",
      "name": "Wildan Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-1991",
      "name": "Oki Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1992",
      "name": "Lina Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1993",
      "name": "Gunawan Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-1994",
      "name": "Rahmat Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-1995",
      "name": "Permana Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-1996",
      "name": "Ivan Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-1997",
      "name": "Sabrina Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-1998",
      "name": "Bella Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-1999",
      "name": "Bintang Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2000",
      "name": "Slamet Febrianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga tetap mesra kayak masa PDKT walau nanti udah rebutan selimut dan remote TV tiap malam. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-2001",
      "name": "Iqbal Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2002",
      "name": "Sabrina Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2003",
      "name": "Ricki Iskandar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2004",
      "name": "Shinta Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2005",
      "name": "Winda Maulana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Pokoknya kalau ada beda pendapat soal mau liburan ke mana, suara Fairuz otomatis dihitung dua kali lipat ya Roy. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-2006",
      "name": "Dwi Fadillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2007",
      "name": "Rina Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2008",
      "name": "Mega Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2009",
      "name": "Dedi Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-2010",
      "name": "Luthfi Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-2011",
      "name": "Kartika Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2012",
      "name": "Bayu Harahap",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-2013",
      "name": "Siska Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-2014",
      "name": "Ratih Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2015",
      "name": "Suci Hartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Ingat pesan sponsor: kalau istri lagi mode diam, segera belikan makanan favorit sebelum sinyal darurat bunyi. Semoga tiap hari berasa bulan madu terus!"
    },
    {
      "id": "wish-2016",
      "name": "Zulfikar Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2017",
      "name": "Santi Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2018",
      "name": "Erwin Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2019",
      "name": "Santi Febrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-2020",
      "name": "Wisnu Pambudi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz, akhirnya status jomblo resmi pensiun permanen! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-2021",
      "name": "Yudi Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-2022",
      "name": "Risma Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-2023",
      "name": "Darma Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2024",
      "name": "Iman Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-2025",
      "name": "Fauzan Kusuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-2026",
      "name": "Rahma Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Doa kami selalu mengiringi setiap langkah indah kalian berdua."
    },
    {
      "id": "wish-2027",
      "name": "Fajar Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2028",
      "name": "Aditya Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2029",
      "name": "Annisa Syahputra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2030",
      "name": "Eka Permana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Jaga kesehatan dan terus tebarkan energi positif ya!"
    },
    {
      "id": "wish-2031",
      "name": "Rini Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2032",
      "name": "Slamet Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2033",
      "name": "Mulyadi Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Doa terbaik selalu menyertai langkah awal rumah tangga Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2034",
      "name": "Surya Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2035",
      "name": "Rian Nugraha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-2036",
      "name": "Gita Fauzi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-2037",
      "name": "Riska Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2038",
      "name": "Erna Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-2039",
      "name": "Eka Susanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-2040",
      "name": "Pratama Suryadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Mantap betul, semoga sakinah mawaddah warahmah selalu!"
    },
    {
      "id": "wish-2041",
      "name": "Rizki Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-2042",
      "name": "Yuli Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2043",
      "name": "Slamet Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2044",
      "name": "Ahmad Purnama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2045",
      "name": "Dian Ghozali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Cieeee yang hari ini resmi jadi pengantin baru dan senyum-senyum terus! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-2046",
      "name": "Mega Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-2047",
      "name": "Rudi Putra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2048",
      "name": "Putri Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    },
    {
      "id": "wish-2049",
      "name": "Anisa Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Peluk hangat dan doa tulus dari jauh untuk kalian berdua."
    },
    {
      "id": "wish-2050",
      "name": "Mira Oktaviani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga makin kompak bukan cuma pas foto prewedding, tapi juga pas bagi-bagi jadwal cuci piring dan belanja bulanan. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-2051",
      "name": "Yusuf Latief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2052",
      "name": "Irwan Jaelani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2053",
      "name": "Kartika Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2054",
      "name": "Rian Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2055",
      "name": "Febri Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya hilal undangan Royhan dan Fairuz terlihat jelas juga! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Sehat-sehat dan kompak selalu ya kalian berdua!"
    },
    {
      "id": "wish-2056",
      "name": "Suharto Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-2057",
      "name": "Nugroho Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2058",
      "name": "Sandi Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Sungguh kabar bahagia yang menyejukkan hati melihat Royhan dan Fairuz resmi bersatu. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2059",
      "name": "Hilda Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2060",
      "name": "Dina Riyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Mantap jiwa Bro Roy, gaspol menuju pelaminan tanpa rem! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat bersenang-senang di hari spesial kalian!"
    },
    {
      "id": "wish-2061",
      "name": "Kartika Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2062",
      "name": "Nisa Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2063",
      "name": "Syarif Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2064",
      "name": "Ferry Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2065",
      "name": "Utami Iskandar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga langgeng terus dan makin solid menghadapi segala plot twist kehidupan setelah resmi berumah tangga. Ditunggu kabar baik selanjutnya ya Roy dan Fairuz!"
    },
    {
      "id": "wish-2066",
      "name": "Maya Hamzah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2067",
      "name": "Candra Nasution",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Barakallah untuk kalian berdua dan keluarga besar."
    },
    {
      "id": "wish-2068",
      "name": "Wawan Zulkarnain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-2069",
      "name": "Dedi Lubis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga setiap doa yang kalian panjatkan bersama diijabah oleh Allah dengan cara yang paling indah. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2070",
      "name": "Septian Subagyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Waduh selamat ya Roy, nggak nyangka beneran duduk manis di pelaminan hari ini! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Pokoknya happy wedding dan semoga makin berkah rezekinya!"
    },
    {
      "id": "wish-2071",
      "name": "Sabrina Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-2072",
      "name": "Heri Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2073",
      "name": "Chandra Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2074",
      "name": "Ryan Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2075",
      "name": "Sari Qodir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Woyyy akhirnya sah juga nih bos kita satu ini! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Gaspol terus kebahagiaannya, pengantin baru!"
    },
    {
      "id": "wish-2076",
      "name": "Satria Sari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga Allah senantiasa melimpahkan sakinah, mawaddah, dan rahmah di setiap sudut rumah kalian. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2077",
      "name": "Sari Gunawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga rezeki kalian dilapangkan dari arah yang tak disangka-sangka dan langkah kalian selalu dimudahkan. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2078",
      "name": "Muhamad Riyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2079",
      "name": "Rizal Saefulloh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2080",
      "name": "Rayhan Putri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat menempuh hidup baru Royhan & Fairuz, tim hore ikut bersorak! Kunci rumah tangga harmonis cuma dua: istri selalu benar, dan kalau istri salah kembali ke aturan nomor satu. Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-2081",
      "name": "Pratama Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Dengan penuh rasa syukur, selamat membangun bahtera rumah tangga untuk Roy dan Fairuz. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Teruslah berjalan beriringan dengan hati yang saling menggenggam erat."
    },
    {
      "id": "wish-2082",
      "name": "Septian Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Alhamdulillah, akhirnya hari yang dinanti tiba juga untuk Roy dan Fairuz. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2083",
      "name": "Aulia Lestari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat berbahagia sahabatku Royhan beserta Fairuz di hari istimewa ini. Semoga setiap perbedaan justru menjadi alasan untuk semakin memahami dan merangkul satu sama lain dengan lembut. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2084",
      "name": "Fatimah Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2085",
      "name": "Kartika Effendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Pegang komandonya baik-baik ya Fairuz, pastikan Roy tetap nurut dan nggak keluyuran tanpa laporan! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-2086",
      "name": "Risma Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "MasyaAllah, ikut terharu menyaksikan penyatuan cinta Royhan dan Fairuz hari ini. Semoga kelak dikaruniai keturunan yang saleh dan salehah serta menjadi penyejuk mata bagi orang tua. Langgeng terus sampai kakek nenek dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-2087",
      "name": "Rina Hermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga ikatan suci ini tetap kokoh hingga menua bersama dan dipertemukan kembali di surga-Nya. Aamiin ya Rabbal 'alamin, bahagia selalu pengantin baru!"
    },
    {
      "id": "wish-2088",
      "name": "Akbar Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2089",
      "name": "Astri Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kebersamaan ini membawa kebaikan tidak hanya bagi kalian berdua, tetapi juga bagi keluarga besar. Selamat memulai petualangan baru sebagai suami dan istri."
    },
    {
      "id": "wish-2090",
      "name": "Mega Handayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Resmi sudah kapal berlayar, kapten Roy dan nakhoda Fairuz siap beraksi! Sekarang kalau diajak nongkrong harus lewat meja perizinan Mbak Fairuz dulu ya Roy, jangan macem-macem! Sukses terus membangun tim impian berdua!"
    },
    {
      "id": "wish-2091",
      "name": "Deni Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga komunikasi yang hangat dan rasa saling percaya selalu menjadi fondasi utama dalam keluarga kecil kalian. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2092",
      "name": "Ilham Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Salam hangat dan doa tulus untuk lembaran baru kehidupan Royhan dan Fairuz. Semoga keberkahan selalu menaungi setiap rencana baik yang akan kalian bangun berdua ke depannya. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2093",
      "name": "Elsa Setiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Semoga pernikahan ini menjadi pintu pembuka segala keberkahan bagi Roy dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga hari-hari kalian ke depan dipenuhi cahaya kebaikan."
    },
    {
      "id": "wish-2094",
      "name": "Aulia Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Hari ini menjadi saksi indahnya takdir yang mempertemukan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Sekali lagi selamat menempuh ibadah terpanjang seumur hidup."
    },
    {
      "id": "wish-2095",
      "name": "Mahmud Nugroho",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Alhamdulillah sold out juga nih kawan lama kita, selamat Roy dan Fairuz! Semoga rezekinya makin deras biar bisa sering-sering traktir teman-teman yang udah mendoakan dari awal. Selamat menikmati babak baru yang penuh tawa dan cerita seru!"
    },
    {
      "id": "wish-2096",
      "name": "Wawan Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz. Semoga kalian selalu diberi kesabaran, keteduhan hati, serta kebijaksanaan dalam melewati setiap musim kehidupan. Semoga senyum bahagia hari ini abadi hingga hari tua nanti."
    },
    {
      "id": "wish-2097",
      "name": "Fitria Maharani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga rumah tangga ini menjadi tempat pulang paling nyaman yang penuh tawa, syukur, dan ketenangan. Bahagia selalu dunia akhirat ya, Roy dan Fairuz!"
    },
    {
      "id": "wish-2098",
      "name": "Dina Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut berbahagia dari hati yang paling dalam atas pernikahan Royhan dan Fairuz. Semoga cinta kalian terus bertumbuh dalam iman, saling menjaga amanah, dan saling menguatkan dalam suka maupun duka. Selamat merayakan cinta yang halal dan penuh berkah hari ini."
    }
  ]
};

  function getAllWishes() {
    return [
      ...(WEDDING_WISHES_DATA.initial_wishes || []),
      ...(WEDDING_WISHES_DATA.live_stream_wishes || [])
    ];
  }

  function getWishesByCategory(category = "all", stream = "all") {
    let list =
      stream === "initial"
        ? WEDDING_WISHES_DATA.initial_wishes || []
        : stream === "live"
        ? WEDDING_WISHES_DATA.live_stream_wishes || []
        : getAllWishes();

    if (!category || category === "all") return list;
    return list.filter((item) => item.category === category);
  }

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderWeddingWishes(containerId = "wishes-container", category = "all", limit = 100) {
    if (typeof document === "undefined") return;
    const container = document.getElementById(containerId);
    if (!container) return;

    const filtered = getWishesByCategory(category, "all");
    const list = typeof limit === "number" && limit > 0 ? filtered.slice(0, limit) : filtered;
    container.innerHTML = "";

    if (list.length === 0) {
      container.innerHTML = `<p class="empty-wishes">Belum ada ucapan untuk kategori ini.</p>`;
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((wish) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      card.dataset.wishId = wish.id;
      card.dataset.category = wish.category;
      card.dataset.stream = wish.stream;

      card.innerHTML = `
        <div class="wish-header">
          <strong class="wish-name">${escapeHtml(wish.name)}</strong>
          <span class="wish-badge">${escapeHtml(wish.badge)}</span>
        </div>
        <p class="wish-text">${escapeHtml(wish.text)}</p>
      `;

      fragment.appendChild(card);
    });

    container.appendChild(fragment);
  }

  function bindCategoryFilter(selectOrContainerId = "wishes-filter", containerId = "wishes-container") {
    if (typeof document === "undefined") return;
    const filterEl = document.getElementById(selectOrContainerId);
    if (!filterEl) return;

    filterEl.addEventListener("change", (event) => {
      renderWeddingWishes(containerId, event.target.value, 100);
    });
  }

  function run() {
    if (typeof document === "undefined") return;
    renderWeddingWishes("wishes-container", "all", 100);
    bindCategoryFilter("wishes-filter", "wishes-container");
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run);
    } else {
      run();
    }
  }

  if (typeof window !== "undefined") {
    window.WEDDING_WISHES_DATA = WEDDING_WISHES_DATA;
    window.RoyhanFairuzWishes = {
      data: WEDDING_WISHES_DATA,
      getAllWishes,
      getWishesByCategory,
      renderWeddingWishes,
      bindCategoryFilter
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      WEDDING_WISHES_DATA,
      getAllWishes,
      getWishesByCategory,
      renderWeddingWishes,
      bindCategoryFilter
    };
  }
})();
