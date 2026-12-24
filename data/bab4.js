/* Bank Soal Bab 4: Tipe Ekosistem, Bioma & Keseimbangan Lingkungan (50 Bank + 5 Mini HOTS) */
const BAB4_QUESTIONS = {
  mini: [
    {
      id: "m4-1",
      type: "pg",
      stem: "Data iklim wilayah X menunjukkan curah hujan sangat rendah, suhu ekstrem antara siang dan malam, tumbuhan khas berupa kaktus, serta banyak hewan aktif di malam hari. Bioma wilayah X adalah...",
      options: [
        "Taiga karena suhu malam dingin mendukung pertumbuhan pinus",
        "Gurun karena tumbuhan menyimpan air dan fauna bersifat nokturnal",
        "Tundra karena ketiadaan pohon besar hanya menyisakan lumut",
        "Hutan gugur karena daun lebar rontok pada musim kemarau panjang",
        "Padang rumput karena curah hujan rendah menghambat pohon tinggi"
      ],
      answer: 1,
      explanation: "Curah hujan sangat rendah, suhu ekstrem, kaktus, dan hewan nokturnal adalah ciri khas bioma gurun (contoh lokasi: Sahara)."
    },
    {
      id: "m4-2",
      type: "pg",
      stem: "Mengapa kawasan hutan hujan tropis di Indonesia jauh lebih cepat pulih dari serangan satu jenis hama ulat dibandingkan perkebunan kelapa sawit monokultur?",
      options: [
        "Hutan hujan tidak memiliki serangga herbivora sama sekali di kanopi",
        "Kebun sawit menerima curah hujan terlalu sedikit untuk daun hijau",
        "Keanekaragaman tinggi dan jaring makanan kompleks menahan ledakan hama",
        "Pohon sawit selalu mampu melakukan hibernasi saat ulat menyerang",
        "Tanah di hutan hujan seluruhnya tersusun dari batu kapur kedap air"
      ],
      answer: 2,
      explanation: "Hutan hujan tropis memiliki keanekaragaman spesies tinggi dan predator alami beragam sehingga homeostasisnya kuat. Monokultur menyediakan satu jenis pakan melimpah tanpa penghalang."
    },
    {
      id: "m4-3",
      type: "pg",
      stem: "Seorang peneliti mengambil sampel air di muara sungai tempat pertemuan air tawar dan laut. Hasil uji menunjukkan salinitas sedang, air kaya sedimen nutrisi, ditumbuhi mangrove, serta dihuni kerang dan udang. Tipe ekosistem ini adalah...",
      options: [
        "Ekosistem air tawar dangkal seperti danau pegunungan sejuk",
        "Ekosistem air laut dalam dengan penetrasi cahaya sangat minim",
        "Ekosistem buatan untuk budidaya ikan air tawar rumah tangga",
        "Ekosistem estuari yang mempertemukan air sungai dengan air laut",
        "Ekosistem tundra pesisir yang tertutup lapisan es sepanjang tahun"
      ],
      answer: 3,
      explanation: "Estuari (muara sungai) bercirikan salinitas sedang/payau, kaya sedimen dan nutrisi, vegetasi mangrove, serta fauna seperti kerang dan udang."
    },
    {
      id: "m4-4",
      type: "pg",
      stem: "Kemampuan suatu ekosistem untuk menahan berbagai perubahan dari luar dan menjaga keselarasan komponen biotik serta abiotiknya secara menyeluruh disebut...",
      options: [
        "Homeostasis yang mempertahankan keseimbangan porsi komponen",
        "Amonifikasi yang menguraikan protein bangkai menjadi amonia",
        "Biomagnifikasi yang meningkatkan kadar racun di puncak rantai",
        "Monokultur yang menyeragamkan satu komoditas tanaman pangan",
        "Eutrofikasi yang memicu ledakan ganggang hijau di permukaan"
      ],
      answer: 0,
      explanation: "Homeostasis adalah kemampuan ekosistem mempertahankan stabilitas dan keselarasan hubungan biotik-abiotik meskipun mengalami gangguan."
    },
    {
      id: "m4-5",
      type: "pg",
      stem: "Dua bioma berikut sama-sama berada di wilayah bersuhu dingin, tetapi Bioma A masih ditumbuhi hutan daun jarum konifer dan hewan berbulu tebal di Kanada, sedangkan Bioma B hanya berlumut di wilayah kutub. Pasangan Bioma A dan B adalah...",
      options: [
        "Hutan gugur dan hutan hujan tropis secara berurutan",
        "Taiga dan tundra dengan perbedaan dominasi vegetasi",
        "Padang rumput dan gurun di belahan bumi utara",
        "Tundra dan taiga yang sama-sama memiliki empat musim",
        "Estuari dan pantai berbakau di sekitar lintang rendah"
      ],
      answer: 1,
      explanation: "Taiga (contoh: Kanada) dicirikan panas singkat, vegetasi daun jarum konifer, dan hewan berbulu tebal. Tundra (kutub) bersuhu dingin ekstrem dengan vegetasi lumut dan fauna berlemak tebal."
    }
  ],
  bank: [
    {
      id: "b4-01",
      type: "pg",
      stem: "Ciri utama adaptasi hewan yang hidup di bioma gurun seperti Gurun Sahara untuk menghindari panas ekstrem siang hari adalah...",
      options: [
        "Aktif mencari makan pada malam hari atau bersifat nokturnal",
        "Melakukan hibernasi penuh selama enam bulan musim panas",
        "Menyimpan lapisan lemak bawah kulit sangat tebal di seluruh tubuh",
        "Menggugurkan bulu luar setiap dua kali dalam satu tahun",
        "Menyerap garam laut melalui insang khusus di rongga dada"
      ],
      answer: 0,
      explanation: "Sesuai tabel bioma Bio.pdf, adaptasi khas hewan di gurun adalah sifat nokturnal (aktif malam hari) untuk mengurangi kehilangan air akibat suhu siang ekstrem."
    },
    {
      id: "b4-02",
      type: "pg",
      stem: "Tumbuhan khas di padang rumput Afrika terdiri atas hamparan rumput dan pohon akasia, sementara kelompok fauna adaptifnya banyak berupa...",
      options: [
        "Beruang kutub dan anjing laut berlapis lemak sangat tebal",
        "Hewan pengerat serta herbivora pengembara di lahan terbuka",
        "Kura-kura laut dan penyu hijau penghuni zona pasang surut",
        "Ikan lele dan ikan nila penghuni kolam air tawar tenang",
        "Penguin dan lumut kerak tahan angin dingin kutub selatan"
      ],
      answer: 1,
      explanation: "Padang rumput (stepa/savana) memiliki curah hujan sedang, suhu sedang, vegetasi rumput/akasia, serta adaptasi fauna seperti hewan pengerat dan penggembala."
    },
    {
      id: "b4-03",
      type: "pg",
      stem: "Manakah wilayah yang menjadi contoh lokasi khas bioma hutan hujan tropis dengan curah hujan sangat tinggi dan pepohonan berkanopi rapat?",
      options: [
        "Gurun pasir luas di belahan utara Benua Afrika",
        "Wilayah kutub utara dengan lapisan salju permanen",
        "Kepulauan Indonesia di sekitar garis khatulistiwa",
        "Kawasan Eropa Barat yang mengalami empat musim tegas",
        "Wilayah utara Kanada yang didominasi hutan konifer"
      ],
      answer: 2,
      explanation: "Indonesia beriklim panas lembap bercurah hujan sangat tinggi sehingga memiliki bioma hutan hujan tropis dengan keanekaragaman hayati sangat tinggi."
    },
    {
      id: "b4-04",
      type: "pg",
      stem: "Sebuah hutan di Eropa tampak hijau berdaun lebar saat musim panas, berubah kemerahan di musim gugur, lalu meranggas saat musim dingin sementara beberapa hewannya berhibernasi. Bioma tersebut adalah...",
      options: [
        "Hutan hujan tropis yang selalu basah sepanjang tahun",
        "Padang rumput savana yang minim pepohonan rindang",
        "Bioma taiga yang hanya ditumbuhi cemara berdaun jarum",
        "Hutan gugur yang mengalami pergantian empat musim",
        "Bioma tundra yang hanya ditumbuhi hamparan lumut pendek"
      ],
      answer: 3,
      explanation: "Hutan gugur dicirikan curah hujan sedang, empat musim, vegetasi berdaun lebar yang gugur saat dingin, serta adaptasi hibernasi hewan."
    },
    {
      id: "b4-05",
      type: "pg",
      stem: "Alasan utama pohon-pohon di bioma taiga seperti pinus dan cemara memiliki daun berbentuk jarum berlapis lilin tebal adalah...",
      options: [
        "Mempercepat penguapan air tanah selama musim kemarau terik",
        "Menarik lebih banyak lebah madu tropis pada malam hari",
        "Menggantikan peran akar untuk menyerap garam dari laut",
        "Menghasilkan buah tropis besar sepanjang empat musim penuh",
        "Menahan penguapan serta tahan beku saat musim dingin panjang"
      ],
      answer: 4,
      explanation: "Taiga memiliki musim panas singkat dan dingin panjang; daun jarum berlilin mengurangi kehilangan air serta mencegah kerusakan oleh salju dan es."
    },
    {
      id: "b4-06",
      type: "pg",
      stem: "Pada bioma tundra di wilayah kutub, adaptasi fisik utama hewan agar mampu mempertahankan suhu tubuh di tengah dingin ekstrem adalah...",
      options: [
        "Memiliki lapisan lemak tebal di bawah kulit sebagai isolator",
        "Memiliki kulit tipis tanpa bulu untuk melepas panas cepat",
        "Hanya aktif berburu di siang hari yang sangat terik",
        "Memiliki duri tajam di permukaan kulit seperti kaktus",
        "Mampu memakan akar pohon bakau di sepanjang garis pantai"
      ],
      answer: 0,
      explanation: "Sesuai tabel bioma Bio.pdf, adaptasi khas hewan tundra adalah lapisan lemak tebal untuk menjaga panas tubuh pada iklim dingin ekstrem."
    },
    {
      id: "b4-07",
      type: "pg",
      stem: "Dari keenam bioma daratan, pasangan dua bioma yang sama-sama memiliki curah hujan sangat rendah meskipun suhu rata-ratanya jauh berbeda adalah...",
      options: [
        "Hutan hujan tropis dan taiga di wilayah utara",
        "Gurun yang ekstrem panas dan tundra yang ekstrem dingin",
        "Hutan gugur empat musim dan hutan hujan khatulistiwa",
        "Padang rumput Afrika dan hutan hujan Indonesia",
        "Taiga Kanada dan hutan gugur Eropa Barat"
      ],
      answer: 1,
      explanation: "Gurun memiliki curah hujan sangat rendah (kering panas/ekstrem) dan tundra juga bercurah hujan sangat rendah (kering dingin)."
    },
    {
      id: "b4-08",
      type: "pg",
      stem: "Tabel ekosistem perairan mencatat salinitas sangat rendah, penetrasi cahaya terbatas pada bagian dalam, flora teratai, serta fauna ikan nila dan lele. Ekosistem ini adalah...",
      options: [
        "Ekosistem air laut terbuka yang sangat luas dan dalam",
        "Ekosistem pantai yang dipengaruhi pasang surut ombak",
        "Ekosistem air tawar seperti danau, sungai, dan kolam",
        "Ekosistem estuari yang mempertemukan sungai dan lautan",
        "Ekosistem terumbu karang di perairan laut tropis jernih"
      ],
      answer: 2,
      explanation: "Air tawar memiliki salinitas sangat rendah, penetrasi cahaya terbatas di lapisan dalam, flora seperti teratai, serta fauna nila dan lele."
    },
    {
      id: "b4-09",
      type: "pg",
      stem: "Ekosistem perairan dengan salinitas sangat tinggi, wilayah sangat luas dan dalam, flora utama fitoplankton, serta dihuni ikan hiu dan paus termasuk ekosistem...",
      options: [
        "Ekosistem estuari di muara sungai berair payau",
        "Ekosistem air tawar di daerah hulu pegunungan tinggi",
        "Ekosistem buatan seperti kolam budidaya ikan lele",
        "Ekosistem air laut yang mendominasi permukaan bumi",
        "Ekosistem lahan gambut asam di pedalaman Kalimantan"
      ],
      answer: 3,
      explanation: "Ciri salinitas sangat tinggi, luas dan dalam, fitoplankton, hiu, serta paus secara tepat menggambarkan ekosistem air laut."
    },
    {
      id: "b4-10",
      type: "pg",
      stem: "Perbedaan pokok antara ekosistem pantai dan ekosistem estuari dalam tabel perbandingan perairan adalah...",
      options: [
        "Pantai bersalinitas nol, sedangkan estuari tidak berpasir",
        "Estuari dihuni paus biru, sedangkan pantai dihuni ikan lele",
        "Pantai hanya terdapat di kutub, sedangkan estuari di gurun",
        "Keduanya adalah ekosistem buatan yang dirancang petani tambak",
        "Pantai adalah batas laut-darat variatif, estuari muara kaya nutrisi"
      ],
      answer: 4,
      explanation: "Estuari adalah muara sungai bersalinitas sedang dan kaya sedimen nutrisi (mangrove, kerang, udang). Pantai adalah batas dinamis laut dan darat bersalinitas variatif (bakau, penyu)."
    },
    {
      id: "b4-11",
      type: "pg",
      stem: "Akuarium di ruang tamu dan perkebunan kelapa sawit digolongkan sebagai ekosistem buatan. Karakteristik utama yang membuat ekosistem buatan cenderung kurang stabil adalah...",
      options: [
        "Kondisi fisik tergantung manusia dan keanekaragaman rendah",
        "Seluruh organisme di dalamnya merupakan produsen autotrof",
        "Tidak melibatkan unsur abiotik seperti air dan cahaya",
        "Memiliki rantai makanan paling panjang di seluruh planet",
        "Sama sekali tidak pernah mengalami perubahan suhu harian"
      ],
      answer: 0,
      explanation: "Ekosistem buatan sengaja dibuat manusia untuk tujuan tertentu; sifat fisiknya bergantung pengelolaan manusia dan cenderung tidak stabil karena keanekaragaman hayatinya rendah."
    },
    {
      id: "b4-12",
      type: "pg",
      stem: "Manakah kelompok flora dan fauna yang seluruhnya khas dijumpai pada ekosistem pantai menurut catatan biologi?",
      options: [
        "Teratai sebagai flora dan ikan nila sebagai fauna utama",
        "Bakau pesisir sebagai flora dan penyu sebagai fauna khas",
        "Kaktus berduri sebagai flora dan unta sebagai fauna khas",
        "Lumut kutub sebagai flora dan beruang putih sebagai fauna",
        "Pohon pinus sebagai flora dan serigala sebagai fauna khas"
      ],
      answer: 1,
      explanation: "Menurut tabel ekosistem perairan Bio.pdf, ekosistem pantai memiliki flora bakau dan fauna seperti penyu."
    },
    {
      id: "b4-13",
      type: "pg",
      stem: "Seorang siswa mengelompokkan faktor penyebab terganggunya keseimbangan ekosistem menjadi faktor alam dan faktor manusia. Pasangan yang seluruhnya termasuk FAKTOR ALAM adalah...",
      options: [
        "Deforestasi hutan lindung dan pembuangan limbah plastik",
        "Alih fungsi lahan sawah dan penggunaan pestisida berlebih",
        "Gempa bumi tektonik dan kebakaran hutan alami akibat petir",
        "Pencemaran asap kendaraan dan pembangunan pabrik industri",
        "Sistem tanam monokultur dan pembuangan limbah tekstil"
      ],
      answer: 2,
      explanation: "Gempa bumi, letusan gunung api, dan kebakaran hutan alami adalah faktor alam. Deforestasi, alih fungsi lahan, pencemaran, monokultur, dan bahan kimia berlebih adalah faktor manusia."
    },
    {
      id: "b4-14",
      type: "pg",
      stem: "Contoh aktivitas manusia berikut yang secara langsung merusak keseimbangan ekosistem karena menghilangkan variasi spesies tumbuhan adalah...",
      options: [
        "Menanam kembali hutan gundul dengan beragam pohon lokal",
        "Membuat kolam resapan air hujan di halaman rumah warga",
        "Menerapkan tumpang sari antara jagung dan kacang tanah",
        "Membuka lahan luas hanya untuk pertanian monokultur tunggal",
        "Melindungi zona inti suaka margasatwa dari penebangan liar"
      ],
      answer: 3,
      explanation: "Monokultur (menanam satu jenis tanaman saja dalam area luas) memangkas keanekaragaman hayati dan mempermudah ledakan hama sehingga mengganggu homeostasis."
    },
    {
      id: "b4-15",
      type: "pg",
      stem: "Sebuah danau kecil yang jernih mengalami pertumbuhan enceng gondok tak terkendali setelah warga membuang sisa pupuk berlebih ke sungai masuk. Kondisi ini menunjukkan ekosistem sedang...",
      options: [
        "Meningkatkan tingkat homeostasis ke level paling sempurna",
        "Berubah secara alami menjadi bioma gurun kering berpasir",
        "Menambah keanekaragaman ikan lokal sepuluh kali lipat",
        "Mengalami adaptasi hibernasi seluruh tumbuhan air tawar",
        "Mengalami ketidakseimbangan akibat komponen tak proporsional"
      ],
      answer: 4,
      explanation: "Ekosistem tidak seimbang apabila komponen biotik maupun abiotik berada di luar porsi seharusnya. Kelebihan hara memicu ledakan gulma air yang merusak kehidupan ikan."
    },
    {
      id: "b4-16",
      type: "pg",
      stem: "Seorang wisatawan mencatat suhu rata-rata tahunan 5 derajat C, musim panas sangat singkat, dan dominasi pohon berdaun jarum di Kanada. Alasan daerah tersebut tidak menjadi hutan hujan tropis adalah...",
      options: [
        "Perbedaan letak astronomis menghasilkan suhu rendah dan cahaya minim",
        "Kanada sama sekali tidak memiliki lapisan tanah bagi akar pohon",
        "Curah hujan Kanada sepuluh kali lebih tinggi daripada Indonesia",
        "Hewan berbulu tebal memakan seluruh bibit pohon berdaun lebar",
        "Udara Kanada hanya mengandung oksigen tanpa karbon dioksida"
      ],
      answer: 0,
      explanation: "Letak astronomis/lintang menentukan penerimaan cahaya matahari dan suhu tahunan sehingga menghasilkan bioma taiga di Kanada dan hutan hujan tropis di khatulistiwa."
    },
    {
      id: "b4-17",
      type: "pg",
      stem: "Manakah alasan paling tepat mengapa tanaman kaktus di bioma gurun mereduksi daunnya menjadi duri dan memiliki batang tebal?",
      options: [
        "Mempercepat penangkapan nyamuk malam sebagai makanan tambahan",
        "Menekan laju penguapan air sekaligus menyimpan cadangan air",
        "Memperluas permukaan daun agar cepat gugur saat salju turun",
        "Membantu akar menyerap garam laut dari dalam pasir pantai",
        "Menurunkan suhu batang hingga di bawah titik beku es"
      ],
      answer: 1,
      explanation: "Di gurun yang curah hujannya sangat rendah, reduksi daun menjadi duri memperkecil penguapan (transpirasi) sementara batang tebal berfungsi menyimpan air."
    },
    {
      id: "b4-18",
      type: "pg",
      stem: "Ketika melakukan alih fungsi lahan hutan menjadi permukiman padat, dua dampak ekologis utama yang langsung muncul terhadap keseimbangan wilayah adalah...",
      options: [
        "Keanekaragaman satwa meningkat dan udara menjadi lebih dingin",
        "Stabilitas jaring makanan menguat dan air tanah bertambah cepat",
        "Habitat alami menyempit dan resapan air hujan menurun tajam",
        "Populasi dekomposer meningkat dan suhu kota turun drastis",
        "Terbentuknya ekosistem hutan gugur baru di tengah perkotaan"
      ],
      answer: 2,
      explanation: "Alih fungsi lahan mengurangi habitat berbagai spesies, memangkas keanekaragaman hayati, serta menurunkan daya resap tanah terhadap hujan."
    },
    {
      id: "b4-19",
      type: "pg",
      stem: "Salah satu perbedaan kondisi fisik paling mencolok antara ekosistem air tawar (danau) dan ekosistem air laut adalah...",
      options: [
        "Danau selalu memiliki ombak pasang lebih tinggi daripada samudra",
        "Laut tidak mengandung fitoplankton karena airnya terlalu jernih",
        "Danau selalu bersalinitas lebih tinggi daripada perairan laut",
        "Laut bersalinitas sangat tinggi dan jauh lebih luas daripada danau",
        "Penetrasi cahaya di laut seluruhnya sama dari permukaan ke dasar"
      ],
      answer: 3,
      explanation: "Air laut bersalinitas sangat tinggi dan memiliki wilayah sangat luas, sementara air tawar bersalinitas sangat rendah dan sempit."
    },
    {
      id: "b4-20",
      type: "pg",
      stem: "Mengapa kawasan muara sungai (estuari) yang ditumbuhi mangrove sangat penting bagi nelayan pesisir?",
      options: [
        "Salinitasnya nol persen sehingga hanya dihuni ikan mas dan lele",
        "Gelombang laut besar mudah menghancurkan seluruh bibit ikan",
        "Tanaman mangrove membunuh seluruh larva kerang dan udang muda",
        "Tidak ada sedimen sama sekali sehingga air dasar sangat kering",
        "Kaya nutrisi sedimen sehingga menjadi tempat berkembang biak biota"
      ],
      answer: 4,
      explanation: "Estuari kaya nutrisi dari aliran sungai dan terlindung akar mangrove sehingga ideal sebagai lokasi asuhan dan habitat kerang, udang, serta ikan muda."
    },
    {
      id: "b4-21",
      type: "pg",
      stem: "Siswa mengamati perbedaan antara ekosistem sawah (buatan) dan hutan hujan (alami). Hal apa yang paling wajib terus ditambahkan manusia agar ekosistem akuarium atau sawah tidak kolaps?",
      options: [
        "Perawatan rutin seperti pengaturan air, nutrisi, dan kendali hama",
        "Penambahan lapisan salju buatan untuk memicu hibernasi ikan",
        "Peningkatan salinitas air hingga menyamai kadar garam samudra",
        "Pengurangan total cahaya matahari agar alga tidak pernah tumbuh",
        "Pembuangan seluruh bakteri dekomposer dari media tanam atau filter"
      ],
      answer: 0,
      explanation: "Karena keanekaragamannya rendah dan kondisinya tidak stabil secara alami, ekosistem buatan memerlukan campur tangan manusia (pengairan, pemupukan, filter, pengendalian hama)."
    },
    {
      id: "b4-22",
      type: "pg",
      stem: "Penggunaan bahan kimia pestisida secara berlebihan untuk membasmi satu jenis hama sawah justru sering menimbulkan kerugian jangka panjang berupa...",
      options: [
        "Meningkatnya populasi predator alami seperti burung hantu dan katak",
        "Matinya organisme berguna dan rusaknya keseimbangan tanah serta air",
        "Terbentuknya hujan bersih yang meningkatkan kesuburan sungai",
        "Hilangnya kebutuhan tanaman padi terhadap unsur hara nitrogen",
        "Pulihnya keanekaragaman hayati setara dengan hutan hujan tropis"
      ],
      answer: 1,
      explanation: "Bahan kimia berlebih merupakan faktor manusia pengganggu homeostasis: membunuh serangga penyerbuk/predator alami, mencemari tanah dan air, serta memicu resistensi hama."
    },
    {
      id: "b4-23",
      type: "pg",
      stem: "Di bioma hutan gugur Eropa, aktivitas hibernasi (tidur panjang saat musim dingin) pada sebagian mamalia kecil bertujuan untuk...",
      options: [
        "Menyerap lebih banyak cahaya matahari pada malam hari berangin",
        "Mempercepat reproduksi anak ketika salju sedang sangat tebal",
        "Menghemat cadangan energi saat suhu dingin dan makanan langka",
        "Mengubah warna bulu menjadi hijau menyerupai lumut musim panas",
        "Meningkatkan konsumsi oksigen dua kali lipat selama bulan Januari"
      ],
      answer: 2,
      explanation: "Saat musim dingin di hutan gugur, pohon meranggas dan sumber makanan menipis. Hibernasi menurunkan laju metabolisme sehingga hewan mampu bertahan hingga musim semi."
    },
    {
      id: "b4-24",
      type: "pg",
      stem: "Di antara pilihan berikut, bioma daratan manakah yang umumnya memiliki keanekaragaman hayati (biodiversitas) paling rendah?",
      options: [
        "Hutan hujan tropis di wilayah khatulistiwa Asia Tenggara",
        "Hutan gugur berdaun lebar di kawasan Eropa Tengah",
        "Padang rumput savana tropis di dataran tinggi Afrika",
        "Tundra kutub dengan suhu dingin ekstrem dan tanah beku",
        "Ekosistem estuari bermangrove di muara sungai besar"
      ],
      answer: 3,
      explanation: "Suhu dingin ekstrem, curah hujan sangat rendah, dan tanah beku di tundra hanya mampu menopang sedikit spesies seperti lumut serta hewan berlemak tebal."
    },
    {
      id: "b4-25",
      type: "pg",
      stem: "Seorang siswa melihat iklan properti dekat pesisir yang menebang seluruh jalur mangrove dan bakau. Dampak ekosistem langsung bagi pantai tersebut adalah...",
      options: [
        "Stabilitas garis pantai meningkat terhadap hantaman ombak pasang",
        "Populasi kerang dan penyu berkembang biak dua kali lebih cepat",
        "Kadar oksigen terlarut muara meningkat drastis tanpa akar bakau",
        "Pantai otomatis berubah menjadi ekosistem air tawar berteratai",
        "Garis pantai rentan erosi abrasi serta habitat biota pesisir hilang"
      ],
      answer: 4,
      explanation: "Mangrove dan bakau menahan gelombang, mengikat sedimen, serta menjadi habitat biota estuari/pantai. Menebangnya memicu abrasi dan rusaknya keseimbangan pesisir."
    },
    {
      id: "b4-26",
      type: "pg",
      stem: "Keseimbangan ekosistem dikatakan tercapai apabila...",
      options: [
        "Seluruh komponen biotik dan abiotik berada pada porsi seharusnya",
        "Jumlah predator puncak melampaui jumlah produsen di hutan",
        "Seluruh makhluk hidup terdiri atas satu spesies seragam saja",
        "Tidak ada satu pun perubahan musim maupun aliran air sungai",
        "Daur biogeokimia berhenti bekerja pada saat musim kemarau"
      ],
      answer: 0,
      explanation: "Sesuai catatan halaman 20 ekosistem [edited].pdf, ekosistem seimbang apabila seluruh komponen biotik dan abiotik berada pada porsi yang seharusnya dan daur biogeokimia berjalan baik."
    },
    {
      id: "b4-27",
      type: "pg",
      stem: "Perbedaan utama hutan hujan tropis dan taiga dari segi kondisi vegetasi kanopi adalah...",
      options: [
        "Taiga berdaun lebar rapat, hutan hujan berdaun jarum pendek",
        "Hutan hujan berpohon tinggi beragam, taiga didominasi konifer jarum",
        "Keduanya sama-sama tidak ditumbuhi pohon berkayu sama sekali",
        "Hutan hujan hanya berisi lumut, taiga dipenuhi kaktus berduri",
        "Taiga meranggas saat panas, hutan hujan hanya bersemi satu bulan"
      ],
      answer: 1,
      explanation: "Hutan hujan tropis memiliki pohon tinggi sangat beragam berdaun lebar; taiga didominasi pohon konifer (berdaun jarum) seperti pinus dan cemara."
    },
    {
      id: "b4-28",
      type: "pg",
      stem: "Seorang siswa membandingkan ekosistem terumbu karang alami dengan tambak udang buatan. Pernyataan yang tepat mengenai perbedaan keduanya adalah...",
      options: [
        "Tambak udang memiliki jaring makanan jauh lebih kompleks",
        "Terumbu karang tidak membutuhkan cahaya matahari untuk alga",
        "Terumbu karang alami lebih stabil berkat keanekaragaman tinggi",
        "Tambak udang mampu menyeimbangkan diri tanpa pakan dan pompa",
        "Keduanya termasuk ekosistem air tawar bersalinitas mendekati nol"
      ],
      answer: 2,
      explanation: "Ekosistem alami seperti terumbu karang memiliki ragam spesies tinggi sehingga lebih stabil dibanding tambak buatan yang sangat bergantung pengelolaan manusia."
    },
    {
      id: "b4-29",
      type: "pg",
      stem: "Pohon akasia yang mampu bertahan di savana atau padang rumput Afrika memiliki keunikan ekologis yaitu...",
      options: [
        "Hidup terendam penuh di dasar danau air tawar pegunungan",
        "Menggugurkan seluruh batang saat terjadi hujan deras musiman",
        "Membutuhkan salju tebal selama enam bulan untuk berbunga",
        "Tahan terhadap curah hujan sedang dan musim kering berkala",
        "Hanya dapat tumbuh pada permukaan batuan kutub yang beku"
      ],
      answer: 3,
      explanation: "Padang rumput/savana memiliki curah hujan sedang dengan periode kering. Vegetasi khas seperti rumput dan akasia beradaptasi terhadap kondisi tersebut."
    },
    {
      id: "b4-30",
      type: "pg",
      stem: "Jika sebuah sungai di hutan lindung tiba-tiba tertutup lumpur tebal akibat banjir bandang dan tanah longsor alami, maka gangguan keseimbangan ini tergolong disebabkan oleh...",
      options: [
        "Pencemaran industri tekstil dari kawasan perkotaan padat",
        "Sistem pertanian monokultur skala besar di hulu sungai",
        "Peningkatan emisi kendaraan bermotor di jalan raya utama",
        "Penggunaan bahan kimia pupuk sintetis melebihi takaran",
        "Faktor alam berupa bencana alam yang mengubah kondisi fisik"
      ],
      answer: 4,
      explanation: "Banjir bandang alami, gempa bumi, dan longsor alami tergolong faktor alam yang memengaruhi keseimbangan ekosistem."
    },
    {
      id: "b4-31",
      type: "pg",
      stem: "Salah satu tindakan paling nyata dari masyarakat untuk memulihkan keseimbangan ekosistem setelah terjadinya deforestasi di lereng bukit adalah...",
      options: [
        "Melakukan reboisasi dengan beragam jenis pohon lokal asli",
        "Menutup seluruh lereng gundul dengan beton kedap air hujan",
        "Menanam satu jenis rumput hias asing di seluruh puncak bukit",
        "Mengalirkan air limbah domestik langsung ke tanah gersang",
        "Membakar sisa akar pohon untuk membuka tambang terbuka baru"
      ],
      answer: 0,
      explanation: "Reboisasi dengan tanaman lokal beragam memulihkan penahan erosi, memperkaya habitat, dan membantu membangun kembali jaring makanan serta homeostasis lereng."
    },
    {
      id: "b4-32",
      type: "pg",
      stem: "Mengapa ekosistem laut bagian permukaan yang cukup cahaya matahari jauh lebih kaya fitoplankton dibanding laut dalam yang gelap?",
      options: [
        "Salinitas laut dalam terlalu rendah bagi kehidupan ganggang",
        "Fitoplankton membutuhkan cahaya matahari untuk berfotosintesis",
        "Laut permukaan tidak pernah memiliki arus air atau gelombang",
        "Ikan hiu hanya mau berenang di kedalaman laut yang gelap",
        "Kadar oksigen terlarut paling tinggi hanya di lumpur dasar laut"
      ],
      answer: 1,
      explanation: "Fitoplankton adalah produsen fotosintetik sehingga hanya berkembang optimal di zona terang (fotik) yang masih terjangkau cahaya matahari."
    },
    {
      id: "b4-33",
      type: "pgk",
      stem: "Identifikasi ciri-ciri berikut yang dimiliki oleh bioma HUTAN HUJAN TROPIS:",
      options: [
        "Curah hujan sangat tinggi sepanjang tahun",
        "Suhu udara panas dan kelembapan relatif tinggi",
        "Vegetasi berupa pepohonan tinggi berkanopi rapat dan beragam",
        "Vegetasi utama berupa lumut tanpa pohon besar di atas tanah beku"
      ],
      answers: [0, 1, 2],
      explanation: "Lumut tanpa pohon besar di tanah beku adalah ciri tundra, bukan hutan hujan tropis."
    },
    {
      id: "b4-34",
      type: "pgk",
      stem: "Manakah faktor MANUSIA yang dapat mengganggu keseimbangan (homeostasis) ekosistem?",
      options: [
        "Deforestasi dan alih fungsi lahan hutan menjadi permukiman",
        "Pencemaran air, udara, serta tanah akibat limbah industri",
        "Penggunaan bahan kimia berlebihan dan sistem monokultur",
        "Gempa bumi tektonik dan letusan gunung berapi purba"
      ],
      answers: [0, 1, 2],
      explanation: "Gempa bumi dan letusan gunung berapi termasuk faktor alam, bukan faktor aktivitas manusia."
    },
    {
      id: "b4-35",
      type: "pgk",
      stem: "Pilih pernyataan yang BENAR mengenai ekosistem ESTUARI (muara sungai):",
      options: [
        "Memiliki tingkat salinitas sedang atau payau",
        "Kaya akan sedimen dan nutrisi dari pertemuan sungai dan laut",
        "Contoh flora khasnya mangrove dan faunanya kerang serta udang",
        "Memiliki salinitas sangat rendah tanpa pengaruh pasang laut sama sekali"
      ],
      answers: [0, 1, 2],
      explanation: "Salinitas sangat rendah tanpa pengaruh pasang laut adalah ciri air tawar murni, bukan estuari."
    },
    {
      id: "b4-36",
      type: "pgk",
      stem: "Pasangan bioma dan contoh lokasi dunia yang sesuai catatan biologi adalah...",
      options: [
        "Gurun contohnya kawasan Sahara",
        "Hutan hujan tropis contohnya wilayah Indonesia",
        "Hutan gugur contohnya kawasan Eropa",
        "Taiga contohnya gurun pasir di bagian tengah Afrika"
      ],
      answers: [0, 1, 2],
      explanation: "Taiga terdapat di lintang tinggi utara seperti Kanada dan Rusia, bukan gurun Afrika."
    },
    {
      id: "b4-37",
      type: "pgk",
      stem: "Mengapa ekosistem buatan seperti perkebunan kelapa sawit dan akuarium cenderung lebih rentan tidak stabil dibanding hutan alami?",
      options: [
        "Keanekaragaman jenis spesies penyusunnya jauh lebih rendah",
        "Jaring-jaring makanan sederhana dengan sedikit predator alami",
        "Sangat bergantung pada campur tangan dan perawatan manusia",
        "Memiliki puluhan lapisan kanopi hutan tropis yang sangat lebat"
      ],
      answers: [0, 1, 2],
      explanation: "Perkebunan sawit dan akuarium tidak memiliki lapisan kanopi beragam seperti hutan hujan alami."
    },
    {
      id: "b4-38",
      type: "pgk",
      stem: "Manakah ciri khas yang tepat untuk membedakan bioma TAIGA dari bioma HUTAN GUGUR?",
      options: [
        "Taiga memiliki vegetasi dominan daun jarum atau konifer",
        "Hutan gugur mengalami empat musim dan pohon berdaun lebar",
        "Taiga memiliki musim panas singkat serta fauna berbulu tebal",
        "Hutan gugur hanya ditemukan di wilayah kutub yang beku permanen"
      ],
      answers: [0, 1, 2],
      explanation: "Hutan gugur berada di daerah beriklim sedang empat musim, bukan kutub beku permanen (itu tundra)."
    },
    {
      id: "b4-39",
      type: "pgk",
      stem: "Pilih contoh-contoh yang termasuk EKOSISTEM BUATAN manusia:",
      options: [
        "Akuarium ikan hias di ruang tamu rumah",
        "Perkebunan kelapa sawit monokultur berskala luas",
        "Kolam budidaya ikan nila dan lele milik petani",
        "Ekosistem terumbu karang alami di dasar laut lepas"
      ],
      answers: [0, 1, 2],
      explanation: "Terumbu karang alami terbentuk oleh alam, bukan sengaja dibuat manusia."
    },
    {
      id: "b4-40",
      type: "pgk",
      stem: "Ciri-ciri berikut yang menggambarkan ekosistem AIR TAWAR adalah...",
      options: [
        "Tingkat salinitas sangat rendah dibandingkan air laut",
        "Penetrasi cahaya matahari terbatas pada kedalaman tertentu",
        "Contoh flora teratai dan contoh fauna ikan nila serta lele",
        "Salinitas sangat tinggi dengan fauna utama hiu dan paus"
      ],
      answers: [0, 1, 2],
      explanation: "Salinitas sangat tinggi, hiu, dan paus adalah ciri ekosistem air laut."
    },
    {
      id: "b4-41",
      type: "pgk",
      stem: "Pernyataan berikut yang benar tentang bioma PADANG RUMPUT dan GURUN:",
      options: [
        "Padang rumput memiliki curah hujan sedang dengan vegetasi rumput dan akasia",
        "Gurun memiliki curah hujan sangat rendah dan suhu harian ekstrem",
        "Hewan gurun banyak yang beradaptasi nokturnal agar terhindar panas siang",
        "Kedua bioma tersebut memiliki curah hujan tertinggi di permukaan bumi"
      ],
      answers: [0, 1, 2],
      explanation: "Curah hujan tertinggi di bumi dimiliki oleh hutan hujan tropis, bukan gurun maupun padang rumput."
    },
    {
      id: "b4-42",
      type: "pgk",
      stem: "Manakah indikator yang menandakan ekosistem berada dalam kondisi homeostasis (seimbang)?",
      options: [
        "Komponen biotik dan abiotik berada pada proporsi yang selaras",
        "Daur biogeokimia berjalan lancar tanpa penumpukan limbah beracun",
        "Mampu meredam gangguan kecil tanpa langsung mengalami kepunahan masif",
        "Seluruh spesies mangsa punah total akibat ledakan satu predator"
      ],
      answers: [0, 1, 2],
      explanation: "Kepunahan total spesies mangsa adalah tanda ekosistem kolaps dan tidak seimbang."
    },
    {
      id: "b4-43",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah untuk perbandingan bioma daratan berikut:",
      statements: [
        { text: "Bioma tundra ditumbuhi lumut dan memiliki fauna beradaptasi dengan lapisan lemak tebal.", answer: true },
        { text: "Hutan hujan tropis mengalami musim dingin bersalju panjang setiap tahunnya.", answer: false },
        { text: "Hutan gugur memiliki pohon berdaun lebar dan hewan yang beradaptasi melalui hibernasi.", answer: true }
      ],
      explanation: "Hutan hujan tropis bersuhu panas lembap sepanjang tahun tanpa musim dingin bersalju."
    },
    {
      id: "b4-44",
      type: "pgkbs",
      stem: "Evaluasi kebenaran pernyataan terkait ekosistem perairan berikut:",
      statements: [
        { text: "Salinitas ekosistem pantai cenderung variatif karena berada di batas laut dan darat.", answer: true },
        { text: "Ekosistem estuari memiliki kadar garam lebih tinggi daripada samudra lepas.", answer: false },
        { text: "Fitoplankton adalah flora produsen utama di ekosistem air laut.", answer: true }
      ],
      explanation: "Estuari adalah air payau bersalinitas sedang (campuran tawar dan laut), lebih rendah daripada laut lepas."
    },
    {
      id: "b4-45",
      type: "pgkbs",
      stem: "Periksa pernyataan mengenai homeostasis dan gangguan lingkungan:",
      statements: [
        { text: "Deforestasi dan alih fungsi lahan merupakan contoh gangguan keseimbangan akibat aktivitas manusia.", answer: true },
        { text: "Sistem pertanian monokultur memperkuat ketahanan jaring makanan dibanding hutan alami.", answer: false },
        { text: "Gempa bumi dan kebakaran hutan alami termasuk faktor alam pemengaruh keseimbangan ekosistem.", answer: true }
      ],
      explanation: "Monokultur menurunkan keanekaragaman sehingga melemahkan ketahanan ekosistem terhadap serangan hama."
    },
    {
      id: "b4-46",
      type: "pgkbs",
      stem: "Tentukan status Benar atau Salah mengenai ekosistem buatan:",
      statements: [
        { text: "Ekosistem buatan dibentuk manusia secara sengaja untuk tujuan tertentu.", answer: true },
        { text: "Akuarium tidak membutuhkan perawatan manusia karena otomatis stabil selamanya.", answer: false },
        { text: "Perkebunan kelapa sawit termasuk contoh ekosistem buatan manusia.", answer: true }
      ],
      explanation: "Akuarium memiliki kondisi tidak stabil dan wajib dipelihara manusia (filter, pakan, penggantian air)."
    },
    {
      id: "b4-47",
      type: "pgkbs",
      stem: "Nilai kebenaran pernyataan terkait adaptasi organisme bioma:",
      statements: [
        { text: "Kaktus di gurun beradaptasi untuk bertahan pada curah hujan sangat rendah.", answer: true },
        { text: "Hewan pengerat khas padang rumput hidup di bawah lapisan es abadi kutub utara.", answer: false },
        { text: "Bulu tebal membantu satwa taiga bertahan pada musim dingin panjang.", answer: true }
      ],
      explanation: "Padang rumput beriklim sedang hangat (misalnya Afrika), bukan wilayah es abadi kutub."
    },
    {
      id: "b4-48",
      type: "pgkbs",
      stem: "Evaluasi setiap pernyataan mengenai fungsi daerah pesisir:",
      statements: [
        { text: "Bakau di pantai berperan melindungi daratan dari erosi gelombang.", answer: true },
        { text: "Penyu termasuk contoh fauna yang dijumpai pada ekosistem pantai.", answer: true },
        { text: "Ikan lele dan teratai adalah biota khas ekosistem laut dalam.", answer: false }
      ],
      explanation: "Ikan lele dan teratai adalah biota khas ekosistem air tawar, bukan laut dalam."
    },
    {
      id: "b4-49",
      type: "pgkbs",
      stem: "Periksa pernyataan penentuan nama dan sebaran bioma:",
      statements: [
        { text: "Bioma di bumi diberi nama mengikuti faktor atau vegetasi yang paling dominan.", answer: true },
        { text: "Curah hujan dan suhu rata-rata merupakan penentu utama persebaran bioma darat.", answer: true },
        { text: "Seluruh benua di bumi hanya memiliki satu jenis bioma yang persis sama.", answer: false }
      ],
      explanation: "Setiap benua memiliki variasi garis lintang dan iklim sehingga terbentuk berbagai bioma berbeda."
    },
    {
      id: "b4-50",
      type: "pgkbs",
      stem: "Tentukan Benar atau Salah mengenai strategi menjaga keseimbangan ekosistem:",
      statements: [
        { text: "Menjaga keberlangsungan daur biogeokimia membantu menjaga keseimbangan ekosistem.", answer: true },
        { text: "Pemakaian pestisida dan pupuk kimia berlebihan mempercepat pemulihan habitat alami.", answer: false },
        { text: "Keanekaragaman hayati yang tinggi membuat jaring makanan lebih tahan terhadap gangguan.", answer: true }
      ],
      explanation: "Bahan kimia berlebihan justru merusak biota tanah dan mencemari perairan sehingga mengganggu keseimbangan."
    }
  ]
};

if (typeof module !== "undefined") module.exports = BAB4_QUESTIONS;
