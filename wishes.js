(function initWeddingWishes() {
  "use strict";

  const rawData = {
    "meta": {
      "title": "Royhan & Fairuz Wedding Wishes",
      "version": "2.0.0",
      "updated_at": "2026-12-12",
      "total_wishes": 92,
      "initial_render_count": 92,
      "live_stream_count": 0,
      "duplicate_names_count": 0,
      "repeated_prayer_sentences_count": 20,
      "shared_prayer_sentence": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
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
        "name": "Jaehan",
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
        "name": "Jaehan Sahabat",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Jujur ngetik ini sambil senyum dan mata ikutan panas, Bang. Kita pernah ada di fase di mana rasanya semuanya berat dan penuh tanya, pernah jadi bagian terindah di masa lalu yang akhirnya belajar saling merelakan. Hari ini ngelihat Abang berdiri di titik ini, aku bangga banget sama Abang—bangga karena Abang nggak berhenti bertumbuh dan tetap milih jadi laki-laki yang baik. Tumbuhin cintamu di tempat yang bener ya, Bang. Aku yakin ini saatnya, dan semoga sama Fay, Abang nemuin rumah yang bikin hati tenang selamanya."
      },
      {
        "id": "wish-0022",
        "name": "Rizky Pratama",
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
        "name": "Heri Kusuma",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0050",
        "name": "Heri Safitri",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0051",
        "name": "Heri Saputra",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0052",
        "name": "Heri Aqilah",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0053",
        "name": "Heri Syahrani",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0054",
        "name": "Heri Mahendra",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0055",
        "name": "Heri Maulana",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0056",
        "name": "Heri Siregar",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0057",
        "name": "Heri Bayu",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0058",
        "name": "Heri Huda",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0059",
        "name": "Heri Ningsih",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0060",
        "name": "Heri Efendi",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0061",
        "name": "Heri Kurnia",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0062",
        "name": "Heri Puspita",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0063",
        "name": "Heri Purnomo",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0064",
        "name": "Heri Aziz",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0065",
        "name": "Heri Sudarsono",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0066",
        "name": "Heri Azalia",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0067",
        "name": "Heri Nabila",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0068",
        "name": "Heri Irawan",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Ya Allah, limpahkanlah sakinah, mawaddah, dan warahmah kepada Royhan dan Fairuz, kuatkan cinta mereka dalam ridha-Mu, serta berkahilah langkah rumah tangga mereka selamanya."
      },
      {
        "id": "wish-0069",
        "name": "Heri Mulyani",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Aamiin ya Rabbal 'aalamiin."
      },
      {
        "id": "wish-0070",
        "name": "Heri Ardiansyah",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Mugi tansah pinaringan berkah."
      },
      {
        "id": "wish-0071",
        "name": "Heri Syahputra",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Semoga langgeng dan bahagia terus."
      },
      {
        "id": "wish-0072",
        "name": "Heri Hutabarat",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Salam hangat dan doa terbaik."
      },
      {
        "id": "wish-0073",
        "name": "Heri Zatulini",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Semoga selalu dalam lindungan-Nya."
      },
      {
        "id": "wish-0074",
        "name": "Heri Kurniasih",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Barakallahu lakuma wa baraka 'alaikuma."
      },
      {
        "id": "wish-0075",
        "name": "Heri Ayuningtyas",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Semoga dimudahkan segala urusannya."
      },
      {
        "id": "wish-0076",
        "name": "Heri Hakim",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Ikut menyemangati dari kejauhan."
      },
      {
        "id": "wish-0077",
        "name": "Heri Ditto",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Semoga rukun sampai akhir hayat."
      },
      {
        "id": "wish-0078",
        "name": "Heri Permatasari",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dengan komunikasi yang terbuka dan penuh kasih sayang. Doa tulus untuk kalian berdua."
      },
      {
        "id": "wish-0079",
        "name": "Heri Yuliana",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Aamiin ya Rabbal 'aalamiin."
      },
      {
        "id": "wish-0080",
        "name": "Heri Anam",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Mugi tansah pinaringan berkah."
      },
      {
        "id": "wish-0081",
        "name": "Heri Hartono",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Semoga langgeng dan bahagia terus."
      },
      {
        "id": "wish-0082",
        "name": "Heri Octavia",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Salam hangat dan doa terbaik."
      },
      {
        "id": "wish-0083",
        "name": "Heri Pangabean",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Semoga selalu dalam lindungan-Nya."
      },
      {
        "id": "wish-0084",
        "name": "Heri Cahyono",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Barakallahu lakuma wa baraka 'alaikuma."
      },
      {
        "id": "wish-0085",
        "name": "Heri Mahmud",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Semoga dimudahkan segala urusannya."
      },
      {
        "id": "wish-0086",
        "name": "Heri Prakoso",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Ikut menyemangati dari kejauhan."
      },
      {
        "id": "wish-0087",
        "name": "Heri Kamil",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Semoga rukun sampai akhir hayat."
      },
      {
        "id": "wish-0088",
        "name": "Heri Alim",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz dalam suasana rumah yang adem, rukun, dan saling menopang. Doa tulus untuk kalian berdua."
      },
      {
        "id": "wish-0089",
        "name": "Heri Wahyudi",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz melalui langkah-langkah kecil yang saling menguatkan tiap hari. Aamiin ya Rabbal 'aalamiin."
      },
      {
        "id": "wish-0090",
        "name": "Heri Widiastuti",
        "badge": "Keluarga",
        "category": "keluarga",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz melalui langkah-langkah kecil yang saling menguatkan tiap hari. Mugi tansah pinaringan berkah."
      },
      {
        "id": "wish-0091",
        "name": "Heri Herlina",
        "badge": "Haru & Doa",
        "category": "haru",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz melalui langkah-langkah kecil yang saling menguatkan tiap hari. Semoga langgeng dan bahagia terus."
      },
      {
        "id": "wish-0092",
        "name": "Heri Syah",
        "badge": "Becanda & Wanti-wanti",
        "category": "becanda",
        "stream": "initial",
        "text": "Selamat menempuh hidup baru untuk Royhan dan Fairuz melalui langkah-langkah kecil yang saling menguatkan tiap hari. Salam hangat dan doa terbaik."
      }
    ]
  };

  window.WEDDING_WISHES = rawData;
  window.WeddingWishesStore = {
    wishesData: Array.isArray(rawData.initial_wishes) ? rawData.initial_wishes : [],
    liveStreamQueue: Array.isArray(rawData.live_stream_wishes) ? rawData.live_stream_wishes : [],
    normalizeSequence: (list) => (Array.isArray(list) ? list : [])
  };
})();
