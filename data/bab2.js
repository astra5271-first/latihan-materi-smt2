/* Bank Soal Bab 2: Interaksi, Aliran Energi & Piramida Ekologi (50 Bank + 5 Mini HOTS) */
const BAB2_QUESTIONS = {
  mini: [
    {
      id: "m2-1",
      type: "pg",
      stem: "Sebuah ekosistem padang rumput memiliki produsen dengan total energi 40.000 kkal. Jika efisiensi perpindahan energi setiap naik tingkat trofik adalah 10%, energi yang tersedia pada tingkat konsumen sekunder adalah...",
      options: [
        "4.000 kkal karena baru melewati satu kali perpindahan trofik",
        "400 kkal karena melewati dua kali perpindahan tingkat trofik",
        "40 kkal karena sebagian besar terlepas sebagai uap air malam",
        "10.000 kkal karena energi hewan herbivora bernilai seperempat",
        "4 kkal karena produsen menyisakan sedikit energi di jaringan"
      ],
      answer: 1,
      explanation: "Produsen = 40.000 kkal -> Konsumen primer = 10% x 40.000 = 4.000 kkal -> Konsumen sekunder = 10% x 4.000 = 400 kkal."
    },
    {
      id: "m2-2",
      type: "pg",
      stem: "Di ekosistem danau jernih, peneliti menimbang massa kering fitoplankton hanya 12 g/m2 sementara massa kering zooplankton mencapai 42 g/m2 pada hari yang sama. Anomali ini paling tepat dijelaskan karena...",
      options: [
        "Piramida energi danau juga ikut berbentuk terbalik sepanjang tahun",
        "Zooplankton mampu berfotosintesis saat fitoplankton habis dimakan",
        "Laju reproduksi fitoplankton sangat cepat sehingga cepat tergantikan",
        "Air danau tidak mengandung cukup oksigen untuk mendukung produsen",
        "Bakteri pengurai menambahkan massa kering secara langsung ke zooplankton"
      ],
      answer: 2,
      explanation: "Piramida biomassa akuatik sering tampak terbalik pada satu titik pengukuran karena fitoplankton bereproduksi dan tumbuh kembali sangat cepat meski langsung dimakan zooplankton. Piramida energinya tetap tegak."
    },
    {
      id: "m2-3",
      type: "pg",
      stem: "Di sebuah lahan jagung tumbuh gulma rumput teki di antara barisan tanaman. Akar rumput teki melepaskan zat kimia yang menghambat pertumbuhan jagung, sementara rumput teki sendiri tidak terpengaruh oleh jagung. Interaksi tersebut adalah...",
      options: [
        "Simbiosis komensalisme karena salah satu tumbuhan memperoleh naungan",
        "Simbiosis parasitisme karena rumput teki menyerap langsung getah jagung",
        "Predasi langsung karena rumput teki memangsa akar tanaman budidaya",
        "Amensalisme melalui mekanisme alelopati zat penghambat pertumbuhan",
        "Simbiosis mutualisme karena akar keduanya saling mengikat unsur hara"
      ],
      answer: 3,
      explanation: "Amensalisme atau alelopati terjadi ketika satu spesies dirugikan (jagung terhambat) akibat zat beracun yang dihasilkan spesies lain (rumput teki) tanpa spesies penghasil memperoleh keuntungan maupun kerugian langsung."
    },
    {
      id: "m2-4",
      type: "pg",
      stem: "Seorang siswa berpendapat bahwa energi yang masuk ke padi dari matahari akan berputar kembali ke padi setelah elang mati dan diurai jamur. Pernyataan yang tepat untuk mengoreksi pandangan tersebut adalah...",
      options: [
        "Energi mengalir satu arah dan terbuang sebagai panas ke atmosfer",
        "Energi selalu bertambah dua kali lipat setiap kali organisme mati",
        "Dekomposer hanya melepaskan energi panas kembali langsung ke matahari",
        "Materi unsur hara menghilang selamanya setelah dipakai satu rantai",
        "Fotosintesis mengubah panas sisa elang menjadi glukosa baru di daun"
      ],
      answer: 0,
      explanation: "Aliran energi bersifat satu arah (linier) dan berakhir lepas sebagai panas radiasi. Hal yang kembali ke produsen melalui kerja dekomposer adalah materi atau unsur hara (daur materi bersifat siklis)."
    },
    {
      id: "m2-5",
      type: "pg",
      stem: "Perhatikan dua rantai berikut: (1) wortel -> kelinci -> ular -> elang, dan (2) kayu lapuk -> rayap -> kadal -> ular. Perbedaan mendasar kedua rantai makanan tersebut terletak pada...",
      options: [
        "Rantai pertama berakhir pada jamur, rantai kedua berakhir pada padi",
        "Rantai pertama diawali produsen hidup, rantai kedua diawali detritus",
        "Rantai pertama terjadi di laut, rantai kedua terjadi di padang pasir",
        "Rantai pertama menghemat energi seratus persen tanpa panas terbuang",
        "Rantai pertama tanpa konsumen puncak, rantai kedua memiliki tumbuhan"
      ],
      answer: 1,
      explanation: "Rantai makanan perumput (grazing) dimulai dari produsen hidup seperti wortel atau padi. Rantai makanan detritus dimulai dari bahan organik mati (detritus) seperti kayu lapuk."
    }
  ],
  bank: [
    {
      id: "b2-01",
      type: "pg",
      stem: "Dua ekor harimau jantan di satu wilayah berburu berkelahi memperebutkan seekor rusa yang sama. Jenis interaksi biotik yang ditunjukkan peristiwa tersebut adalah...",
      options: [
        "Kompetisi intraspesifik antar individu satu spesies",
        "Kompetisi interspesifik antar dua spesies berbeda",
        "Simbiosis komensalisme untuk berbagi sisa mangsa",
        "Simbiosis parasitisme antara harimau tua dan muda",
        "Amensalisme karena keduanya melepas zat penghambat"
      ],
      answer: 0,
      explanation: "Kompetisi antara individu dalam satu spesies yang sama (harimau dengan harimau) disebut kompetisi intraspesifik."
    },
    {
      id: "b2-02",
      type: "pg",
      stem: "Beberapa spesies burung pemakan serangga di satu hutan bersaing mendapatkan jenis serangga yang sama pada musim kemarau. Dampak ekologis langsung dari kompetisi interspesifik tersebut adalah...",
      options: [
        "Seluruh burung berubah menjadi hewan herbivora pemakan daun",
        "Sebagian burung bermigrasi atau mengalami penurunan populasi",
        "Populasi serangga justru melonjak tak terkendali sepanjang tahun",
        "Seluruh burung membentuk hubungan simbiosis mutualisme baru",
        "Kadar oksigen hutan berkurang akibat persaingan berburu mangsa"
      ],
      answer: 1,
      explanation: "Kompetisi interspesifik membuat sebagian organisme memperoleh sumber daya lebih sedikit sehingga dapat memicu perpindahan ke tempat lain (migrasi) atau kematian."
    },
    {
      id: "b2-03",
      type: "pg",
      stem: "Lebah mengisap nektar dari bunga mangga sekaligus menempelkan serbuk sari ke kepala putik bunga lain. Bentuk interaksi saling menguntungkan tersebut adalah...",
      options: [
        "Predasi karena lebah mengambil cairan manis dari bunga",
        "Komensalisme karena bunga tidak merasakan manfaat apapun",
        "Simbiosis mutualisme yang menguntungkan kedua spesies",
        "Parasitisme karena bunga kehilangan cadangan energi biji",
        "Amensalisme karena lebah membatasi pertumbuhan tunas bunga"
      ],
      answer: 2,
      explanation: "Pada mutualisme (+/+), lebah memperoleh makanan berupa nektar dan bunga terbantu proses penyerbukannya sehingga keduanya diuntungkan."
    },
    {
      id: "b2-04",
      type: "pg",
      stem: "Ikan remora sering berenang menempel di dekat ikan hiu untuk memakan serpihan sisa makanan hiu, sedangkan hiu tidak terganggu maupun diuntungkan. Jenis simbiosis tersebut adalah...",
      options: [
        "Simbiosis mutualisme karena hiu terlindung dari ikan kecil",
        "Simbiosis parasitisme karena remora memakan sisik tubuh hiu",
        "Kompetisi interspesifik untuk memperebutkan alga permukaan",
        "Simbiosis komensalisme karena satu pihak untung satu netral",
        "Predasi lambat karena remora menunggu ikan hiu kelelahan"
      ],
      answer: 3,
      explanation: "Komensalisme (+/0) ditandai satu spesies diuntungkan (ikan remora mendapat makanan) sementara spesies lain (ikan hiu) tidak untung dan tidak rugi."
    },
    {
      id: "b2-05",
      type: "pg",
      stem: "Benalu menempel di batang pohon mangga dan menyerap air serta zat hara dari jaringan pembuluh inang hingga pohon mangga melemah. Dilihat dari letaknya pada tubuh inang, benalu merupakan...",
      options: [
        "Endoparasit yang hidup tersembunyi di dalam sel akar tanaman",
        "Komensal netral yang menumpang tempat tanpa menyerap nutrisi",
        "Detritivor udara yang memakan serbuk sari kering di batang",
        "Mutualis sejati yang menyediakan nitrat tambahan bagi daun",
        "Ektoparasit yang hidup dan merugikan di permukaan tubuh inang"
      ],
      answer: 4,
      explanation: "Parasit yang hidup di permukaan tubuh inang disebut ektoparasit (seperti benalu pada batang mangga), sedangkan endoparasit hidup di dalam jaringan atau tubuh inang."
    },
    {
      id: "b2-06",
      type: "pg",
      stem: "Di sawah, seekor katak memangsa belalang yang sedang bertengger di batang padi. Dalam pola interaksi tersebut, istilah yang tepat untuk katak dan belalang secara berurutan adalah...",
      options: [
        "Predator dan mangsa dalam hubungan predasi makan-dimakan",
        "Inang dan parasit dalam hubungan simbiosis parasitisme",
        "Produsen dan konsumen primer dalam rantai detritus",
        "Dekomposer dan detritivor dalam penguraian daun padi",
        "Kompetitor intraspesifik karena berbagi batang padi sama"
      ],
      answer: 0,
      explanation: "Predasi adalah interaksi makan dan dimakan antar dua spesies berbeda: organisme pemakan (katak) disebut predator dan yang dimakan (belalang) disebut mangsa."
    },
    {
      id: "b2-07",
      type: "pg",
      stem: "Manakah alasan ilmiah utama mengapa jaring-jaring makanan membuat sebuah ekosistem jauh lebih stabil dibandingkan satu rantai makanan tunggal?",
      options: [
        "Organisme tidak memerlukan cahaya matahari untuk berfotosintesis",
        "Konsumen memiliki alternatif mangsa jika satu spesies berkurang",
        "Energi tidak pernah hilang sebagai panas di sepanjang perpindahan",
        "Jumlah predator puncak otomatis sama dengan jumlah produsen",
        "Penguraian bangkai tidak lagi membutuhkan bakteri maupun jamur"
      ],
      answer: 1,
      explanation: "Pada jaring-jaring makanan, satu organisme tidak hanya memakan satu jenis makanan. Apabila satu populasi mangsa turun drastis, predator masih dapat beralih ke mangsa alternatif."
    },
    {
      id: "b2-08",
      type: "pg",
      stem: "Perhatikan reaksi kimia dasar yang mengubah energi cahaya menjadi energi kimia di dalam produsen: 6H2O + 6CO2 -> C6H12O6 + 6O2. Senyawa yang menyimpan energi kimia utama hasil reaksi tersebut adalah...",
      options: [
        "Gas oksigen murni yang dilepas bebas lewat stomata daun",
        "Uap air sisa respirasi yang menguap pada siang hari",
        "Glukosa atau karbohidrat sebagai sumber energi jaring makanan",
        "Gas karbon dioksida yang terserap kembali ke dalam tanah",
        "Ion nitrat terlarut yang membantu pembelahan sel akar"
      ],
      answer: 2,
      explanation: "Energi cahaya matahari ditangkap klorofil untuk mengubah air dan CO2 menjadi glukosa (C6H12O6) yang menyimpan energi kimia bagi seluruh tingkat trofik."
    },
    {
      id: "b2-09",
      type: "pg",
      stem: "Menurut catatan penyebab berkurangnya energi di tiap tingkat trofik, hanya sekitar 10% energi tersimpan menjadi biomassa pertumbuhan. Kemana perginya sisa sebagian besar energi yang tercerna oleh seekor kelinci?",
      options: [
        "Dikembalikan utuh menuju cahaya matahari pada malam hari",
        "Disimpan seratus persen sebagai mineral besi di permukaan tanah",
        "Berubah seluruhnya menjadi cadangan air di dalam daun wortel",
        "Digunakan untuk aktivitas hidup dan dilepas sebagai panas",
        "Dialihkan langsung ke predator puncak tanpa melewati ular"
      ],
      answer: 3,
      explanation: "Tiga penyebab energi berkurang: tidak semua bagian makanan dimakan, sebagian tidak tercerna dan dibuang sebagai kotoran, serta sebagian besar makanan tercerna digunakan untuk respirasi/aktivitas hidup sehingga terlepas sebagai panas."
    },
    {
      id: "b2-10",
      type: "pg",
      stem: "Sebuah ekosistem memiliki rantai makanan: tumbuhan -> kelinci -> ular -> burung elang. Dari hasil penghitungan per meter persegi diperoleh 1.000.000 tumbuhan, 9 kelinci, 3 ular, dan 1 elang. Diagram tersebut menggambarkan...",
      options: [
        "Piramida biomassa berdasarkan berat kering seluruh jaringan",
        "Piramida energi berdasarkan laju panas keluar tiap tahun",
        "Siklus karbon global berdasarkan penyerapan gas atmosfer",
        "Diagram jaring detritus berdasarkan laju pelapukan batang",
        "Piramida jumlah berdasarkan hitungan individu tiap luas"
      ],
      answer: 4,
      explanation: "Diagram yang disusun dari jumlah individu tiap satuan luas (misalnya 1.000.000 tumbuhan, 9 kelinci, 3 ular, 1 elang) disebut piramida jumlah."
    },
    {
      id: "b2-11",
      type: "pg",
      stem: "Kelemahan utama piramida jumlah muncul ketika siswa membandingkan satu pohon beringin besar yang dihuni ratusan ulat dengan sejuta ganggang hijau di kolam. Hal ini karena...",
      options: [
        "Piramida jumlah mengabaikan perbedaan ukuran dan massa organisme",
        "Pohon beringin tidak mampu melakukan fotosintesis seperti ganggang",
        "Ulat daun selalu menghasilkan energi lebih besar daripada pohon",
        "Ganggang hijau tergolong kelompok hewan konsumen tingkat pertama",
        "Piramida jumlah hanya sah digunakan untuk ekosistem kutub bersalju"
      ],
      answer: 0,
      explanation: "Piramida jumlah kurang informatif jika menyamakan organisme berukuran sangat besar (satu pohon) dengan organisme mikroskopis (ganggang) karena hanya menghitung jumlah individu."
    },
    {
      id: "b2-12",
      type: "pg",
      stem: "Pengukuran piramida biomassa dilakukan dengan menghitung rata-rata massa kering organisme per m2. Alasan digunakan berat kering dan bukan berat basah segar adalah...",
      options: [
        "Berat kering selalu bernilai seratus kali lebih ringan dari air",
        "Kadar air bervariasi tajam sehingga mengaburkan massa bahan organik",
        "Organisme akuatik tidak memiliki kandungan air di dalam selnya",
        "Berat basah hanya dapat ditimbang pada kelompok hewan karnivora",
        "Kadar nitrogen tanah langsung berubah saat organisme ditimbang"
      ],
      answer: 1,
      explanation: "Kandungan air antar organisme sangat berbeda dan cepat berubah oleh cuaca. Berat kering (setelah air diuapkan) menggambarkan jumlah bahan organik murni secara lebih akurat."
    },
    {
      id: "b2-13",
      type: "pg",
      stem: "Data biomassa darat menunjukkan produsen 809 g/m2, herbivora 37 g/m2, karnivora kecil 11 g/m2, dan karnivora besar 1,5 g/m2. Berapa kira-kira rasio penurunan biomassa dari produsen menuju herbivora?",
      options: [
        "Berbanding tepat satu banding satu tanpa adanya penyusutan",
        "Tersisa sekitar lima puluh persen dari massa kering produsen",
        "Tersisa sekitar empat koma enam persen dari massa produsen",
        "Tersisa sekitar delapan puluh persen karena daun mudah dicerna",
        "Meningkat dua kali lipat karena tubuh hewan lebih padat serat"
      ],
      answer: 2,
      explanation: "(37 / 809) x 100% = 4,57% (sekitar 4,6%). Hal ini menunjukkan penyusutan tajam biomassa saat berpindah dari tingkat produsen ke herbivora."
    },
    {
      id: "b2-14",
      type: "pg",
      stem: "Di antara ketiga piramida ekologi, mengapa piramida energi disebut paling akurat dalam menggambarkan aliran energi jangka panjang pada ekosistem?",
      options: [
        "Energi mudah dihitung cukup dari panjang rata-rata kaki hewan",
        "Piramida energi dapat berubah terbalik saat musim kemarau tiba",
        "Seluruh hewan di puncak selalu memiliki kandungan energi terbesar",
        "Menghitung laju energi tiap waktu dan selalu berbentuk tegak",
        "Mengabaikan kehilangan panas respirasi di setiap tingkat trofik"
      ],
      answer: 3,
      explanation: "Piramida energi didasarkan pada observasi waktu lebih lama dan menilai kandungan energi sesungguhnya (bukan sekadar jumlah atau massa), sehingga selalu berbentuk tegak menyempit ke atas."
    },
    {
      id: "b2-15",
      type: "pg",
      stem: "Jika sebuah ekosistem hutan memiliki energi awal produsen 1.000 unit energi dan mengikuti pola catatan grafik penurunan 10% tiap tingkat trofik, maka energi pada tingkat konsumen primer dan sekunder adalah...",
      options: [
        "500 unit energi dan 250 unit energi secara berurutan",
        "900 unit energi dan 810 unit energi secara berurutan",
        "100 unit energi dan 50 unit energi secara berurutan",
        "1.000 unit energi dan 100 unit energi secara berurutan",
        "100 unit energi dan 10 unit energi secara berurutan"
      ],
      answer: 4,
      explanation: "Dengan efisiensi 10%: Produsen 1.000 -> Konsumen primer 100 -> Konsumen sekunder 10 -> Konsumen tersier 1 unit energi."
    },
    {
      id: "b2-16",
      type: "pg",
      stem: "Pada sebuah simulasi konservasi, masyarakat diminta memilih antara memanen tanaman pangan langsung atau membesarkan sapi dengan pakan dari lahan yang sama. Berdasarkan hukum 10%, pilihan mana yang memberi energi pangan manusia lebih besar?",
      options: [
        "Mengonsumsi hasil tanaman langsung karena hanya melewati satu transfer",
        "Mengonsumsi daging sapi karena tubuh sapi menambah energi matahari",
        "Mengonsumsi predator pemakan sapi karena berada di puncak piramida",
        "Keduanya menghasilkan jumlah kalori manusia yang persis sama besar",
        "Menghindari konsumsi tanaman karena glukosa daun sulit dicerna"
      ],
      answer: 0,
      explanation: "Berada satu tingkat lebih rendah (mengonsumsi produsen langsung) menghindari satu langkah kehilangan energi 90%, sehingga kalori yang diperoleh manusia kira-kira 10 kali lebih besar dari luas lahan sama."
    },
    {
      id: "b2-17",
      type: "pg",
      stem: "Seorang peneliti ingin mengukur biomassa hutan lindung tanpa merusak habitat secara masif. Metode ilmiah yang paling tepat sesuai catatan biologi adalah...",
      options: [
        "Menebang seluruh pohon di satu hektare lalu menimbang akarnya",
        "Mengambil sampel kecil terukur lalu memperkirakan total biomassa",
        "Mengukur suhu permukaan batang pohon dari jarak seratus meter",
        "Menghitung jumlah tetesan embun pagi di permukaan daun muda",
        "Menimbang berat batu sedimen yang berada di dasar sungai hutan"
      ],
      answer: 1,
      explanation: "Untuk menghindari kerusakan habitat akibat pengambilan sampel besar-besaran, cukup diambil sampel kecil yang representatif untuk menghitung rata-rata massa lalu dikalikan jumlah organisme."
    },
    {
      id: "b2-18",
      type: "pg",
      stem: "Dalam rantai makanan: fitoplankton -> zooplankton -> ikan kecil -> ikan besar -> elang laut. Jika populasi ikan kecil ditangkap berlebihan hingga turun drastis, perubahan awal yang paling mungkin terjadi adalah...",
      options: [
        "Populasi elang laut meningkat karena berkurangnya pesaing makan",
        "Populasi zooplankton menurun tajam karena tidak ada pemangsa",
        "Populasi zooplankton naik sementara populasi ikan besar menurun",
        "Populasi fitoplankton meningkat dua kali lipat tanpa hambatan",
        "Semua spesies laut langsung berubah menjadi organisme detritivor"
      ],
      answer: 2,
      explanation: "Berkurangnya ikan kecil mengurangi tekanan predasi pada zooplankton (populasi naik), sekaligus memutus pasokan makanan bagi ikan besar (populasi turun)."
    },
    {
      id: "b2-19",
      type: "pg",
      stem: "Perhatikan contoh aliran berikut: sisa daun gugur -> rayap -> kadal -> burung pemangsa. Alasan rantai tersebut disebut rantai detritus adalah...",
      options: [
        "Burung pemangsa memakan daun kering secara langsung setiap sore",
        "Tidak terdapat hewan karnivora sama sekali di sepanjang alur",
        "Seluruh organisme hanya aktif hidup di bawah permukaan laut dalam",
        "Sumber energi awalnya berasal dari serpihan organik mati",
        "Proses perpindahan energinya tidak melibatkan pelepasan panas"
      ],
      answer: 3,
      explanation: "Rantai makanan detritus dimulai dari detritus (serpihan bahan organik mati seperti daun gugur atau kayu lapuk), bukan langsung dari produsen hidup."
    },
    {
      id: "b2-20",
      type: "pg",
      stem: "Dari catatan aliran energi, peran proses dekomposisi dikatakan vital bagi ekosistem karena...",
      options: [
        "Menghasilkan cahaya matahari baru bagi daun yang ternaungi",
        "Mencegah terjadinya penguapan air tanah pada musim panas",
        "Menghilangkan seluruh gas oksigen di permukaan lantai hutan",
        "Mengubah energi panas radiasi kembali menjadi batang pohon",
        "Mengembalikan unsur hara anorganik agar siklus materi berlanjut"
      ],
      answer: 4,
      explanation: "Dekomposisi mengubah bahan organik mati menjadi zat anorganik yang siap diserap produsen, menjaga siklus unsur hara tetap berlangsung terus-menerus."
    },
    {
      id: "b2-21",
      type: "pg",
      stem: "Salah satu alasan populasi predator puncak seperti harimau dan elang di alam selalu sedikit bahkan ketika habitatnya masih utuh adalah...",
      options: [
        "Energi yang tersisa di tingkat trofik puncak sangat kecil jumlahnya",
        "Hewan predator tidak memiliki kemampuan bereproduksi di hutan",
        "Produsen hutan sengaja memproduksi racun untuk membunuh elang",
        "Konsumen primer memiliki masa hidup sepuluh kali lebih singkat",
        "Cahaya matahari tidak pernah menjangkau sarang burung pemangsa"
      ],
      answer: 0,
      explanation: "Akibat penyusutan energi sekitar 90% di setiap tingkat trofik, energi yang mencapai tingkat konsumen puncak sangat terbatas sehingga hanya mampu menopang populasi kecil."
    },
    {
      id: "b2-22",
      type: "pg",
      stem: "Apabila efisiensi transfer energi suatu ekosistem buatan meningkat dari 10% menjadi 20%, berapa energi yang diperoleh konsumen sekunder bila produsen menghasilkan 5.000 kkal?",
      options: [
        "50 kkal setelah mengalami dua kali penyusutan delapan puluh persen",
        "200 kkal setelah mengalami dua kali transfer dua puluh persen",
        "1.000 kkal setelah melewati satu kali tahap perpindahan trofik",
        "2.500 kkal karena separuh energi disimpan untuk reproduksi",
        "100 kkal karena transfer energi kedua selalu turun setengah"
      ],
      answer: 1,
      explanation: "Konsumen primer = 20% x 5.000 = 1.000 kkal. Konsumen sekunder = 20% x 1.000 = 200 kkal."
    },
    {
      id: "b2-23",
      type: "pg",
      stem: "Pernyataan mana yang membedakan dengan tepat antara hewan karnivora dan herbivora berdasarkan posisi dalam piramida ekologi?",
      options: [
        "Herbivora selalu menempati dasar piramida sebagai produsen hijau",
        "Karnivora berada pada tingkat trofik kedua tepat di atas produsen",
        "Herbivora menempati trofik kedua, sedangkan karnivora di trofik lebih atas",
        "Keduanya selalu memiliki massa biomassa yang persis sama besar",
        "Karnivora tidak melepaskan energi panas ketika bergerak aktif"
      ],
      answer: 2,
      explanation: "Produsen menempati trofik I. Herbivora (konsumen primer) berada di trofik II, sedangkan karnivora menempati trofik III ke atas."
    },
    {
      id: "b2-24",
      type: "pg",
      stem: "Cacing pita yang hidup di dalam usus hewan ternak dan menyerap sari makanan dari tubuh inangnya tergolong dalam kelompok...",
      options: [
        "Ektoparasit karena menempel di permukaan kulit bagian luar",
        "Simbiosis komensalisme karena tidak merugikan pencernaan ternak",
        "Predator alami karena langsung mematikan inangnya dalam sehari",
        "Endoparasit karena hidup dan merugikan di dalam tubuh inang",
        "Dekomposer internal karena mengurai bangkai ternak hidup-hidup"
      ],
      answer: 3,
      explanation: "Organisme parasit yang hidup di dalam jaringan atau rongga tubuh inangnya (seperti cacing pita di usus) disebut endoparasit."
    },
    {
      id: "b2-25",
      type: "pg",
      stem: "Dalam satu rantai makanan, bagian energi dari mangsa yang terbuang menjadi kotoran (feses) tidak berpindah ke tubuh predator. Dalam hukum energi trofik, hal tersebut menunjukkan...",
      options: [
        "Seluruh makanan selalu tercerna sempurna oleh usus pemangsa",
        "Dekomposer menghambat aliran darah di dalam tubuh herbivora",
        "Cahaya matahari gagal menembus lapisan kulit tubuh mangsa",
        "Energi hilang hanya terjadi ketika predator tidur malam hari",
        "Sebagian makanan tidak dapat dicerna sehingga terbuang sebagai sisa"
      ],
      answer: 4,
      explanation: "Salah satu dari tiga penyebab utama penyusutan energi antar tingkat trofik adalah sebagian makanan yang dimakan tidak dapat dicerna lalu dikeluarkan sebagai limbah/feses."
    },
    {
      id: "b2-26",
      type: "pg",
      stem: "Tanaman jagung yang disiangi dari rumput liar menghasilkan tongkol jauh lebih besar dibanding yang dibiarkan berdesakan. Manfaat ekologis penyiangan tersebut adalah...",
      options: [
        "Mengurangi kompetisi interspesifik atas air, hara, dan cahaya",
        "Meningkatkan parasitisme jamur akar di permukaan lahan tanam",
        "Mendorong alelopati antar batang jagung satu sama lain",
        "Mengubah tanaman jagung menjadi organisme heterotrof baru",
        "Menghapus kebutuhan tanaman jagung terhadap karbon dioksida"
      ],
      answer: 0,
      explanation: "Gulma dan jagung berbeda spesies sehingga bersaing (kompetisi interspesifik) memperebutkan air, mineral tanah, dan cahaya matahari. Penyiangan mengurangi persaingan tersebut."
    },
    {
      id: "b2-27",
      type: "pg",
      stem: "Dalam satu diagram piramida ekologi, tingkat trofik pertama adalah produsen, kedua herbivora, ketiga karnivora I, dan keempat karnivora II. Jika ada elang yang memakan ular (karnivora I), maka elang menempati tingkat trofik...",
      options: [
        "Trofik kedua sejajar dengan kelompok belalang dan kelinci",
        "Trofik keempat sebagai konsumen tersier atau karnivora II",
        "Trofik pertama bersama tumbuhan hijau berklorofil tinggi",
        "Trofik ketiga tepat di bawah kelompok ular pemakan katak",
        "Trofik nol karena berperan sebagai pengurai sisa tulang"
      ],
      answer: 1,
      explanation: "Trofik I = Produsen, Trofik II = Herbivora, Trofik III = Karnivora I (ular), Trofik IV = Karnivora II / Konsumen tersier (elang)."
    },
    {
      id: "b2-28",
      type: "pg",
      stem: "Perhatikan pernyataan mengenai jumlah individu di satu pohon mangga tua: 1 pohon mangga -> 150 ulat -> 12 burung kecil -> 2 burung elang. Bentuk piramida jumlah dari data tersebut adalah...",
      options: [
        "Berbentuk tegak sempurna dari dasar paling lebar ke puncak",
        "Berbentuk lurus vertikal karena jumlah organisme seimbang",
        "Dasar sangat sempit lalu melebar di tengah dan meruncing lagi",
        "Terbalik penuh dengan bagian puncak jauh lebih lebar daripada tengah",
        "Tidak dapat digambarkan karena tidak menyertakan bakteri tanah"
      ],
      answer: 2,
      explanation: "Karena produsennya hanya 1 pohon besar (1), sedangkan konsumen I berjumlah banyak (150 ulat), lalu menyusut ke 12 burung dan 2 elang, piramida jumlah tampak sempit di dasar dan melebar di lapisan kedua."
    },
    {
      id: "b2-29",
      type: "pg",
      stem: "Seekor burung jalak hinggap di punggung kerbau untuk memakan kutu. Kerbau merasa nyaman karena bebas kutu, sedangkan jalak kenyang. Jika kerbau punah dari wilayah tersebut, hubungan ini termasuk...",
      options: [
        "Parasitisme karena burung jalak melukai kulit punggung kerbau",
        "Amensalisme karena kutu melepaskan zat racun ke udara bebas",
        "Komensalisme karena kerbau tidak pernah mendapat manfaat",
        "Simbiosis mutualisme karena kedua pihak saling diuntungkan",
        "Predasi langsung antara kerbau dan burung pemakan serangga"
      ],
      answer: 3,
      explanation: "Jalak mendapat makanan (kutu) dan kerbau dibersihkan dari parasit kulit, sehingga keduanya diuntungkan (mutualisme)."
    },
    {
      id: "b2-30",
      type: "pg",
      stem: "Dalam satu ekosistem hutan terdapat 12 kg berat kering belalang dan 12 kg berat kering tumbuhan semak di suatu titik pengamatan. Meski biomassanya sama, keduanya belum tentu memiliki energi sama karena...",
      options: [
        "Air hujan menambahkan kalori tambahan ke dalam tubuh serangga",
        "Semak hijau selalu bernilai nol kalori dibanding hewan darat",
        "Kandungan garam di dalam daun selalu menghapus energi glukosa",
        "Berat kering tumbuhan hanya terdiri atas oksigen beku murni",
        "Jaringan berbeda memiliki kandungan energi kimia yang tidak sama"
      ],
      answer: 4,
      explanation: "Seperti tertulis pada catatan piramida energi, biomassa yang sama dari organisme berbeda belum tentu memiliki kandungan energi yang sama (lemak, protein, dan selulosa memiliki nilai kalori berbeda)."
    },
    {
      id: "b2-31",
      type: "pg",
      stem: "Mengapa tidak semua bagian makanan dari seekor rusa dapat dimanfaatkan sebagai sumber energi oleh singa pemangsanya?",
      options: [
        "Bagian tertentu seperti tulang keras dan tanduk tidak termakan",
        "Singa hanya memakan tumbuhan ketika musim kemarau datang",
        "Rusa secara otomatis mengubah seluruh energinya menjadi batu",
        "Taring singa melepaskan oksigen yang merusak protein daging",
        "Sistem pencernaan singa mengubah lemak menjadi sinar matahari"
      ],
      answer: 0,
      explanation: "Salah satu penyebab energi berkurang antar trofik adalah hanya sebagian tubuh mangsa yang ditangkap, dimakan, dan dicerna; bagian keras seperti tulang atau rambut tidak dikonsumsi."
    },
    {
      id: "b2-32",
      type: "pg",
      stem: "Apabila seluruh ular dalam rantai padi -> tikus -> ular -> elang habis diburu petani, akibat jangka pendek yang paling logis bagi hasil panen padi adalah...",
      options: [
        "Hasil panen naik drastis karena tikus kehilangan tempat bersarang",
        "Hasil panen turun tajam karena populasi tikus meningkat pesat",
        "Hasil panen stabil karena elang memakan seluruh tanaman padi",
        "Populasi belalang punah total akibat hilangnya persaingan ular",
        "Energi matahari berhenti mencapai permukaan sawah pada siang hari"
      ],
      answer: 1,
      explanation: "Hilangnya predator ular membuat populasi tikus (konsumen primer pemakan padi) meledak, sehingga hasil panen padi menurun tajam."
    },
    {
      id: "b2-33",
      type: "pgk",
      stem: "Manakah pernyataan yang BENAR mengenai perbedaan aliran energi dan daur materi dalam ekosistem?",
      options: [
        "Aliran energi berlangsung satu arah dari matahari menuju panas lepas",
        "Daur materi bersifat siklis karena unsur hara kembali ke produsen",
        "Energi yang lepas sebagai panas dapat diserap kembali oleh akar padi",
        "Dekomposer memegang peran kunci mengembalikan materi anorganik"
      ],
      answers: [0, 1, 3],
      explanation: "Energi mengalir searah dan hilang sebagai panas radiasi; materi berputar siklis melalui peran dekomposer."
    },
    {
      id: "b2-34",
      type: "pgk",
      stem: "Tiga penyebab utama berkurangnya energi yang tersedia di setiap kenaikan tingkat trofik menurut catatan ekologi adalah...",
      options: [
        "Hanya sebagian makanan yang berhasil ditangkap dan dimakan",
        "Sebagian makanan tidak dapat dicerna lalu dikeluarkan sebagai limbah",
        "Sebagian makanan tercerna dibakar untuk aktivitas sehingga lepas sebagai panas",
        "Cahaya matahari sengaja memantulkan energi dari tubuh karnivora"
      ],
      answers: [0, 1, 2],
      explanation: "Ketiga penyebab penurunan energi adalah: tidak semua dimakan, tidak semua tercerna, dan sisanya digunakan untuk respirasi/aktivitas hidup sehingga terlepas sebagai panas."
    },
    {
      id: "b2-35",
      type: "pgk",
      stem: "Pilih pasangan interaksi biotik dan contohnya yang sesuai konsep ekologi:",
      options: [
        "Mutualisme: lebah menghisap nektar sekaligus menyerbuki bunga",
        "Komensalisme: ikan remora memakan sisa makanan di sekitar hiu",
        "Parasitisme: benalu menyerap air dan hara dari batang pohon mangga",
        "Amensalisme: singa memangsa zebra di padang savana terbuka"
      ],
      answers: [0, 1, 2],
      explanation: "Lebah-bunga (mutualisme), remora-hiu (komensalisme), dan benalu-mangga (parasitisme) tepat. Singa memangsa zebra adalah predasi, bukan amensalisme."
    },
    {
      id: "b2-36",
      type: "pgk",
      stem: "Pernyataan mana sajakah yang benar tentang piramida biomassa?",
      options: [
        "Mengukur massa kering organisme hidup per satuan luas (g/m2)",
        "Berbentuk menyempit dari dasar ke puncak pada ekosistem darat stabil",
        "Dapat berbentuk terbalik pada ekosistem perairan akibat reproduksi cepat fitoplankton",
        "Selalu memberikan gambaran aliran energi lebih akurat daripada piramida energi"
      ],
      answers: [0, 1, 2],
      explanation: "Piramida biomassa mengukur berat kering/m2, umumnya tegak di darat namun bisa terbalik di perairan. Yang paling akurat menilai aliran energi tetap piramida energi."
    },
    {
      id: "b2-37",
      type: "pgk",
      stem: "Ciri-ciri berikut yang membedakan JARING-JARING makanan dari RANTAI makanan tunggal adalah...",
      options: [
        "Tersusun dari sekumpulan rantai makanan yang saling terhubung",
        "Organisme di dalamnya dapat memakan lebih dari satu jenis mangsa",
        "Hanya terdiri atas satu arah lurus tanpa adanya percabangan",
        "Meningkatkan ketahanan ekosistem terhadap penurunan satu populasi"
      ],
      answers: [0, 1, 3],
      explanation: "Jaring-jaring makanan adalah gabungan banyak rantai yang saling terhubung, memberi pilihan mangsa lebih luas, dan menjaga stabilitas ekosistem."
    },
    {
      id: "b2-38",
      type: "pgk",
      stem: "Manakah contoh interaksi yang termasuk ke dalam KOMPETISI (baik intraspesifik maupun interspesifik)?",
      options: [
        "Dua harimau berebut satu mangsa rusa yang sama di hutan",
        "Beberapa spesies burung berebut serangga di kawasan tajuk sama",
        "Tanaman padi dan gulma berebut unsur hara nitrogen dalam tanah",
        "Bakteri pengurai merombak daun pisang kering menjadi humus"
      ],
      answers: [0, 1, 2],
      explanation: "Harimau-harimau (intraspesifik), burung-burung (interspesifik), dan padi-gulma (interspesifik) semuanya kompetisi. Penguraian daun adalah dekomposisi."
    },
    {
      id: "b2-39",
      type: "pgk",
      stem: "Hitung energi pada tingkat trofik berikutnya bila produsen memiliki 20.000 kkal dengan efisiensi 10%. Manakah pasangan angka yang BENAR?",
      options: [
        "Konsumen primer memperoleh 2.000 kkal",
        "Konsumen sekunder memperoleh 200 kkal",
        "Konsumen tersier memperoleh 20 kkal",
        "Konsumen kuartener memperoleh 200 kkal"
      ],
      answers: [0, 1, 2],
      explanation: "20.000 -> 2.000 (primer) -> 200 (sekunder) -> 20 (tersier) -> 2 (kuartener)."
    },
    {
      id: "b2-40",
      type: "pgk",
      stem: "Kondisi manakah yang membuat piramida jumlah KURANG informatif dibandingkan piramida energi?",
      options: [
        "Menyamakan satu pohon besar dengan satu sel ganggang mikroskopis",
        "Sulit dipakai membandingkan dua ekosistem berbeda ukuran produsen",
        "Tidak memperlihatkan besarnya aliran energi antar tingkat trofik",
        "Mewajibkan penggunaan satuan kkal per meter persegi per tahun"
      ],
      answers: [0, 1, 2],
      explanation: "Satuan kkal/m2/tahun adalah milik piramida energi, bukan piramida jumlah."
    },
    {
      id: "b2-41",
      type: "pgk",
      stem: "Manakah yang termasuk karakteristik RANTAI MAKANAN DETRITUS?",
      options: [
        "Dimulai dari bahan organik mati seperti kayu lapuk atau daun gugur",
        "Melibatkan organisme pemakan detritus seperti rayap atau cacing",
        "Selalu dimulai langsung dari proses fotosintesis oleh pohon besar",
        "Berperan penting dalam daur ulang energi sisa di lantai hutan"
      ],
      answers: [0, 1, 3],
      explanation: "Rantai detritus dimulai dari bahan organik mati (detritus), bukan fotosintesis produsen hidup."
    },
    {
      id: "b2-42",
      type: "pgk",
      stem: "Pernyataan berikut yang benar mengenai reaksi fotosintesis dan transfer energi adalah...",
      options: [
        "Bahan baku fotosintesis berupa air dan karbon dioksida",
        "Produk utama fotosintesis berupa glukosa dan gas oksigen",
        "Energi cahaya diubah menjadi energi kimia di dalam produsen",
        "Hewan karnivora melakukan fotosintesis untuk melengkapi kalorinya"
      ],
      answers: [0, 1, 2],
      explanation: "6H2O + 6CO2 -> C6H12O6 + 6O2 dilakukan oleh produsen autotrof, bukan hewan karnivora."
    },
    {
      id: "b2-43",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah untuk pernyataan mengenai simbiosis dan alelopati berikut:",
      statements: [
        { text: "Rumput teki yang mengeluarkan zat penghambat bagi tanaman budidaya adalah contoh amensalisme atau alelopati.", answer: true },
        { text: "Pada simbiosis parasitisme, kedua organisme yang hidup bersama selalu sama-sama diuntungkan.", answer: false },
        { text: "Ektoparasit hidup di permukaan tubuh inangnya, contohnya benalu pada batang mangga.", answer: true }
      ],
      explanation: "Parasitisme menguntungkan parasit dan merugikan inang (+/&minus;). Pernyataan amensalisme dan ektoparasit benar."
    },
    {
      id: "b2-44",
      type: "pgkbs",
      stem: "Evaluasi setiap pernyataan mengenai ketiga piramida ekologi berikut:",
      statements: [
        { text: "Piramida energi dapat berbentuk terbalik pada ekosistem danau dalam jangka panjang.", answer: false },
        { text: "Piramida biomassa disusun berdasarkan massa kering organisme hidup per meter persegi.", answer: true },
        { text: "Piramida jumlah dihitung dari banyaknya individu pada setiap tingkat trofik per satuan luas.", answer: true }
      ],
      explanation: "Hanya piramida biomassa dan jumlah yang bisa tampak terbalik. Piramida energi selalu berbentuk tegak."
    },
    {
      id: "b2-45",
      type: "pgkbs",
      stem: "Periksa pernyataan aliran energi dan rantai makanan berikut:",
      statements: [
        { text: "Energi dari matahari yang dipakai organisme akan kembali lagi utuh ke matahari.", answer: false },
        { text: "Dalam hukum 10%, jika produsen memiliki 10.000 kkal maka konsumen primer menerima sekitar 1.000 kkal.", answer: true },
        { text: "Panas tubuh yang terbuang akibat respirasi tidak dapat dipakai lagi untuk fotosintesis daun.", answer: true }
      ],
      explanation: "Energi mengalir satu arah dan lepas sebagai panas radiasi, tidak kembali ke matahari."
    },
    {
      id: "b2-46",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah untuk perbandingan jenis kompetisi berikut:",
      statements: [
        { text: "Dua singa jantan berebut wilayah berburu adalah kompetisi interspesifik.", answer: false },
        { text: "Beberapa spesies burung memakan jenis serangga sama di hutan adalah kompetisi interspesifik.", answer: true },
        { text: "Kompetisi yang berlangsung ketat dapat memicu migrasi atau penurunan populasi pihak yang kalah.", answer: true }
      ],
      explanation: "Persaingan sesama singa (satu spesies) adalah kompetisi intraspesifik, bukan interspesifik."
    },
    {
      id: "b2-47",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah mengenai urutan rantai makanan perumput:",
      statements: [
        { text: "Rantai makanan perumput selalu dimulai dari konsumen puncak.", answer: false },
        { text: "Urutan padi, belalang, katak, ular, dan elang merupakan contoh rantai makanan perumput.", answer: true },
        { text: "Dalam urutan tersebut, katak berperan sebagai konsumen sekunder atau tingkat II.", answer: true }
      ],
      explanation: "Rantai perumput dimulai dari produsen (padi). Belalang adalah konsumen I, katak konsumen II (sekunder)."
    },
    {
      id: "b2-48",
      type: "pgkbs",
      stem: "Evaluasi kebenaran pernyataan terkait biomassa akuatik:",
      statements: [
        { text: "Di laut terbuka, biomassa fitoplankton pada satu waktu dapat tampak lebih kecil dari zooplankton.", answer: true },
        { text: "Hal tersebut terjadi karena zooplankton mampu hidup tanpa memakan produsen.", answer: false },
        { text: "Kecepatan reproduksi fitoplankton yang sangat tinggi menopang biomassa zooplankton di atasnya.", answer: true }
      ],
      explanation: "Zooplankton tetap bergantung penuh pada fitoplankton; piramida terbalik muncul akibat pergantian generasi fitoplankton yang sangat cepat."
    },
    {
      id: "b2-49",
      type: "pgkbs",
      stem: "Periksa pernyataan mengenai efisiensi transfer energi pangan manusia berikut:",
      statements: [
        { text: "Dari luas lahan yang sama, mengonsumsi hasil tanaman langsung lebih hemat energi dibanding mengonsumsi daging predator.", answer: true },
        { text: "Semakin panjang rantai makanan, semakin besar persentase energi awal produsen yang tersisa di konsumen akhir.", answer: false },
        { text: "Sekitar 90% energi hilang di setiap kenaikan tingkat trofik.", answer: true }
      ],
      explanation: "Semakin panjang rantai makanan, energi yang tersisa justru semakin kecil akibat kehilangan 90% di setiap tahap."
    },
    {
      id: "b2-50",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah mengenai hubungan dekomposer dan energi:",
      statements: [
        { text: "Proses dekomposisi penting untuk mengembalikan unsur hara dari organisme mati ke tanah.", answer: true },
        { text: "Semakin banyak jalur alternatif pada jaring makanan, semakin rentan ekosistem terhadap kepunahan satu mangsa.", answer: false },
        { text: "Daur materi dalam ekosistem berjalan secara siklis atau berputar.", answer: true }
      ],
      explanation: "Banyaknya jalur alternatif pada jaring makanan justru meningkatkan stabilitas ekosistem, bukan membuatnya lebih rentan."
    }
  ]
};

if (typeof module !== "undefined") module.exports = BAB2_QUESTIONS;
