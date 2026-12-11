(function initWeddingWishes() {
  "use strict";
  const WEDDING_WISHES_DATA = {
  "meta": {
    "title": "Royhan & Fairuz Wedding Wishes",
    "version": "2.1.0",
    "updated_at": "2026-12-12",
    "total_wishes": 2098,
    "initial_render_count": 1257,
    "live_stream_count": 841,
    "special_wishes_count": 48,
    "initial_extra_count": 1209,
    "duplicate_names_count": 0,
    "repeated_sentences_count": 0,
    "looping_sentences": false
  },
  "initial_wishes": [
    {
      "id": "wish-0001",
      "name": "Sandra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isSandra": true,
      "text": "Yaah telat eh, telat keduluan deh. Mbak Fairuz selamat yah,, aku hanyalah temen si buat Bang Roy..sayangnya aku ga dibukain pintu huhu"
    },
    {
      "id": "wish-0002",
      "name": "Niken",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isNiken": true,
      "text": "Nggak nyangka beneran ditinggal nikah duluan sama lu, Roy... padahal selama jadi temen deket, rasa sayang ini udah lama ke-simpen di hati. Selamat ya Roy, semoga lu beneran bahagia."
    },
    {
      "id": "wish-0003",
      "name": "Jaehan Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "isJaehanReaction": true,
      "text": "Ehh itu siapaa tolong kondisikan dong jangan komen aneh\" disini ini untuk ucapan ya bukan kolom komentar netizen @Sandra, @Niken"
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
      "text": "Makasih ya Roy atas dukungan modal dan kepercayaannya dulu—nggak semua orang mau bantu di saat genting kayak gitu. Sukses terus buat kamu, semoga selalu diberi kesehatan, ketenangan hati, dan keberkahan di setiap langkah."
    },
    {
      "id": "wish-0006",
      "name": "Bagus Triyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Padahal waktu itu kita belum lama kenal, tapi makasih banget ya Roy udah mau ngeluarin waktu buat ngarahin langkahku. Semoga segala kebaikanmu dibalas Allah dengan rezeki yang luas dan kehidupan yang penuh berkah."
    },
    {
      "id": "wish-0007",
      "name": "Dicky Kurnia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Makasih banyak Roy udah sabar bantuin belajar dan ngejelasin hal-hal yang tadinya bikin pusing sampai paham. Semoga langkahmu ke depan makin mantap, dimudahkan segala rencana baiknya, dan selalu dalam lindungan-Nya."
    },
    {
      "id": "wish-0008",
      "name": "Fajar Nugroho",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Makasih ya Roy atas arahan dan dorongannya yang bikin banyak hal jadi lebih terarah dan ringan. Semoga Allah karuniakan keteguhan hati, kebahagiaan, dan keberkahan yang terus mengalir buat kamu dan Fairuz."
    },
    {
      "id": "wish-0009",
      "name": "Aisyah Zahra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Makasih banyak ya Kak Fay, dulu udah sabar ngajarin ngaji privat pelan-pelan dari iqra sampai ngaji lancar. Semoga Allah Subhanahu wa Ta'ala senantiasa melimpahkan rahmat, taufiq, dan hidayah-Nya kepada Kak Fay, menenangkan hati Kak Fay dalam setiap keadaan, serta menjadikan setiap huruf dan ilmu yang pernah diajarkan menjadi amal jariyah dan keberkahan yang terus mengalir."
    },
    {
      "id": "wish-0010",
      "name": "Salma Kamila",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Makasih ya Kak Fay atas waktu, kesabaran, dan bimbingannya selama ngaji privat dulu. Semoga Allah SWT menjaga Kak Fay dalam lindungan-Nya, mengokohkan iman dan ketakwaan Kak Fay, melapangkan jalan kebaikan di rumah tangga yang baru, serta mengabulkan doa-doa terbaik Kak Fay dengan cara yang paling indah."
    },
    {
      "id": "wish-0011",
      "name": "Camelia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Akhirnya ya Abaang sama Kak Faay! Dari dulu lihat Abaang naik turun sendiri, sekarang udah nemu rumah pulang yang pas bangeet bangeet..my princess Kak Faaya, titip Abaangku yang bawel dan gemoy ini ya, kemaren lihat kalian di acara lamaran udah banyak yang bilang cocok banget udah kaya pasangan Sorgaa,semoga sampai surga kalian!!."
    },
    {
      "id": "wish-0012",
      "name": "Jihan and Family",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Barakallahu lakuma ya Bang Royhan dan Fay! Semoga sakinah, mawaddah, warahmah selalu. Kami sekeluarga mendoakan yang terbaik dan siap hadir meramaikan hari bahagia di Malang!"
    },
    {
      "id": "wish-0013",
      "name": "Om Farhan & Keluarga",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Om bangga sm kamu Roy 🥺 Alhamdulillah akhirnyaaa om bisa lihat kamu nikah ini.. Semoga jadi imam yang sabar, bijak, dan membahagiakan Fairuz seumur hidup, Fairuz yakin yah percaya sama om kamu ga salah nikahi orang mungkin kamu beruntung dapat dia..luarbiasa ini anak 1 selalu bikin orang geleng kepala hhaha.."
    },
    {
      "id": "wish-0014",
      "name": "Surabaya Mengaji",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "arabic": "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      "text": "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Dari Surabaya Mengaji, kami mendoakan Royhan Omar Althaf dan Fairuz Aulia Humaira menjadi keluarga yang kokoh di atas ilmu, taqwa, dan saling menuntun ke surga."
    },
    {
      "id": "wish-0015",
      "name": "Malang Mengaji",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "arabic": "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِهِمَا وَأَصْلِحْ ذَاتَ بَيْنِهِمَا",
      "text": "Allahumma allif baina qulubihima wa ashlih dzata bainihima. Selamat menempuh hidup baru di Bumi Arema, Malang Mengaji turut mendoakan rumah tangga Roy & Fay penuh sakinah, mawaddah, warahmah, serta keberkahan rezeki."
    },
    {
      "id": "wish-0016",
      "name": "Bagas",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waahwahwaaah mbaak hatii\" nii klo udh motoran aura farmingnya meluapluap dimaskerin aja mbak kalo dah nikah hahahahaaa🤭Peace✌🏼"
    },
    {
      "id": "wish-0017",
      "name": "Nisa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Eeh Faaayruuz udaah benerran niih🤭🤭 Kemarin masih pada nebak-nebak, tau-tau udah nyebar undangan aja. Lancar-lancar sampai hari H ya kalian!"
    },
    {
      "id": "wish-0018",
      "name": "Dina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Duduuuh inisih kaya nikahan Arabic atau Indiaa Atauu Malay yg manaaniii hehehe🤭✌🏼 Pokoknya yang penting undangan makan & doa restunya valid, gaskeun ke Malang!"
    },
    {
      "id": "wish-0019",
      "name": "Ayu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Baang Roy jangan lupa nyanyiin buat dia juga ntar yaa di nikahaan ditungguuuu abaangkuh! Jangan grogi ya Bang, anggap aja lagi soundcheck depan pasukan!"
    },
    {
      "id": "wish-0020",
      "name": "Tasya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Faaay jangan sampe kendoor kencangiin😂🤭🤭 Pegang komandonya yang solid ya Fay, biar kapal jalan lurus terus ke pelaminan dan seterusnya!"
    },
    {
      "id": "wish-0021",
      "name": "Jaehan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Jujur ngetik ini sambil senyum dan mata ikutan panas, Bang. Kita pernah ada di fase di mana rasanya semuanya berat dan penuh tanya, pernah jadi bagian terindah di masa lalu yang akhirnya belajar saling merelakan. Hari ini ngelihat Abang berdiri di titik ini, aku bangga banget sama Abang—bangga karena Abang nggak berhenti bertumbuh dan tetap milih jadi laki-laki yang baik. Tumbuhin cintamu di tempat yang bener ya, Bang. Aku yakin ini saatnya, dan semoga sama Fay, Abang nemuin rumah yang bikin hati tenang selamanya."
    },
    {
      "id": "wish-0022",
      "name": "Rizky Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Boskuuu akhirnya sah juga! Di kantor biasanya ngebut ngejar jadwal, nah sekarang ngebut ke pelaminan bareng Fairuz. Sehat dan langgeng terus ya Bos!"
    },
    {
      "id": "wish-0023",
      "name": "Bpk. Hendra Wijaya (Supervisor)",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Wah akhirnya jadi saksi juga nih! Jujur ikutan penasaran pernikahan orang Pakistan gimana nih nuansanya—pasti meriah dan hangat. Selamat ya Royhan dan Fairuz, semoga sakinah mawaddah warahmah."
    },
    {
      "id": "wish-0024",
      "name": "Siti Rahmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut terharu ngelihat Royhan melangkah ke jenjang pernikahan. Tim kantor ikut mendoakan semoga rumah tangga Roy dan Fairuz selalu penuh keberkahan dan saling menguatkan."
    },
    {
      "id": "wish-0025",
      "name": "Dimas Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Boskuuu, besok-besok kalau lagi bahas rencana kerja jangan lupa izin dulu ke istri ya Bos, hehe. Lancar sampai hari H di Malang!"
    },
    {
      "id": "wish-0026",
      "name": "Ibu Ratna Sari (Supervisor)",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya jadi saksi nikah anak buah sendiri juga nih! Sambil penasaran pernikahan orang Pakistan gimana sih adat dan suasananya—semoga acaranya lancar dan rumahnya adem ayem ya Roy & Fay."
    },
    {
      "id": "wish-0027",
      "name": "Kevin Saputra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Gokil sih lu Roy, tau-tau udah mau akad aja! Anak cabang Jakarta ikut ngerayain dari jauh, awas lu lupa ngabarin pas main ke JKT lagi."
    },
    {
      "id": "wish-0028",
      "name": "Nadya Putri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut seneng banget liat lu akhirnya nemu yang pas, Roy. Semoga lu sama Fairuz makin solid, saling jaga, dan selalu dikasih rezeki yang berkah."
    },
    {
      "id": "wish-0029",
      "name": "Bimo Aditya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congrats ya bro! Gue sama anak-anak Jakarta udah siap gas doa bareng, pokoknya lu jangan tegang pas ijab, tarik napas aja dulu."
    },
    {
      "id": "wish-0030",
      "name": "Tari Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bahagia banget buat lu dan Fairuz! Semoga rumah tangga kalian isinya adem, ngobrolnya nyambung terus, dan nggak kehabisan alasan buat saling sayang."
    },
    {
      "id": "wish-0031",
      "name": "Aldo Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya gue keduluan juga sama lu Roy! Sukses terus buat acara di Malang, ditunggu cerita seru lu sama Fairuz pas ketemu di kantor Jakarta."
    },
    {
      "id": "wish-0032",
      "name": "Cak Yanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Mugi-mugi diparingi lancar kabeh tekan dina H, Royhan lan Fairuz. Sing rukun, ayem tentrem, lan saling njaga nganti tuwek yo rek."
    },
    {
      "id": "wish-0033",
      "name": "Mbak Luluk",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah wis gathuk tenan iki, mugi-mugi dadi keluarga sakinah mawaddah warahmah. Sing sabar lan ngemong yo mas, mugi tansah pinaringan berkah."
    },
    {
      "id": "wish-0034",
      "name": "Mas Bayu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Waduh manteb tenan iki, nang Malang pisan acarane! Ojo lali mangan sek sadurunge akad ben ora ndredeg, mugi lancar pol yo!"
    },
    {
      "id": "wish-0035",
      "name": "Bu Endang",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Nderek bungah sanget nggih Nak Royhan lan Fairuz. Mugi Gusti Allah paring kabagyan, kesehatan, lan rezeki sing barokah kangge bebrayan anyar."
    },
    {
      "id": "wish-0036",
      "name": "Ari Wibowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Suwun wis dadi kanca sing apik selama iki, Roy. Mugi-mugi omah-omahmu karo Fairuz tansah tentrem lan adoh saking rubeda."
    },
    {
      "id": "wish-0037",
      "name": "Liam Bennett",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "I am so grateful to have met Roy through our overseas travel work—his calm coordination and genuine kindness made every trip smoother. Wishing Royhan and Fairuz a lifetime of peace and happiness."
    },
    {
      "id": "wish-0038",
      "name": "Noah Miller",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "So grateful to know Roy from our international travel projects! Always steady under pressure and generous with help. Warmest blessings to Royhan and Fairuz."
    },
    {
      "id": "wish-0039",
      "name": "Oliver Hayes",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Grateful to have worked with Roy on foreign travel routes—Fairuz, if Roy starts checking itineraries and schedules in his sleep, just tell him the flight is already on time!"
    },
    {
      "id": "wish-0040",
      "name": "Ethan Brooks",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Knowing Roy through overseas travel work has truly been a blessing. May Allah fill Royhan and Fairuz's home with barakah, harmony, and lasting joy."
    },
    {
      "id": "wish-0041",
      "name": "Sophia Carter",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "I feel deeply grateful to know Roy from our overseas travel collaborations. Wishing Royhan and Fairuz endless warmth, mutual respect, and grace in every season."
    },
    {
      "id": "wish-0042",
      "name": "Chloe Foster",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Grateful for every overseas travel coordination with Roy! Just a friendly reminder to Roy and Fay: married life is a journey to enjoy, not a tight transfer window."
    },
    {
      "id": "wish-0043",
      "name": "Hannah Reid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "So grateful to have crossed paths with Roy through international travel work—such a thoughtful colleague. Sending heartfelt prayers for Royhan and Fairuz."
    },
    {
      "id": "wish-0044",
      "name": "Lucas Morgan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Grateful for all the overseas travel teamwork with Roy! Wishing you both smooth sailing ahead with plenty of laughs along the way."
    },
    {
      "id": "wish-0045",
      "name": "Maya Patel",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Truly grateful to know Roy through our foreign travel connections. May Royhan and Fairuz be blessed with serenity, wisdom, and deep affection."
    },
    {
      "id": "wish-0046",
      "name": "Daniel Vance",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Grateful to know Roy from our international travel work—cheers to Royhan and Fairuz on this big day, wishing you comfort and joy wherever life takes you!"
    },
    {
      "id": "wish-0047",
      "name": "Grace Mitchell",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "I'm so grateful to know Roy through our overseas travel work—his patience and care stood out every single time. Wishing Royhan and Fairuz a truly blessed marriage."
    },
    {
      "id": "wish-0048",
      "name": "Caleb Turner",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Grateful for working with Roy on overseas travel—now Roy has a lifelong co-pilot in Fairuz. Congratulations to you both!"
    },
    {
      "id": "wish-0049",
      "name": "Yogi Ummi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0050",
      "name": "Hafiz Titi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0051",
      "name": "Yuli Salam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0052",
      "name": "Vina Syahril",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0053",
      "name": "Syahdan Rusli",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0054",
      "name": "Eko Nur Abdullah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0055",
      "name": "Koko Eka Bennett",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0056",
      "name": "Iwan Kasmidi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0057",
      "name": "Yusuf Melani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0058",
      "name": "Hasan Ayu Ardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0059",
      "name": "Fitri Hartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0060",
      "name": "Bintang Hatta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0061",
      "name": "Yulis Fatimah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0062",
      "name": "Ahmad Eka Asmarani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0063",
      "name": "Okta Kristian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0064",
      "name": "Listia Kurniawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0065",
      "name": "Lestari Ayu Birowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0066",
      "name": "Fauzan Kusuma Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0067",
      "name": "Nazwa Dirgantara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0068",
      "name": "Sulaiman Nita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0069",
      "name": "Lukman Rizky Bowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0070",
      "name": "Bella Zakaria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0071",
      "name": "Rahma Husein",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0072",
      "name": "Yovi Nazwa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0073",
      "name": "Krisna Wijoyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0074",
      "name": "Tirta Sofia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0075",
      "name": "Jannah Hutagalung",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0076",
      "name": "Rava Mudjiono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0077",
      "name": "Hanna Oktavia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0078",
      "name": "Azhar Putra Alfarizi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0079",
      "name": "Rizki Pebrianti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0080",
      "name": "Galih Rustam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0081",
      "name": "Beni Pranoto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0082",
      "name": "Mikail Sinaga",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0083",
      "name": "Zahra Ratna",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0084",
      "name": "Zahra Rahmadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0085",
      "name": "Aprilia Paramita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0086",
      "name": "Murni Hasyim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0087",
      "name": "Yanto Tuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0088",
      "name": "Intan Khalid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0089",
      "name": "Susanti Prasetya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0090",
      "name": "Patra Norman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0091",
      "name": "Asri Tri Anwar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0092",
      "name": "Erna Kusuma Anggraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0093",
      "name": "Gema Gondokusumo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0094",
      "name": "Henny Mulyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0095",
      "name": "Nindi Sutari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0096",
      "name": "Farid Adi Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut bersukacita melihat perjalanan cinta Royhan dan Fairuz sampai ke pelaminan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0097",
      "name": "Beni Rizky Atmojo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0098",
      "name": "Mada Gojali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0099",
      "name": "Reza Oktavia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0100",
      "name": "Rama Fadilah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0101",
      "name": "Anisa Dwi Bennett",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0102",
      "name": "Andi Akbar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0103",
      "name": "Laras Ayu Andrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0104",
      "name": "Mahdi Maulana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0105",
      "name": "Taufiq Fikri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0106",
      "name": "Jaka Kusuma Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0107",
      "name": "Pandu Sham",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0108",
      "name": "Iwan Herlina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0109",
      "name": "Agung Aulia Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0110",
      "name": "Oscar Randi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0111",
      "name": "Titin Purwoko",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0112",
      "name": "Selvi Fernandez",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0113",
      "name": "Yuli Nurlaila",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0114",
      "name": "Lina Ummi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0115",
      "name": "Rudy Omar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0116",
      "name": "Siska Komar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0117",
      "name": "Ichsan Fauzan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0118",
      "name": "Vera Pranata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0119",
      "name": "Dewi Ayu Bakrie",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0120",
      "name": "Humaira Umar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0121",
      "name": "Risma Wati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0122",
      "name": "Andi Putra Ananda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0123",
      "name": "Zaskia Mardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0124",
      "name": "Lukman Jaya Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0125",
      "name": "Zayn Udin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0126",
      "name": "Miftah Lutfiah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0127",
      "name": "Akbar Rahmah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0128",
      "name": "Indra Hasyim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0129",
      "name": "Tania Tirta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0130",
      "name": "Risa Yolanda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0131",
      "name": "Tirta Komar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0132",
      "name": "Lestari Suratman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0133",
      "name": "Siska Khalid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0134",
      "name": "Didik Sulaiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0135",
      "name": "Setiawan Zayn",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0136",
      "name": "Saiful Taufik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0137",
      "name": "Gunawan Nur Bayu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0138",
      "name": "Rifa Taufiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0139",
      "name": "Prasetyo Gitosardjono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0140",
      "name": "Wawan Ong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0141",
      "name": "David Rizky Bima",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0142",
      "name": "Rifa Richard",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0143",
      "name": "Juni Nurcahyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0144",
      "name": "Arman Elman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa terbaik kami panjatkan agar rumah tangga Royhan dan Fairuz selalu dipenuhi ketenangan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0145",
      "name": "Vanya Nathania",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0146",
      "name": "Imelda Wawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0147",
      "name": "Anwar Istiqomah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0148",
      "name": "Sandra Rusman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0149",
      "name": "Hafiz Tri Bayu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0150",
      "name": "Ika Tri Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0151",
      "name": "Bambang Efendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0152",
      "name": "Syahdan Hardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0153",
      "name": "Zaki Mochtar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0154",
      "name": "Selvi Nurman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0155",
      "name": "Nafisah Hartati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0156",
      "name": "Hendra Eka Andrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0157",
      "name": "Laksono Putri Birowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0158",
      "name": "Qori Karlina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0159",
      "name": "Yulis Rizki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0160",
      "name": "Erick Putra Adinata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0161",
      "name": "Tika Eni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0162",
      "name": "Galuh Suryanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0163",
      "name": "Diki Tri Amin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0164",
      "name": "Sandra Hadikusumo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0165",
      "name": "Azhar Levi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0166",
      "name": "Rofi Kautsar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0167",
      "name": "Mona Sovia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0168",
      "name": "Ika Istiqomah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0169",
      "name": "Ida Wirawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0170",
      "name": "Maharani Sendi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0171",
      "name": "Erma Rizky Astuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0172",
      "name": "Kevin Tri Amir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0173",
      "name": "Indah Miftahul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0174",
      "name": "Rista Mualim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0175",
      "name": "Latif Nababan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0176",
      "name": "Fatima Edison",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0177",
      "name": "Halim Surya Bowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0178",
      "name": "Halim Syarifudin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0179",
      "name": "Nisa Zayn",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0180",
      "name": "Hadi Wijaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0181",
      "name": "Arfan Sutari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0182",
      "name": "Hanna Rizky Cahyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0183",
      "name": "Fitri Salsa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0184",
      "name": "Bintang Titi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0185",
      "name": "Farid Nadia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0186",
      "name": "Indah Sofi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0187",
      "name": "Riska Masduki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0188",
      "name": "Yogi Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0189",
      "name": "Sigit Rafdi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0190",
      "name": "Zahra Vega",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0191",
      "name": "Hana Sukoco",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0192",
      "name": "Okta Dayana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz, semoga setiap langkahnya diridhai Allah. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0193",
      "name": "Petrus Gilang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0194",
      "name": "Jumadi Sinta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0195",
      "name": "Bella Joni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0196",
      "name": "Iqbal Eka Andrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0197",
      "name": "Aprilia Adi Ananda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0198",
      "name": "Shinta Imelda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0199",
      "name": "Rio Risda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0200",
      "name": "Nanda Desi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0201",
      "name": "Halim Kusuma Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0202",
      "name": "Farah Adi Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0203",
      "name": "Iwan Nur Anwar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0204",
      "name": "Syahrul Rusman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0205",
      "name": "Gema Vivi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0206",
      "name": "Desi Triana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0207",
      "name": "Bambang Surya Alfianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0208",
      "name": "Emir Pratiwi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0209",
      "name": "Esti Kusuma Alim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0210",
      "name": "Arfan Akbar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0211",
      "name": "Nida Tommy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0212",
      "name": "Sefti Robi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0213",
      "name": "Zein Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0214",
      "name": "Nia Teja",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0215",
      "name": "Ummi Makmur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0216",
      "name": "Siti Nia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0217",
      "name": "Krisna Nur Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0218",
      "name": "Nisa Triana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0219",
      "name": "Erna Aulia Ali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0220",
      "name": "Hilda Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0221",
      "name": "Zara Qori",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0222",
      "name": "Ivan Kartono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0223",
      "name": "Herman Kusuma Christian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0224",
      "name": "Nita Widodo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0225",
      "name": "Ainun Putri Aulia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0226",
      "name": "Danang Eka",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0227",
      "name": "Pandu Fitria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0228",
      "name": "Diki Gautama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0229",
      "name": "Utami Sukmawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0230",
      "name": "Zayn Suparman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0231",
      "name": "Husni Aulia Arief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0232",
      "name": "Yuliana Herdiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0233",
      "name": "Jaka Ranita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0234",
      "name": "Rosa Supriyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0235",
      "name": "Bambang Gilang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0236",
      "name": "Shinta Parhusip",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0237",
      "name": "Mulyadi Puspita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0238",
      "name": "Dara Jaya Andini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0239",
      "name": "Feri Tahir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0240",
      "name": "Hasan Hudori",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga ikatan suci Royhan dan Fairuz menjadi ladang ibadah yang penuh keberkahan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0241",
      "name": "Didik Kusuma Alkatiri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0242",
      "name": "Aulia Putra Bowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0243",
      "name": "Asri Tri Cahyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0244",
      "name": "Elsa Tono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0245",
      "name": "Farah Jaya Anjani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0246",
      "name": "Nisa Muslih",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0247",
      "name": "Tika Bakrie",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0248",
      "name": "Pratama Artawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0249",
      "name": "Fajri Gunardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0250",
      "name": "Lina Kennedy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0251",
      "name": "Listia Titik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0252",
      "name": "Devi Mikail",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0253",
      "name": "Sofi Hendro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0254",
      "name": "Bintang Husein",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0255",
      "name": "Rama Nandang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0256",
      "name": "Rachman Herlina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0257",
      "name": "Yulia Nadila",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0258",
      "name": "Mutiara Trisna",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0259",
      "name": "Elsa Ayu Alam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0260",
      "name": "Melati Erlangga",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0261",
      "name": "Izmi Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0262",
      "name": "Sri Komariah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0263",
      "name": "Amira Ayu Anjani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0264",
      "name": "Linda Ayu Aditama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0265",
      "name": "Danang Aulia Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0266",
      "name": "Wulan Armstrong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0267",
      "name": "Aprilia Zaid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0268",
      "name": "Faira Kasno",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0269",
      "name": "Yogi Sabrina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0270",
      "name": "Hana Tahir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0271",
      "name": "Alif Marwan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0272",
      "name": "Imam Surya Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0273",
      "name": "Aditya Erlangga",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0274",
      "name": "Saiful Gema",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0275",
      "name": "Sulaiman Juni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0276",
      "name": "Hana Subagja",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0277",
      "name": "Elvira Ayu Christian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0278",
      "name": "Putra Sutarko",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0279",
      "name": "Dini Nani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0280",
      "name": "Mega Masduki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0281",
      "name": "Laksono Adi Arsana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0282",
      "name": "Aprilia Ria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0283",
      "name": "Mufid Pelangi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0284",
      "name": "Arfan Rianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0285",
      "name": "Lisa Prasetya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0286",
      "name": "Maharani Syahrani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0287",
      "name": "Gema Jojo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0288",
      "name": "Vega Mulyana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Ikut berbahagia menyaksikan penyatuan hati Royhan dan Fairuz dalam ikatan halal. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0289",
      "name": "Dimas Rava",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0290",
      "name": "Ilham Palupi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0291",
      "name": "Septi Sutrisno",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0292",
      "name": "Dara Putra Agustina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0293",
      "name": "Intan Eka Cahyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0294",
      "name": "Joni Jaya Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0295",
      "name": "Erma Adi Ambarita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0296",
      "name": "Anisa Nuraeni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0297",
      "name": "Erna Muhammad",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0298",
      "name": "Susanti Bagaskara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0299",
      "name": "Monica Melinda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0300",
      "name": "Ferdi Surya Alfarizi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0301",
      "name": "Faiz Jaya Ariyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0302",
      "name": "Dina Rizky Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0303",
      "name": "Ardi Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0304",
      "name": "Zalfa Sonny",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0305",
      "name": "Galih Putri Alvian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0306",
      "name": "Fauzan Jaya Christian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0307",
      "name": "Dion Eka Chaniago",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0308",
      "name": "Gita Dwi Ardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0309",
      "name": "Murni Fauzan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0310",
      "name": "Farah Aulia Batubara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0311",
      "name": "Ahmad Neli",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0312",
      "name": "Oky Subagyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0313",
      "name": "Dedi Aziz",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0314",
      "name": "Fatima Rudy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0315",
      "name": "Ferdi Alkatiri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0316",
      "name": "David Sukma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0317",
      "name": "Yohanes Prasetia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0318",
      "name": "Prima Hudaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0319",
      "name": "Imam Rifai",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0320",
      "name": "Najwa Windy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0321",
      "name": "Rosita Paris",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0322",
      "name": "Erma Rudy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0323",
      "name": "Kevin Kurnia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0324",
      "name": "Irma Rizky Amar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0325",
      "name": "Dina Dwi Afandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0326",
      "name": "Rosita Anggraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0327",
      "name": "Imelda Kusuma Alkatiri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0328",
      "name": "Lisa Suherni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0329",
      "name": "Dita Zaid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0330",
      "name": "Widi Kairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0331",
      "name": "Prima Samuel",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0332",
      "name": "Yulanda Yudha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0333",
      "name": "Budi Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0334",
      "name": "Lestari Ayu Ardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0335",
      "name": "Bambang Hakim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0336",
      "name": "Robby Sitompul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga Allah menyatukan Royhan dan Fairuz dalam cinta yang tulus dan saling menguatkan. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0337",
      "name": "Ibnu Vivia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0338",
      "name": "Mustofa Somantri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0339",
      "name": "Ella Tri Astuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0340",
      "name": "Anisa Tri Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0341",
      "name": "Hartati Eka Bintoro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0342",
      "name": "Rifa Zaskia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0343",
      "name": "Ratna Muladi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0344",
      "name": "Zahra Rusdiana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0345",
      "name": "Yudha Nardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0346",
      "name": "Jumadi Dwi Amir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0347",
      "name": "Ria Mardiana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0348",
      "name": "Subhan Panji",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0349",
      "name": "Lestari Ayu Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0350",
      "name": "Yosua Rian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0351",
      "name": "Kaila Rizky Alvian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0352",
      "name": "Putri Ermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0353",
      "name": "Hafiz Aulia Alfianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0354",
      "name": "Lisa Surya Bahtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0355",
      "name": "Ridho Mulyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0356",
      "name": "Desi Eka Anwar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0357",
      "name": "Amira Rafiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0358",
      "name": "Saiful Damayanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0359",
      "name": "Wildan Kusumo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0360",
      "name": "Yuni Rizky",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0361",
      "name": "Irfan Misno",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0362",
      "name": "Henny Hanafi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0363",
      "name": "Amalia Dwi Artawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0364",
      "name": "Herlina Rizky Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0365",
      "name": "Devi Chotib",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0366",
      "name": "Putri Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0367",
      "name": "Vivi Sakti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0368",
      "name": "Puji Mukhtar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0369",
      "name": "Dion Putri Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0370",
      "name": "Ibnu Julia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0371",
      "name": "Humaira Marwan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0372",
      "name": "Haris Kusuma Afandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0373",
      "name": "Indra Istiqomah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0374",
      "name": "Dita Adi Bramantio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0375",
      "name": "Zaki Mahfud",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0376",
      "name": "Ummi Munawaroh",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0377",
      "name": "Laila Samuel",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0378",
      "name": "Doni Putri Aditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0379",
      "name": "Elisa Dede",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0380",
      "name": "Azka Yeni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0381",
      "name": "Juni Farah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0382",
      "name": "Marsya Jalal",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0383",
      "name": "Rusdiana Larasati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0384",
      "name": "Hilda Dwi Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Doa tulus kamiiringkan untuk Royhan dan Fairuz agar senantiasa dalam naungan rahmat-Nya. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0385",
      "name": "Marlina Rayhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0386",
      "name": "Fikri Tri Chandra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0387",
      "name": "Titi Oky",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0388",
      "name": "Dina Cornelius",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0389",
      "name": "Azhar Tri Azmi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0390",
      "name": "Yulanda Sofyan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0391",
      "name": "Radit Romadon",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0392",
      "name": "Tri Nelly",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0393",
      "name": "Ridho Hilman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0394",
      "name": "Hana Eka Anwar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0395",
      "name": "Dedi Dwi Bahri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0396",
      "name": "Salma Kiki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0397",
      "name": "Dedi Aulia Andayani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0398",
      "name": "Teguh Titin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0399",
      "name": "Putri Yulia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0400",
      "name": "Linda Eka Alkatiri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0401",
      "name": "Akbar Pratiwi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0402",
      "name": "Aulia Winata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0403",
      "name": "Faiz Surya Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0404",
      "name": "Khalid Supiani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0405",
      "name": "Wisnu Hatta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0406",
      "name": "Jaka Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0407",
      "name": "Novita Otin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0408",
      "name": "Hendri Djuanda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0409",
      "name": "Handi Dwi Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0410",
      "name": "Trisna Zulham",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0411",
      "name": "Samuel Neli",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0412",
      "name": "Okta Sandhika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0413",
      "name": "Khairul Rahayu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0414",
      "name": "Eni Nur Armstrong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0415",
      "name": "Agung Mardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0416",
      "name": "Ida Hamid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0417",
      "name": "Prima Juni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0418",
      "name": "Eni Eka Alam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0419",
      "name": "Iqbal Ekawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0420",
      "name": "Zara Guntur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0421",
      "name": "Rani Mustafa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0422",
      "name": "Hanna Pujiastuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0423",
      "name": "Santi Raymond",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0424",
      "name": "Zayn Perdana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0425",
      "name": "Herman Ayu Armstrong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0426",
      "name": "Andi Cahyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0427",
      "name": "Ida Nur Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0428",
      "name": "Taufiq Ginting",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0429",
      "name": "Sabrina Cahaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0430",
      "name": "Liana Rizky Cahyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0431",
      "name": "Lia Eka Atmojo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0432",
      "name": "Khalid Alam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat berbahagia Royhan dan Fairuz, semoga bahtera rumah tangga berjalan teduh dan kokoh. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0433",
      "name": "Putri Rukmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0434",
      "name": "Yudha Hutapea",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0435",
      "name": "Wardah Permata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0436",
      "name": "Sugeng Astuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0437",
      "name": "Joko Aulia Christian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0438",
      "name": "Michael Imam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0439",
      "name": "Rusdiana Nindi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0440",
      "name": "Rahma Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0441",
      "name": "Ida Jelita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0442",
      "name": "Muhammad Yani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0443",
      "name": "Ika Sarif",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0444",
      "name": "Ulfa Maya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0445",
      "name": "Irfan Gilang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0446",
      "name": "Beni Virgiawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0447",
      "name": "Zayn Sebastiano",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0448",
      "name": "Azka Oka",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0449",
      "name": "Ilham Haryono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0450",
      "name": "Faiz Adi Anwar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0451",
      "name": "Hartati Rasyid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0452",
      "name": "Zaenal Hadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0453",
      "name": "Mada Krisnawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0454",
      "name": "Khairul Ayu Bayu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0455",
      "name": "Robby Vega",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0456",
      "name": "Kartika Mustofa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0457",
      "name": "Erick Arsana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0458",
      "name": "Halim Jaya Bennett",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0459",
      "name": "Faira Sofia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0460",
      "name": "Putri Nuraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0461",
      "name": "Dara Adi Bramantio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0462",
      "name": "Ibnu Rizky Alvian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0463",
      "name": "Marwan Raditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0464",
      "name": "Wawan Vanya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0465",
      "name": "Erma Maria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0466",
      "name": "Syahdan Farid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0467",
      "name": "Elisa Jaya Aziz",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0468",
      "name": "Yasmin Wulandari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0469",
      "name": "Mada Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0470",
      "name": "Prima Rukmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0471",
      "name": "Laila Sucipto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0472",
      "name": "Fatima Surya Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0473",
      "name": "Zaskia Emir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0474",
      "name": "Raka Zakaria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0475",
      "name": "Beni Sofi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0476",
      "name": "Dwi Ruben",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0477",
      "name": "Dani Winardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0478",
      "name": "Febri Dewi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0479",
      "name": "Rosita Felicia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0480",
      "name": "Ika Putra Alim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Semoga pernikahan ini membuka pintu-pintu kebaikan dan rezeki yang luas bagi Royhan dan Fairuz. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0481",
      "name": "Rini Laurentia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0482",
      "name": "Bambang Solihin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0483",
      "name": "Faris Supardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0484",
      "name": "Rama Hasan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0485",
      "name": "Ivan Mahmud",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0486",
      "name": "Ilham Hardiansyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga komunikasi selalu terbuka saat menghadapi dinamika harian. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0487",
      "name": "Fajri Ayu Bagaskara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0488",
      "name": "Ibnu Sultan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0489",
      "name": "Frans Dwi Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0490",
      "name": "Salsa Tommy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0491",
      "name": "Mia Prima",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0492",
      "name": "Ferdi Putri Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya kesabaran dan saling pengertian menjadi fondasi utama di setiap musim kehidupan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0493",
      "name": "Nur Ovi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0494",
      "name": "Yayan Sofia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0495",
      "name": "Syahdan Darman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0496",
      "name": "Novi Dicky",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0497",
      "name": "David Latif",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0498",
      "name": "Rudy Sitorus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga kalian berdua menjadi tempat pulang yang paling menenangkan satu sama lain. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0499",
      "name": "Azhar Paramita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0500",
      "name": "Risma Sutrisna",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0501",
      "name": "Wulan Yulanda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0502",
      "name": "Ika Purwanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0503",
      "name": "Meilani Sunardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0504",
      "name": "Ikbal Khairani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Biarlah rasa hormat dan kelembutan terus tumbuh seiring berjalannya waktu. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0505",
      "name": "Emir Rustam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0506",
      "name": "Ella Dwi Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0507",
      "name": "Ummi Kevin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0508",
      "name": "Julia Putra Arief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0509",
      "name": "Ardi Taufiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0510",
      "name": "Krisna Mudjiono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga setiap keputusan bersama selalu membawa kebaikan dan kejernihan hati. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0511",
      "name": "Juni Pradana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0512",
      "name": "Risa Rismawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0513",
      "name": "Roki Rista",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0514",
      "name": "Hafiz Laila",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0515",
      "name": "Dita Wawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0516",
      "name": "Nanda Qori",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Kiranya Allah menjaga hati kalian agar tetap saling menjaga dalam suka maupun duka. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0517",
      "name": "Anwar Tri Ambarita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0518",
      "name": "Eko Supriyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0519",
      "name": "Sidiq Jatmiko",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0520",
      "name": "Yuda Darsono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0521",
      "name": "Ivan Adi Artawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0522",
      "name": "Rava Gautama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Semoga rumah kalian senantiasa hidup dengan doa, syukur, dan keteduhan batin. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0523",
      "name": "Monica Fauzia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair."
    },
    {
      "id": "wish-0524",
      "name": "Dini Aulia Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga langgeng sampai akhir hayat dan dimudahkan segala urusan ke depan."
    },
    {
      "id": "wish-0525",
      "name": "Mutiara Ardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Aamiin ya Rabbal 'aalamiin, selamat menempuh babak kehidupan yang indah."
    },
    {
      "id": "wish-0526",
      "name": "Rini Hariyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga selalu diberi kesehatan, kebahagiaan, dan keberkahan yang tak terputus."
    },
    {
      "id": "wish-0527",
      "name": "Faiz Isnaini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Salam hangat dan doa terbaik dari kami untuk kalian berdua."
    },
    {
      "id": "wish-0528",
      "name": "Jannah Wawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan agar rumah tangga Roy dan Fay selalu hangat, rukun, dan penuh kasih sayang. Selamat menyusun cerita baru dengan langkah yang saling menopang dan menguatkan. Semoga setiap hari dipenuhi rasa syukur dan kebahagiaan yang sederhana namun bermakna."
    },
    {
      "id": "wish-0529",
      "name": "Santi Sutardi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0530",
      "name": "Ardi Aulia Bowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0531",
      "name": "Yulia Widyawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0532",
      "name": "Arfan Putra Amalia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0533",
      "name": "Humaira Aulia Azhari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0534",
      "name": "Dara Hanifah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0535",
      "name": "Jessica Dwi Birowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0536",
      "name": "Salsa Nani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0537",
      "name": "Yayan Purnomo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0538",
      "name": "Wardah Rista",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0539",
      "name": "Silvi Rachmawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0540",
      "name": "Yohanes Nindi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0541",
      "name": "Setiawan Aditama",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0542",
      "name": "Syarif Shinta",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0543",
      "name": "Yoga Rizky",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0544",
      "name": "Zaenal Sahputra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0545",
      "name": "Defi Indriyanti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0546",
      "name": "Jumadi Hatta",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0547",
      "name": "Niko Rudy",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0548",
      "name": "Koko Haryono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Keluarga besar turut berbahagia menyambut hari istimewa Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0549",
      "name": "Samuel Nurhalimah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0550",
      "name": "Hilda Galih",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0551",
      "name": "Beni Dewantara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0552",
      "name": "Julian Windarti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0553",
      "name": "Ardi Nur Andrian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0554",
      "name": "Azka Susilo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0555",
      "name": "Dwi Yulia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0556",
      "name": "Yani Puspita",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0557",
      "name": "Pertiwi Martina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0558",
      "name": "Dian Pandia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0559",
      "name": "Lisa Jaya Amin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0560",
      "name": "Ida Ayu Bakrie",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0561",
      "name": "Jasmine Jaya Budiman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0562",
      "name": "Dewi Tri Asmarani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0563",
      "name": "Khairul Adi Arsyad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0564",
      "name": "Fauzan Alkatiri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0565",
      "name": "Liana Julia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0566",
      "name": "Imam Jayus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0567",
      "name": "Rahmad Prasetyo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0568",
      "name": "Pipit Rifki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah, akhirnya Royhan dan Fairuz melangkah ke jenjang pernikahan yang penuh berkah. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0569",
      "name": "Budi Ida",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0570",
      "name": "Kirana Tri Ariyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0571",
      "name": "Ahmad Ayu Berlian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0572",
      "name": "Rafli Raymond",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0573",
      "name": "Latif Ayu Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0574",
      "name": "Wisnu Rizky",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0575",
      "name": "Rudy Amin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0576",
      "name": "Dian Tri Chairul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0577",
      "name": "Iwan Surya Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0578",
      "name": "Yogi Setyawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0579",
      "name": "Puji Sutarjo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0580",
      "name": "Mada Nur Amin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0581",
      "name": "Tania Neta",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0582",
      "name": "Bayu Ayu Arya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0583",
      "name": "Gema Aulia Alfarizi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0584",
      "name": "Sara Habibi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0585",
      "name": "Widya Siti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0586",
      "name": "Gema Rofiq",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0587",
      "name": "Khalid Tri Cahyono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0588",
      "name": "Rina Birowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Sebagai keluarga, kami mendoakan rumah tangga Royhan dan Fairuz selalu rukun dan harmonis. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0589",
      "name": "Rini Parhusip",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0590",
      "name": "Michael Pratiwi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0591",
      "name": "Nabila Fitri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0592",
      "name": "Desti Dwi Bintoro",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0593",
      "name": "Rusdiana Khalid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0594",
      "name": "Zihan Robi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0595",
      "name": "Joko Surya Asmarani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0596",
      "name": "Candra Rizky Alfianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0597",
      "name": "Azhar Intan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0598",
      "name": "Denny Prasetia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0599",
      "name": "Nina Mirna",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0600",
      "name": "Rizal Zaid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0601",
      "name": "Zaenal Melinda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0602",
      "name": "Lia Nur Andayani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0603",
      "name": "Mufid Yuwono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0604",
      "name": "Risma Juariah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0605",
      "name": "Fajri Dwi Cahyani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0606",
      "name": "Hasan Trianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0607",
      "name": "Dita Rizky Atmojo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0608",
      "name": "Lina Sulistiani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Turut bangga dan terharu melihat Royhan dan Fairuz resmi membangun keluarga baru. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0609",
      "name": "Safa Iman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0610",
      "name": "Ferdi Rahadian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0611",
      "name": "Tio Setia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0612",
      "name": "Ilham Muhamad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0613",
      "name": "Ibnu Sefti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0614",
      "name": "Rini Hari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0615",
      "name": "Zulfikar Heru",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0616",
      "name": "Lisa Syahrul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0617",
      "name": "Ria Octaviani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0618",
      "name": "Gita Jaya Cahyono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0619",
      "name": "Ilham Zihan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0620",
      "name": "Bella Galuh",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0621",
      "name": "Sofi Zaenal",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0622",
      "name": "Erlangga Sutopo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0623",
      "name": "Zacky Sharif",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0624",
      "name": "Azka Aulia Andayani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0625",
      "name": "Marsya Setiawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0626",
      "name": "Risma Pungky",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0627",
      "name": "Ivan Nur Arifin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0628",
      "name": "Mustofa Roy",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Selamat membangun rumah tangga yang sakinah, mawaddah, dan warahmah untuk Royhan dan Fairuz. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0629",
      "name": "Nafisah Nindi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0630",
      "name": "Dion Dwi Chandra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0631",
      "name": "Fauzan Kusuma Alvian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0632",
      "name": "Farid Hardiman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga silaturahmi antarkeluarga semakin erat dan saling menyayangi. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0633",
      "name": "Zalfa Darsono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0634",
      "name": "Mikail Titik",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0635",
      "name": "Bintang Sham",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0636",
      "name": "Dara Dwi Cahyani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Jadikan saling memaafkan dan menghargai sebagai kunci keharmonisan keluarga kecil kalian. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0637",
      "name": "Nia Safira",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0638",
      "name": "Ika Putri Aulia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0639",
      "name": "Risa Hafiz",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0640",
      "name": "Sri Yuwono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga Allah melimpahkan rezeki yang halal, berkah, dan mencukupkan kebutuhan keluarga. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0641",
      "name": "Ilham Wayan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0642",
      "name": "Tulus Arya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0643",
      "name": "Sarah Sandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0644",
      "name": "Fathur Destian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Bimbinglah satu sama lain menuju jalan kebaikan dengan penuh kesabaran dan hikmah. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0645",
      "name": "Galuh Ayu Alkatiri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga senantiasa dalam lindungan Allah SWT ke mana pun melangkah."
    },
    {
      "id": "wish-0646",
      "name": "Budi Kusumo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Aamiin ya Rabbal 'aalamiin, berbahagialah selalu Royhan dan Fairuz."
    },
    {
      "id": "wish-0647",
      "name": "Khalid Kusuma Anggraini",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Peluk hangat dan doa terbaik dari keluarga untuk kalian berdua."
    },
    {
      "id": "wish-0648",
      "name": "Faris Silalahi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa keluarga menyertai setiap langkah Royhan dan Fairuz dalam mengarungi hidup berumah tangga. Semoga rumah kalian selalu menjadi ruang tumbuh yang hangat dan penuh dukungan. Semoga menjadi pasangan yang saling melengkapi hingga menua bersama."
    },
    {
      "id": "wish-0649",
      "name": "Wina Wijoyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0650",
      "name": "Rudi Sulistia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0651",
      "name": "Titin Subrata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0652",
      "name": "Sigit Heri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0653",
      "name": "Yuli Puspitasari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0654",
      "name": "Izmi Tri Bintoro",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0655",
      "name": "Dian Oscar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0656",
      "name": "Koko Amir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0657",
      "name": "Arfan Zein",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0658",
      "name": "Fadhil Nur Alfianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0659",
      "name": "Vira Faiz",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0660",
      "name": "Rani Michael",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0661",
      "name": "Doni Sukmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0662",
      "name": "Ardi Oktavia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0663",
      "name": "Devi Darmawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0664",
      "name": "Dani Jelita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0665",
      "name": "Ratih Qori",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0666",
      "name": "Zakaria Nisa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0667",
      "name": "Jasmine Simbolon",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0668",
      "name": "Dini Misno",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0669",
      "name": "Danang Jaya Berlian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0670",
      "name": "Sefti Nugroho",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0671",
      "name": "Laksono Juanda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0672",
      "name": "Arini Dwi Amin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wihh akhirnya resmi juga nih, selamat ya Royhan dan Fairuz! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0673",
      "name": "Fikri Nahar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0674",
      "name": "Ichsan Nur Bahri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0675",
      "name": "Alif Putri Andayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0676",
      "name": "Jasmine Ananta",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0677",
      "name": "Kiki Surya Andayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0678",
      "name": "Ella Devi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0679",
      "name": "Hana Syahrul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0680",
      "name": "Dani Noer",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0681",
      "name": "Muhammad Fendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0682",
      "name": "Suryani Pramono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0683",
      "name": "Elvira Dwi Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0684",
      "name": "Akbar Kusuma Asmarani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0685",
      "name": "Yasmin Suwanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0686",
      "name": "Handi Sahara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0687",
      "name": "Elsa Andayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0688",
      "name": "Rohan Zulham",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0689",
      "name": "Haris Wahyuni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0690",
      "name": "Dimas Aulia Aditya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0691",
      "name": "Monica Sefti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0692",
      "name": "Dita Ayu Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0693",
      "name": "Hafiz Ayu Alam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0694",
      "name": "Febri Rizky Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0695",
      "name": "Diki Putri Alvian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0696",
      "name": "Dewi Suwandi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Wah gokil, dari yang tadinya masih tebak-tebakan sekarang udah sah aja! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0697",
      "name": "Dini Samuel",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0698",
      "name": "Habib Magdalena",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0699",
      "name": "Humaira Surya Ariyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0700",
      "name": "Sekar Widodo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0701",
      "name": "Kurnia Rudiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0702",
      "name": "Rahmat Andini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0703",
      "name": "Fauzi Adi Amir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0704",
      "name": "Jefri Merry",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0705",
      "name": "Tira Wahyuningrum",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0706",
      "name": "Karina Deddy",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0707",
      "name": "Zaenal Arsana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0708",
      "name": "Henny Rista",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0709",
      "name": "Elisa Heryanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0710",
      "name": "Yuliana Wahyuningrum",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0711",
      "name": "Anwar Bayu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0712",
      "name": "Esti Nur Amar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0713",
      "name": "Zikri Pratiwi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0714",
      "name": "Lia Eka Budiarto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0715",
      "name": "Putri Andrian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0716",
      "name": "Henny Ayu Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0717",
      "name": "Endah Lukman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0718",
      "name": "Irfan Sitompul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0719",
      "name": "Rafli Safira",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0720",
      "name": "Hanna Sitorus",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fay, statusnya naik level nih dari sekadar rencana jadi kenyataan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0721",
      "name": "Candra Sudarman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0722",
      "name": "Gunawan Surya Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0723",
      "name": "Puji Suwardi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0724",
      "name": "Ella Tri Bennett",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0725",
      "name": "Sari Susanti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0726",
      "name": "Hilman Tri Bayu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0727",
      "name": "Doni Dwi Arsana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0728",
      "name": "Maria Zacky",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0729",
      "name": "Rahmad Yuni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0730",
      "name": "Fajri Tiyas",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0731",
      "name": "Rachman Mulyono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0732",
      "name": "Imelda Supendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0733",
      "name": "Fredi Nauli",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0734",
      "name": "Bella Mada",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0735",
      "name": "Erick Rizky Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0736",
      "name": "Erick Dwi Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0737",
      "name": "Fahmi Nur Ananda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0738",
      "name": "Silvi Zara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0739",
      "name": "Malik Setya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0740",
      "name": "Muhammad Gerald",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0741",
      "name": "Fadhil Husni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0742",
      "name": "Wahyudi Eni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0743",
      "name": "Latif Nardi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0744",
      "name": "Pasha Nasution",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Mantap tenan, akhirnya kapal kalian berlabuh juga ke pelaminan! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0745",
      "name": "Devi Sofia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0746",
      "name": "Husni Jaya Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0747",
      "name": "Roki Ardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0748",
      "name": "Rio Tahir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0749",
      "name": "Iwan Azhari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0750",
      "name": "Zayn Mardiansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0751",
      "name": "Iwan Adi Agustina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0752",
      "name": "Zulham Eni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0753",
      "name": "Haikal Rizky Birowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0754",
      "name": "Rio Zahra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0755",
      "name": "Koko Zacky",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0756",
      "name": "Desi Ratih",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0757",
      "name": "Zaki Ismawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0758",
      "name": "Joko Surya Bayu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0759",
      "name": "Fajri Kosasih",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0760",
      "name": "Habib Pelangi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0761",
      "name": "Fahmi Eka Alkatiri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0762",
      "name": "Farah Aulia Ananda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0763",
      "name": "Hafiz Dwi Chairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0764",
      "name": "Nadia Vincent",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0765",
      "name": "Zein Fransisca",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0766",
      "name": "Vira Nababan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0767",
      "name": "Sekar Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0768",
      "name": "Julia Jaya Christian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Congratss Royhan & Fairuz! Jangan lupa sisain jatah ngopi santai setelah acara beres ya. Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0769",
      "name": "Fatima Putra Asmarani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0770",
      "name": "Mutiara Zihan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0771",
      "name": "Lukman Kesuma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0772",
      "name": "Fahmi Aulia Candra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kalau lagi debat menu makan malam, ingat prinsip win-win solution biar adem terus. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0773",
      "name": "Linda Jaya Aditya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0774",
      "name": "Iqbal Puri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0775",
      "name": "Denny Primawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0776",
      "name": "Asri Tiara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Jangan lupa saling sabar kalau salah satu lagi mode sibuk atau kurang tidur. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0777",
      "name": "Wanda Novianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0778",
      "name": "Faira Tri Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0779",
      "name": "Arman Surya Abdullah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0780",
      "name": "Bayu Emir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Semoga drama rebutan remote atau colokan charger bisa diselesaikan secara damai. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0781",
      "name": "Mirna Sharif",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0782",
      "name": "Lina Jafar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0783",
      "name": "Haris Hermanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0784",
      "name": "Siska Misbah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Kuncinya simpel: kalau lagi greget, tarik napas dulu sebelum ngomong biar nggak salah paham. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0785",
      "name": "Nida Azmi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0786",
      "name": "Aulia Putri Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0787",
      "name": "Ovi Kamal",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0788",
      "name": "Rista Mudjiono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Tetap kompak dan seru-seruan bareng ya, jangan sampai kehabisan bahan obrolan lucu. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0789",
      "name": "Zulfa Siska",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Peace terus ya, semoga langgeng dan makin bahagia tiap hari!"
    },
    {
      "id": "wish-0790",
      "name": "Sulastri Arsyad",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Lancar-lancar terus acaranya dan awet sampai kakek-nenek!"
    },
    {
      "id": "wish-0791",
      "name": "Zayn Arman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Ditunggu cerita serunya pas ketemu lagi nanti!"
    },
    {
      "id": "wish-0792",
      "name": "Koko Tri Chandra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Nah kan beneran kejadian, selamat menempuh hidup baru buat kalian berdua! Pastikan stok camilan aman di rumah biar negosiasi berjalan lancar jaya. Sehat-sehat dan bahagia selalu buat pengantin baru!"
    },
    {
      "id": "wish-0793",
      "name": "Arfan Tiyas",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#745). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Arfan Tiyas."
    },
    {
      "id": "wish-0794",
      "name": "Raina Robby",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#746). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Raina Robby."
    },
    {
      "id": "wish-0795",
      "name": "Lina Yulanda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#747)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Lina Yulanda."
    },
    {
      "id": "wish-0796",
      "name": "Zulfa Taufan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#748). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zulfa Taufan."
    },
    {
      "id": "wish-0797",
      "name": "Eni Adi Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#749). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Eni Adi Adinata."
    },
    {
      "id": "wish-0798",
      "name": "Fadhil Wahyuningrum",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#750)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fadhil Wahyuningrum."
    },
    {
      "id": "wish-0799",
      "name": "Laila Putri Bayu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#751). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Laila Putri Bayu."
    },
    {
      "id": "wish-0800",
      "name": "Esti Neni",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#752). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Esti Neni."
    },
    {
      "id": "wish-0801",
      "name": "Dini Rifki",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#753)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dini Rifki."
    },
    {
      "id": "wish-0802",
      "name": "Suryani Pratama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#754). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Suryani Pratama."
    },
    {
      "id": "wish-0803",
      "name": "Haikal Adi Cahaya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#755). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Haikal Adi Cahaya."
    },
    {
      "id": "wish-0804",
      "name": "Lestari Nur Arya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#756)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Lestari Nur Arya."
    },
    {
      "id": "wish-0805",
      "name": "Lukman William",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#757). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Lukman William."
    },
    {
      "id": "wish-0806",
      "name": "Erlangga Dimas",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#758). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erlangga Dimas."
    },
    {
      "id": "wish-0807",
      "name": "Azka Nur Aulia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#759)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Azka Nur Aulia."
    },
    {
      "id": "wish-0808",
      "name": "Muhammad Verawati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#760). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Muhammad Verawati."
    },
    {
      "id": "wish-0809",
      "name": "Rafif Rukmana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#761). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rafif Rukmana."
    },
    {
      "id": "wish-0810",
      "name": "Rina Indriyanti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#762)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rina Indriyanti."
    },
    {
      "id": "wish-0811",
      "name": "Kamal Farabi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#763). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kamal Farabi."
    },
    {
      "id": "wish-0812",
      "name": "Riki Ekawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#764). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Riki Ekawati."
    },
    {
      "id": "wish-0813",
      "name": "Angga Zainuddin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#765)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Angga Zainuddin."
    },
    {
      "id": "wish-0814",
      "name": "Petrus Aditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#766). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Petrus Aditya."
    },
    {
      "id": "wish-0815",
      "name": "Laras Putra Christian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#767). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Laras Putra Christian."
    },
    {
      "id": "wish-0816",
      "name": "Rani Supiani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#768)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rani Supiani."
    },
    {
      "id": "wish-0817",
      "name": "Joni Putra Astuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#769). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Joni Putra Astuti."
    },
    {
      "id": "wish-0818",
      "name": "Gilang Supriadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#770). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Gilang Supriadi."
    },
    {
      "id": "wish-0819",
      "name": "Bintang Galuh",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#771)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Bintang Galuh."
    },
    {
      "id": "wish-0820",
      "name": "Pertiwi Nuryanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#772). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Pertiwi Nuryanto."
    },
    {
      "id": "wish-0821",
      "name": "Cahya Mustafa",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#773). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Cahya Mustafa."
    },
    {
      "id": "wish-0822",
      "name": "Nabila Fathoni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#774)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nabila Fathoni."
    },
    {
      "id": "wish-0823",
      "name": "Dini Putra Chotib",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#775). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dini Putra Chotib."
    },
    {
      "id": "wish-0824",
      "name": "Haris Khaerudin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#776). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Haris Khaerudin."
    },
    {
      "id": "wish-0825",
      "name": "Sukma Suryana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#777)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sukma Suryana."
    },
    {
      "id": "wish-0826",
      "name": "Desti Putra Bagaskara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#778). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Desti Putra Bagaskara."
    },
    {
      "id": "wish-0827",
      "name": "Trisna Simbolon",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#779). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Trisna Simbolon."
    },
    {
      "id": "wish-0828",
      "name": "Hani Leonardo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#780)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hani Leonardo."
    },
    {
      "id": "wish-0829",
      "name": "Najwa Endrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#781). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Najwa Endrawan."
    },
    {
      "id": "wish-0830",
      "name": "Nanda Arsana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#782). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nanda Arsana."
    },
    {
      "id": "wish-0831",
      "name": "Rini Yayan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#783)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rini Yayan."
    },
    {
      "id": "wish-0832",
      "name": "Pandu Mardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#784). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Pandu Mardiyanto."
    },
    {
      "id": "wish-0833",
      "name": "Niko Darmawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#785). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Niko Darmawan."
    },
    {
      "id": "wish-0834",
      "name": "Vivi Syarif",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#786)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Vivi Syarif."
    },
    {
      "id": "wish-0835",
      "name": "Bintang Putri Amalia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#787). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Bintang Putri Amalia."
    },
    {
      "id": "wish-0836",
      "name": "Izmi Dwi Bramantio",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#788). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Izmi Dwi Bramantio."
    },
    {
      "id": "wish-0837",
      "name": "Putra Cahyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#789)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Putra Cahyadi."
    },
    {
      "id": "wish-0838",
      "name": "Rifki Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#790). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rifki Prasetyo."
    },
    {
      "id": "wish-0839",
      "name": "Salsa Sigit",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#791). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Salsa Sigit."
    },
    {
      "id": "wish-0840",
      "name": "Zulham Wina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#792)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Zulham Wina."
    },
    {
      "id": "wish-0841",
      "name": "Khairul Kusuma Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#793). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Khairul Kusuma Affandi."
    },
    {
      "id": "wish-0842",
      "name": "Hanif Ayu Aji",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#794). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hanif Ayu Aji."
    },
    {
      "id": "wish-0843",
      "name": "Gunawan Nasir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#795)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Gunawan Nasir."
    },
    {
      "id": "wish-0844",
      "name": "Ikbal Dwi Bintoro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#796). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ikbal Dwi Bintoro."
    },
    {
      "id": "wish-0845",
      "name": "Reza Tiara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#797). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Reza Tiara."
    },
    {
      "id": "wish-0846",
      "name": "Melati Desi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#798)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Melati Desi."
    },
    {
      "id": "wish-0847",
      "name": "Sidiq Gatot",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#799). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sidiq Gatot."
    },
    {
      "id": "wish-0848",
      "name": "Wisnu Titin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#800). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Wisnu Titin."
    },
    {
      "id": "wish-0849",
      "name": "Evan Eka Budiman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#801)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Evan Eka Budiman."
    },
    {
      "id": "wish-0850",
      "name": "Dara Tio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#802). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dara Tio."
    },
    {
      "id": "wish-0851",
      "name": "Dani Robert",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#803). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dani Robert."
    },
    {
      "id": "wish-0852",
      "name": "Sidiq Supriadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#804)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Sidiq Supriadi."
    },
    {
      "id": "wish-0853",
      "name": "Khairul Surya Afandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#805). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Khairul Surya Afandi."
    },
    {
      "id": "wish-0854",
      "name": "Shafira Pujiono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#806). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Shafira Pujiono."
    },
    {
      "id": "wish-0855",
      "name": "Rizki Irianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#807)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rizki Irianto."
    },
    {
      "id": "wish-0856",
      "name": "Irma Aulia Amir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#808). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Irma Aulia Amir."
    },
    {
      "id": "wish-0857",
      "name": "Silvi Morison",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#809). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Silvi Morison."
    },
    {
      "id": "wish-0858",
      "name": "Pipit Rudiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#810)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Pipit Rudiyanto."
    },
    {
      "id": "wish-0859",
      "name": "Hafiz Vega",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#811). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hafiz Vega."
    },
    {
      "id": "wish-0860",
      "name": "Lukman Dwi Akbar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#812). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Lukman Dwi Akbar."
    },
    {
      "id": "wish-0861",
      "name": "Alif Sendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#813)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Alif Sendi."
    },
    {
      "id": "wish-0862",
      "name": "Wahyudi Nurdin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#814). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Wahyudi Nurdin."
    },
    {
      "id": "wish-0863",
      "name": "Martin Yogi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#815). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Martin Yogi."
    },
    {
      "id": "wish-0864",
      "name": "Mirna Cornelius",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#816)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mirna Cornelius."
    },
    {
      "id": "wish-0865",
      "name": "Saiful Haryono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#817). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Saiful Haryono."
    },
    {
      "id": "wish-0866",
      "name": "Yusuf Hidayatullah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#818). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yusuf Hidayatullah."
    },
    {
      "id": "wish-0867",
      "name": "Zulfa Nurhayati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#819)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zulfa Nurhayati."
    },
    {
      "id": "wish-0868",
      "name": "Endah Rizky Ananta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#820). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Endah Rizky Ananta."
    },
    {
      "id": "wish-0869",
      "name": "Galuh Mauludi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#821). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Galuh Mauludi."
    },
    {
      "id": "wish-0870",
      "name": "Imam Setya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#822)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Imam Setya."
    },
    {
      "id": "wish-0871",
      "name": "Gema Rizky Budiarto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#823). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Gema Rizky Budiarto."
    },
    {
      "id": "wish-0872",
      "name": "Setiawan Pujiono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#824). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Setiawan Pujiono."
    },
    {
      "id": "wish-0873",
      "name": "Raina Sujana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#825)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Raina Sujana."
    },
    {
      "id": "wish-0874",
      "name": "Irfan Yunus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#826). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Irfan Yunus."
    },
    {
      "id": "wish-0875",
      "name": "Erma Dwi Arya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#827). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Erma Dwi Arya."
    },
    {
      "id": "wish-0876",
      "name": "Neni Jalal",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#828)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Neni Jalal."
    },
    {
      "id": "wish-0877",
      "name": "Wahyu Yadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#829). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Wahyu Yadi."
    },
    {
      "id": "wish-0878",
      "name": "Udin Rahman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#830). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Udin Rahman."
    },
    {
      "id": "wish-0879",
      "name": "Berliana Waskito",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#831)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Berliana Waskito."
    },
    {
      "id": "wish-0880",
      "name": "Mufid Mutia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#832). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Mufid Mutia."
    },
    {
      "id": "wish-0881",
      "name": "Eka Lesmana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#833). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Eka Lesmana."
    },
    {
      "id": "wish-0882",
      "name": "Indra Fajar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#834)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Indra Fajar."
    },
    {
      "id": "wish-0883",
      "name": "Rusdi Khairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#835). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rusdi Khairul."
    },
    {
      "id": "wish-0884",
      "name": "Laila Sulistia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#836). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Laila Sulistia."
    },
    {
      "id": "wish-0885",
      "name": "Arini Jaya Alfianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#837)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Arini Jaya Alfianto."
    },
    {
      "id": "wish-0886",
      "name": "Karina Sunarti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#838). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Karina Sunarti."
    },
    {
      "id": "wish-0887",
      "name": "Eni Kusuma Arifin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#839). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Eni Kusuma Arifin."
    },
    {
      "id": "wish-0888",
      "name": "Nugroho Kartono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#840)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nugroho Kartono."
    },
    {
      "id": "wish-0889",
      "name": "Siti Santi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#841). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Siti Santi."
    },
    {
      "id": "wish-0890",
      "name": "Fikri Suwandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#842). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fikri Suwandi."
    },
    {
      "id": "wish-0891",
      "name": "Mustofa Rini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#843)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mustofa Rini."
    },
    {
      "id": "wish-0892",
      "name": "Vina Komala",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#844). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Vina Komala."
    },
    {
      "id": "wish-0893",
      "name": "Lutfi Putra Chaniago",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#845). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Lutfi Putra Chaniago."
    },
    {
      "id": "wish-0894",
      "name": "Utami Monica",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#846)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Utami Monica."
    },
    {
      "id": "wish-0895",
      "name": "Hendra Surya Chaniago",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#847). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hendra Surya Chaniago."
    },
    {
      "id": "wish-0896",
      "name": "Ridho Randi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#848). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ridho Randi."
    },
    {
      "id": "wish-0897",
      "name": "Hendri Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#849)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Hendri Alfarizi."
    },
    {
      "id": "wish-0898",
      "name": "Fathur Yasmin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#850). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fathur Yasmin."
    },
    {
      "id": "wish-0899",
      "name": "Bella Ayu Ananda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#851). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Bella Ayu Ananda."
    },
    {
      "id": "wish-0900",
      "name": "Dani Ayu Andika",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#852)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dani Ayu Andika."
    },
    {
      "id": "wish-0901",
      "name": "Arman Mada",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#853). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Arman Mada."
    },
    {
      "id": "wish-0902",
      "name": "Dewi Adi Andika",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#854). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dewi Adi Andika."
    },
    {
      "id": "wish-0903",
      "name": "Izmi Eka",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#855)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Izmi Eka."
    },
    {
      "id": "wish-0904",
      "name": "Zulfa Milani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#856). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zulfa Milani."
    },
    {
      "id": "wish-0905",
      "name": "Ida Rizky Bahtiar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#857). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ida Rizky Bahtiar."
    },
    {
      "id": "wish-0906",
      "name": "Husni Eka Aditya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#858)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Husni Eka Aditya."
    },
    {
      "id": "wish-0907",
      "name": "Muhammad Hanif",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#859). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Muhammad Hanif."
    },
    {
      "id": "wish-0908",
      "name": "Henny Lasmana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#860). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Henny Lasmana."
    },
    {
      "id": "wish-0909",
      "name": "Tiara Saeful",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#861)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Tiara Saeful."
    },
    {
      "id": "wish-0910",
      "name": "Danang Lia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#862). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Danang Lia."
    },
    {
      "id": "wish-0911",
      "name": "Sandi Mikail",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#863). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sandi Mikail."
    },
    {
      "id": "wish-0912",
      "name": "Kaila Zulfa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#864)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kaila Zulfa."
    },
    {
      "id": "wish-0913",
      "name": "Wanda Pertiwi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#865). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Wanda Pertiwi."
    },
    {
      "id": "wish-0914",
      "name": "Raka Hasibuan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#866). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Raka Hasibuan."
    },
    {
      "id": "wish-0915",
      "name": "Fajri Julia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#867)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fajri Julia."
    },
    {
      "id": "wish-0916",
      "name": "Dimas Surya Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#868). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dimas Surya Azhari."
    },
    {
      "id": "wish-0917",
      "name": "Rofi Lutfiah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#869). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rofi Lutfiah."
    },
    {
      "id": "wish-0918",
      "name": "Marcell Sunaryo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#870)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Marcell Sunaryo."
    },
    {
      "id": "wish-0919",
      "name": "Rasyid Neli",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#871). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rasyid Neli."
    },
    {
      "id": "wish-0920",
      "name": "Humaira Gian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#872). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Humaira Gian."
    },
    {
      "id": "wish-0921",
      "name": "Zidan Primawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#873)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zidan Primawati."
    },
    {
      "id": "wish-0922",
      "name": "Yusuf Erlangga",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#874). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Yusuf Erlangga."
    },
    {
      "id": "wish-0923",
      "name": "Cahya Kuswanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#875). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Cahya Kuswanto."
    },
    {
      "id": "wish-0924",
      "name": "Fredi Surya Bagaskara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#876)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fredi Surya Bagaskara."
    },
    {
      "id": "wish-0925",
      "name": "Tri Michael",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#877). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tri Michael."
    },
    {
      "id": "wish-0926",
      "name": "Jessica Adi Aditya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#878). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Jessica Adi Aditya."
    },
    {
      "id": "wish-0927",
      "name": "Zaki Cahyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#879)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zaki Cahyadi."
    },
    {
      "id": "wish-0928",
      "name": "Zelda Febriyanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#880). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zelda Febriyanti."
    },
    {
      "id": "wish-0929",
      "name": "Roni Nursalim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#881). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Roni Nursalim."
    },
    {
      "id": "wish-0930",
      "name": "Beni Putri Amir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#882)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Beni Putri Amir."
    },
    {
      "id": "wish-0931",
      "name": "Tio Wijanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#883). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tio Wijanto."
    },
    {
      "id": "wish-0932",
      "name": "Elisa Neli",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#884). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Elisa Neli."
    },
    {
      "id": "wish-0933",
      "name": "Dewi Ermawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#885)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dewi Ermawan."
    },
    {
      "id": "wish-0934",
      "name": "Rido Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#886). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rido Arini."
    },
    {
      "id": "wish-0935",
      "name": "Suci Eka",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#887). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Suci Eka."
    },
    {
      "id": "wish-0936",
      "name": "Edo Putri Aulia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#888)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Edo Putri Aulia."
    },
    {
      "id": "wish-0937",
      "name": "Tio Tulus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#889). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tio Tulus."
    },
    {
      "id": "wish-0938",
      "name": "Fina Surya Aulia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#890). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fina Surya Aulia."
    },
    {
      "id": "wish-0939",
      "name": "Fatima Ayu Asmarani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#891)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fatima Ayu Asmarani."
    },
    {
      "id": "wish-0940",
      "name": "Septi Nurul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#892). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Septi Nurul."
    },
    {
      "id": "wish-0941",
      "name": "Rio Lindawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#893). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rio Lindawati."
    },
    {
      "id": "wish-0942",
      "name": "Kartika Eka Bagaskara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#894)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kartika Eka Bagaskara."
    },
    {
      "id": "wish-0943",
      "name": "Yayan Jefri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#895). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Yayan Jefri."
    },
    {
      "id": "wish-0944",
      "name": "Eni Samad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#896). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Eni Samad."
    },
    {
      "id": "wish-0945",
      "name": "Beni Ayu Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#897)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Beni Ayu Cahyani."
    },
    {
      "id": "wish-0946",
      "name": "Didik Salsa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#898). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Didik Salsa."
    },
    {
      "id": "wish-0947",
      "name": "Kiki Tri Aditama",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#899). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Kiki Tri Aditama."
    },
    {
      "id": "wish-0948",
      "name": "Herman Dwi Aji",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#900)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Herman Dwi Aji."
    },
    {
      "id": "wish-0949",
      "name": "Beni Prayitno",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#901). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Beni Prayitno."
    },
    {
      "id": "wish-0950",
      "name": "Ida Irianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#902). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ida Irianto."
    },
    {
      "id": "wish-0951",
      "name": "Wanda Titi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#903)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Wanda Titi."
    },
    {
      "id": "wish-0952",
      "name": "Titin Defri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#904). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Titin Defri."
    },
    {
      "id": "wish-0953",
      "name": "Mona Sukoco",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#905). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Mona Sukoco."
    },
    {
      "id": "wish-0954",
      "name": "Eni Surya Berlian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#906)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eni Surya Berlian."
    },
    {
      "id": "wish-0955",
      "name": "Emir Nano",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#907). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Emir Nano."
    },
    {
      "id": "wish-0956",
      "name": "Yuli Vira",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#908). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yuli Vira."
    },
    {
      "id": "wish-0957",
      "name": "Hilda Mahmud",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#909)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Hilda Mahmud."
    },
    {
      "id": "wish-0958",
      "name": "Rafli Taufiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#910). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rafli Taufiq."
    },
    {
      "id": "wish-0959",
      "name": "Oky Rahmadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#911). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Oky Rahmadi."
    },
    {
      "id": "wish-0960",
      "name": "Emir Mamat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#912)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Emir Mamat."
    },
    {
      "id": "wish-0961",
      "name": "Nafisah Yovi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#913). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nafisah Yovi."
    },
    {
      "id": "wish-0962",
      "name": "Tika Sendi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#914). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Tika Sendi."
    },
    {
      "id": "wish-0963",
      "name": "Akbar Eka Bowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#915)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Akbar Eka Bowo."
    },
    {
      "id": "wish-0964",
      "name": "Ardi Eka Abdullah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#916). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ardi Eka Abdullah."
    },
    {
      "id": "wish-0965",
      "name": "Lestari Herlina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#917). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Lestari Herlina."
    },
    {
      "id": "wish-0966",
      "name": "Fauzi Yola",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#918)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fauzi Yola."
    },
    {
      "id": "wish-0967",
      "name": "Jonathan Permatasari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#919). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Jonathan Permatasari."
    },
    {
      "id": "wish-0968",
      "name": "Joko Ayu Arman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#920). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Joko Ayu Arman."
    },
    {
      "id": "wish-0969",
      "name": "Rafli Robi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#921)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rafli Robi."
    },
    {
      "id": "wish-0970",
      "name": "Krisna Kusuma Chotib",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#922). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Krisna Kusuma Chotib."
    },
    {
      "id": "wish-0971",
      "name": "Hasan Putri Anggara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#923). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hasan Putri Anggara."
    },
    {
      "id": "wish-0972",
      "name": "Elvira Rizky Anjani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#924)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Elvira Rizky Anjani."
    },
    {
      "id": "wish-0973",
      "name": "Roki Ridwan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#925). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Roki Ridwan."
    },
    {
      "id": "wish-0974",
      "name": "Maria Leonardo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#926). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Maria Leonardo."
    },
    {
      "id": "wish-0975",
      "name": "Patra Rohan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#927)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Patra Rohan."
    },
    {
      "id": "wish-0976",
      "name": "Intan Jaya Arsyad",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#928). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Intan Jaya Arsyad."
    },
    {
      "id": "wish-0977",
      "name": "Laila Adi Bachtiar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#929). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Laila Adi Bachtiar."
    },
    {
      "id": "wish-0978",
      "name": "Bella Ayu Arya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#930)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Bella Ayu Arya."
    },
    {
      "id": "wish-0979",
      "name": "Dara Surya Armstrong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#931). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dara Surya Armstrong."
    },
    {
      "id": "wish-0980",
      "name": "Roki Nadia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#932). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Roki Nadia."
    },
    {
      "id": "wish-0981",
      "name": "Defi Tri Ariyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#933)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Defi Tri Ariyanto."
    },
    {
      "id": "wish-0982",
      "name": "Lia Surya Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#934). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lia Surya Arya."
    },
    {
      "id": "wish-0983",
      "name": "Yulanda Ismed",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#935). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Yulanda Ismed."
    },
    {
      "id": "wish-0984",
      "name": "Elvira Feri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#936)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Elvira Feri."
    },
    {
      "id": "wish-0985",
      "name": "Maharani Zainuddin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#937). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Maharani Zainuddin."
    },
    {
      "id": "wish-0986",
      "name": "Humaira Putra Cahyani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#938). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Humaira Putra Cahyani."
    },
    {
      "id": "wish-0987",
      "name": "Henny Rizky Candra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#939)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Henny Rizky Candra."
    },
    {
      "id": "wish-0988",
      "name": "Linda Febriyanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#940). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Linda Febriyanti."
    },
    {
      "id": "wish-0989",
      "name": "Rafli Suparmi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#941). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rafli Suparmi."
    },
    {
      "id": "wish-0990",
      "name": "Ibnu Pratiwi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#942)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ibnu Pratiwi."
    },
    {
      "id": "wish-0991",
      "name": "Evan Eka Bowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#943). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Evan Eka Bowo."
    },
    {
      "id": "wish-0992",
      "name": "Shinta Milani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#944). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Shinta Milani."
    },
    {
      "id": "wish-0993",
      "name": "Yani Salma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#945)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yani Salma."
    },
    {
      "id": "wish-0994",
      "name": "Elvira Putra Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#946). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Elvira Putra Arini."
    },
    {
      "id": "wish-0995",
      "name": "Erlangga Kusuma Basuki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#947). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Erlangga Kusuma Basuki."
    },
    {
      "id": "wish-0996",
      "name": "Nugroho Mustofa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#948)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nugroho Mustofa."
    },
    {
      "id": "wish-0997",
      "name": "Amira Putra Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#949). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Amira Putra Bachtiar."
    },
    {
      "id": "wish-0998",
      "name": "Edo Rakhmadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#950). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Edo Rakhmadi."
    },
    {
      "id": "wish-0999",
      "name": "Fredi Eka Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#951)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fredi Eka Alfarizi."
    },
    {
      "id": "wish-1000",
      "name": "Umar Utomo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#952). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Umar Utomo."
    },
    {
      "id": "wish-1001",
      "name": "Hani Ferdiansyah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#953). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hani Ferdiansyah."
    },
    {
      "id": "wish-1002",
      "name": "Sukma Monica",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#954)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Sukma Monica."
    },
    {
      "id": "wish-1003",
      "name": "Zaskia Hilda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#955). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Zaskia Hilda."
    },
    {
      "id": "wish-1004",
      "name": "Handi Dahlia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#956). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Handi Dahlia."
    },
    {
      "id": "wish-1005",
      "name": "Zahra Destian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#957)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zahra Destian."
    },
    {
      "id": "wish-1006",
      "name": "Fajri Sunardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#958). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fajri Sunardi."
    },
    {
      "id": "wish-1007",
      "name": "Marsya Nasution",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#959). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Marsya Nasution."
    },
    {
      "id": "wish-1008",
      "name": "Dedi Prasetia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#960)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dedi Prasetia."
    },
    {
      "id": "wish-1009",
      "name": "Gema Ningrum",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#961). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Gema Ningrum."
    },
    {
      "id": "wish-1010",
      "name": "Taufik Oka",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#962). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Taufik Oka."
    },
    {
      "id": "wish-1011",
      "name": "Niko Subiantoro",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#963)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Niko Subiantoro."
    },
    {
      "id": "wish-1012",
      "name": "Latif Muchlis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#964). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Latif Muchlis."
    },
    {
      "id": "wish-1013",
      "name": "Nurul Mentari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#965). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nurul Mentari."
    },
    {
      "id": "wish-1014",
      "name": "Rani Martin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#966)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rani Martin."
    },
    {
      "id": "wish-1015",
      "name": "Bella Kusuma Berlian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#967). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Bella Kusuma Berlian."
    },
    {
      "id": "wish-1016",
      "name": "Citra Suryani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#968). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Citra Suryani."
    },
    {
      "id": "wish-1017",
      "name": "Wina Dananjaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#969)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Wina Dananjaya."
    },
    {
      "id": "wish-1018",
      "name": "Devi Tri Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#970). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Devi Tri Arini."
    },
    {
      "id": "wish-1019",
      "name": "Dita Marlina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#971). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dita Marlina."
    },
    {
      "id": "wish-1020",
      "name": "Izmi Sendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#972)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Izmi Sendi."
    },
    {
      "id": "wish-1021",
      "name": "Rani Mardiana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#973). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rani Mardiana."
    },
    {
      "id": "wish-1022",
      "name": "Yuda Selvi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#974). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yuda Selvi."
    },
    {
      "id": "wish-1023",
      "name": "Azhar Rizky Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#975)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Azhar Rizky Ambarita."
    },
    {
      "id": "wish-1024",
      "name": "Putri Yolanda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#976). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Putri Yolanda."
    },
    {
      "id": "wish-1025",
      "name": "Andi Munawar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#977). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Andi Munawar."
    },
    {
      "id": "wish-1026",
      "name": "Fauzi Prasetio",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#978)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fauzi Prasetio."
    },
    {
      "id": "wish-1027",
      "name": "Sahar Satria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#979). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sahar Satria."
    },
    {
      "id": "wish-1028",
      "name": "Nita Endrawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#980). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nita Endrawan."
    },
    {
      "id": "wish-1029",
      "name": "Susi Suryo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#981)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Susi Suryo."
    },
    {
      "id": "wish-1030",
      "name": "Putra Alfianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#982). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Putra Alfianto."
    },
    {
      "id": "wish-1031",
      "name": "Rizal Febriani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#983). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rizal Febriani."
    },
    {
      "id": "wish-1032",
      "name": "Kurnia Ayu Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#984)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kurnia Ayu Ambarita."
    },
    {
      "id": "wish-1033",
      "name": "Sara Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#985). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sara Abadi."
    },
    {
      "id": "wish-1034",
      "name": "Asri Neli",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#986). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Asri Neli."
    },
    {
      "id": "wish-1035",
      "name": "Mufid Michelle",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#987)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mufid Michelle."
    },
    {
      "id": "wish-1036",
      "name": "Octavia Ferdinand",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#988). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Octavia Ferdinand."
    },
    {
      "id": "wish-1037",
      "name": "Umar Hastuti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#989). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Umar Hastuti."
    },
    {
      "id": "wish-1038",
      "name": "Emir Wilson",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#990)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Emir Wilson."
    },
    {
      "id": "wish-1039",
      "name": "Fahmi Heryanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#991). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Fahmi Heryanto."
    },
    {
      "id": "wish-1040",
      "name": "Erna Eka Akbar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#992). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erna Eka Akbar."
    },
    {
      "id": "wish-1041",
      "name": "Dara Aulia Andayani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#993)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dara Aulia Andayani."
    },
    {
      "id": "wish-1042",
      "name": "Eka Shelly",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#994). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Eka Shelly."
    },
    {
      "id": "wish-1043",
      "name": "Elsa Kusuma Chaniago",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#995). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Elsa Kusuma Chaniago."
    },
    {
      "id": "wish-1044",
      "name": "Desti Aulia Candra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#996)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Desti Aulia Candra."
    },
    {
      "id": "wish-1045",
      "name": "Ria Zidan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#997). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ria Zidan."
    },
    {
      "id": "wish-1046",
      "name": "Zihan Nurjanah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#998). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zihan Nurjanah."
    },
    {
      "id": "wish-1047",
      "name": "Roki Suharman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#999)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Roki Suharman."
    },
    {
      "id": "wish-1048",
      "name": "Erna Mahfud",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1000). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Erna Mahfud."
    },
    {
      "id": "wish-1049",
      "name": "Erlangga Roki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1001). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Erlangga Roki."
    },
    {
      "id": "wish-1050",
      "name": "Imam Eka Azmi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1002)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Imam Eka Azmi."
    },
    {
      "id": "wish-1051",
      "name": "Shinta Pradipta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1003). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Shinta Pradipta."
    },
    {
      "id": "wish-1052",
      "name": "Zara Yuniarti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1004). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zara Yuniarti."
    },
    {
      "id": "wish-1053",
      "name": "Laila Erwin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1005)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Laila Erwin."
    },
    {
      "id": "wish-1054",
      "name": "Nafisah Mayangsari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1006). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Nafisah Mayangsari."
    },
    {
      "id": "wish-1055",
      "name": "Fadhil Waskito",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1007). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Fadhil Waskito."
    },
    {
      "id": "wish-1056",
      "name": "Juni Dwi Aditama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1008)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Juni Dwi Aditama."
    },
    {
      "id": "wish-1057",
      "name": "Ratna Ruslan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1009). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ratna Ruslan."
    },
    {
      "id": "wish-1058",
      "name": "Kartika Aulia Basuki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1010). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Kartika Aulia Basuki."
    },
    {
      "id": "wish-1059",
      "name": "Fauzi Putra Akbar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1011)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fauzi Putra Akbar."
    },
    {
      "id": "wish-1060",
      "name": "Nisa Muslim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1012). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Nisa Muslim."
    },
    {
      "id": "wish-1061",
      "name": "Anisa Omar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1013). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Anisa Omar."
    },
    {
      "id": "wish-1062",
      "name": "Vita Prasetia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1014)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Vita Prasetia."
    },
    {
      "id": "wish-1063",
      "name": "Kurnia Miftah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1015). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kurnia Miftah."
    },
    {
      "id": "wish-1064",
      "name": "Gilang Nurlaila",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1016). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Gilang Nurlaila."
    },
    {
      "id": "wish-1065",
      "name": "Kevin Ridho",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1017)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Kevin Ridho."
    },
    {
      "id": "wish-1066",
      "name": "Zidan Mahmud",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1018). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zidan Mahmud."
    },
    {
      "id": "wish-1067",
      "name": "Feri Nur Anugerah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1019). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Feri Nur Anugerah."
    },
    {
      "id": "wish-1068",
      "name": "Lina Putra Artawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1020)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Lina Putra Artawan."
    },
    {
      "id": "wish-1069",
      "name": "Rifki Riki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1021). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rifki Riki."
    },
    {
      "id": "wish-1070",
      "name": "Hanna Tri Chaniago",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1022). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hanna Tri Chaniago."
    },
    {
      "id": "wish-1071",
      "name": "Sandra Emir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1023)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sandra Emir."
    },
    {
      "id": "wish-1072",
      "name": "Irfan Nur Anggraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1024). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Irfan Nur Anggraini."
    },
    {
      "id": "wish-1073",
      "name": "Pungky Roli",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1025). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Pungky Roli."
    },
    {
      "id": "wish-1074",
      "name": "Rudy Adinata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1026)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rudy Adinata."
    },
    {
      "id": "wish-1075",
      "name": "Subhan Astuti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1027). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Subhan Astuti."
    },
    {
      "id": "wish-1076",
      "name": "Rosita Pujiono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1028). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rosita Pujiono."
    },
    {
      "id": "wish-1077",
      "name": "Yogi Hani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1029)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yogi Hani."
    },
    {
      "id": "wish-1078",
      "name": "Oky Sumardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1030). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Oky Sumardi."
    },
    {
      "id": "wish-1079",
      "name": "Latif Teresa",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1031). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Latif Teresa."
    },
    {
      "id": "wish-1080",
      "name": "Yohanes Nabila",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1032)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yohanes Nabila."
    },
    {
      "id": "wish-1081",
      "name": "Eka Nur Aditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1033). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Eka Nur Aditya."
    },
    {
      "id": "wish-1082",
      "name": "Julian Sulastri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1034). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Julian Sulastri."
    },
    {
      "id": "wish-1083",
      "name": "Mega Sovia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1035)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mega Sovia."
    },
    {
      "id": "wish-1084",
      "name": "Desti Putra Chandra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1036). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Desti Putra Chandra."
    },
    {
      "id": "wish-1085",
      "name": "Bella Putra Andrian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1037). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Bella Putra Andrian."
    },
    {
      "id": "wish-1086",
      "name": "Nur Bramantio",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1038)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nur Bramantio."
    },
    {
      "id": "wish-1087",
      "name": "Umar Mubarok",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1039). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Umar Mubarok."
    },
    {
      "id": "wish-1088",
      "name": "Dewi Jaya Arsyad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1040). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dewi Jaya Arsyad."
    },
    {
      "id": "wish-1089",
      "name": "Gema Muladi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1041)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Gema Muladi."
    },
    {
      "id": "wish-1090",
      "name": "Dedi Dahlia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1042). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dedi Dahlia."
    },
    {
      "id": "wish-1091",
      "name": "Aprilia Firdaus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1043). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Aprilia Firdaus."
    },
    {
      "id": "wish-1092",
      "name": "Satria Salsa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1044)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Satria Salsa."
    },
    {
      "id": "wish-1093",
      "name": "Nida Shafira",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1045). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nida Shafira."
    },
    {
      "id": "wish-1094",
      "name": "Hanna Eka Arya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1046). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hanna Eka Arya."
    },
    {
      "id": "wish-1095",
      "name": "Malik Zulkarnaen",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1047)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Malik Zulkarnaen."
    },
    {
      "id": "wish-1096",
      "name": "Desti Ria",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1048). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Desti Ria."
    },
    {
      "id": "wish-1097",
      "name": "Hana Delia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1049). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hana Delia."
    },
    {
      "id": "wish-1098",
      "name": "Eka Irawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1050)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eka Irawan."
    },
    {
      "id": "wish-1099",
      "name": "Kamal Ayu Chairul",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1051). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kamal Ayu Chairul."
    },
    {
      "id": "wish-1100",
      "name": "Azka Farid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1052). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Azka Farid."
    },
    {
      "id": "wish-1101",
      "name": "Vita Yovita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1053)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Vita Yovita."
    },
    {
      "id": "wish-1102",
      "name": "Ines Nur Akbar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1054). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ines Nur Akbar."
    },
    {
      "id": "wish-1103",
      "name": "Lia Rama",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1055). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Lia Rama."
    },
    {
      "id": "wish-1104",
      "name": "Fahmi Hariyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1056)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fahmi Hariyanto."
    },
    {
      "id": "wish-1105",
      "name": "Nadia Bintoro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1057). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nadia Bintoro."
    },
    {
      "id": "wish-1106",
      "name": "Erick Syahrul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1058). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erick Syahrul."
    },
    {
      "id": "wish-1107",
      "name": "Tirta Yoga",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1059)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Tirta Yoga."
    },
    {
      "id": "wish-1108",
      "name": "Kartika Muslim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1060). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Kartika Muslim."
    },
    {
      "id": "wish-1109",
      "name": "Humaira Pungky",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1061). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Humaira Pungky."
    },
    {
      "id": "wish-1110",
      "name": "Rachman Hendra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1062)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rachman Hendra."
    },
    {
      "id": "wish-1111",
      "name": "Syahdan Emir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1063). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Syahdan Emir."
    },
    {
      "id": "wish-1112",
      "name": "Imam Toni",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1064). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Imam Toni."
    },
    {
      "id": "wish-1113",
      "name": "Erick Erna",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1065)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Erick Erna."
    },
    {
      "id": "wish-1114",
      "name": "Dina Putri Berlian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1066). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dina Putri Berlian."
    },
    {
      "id": "wish-1115",
      "name": "Novita Haris",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1067). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Novita Haris."
    },
    {
      "id": "wish-1116",
      "name": "Titi Suryanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1068)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Titi Suryanto."
    },
    {
      "id": "wish-1117",
      "name": "Nia Junaidi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1069). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nia Junaidi."
    },
    {
      "id": "wish-1118",
      "name": "Mona Taufan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1070). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Mona Taufan."
    },
    {
      "id": "wish-1119",
      "name": "Rizal Valentino",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1071)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rizal Valentino."
    },
    {
      "id": "wish-1120",
      "name": "Erna Yani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1072). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Erna Yani."
    },
    {
      "id": "wish-1121",
      "name": "Gita Rizky Afandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1073). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gita Rizky Afandi."
    },
    {
      "id": "wish-1122",
      "name": "Linda Kasmidi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1074)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Linda Kasmidi."
    },
    {
      "id": "wish-1123",
      "name": "Suryani Hisyam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1075). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Suryani Hisyam."
    },
    {
      "id": "wish-1124",
      "name": "Julia Suryadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1076). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Julia Suryadi."
    },
    {
      "id": "wish-1125",
      "name": "Selvi Meriana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1077)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Selvi Meriana."
    },
    {
      "id": "wish-1126",
      "name": "Ardi Nur Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1078). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ardi Nur Anggara."
    },
    {
      "id": "wish-1127",
      "name": "Rido Khalifah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1079). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rido Khalifah."
    },
    {
      "id": "wish-1128",
      "name": "Evan Lucas",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1080)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Evan Lucas."
    },
    {
      "id": "wish-1129",
      "name": "Fikri Mahmudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1081). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Fikri Mahmudi."
    },
    {
      "id": "wish-1130",
      "name": "Gema Nur Alfianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1082). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Gema Nur Alfianto."
    },
    {
      "id": "wish-1131",
      "name": "Danang Rochman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1083)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Danang Rochman."
    },
    {
      "id": "wish-1132",
      "name": "Raina Kusumah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1084). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Raina Kusumah."
    },
    {
      "id": "wish-1133",
      "name": "Kaila Jatmiko",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1085). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Kaila Jatmiko."
    },
    {
      "id": "wish-1134",
      "name": "Nia Astuti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1086)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nia Astuti."
    },
    {
      "id": "wish-1135",
      "name": "Danang Dimas",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1087). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Danang Dimas."
    },
    {
      "id": "wish-1136",
      "name": "Yosef Victoria",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1088). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yosef Victoria."
    },
    {
      "id": "wish-1137",
      "name": "Handi Wildan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1089)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Handi Wildan."
    },
    {
      "id": "wish-1138",
      "name": "Dion Kusuma Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1090). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dion Kusuma Arya."
    },
    {
      "id": "wish-1139",
      "name": "Husni Surya Anugerah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1091). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Husni Surya Anugerah."
    },
    {
      "id": "wish-1140",
      "name": "Hanna Windarti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1092)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hanna Windarti."
    },
    {
      "id": "wish-1141",
      "name": "Sarah Kusumaningrum",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1093). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sarah Kusumaningrum."
    },
    {
      "id": "wish-1142",
      "name": "Monica Nandang",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1094). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Monica Nandang."
    },
    {
      "id": "wish-1143",
      "name": "Handi Rizky Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1095)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Handi Rizky Abadi."
    },
    {
      "id": "wish-1144",
      "name": "Julian Ayu Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1096). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Julian Ayu Bachtiar."
    },
    {
      "id": "wish-1145",
      "name": "Sigit Emir",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1097). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sigit Emir."
    },
    {
      "id": "wish-1146",
      "name": "Herlina Mulyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1098)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Herlina Mulyadi."
    },
    {
      "id": "wish-1147",
      "name": "Azka Tri Anugerah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1099). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Azka Tri Anugerah."
    },
    {
      "id": "wish-1148",
      "name": "Jessica Sitorus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1100). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Jessica Sitorus."
    },
    {
      "id": "wish-1149",
      "name": "Mada Rizky Armstrong",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1101)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mada Rizky Armstrong."
    },
    {
      "id": "wish-1150",
      "name": "Dina Lutfiah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1102). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dina Lutfiah."
    },
    {
      "id": "wish-1151",
      "name": "Novi Rian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1103). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Novi Rian."
    },
    {
      "id": "wish-1152",
      "name": "Rifki Muhamad",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1104)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rifki Muhamad."
    },
    {
      "id": "wish-1153",
      "name": "Galuh Aulia Azmi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1105). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Galuh Aulia Azmi."
    },
    {
      "id": "wish-1154",
      "name": "Rizal Azmi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1106). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rizal Azmi."
    },
    {
      "id": "wish-1155",
      "name": "Irma Rizky Ananda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1107)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Irma Rizky Ananda."
    },
    {
      "id": "wish-1156",
      "name": "Edo Sherly",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1108). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Edo Sherly."
    },
    {
      "id": "wish-1157",
      "name": "Selvi Rahmah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1109). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Selvi Rahmah."
    },
    {
      "id": "wish-1158",
      "name": "Aulia Putri Birowo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1110)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Aulia Putri Birowo."
    },
    {
      "id": "wish-1159",
      "name": "Ismail Sain",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1111). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ismail Sain."
    },
    {
      "id": "wish-1160",
      "name": "Henny Ayu Ambarita",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1112). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Henny Ayu Ambarita."
    },
    {
      "id": "wish-1161",
      "name": "Rudi Rahmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1113)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rudi Rahmawati."
    },
    {
      "id": "wish-1162",
      "name": "Esti Eka Adinata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1114). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Esti Eka Adinata."
    },
    {
      "id": "wish-1163",
      "name": "Tri Patra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1115). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Tri Patra."
    },
    {
      "id": "wish-1164",
      "name": "Hanif Suhari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1116)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hanif Suhari."
    },
    {
      "id": "wish-1165",
      "name": "Nafisah Syahrani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1117). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nafisah Syahrani."
    },
    {
      "id": "wish-1166",
      "name": "Okta Komala",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1118). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Okta Komala."
    },
    {
      "id": "wish-1167",
      "name": "Nadila Kennedy",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1119)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Nadila Kennedy."
    },
    {
      "id": "wish-1168",
      "name": "Kevin Tri Candra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1120). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Kevin Tri Candra."
    },
    {
      "id": "wish-1169",
      "name": "David Jelita",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1121). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari David Jelita."
    },
    {
      "id": "wish-1170",
      "name": "Aditya Kusuma Andika",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1122)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Aditya Kusuma Andika."
    },
    {
      "id": "wish-1171",
      "name": "Tio Titik",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1123). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tio Titik."
    },
    {
      "id": "wish-1172",
      "name": "Farah Dwi Alfianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1124). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Farah Dwi Alfianto."
    },
    {
      "id": "wish-1173",
      "name": "Rudi Ningsih",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1125)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rudi Ningsih."
    },
    {
      "id": "wish-1174",
      "name": "Listia Suhairi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1126). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Listia Suhairi."
    },
    {
      "id": "wish-1175",
      "name": "Sri Gunawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1127). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sri Gunawan."
    },
    {
      "id": "wish-1176",
      "name": "Ida Tirta",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1128)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ida Tirta."
    },
    {
      "id": "wish-1177",
      "name": "Yohanes Sartika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1129). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Yohanes Sartika."
    },
    {
      "id": "wish-1178",
      "name": "Wulan Kurniasih",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1130). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Wulan Kurniasih."
    },
    {
      "id": "wish-1179",
      "name": "Taufik Kusumah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1131)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Taufik Kusumah."
    },
    {
      "id": "wish-1180",
      "name": "Laksono Jaya Bahtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1132). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laksono Jaya Bahtiar."
    },
    {
      "id": "wish-1181",
      "name": "Tri Hudori",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1133). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Tri Hudori."
    },
    {
      "id": "wish-1182",
      "name": "Eka Kairul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1134)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eka Kairul."
    },
    {
      "id": "wish-1183",
      "name": "Salma Faris",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1135). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Salma Faris."
    },
    {
      "id": "wish-1184",
      "name": "Kevin Sutrisna",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1136). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Kevin Sutrisna."
    },
    {
      "id": "wish-1185",
      "name": "Maya Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1137)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Maya Siregar."
    },
    {
      "id": "wish-1186",
      "name": "Zainal Jayus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1138). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zainal Jayus."
    },
    {
      "id": "wish-1187",
      "name": "Nia Prasetya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1139). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nia Prasetya."
    },
    {
      "id": "wish-1188",
      "name": "Fathur Taufik",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1140)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fathur Taufik."
    },
    {
      "id": "wish-1189",
      "name": "Ichsan Milani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1141). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ichsan Milani."
    },
    {
      "id": "wish-1190",
      "name": "Berliana Cornelius",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1142). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Berliana Cornelius."
    },
    {
      "id": "wish-1191",
      "name": "Widya Elman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1143)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Widya Elman."
    },
    {
      "id": "wish-1192",
      "name": "Hasan Tri Bachtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1144). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hasan Tri Bachtiar."
    },
    {
      "id": "wish-1193",
      "name": "Sakina Mutiara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1145). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sakina Mutiara."
    },
    {
      "id": "wish-1194",
      "name": "Wawan Ernawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1146)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Wawan Ernawati."
    },
    {
      "id": "wish-1195",
      "name": "Intan Yulianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1147). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Intan Yulianto."
    },
    {
      "id": "wish-1196",
      "name": "Hartati Putra Arya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1148). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hartati Putra Arya."
    },
    {
      "id": "wish-1197",
      "name": "Sofyan Maimunah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1149)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sofyan Maimunah."
    },
    {
      "id": "wish-1198",
      "name": "Hanna Nur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1150). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hanna Nur."
    },
    {
      "id": "wish-1199",
      "name": "Prasetyo Rafif",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1151). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Prasetyo Rafif."
    },
    {
      "id": "wish-1200",
      "name": "Eni Hutomo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1152)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eni Hutomo."
    },
    {
      "id": "wish-1201",
      "name": "Candra Kusuma Ananta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1153). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Candra Kusuma Ananta."
    },
    {
      "id": "wish-1202",
      "name": "Suci Wayan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1154). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Suci Wayan."
    },
    {
      "id": "wish-1203",
      "name": "Izmi Uno",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1155)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Izmi Uno."
    },
    {
      "id": "wish-1204",
      "name": "Salma Pradana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1156). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Salma Pradana."
    },
    {
      "id": "wish-1205",
      "name": "Dian Aulia Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1157). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dian Aulia Adinata."
    },
    {
      "id": "wish-1206",
      "name": "Murni Syahdan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1158)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Murni Syahdan."
    },
    {
      "id": "wish-1207",
      "name": "Ichsan Suharman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1159). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ichsan Suharman."
    },
    {
      "id": "wish-1208",
      "name": "Vera Alim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1160). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Vera Alim."
    },
    {
      "id": "wish-1209",
      "name": "Beni Salim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1161)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Beni Salim."
    },
    {
      "id": "wish-1210",
      "name": "Lutfi Putri Amir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1162). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lutfi Putri Amir."
    },
    {
      "id": "wish-1211",
      "name": "Syahdan Trisno",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1163). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Syahdan Trisno."
    },
    {
      "id": "wish-1212",
      "name": "Laras Jaya Ali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1164)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Laras Jaya Ali."
    },
    {
      "id": "wish-1213",
      "name": "Wina Suparmi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1165). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Wina Suparmi."
    },
    {
      "id": "wish-1214",
      "name": "Nurul Zaki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1166). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nurul Zaki."
    },
    {
      "id": "wish-1215",
      "name": "Farid Ricky",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1167)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Farid Ricky."
    },
    {
      "id": "wish-1216",
      "name": "Zakaria Kusuma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1168). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zakaria Kusuma."
    },
    {
      "id": "wish-1217",
      "name": "Dian Dwi Anwar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1169). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dian Dwi Anwar."
    },
    {
      "id": "wish-1218",
      "name": "Lutfi Uchiha",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1170)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Lutfi Uchiha."
    },
    {
      "id": "wish-1219",
      "name": "Rosita Gian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1171). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rosita Gian."
    },
    {
      "id": "wish-1220",
      "name": "Febri Larasati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1172). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Febri Larasati."
    },
    {
      "id": "wish-1221",
      "name": "Rosita Irwan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1173)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rosita Irwan."
    },
    {
      "id": "wish-1222",
      "name": "Hendra Alvian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1174). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hendra Alvian."
    },
    {
      "id": "wish-1223",
      "name": "Zacky Panji",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1175). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Zacky Panji."
    },
    {
      "id": "wish-1224",
      "name": "Oscar Evan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1176)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Oscar Evan."
    },
    {
      "id": "wish-1225",
      "name": "Suryani Listiani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1177). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Suryani Listiani."
    },
    {
      "id": "wish-1226",
      "name": "Joni Mutia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1178). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Joni Mutia."
    },
    {
      "id": "wish-1227",
      "name": "Husni Hutagalung",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1179)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Husni Hutagalung."
    },
    {
      "id": "wish-1228",
      "name": "Monica Tawfiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1180). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Monica Tawfiq."
    },
    {
      "id": "wish-1229",
      "name": "Novi Nurul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1181). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Novi Nurul."
    },
    {
      "id": "wish-1230",
      "name": "Jaka Putra Alfianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1182)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Jaka Putra Alfianto."
    },
    {
      "id": "wish-1231",
      "name": "Rachman Meriana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1183). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rachman Meriana."
    },
    {
      "id": "wish-1232",
      "name": "Jamal Junaedi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1184). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Jamal Junaedi."
    },
    {
      "id": "wish-1233",
      "name": "Yasmin Nita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1185)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yasmin Nita."
    },
    {
      "id": "wish-1234",
      "name": "Fredi Rizky Basuki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1186). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fredi Rizky Basuki."
    },
    {
      "id": "wish-1235",
      "name": "Erna Ruhiyat",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1187). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Erna Ruhiyat."
    },
    {
      "id": "wish-1236",
      "name": "Desi Rizky Bintoro",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1188)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Desi Rizky Bintoro."
    },
    {
      "id": "wish-1237",
      "name": "Zulham Hendrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1189). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Zulham Hendrawan."
    },
    {
      "id": "wish-1238",
      "name": "Safa Gabriela",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1190). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Safa Gabriela."
    },
    {
      "id": "wish-1239",
      "name": "Karina Surya Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1191)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Karina Surya Ambarita."
    },
    {
      "id": "wish-1240",
      "name": "Laras Rizky Alfarizi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1192). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laras Rizky Alfarizi."
    },
    {
      "id": "wish-1241",
      "name": "Handi Dwi Chandra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1193). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Handi Dwi Chandra."
    },
    {
      "id": "wish-1242",
      "name": "Anisa Yunita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1194)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Anisa Yunita."
    },
    {
      "id": "wish-1243",
      "name": "Wanda Laksono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1195). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Wanda Laksono."
    },
    {
      "id": "wish-1244",
      "name": "Khairul Kusuma Arifin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1196). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Khairul Kusuma Arifin."
    },
    {
      "id": "wish-1245",
      "name": "Ikbal Nurul",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1197)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ikbal Nurul."
    },
    {
      "id": "wish-1246",
      "name": "Juni Putra Bintoro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1198). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Juni Putra Bintoro."
    },
    {
      "id": "wish-1247",
      "name": "Feri Sulistiyo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1199). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Feri Sulistiyo."
    },
    {
      "id": "wish-1248",
      "name": "Eka Surya Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1200)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eka Surya Bachtiar."
    },
    {
      "id": "wish-1249",
      "name": "Risa Listyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1201). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Risa Listyo."
    },
    {
      "id": "wish-1250",
      "name": "Budi Afandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1202). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Budi Afandi."
    },
    {
      "id": "wish-1251",
      "name": "Faira Ria",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1203)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Faira Ria."
    },
    {
      "id": "wish-1252",
      "name": "Dion Ramadhan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1204). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dion Ramadhan."
    },
    {
      "id": "wish-1253",
      "name": "Ichsan Sutari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1205). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ichsan Sutari."
    },
    {
      "id": "wish-1254",
      "name": "Kartika Putri Budiarto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1206)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kartika Putri Budiarto."
    },
    {
      "id": "wish-1255",
      "name": "Ahmad Yoga",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "initial",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1207). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ahmad Yoga."
    },
    {
      "id": "wish-1256",
      "name": "Frans Jaya Atmojo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "initial",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1208). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Frans Jaya Atmojo."
    },
    {
      "id": "wish-1257",
      "name": "Monica Ryo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "initial",
      "text": "Selamat ya Roy dan Fairuz (#1209)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Monica Ryo."
    }
  ],
  "liveStreamQueue": [
    {
      "id": "wish-1258",
      "name": "Sulastri Rahmah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1210). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Sulastri Rahmah."
    },
    {
      "id": "wish-1259",
      "name": "Hasan Ramadhani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1211). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hasan Ramadhani."
    },
    {
      "id": "wish-1260",
      "name": "Prima Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1212)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Prima Ramadhan."
    },
    {
      "id": "wish-1261",
      "name": "Syahdan Umar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1213). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Syahdan Umar."
    },
    {
      "id": "wish-1262",
      "name": "Putri Muji",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1214). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Putri Muji."
    },
    {
      "id": "wish-1263",
      "name": "Hanna Tri Andika",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1215)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Hanna Tri Andika."
    },
    {
      "id": "wish-1264",
      "name": "Febri Mursalin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1216). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Febri Mursalin."
    },
    {
      "id": "wish-1265",
      "name": "Zakaria Suminto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1217). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Zakaria Suminto."
    },
    {
      "id": "wish-1266",
      "name": "Frans Raymond",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1218)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Frans Raymond."
    },
    {
      "id": "wish-1267",
      "name": "Subhan Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1219). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Subhan Azhari."
    },
    {
      "id": "wish-1268",
      "name": "Eko Rava",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1220). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Eko Rava."
    },
    {
      "id": "wish-1269",
      "name": "Fadhil Jaya Ananta",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1221)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fadhil Jaya Ananta."
    },
    {
      "id": "wish-1270",
      "name": "Irma Putri Armstrong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1222). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Irma Putri Armstrong."
    },
    {
      "id": "wish-1271",
      "name": "Dion Sarah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1223). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dion Sarah."
    },
    {
      "id": "wish-1272",
      "name": "Didik Harjono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1224)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Didik Harjono."
    },
    {
      "id": "wish-1273",
      "name": "Ella Putri Bintoro",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1225). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ella Putri Bintoro."
    },
    {
      "id": "wish-1274",
      "name": "Pandu Jelita",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1226). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Pandu Jelita."
    },
    {
      "id": "wish-1275",
      "name": "Muhammad Koeswoyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1227)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Muhammad Koeswoyo."
    },
    {
      "id": "wish-1276",
      "name": "Arini Surya Berlian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1228). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Arini Surya Berlian."
    },
    {
      "id": "wish-1277",
      "name": "Nita Ruben",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1229). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nita Ruben."
    },
    {
      "id": "wish-1278",
      "name": "Herlina Rachman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1230)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Herlina Rachman."
    },
    {
      "id": "wish-1279",
      "name": "Lutfi Kusuma Ananta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1231). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Lutfi Kusuma Ananta."
    },
    {
      "id": "wish-1280",
      "name": "Salma Liana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1232). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Salma Liana."
    },
    {
      "id": "wish-1281",
      "name": "Ivan Putri Bima",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1233)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ivan Putri Bima."
    },
    {
      "id": "wish-1282",
      "name": "Niko Yayan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1234). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Niko Yayan."
    },
    {
      "id": "wish-1283",
      "name": "Neo Sandy",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1235). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Neo Sandy."
    },
    {
      "id": "wish-1284",
      "name": "Khalid Husni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1236)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Khalid Husni."
    },
    {
      "id": "wish-1285",
      "name": "Rista Valerie",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1237). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rista Valerie."
    },
    {
      "id": "wish-1286",
      "name": "Permana Oscar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1238). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Permana Oscar."
    },
    {
      "id": "wish-1287",
      "name": "Tiara Tono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1239)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Tiara Tono."
    },
    {
      "id": "wish-1288",
      "name": "Kamal Ayu Cahyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1240). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Kamal Ayu Cahyadi."
    },
    {
      "id": "wish-1289",
      "name": "Dedi Nur Azmi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1241). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dedi Nur Azmi."
    },
    {
      "id": "wish-1290",
      "name": "Asri Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1242)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Asri Firmansyah."
    },
    {
      "id": "wish-1291",
      "name": "Arini Ong",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1243). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Arini Ong."
    },
    {
      "id": "wish-1292",
      "name": "Ines Dwi Anugerah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1244). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ines Dwi Anugerah."
    },
    {
      "id": "wish-1293",
      "name": "Fajri Rizky Alvian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1245)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fajri Rizky Alvian."
    },
    {
      "id": "wish-1294",
      "name": "Listia Aulia Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1246). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Listia Aulia Azhari."
    },
    {
      "id": "wish-1295",
      "name": "Dewi Rudianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1247). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dewi Rudianto."
    },
    {
      "id": "wish-1296",
      "name": "Oky Fathoni",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1248)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Oky Fathoni."
    },
    {
      "id": "wish-1297",
      "name": "Melati Puspita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1249). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Melati Puspita."
    },
    {
      "id": "wish-1298",
      "name": "Ferdi Wirawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1250). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ferdi Wirawan."
    },
    {
      "id": "wish-1299",
      "name": "Alif Rafdi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1251)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Alif Rafdi."
    },
    {
      "id": "wish-1300",
      "name": "Pertiwi Mardiyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1252). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Pertiwi Mardiyanto."
    },
    {
      "id": "wish-1301",
      "name": "Tirta Hutomo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1253). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Tirta Hutomo."
    },
    {
      "id": "wish-1302",
      "name": "Fina Aulia Alam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1254)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fina Aulia Alam."
    },
    {
      "id": "wish-1303",
      "name": "Pandu Torang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1255). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Pandu Torang."
    },
    {
      "id": "wish-1304",
      "name": "Jamal Rifki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1256). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Jamal Rifki."
    },
    {
      "id": "wish-1305",
      "name": "Rifki Mursalin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1257)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rifki Mursalin."
    },
    {
      "id": "wish-1306",
      "name": "Zidan Otin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1258). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zidan Otin."
    },
    {
      "id": "wish-1307",
      "name": "Latif Kautsar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1259). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Latif Kautsar."
    },
    {
      "id": "wish-1308",
      "name": "Dini Rizky Bakrie",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1260)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dini Rizky Bakrie."
    },
    {
      "id": "wish-1309",
      "name": "Rafli Yesica",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1261). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rafli Yesica."
    },
    {
      "id": "wish-1310",
      "name": "Wahyudi Ramadhan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1262). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Wahyudi Ramadhan."
    },
    {
      "id": "wish-1311",
      "name": "Lia Ayu Anugerah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1263)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Lia Ayu Anugerah."
    },
    {
      "id": "wish-1312",
      "name": "Fina Fakhri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1264). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fina Fakhri."
    },
    {
      "id": "wish-1313",
      "name": "Novita Rahmad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1265). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Novita Rahmad."
    },
    {
      "id": "wish-1314",
      "name": "Kamal Aulia Bachtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1266)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kamal Aulia Bachtiar."
    },
    {
      "id": "wish-1315",
      "name": "Didik Surya Arief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1267). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Didik Surya Arief."
    },
    {
      "id": "wish-1316",
      "name": "Rido Raina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1268). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rido Raina."
    },
    {
      "id": "wish-1317",
      "name": "Saputra Rizky",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1269)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Saputra Rizky."
    },
    {
      "id": "wish-1318",
      "name": "Ines Sidiq",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1270). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ines Sidiq."
    },
    {
      "id": "wish-1319",
      "name": "Feri Dawood",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1271). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Feri Dawood."
    },
    {
      "id": "wish-1320",
      "name": "Erna Ayu Bahri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1272)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Erna Ayu Bahri."
    },
    {
      "id": "wish-1321",
      "name": "Mirna Petrus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1273). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Mirna Petrus."
    },
    {
      "id": "wish-1322",
      "name": "Anwar Sastro",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1274). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Anwar Sastro."
    },
    {
      "id": "wish-1323",
      "name": "Safa Heru",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1275)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Safa Heru."
    },
    {
      "id": "wish-1324",
      "name": "Teguh Hayati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1276). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Teguh Hayati."
    },
    {
      "id": "wish-1325",
      "name": "Jamal Widiastuti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1277). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Jamal Widiastuti."
    },
    {
      "id": "wish-1326",
      "name": "Pungky Elvira",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1278)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Pungky Elvira."
    },
    {
      "id": "wish-1327",
      "name": "Erlangga Rahmi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1279). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Erlangga Rahmi."
    },
    {
      "id": "wish-1328",
      "name": "Krisna Yasmin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1280). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Krisna Yasmin."
    },
    {
      "id": "wish-1329",
      "name": "Fathur Zaki",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1281)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fathur Zaki."
    },
    {
      "id": "wish-1330",
      "name": "Dani Putri Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1282). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dani Putri Abadi."
    },
    {
      "id": "wish-1331",
      "name": "Nisa Sebastiano",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1283). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nisa Sebastiano."
    },
    {
      "id": "wish-1332",
      "name": "Hilda Putra Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1284)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hilda Putra Abadi."
    },
    {
      "id": "wish-1333",
      "name": "Galih Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1285). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Galih Prasetyo."
    },
    {
      "id": "wish-1334",
      "name": "David Rizky Bramantio",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1286). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — David Rizky Bramantio."
    },
    {
      "id": "wish-1335",
      "name": "Zakaria Hutapea",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1287)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zakaria Hutapea."
    },
    {
      "id": "wish-1336",
      "name": "Ahmad Liana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1288). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ahmad Liana."
    },
    {
      "id": "wish-1337",
      "name": "Tira Suherman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1289). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Tira Suherman."
    },
    {
      "id": "wish-1338",
      "name": "Rasyid Yulianto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1290)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rasyid Yulianto."
    },
    {
      "id": "wish-1339",
      "name": "Sara Lina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1291). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sara Lina."
    },
    {
      "id": "wish-1340",
      "name": "Haris Lestiana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1292). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Haris Lestiana."
    },
    {
      "id": "wish-1341",
      "name": "Rama Latif",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1293)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rama Latif."
    },
    {
      "id": "wish-1342",
      "name": "Marcell Endah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1294). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Marcell Endah."
    },
    {
      "id": "wish-1343",
      "name": "Budi Aulia Alkatiri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1295). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Budi Aulia Alkatiri."
    },
    {
      "id": "wish-1344",
      "name": "Oky Kalim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1296)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Oky Kalim."
    },
    {
      "id": "wish-1345",
      "name": "Sahar Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1297). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sahar Abadi."
    },
    {
      "id": "wish-1346",
      "name": "Zulfa Sunarko",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1298). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zulfa Sunarko."
    },
    {
      "id": "wish-1347",
      "name": "Gilang Tri Alam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1299)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Gilang Tri Alam."
    },
    {
      "id": "wish-1348",
      "name": "Marwan Mulyani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1300). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Marwan Mulyani."
    },
    {
      "id": "wish-1349",
      "name": "Dewi Putra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1301). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Dewi Putra."
    },
    {
      "id": "wish-1350",
      "name": "Listia Ardiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1302)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Listia Ardiyanto."
    },
    {
      "id": "wish-1351",
      "name": "Endah Rizky Alfianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1303). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Endah Rizky Alfianto."
    },
    {
      "id": "wish-1352",
      "name": "Reza Ruth",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1304). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Reza Ruth."
    },
    {
      "id": "wish-1353",
      "name": "Julian Indriani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1305)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Julian Indriani."
    },
    {
      "id": "wish-1354",
      "name": "Jannah Aulia Bahtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1306). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Jannah Aulia Bahtiar."
    },
    {
      "id": "wish-1355",
      "name": "Kartika Sholikah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1307). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Kartika Sholikah."
    },
    {
      "id": "wish-1356",
      "name": "Lestari Rafli",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1308)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Lestari Rafli."
    },
    {
      "id": "wish-1357",
      "name": "Dian Surya Chaniago",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1309). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dian Surya Chaniago."
    },
    {
      "id": "wish-1358",
      "name": "Vera Gamawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1310). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Vera Gamawan."
    },
    {
      "id": "wish-1359",
      "name": "Arfan Adi Aditama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1311)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Arfan Adi Aditama."
    },
    {
      "id": "wish-1360",
      "name": "Dewi Hikmah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1312). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dewi Hikmah."
    },
    {
      "id": "wish-1361",
      "name": "Ichsan Purwanti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1313). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ichsan Purwanti."
    },
    {
      "id": "wish-1362",
      "name": "Ummi Sain",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1314)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ummi Sain."
    },
    {
      "id": "wish-1363",
      "name": "Herman Hapsari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1315). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Herman Hapsari."
    },
    {
      "id": "wish-1364",
      "name": "Oky Firdaus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1316). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Oky Firdaus."
    },
    {
      "id": "wish-1365",
      "name": "Joko Jaya Amir",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1317)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Joko Jaya Amir."
    },
    {
      "id": "wish-1366",
      "name": "Saputra Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1318). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Saputra Lesmana."
    },
    {
      "id": "wish-1367",
      "name": "Gita Eka Akbar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1319). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gita Eka Akbar."
    },
    {
      "id": "wish-1368",
      "name": "Mulyadi Guntur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1320)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mulyadi Guntur."
    },
    {
      "id": "wish-1369",
      "name": "Nazwa Purwanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1321). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nazwa Purwanti."
    },
    {
      "id": "wish-1370",
      "name": "Gema Yohanes",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1322). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Gema Yohanes."
    },
    {
      "id": "wish-1371",
      "name": "Yuli Wildan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1323)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yuli Wildan."
    },
    {
      "id": "wish-1372",
      "name": "Rosa Yuwono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1324). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rosa Yuwono."
    },
    {
      "id": "wish-1373",
      "name": "Rosita Taufiq",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1325). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rosita Taufiq."
    },
    {
      "id": "wish-1374",
      "name": "Santi Laksono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1326)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Santi Laksono."
    },
    {
      "id": "wish-1375",
      "name": "Dara Jaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1327). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dara Jaya."
    },
    {
      "id": "wish-1376",
      "name": "Arman Putra Bahtiar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1328). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Arman Putra Bahtiar."
    },
    {
      "id": "wish-1377",
      "name": "Titi Sheila",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1329)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Titi Sheila."
    },
    {
      "id": "wish-1378",
      "name": "Humaira Sofyan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1330). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Humaira Sofyan."
    },
    {
      "id": "wish-1379",
      "name": "Titi Kania",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1331). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Titi Kania."
    },
    {
      "id": "wish-1380",
      "name": "Erma Tri Andrian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1332)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Erma Tri Andrian."
    },
    {
      "id": "wish-1381",
      "name": "Silvi Sandra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1333). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Silvi Sandra."
    },
    {
      "id": "wish-1382",
      "name": "Ricky Lindawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1334). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ricky Lindawati."
    },
    {
      "id": "wish-1383",
      "name": "Asri Rudiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1335)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Asri Rudiyanto."
    },
    {
      "id": "wish-1384",
      "name": "Ivan Surya Bramantio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1336). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ivan Surya Bramantio."
    },
    {
      "id": "wish-1385",
      "name": "Nico Arsana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1337). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nico Arsana."
    },
    {
      "id": "wish-1386",
      "name": "Putri Maharani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1338)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Putri Maharani."
    },
    {
      "id": "wish-1387",
      "name": "Hendra Pandu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1339). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hendra Pandu."
    },
    {
      "id": "wish-1388",
      "name": "Fahmi Adi Abadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1340). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fahmi Adi Abadi."
    },
    {
      "id": "wish-1389",
      "name": "Hadi Adi Ariyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1341)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Hadi Adi Ariyanto."
    },
    {
      "id": "wish-1390",
      "name": "Agung Dwi Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1342). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Agung Dwi Azhari."
    },
    {
      "id": "wish-1391",
      "name": "Satria Khalid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1343). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Satria Khalid."
    },
    {
      "id": "wish-1392",
      "name": "Jumadi Kusuma Chaniago",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1344)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Jumadi Kusuma Chaniago."
    },
    {
      "id": "wish-1393",
      "name": "Ricky Haikal",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1345). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ricky Haikal."
    },
    {
      "id": "wish-1394",
      "name": "Safira Nurcahyo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1346). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Safira Nurcahyo."
    },
    {
      "id": "wish-1395",
      "name": "Evan Rosdiana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1347)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Evan Rosdiana."
    },
    {
      "id": "wish-1396",
      "name": "Dedi Surya Artawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1348). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dedi Surya Artawan."
    },
    {
      "id": "wish-1397",
      "name": "Zaid Tulus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1349). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Zaid Tulus."
    },
    {
      "id": "wish-1398",
      "name": "Ramadhan Zalfa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1350)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ramadhan Zalfa."
    },
    {
      "id": "wish-1399",
      "name": "Wisnu Hidayati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1351). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Wisnu Hidayati."
    },
    {
      "id": "wish-1400",
      "name": "Dedi Mufid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1352). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dedi Mufid."
    },
    {
      "id": "wish-1401",
      "name": "Iwan Kemal",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1353)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Iwan Kemal."
    },
    {
      "id": "wish-1402",
      "name": "Mirna Ningrum",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1354). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Mirna Ningrum."
    },
    {
      "id": "wish-1403",
      "name": "Hanna Djuanda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1355). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hanna Djuanda."
    },
    {
      "id": "wish-1404",
      "name": "Puji Sinaga",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1356)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Puji Sinaga."
    },
    {
      "id": "wish-1405",
      "name": "Safira Sandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1357). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Safira Sandi."
    },
    {
      "id": "wish-1406",
      "name": "Izmi Raka",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1358). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Izmi Raka."
    },
    {
      "id": "wish-1407",
      "name": "Yudha Elfa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1359)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yudha Elfa."
    },
    {
      "id": "wish-1408",
      "name": "Pipit Mada",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1360). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Pipit Mada."
    },
    {
      "id": "wish-1409",
      "name": "Ainun Gani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1361). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ainun Gani."
    },
    {
      "id": "wish-1410",
      "name": "Vina Royhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1362)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Vina Royhan."
    },
    {
      "id": "wish-1411",
      "name": "Joni Yosef",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1363). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Joni Yosef."
    },
    {
      "id": "wish-1412",
      "name": "Zulfikar Fauzia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1364). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zulfikar Fauzia."
    },
    {
      "id": "wish-1413",
      "name": "Rosita Hutapea",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1365)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rosita Hutapea."
    },
    {
      "id": "wish-1414",
      "name": "Anwar Alamsyah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1366). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Anwar Alamsyah."
    },
    {
      "id": "wish-1415",
      "name": "Qori Samad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1367). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Qori Samad."
    },
    {
      "id": "wish-1416",
      "name": "Desti Tri Bahtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1368)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Desti Tri Bahtiar."
    },
    {
      "id": "wish-1417",
      "name": "Nugroho Napitupulu",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1369). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nugroho Napitupulu."
    },
    {
      "id": "wish-1418",
      "name": "Nabila Wibowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1370). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nabila Wibowo."
    },
    {
      "id": "wish-1419",
      "name": "Marcell Pendidikan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1371)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Marcell Pendidikan."
    },
    {
      "id": "wish-1420",
      "name": "Arini Surya Anggara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1372). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Arini Surya Anggara."
    },
    {
      "id": "wish-1421",
      "name": "Ardi Putra Ardiansyah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1373). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ardi Putra Ardiansyah."
    },
    {
      "id": "wish-1422",
      "name": "Amalia Surya Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1374)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Amalia Surya Ambarita."
    },
    {
      "id": "wish-1423",
      "name": "Indra Pamungkas",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1375). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Indra Pamungkas."
    },
    {
      "id": "wish-1424",
      "name": "Humaira Tri Cahaya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1376). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Humaira Tri Cahaya."
    },
    {
      "id": "wish-1425",
      "name": "Desi Suratmi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1377)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Desi Suratmi."
    },
    {
      "id": "wish-1426",
      "name": "Sofi Udin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1378). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Sofi Udin."
    },
    {
      "id": "wish-1427",
      "name": "Liana Rohim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1379). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Liana Rohim."
    },
    {
      "id": "wish-1428",
      "name": "Citra Niko",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1380)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Citra Niko."
    },
    {
      "id": "wish-1429",
      "name": "Mada Putra Alvian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1381). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Mada Putra Alvian."
    },
    {
      "id": "wish-1430",
      "name": "Fauzi Rizky Aziz",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1382). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fauzi Rizky Aziz."
    },
    {
      "id": "wish-1431",
      "name": "Hendri Hamid",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1383)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Hendri Hamid."
    },
    {
      "id": "wish-1432",
      "name": "Septi Defri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1384). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Septi Defri."
    },
    {
      "id": "wish-1433",
      "name": "Siti Kurnia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1385). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Siti Kurnia."
    },
    {
      "id": "wish-1434",
      "name": "Mei Jafar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1386)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mei Jafar."
    },
    {
      "id": "wish-1435",
      "name": "Iwan Nur Atmojo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1387). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Iwan Nur Atmojo."
    },
    {
      "id": "wish-1436",
      "name": "Rina Gondokusumo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1388). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rina Gondokusumo."
    },
    {
      "id": "wish-1437",
      "name": "Yulia Erlangga",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1389)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yulia Erlangga."
    },
    {
      "id": "wish-1438",
      "name": "Amalia Ruslan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1390). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Amalia Ruslan."
    },
    {
      "id": "wish-1439",
      "name": "Lukman Dwi Alfianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1391). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Lukman Dwi Alfianto."
    },
    {
      "id": "wish-1440",
      "name": "Akbar Ayu Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1392)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Akbar Ayu Alfarizi."
    },
    {
      "id": "wish-1441",
      "name": "Rani Febriyanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1393). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rani Febriyanti."
    },
    {
      "id": "wish-1442",
      "name": "Fredi Surya Abdullah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1394). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fredi Surya Abdullah."
    },
    {
      "id": "wish-1443",
      "name": "Widya Fauzia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1395)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Widya Fauzia."
    },
    {
      "id": "wish-1444",
      "name": "Muhammad Oktaviani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1396). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Muhammad Oktaviani."
    },
    {
      "id": "wish-1445",
      "name": "Arman Kusumo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1397). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Arman Kusumo."
    },
    {
      "id": "wish-1446",
      "name": "Kiki Ranita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1398)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kiki Ranita."
    },
    {
      "id": "wish-1447",
      "name": "Tio Evan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1399). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tio Evan."
    },
    {
      "id": "wish-1448",
      "name": "Frans Wulan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1400). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Frans Wulan."
    },
    {
      "id": "wish-1449",
      "name": "Zulfikar Sulistia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1401)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zulfikar Sulistia."
    },
    {
      "id": "wish-1450",
      "name": "Roki Sutari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1402). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Roki Sutari."
    },
    {
      "id": "wish-1451",
      "name": "Prima Imam",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1403). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Prima Imam."
    },
    {
      "id": "wish-1452",
      "name": "Nia Yunus",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1404)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nia Yunus."
    },
    {
      "id": "wish-1453",
      "name": "Rama Irfan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1405). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rama Irfan."
    },
    {
      "id": "wish-1454",
      "name": "Sofi Ujang",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1406). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Sofi Ujang."
    },
    {
      "id": "wish-1455",
      "name": "Syahrul Yulius",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1407)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Syahrul Yulius."
    },
    {
      "id": "wish-1456",
      "name": "Yohanes Latifah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1408). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Yohanes Latifah."
    },
    {
      "id": "wish-1457",
      "name": "Neo Utomo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1409). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Neo Utomo."
    },
    {
      "id": "wish-1458",
      "name": "Faris Imam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1410)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Faris Imam."
    },
    {
      "id": "wish-1459",
      "name": "Ardi Meriana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1411). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ardi Meriana."
    },
    {
      "id": "wish-1460",
      "name": "Devi Suryani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1412). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Devi Suryani."
    },
    {
      "id": "wish-1461",
      "name": "Riani Adinata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1413)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Riani Adinata."
    },
    {
      "id": "wish-1462",
      "name": "Jefri Laksono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1414). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Jefri Laksono."
    },
    {
      "id": "wish-1463",
      "name": "Debby Susilo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1415). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Debby Susilo."
    },
    {
      "id": "wish-1464",
      "name": "Ainun Putri Alamsyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1416)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ainun Putri Alamsyah."
    },
    {
      "id": "wish-1465",
      "name": "Ivan Nur Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1417). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ivan Nur Azhari."
    },
    {
      "id": "wish-1466",
      "name": "Martin Suhairi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1418). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Martin Suhairi."
    },
    {
      "id": "wish-1467",
      "name": "Ilham Anugerah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1419)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ilham Anugerah."
    },
    {
      "id": "wish-1468",
      "name": "Galuh Ghozali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1420). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Galuh Ghozali."
    },
    {
      "id": "wish-1469",
      "name": "Safa Rahayu",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1421). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Safa Rahayu."
    },
    {
      "id": "wish-1470",
      "name": "Ahmad Andini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1422)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ahmad Andini."
    },
    {
      "id": "wish-1471",
      "name": "Laras Hendrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1423). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Laras Hendrawan."
    },
    {
      "id": "wish-1472",
      "name": "Listia Risma",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1424). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Listia Risma."
    },
    {
      "id": "wish-1473",
      "name": "Udin Lanang",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1425)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Udin Lanang."
    },
    {
      "id": "wish-1474",
      "name": "Doni Sandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1426). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Doni Sandi."
    },
    {
      "id": "wish-1475",
      "name": "Fahmi Santi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1427). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Fahmi Santi."
    },
    {
      "id": "wish-1476",
      "name": "Faira Kasmidi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1428)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Faira Kasmidi."
    },
    {
      "id": "wish-1477",
      "name": "Iwan Pitriani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1429). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Iwan Pitriani."
    },
    {
      "id": "wish-1478",
      "name": "Fredi Putra Cahyani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1430). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fredi Putra Cahyani."
    },
    {
      "id": "wish-1479",
      "name": "Pandu Kautsar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1431)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Pandu Kautsar."
    },
    {
      "id": "wish-1480",
      "name": "Candra Rizky Bennett",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1432). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Candra Rizky Bennett."
    },
    {
      "id": "wish-1481",
      "name": "Gita Chandra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1433). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gita Chandra."
    },
    {
      "id": "wish-1482",
      "name": "Berliana Wilson",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1434)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Berliana Wilson."
    },
    {
      "id": "wish-1483",
      "name": "Erlangga Hidayati",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1435). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Erlangga Hidayati."
    },
    {
      "id": "wish-1484",
      "name": "Nabila Tommy",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1436). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nabila Tommy."
    },
    {
      "id": "wish-1485",
      "name": "Izmi Yulia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1437)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Izmi Yulia."
    },
    {
      "id": "wish-1486",
      "name": "Erick Herlina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1438). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Erick Herlina."
    },
    {
      "id": "wish-1487",
      "name": "Patra Shinta",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1439). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Patra Shinta."
    },
    {
      "id": "wish-1488",
      "name": "Wildan Kurniawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1440)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Wildan Kurniawan."
    },
    {
      "id": "wish-1489",
      "name": "Habib Novita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1441). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Habib Novita."
    },
    {
      "id": "wish-1490",
      "name": "Yuli Risma",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1442). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yuli Risma."
    },
    {
      "id": "wish-1491",
      "name": "Zara Wahyudin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1443)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Zara Wahyudin."
    },
    {
      "id": "wish-1492",
      "name": "Akbar Eka Anggraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1444). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Akbar Eka Anggraini."
    },
    {
      "id": "wish-1493",
      "name": "Rachman Verawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1445). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rachman Verawati."
    },
    {
      "id": "wish-1494",
      "name": "Muhammad Haryanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1446)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Muhammad Haryanto."
    },
    {
      "id": "wish-1495",
      "name": "Rama Hani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1447). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rama Hani."
    },
    {
      "id": "wish-1496",
      "name": "Lukman Pebrian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1448). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Lukman Pebrian."
    },
    {
      "id": "wish-1497",
      "name": "Maulana Rohani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1449)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Maulana Rohani."
    },
    {
      "id": "wish-1498",
      "name": "Faira Setiyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1450). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Faira Setiyono."
    },
    {
      "id": "wish-1499",
      "name": "Jannah Rizky Ariyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1451). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Jannah Rizky Ariyanto."
    },
    {
      "id": "wish-1500",
      "name": "Yohanes Salim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1452)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yohanes Salim."
    },
    {
      "id": "wish-1501",
      "name": "Robi Pujianto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1453). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Robi Pujianto."
    },
    {
      "id": "wish-1502",
      "name": "Juni Tri Christian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1454). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Juni Tri Christian."
    },
    {
      "id": "wish-1503",
      "name": "Ahmad Rafif",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1455)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ahmad Rafif."
    },
    {
      "id": "wish-1504",
      "name": "Susanti Nur",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1456). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Susanti Nur."
    },
    {
      "id": "wish-1505",
      "name": "Angga Putri Arief",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1457). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Angga Putri Arief."
    },
    {
      "id": "wish-1506",
      "name": "Desti Tri Cahaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1458)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Desti Tri Cahaya."
    },
    {
      "id": "wish-1507",
      "name": "Faira Prasetyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1459). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Faira Prasetyo."
    },
    {
      "id": "wish-1508",
      "name": "Ainun Kusuma Aditama",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1460). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ainun Kusuma Aditama."
    },
    {
      "id": "wish-1509",
      "name": "Siti Sri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1461)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Siti Sri."
    },
    {
      "id": "wish-1510",
      "name": "Krisna Kusuma Bowo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1462). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Krisna Kusuma Bowo."
    },
    {
      "id": "wish-1511",
      "name": "Wahyudi Salim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1463). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Wahyudi Salim."
    },
    {
      "id": "wish-1512",
      "name": "Faris Ayu Anugerah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1464)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Faris Ayu Anugerah."
    },
    {
      "id": "wish-1513",
      "name": "Nadila Sumardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1465). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nadila Sumardi."
    },
    {
      "id": "wish-1514",
      "name": "Habib Nazwa",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1466). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Habib Nazwa."
    },
    {
      "id": "wish-1515",
      "name": "Danang Tri Bahri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1467)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Danang Tri Bahri."
    },
    {
      "id": "wish-1516",
      "name": "Laras Ermawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1468). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laras Ermawan."
    },
    {
      "id": "wish-1517",
      "name": "Rohan Elfa",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1469). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rohan Elfa."
    },
    {
      "id": "wish-1518",
      "name": "Iqbal Ruhiyat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1470)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Iqbal Ruhiyat."
    },
    {
      "id": "wish-1519",
      "name": "Vera Pungky",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1471). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Vera Pungky."
    },
    {
      "id": "wish-1520",
      "name": "Yovi Supiani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1472). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yovi Supiani."
    },
    {
      "id": "wish-1521",
      "name": "Mahdi Bennett",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1473)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mahdi Bennett."
    },
    {
      "id": "wish-1522",
      "name": "Beni Adi Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1474). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Beni Adi Arya."
    },
    {
      "id": "wish-1523",
      "name": "Raka Rosalina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1475). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Raka Rosalina."
    },
    {
      "id": "wish-1524",
      "name": "Nanda Setyowati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1476)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nanda Setyowati."
    },
    {
      "id": "wish-1525",
      "name": "Iwan Imam",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1477). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Iwan Imam."
    },
    {
      "id": "wish-1526",
      "name": "Tulus Izhar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1478). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Tulus Izhar."
    },
    {
      "id": "wish-1527",
      "name": "Ika Nur Andini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1479)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ika Nur Andini."
    },
    {
      "id": "wish-1528",
      "name": "Wisnu Neo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1480). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Wisnu Neo."
    },
    {
      "id": "wish-1529",
      "name": "Iqbal Adi Bagaskara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1481). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Iqbal Adi Bagaskara."
    },
    {
      "id": "wish-1530",
      "name": "Kamal Pramana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1482)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kamal Pramana."
    },
    {
      "id": "wish-1531",
      "name": "Silvi Mariana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1483). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Silvi Mariana."
    },
    {
      "id": "wish-1532",
      "name": "Nisa Mursid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1484). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nisa Mursid."
    },
    {
      "id": "wish-1533",
      "name": "Dian Surya Afandi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1485)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dian Surya Afandi."
    },
    {
      "id": "wish-1534",
      "name": "Dion Zulham",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1486). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Dion Zulham."
    },
    {
      "id": "wish-1535",
      "name": "Eka Tri Bowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1487). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Eka Tri Bowo."
    },
    {
      "id": "wish-1536",
      "name": "Eka Michelle",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1488)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Eka Michelle."
    },
    {
      "id": "wish-1537",
      "name": "Fina Nuraini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1489). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Fina Nuraini."
    },
    {
      "id": "wish-1538",
      "name": "Mei Riki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1490). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Mei Riki."
    },
    {
      "id": "wish-1539",
      "name": "David Zulfa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1491)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari David Zulfa."
    },
    {
      "id": "wish-1540",
      "name": "Rofi Zainuddin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1492). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rofi Zainuddin."
    },
    {
      "id": "wish-1541",
      "name": "Jessica Yohanes",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1493). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Jessica Yohanes."
    },
    {
      "id": "wish-1542",
      "name": "Arfan Jaya Bahtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1494)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Arfan Jaya Bahtiar."
    },
    {
      "id": "wish-1543",
      "name": "Tria Juniardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1495). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Tria Juniardi."
    },
    {
      "id": "wish-1544",
      "name": "Diki Rahmah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1496). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Diki Rahmah."
    },
    {
      "id": "wish-1545",
      "name": "Candra Aulia Arya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1497)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Candra Aulia Arya."
    },
    {
      "id": "wish-1546",
      "name": "Sulaiman Pamungkas",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1498). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Sulaiman Pamungkas."
    },
    {
      "id": "wish-1547",
      "name": "Galuh Rizky Andini",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1499). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Galuh Rizky Andini."
    },
    {
      "id": "wish-1548",
      "name": "Gilang Listyo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1500)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Gilang Listyo."
    },
    {
      "id": "wish-1549",
      "name": "Octavia Andrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1501). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Octavia Andrian."
    },
    {
      "id": "wish-1550",
      "name": "Intan Jayus",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1502). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Intan Jayus."
    },
    {
      "id": "wish-1551",
      "name": "Ikbal Eka Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1503)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ikbal Eka Alfarizi."
    },
    {
      "id": "wish-1552",
      "name": "Sri Koeswoyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1504). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Sri Koeswoyo."
    },
    {
      "id": "wish-1553",
      "name": "Jasmine Irmawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1505). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Jasmine Irmawati."
    },
    {
      "id": "wish-1554",
      "name": "Julia Surya Adinata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1506)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Julia Surya Adinata."
    },
    {
      "id": "wish-1555",
      "name": "Nia Sulistyo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1507). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nia Sulistyo."
    },
    {
      "id": "wish-1556",
      "name": "Fauzi Irawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1508). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fauzi Irawan."
    },
    {
      "id": "wish-1557",
      "name": "Meilani Cornelius",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1509)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Meilani Cornelius."
    },
    {
      "id": "wish-1558",
      "name": "Miftah Ony",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1510). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Miftah Ony."
    },
    {
      "id": "wish-1559",
      "name": "Gunawan Susilawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1511). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gunawan Susilawati."
    },
    {
      "id": "wish-1560",
      "name": "Agung Laurentia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1512)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Agung Laurentia."
    },
    {
      "id": "wish-1561",
      "name": "Farid Surya Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1513). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Farid Surya Azhari."
    },
    {
      "id": "wish-1562",
      "name": "Lestari Utomo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1514). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Lestari Utomo."
    },
    {
      "id": "wish-1563",
      "name": "Wina Hidayat",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1515)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Wina Hidayat."
    },
    {
      "id": "wish-1564",
      "name": "Rani Arief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1516). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rani Arief."
    },
    {
      "id": "wish-1565",
      "name": "Prayoga Jaelani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1517). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Prayoga Jaelani."
    },
    {
      "id": "wish-1566",
      "name": "Andi Surya Chandra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1518)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Andi Surya Chandra."
    },
    {
      "id": "wish-1567",
      "name": "Nur Kuswanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1519). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nur Kuswanto."
    },
    {
      "id": "wish-1568",
      "name": "Rafli Denny",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1520). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rafli Denny."
    },
    {
      "id": "wish-1569",
      "name": "Desi Kautsar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1521)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Desi Kautsar."
    },
    {
      "id": "wish-1570",
      "name": "Vira Yovita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1522). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Vira Yovita."
    },
    {
      "id": "wish-1571",
      "name": "Zalfa Maulana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1523). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Zalfa Maulana."
    },
    {
      "id": "wish-1572",
      "name": "Elvira Zulfan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1524)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Elvira Zulfan."
    },
    {
      "id": "wish-1573",
      "name": "Hanif Putri Amalia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1525). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hanif Putri Amalia."
    },
    {
      "id": "wish-1574",
      "name": "Rini Rosa",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1526). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rini Rosa."
    },
    {
      "id": "wish-1575",
      "name": "Pipit Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1527)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Pipit Sari."
    },
    {
      "id": "wish-1576",
      "name": "Kevin Jaya Aji",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1528). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Kevin Jaya Aji."
    },
    {
      "id": "wish-1577",
      "name": "Marsya Miranti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1529). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Marsya Miranti."
    },
    {
      "id": "wish-1578",
      "name": "Endah Eka Basuki",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1530)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Endah Eka Basuki."
    },
    {
      "id": "wish-1579",
      "name": "Azka Mira",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1531). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Azka Mira."
    },
    {
      "id": "wish-1580",
      "name": "Reza Noor",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1532). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Reza Noor."
    },
    {
      "id": "wish-1581",
      "name": "Agung Irma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1533)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Agung Irma."
    },
    {
      "id": "wish-1582",
      "name": "Kamal Natalia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1534). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Kamal Natalia."
    },
    {
      "id": "wish-1583",
      "name": "Puji Roy",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1535). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Puji Roy."
    },
    {
      "id": "wish-1584",
      "name": "Hartati Kusuma Anugerah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1536)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hartati Kusuma Anugerah."
    },
    {
      "id": "wish-1585",
      "name": "Teguh Suryadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1537). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Teguh Suryadi."
    },
    {
      "id": "wish-1586",
      "name": "Qori Marwan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1538). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Qori Marwan."
    },
    {
      "id": "wish-1587",
      "name": "Agung Nahar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1539)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Agung Nahar."
    },
    {
      "id": "wish-1588",
      "name": "Ratih Ichsan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1540). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ratih Ichsan."
    },
    {
      "id": "wish-1589",
      "name": "Nia Prima",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1541). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nia Prima."
    },
    {
      "id": "wish-1590",
      "name": "Zelda Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1542)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Zelda Ambarita."
    },
    {
      "id": "wish-1591",
      "name": "Zaskia Tommy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1543). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Zaskia Tommy."
    },
    {
      "id": "wish-1592",
      "name": "Dimas Dwi Bakrie",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1544). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dimas Dwi Bakrie."
    },
    {
      "id": "wish-1593",
      "name": "Nita Juminten",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1545)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Nita Juminten."
    },
    {
      "id": "wish-1594",
      "name": "Ihsan Martha",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1546). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ihsan Martha."
    },
    {
      "id": "wish-1595",
      "name": "Rahma Tria",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1547). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rahma Tria."
    },
    {
      "id": "wish-1596",
      "name": "Tommy Gani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1548)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Tommy Gani."
    },
    {
      "id": "wish-1597",
      "name": "Windy Juniarti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1549). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Windy Juniarti."
    },
    {
      "id": "wish-1598",
      "name": "Hani Jaya Azmi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1550). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hani Jaya Azmi."
    },
    {
      "id": "wish-1599",
      "name": "Fredi Kusuma Armstrong",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1551)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fredi Kusuma Armstrong."
    },
    {
      "id": "wish-1600",
      "name": "Ridho Dawood",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1552). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ridho Dawood."
    },
    {
      "id": "wish-1601",
      "name": "Ihsan Widya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1553). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ihsan Widya."
    },
    {
      "id": "wish-1602",
      "name": "Aprilia Maimunah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1554)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Aprilia Maimunah."
    },
    {
      "id": "wish-1603",
      "name": "Jamal Subagja",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1555). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Jamal Subagja."
    },
    {
      "id": "wish-1604",
      "name": "Hani Wulan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1556). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hani Wulan."
    },
    {
      "id": "wish-1605",
      "name": "Siska Zayn",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1557)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Siska Zayn."
    },
    {
      "id": "wish-1606",
      "name": "Khairul Fajri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1558). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Khairul Fajri."
    },
    {
      "id": "wish-1607",
      "name": "Maya Dian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1559). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Maya Dian."
    },
    {
      "id": "wish-1608",
      "name": "Rido Fransisca",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1560)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rido Fransisca."
    },
    {
      "id": "wish-1609",
      "name": "Kevin Tri Arini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1561). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kevin Tri Arini."
    },
    {
      "id": "wish-1610",
      "name": "Yovi Milani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1562). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yovi Milani."
    },
    {
      "id": "wish-1611",
      "name": "Sugeng Surono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1563)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sugeng Surono."
    },
    {
      "id": "wish-1612",
      "name": "Joni Hikmah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1564). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Joni Hikmah."
    },
    {
      "id": "wish-1613",
      "name": "Edo Hani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1565). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Edo Hani."
    },
    {
      "id": "wish-1614",
      "name": "Kamal Halim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1566)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kamal Halim."
    },
    {
      "id": "wish-1615",
      "name": "Sidiq Suhardi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1567). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sidiq Suhardi."
    },
    {
      "id": "wish-1616",
      "name": "Henny Jaya Bowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1568). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Henny Jaya Bowo."
    },
    {
      "id": "wish-1617",
      "name": "Maria Erwin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1569)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Maria Erwin."
    },
    {
      "id": "wish-1618",
      "name": "Zein Khasanah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1570). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zein Khasanah."
    },
    {
      "id": "wish-1619",
      "name": "Suci Nadila",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1571). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Suci Nadila."
    },
    {
      "id": "wish-1620",
      "name": "Husni Kemal",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1572)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Husni Kemal."
    },
    {
      "id": "wish-1621",
      "name": "Zikri Yeni",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1573). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Zikri Yeni."
    },
    {
      "id": "wish-1622",
      "name": "Irfan Bennett",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1574). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Irfan Bennett."
    },
    {
      "id": "wish-1623",
      "name": "Indah Tri Arini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1575)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Indah Tri Arini."
    },
    {
      "id": "wish-1624",
      "name": "Lisa Nur Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1576). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lisa Nur Affandi."
    },
    {
      "id": "wish-1625",
      "name": "Mukhlis Teguh",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1577). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Mukhlis Teguh."
    },
    {
      "id": "wish-1626",
      "name": "Evan Dwi Anwar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1578)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Evan Dwi Anwar."
    },
    {
      "id": "wish-1627",
      "name": "Pertiwi Siregar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1579). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Pertiwi Siregar."
    },
    {
      "id": "wish-1628",
      "name": "Lisa Eka Bramantio",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1580). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Lisa Eka Bramantio."
    },
    {
      "id": "wish-1629",
      "name": "Bayu Putri Arini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1581)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Bayu Putri Arini."
    },
    {
      "id": "wish-1630",
      "name": "Faira Surya Chotib",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1582). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Faira Surya Chotib."
    },
    {
      "id": "wish-1631",
      "name": "Siska Dede",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1583). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Siska Dede."
    },
    {
      "id": "wish-1632",
      "name": "Martin Novianti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1584)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Martin Novianti."
    },
    {
      "id": "wish-1633",
      "name": "Rayhan Azhari",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1585). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rayhan Azhari."
    },
    {
      "id": "wish-1634",
      "name": "Zalfa Hotma",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1586). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zalfa Hotma."
    },
    {
      "id": "wish-1635",
      "name": "Ahmad Aulia Budiarto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1587)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ahmad Aulia Budiarto."
    },
    {
      "id": "wish-1636",
      "name": "Herlina Gerald",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1588). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Herlina Gerald."
    },
    {
      "id": "wish-1637",
      "name": "Eni Kalim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1589). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Eni Kalim."
    },
    {
      "id": "wish-1638",
      "name": "Endah Misno",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1590)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Endah Misno."
    },
    {
      "id": "wish-1639",
      "name": "Desti Ghani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1591). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Desti Ghani."
    },
    {
      "id": "wish-1640",
      "name": "Puji Khasanah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1592). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Puji Khasanah."
    },
    {
      "id": "wish-1641",
      "name": "Arfan Dwi Ambarita",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1593)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Arfan Dwi Ambarita."
    },
    {
      "id": "wish-1642",
      "name": "Okta Ivan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1594). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Okta Ivan."
    },
    {
      "id": "wish-1643",
      "name": "Intan Kairul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1595). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Intan Kairul."
    },
    {
      "id": "wish-1644",
      "name": "Laksono Ramadhan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1596)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Laksono Ramadhan."
    },
    {
      "id": "wish-1645",
      "name": "Fauzi Melly",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1597). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Fauzi Melly."
    },
    {
      "id": "wish-1646",
      "name": "Khairul Nur Candra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1598). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Khairul Nur Candra."
    },
    {
      "id": "wish-1647",
      "name": "Shafira Kuswanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1599)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Shafira Kuswanto."
    },
    {
      "id": "wish-1648",
      "name": "Esti Aulia Cahaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1600). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Esti Aulia Cahaya."
    },
    {
      "id": "wish-1649",
      "name": "Oscar Primawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1601). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Oscar Primawati."
    },
    {
      "id": "wish-1650",
      "name": "Kamal Dwi Arman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1602)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kamal Dwi Arman."
    },
    {
      "id": "wish-1651",
      "name": "Kartika Dwi Bahtiar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1603). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kartika Dwi Bahtiar."
    },
    {
      "id": "wish-1652",
      "name": "Julia Eka Ardiyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1604). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Julia Eka Ardiyanto."
    },
    {
      "id": "wish-1653",
      "name": "Salman Basuki",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1605)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Salman Basuki."
    },
    {
      "id": "wish-1654",
      "name": "Rohan Komala",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1606). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rohan Komala."
    },
    {
      "id": "wish-1655",
      "name": "Rosita Dede",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1607). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rosita Dede."
    },
    {
      "id": "wish-1656",
      "name": "Dewi Romadon",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1608)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dewi Romadon."
    },
    {
      "id": "wish-1657",
      "name": "Candra Sudarsono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1609). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Candra Sudarsono."
    },
    {
      "id": "wish-1658",
      "name": "Desi Hartati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1610). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Desi Hartati."
    },
    {
      "id": "wish-1659",
      "name": "Cahya Pratama",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1611)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Cahya Pratama."
    },
    {
      "id": "wish-1660",
      "name": "Bambang Nelly",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1612). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Bambang Nelly."
    },
    {
      "id": "wish-1661",
      "name": "Rava Rochman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1613). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rava Rochman."
    },
    {
      "id": "wish-1662",
      "name": "Yusuf Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1614)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yusuf Jaelani."
    },
    {
      "id": "wish-1663",
      "name": "Octavia Yani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1615). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Octavia Yani."
    },
    {
      "id": "wish-1664",
      "name": "Habib Dermawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1616). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Habib Dermawan."
    },
    {
      "id": "wish-1665",
      "name": "Ratna Neli",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1617)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ratna Neli."
    },
    {
      "id": "wish-1666",
      "name": "Zaid Susi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1618). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zaid Susi."
    },
    {
      "id": "wish-1667",
      "name": "Doni Niko",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1619). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Doni Niko."
    },
    {
      "id": "wish-1668",
      "name": "Fitri Dwi Arman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1620)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fitri Dwi Arman."
    },
    {
      "id": "wish-1669",
      "name": "Faris Oktavianus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1621). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Faris Oktavianus."
    },
    {
      "id": "wish-1670",
      "name": "Desti Hidayat",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1622). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Desti Hidayat."
    },
    {
      "id": "wish-1671",
      "name": "Elvira Tri Cahyadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1623)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Elvira Tri Cahyadi."
    },
    {
      "id": "wish-1672",
      "name": "Nisa Sultan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1624). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Nisa Sultan."
    },
    {
      "id": "wish-1673",
      "name": "Siti Ridho",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1625). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Siti Ridho."
    },
    {
      "id": "wish-1674",
      "name": "Sandra Salman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1626)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Sandra Salman."
    },
    {
      "id": "wish-1675",
      "name": "Sulaiman Sofyan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1627). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sulaiman Sofyan."
    },
    {
      "id": "wish-1676",
      "name": "Laksono Kiki",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1628). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Laksono Kiki."
    },
    {
      "id": "wish-1677",
      "name": "Kurnia Kurniawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1629)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Kurnia Kurniawan."
    },
    {
      "id": "wish-1678",
      "name": "Tommy Fernandez",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1630). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Tommy Fernandez."
    },
    {
      "id": "wish-1679",
      "name": "Mia Imam",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1631). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Mia Imam."
    },
    {
      "id": "wish-1680",
      "name": "Ivan Adi Candra",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1632)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ivan Adi Candra."
    },
    {
      "id": "wish-1681",
      "name": "Hanif Aulia Ariyanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1633). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hanif Aulia Ariyanto."
    },
    {
      "id": "wish-1682",
      "name": "Hilman Susilawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1634). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hilman Susilawati."
    },
    {
      "id": "wish-1683",
      "name": "Omar Danu",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1635)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Omar Danu."
    },
    {
      "id": "wish-1684",
      "name": "Eko Sebastiano",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1636). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Eko Sebastiano."
    },
    {
      "id": "wish-1685",
      "name": "Susi Sutrisna",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1637). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Susi Sutrisna."
    },
    {
      "id": "wish-1686",
      "name": "Murni Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1638)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Murni Abadi."
    },
    {
      "id": "wish-1687",
      "name": "Gema Jaya Akbar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1639). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Gema Jaya Akbar."
    },
    {
      "id": "wish-1688",
      "name": "Cahya Firmansyah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1640). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Cahya Firmansyah."
    },
    {
      "id": "wish-1689",
      "name": "Rizky Yulanda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1641)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rizky Yulanda."
    },
    {
      "id": "wish-1690",
      "name": "Tania Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1642). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Tania Andika."
    },
    {
      "id": "wish-1691",
      "name": "Taufik Wahyu",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1643). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Taufik Wahyu."
    },
    {
      "id": "wish-1692",
      "name": "Evan Tri Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1644)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Evan Tri Abadi."
    },
    {
      "id": "wish-1693",
      "name": "Elsa Evita",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1645). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Elsa Evita."
    },
    {
      "id": "wish-1694",
      "name": "Sigit Kurnia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1646). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Sigit Kurnia."
    },
    {
      "id": "wish-1695",
      "name": "Fina Lukman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1647)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fina Lukman."
    },
    {
      "id": "wish-1696",
      "name": "Robi Irfan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1648). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Robi Irfan."
    },
    {
      "id": "wish-1697",
      "name": "Diki Aulia Cahyani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1649). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Diki Aulia Cahyani."
    },
    {
      "id": "wish-1698",
      "name": "Silvi Komala",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1650)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Silvi Komala."
    },
    {
      "id": "wish-1699",
      "name": "Fitri Aulia Berlian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1651). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Fitri Aulia Berlian."
    },
    {
      "id": "wish-1700",
      "name": "Najwa Sulistiyo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1652). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Najwa Sulistiyo."
    },
    {
      "id": "wish-1701",
      "name": "Ramadhan Shinta",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1653)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ramadhan Shinta."
    },
    {
      "id": "wish-1702",
      "name": "Rosita Rafif",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1654). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rosita Rafif."
    },
    {
      "id": "wish-1703",
      "name": "Gunawan Surya Arsyad",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1655). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gunawan Surya Arsyad."
    },
    {
      "id": "wish-1704",
      "name": "Fauzan Cahyani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1656)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Fauzan Cahyani."
    },
    {
      "id": "wish-1705",
      "name": "Diki Agustina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1657). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Diki Agustina."
    },
    {
      "id": "wish-1706",
      "name": "Utami Dawood",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1658). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Utami Dawood."
    },
    {
      "id": "wish-1707",
      "name": "Ichsan Dwi Anggara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1659)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ichsan Dwi Anggara."
    },
    {
      "id": "wish-1708",
      "name": "Mutiara Nuryanti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1660). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Mutiara Nuryanti."
    },
    {
      "id": "wish-1709",
      "name": "Udin Herlina",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1661). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Udin Herlina."
    },
    {
      "id": "wish-1710",
      "name": "Jumadi Jaya Anggraini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1662)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Jumadi Jaya Anggraini."
    },
    {
      "id": "wish-1711",
      "name": "Ibnu Sukma",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1663). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ibnu Sukma."
    },
    {
      "id": "wish-1712",
      "name": "Hanif Yovita",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1664). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hanif Yovita."
    },
    {
      "id": "wish-1713",
      "name": "Marsya Rista",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1665)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Marsya Rista."
    },
    {
      "id": "wish-1714",
      "name": "Rosita Suryo",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1666). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Rosita Suryo."
    },
    {
      "id": "wish-1715",
      "name": "Gita Kusuma Artawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1667). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gita Kusuma Artawan."
    },
    {
      "id": "wish-1716",
      "name": "Jessica Rusdi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1668)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Jessica Rusdi."
    },
    {
      "id": "wish-1717",
      "name": "Ismail Kusuma Cahyadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1669). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ismail Kusuma Cahyadi."
    },
    {
      "id": "wish-1718",
      "name": "Mukhlis Hamid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1670). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Mukhlis Hamid."
    },
    {
      "id": "wish-1719",
      "name": "Septi Isnaini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1671)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Septi Isnaini."
    },
    {
      "id": "wish-1720",
      "name": "Paramita Lutfiana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1672). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Paramita Lutfiana."
    },
    {
      "id": "wish-1721",
      "name": "Gunawan Adi Anggara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1673). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Gunawan Adi Anggara."
    },
    {
      "id": "wish-1722",
      "name": "Yusuf Wati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1674)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yusuf Wati."
    },
    {
      "id": "wish-1723",
      "name": "Umar Devi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1675). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Umar Devi."
    },
    {
      "id": "wish-1724",
      "name": "Shinta Ermawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1676). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Shinta Ermawan."
    },
    {
      "id": "wish-1725",
      "name": "Syarif Salim",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1677)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Syarif Salim."
    },
    {
      "id": "wish-1726",
      "name": "Mirna Tony",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1678). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Mirna Tony."
    },
    {
      "id": "wish-1727",
      "name": "Sandi Ravindra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1679). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sandi Ravindra."
    },
    {
      "id": "wish-1728",
      "name": "Dion Putra Anjani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1680)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dion Putra Anjani."
    },
    {
      "id": "wish-1729",
      "name": "Hana Ubaidillah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1681). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Hana Ubaidillah."
    },
    {
      "id": "wish-1730",
      "name": "Bambang Kusuma Artawan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1682). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Bambang Kusuma Artawan."
    },
    {
      "id": "wish-1731",
      "name": "Angga Sunardi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1683)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Angga Sunardi."
    },
    {
      "id": "wish-1732",
      "name": "Yayan Gojali",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1684). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Yayan Gojali."
    },
    {
      "id": "wish-1733",
      "name": "Feri Eka Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1685). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Feri Eka Adinata."
    },
    {
      "id": "wish-1734",
      "name": "Kartika Surya Arsyad",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1686)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kartika Surya Arsyad."
    },
    {
      "id": "wish-1735",
      "name": "Imam Safira",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1687). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Imam Safira."
    },
    {
      "id": "wish-1736",
      "name": "Jasmine Tri Amir",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1688). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Jasmine Tri Amir."
    },
    {
      "id": "wish-1737",
      "name": "Teguh Didi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1689)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Teguh Didi."
    },
    {
      "id": "wish-1738",
      "name": "Lukman Suryanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1690). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lukman Suryanto."
    },
    {
      "id": "wish-1739",
      "name": "Aulia Komar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1691). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Aulia Komar."
    },
    {
      "id": "wish-1740",
      "name": "Hafiz Richard",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1692)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Hafiz Richard."
    },
    {
      "id": "wish-1741",
      "name": "Yani Devi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1693). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Yani Devi."
    },
    {
      "id": "wish-1742",
      "name": "Karina Tria",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1694). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Karina Tria."
    },
    {
      "id": "wish-1743",
      "name": "Arman Gema",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1695)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Arman Gema."
    },
    {
      "id": "wish-1744",
      "name": "Sabrina Pranata",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1696). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Sabrina Pranata."
    },
    {
      "id": "wish-1745",
      "name": "Bambang Nugraha",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1697). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Bambang Nugraha."
    },
    {
      "id": "wish-1746",
      "name": "Intan Maryam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1698)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Intan Maryam."
    },
    {
      "id": "wish-1747",
      "name": "Alfi Dwi Bahri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1699). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Alfi Dwi Bahri."
    },
    {
      "id": "wish-1748",
      "name": "Husni Indah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1700). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Husni Indah."
    },
    {
      "id": "wish-1749",
      "name": "Rohan Jufri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1701)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rohan Jufri."
    },
    {
      "id": "wish-1750",
      "name": "Zulfa Sutarko",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1702). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zulfa Sutarko."
    },
    {
      "id": "wish-1751",
      "name": "Zainal Aditama",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1703). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Zainal Aditama."
    },
    {
      "id": "wish-1752",
      "name": "Ridho Pujiastuti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1704)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ridho Pujiastuti."
    },
    {
      "id": "wish-1753",
      "name": "Evan Ayu Agustina",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1705). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Evan Ayu Agustina."
    },
    {
      "id": "wish-1754",
      "name": "Trisna Ekawati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1706). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Trisna Ekawati."
    },
    {
      "id": "wish-1755",
      "name": "Sefti Sutarmi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1707)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sefti Sutarmi."
    },
    {
      "id": "wish-1756",
      "name": "Hasan Dwi Andini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1708). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hasan Dwi Andini."
    },
    {
      "id": "wish-1757",
      "name": "Kamal Dwi Candra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1709). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Kamal Dwi Candra."
    },
    {
      "id": "wish-1758",
      "name": "Melati Denata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1710)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Melati Denata."
    },
    {
      "id": "wish-1759",
      "name": "Lia Kasmidi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1711). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Lia Kasmidi."
    },
    {
      "id": "wish-1760",
      "name": "Budi Ayu Christian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1712). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Budi Ayu Christian."
    },
    {
      "id": "wish-1761",
      "name": "Jefri Kusumaningrum",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1713)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Jefri Kusumaningrum."
    },
    {
      "id": "wish-1762",
      "name": "Ibnu Rizky Afandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1714). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Ibnu Rizky Afandi."
    },
    {
      "id": "wish-1763",
      "name": "Wildan Dani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1715). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Wildan Dani."
    },
    {
      "id": "wish-1764",
      "name": "Didik Denata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1716)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Didik Denata."
    },
    {
      "id": "wish-1765",
      "name": "Imam Muslih",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1717). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Imam Muslih."
    },
    {
      "id": "wish-1766",
      "name": "Rian Sastro",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1718). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rian Sastro."
    },
    {
      "id": "wish-1767",
      "name": "Wanda Maman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1719)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Wanda Maman."
    },
    {
      "id": "wish-1768",
      "name": "Linda Nur Arsana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1720). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Linda Nur Arsana."
    },
    {
      "id": "wish-1769",
      "name": "Rava Harso",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1721). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rava Harso."
    },
    {
      "id": "wish-1770",
      "name": "Puri Rio",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1722)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Puri Rio."
    },
    {
      "id": "wish-1771",
      "name": "Bambang Rizky Arsana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1723). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Bambang Rizky Arsana."
    },
    {
      "id": "wish-1772",
      "name": "Imam Eka Aziz",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1724). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Imam Eka Aziz."
    },
    {
      "id": "wish-1773",
      "name": "Ferdi Majid",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1725)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ferdi Majid."
    },
    {
      "id": "wish-1774",
      "name": "Hasan Raditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1726). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hasan Raditya."
    },
    {
      "id": "wish-1775",
      "name": "Ricky Anugerah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1727). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ricky Anugerah."
    },
    {
      "id": "wish-1776",
      "name": "Mia Maulida",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1728)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mia Maulida."
    },
    {
      "id": "wish-1777",
      "name": "Rafif Yudhoyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1729). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rafif Yudhoyono."
    },
    {
      "id": "wish-1778",
      "name": "Dina Cahyono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1730). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dina Cahyono."
    },
    {
      "id": "wish-1779",
      "name": "Suci Sakti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1731)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Suci Sakti."
    },
    {
      "id": "wish-1780",
      "name": "Jamal Indrawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1732). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Jamal Indrawan."
    },
    {
      "id": "wish-1781",
      "name": "Ida Surya Ali",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1733). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ida Surya Ali."
    },
    {
      "id": "wish-1782",
      "name": "Latif Putri Aulia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1734)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Latif Putri Aulia."
    },
    {
      "id": "wish-1783",
      "name": "Muhammad Cornelius",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1735). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Muhammad Cornelius."
    },
    {
      "id": "wish-1784",
      "name": "Salma Haryadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1736). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Salma Haryadi."
    },
    {
      "id": "wish-1785",
      "name": "Ainun Victoria",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1737)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ainun Victoria."
    },
    {
      "id": "wish-1786",
      "name": "Erma Permana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1738). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Erma Permana."
    },
    {
      "id": "wish-1787",
      "name": "Ines Dwi Chandra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1739). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ines Dwi Chandra."
    },
    {
      "id": "wish-1788",
      "name": "Laila Aulia Ardiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1740)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Laila Aulia Ardiyanto."
    },
    {
      "id": "wish-1789",
      "name": "Muhammad Pramesti",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1741). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Muhammad Pramesti."
    },
    {
      "id": "wish-1790",
      "name": "Ferdi Eka Alfarizi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1742). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ferdi Eka Alfarizi."
    },
    {
      "id": "wish-1791",
      "name": "Rosita Suripto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1743)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rosita Suripto."
    },
    {
      "id": "wish-1792",
      "name": "Yoga Arief",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1744). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Yoga Arief."
    },
    {
      "id": "wish-1793",
      "name": "Desi Ayu Chandra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1745). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Desi Ayu Chandra."
    },
    {
      "id": "wish-1794",
      "name": "Marsya Setya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1746)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Marsya Setya."
    },
    {
      "id": "wish-1795",
      "name": "Sofi Natalia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1747). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sofi Natalia."
    },
    {
      "id": "wish-1796",
      "name": "Dara Jaya Anjani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1748). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dara Jaya Anjani."
    },
    {
      "id": "wish-1797",
      "name": "Asri Putri Adinata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1749)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Asri Putri Adinata."
    },
    {
      "id": "wish-1798",
      "name": "Robi Berlian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1750). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Robi Berlian."
    },
    {
      "id": "wish-1799",
      "name": "Sofi Solihin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1751). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sofi Solihin."
    },
    {
      "id": "wish-1800",
      "name": "Mada Putri Cahyono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1752)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mada Putri Cahyono."
    },
    {
      "id": "wish-1801",
      "name": "Aulia Surono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1753). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Aulia Surono."
    },
    {
      "id": "wish-1802",
      "name": "Fauzi Kusuma Aziz",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1754). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fauzi Kusuma Aziz."
    },
    {
      "id": "wish-1803",
      "name": "Evan Tiyas",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1755)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Evan Tiyas."
    },
    {
      "id": "wish-1804",
      "name": "Lukman Kartika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1756). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lukman Kartika."
    },
    {
      "id": "wish-1805",
      "name": "Wawan Levi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1757). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Wawan Levi."
    },
    {
      "id": "wish-1806",
      "name": "Handi Nurlela",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1758)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Handi Nurlela."
    },
    {
      "id": "wish-1807",
      "name": "Mikail Juanda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1759). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Mikail Juanda."
    },
    {
      "id": "wish-1808",
      "name": "Erna Lukito",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1760). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erna Lukito."
    },
    {
      "id": "wish-1809",
      "name": "Jefri Kusuma Adinata",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1761)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Jefri Kusuma Adinata."
    },
    {
      "id": "wish-1810",
      "name": "Laila Vega",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1762). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laila Vega."
    },
    {
      "id": "wish-1811",
      "name": "Nadia Suwandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1763). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nadia Suwandi."
    },
    {
      "id": "wish-1812",
      "name": "Vira Abadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1764)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Vira Abadi."
    },
    {
      "id": "wish-1813",
      "name": "Krisna Ayu Andika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1765). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Krisna Ayu Andika."
    },
    {
      "id": "wish-1814",
      "name": "Yuni Mira",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1766). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yuni Mira."
    },
    {
      "id": "wish-1815",
      "name": "Rudi Ika",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1767)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rudi Ika."
    },
    {
      "id": "wish-1816",
      "name": "Gema Ayu Amin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1768). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Gema Ayu Amin."
    },
    {
      "id": "wish-1817",
      "name": "Feri Adi Anggara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1769). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Feri Adi Anggara."
    },
    {
      "id": "wish-1818",
      "name": "Anisa Frans",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1770)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Anisa Frans."
    },
    {
      "id": "wish-1819",
      "name": "Denny Roy",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1771). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Denny Roy."
    },
    {
      "id": "wish-1820",
      "name": "Erma Dwi Bintoro",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1772). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erma Dwi Bintoro."
    },
    {
      "id": "wish-1821",
      "name": "Pungky Fernandez",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1773)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Pungky Fernandez."
    },
    {
      "id": "wish-1822",
      "name": "Faiz Senja",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1774). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Faiz Senja."
    },
    {
      "id": "wish-1823",
      "name": "Malik Feri",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1775). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Malik Feri."
    },
    {
      "id": "wish-1824",
      "name": "Defi Purwanti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1776)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Defi Purwanti."
    },
    {
      "id": "wish-1825",
      "name": "Titin Zayn",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1777). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Titin Zayn."
    },
    {
      "id": "wish-1826",
      "name": "Raina Michelle",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1778). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Raina Michelle."
    },
    {
      "id": "wish-1827",
      "name": "Yanto Sari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1779)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yanto Sari."
    },
    {
      "id": "wish-1828",
      "name": "Arini Putra Azmi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1780). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Arini Putra Azmi."
    },
    {
      "id": "wish-1829",
      "name": "Marsya Ninda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1781). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Marsya Ninda."
    },
    {
      "id": "wish-1830",
      "name": "Mei Rina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1782)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mei Rina."
    },
    {
      "id": "wish-1831",
      "name": "Mirna Wawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1783). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Mirna Wawan."
    },
    {
      "id": "wish-1832",
      "name": "Wijanarko Sutarno",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1784). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Wijanarko Sutarno."
    },
    {
      "id": "wish-1833",
      "name": "Izmi Tri Ananda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1785)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Izmi Tri Ananda."
    },
    {
      "id": "wish-1834",
      "name": "Linda Eka Arman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1786). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Linda Eka Arman."
    },
    {
      "id": "wish-1835",
      "name": "Najwa Ibnu",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1787). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Najwa Ibnu."
    },
    {
      "id": "wish-1836",
      "name": "Laksono Yulanda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1788)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Laksono Yulanda."
    },
    {
      "id": "wish-1837",
      "name": "Herlina Kuswanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1789). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Herlina Kuswanto."
    },
    {
      "id": "wish-1838",
      "name": "Rudy Amar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1790). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rudy Amar."
    },
    {
      "id": "wish-1839",
      "name": "Endah Aulia Amin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1791)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Endah Aulia Amin."
    },
    {
      "id": "wish-1840",
      "name": "Fina Rusmini",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1792). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fina Rusmini."
    },
    {
      "id": "wish-1841",
      "name": "Fauzan Ummi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1793). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Fauzan Ummi."
    },
    {
      "id": "wish-1842",
      "name": "Nafisah Supiani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1794)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Nafisah Supiani."
    },
    {
      "id": "wish-1843",
      "name": "Edo Ghani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1795). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Edo Ghani."
    },
    {
      "id": "wish-1844",
      "name": "Zahra Dewantara",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1796). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zahra Dewantara."
    },
    {
      "id": "wish-1845",
      "name": "Sekar Jaelani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1797)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sekar Jaelani."
    },
    {
      "id": "wish-1846",
      "name": "Safa Djaja",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1798). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Safa Djaja."
    },
    {
      "id": "wish-1847",
      "name": "Iwan Lutfi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1799). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Iwan Lutfi."
    },
    {
      "id": "wish-1848",
      "name": "Jannah Tri Amalia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1800)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Jannah Tri Amalia."
    },
    {
      "id": "wish-1849",
      "name": "Qori Safira",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1801). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Qori Safira."
    },
    {
      "id": "wish-1850",
      "name": "Fauzan Septiani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1802). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fauzan Septiani."
    },
    {
      "id": "wish-1851",
      "name": "Herman Vincent",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1803)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Herman Vincent."
    },
    {
      "id": "wish-1852",
      "name": "Fitri Nur Alkatiri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1804). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fitri Nur Alkatiri."
    },
    {
      "id": "wish-1853",
      "name": "Fitra Putri Chotib",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1805). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Fitra Putri Chotib."
    },
    {
      "id": "wish-1854",
      "name": "Taufik Nur",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1806)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Taufik Nur."
    },
    {
      "id": "wish-1855",
      "name": "Martin Endah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1807). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Martin Endah."
    },
    {
      "id": "wish-1856",
      "name": "Julian Ayu Andini",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1808). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Julian Ayu Andini."
    },
    {
      "id": "wish-1857",
      "name": "Raina Raka",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1809)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Raina Raka."
    },
    {
      "id": "wish-1858",
      "name": "Haris Tri Anugerah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1810). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Haris Tri Anugerah."
    },
    {
      "id": "wish-1859",
      "name": "Udin Susilowati",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1811). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Udin Susilowati."
    },
    {
      "id": "wish-1860",
      "name": "Febri Nindi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1812)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Febri Nindi."
    },
    {
      "id": "wish-1861",
      "name": "Risma Lutfiah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1813). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Risma Lutfiah."
    },
    {
      "id": "wish-1862",
      "name": "Rina Nurman",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1814). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rina Nurman."
    },
    {
      "id": "wish-1863",
      "name": "Debby Minarti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1815)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Debby Minarti."
    },
    {
      "id": "wish-1864",
      "name": "Hana Surya Akbar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1816). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hana Surya Akbar."
    },
    {
      "id": "wish-1865",
      "name": "Elisa Nur Cahyono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1817). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Elisa Nur Cahyono."
    },
    {
      "id": "wish-1866",
      "name": "Rina Tommy",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1818)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rina Tommy."
    },
    {
      "id": "wish-1867",
      "name": "Azhar Putra Abadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1819). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Azhar Putra Abadi."
    },
    {
      "id": "wish-1868",
      "name": "Rudi Hasanah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1820). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rudi Hasanah."
    },
    {
      "id": "wish-1869",
      "name": "Yuli Rustam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1821)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yuli Rustam."
    },
    {
      "id": "wish-1870",
      "name": "Gema Uno",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1822). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Gema Uno."
    },
    {
      "id": "wish-1871",
      "name": "Indra Oscar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1823). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Indra Oscar."
    },
    {
      "id": "wish-1872",
      "name": "Samuel Karnadi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1824)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Samuel Karnadi."
    },
    {
      "id": "wish-1873",
      "name": "Marwan Muchlis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1825). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Marwan Muchlis."
    },
    {
      "id": "wish-1874",
      "name": "Defi Pramono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1826). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Defi Pramono."
    },
    {
      "id": "wish-1875",
      "name": "Dita Tri Budiarto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1827)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dita Tri Budiarto."
    },
    {
      "id": "wish-1876",
      "name": "Laila Adi Andrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1828). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laila Adi Andrian."
    },
    {
      "id": "wish-1877",
      "name": "Bayu Rizky Adinata",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1829). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Bayu Rizky Adinata."
    },
    {
      "id": "wish-1878",
      "name": "Naufal Yuli",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1830)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Naufal Yuli."
    },
    {
      "id": "wish-1879",
      "name": "Zakaria Hafid",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1831). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Zakaria Hafid."
    },
    {
      "id": "wish-1880",
      "name": "Dani Yandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1832). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dani Yandi."
    },
    {
      "id": "wish-1881",
      "name": "Mona Devi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1833)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Mona Devi."
    },
    {
      "id": "wish-1882",
      "name": "Halim Ayu Alim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1834). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Halim Ayu Alim."
    },
    {
      "id": "wish-1883",
      "name": "Evan Syahrul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1835). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Evan Syahrul."
    },
    {
      "id": "wish-1884",
      "name": "Iqbal Kurnia",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1836)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Iqbal Kurnia."
    },
    {
      "id": "wish-1885",
      "name": "Sidiq Dewantara",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1837). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sidiq Dewantara."
    },
    {
      "id": "wish-1886",
      "name": "Rini Didi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1838). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Rini Didi."
    },
    {
      "id": "wish-1887",
      "name": "Teguh Virgiawan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1839)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Teguh Virgiawan."
    },
    {
      "id": "wish-1888",
      "name": "Lina Syarifudin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1840). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Lina Syarifudin."
    },
    {
      "id": "wish-1889",
      "name": "Didik Jaya Chotib",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1841). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Didik Jaya Chotib."
    },
    {
      "id": "wish-1890",
      "name": "David Hermanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1842)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — David Hermanto."
    },
    {
      "id": "wish-1891",
      "name": "Ichsan Vera",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1843). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ichsan Vera."
    },
    {
      "id": "wish-1892",
      "name": "Ines Rahmah",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1844). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ines Rahmah."
    },
    {
      "id": "wish-1893",
      "name": "Gunawan Gema",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1845)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Gunawan Gema."
    },
    {
      "id": "wish-1894",
      "name": "Fauzi Pipit",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1846). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fauzi Pipit."
    },
    {
      "id": "wish-1895",
      "name": "Erick Kusuma Cahaya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1847). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Erick Kusuma Cahaya."
    },
    {
      "id": "wish-1896",
      "name": "Bella Masduki",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1848)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Bella Masduki."
    },
    {
      "id": "wish-1897",
      "name": "Kirana Eka Arya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1849). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Kirana Eka Arya."
    },
    {
      "id": "wish-1898",
      "name": "Khairul Dwi Ariyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1850). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Khairul Dwi Ariyanto."
    },
    {
      "id": "wish-1899",
      "name": "Lisa Tri Alam",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1851)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Lisa Tri Alam."
    },
    {
      "id": "wish-1900",
      "name": "Siska Suhadi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1852). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Siska Suhadi."
    },
    {
      "id": "wish-1901",
      "name": "Laila Mulyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1853). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Laila Mulyanto."
    },
    {
      "id": "wish-1902",
      "name": "Imam Aulia Cahaya",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1854)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Imam Aulia Cahaya."
    },
    {
      "id": "wish-1903",
      "name": "Putri Teresa",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1855). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Putri Teresa."
    },
    {
      "id": "wish-1904",
      "name": "Didik Puspitasari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1856). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Didik Puspitasari."
    },
    {
      "id": "wish-1905",
      "name": "Debby Siregar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1857)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Debby Siregar."
    },
    {
      "id": "wish-1906",
      "name": "Angga Suparyono",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1858). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Angga Suparyono."
    },
    {
      "id": "wish-1907",
      "name": "Julia Kusuma Ali",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1859). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Julia Kusuma Ali."
    },
    {
      "id": "wish-1908",
      "name": "Mufid Zayn",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1860)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mufid Zayn."
    },
    {
      "id": "wish-1909",
      "name": "Rifki Supriatna",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1861). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rifki Supriatna."
    },
    {
      "id": "wish-1910",
      "name": "Frans Utami",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1862). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Frans Utami."
    },
    {
      "id": "wish-1911",
      "name": "Pungky Armstrong",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1863)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Pungky Armstrong."
    },
    {
      "id": "wish-1912",
      "name": "Novi Garuda",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1864). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Novi Garuda."
    },
    {
      "id": "wish-1913",
      "name": "Laila Rizky Chotib",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1865). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Laila Rizky Chotib."
    },
    {
      "id": "wish-1914",
      "name": "Ridho Firmansyah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1866)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ridho Firmansyah."
    },
    {
      "id": "wish-1915",
      "name": "Roki Yudi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1867). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Roki Yudi."
    },
    {
      "id": "wish-1916",
      "name": "Anisa Kurniasih",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1868). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Anisa Kurniasih."
    },
    {
      "id": "wish-1917",
      "name": "Ramadhan Yulanda",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1869)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ramadhan Yulanda."
    },
    {
      "id": "wish-1918",
      "name": "Laila Nasir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1870). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Laila Nasir."
    },
    {
      "id": "wish-1919",
      "name": "Sari Latif",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1871). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Sari Latif."
    },
    {
      "id": "wish-1920",
      "name": "Zaid Sofian",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1872)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Zaid Sofian."
    },
    {
      "id": "wish-1921",
      "name": "Nadila Zidan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1873). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Nadila Zidan."
    },
    {
      "id": "wish-1922",
      "name": "Umar Setia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1874). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Umar Setia."
    },
    {
      "id": "wish-1923",
      "name": "Susanti Rifqi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1875)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Susanti Rifqi."
    },
    {
      "id": "wish-1924",
      "name": "Jaka Putra Arifin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1876). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Jaka Putra Arifin."
    },
    {
      "id": "wish-1925",
      "name": "Rini Romdhoni",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1877). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rini Romdhoni."
    },
    {
      "id": "wish-1926",
      "name": "Alfi Dede",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1878)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Alfi Dede."
    },
    {
      "id": "wish-1927",
      "name": "Sidiq Darman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1879). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Sidiq Darman."
    },
    {
      "id": "wish-1928",
      "name": "Febri Wahyu",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1880). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Febri Wahyu."
    },
    {
      "id": "wish-1929",
      "name": "Omar Yefta",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1881)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Omar Yefta."
    },
    {
      "id": "wish-1930",
      "name": "Fajri Putri Afandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1882). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fajri Putri Afandi."
    },
    {
      "id": "wish-1931",
      "name": "Marwan Wayan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1883). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Marwan Wayan."
    },
    {
      "id": "wish-1932",
      "name": "Alfi Ayu Astuti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1884)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Alfi Ayu Astuti."
    },
    {
      "id": "wish-1933",
      "name": "Frans Dwi Bramantio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1885). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Frans Dwi Bramantio."
    },
    {
      "id": "wish-1934",
      "name": "Ryan Mayangsari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1886). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Ryan Mayangsari."
    },
    {
      "id": "wish-1935",
      "name": "Rava Widiastuti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1887)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rava Widiastuti."
    },
    {
      "id": "wish-1936",
      "name": "Taufik Kurniawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1888). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Taufik Kurniawan."
    },
    {
      "id": "wish-1937",
      "name": "Nida Risda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1889). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Nida Risda."
    },
    {
      "id": "wish-1938",
      "name": "Raina Martin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1890)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Raina Martin."
    },
    {
      "id": "wish-1939",
      "name": "Maria Rahman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1891). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Maria Rahman."
    },
    {
      "id": "wish-1940",
      "name": "Marcell Wibowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1892). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Marcell Wibowo."
    },
    {
      "id": "wish-1941",
      "name": "Safira Nanang",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1893)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Safira Nanang."
    },
    {
      "id": "wish-1942",
      "name": "Utami Denis",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1894). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Utami Denis."
    },
    {
      "id": "wish-1943",
      "name": "Diki Taufik",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1895). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Diki Taufik."
    },
    {
      "id": "wish-1944",
      "name": "Vita Ridwan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1896)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Vita Ridwan."
    },
    {
      "id": "wish-1945",
      "name": "Faiz Putri Aditama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1897). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Faiz Putri Aditama."
    },
    {
      "id": "wish-1946",
      "name": "Zaskia Fauzia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1898). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Zaskia Fauzia."
    },
    {
      "id": "wish-1947",
      "name": "Fitri Sofi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1899)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fitri Sofi."
    },
    {
      "id": "wish-1948",
      "name": "Elsa Adi Basuki",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1900). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Elsa Adi Basuki."
    },
    {
      "id": "wish-1949",
      "name": "Wawan Mira",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1901). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Wawan Mira."
    },
    {
      "id": "wish-1950",
      "name": "Yani Bahtiar",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1902)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yani Bahtiar."
    },
    {
      "id": "wish-1951",
      "name": "Vira Petrus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1903). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Vira Petrus."
    },
    {
      "id": "wish-1952",
      "name": "Yanti Subhan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1904). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yanti Subhan."
    },
    {
      "id": "wish-1953",
      "name": "Candra Eka Asmarani",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1905)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Candra Eka Asmarani."
    },
    {
      "id": "wish-1954",
      "name": "Roki Santoso",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1906). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Roki Santoso."
    },
    {
      "id": "wish-1955",
      "name": "Tira Supriyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1907). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Tira Supriyanto."
    },
    {
      "id": "wish-1956",
      "name": "Aulia Firdaus",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1908)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Aulia Firdaus."
    },
    {
      "id": "wish-1957",
      "name": "Lestari Wulan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1909). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Lestari Wulan."
    },
    {
      "id": "wish-1958",
      "name": "Mustofa Gian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1910). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Mustofa Gian."
    },
    {
      "id": "wish-1959",
      "name": "Radit Pangabean",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1911)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Radit Pangabean."
    },
    {
      "id": "wish-1960",
      "name": "Riani Pradipta",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1912). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Riani Pradipta."
    },
    {
      "id": "wish-1961",
      "name": "Habib Sandi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1913). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Habib Sandi."
    },
    {
      "id": "wish-1962",
      "name": "Dion Rizky Arsana",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1914)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Dion Rizky Arsana."
    },
    {
      "id": "wish-1963",
      "name": "Dewi Nida",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1915). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dewi Nida."
    },
    {
      "id": "wish-1964",
      "name": "Dimas Nadila",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1916). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Dimas Nadila."
    },
    {
      "id": "wish-1965",
      "name": "Yulia Mubarok",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1917)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Yulia Mubarok."
    },
    {
      "id": "wish-1966",
      "name": "Faira Mochtar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1918). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Faira Mochtar."
    },
    {
      "id": "wish-1967",
      "name": "Udin Haikal",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1919). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Udin Haikal."
    },
    {
      "id": "wish-1968",
      "name": "Desi Sudirman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1920)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Desi Sudirman."
    },
    {
      "id": "wish-1969",
      "name": "Widi Trisna",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1921). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Widi Trisna."
    },
    {
      "id": "wish-1970",
      "name": "Arman Putra Akbar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1922). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Arman Putra Akbar."
    },
    {
      "id": "wish-1971",
      "name": "Dwi Teresa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1923)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dwi Teresa."
    },
    {
      "id": "wish-1972",
      "name": "Michael Didi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1924). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Michael Didi."
    },
    {
      "id": "wish-1973",
      "name": "Halim Mubarok",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1925). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Halim Mubarok."
    },
    {
      "id": "wish-1974",
      "name": "Anwar Jaya Aji",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1926)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Anwar Jaya Aji."
    },
    {
      "id": "wish-1975",
      "name": "Eko Aditama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1927). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Eko Aditama."
    },
    {
      "id": "wish-1976",
      "name": "Yuni Raymond",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1928). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Yuni Raymond."
    },
    {
      "id": "wish-1977",
      "name": "Gema Sutisna",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1929)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Gema Sutisna."
    },
    {
      "id": "wish-1978",
      "name": "Oky Yasmin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1930). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Oky Yasmin."
    },
    {
      "id": "wish-1979",
      "name": "Hadi Adi Ardiyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1931). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Hadi Adi Ardiyanto."
    },
    {
      "id": "wish-1980",
      "name": "Faris Dwi Andini",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1932)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Faris Dwi Andini."
    },
    {
      "id": "wish-1981",
      "name": "Jannah Surya Arsana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1933). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Jannah Surya Arsana."
    },
    {
      "id": "wish-1982",
      "name": "Hendra Kalim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1934). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hendra Kalim."
    },
    {
      "id": "wish-1983",
      "name": "Nur Pujiastuti",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1935)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Nur Pujiastuti."
    },
    {
      "id": "wish-1984",
      "name": "Udin Febrian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1936). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Udin Febrian."
    },
    {
      "id": "wish-1985",
      "name": "Ferdi Rizky Andayani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1937). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ferdi Rizky Andayani."
    },
    {
      "id": "wish-1986",
      "name": "Imam Saeful",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1938)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Imam Saeful."
    },
    {
      "id": "wish-1987",
      "name": "Erick Nur Bramantio",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1939). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Erick Nur Bramantio."
    },
    {
      "id": "wish-1988",
      "name": "Joni Meriana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1940). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Joni Meriana."
    },
    {
      "id": "wish-1989",
      "name": "Devi Suratman",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1941)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Devi Suratman."
    },
    {
      "id": "wish-1990",
      "name": "Suherman Cornelius",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1942). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Suherman Cornelius."
    },
    {
      "id": "wish-1991",
      "name": "Paramita Ramli",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1943). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Paramita Ramli."
    },
    {
      "id": "wish-1992",
      "name": "Krisna Dwi Atmojo",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1944)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Krisna Dwi Atmojo."
    },
    {
      "id": "wish-1993",
      "name": "Arman Adi Aditama",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1945). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Arman Adi Aditama."
    },
    {
      "id": "wish-1994",
      "name": "Sidiq Prasetya",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1946). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Sidiq Prasetya."
    },
    {
      "id": "wish-1995",
      "name": "Haris Putra Agustina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1947)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Haris Putra Agustina."
    },
    {
      "id": "wish-1996",
      "name": "Tirta Hermanto",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1948). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Tirta Hermanto."
    },
    {
      "id": "wish-1997",
      "name": "Irma Linda",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1949). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Irma Linda."
    },
    {
      "id": "wish-1998",
      "name": "Raina Bramantio",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1950)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Raina Bramantio."
    },
    {
      "id": "wish-1999",
      "name": "Bintang Taufan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1951). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Bintang Taufan."
    },
    {
      "id": "wish-2000",
      "name": "Kirana Rianti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1952). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Kirana Rianti."
    },
    {
      "id": "wish-2001",
      "name": "Sukma Hamzah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1953)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Sukma Hamzah."
    },
    {
      "id": "wish-2002",
      "name": "Haikal Rizky Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1954). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Haikal Rizky Budiman."
    },
    {
      "id": "wish-2003",
      "name": "Pratama Hapsari",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1955). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Pratama Hapsari."
    },
    {
      "id": "wish-2004",
      "name": "Yuliana Elvira",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1956)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Yuliana Elvira."
    },
    {
      "id": "wish-2005",
      "name": "Latif Eka Budiman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1957). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Latif Eka Budiman."
    },
    {
      "id": "wish-2006",
      "name": "Intan Putra Arsana",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1958). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Intan Putra Arsana."
    },
    {
      "id": "wish-2007",
      "name": "Fatima Rizky Amin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1959)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fatima Rizky Amin."
    },
    {
      "id": "wish-2008",
      "name": "Hilda Ayu Amalia",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1960). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hilda Ayu Amalia."
    },
    {
      "id": "wish-2009",
      "name": "Naufal Yadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1961). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Naufal Yadi."
    },
    {
      "id": "wish-2010",
      "name": "Qori Harahap",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1962)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Qori Harahap."
    },
    {
      "id": "wish-2011",
      "name": "Subhan Surya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1963). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Subhan Surya."
    },
    {
      "id": "wish-2012",
      "name": "Hilda Widia",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1964). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Hilda Widia."
    },
    {
      "id": "wish-2013",
      "name": "Ardi Putra Ardiyanto",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1965)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ardi Putra Ardiyanto."
    },
    {
      "id": "wish-2014",
      "name": "Monica Mukhtar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1966). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Monica Mukhtar."
    },
    {
      "id": "wish-2015",
      "name": "Vina Nabila",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1967). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Vina Nabila."
    },
    {
      "id": "wish-2016",
      "name": "Kiki Adi Agustina",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1968)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Kiki Adi Agustina."
    },
    {
      "id": "wish-2017",
      "name": "Eni Dwi Cahaya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1969). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Eni Dwi Cahaya."
    },
    {
      "id": "wish-2018",
      "name": "Novi Rudi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1970). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Novi Rudi."
    },
    {
      "id": "wish-2019",
      "name": "Rudy Salma",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1971)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Rudy Salma."
    },
    {
      "id": "wish-2020",
      "name": "Gita Eka Aditya",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1972). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Gita Eka Aditya."
    },
    {
      "id": "wish-2021",
      "name": "Yosef Wildan",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1973). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Yosef Wildan."
    },
    {
      "id": "wish-2022",
      "name": "Erna Kusuma Bagaskara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1974)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Erna Kusuma Bagaskara."
    },
    {
      "id": "wish-2023",
      "name": "Aditya Surya Aziz",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1975). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Aditya Surya Aziz."
    },
    {
      "id": "wish-2024",
      "name": "Erna Aulia Bahtiar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1976). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Erna Aulia Bahtiar."
    },
    {
      "id": "wish-2025",
      "name": "Dimas Tri Bima",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1977)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Dimas Tri Bima."
    },
    {
      "id": "wish-2026",
      "name": "Zara Munawar",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1978). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zara Munawar."
    },
    {
      "id": "wish-2027",
      "name": "David Eka Alim",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1979). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari David Eka Alim."
    },
    {
      "id": "wish-2028",
      "name": "Wahyudi Irmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1980)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Wahyudi Irmawati."
    },
    {
      "id": "wish-2029",
      "name": "Rosa Nandang",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1981). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Rosa Nandang."
    },
    {
      "id": "wish-2030",
      "name": "Kurnia Nur Ardiyanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1982). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Kurnia Nur Ardiyanto."
    },
    {
      "id": "wish-2031",
      "name": "Asri Kosasih",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1983)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Asri Kosasih."
    },
    {
      "id": "wish-2032",
      "name": "Mustofa Ichsan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1984). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Mustofa Ichsan."
    },
    {
      "id": "wish-2033",
      "name": "Amira Mufid",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1985). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Amira Mufid."
    },
    {
      "id": "wish-2034",
      "name": "Mustofa Safitri",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1986)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Mustofa Safitri."
    },
    {
      "id": "wish-2035",
      "name": "Ismail Putri Amir",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1987). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ismail Putri Amir."
    },
    {
      "id": "wish-2036",
      "name": "Arman Anjani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1988). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Arman Anjani."
    },
    {
      "id": "wish-2037",
      "name": "Joko Eka Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1989)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Joko Eka Alfarizi."
    },
    {
      "id": "wish-2038",
      "name": "Vira Lukito",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1990). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Vira Lukito."
    },
    {
      "id": "wish-2039",
      "name": "Pangestu Dede",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1991). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Pangestu Dede."
    },
    {
      "id": "wish-2040",
      "name": "Rohan Alfarizi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1992)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Rohan Alfarizi."
    },
    {
      "id": "wish-2041",
      "name": "Dini Suherman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1993). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Dini Suherman."
    },
    {
      "id": "wish-2042",
      "name": "Prasetyo Nanang",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#1994). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Prasetyo Nanang."
    },
    {
      "id": "wish-2043",
      "name": "Desti Rizky Amin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#1995)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Desti Rizky Amin."
    },
    {
      "id": "wish-2044",
      "name": "Novita Oktavianus",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#1996). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Novita Oktavianus."
    },
    {
      "id": "wish-2045",
      "name": "Ainun Kuswanto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#1997). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Ainun Kuswanto."
    },
    {
      "id": "wish-2046",
      "name": "Saputra Sendi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#1998)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Saputra Sendi."
    },
    {
      "id": "wish-2047",
      "name": "Ines Putri Alim",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#1999). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ines Putri Alim."
    },
    {
      "id": "wish-2048",
      "name": "Humaira Adi Azmi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2000). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Humaira Adi Azmi."
    },
    {
      "id": "wish-2049",
      "name": "Ichsan Eka Bintoro",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2001)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ichsan Eka Bintoro."
    },
    {
      "id": "wish-2050",
      "name": "Doni Putra Abdullah",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2002). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Doni Putra Abdullah."
    },
    {
      "id": "wish-2051",
      "name": "Rizal Yani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2003). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Rizal Yani."
    },
    {
      "id": "wish-2052",
      "name": "Roki Zulkarnaen",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2004)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Roki Zulkarnaen."
    },
    {
      "id": "wish-2053",
      "name": "Khairul Putra Christian",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2005). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Khairul Putra Christian."
    },
    {
      "id": "wish-2054",
      "name": "Fauzan Nur Chaniago",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2006). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fauzan Nur Chaniago."
    },
    {
      "id": "wish-2055",
      "name": "Eka Melisa",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2007)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Eka Melisa."
    },
    {
      "id": "wish-2056",
      "name": "Hana Nur Chandra",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2008). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Hana Nur Chandra."
    },
    {
      "id": "wish-2057",
      "name": "Alfi Sujono",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2009). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Alfi Sujono."
    },
    {
      "id": "wish-2058",
      "name": "Lutfi Jaya Arsyad",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2010)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Lutfi Jaya Arsyad."
    },
    {
      "id": "wish-2059",
      "name": "Irfan Feri",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2011). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Irfan Feri."
    },
    {
      "id": "wish-2060",
      "name": "Arfan Ayu Astuti",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2012). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Arfan Ayu Astuti."
    },
    {
      "id": "wish-2061",
      "name": "Prasetyo Mayangsari",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2013)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Prasetyo Mayangsari."
    },
    {
      "id": "wish-2062",
      "name": "Fahmi Nur Affandi",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2014). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fahmi Nur Affandi."
    },
    {
      "id": "wish-2063",
      "name": "Haikal Ayu Amir",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2015). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Haikal Ayu Amir."
    },
    {
      "id": "wish-2064",
      "name": "Bambang Sukmawati",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2016)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Bambang Sukmawati."
    },
    {
      "id": "wish-2065",
      "name": "Ines Artawan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2017). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Ines Artawan."
    },
    {
      "id": "wish-2066",
      "name": "Wanda Hadi",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2018). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Wanda Hadi."
    },
    {
      "id": "wish-2067",
      "name": "Ibnu Nano",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2019)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ibnu Nano."
    },
    {
      "id": "wish-2068",
      "name": "Linda Kartika",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2020). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Linda Kartika."
    },
    {
      "id": "wish-2069",
      "name": "Faira Khaerudin",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2021). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Faira Khaerudin."
    },
    {
      "id": "wish-2070",
      "name": "Ichsan Nafisah",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2022)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Ichsan Nafisah."
    },
    {
      "id": "wish-2071",
      "name": "Arfan Zaenal",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2023). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Arfan Zaenal."
    },
    {
      "id": "wish-2072",
      "name": "Izmi Dwi Alfianto",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2024). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Izmi Dwi Alfianto."
    },
    {
      "id": "wish-2073",
      "name": "Paramita Gojali",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2025)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Paramita Gojali."
    },
    {
      "id": "wish-2074",
      "name": "Fredi Suharman",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2026). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fredi Suharman."
    },
    {
      "id": "wish-2075",
      "name": "Lina Candra",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2027). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Lina Candra."
    },
    {
      "id": "wish-2076",
      "name": "Wahyu Zara",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2028)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Wahyu Zara."
    },
    {
      "id": "wish-2077",
      "name": "Iwan Fuad",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2029). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Iwan Fuad."
    },
    {
      "id": "wish-2078",
      "name": "Tania Gani",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2030). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Tania Gani."
    },
    {
      "id": "wish-2079",
      "name": "Laksono Zidan",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2031)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Laksono Zidan."
    },
    {
      "id": "wish-2080",
      "name": "Tika Kurniasih",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2032). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Tika Kurniasih."
    },
    {
      "id": "wish-2081",
      "name": "Joko Putri Chairul",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2033). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Joko Putri Chairul."
    },
    {
      "id": "wish-2082",
      "name": "Raka Arifin",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2034)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Raka Arifin."
    },
    {
      "id": "wish-2083",
      "name": "Okta Lesmana",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2035). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Okta Lesmana."
    },
    {
      "id": "wish-2084",
      "name": "Roni Jaka",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2036). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Roni Jaka."
    },
    {
      "id": "wish-2085",
      "name": "Fina Rizky Bennett",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2037)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Fina Rizky Bennett."
    },
    {
      "id": "wish-2086",
      "name": "Fredi Amin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2038). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Fredi Amin."
    },
    {
      "id": "wish-2087",
      "name": "Putri Nahar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2039). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Putri Nahar."
    },
    {
      "id": "wish-2088",
      "name": "Erlangga Aulia Cahyono",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2040)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — Erlangga Aulia Cahyono."
    },
    {
      "id": "wish-2089",
      "name": "Herlina Rizky Arifin",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2041). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Herlina Rizky Arifin."
    },
    {
      "id": "wish-2090",
      "name": "Fitri Putra Akbar",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2042). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Fitri Putra Akbar."
    },
    {
      "id": "wish-2091",
      "name": "Jaka Putri Bima",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2043)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Jaka Putri Bima."
    },
    {
      "id": "wish-2092",
      "name": "Zelda Eko",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2044). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Zelda Eko."
    },
    {
      "id": "wish-2093",
      "name": "Laila Siburian",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Alhamdulillah atas hari bahagia Royhan dan Fairuz (#2045). Semoga menjadi keluarga yang teduh, saling mengasihi, dan membawa manfaat bagi sekitar — dari Laila Siburian."
    },
    {
      "id": "wish-2094",
      "name": "David Desi",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Akhirnya sah juga ya Royhan & Fairuz (#2046)! Semoga makin solid, saling mengerti, dan nggak kehabisan energi buat saling menyayangi — David Desi."
    },
    {
      "id": "wish-2095",
      "name": "Riani Hani",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Selamat atas pernikahan Royhan dan Fairuz (#2047). Semoga Allah melimpahkan ketenangan jiwa, kelapangan rezeki, serta cinta yang terus bertumbuh dalam ridha-Nya — salam dari Riani Hani."
    },
    {
      "id": "wish-2096",
      "name": "Nadila Wibowo",
      "badge": "Keluarga",
      "category": "keluarga",
      "stream": "live",
      "text": "Doa hangat keluarga menyertai perjalanan rumah tangga Royhan dan Fairuz (#2048). Semoga senantiasa rukun, saling menjaga amanah, dan penuh berkah setiap hari — Nadila Wibowo."
    },
    {
      "id": "wish-2097",
      "name": "Ahmad Simanjuntak",
      "badge": "Becanda & Wanti-wanti",
      "category": "becanda",
      "stream": "live",
      "text": "Selamat ya Roy dan Fairuz (#2049)! Semoga rumah tangganya seru, kompak, dan selalu ada alasan buat ketawa bareng walau hari lagi padat — titip salam dari Ahmad Simanjuntak."
    },
    {
      "id": "wish-2098",
      "name": "Khalid Irwan",
      "badge": "Haru & Doa",
      "category": "haru",
      "stream": "live",
      "text": "Turut mendoakan kebahagiaan abadi untuk Royhan dan Fairuz (#2050). Semoga setiap langkah bersama dimudahkan, dikuatkan dalam kebaikan, dan dipenuhi keberkahan — Khalid Irwan."
    }
  ]
};
  window.WEDDING_WISHES_DATA = WEDDING_WISHES_DATA;
  return WEDDING_WISHES_DATA;
})();
