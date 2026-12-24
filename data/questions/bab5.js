/* Bank soal Bab 5 (50 soal bank + 5 kuis mini HOTS, kunci sudah diseimbangkan). */
(function (root) {
  const data = {
  "mini": [
    {
      "id": "m5-1",
      "type": "pg",
      "stem": "Air sungai di dekat permukiman dan lahan pertanian menunjukkan kadar BOD sangat tinggi (28 mg/L), sedangkan kadar DO turun menjadi 2,1 mg/L disertai permukaan hijau tertutup alga. Kesimpulan paling akurat adalah...",
      "options": [
        "Terjadi eutrofikasi dan pencemaran organik berat mengancam ikan",
        "Polusi suara kendaraan di sekitar sungai menaikkan nilai BOD air",
        "Kandungan plastik permukaan meningkatkan produksi oksigen kolam",
        "Air tergolong sangat bersih karena oksigen bebas masih terukur",
        "Limbah pertambangan menurunkan seluruh kebutuhan oksigen mikroba"
      ],
      "answer": 0,
      "explanation": "BOD tinggi menandakan banyak limbah organik yang membutuhkan oksigen tinggi untuk diurai mikroba, sehingga oksigen terlarut (DO) turun drastis dan mengancam ikan. Permukaan hijau alga menandakan eutrofikasi."
    },
    {
      "id": "m5-2",
      "type": "pg",
      "stem": "Sebuah danau mengandung merkuri persisten 0,001 ppm. Bila pemekatan tiap tingkat trofik sebesar 10 kali lipat pada rantai: air -> fitoplankton -> zooplankton -> ikan kecil -> burung pemakan ikan, konsentrasi merkuri pada burung adalah...",
      "options": [
        "100 ppm karena burung memakan air danau secara langsung",
        "10 ppm akibat biomagnifikasi empat kali naik tingkat trofik",
        "0,01 ppm karena merkuri menguap keluar dari jaringan tubuh",
        "1,0 ppm karena hanya berpindah melalui tiga tahap utama",
        "0,1 ppm setelah mengalami dua kali pemekatan trofik dasar"
      ],
      "answer": 1,
      "explanation": "Air 0,001 -> Fitoplankton 0,01 (n=1) -> Zooplankton 0,1 (n=2) -> Ikan kecil 1 (n=3) -> Burung 10 ppm (n=4). Rumus: 0,001 x 10^4 = 10 ppm."
    },
    {
      "id": "m5-3",
      "type": "pg",
      "stem": "Sebuah pabrik makanan mengolah air limbah melalui tiga unit berurutan: (1) saringan kasar dan bak pengendap pasir, (2) penambahan tawas untuk menggumpalkan koloid, dan (3) bak biofilter bermikroba. Urutan metode pengolahan tersebut adalah...",
      "options": [
        "Biologi, lalu kimia, lalu fisik secara bertahap di pabrik",
        "Non-teknis, lalu fisika, lalu netralisasi tanpa mikroorganisme",
        "Fisik, lalu kimia, lalu biologi sesuai sifat masing-masing unit",
        "Kimia, lalu fisik, lalu biologi untuk menahan sampah plastik",
        "Fisik, lalu biologi, lalu kimia untuk mengubah warna limbah"
      ],
      "answer": 2,
      "explanation": "Penyaringan dan sedimentasi = fisik; penambahan tawas/koagulasi-flokulasi = kimia; biofilter bermikroba = biologi."
    },
    {
      "id": "m5-4",
      "type": "pg",
      "stem": "Warga di dekat jalan tol mengeluhkan suara mesin kendaraan terus-menerus dan suara klakson tajam di atas 85 dB. Kombinasi mitigasi paling tepat untuk mengurangi dampak kebisingan suara adalah...",
      "options": [
        "Menaburkan eco-enzyme di permukaan aspal setiap pagi hari",
        "Menggunakan plastik styrofoam sebagai pembungkus mesin truk",
        "Menggali cubluk baru untuk menampung getaran gelombang bunyi",
        "Memasang peredam suara dan menanam sabuk pohon di tepi jalan",
        "Menaikkan volume pengeras suara agar meredam bunyi klakson"
      ],
      "answer": 3,
      "explanation": "Kebisingan di atas 80 dB termasuk pencemaran suara. Mitigasinya meliputi pemasangan peredam bunyi serta penanaman pohon hijau sebagai penghalang alami gelombang suara."
    },
    {
      "id": "m5-5",
      "type": "pg",
      "stem": "Sekelompok pelajar membuat cairan fermentasi dari kulit buah sisa dapur, gula merah, dan air untuk membantu membersihkan saluran air berminyak secara ramah lingkungan. Solusi ini dikenal sebagai...",
      "options": [
        "Penerapan cubluk terbuka tanpa dinding kedap air di rumah",
        "Penimbunan sampah plastik di TPA untuk menghasilkan gas baru",
        "Pembakaran limbah tekstil fast fashion sebagai bahan bakar",
        "Koagulasi logam berat memakai bahan kimia sintetis kuat",
        "Pemanfaatan eco-enzyme dalam proses bioremediasi lingkungan"
      ],
      "answer": 4,
      "explanation": "Eco-enzyme adalah larutan fermentasi ramah lingkungan yang mendukung bioremediasi, yaitu pemulihan/pembersihan polutan dengan bantuan makhluk hidup atau enzim alaminya."
    }
  ],
  "bank": [
    {
      "id": "b5-01",
      "type": "pg",
      "stem": "Pencemaran air akibat masuknya sisa pupuk pertanian berlebih ke sungai memicu ledakan pertumbuhan alga dan tanaman air yang akhirnya menghabiskan oksigen air. Peristiwa ini disebut...",
      "options": [
        "Eutrofikasi akibat kelebihan unsur hara di perairan",
        "Biomagnifikasi akibat timbunan plastik di dasar laut",
        "Sedimentasi akibat pengendapan pasir sungai di muara",
        "Reboisasi akibat penanaman bakau di zona pasang surut",
        "Denitrifikasi akibat hilangnya gas nitrogen dari tanah"
      ],
      "answer": 0,
      "explanation": "Eutrofikasi adalah pengayaan nutrisi berlebih (pupuk/detergen) di air yang memicu ledakan alga sehingga menghalangi cahaya dan menghabiskan oksigen terlarut."
    },
    {
      "id": "b5-02",
      "type": "pg",
      "stem": "Pada pemeriksaan kualitas air bersih secara cepat di lapangan, pengamatan bau, rasa, warna, dan kekeruhan termasuk dalam kelompok parameter...",
      "options": [
        "Parameter kimia karena mengukur langsung nilai BOD dan COD",
        "Parameter fisik secara organoleptik menggunakan indra manusia",
        "Parameter geografis karena menentukan ketinggian sumber air",
        "Parameter biologi karena menghitung jumlah bakteri koliform",
        "Parameter akustik karena mengukur tingkat kebisingan gelombang"
      ],
      "answer": 1,
      "explanation": "Parameter fisik uji kualitas air meliputi pemeriksaan organoleptik (bau, rasa, warna, kekeruhan). BOD, COD, DO termasuk kimia; mikroba indikator termasuk biologi."
    },
    {
      "id": "b5-03",
      "type": "pg",
      "stem": "Dari catatan sumber pencemaran air, empat sektor utama penghasil limbah cair yang kerap merusak kualitas sungai dan sumur adalah...",
      "options": [
        "Tundra, taiga, gurun berpasir, dan padang rumput savana",
        "Proses transpirasi, evaporasi, kondensasi, dan presipitasi",
        "Domestik, industri, pertanian pupuk, serta area pertambangan",
        "Hutan lindung, cagar alam, taman nasional, dan laut lepas",
        "Pelapukan batuan, fotosintesis alga, dan respirasi ikan air"
      ],
      "answer": 2,
      "explanation": "Sesuai diagram sumber pencemaran air di Bio.pdf halaman 4, empat sektor utamanya adalah domestik (kantor/rumah tangga), industri, pertanian (pupuk), dan pertambangan."
    },
    {
      "id": "b5-04",
      "type": "pg",
      "stem": "Di antara tiga parameter kimia air berikut, pasangan kondisi yang menunjukkan kualitas air sungai SEHAT dan ramah bagi ikan adalah...",
      "options": [
        "Kadar COD sangat tinggi disertai kadar DO mendekati nol",
        "Nilai BOD sama besar dengan jumlah plastik di dasar sungai",
        "Kadar BOD dan COD melampaui batas sementara DO menghilang",
        "Kadar DO relatif tinggi disertai nilai BOD dan COD rendah",
        "Kadar DO sangat rendah disertai nilai BOD sangat tinggi"
      ],
      "answer": 3,
      "explanation": "Air sehat memiliki oksigen terlarut (DO) tinggi untuk pernapasan ikan serta kebutuhan oksigen penguraian (BOD dan COD) yang rendah karena polutan sedikit."
    },
    {
      "id": "b5-05",
      "type": "pg",
      "stem": "Gas polutan hasil pembakaran bahan bakar fosil dan asap kendaraan bermotor yang memicu efek rumah kaca serta penurunan kualitas udara adalah...",
      "options": [
        "Ion fosfat padat dan garam dapur di atas permukaan laut",
        "Uap eco-enzyme yang disemprotkan di sekitar selokan warga",
        "Gas oksigen murni dan uap air bersih dari hutan tropis",
        "Gas nitrogen bebas dan gas neon mulia di lapisan atas",
        "CO, NOx, CFC, O3 permukaan, dan kelebihan gas CO2 udara"
      ],
      "answer": 4,
      "explanation": "Sesuai catatan pencemaran udara Bio.pdf halaman 4, polutan utama dari pembakaran fosil/kendaraan meliputi CO, NOx, CFC, O3 (troposfer), dan CO2."
    },
    {
      "id": "b5-06",
      "type": "pg",
      "stem": "Salah satu solusi mekanis hemat energi yang dicatat untuk membantu sirkulasi udara panas keluar dari gedung pabrik atau rumah sehingga menekan beban emisi listrik pendingin adalah...",
      "options": [
        "Pemasangan turbin ventilator di bagian atap bangunan",
        "Pemakaian pendingin ruangan berbahan CFC sepanjang hari",
        "Pembakaran sampah plastik di halaman belakang rumah",
        "Penggunaan generator diesel terbuka di dalam ruang kerja",
        "Penutupan seluruh lubang angin dengan styrofoam tebal"
      ],
      "answer": 0,
      "explanation": "Pada catatan Bio.pdf halaman 4 tercantum turbin ventilator sebagai salah satu solusi sirkulasi udara hemat energi guna membantu menekan efek rumah kaca/panas dalam ruang."
    },
    {
      "id": "b5-07",
      "type": "pg",
      "stem": "Suara bising dikategorikan sebagai pencemaran suara yang berisiko mengganggu kesehatan pendengaran apabila tingkat intensitasnya melampaui ambang...",
      "options": [
        "40 desibel setara suara hujan gerimis di atap rumah",
        "80 desibel terutama bila terdengar terus-menerus lama",
        "35 desibel setara ruang belajar hening di pagi hari",
        "10 desibel setara suara daun bergoyang ditiup angin",
        "20 desibel setara bisikan lembut di dalam perpustakaan"
      ],
      "answer": 1,
      "explanation": "Menurut catatan Bio.pdf halaman 4, batas kebisingan yang mulai dikategorikan pencemaran suara adalah di atas 80 dB."
    },
    {
      "id": "b5-08",
      "type": "pg",
      "stem": "Seorang pekerja konstruksi mendengar bunyi mesin palu tiang pancang yang singkat dan mengagetkan berulang-ulang dengan jeda teratur. Berdasarkan catatan jenis kebisingan, suara ini tergolong...",
      "options": [
        "Kebisingan kontinu karena tidak pernah berhenti sepanjang hari",
        "Kebisingan semikontinu karena hanya terdengar satu kali saja",
        "Kebisingan impulsif kontinu karena mengagetkan dan berulang",
        "Kebisingan biologis karena dipicu aktivitas burung di pohon",
        "Kebisingan netral karena berada di bawah empat puluh dB"
      ],
      "answer": 2,
      "explanation": "Impulsif = singkat mengagetkan; impulsif kontinu = mengagetkan dan berulang/terputus-putus; kontinu = terus-menerus dan lama; semikontinu = hilang timbul."
    },
    {
      "id": "b5-09",
      "type": "pg",
      "stem": "Bunyi deru generator listrik besar yang menyala stabil tanpa jeda selama berjam-jam di area pabrik termasuk jenis kebisingan...",
      "options": [
        "Impulsif kontinu berupa letupan terkejut yang berselang",
        "Alami tenang karena tidak memengaruhi telinga pekerja",
        "Impulsif singkat yang langsung menghilang dalam satu detik",
        "Kontinu karena berlangsung terus-menerus dalam waktu lama",
        "Semikontinu yang hilang timbul mengikuti jadwal hujan deras"
      ],
      "answer": 3,
      "explanation": "Kebisingan kontinu adalah suara berintensitas tinggi yang terdengar terus-menerus dan lama (seperti generator atau kipas industri)."
    },
    {
      "id": "b5-10",
      "type": "pg",
      "stem": "Limbah padat yang paling banyak memicu pencemaran tanah jangka panjang karena sifatnya sangat sulit terurai oleh mikroorganisme tanah adalah...",
      "options": [
        "Potongan kertas koran tipis yang cepat hancur saat basah",
        "Ranting kayu lapuk yang dimakan rayap dan cacing tanah",
        "Kotoran sapi yang difermentasi menjadi pupuk kandang",
        "Daun pisang kering dan sisa kulit buah dari dapur rumah",
        "Kantong plastik sekali pakai dan wadah busa styrofoam"
      ],
      "answer": 4,
      "explanation": "Plastik dan styrofoam adalah limbah non-biodegradable yang sulit diurai dekomposer sehingga merusak struktur tanah selama puluhan hingga ratusan tahun."
    },
    {
      "id": "b5-11",
      "type": "pg",
      "stem": "Tren membeli pakaian baru secara cepat lalu segera membuangnya (fast fashion) menjadi isu lingkungan spesifik karena secara langsung memicu...",
      "options": [
        "Penumpukan limbah tekstil serta polusi pewarna ke perairan",
        "Penurunan cepat kadar karbon dioksida di atmosfer bumi",
        "Percepatan pembentukan tanah humus subur di daerah TPA",
        "Penyerapan seluruh sampah plastik oleh tanaman kapas",
        "Peningkatan populasi ikan endemik di muara sungai kota"
      ],
      "answer": 0,
      "explanation": "Sesuai catatan Bio.pdf halaman 4, industri fast fashion menghasilkan limbah tekstil dalam jumlah besar yang membebani TPA dan mencemari lingkungan."
    },
    {
      "id": "b5-12",
      "type": "pg",
      "stem": "Apa perbedaan makna paling tepat antara krisis iklim dan penumpukan sampah TPA sebagai isu lingkungan spesifik?",
      "options": [
        "Krisis iklim memperpendek umur sampah plastik menjadi sehari",
        "Krisis iklim memicu kekeringan ekstrem, TPA menimbun sampah",
        "Keduanya hanya terjadi di daerah kutub utara tanpa manusia",
        "TPA selalu menghasilkan udara bersih bebas bau dan metana",
        "Krisis iklim disebabkan eco-enzyme, TPA disebabkan hujan es"
      ],
      "answer": 1,
      "explanation": "Krisis iklim mendorong perubahan suhu ekstrem serta kekeringan panjang. TPA menghadapi isu penumpukan sampah berlebih yang dapat mencemari tanah dan air."
    },
    {
      "id": "b5-13",
      "type": "pg",
      "stem": "Proses peningkatan akumulasi zat pencemar beracun (seperti pestisida persisten atau logam berat) dari tingkat trofik rendah menuju tingkat trofik paling atas disebut...",
      "options": [
        "Infiltrasi karena racun mengalir menembus pori batuan dalam",
        "Netralisasi karena kadar racun turun di setiap rantai atas",
        "Biomagnifikasi karena konsentrasi berlipat di predator puncak",
        "Eutrofikasi karena polutan larut langsung menjadi alga air",
        "Amonifikasi karena racun berubah menjadi amonia di tanah"
      ],
      "answer": 2,
      "explanation": "Biomagnifikasi menyebabkan zat pencemar persisten menumpuk semakin pekat pada setiap kenaikan tingkat trofik sehingga predator puncak paling terancam."
    },
    {
      "id": "b5-14",
      "type": "pg",
      "stem": "Mengapa penanganan limbah cair juga memerlukan pendekatan NON-TEKNIS di samping pembangunan fasilitas fisik pengolah limbah?",
      "options": [
        "Karena air limbah industri otomatis menguap tanpa tangki",
        "Karena mikroorganisme biofilter hanya hidup pada siang hari",
        "Karena saringan besi tidak mampu menahan air hujan deras",
        "Karena butuh landasan hukum yang mengatur penghasil limbah",
        "Karena pendekatan non-teknis dapat menghapus nilai COD nol"
      ],
      "answer": 3,
      "explanation": "Pendekatan non-teknis menyediakan landasan hukum, regulasi, dan sanksi bagi penghasil limbah agar wajib mengolah limbahnya sesuai baku mutu."
    },
    {
      "id": "b5-15",
      "type": "pg",
      "stem": "Di antara tiga sarana pengolahan limbah domestik cair di rumah tangga berikut, manakah yang menggunakan dinding kedap air, pipa ventilasi, lubang kontrol, serta ruang media filtrasi biologis?",
      "options": [
        "Cubluk tradisional tanpa penutup rapat di halaman belakang",
        "Parit terbuka tanah tanpa lapisan semen di pinggir jalan",
        "Bak sampah plastik kering khusus penampung botol bekas",
        "Kolam ikan hias sederhana tanpa aliran pipa pengurasan",
        "Tangki septik biofilter yang memiliki bak pengendap dan filter"
      ],
      "answer": 4,
      "explanation": "Tangki septik biofilter terdiri atas bak pengendap sekaligus ruang berisi media biofilter tempat mikroba menguraikan polutan organik secara lebih efektif dibanding cubluk atau septik konvensional."
    },
    {
      "id": "b5-16",
      "type": "pg",
      "stem": "Penerapan koagulasi, flokulasi, dan netralisasi derajat keasaman (pH) di instalasi pengolahan air limbah (IPAL) tergolong ke dalam metode pengolahan...",
      "options": [
        "Metode kimia menggunakan zat pereaksi untuk mengolah polutan",
        "Metode non-teknis melalui pembuatan aturan hukum daerah",
        "Metode fisik menggunakan jaring besi penahan daun besar",
        "Metode biologi menggunakan cacing tanah dan bakteri aerob",
        "Metode akustik menggunakan peredam bunyi di ruang pompa"
      ],
      "answer": 0,
      "explanation": "Menurut catatan Bio.pdf halaman 5: Fisik (penyaringan, sedimentasi), Kimia (koagulasi, flokulasi, netralisasi), Biologi (lumpur aktif, biofilter)."
    },
    {
      "id": "b5-17",
      "type": "pg",
      "stem": "Pada unit lumpur aktif (activated sludge) di IPAL, agen utama yang bekerja menurunkan nilai BOD limbah organik sebelum air dialirkan ke sungai adalah...",
      "options": [
        "Bahan plastik styrofoam yang mengapung di permukaan kolam",
        "Mikroorganisme pengurai yang memakan zat organik terlarut",
        "Lembaran saringan kawat berukuran sangat halus di pipa masuk",
        "Pancaran suara berfrekuensi di atas delapan puluh desibel",
        "Bubuk kapur kering penahan sinar matahari di dinding bak"
      ],
      "answer": 1,
      "explanation": "Lumpur aktif dan biofilter merupakan metode pengolahan biologi yang memanfaatkan mikroorganisme untuk menguraikan bahan organik limbah cair."
    },
    {
      "id": "b5-18",
      "type": "pg",
      "stem": "Seorang siswa membawa botol minum sendiri setiap hari ke sekolah untuk menekan pembelian air kemasan sekali pakai. Tindakan siswa ini menerapkan prinsip 3R berupa...",
      "options": [
        "Sedimentasi karena mengendapkan kotoran di dasar botol minum",
        "Netralisasi karena mengubah keasaman air minum di botol",
        "Reduce karena mengurangi timbulan sampah sejak dari sumber",
        "Recycle karena melebur botol lama menjadi biji plastik baru",
        "Biomagnifikasi karena mengumpulkan polutan dalam satu wadah"
      ],
      "answer": 2,
      "explanation": "Reduce berarti mengurangi pemakaian barang yang menghasilkan sampah; Reuse memakai ulang wadah; Recycle mendaur ulang menjadi produk baru."
    },
    {
      "id": "b5-19",
      "type": "pg",
      "stem": "Warga mengubah botol kaca bekas selai menjadi wadah penyimpanan bumbu dapur di rumah. Kegiatan tersebut secara tepat mencontohkan prinsip...",
      "options": [
        "Eutrofikasi karena menambah nutrisi organik ke saluran air",
        "Sedimentasi karena memisahkan cairan dari endapan padat",
        "Reduce karena melarang produksi makanan berkemasan kaca",
        "Reuse karena memanfaatkan kembali barang yang masih layak",
        "Recycle karena menghancurkan kaca lalu membakarnya ulang"
      ],
      "answer": 3,
      "explanation": "Reuse adalah menggunakan kembali benda untuk fungsi sama atau berbeda tanpa proses peleburan/perombakan bahan baku."
    },
    {
      "id": "b5-20",
      "type": "pg",
      "stem": "Apa perbedaan utama antara cubluk dan tangki septik konvensional dalam pengelolaan limbah cair rumah tangga?",
      "options": [
        "Keduanya wajib dibuat tepat di dalam ruang dapur utama rumah",
        "Cubluk memakai media biofilter, septik konvensional terbuka",
        "Septik konvensional hanya menampung sampah kering styrofoam",
        "Cubluk berbahan baja antikarat, septik konvensional dari tanah",
        "Cubluk berdinding tidak kedap air, septik konvensional kedap air"
      ],
      "answer": 4,
      "explanation": "Cubluk adalah lubang berdinding tidak kedap air sehingga berisiko merembes mencemari air tanah dekat sumur; tangki septik konvensional memakai bak kedap air dengan pipa ventilasi dan lubang kontrol."
    },
    {
      "id": "b5-21",
      "type": "pg",
      "stem": "Apabila seseorang hanya meminum air sungai yang tampak jernih namun sebenarnya memiliki nilai COD sangat tinggi dibanding BOD, hal ini mengindikasikan...",
      "options": [
        "Adanya polutan kimia yang sulit diuraikan oleh mikroorganisme",
        "Proses bioremediasi alami telah selesai secara menyeluruh",
        "Populasi ikan nila pasti meningkat sepuluh kali lipat di sungai",
        "Air tergolong bebas dari seluruh jenis polutan maupun logam",
        "Kadar oksigen terlarut otomatis berada pada titik maksimum"
      ],
      "answer": 0,
      "explanation": "COD mengukur oksigen untuk mengoksidasi polutan secara kimia (baik organik mudah urai maupun polutan sulit urai). Jika COD jauh lebih tinggi dari BOD, berarti terdapat zat kimia non-biodegradable."
    },
    {
      "id": "b5-22",
      "type": "pg",
      "stem": "Kampanye edukasi menghadapi kenaikan permukaan air laut akibat krisis iklim termasuk ke dalam upaya...",
      "options": [
        "Pemakaian cubluk tidak kedap air tepat di tepi garis pantai",
        "Peningkatan penggunaan bahan bakar fosil di wilayah pantai",
        "Penambahan volume limbah tekstil ke muara sungai pesisir",
        "Pembukaan hutan mangrove untuk area parkir beton baru",
        "Mitigasi bencana berbasis tindakan dan kesadaran masyarakat"
      ],
      "answer": 1,
      "explanation": "Catatan Bio.pdf halaman 5 menekankan tindakan dan kampanye sebagai bagian dari mitigasi bencana menghadapi kenaikan muka air."
    },
    {
      "id": "b5-23",
      "type": "pg",
      "stem": "Air sungai yang tercemar limbah organik rumah tangga mengalami peningkatan kekeruhan dan penurunan DO. Proses fisik pertama paling sederhana yang biasa dipasang di pintu masuk IPAL adalah...",
      "options": [
        "Netralisasi pH dengan menyuntikkan gas oksigen murni panas",
        "Fermentasi eco-enzyme selama tiga bulan penuh di sungai",
        "Penyaringan untuk menahan sampah padat berukuran besar",
        "Bioremediasi memakai bakteri anaerob di dalam pipa sempit",
        "Koagulasi menggunakan zat kimia penggumpal logam berat"
      ],
      "answer": 2,
      "explanation": "Penyaringan (screening) dan sedimentasi merupakan tahapan awal pengolahan fisik untuk memisahkan sampah padat kasar dan partikel mengendap."
    },
    {
      "id": "b5-24",
      "type": "pg",
      "stem": "Dalam proses bioremediasi untuk membersihkan tumpahan minyak atau limbah organik, agen utama yang dimanfaatkan untuk menetralkan polutan adalah...",
      "options": [
        "Suara berfrekuensi tinggi di atas seratus desibel penuh",
        "Bongkahan styrofoam dan serpihan plastik daur ulang",
        "Gas karbon monoksida hasil pembakaran mesin kendaraan",
        "Makhluk hidup seperti mikroorganisme atau enzim alaminya",
        "Dinding beton kedap tanpa oksigen dan tanpa air bersih"
      ],
      "answer": 3,
      "explanation": "Bioremediasi adalah pembersihan atau pemulihan lingkungan tercemar dengan bantuan makhluk hidup (mikroba, tumbuhan) atau enzim seperti eco-enzyme."
    },
    {
      "id": "b5-25",
      "type": "pg",
      "stem": "Dampak biomagnifikasi logam berat di sungai tercemar bagi manusia yang memakan ikan predator besar paling tepat dijelaskan sebagai berikut:",
      "options": [
        "Manusia menerima kadar logam berat lebih kecil daripada air",
        "Ikan kecil selalu lebih beracun dibanding burung pemakan ikan",
        "Racun logam berat hilang saat ikan berpindah ke trofik atas",
        "Hanya tumbuhan air saja yang menyimpan racun di dalam daunnya",
        "Konsumen puncak menerima akumulasi kadar polutan paling tinggi"
      ],
      "answer": 4,
      "explanation": "Karena zat persisten tidak mudah keluar dari tubuh, konsentrasinya terakumulasi dan berlipat di setiap tingkat trofik sehingga predator puncak termasuk manusia paling berisiko."
    },
    {
      "id": "b5-26",
      "type": "pg",
      "stem": "Sebuah rumah sakit memiliki suara sirene yang muncul sesekali lalu menghilang kemudian terdengar kembali dengan jeda tak menentu. Berdasarkan catatan pencemaran suara, pola ini paling dekat dengan...",
      "options": [
        "Kebisingan semikontinu yang sifatnya hilang dan timbul",
        "Kebisingan biologis yang timbul dari akar pohon rindang",
        "Kebisingan kimiawi akibat kelebihan dosis pupuk nitrogen",
        "Kebisingan kontinu yang tidak pernah berhenti sedetik pun",
        "Kebisingan tanah yang berasal dari limbah plastik padat"
      ],
      "answer": 0,
      "explanation": "Sesuai klasifikasi kebisingan Bio.pdf halaman 4, suara yang hilang lalu muncul kembali secara berkala digolongkan sebagai semikontinu."
    },
    {
      "id": "b5-27",
      "type": "pg",
      "stem": "Bila sebuah pabrik kertas tidak melakukan pengolahan kimia sebelum membuang limbah bersuasana pH 3,2 (sangat asam) ke sungai, tahapan kimia yang tepat dilakukan lebih dulu adalah...",
      "options": [
        "Penambahan asam sulfat pekat untuk menurunkan pH sungai",
        "Netralisasi pH agar mendekati kisaran aman bagi biota air",
        "Pembuangan langsung ke cubluk terbuka tanpa dinding beton",
        "Pengumpulan botol plastik bekas memakai sistem 3R rumah",
        "Penyaringan pasir untuk mengangkat daun kering di selokan"
      ],
      "answer": 1,
      "explanation": "Netralisasi adalah metode pengolahan kimia untuk menyesuaikan pH limbah yang terlalu asam atau basa agar kembali mendekati netral sebelum dibuang atau masuk unit biologi."
    },
    {
      "id": "b5-28",
      "type": "pg",
      "stem": "Sebuah kolam percobaan tercemar limbah organik hingga nilai DO 3 mg/L dan BOD 22 mg/L. Setelah melewati bak biofilter, hasil paling diharapkan pada air keluaran adalah...",
      "options": [
        "Nilai DO dan BOD keduanya berhenti di angka seratus mg/L",
        "Nilai BOD melonjak akibat mikroba menghancurkan saringan",
        "Nilai DO meningkat sedangkan nilai BOD menurun drastis",
        "Nilai DO turun menjadi 0,5 mg/L dan BOD naik ke 40 mg/L",
        "Air menjadi lebih hijau pekat karena pertumbuhan alga cepat"
      ],
      "answer": 2,
      "explanation": "Pengolahan biologi (biofilter) menurunkan kandungan bahan organik sehingga kebutuhan oksigen mikroba (BOD) berkurang dan kadar oksigen terlarut (DO) membaik."
    },
    {
      "id": "b5-29",
      "type": "pg",
      "stem": "Menanam pepohonan berdaun rindang di tepi jalan raya perkotaan memberikan manfaat ganda untuk memitigasi dua jenis pencemaran sekaligus, yaitu...",
      "options": [
        "Pencemaran merkuri sungai dan eutrofikasi danau alami",
        "Pencemaran tanah oleh styrofoam dan pencemaran laut dalam",
        "Pencemaran air tambang dan pencemaran radioaktif buatan",
        "Pencemaran udara oleh CO2 serta pencemaran suara bising",
        "Pencemaran termal gunung api dan hujan abu vulkanik besar"
      ],
      "answer": 3,
      "explanation": "Pohon hijau menyerap polutan udara seperti CO2 dan sekaligus meredam serta memantulkan sebagian gelombang kebisingan kendaraan di tepi jalan."
    },
    {
      "id": "b5-30",
      "type": "pg",
      "stem": "Mengolah sisa kertas bekas di sekolah menjadi kertas daur ulang baru untuk prakarya seni termasuk penerapan prinsip...",
      "options": [
        "Biomagnifikasi karena menumpuk tinta cetak di satu wadah",
        "Reuse karena memakai lembaran kertas bekas tanpa diubah",
        "Reduce karena menghentikan seluruh penggunaan buku catatan",
        "Eutrofikasi karena mencampur bubur kertas ke aliran sungai",
        "Recycle karena memproses limbah menjadi barang baru berguna"
      ],
      "answer": 4,
      "explanation": "Recycle (daur ulang) adalah mengolah bahan limbah melalui pemrosesan ulang agar menghasilkan produk baru."
    },
    {
      "id": "b5-31",
      "type": "pg",
      "stem": "Data biomagnifikasi menunjukkan konsentrasi pestisida di fitoplankton 0,02 ppm. Jika faktor pemekatan tiap tingkat trofik adalah 5 kali lipat, berapa konsentrasi di ikan kecil (trofik 2 tingkat di atas fitoplankton)?",
      "options": [
        "0,50 ppm karena mengalami dua kali pemekatan lima kali lipat",
        "2,50 ppm karena terakumulasi tiga tingkat di atas produsen",
        "0,10 ppm karena hanya mengalami satu kali pemekatan kecil",
        "0,04 ppm karena sebagian besar racun hancur dalam lambung",
        "0,20 ppm karena peningkatan hanya dihitung penjumlahan biasa"
      ],
      "answer": 0,
      "explanation": "Fitoplankton = 0,02 ppm -> Zooplankton (1 tingkat) = 0,02 x 5 = 0,10 ppm -> Ikan kecil (2 tingkat) = 0,10 x 5 = 0,50 ppm."
    },
    {
      "id": "b5-32",
      "type": "pg",
      "stem": "Seorang aktivis lingkungan menjelaskan mengapa penumpukan plastik di sungai dapat memperparah risiko banjir saat musim hujan. Hubungan sebab akibat paling tepat adalah...",
      "options": [
        "Plastik mempercepat kerja bakteri pengurai di dasar selokan",
        "Plastik menyumbat aliran dan mengurangi pori resapan permukaan",
        "Plastik mengubah suhu sungai menjadi beku selama hujan deras",
        "Plastik menghasilkan gas oksigen yang mendorong air ke atas",
        "Plastik mempercepat laju infiltrasi hujan ke air tanah dalam"
      ],
      "answer": 1,
      "explanation": "Sampah plastik tidak terurai menyumbat saluran drainase dan menghalangi resapan air ke tanah sehingga limpasan air permukaan (run off) meluap memicu banjir."
    },
    {
      "id": "b5-33",
      "type": "pgk",
      "stem": "Pilih pernyataan yang BENAR mengenai parameter uji kualitas air tercemar:",
      "options": [
        "Parameter kimia meliputi pengukuran nilai BOD, COD, dan DO",
        "Semakin tinggi nilai BOD biasanya menunjukkan makin berat pencemaran organik",
        "Parameter fisik organoleptik meliputi bau, rasa, warna, dan kekeruhan",
        "Air sehat untuk ikan harus memiliki kadar DO serendah mungkin mendekati nol"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Ikan membutuhkan oksigen terlarut (DO) yang tinggi agar dapat bernapas baik; DO mendekati nol justru mematikan ikan."
    },
    {
      "id": "b5-34",
      "type": "pgk",
      "stem": "Manakah gas polutan yang sering timbul dari pembakaran bahan bakar fosil dan kendaraan bermotor sesuai catatan pencemaran udara?",
      "options": [
        "Karbon monoksida (CO) dan karbon dioksida (CO2) berlebih",
        "Ozon permukaan (O3) serta senyawa CFC perusak atmosfer",
        "Uap air murni hasil transpirasi daun hutan hujan tropis",
        "Oksida nitrogen (NOx) dari proses pembakaran suhu tinggi"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Transpirasi hutan tropis adalah bagian siklus hidrologi alami, bukan gas polutan pembakaran fosil."
    },
    {
      "id": "b5-35",
      "type": "pgk",
      "stem": "Identifikasi upaya mitigasi yang tepat untuk mengurangi dampak PENCEMARAN SUARA (kebisingan > 80 dB):",
      "options": [
        "Memasang peredam suara pada mesin atau dinding ruangan",
        "Menanam pohon hijau di tepi jalan raya atau kawasan industri",
        "Mengidentifikasi sumber bising utama untuk pengendalian tepat",
        "Membuang limbah minyak goreng langsung ke saluran drainase"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Pembuangan minyak goreng ke drainase justru memicu pencemaran air, tidak terkait mitigasi bising."
    },
    {
      "id": "b5-36",
      "type": "pgk",
      "stem": "Manakah yang termasuk ISU LINGKUNGAN SPESIFIK yang tercantum dalam catatan Bio.pdf?",
      "options": [
        "Krisis iklim yang memicu kekeringan panjang akibat suhu ekstrem",
        "Penumpukan sampah berlebih di Tempat Pemrosesan Akhir (TPA)",
        "Industri fast fashion yang menghasilkan limbah tekstil besar",
        "Berkurangnya ukuran bumi akibat rotasi harian terlalu cepat"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Rotasi bumi tidak menyebabkan ukuran bumi mengecil; isu spesifik sesuai Bio.pdf adalah limbah tekstil fast fashion, penumpukan sampah TPA, dan krisis iklim."
    },
    {
      "id": "b5-37",
      "type": "pgk",
      "stem": "Pilih pasangan metode pengolahan limbah cair dan contoh prosesnya yang BENAR:",
      "options": [
        "Metode fisik: penyaringan dan sedimentasi",
        "Metode biologi: pembakaran styrofoam di tungku terbuka",
        "Metode biologi: lumpur aktif dan bak biofilter",
        "Metode kimia: koagulasi, flokulasi, dan netralisasi"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Membakar styrofoam terbuka justru melepaskan asap polutan beracun, bukan metode biologi."
    },
    {
      "id": "b5-38",
      "type": "pgk",
      "stem": "Manakah contoh penerapan prinsip 3R (Reduce, Reuse, Recycle) pada pengolahan limbah padat?",
      "options": [
        "Membuang limbah baterai langsung ke lubang cubluk halaman",
        "Mengolah kertas bekas menjadi kertas seni daur ulang (Recycle)",
        "Memakai ulang toples kaca bekas sebagai wadah bumbu (Reuse)",
        "Mengurangi penggunaan kantong plastik sekali pakai (Reduce)"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Membuang baterai ke lubang tanah mencemari tanah dan air tanah dengan logam berat."
    },
    {
      "id": "b5-39",
      "type": "pgk",
      "stem": "Pernyataan berikut yang akurat mengenai TANGKI SEPTIK BIOFILTER:",
      "options": [
        "Dilengkapi ruangan berisi media filterasi untuk kerja mikroba",
        "Memiliki bak pengendap di bagian awal untuk menahan padatan",
        "Menghasilkan air buangan lebih bersih dibanding cubluk terbuka",
        "Dindingnya sengaja dibuat berpori tanpa penutup agar cepat merembes"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Dinding tidak kedap air adalah ciri cubluk sederhana, bukan tangki septik biofilter."
    },
    {
      "id": "b5-40",
      "type": "pgk",
      "stem": "Pilih pernyataan yang BENAR mengenai BIOMAGNIFIKASI:",
      "options": [
        "Konsentrasi zat pencemar selalu berkurang sembilan puluh persen di predator",
        "Terjadi peningkatan akumulasi zat pencemar di setiap kenaikan tingkat trofik",
        "Konsumen puncak menerima kadar zat pencemar paling tinggi dalam tubuhnya",
        "Umumnya dipicu polutan persisten yang sulit diurai atau dibuang organisme"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Yang berkurang 90% di setiap kenaikan trofik adalah ENERGI, sedangkan konsentrasi polutan persisten justru MENINGKAT (biomagnifikasi)."
    },
    {
      "id": "b5-41",
      "type": "pgk",
      "stem": "Fakta yang benar mengenai pemanfaatan ECO-ENZYME dan BIOREMEDIASI:",
      "options": [
        "Menghasilkan gas CFC tambahan yang merusak lapisan ozon",
        "Eco-enzyme dapat menjadi solusi ramah lingkungan untuk mendukung bioremediasi",
        "Bioremediasi adalah pembersihan polutan dengan bantuan makhluk hidup",
        "Dapat membantu mengurangi ketergantungan pada bahan kimia keras rumah tangga"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Eco-enzyme ramah lingkungan dan tidak menghasilkan gas CFC perusak ozon."
    },
    {
      "id": "b5-42",
      "type": "pgk",
      "stem": "Jenis-jenis kebisingan dalam klasifikasi pencemaran suara meliputi...",
      "options": [
        "Impulsif kontinu (mengagetkan namun berulang)",
        "Impulsif (singkat dan mengagetkan)",
        "Bioremediasi (suara tenang saat menyaring air)",
        "Kontinu (terus-menerus dan lama)"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Jenis kebisingan adalah impulsif, impulsif kontinu, kontinu, dan semikontinu. Bioremediasi adalah pembersihan limbah."
    },
    {
      "id": "b5-43",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah untuk pernyataan mengenai pencemaran air:",
      "statements": [
        {
          "text": "Eutrofikasi menyebabkan ledakan tanaman air atau alga yang dapat menghabiskan oksigen terlarut.",
          "answer": true
        },
        {
          "text": "Pengujian bau, rasa, dan warna air termasuk ke dalam parameter biologi.",
          "answer": false
        },
        {
          "text": "Limbah pertanian berupa pupuk berlebih dapat menjadi pemicu pencemaran air.",
          "answer": true
        }
      ],
      "explanation": "Pengujian bau, rasa, warna (organoleptik) adalah parameter fisik, bukan biologi."
    },
    {
      "id": "b5-44",
      "type": "pgkbs",
      "stem": "Evaluasi setiap pernyataan mengenai pengolahan limbah cair berikut:",
      "statements": [
        {
          "text": "Pendekatan non-teknis pengolahan limbah cair berkaitan dengan landasan hukum bagi penghasil limbah.",
          "answer": true
        },
        {
          "text": "Penyaringan dan sedimentasi termasuk ke dalam metode pengolahan biologi.",
          "answer": false
        },
        {
          "text": "Koagulasi, flokulasi, dan netralisasi termasuk metode pengolahan kimia.",
          "answer": true
        }
      ],
      "explanation": "Penyaringan dan sedimentasi adalah metode pengolahan fisik, bukan biologi."
    },
    {
      "id": "b5-45",
      "type": "pgkbs",
      "stem": "Periksa pernyataan terkait pencemaran udara dan suara:",
      "statements": [
        {
          "text": "Kebisingan di atas 80 dB dapat dikategorikan sebagai pencemaran suara.",
          "answer": true
        },
        {
          "text": "Penanaman pohon hijau hanya bermanfaat bagi estetika tanpa membantu meredam bising.",
          "answer": false
        },
        {
          "text": "Gas polutan kendaraan bermotor dapat memicu efek rumah kaca dan pemanasan global.",
          "answer": true
        }
      ],
      "explanation": "Pohon hijau dapat menyerap polutan udara sekaligus membantu meredam sebagian gelombang kebisingan."
    },
    {
      "id": "b5-46",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah mengenai limbah tanah dan isu spesifik:",
      "statements": [
        {
          "text": "Plastik dan styrofoam tergolong limbah sulit terurai yang merusak kualitas tanah.",
          "answer": true
        },
        {
          "text": "Industri fast fashion tidak menghasilkan limbah tekstil yang membebani lingkungan.",
          "answer": false
        },
        {
          "text": "Prinsip 3R (Reduce, Reuse, Recycle) diterapkan untuk mengelola limbah padat.",
          "answer": true
        }
      ],
      "explanation": "Industri fast fashion menghasilkan limbah tekstil dalam jumlah sangat besar."
    },
    {
      "id": "b5-47",
      "type": "pgkbs",
      "stem": "Nilai kebenaran pernyataan terkait biomagnifikasi:",
      "statements": [
        {
          "text": "Pada biomagnifikasi, kadar polutan persisten semakin tinggi di tingkat trofik atas.",
          "answer": true
        },
        {
          "text": "Organisme produsen selalu memiliki konsentrasi logam berat lebih tinggi daripada predator puncak.",
          "answer": false
        },
        {
          "text": "Pengolahan limbah sejak dari sumber membantu mencegah polutan masuk ke rantai makanan.",
          "answer": true
        }
      ],
      "explanation": "Predator puncak selalu menerima akumulasi racun persisten paling tinggi akibat pemekatan di tiap tingkat trofik."
    },
    {
      "id": "b5-48",
      "type": "pgkbs",
      "stem": "Evaluasi pernyataan mengenai cubluk dan tangki septik:",
      "statements": [
        {
          "text": "Cubluk merupakan lubang dengan dinding tidak kedap air dan dilengkapi tutup.",
          "answer": true
        },
        {
          "text": "Tangki septik konvensional tidak memiliki pipa ventilasi maupun lubang kontrol.",
          "answer": false
        },
        {
          "text": "Tangki septik biofilter menggabungkan bak pengendap dan ruang filtrasi.",
          "answer": true
        }
      ],
      "explanation": "Tangki septik konvensional memiliki bak kedap air yang dilengkapi pipa ventilasi dan lubang kontrol."
    },
    {
      "id": "b5-49",
      "type": "pgkbs",
      "stem": "Periksa pernyataan mengenai parameter kimia air (DO, BOD, COD):",
      "statements": [
        {
          "text": "Semakin tinggi nilai BOD, semakin banyak oksigen yang dibutuhkan mikroba untuk mengurai limbah organik.",
          "answer": true
        },
        {
          "text": "Penurunan kadar DO hingga di bawah 2 mg/L sangat aman dan ideal bagi ikan air tawar.",
          "answer": false
        },
        {
          "text": "COD dapat mendeteksi beban polutan yang sulit diuraikan secara biologis.",
          "answer": true
        }
      ],
      "explanation": "DO di bawah 2 mg/L sangat berbahaya dan dapat mematikan sebagian besar ikan air tawar."
    },
    {
      "id": "b5-50",
      "type": "pgkbs",
      "stem": "Tentukan status Benar atau Salah mengenai solusi ramah lingkungan dan mitigasi:",
      "statements": [
        {
          "text": "Eco-enzyme dapat dimanfaatkan untuk mendukung proses bioremediasi.",
          "answer": true
        },
        {
          "text": "Kampanye kesadaran masyarakat tidak termasuk bagian dari mitigasi bencana kenaikan air.",
          "answer": false
        },
        {
          "text": "Penggunaan turbin ventilator membantu sirkulasi udara sebagai solusi hemat energi.",
          "answer": true
        }
      ],
      "explanation": "Menurut catatan Bio.pdf halaman 5, kampanye dan edukasi masyarakat merupakan salah satu tindakan mitigasi menghadapi kenaikan air."
    }
  ]
};
  root.RBKX_QUESTIONS = root.RBKX_QUESTIONS || {};
  root.RBKX_QUESTIONS["bab5"] = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
