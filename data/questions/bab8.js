/* Bank soal Bab 8 (50 soal bank + 5 kuis mini HOTS, kunci sudah diseimbangkan). */
(function (root) {
  const data = {
  "mini": [
    {
      "id": "m8-1",
      "type": "pg",
      "stem": "Sebuah laboratorium menanam potongan kecil jaringan meristem anggrek dalam botol agar steril berisi hormon hingga tumbuh menjadi ribuan bibit seragam. Keberhasilan ini memanfaatkan sifat sel tumbuhan yaitu...",
      "options": [
        "Totipotensi yang memungkinkan sel berkembang jadi individu utuh",
        "Biomagnifikasi yang menumpuk nutrisi di permukaan daun tua",
        "Fermentasi anaerob yang mengubah agar menjadi gas metana",
        "Hibridoma yang menggabungkan jaringan daun dengan sel kanker",
        "Enukleasi yang mengeluarkan inti sel dari jaringan meristem"
      ],
      "answer": 0,
      "explanation": "Kultur jaringan tumbuhan didasarkan pada sifat totipotensi, yaitu kemampuan satu sel tumbuhan untuk membelah dan tumbuh menjadi individu lengkap yang identik dengan induknya."
    },
    {
      "id": "m8-2",
      "type": "pg",
      "stem": "Dalam produksi hormon insulin manusia melalui bakteri Escherichia coli, ilmuwan membutuhkan gunting molekuler untuk memotong gen insulin dan lem molekuler untuk menyambungkannya ke plasmid. Pasangan enzim tersebut adalah...",
      "options": [
        "Enzim ligase sebagai pemotong dan restriksi sebagai penyambung",
        "Enzim restriksi sebagai pemotong dan ligase sebagai penyambung",
        "Enzim katalase sebagai pemotong dan pepsin sebagai penyambung",
        "Enzim renin sebagai pemotong dan amilase sebagai penyambung",
        "Enzim protease sebagai pemotong dan lipase sebagai penyambung"
      ],
      "answer": 1,
      "explanation": "Enzim restriksi (endonuklease) memotong DNA pada urutan basa spesifik, sedangkan enzim ligase menyambungkan potongan DNA asing ke plasmid vektor."
    },
    {
      "id": "m8-3",
      "type": "pg",
      "stem": "Sebanyak 500 sel E. coli rekombinan penghasil insulin dikulturkan dalam bioreaktor dengan waktu generasi 20 menit. Jika ditumbuhkan selama 2 jam (120 menit), jumlah total sel menjadi...",
      "options": [
        "64.000 sel setelah melewati tujuh kali generasi pembelahan",
        "16.000 sel setelah melewati lima kali generasi pembelahan",
        "32.000 sel setelah melewati enam kali generasi pembelahan",
        "4.000 sel setelah melewati tiga kali generasi pembelahan",
        "6.000 sel setelah mengalami pertumbuhan linier tiap jam"
      ],
      "answer": 2,
      "explanation": "Jumlah generasi n = 120 / 20 = 6. Populasi akhir = 500 x 2^6 = 500 x 64 = 32.000 sel bakteri."
    },
    {
      "id": "m8-4",
      "type": "pg",
      "stem": "Antibodi monoklonal yang dipakai mendeteksi antigen penyakit secara spesifik diproduksi dengan menggabungkan dua jenis sel berbeda menjadi sel hibridoma. Kedua sel yang digabungkan adalah...",
      "options": [
        "Sel darah merah matang dan sel otot polos manusia dewasa",
        "Sel kulit somatik dan sel sperma hewan ternak unggulan",
        "Sel meristem akar anggrek dan sel bakteri Rhizobium tanah",
        "Sel limfosit B penghasil antibodi dan sel mieloma kanker",
        "Sel epitel usus dan plasmid melingkar Escherichia coli"
      ],
      "answer": 3,
      "explanation": "Hibridoma menggabungkan sel limfosit B (penghasil antibodi spesifik) dengan sel mieloma (mampu membelah cepat terus-menerus)."
    },
    {
      "id": "m8-5",
      "type": "pg",
      "stem": "Pada eksperimen kloning Domba Dolly, inti sel diambil dari kelenjar susu Domba A lalu dimasukkan ke sel telur tanpa inti dari Domba B dan dikandung oleh Domba C. Sifat genetik utama Dolly akan identik dengan...",
      "options": [
        "Domba C karena berperan sebagai induk yang mengandung embrio",
        "Gabungan seimbang antara Domba A, Domba B, dan Domba C",
        "Domba B karena menyediakan seluruh sitoplasma sel telur awal",
        "Seluruh domba betina yang berada di satu padang rumput sama",
        "Domba A karena seluruh materi genetik inti berasal darinya"
      ],
      "answer": 4,
      "explanation": "Sifat genetik inti berasal dari pendonor inti sel somatik (Domba A), sedangkan Domba B hanya menyediakan sel telur tanpa inti dan Domba C menjadi induk pengganti."
    }
  ],
  "bank": [
    {
      "id": "b8-01",
      "type": "pg",
      "stem": "Potongan jaringan muda tumbuhan yang diambil dan disterilkan untuk ditanam pertama kali di media agar bernutrisi pada teknik kultur jaringan disebut...",
      "options": [
        "Eksplan yang menjadi bahan awal pertumbuhan kultur steril",
        "Planlet yang telah mempunyai akar, batang, dan daun utuh",
        "Plasmid melingkar yang berada di dalam sel bakteri usus",
        "Kalus yang merupakan kumpulan sel belum terdiferensiasi",
        "Hibridoma yang dibentuk dari fusi dua jenis sel hewan"
      ],
      "answer": 0,
      "explanation": "Eksplan adalah potongan jaringan atau organ tumbuhan (umumnya meristem) yang ditanam pada media kultur steril."
    },
    {
      "id": "b8-02",
      "type": "pg",
      "stem": "Urutan tahapan kultur jaringan tumbuhan yang paling tepat mulai dari penanaman jaringan awal hingga siap dipindahkan ke media tanah adalah...",
      "options": [
        "Eksplan, planlet, kalus, aklimatisasi, lalu fusi inti sel",
        "Eksplan, kalus, PLB atau tunas, planlet, lalu aklimatisasi",
        "Planlet, kalus, eksplan, PLB, lalu aklimatisasi ke tanah",
        "Kalus, eksplan, planlet, aklimatisasi, lalu pemotongan DNA",
        "Aklimatisasi, kalus, eksplan, planlet, lalu fermentasi"
      ],
      "answer": 1,
      "explanation": "Sesuai slide kultur jaringan Bioteknologi: eksplan -> kalus -> PLB (Protocorm-Like Bodies)/tunas -> planlet (akar dan daun lengkap) -> aklimatisasi."
    },
    {
      "id": "b8-03",
      "type": "pg",
      "stem": "Massa sel tumbuhan yang terus membelah namun belum terdiferensiasi menjadi akar, batang, maupun daun pada media kultur agar dikenal sebagai...",
      "options": [
        "Whey cair sisa penggumpalan protein kasein susu segar",
        "Vektor plasmid pembawa gen hormon insulin manusia asli",
        "Kalus yang kelak diinduksi hormon menjadi tunas dan akar",
        "Antibodi monoklonal pengikat antigen penyakit spesifik",
        "Planlet dewasa yang siap langsung dijual di toko tanaman"
      ],
      "answer": 2,
      "explanation": "Kalus adalah gumpalan sel belum terdiferensiasi yang terbentuk dari pembelahan eksplan di media kultur jaringan."
    },
    {
      "id": "b8-04",
      "type": "pg",
      "stem": "Tahap penyesuaian bertahap bibit planlet dari botol kultur steril yang sangat lembap menuju lingkungan udara dan tanah luar disebut...",
      "options": [
        "Bioleaching karena melarutkan mineral tanah memakai jamur",
        "Amonifikasi karena menguraikan sisa agar menjadi nitrat",
        "Enukleasi karena mengeluarkan inti sel dari ovum betina",
        "Aklimatisasi agar bibit tidak stres saat ditanam di kebun",
        "Denitrifikasi karena mengembalikan gas nitrogen ke udara"
      ],
      "answer": 3,
      "explanation": "Aklimatisasi adalah tahap adaptasi planlet ke lingkungan alami di luar botol kultur agar mampu bertahan hidup."
    },
    {
      "id": "b8-05",
      "type": "pg",
      "stem": "Salah satu alasan perusahaan perkebunan besar memilih perbanyakan sawit atau anggrek dengan kultur jaringan dibanding biji biasa adalah...",
      "options": [
        "Menghasilkan warna bunga yang berbeda acak setiap bibit",
        "Hanya dapat dilakukan satu kali setiap musim hujan datang",
        "Membutuhkan lahan pembibitan ribuan hektare di luar ruang",
        "Mengubah pohon sawit menjadi bakteri pengikat nitrogen",
        "Menghasilkan banyak bibit seragam, cepat, dan bebas penyakit"
      ],
      "answer": 4,
      "explanation": "Kultur jaringan mampu menghasilkan ribuan bibit identik unggul, bebas patogen, cepat, dan tidak tergantung musim."
    },
    {
      "id": "b8-06",
      "type": "pg",
      "stem": "Dalam rekayasa genetika, plasmid yang biasa diambil dari bakteri untuk menjadi pembawa (vektor) gen target manusia berbentuk...",
      "options": [
        "Cincin DNA kecil di luar kromosom utama sel bakteri",
        "Rantai protein panjang penyusun membran luar ribosom",
        "Enzim cair pemotong dinding sel tumbuhan berkayu keras",
        "Gelembung gas metana yang terperangkap di dalam vakuola",
        "Struktur inti ganda yang hanya ditemukan pada sel hewan"
      ],
      "answer": 0,
      "explanation": "Plasmid adalah molekul DNA sirkular kecil di luar kromosom bakteri yang mudah dipotong, disisipi gen asing, dan diperbanyak."
    },
    {
      "id": "b8-07",
      "type": "pg",
      "stem": "Perbedaan mendasar antara kloning embrio dan kloning transfer inti (seperti Domba Dolly) adalah...",
      "options": [
        "Keduanya sama-sama memotong gen insulin menggunakan enzim ligase",
        "Kloning embrio membelah embrio awal, transfer inti memindah nukleus",
        "Kloning embrio memakai plasmid bakteri, transfer inti memakai jamur",
        "Kloning transfer inti hanya dapat diterapkan pada tanaman lumut",
        "Kloning embrio menghasilkan spesies berbeda dari kedua induknya"
      ],
      "answer": 1,
      "explanation": "Kloning embrio membelah sel embrio tahap awal menjadi kembar identik; kloning transfer inti memasukkan inti sel somatik ke sel telur yang intinya sudah dibuang (enukleasi)."
    },
    {
      "id": "b8-08",
      "type": "pg",
      "stem": "Proses pembuangan inti sel dari sel telur (ovum) sebelum menerima inti sel somatik dalam teknik kloning hewan disebut...",
      "options": [
        "Aklimatisasi untuk menyesuaikan suhu embrio di tabung",
        "Transpirasi untuk mengeluarkan kelebihan cairan sel telur",
        "Enukleasi agar seluruh kode genetik berasal dari donor inti",
        "Fermentasi untuk menggandakan sitoplasma sel telur muda",
        "Koagulasi untuk menggumpalkan protein kasein sitoplasma"
      ],
      "answer": 2,
      "explanation": "Enukleasi adalah pengangkatan atau perusakan inti sel telur penerima agar DNA inti embrio sepenuhnya berasal dari pendonor sel somatik."
    },
    {
      "id": "b8-09",
      "type": "pg",
      "stem": "Pada teknologi hibridoma, mengapa sel limfosit B penghasil antibodi harus difusikan bersama sel mieloma (kanker)?",
      "options": [
        "Karena sel mieloma mampu berfotosintesis di dalam media cair",
        "Karena sel limfosit B membelah terlalu cepat tanpa kendali",
        "Karena antibodi hanya dapat menempel pada sel tulang rawan",
        "Karena sel limfosit B cepat mati sedangkan mieloma terus membelah",
        "Karena fusi sel mengubah antibodi menjadi hormon insulin murni"
      ],
      "answer": 3,
      "explanation": "Limfosit B menghasilkan antibodi spesifik namun berumur pendek di kultur; sel mieloma membelah terus-menerus. Gabungannya (hibridoma) hidup lama dan terus memproduksi antibodi monoklonal."
    },
    {
      "id": "b8-10",
      "type": "pg",
      "stem": "Manfaat utama antibodi monoklonal dalam dunia kedokteran modern adalah...",
      "options": [
        "Menggantikan seluruh pupuk nitrogen pada lahan sawah luas",
        "Melarutkan bijih tembaga sulfida berkadar rendah di tambang",
        "Menguraikan tumpahan minyak mentah di permukaan laut lepas",
        "Mengembangkan adonan roti manis menjadi dua kali lebih tinggi",
        "Mendeteksi antigen spesifik serta terapi terarah penyakit kanker"
      ],
      "answer": 4,
      "explanation": "Antibodi monoklonal bersifat sangat spesifik mengenali satu jenis antigen sehingga bermanfaat untuk tes diagnostik cepat dan terapi target kanker."
    },
    {
      "id": "b8-11",
      "type": "pg",
      "stem": "Tujuan utama pengembangan teknologi terapi gen dalam bidang kesehatan manusia adalah...",
      "options": [
        "Memperbaiki atau mengganti gen rusak penyebab penyakit genetik",
        "Menghasilkan ribuan bibit pohon pinus seragam dalam botol kaca",
        "Membuat bioplastik mudah urai dari sisa kulit buah dapur",
        "Meningkatkan kandungan gas metana di dalam saluran pencernaan",
        "Mengubah warna buah kedelai menjadi ungu pekat saat panen"
      ],
      "answer": 0,
      "explanation": "Terapi gen bertujuan menyisipkan, memperbaiki, atau mengganti gen cacat di dalam sel pasien guna mengatasi penyakit keturunan atau kelainan genetik."
    },
    {
      "id": "b8-12",
      "type": "pg",
      "stem": "Golden Rice merupakan contoh tanaman transgenik (GMO) yang direkayasa agar mampu menghasilkan kandungan gizi tambahan berupa...",
      "options": [
        "Senyawa plastik PHB tahan panas seratus tiga puluh derajat",
        "Provitamin A atau beta-karoten untuk membantu cegah defisiensi",
        "Hormon insulin manusia murni di dalam batang pohon padi",
        "Enzim renin penggumpal susu sapi menjadi keju padat segar",
        "Antibodi monoklonal penangkal seluruh virus flu burung"
      ],
      "answer": 1,
      "explanation": "Golden Rice (padi emas) disisipi gen penghasil beta-karoten (provitamin A) untuk membantu mengatasi kekurangan vitamin A."
    },
    {
      "id": "b8-13",
      "type": "pg",
      "stem": "Kapas Bt (transgenik) mampu melindungi dirinya sendiri dari serangan larva ulat hama karena tanaman tersebut telah disisipi gen penghasil protein toksin dari...",
      "options": [
        "Ragi Saccharomyces cerevisiae penghasil gas karbon dioksida",
        "Bakteri Rhizobium leguminosarum pengikat nitrogen di akar",
        "Bakteri Bacillus thuringiensis yang selektif pada larva hama",
        "Jamur Penicillium chrysogenum penghasil antibiotik penisilin",
        "Ganggang Chlorella pyrenoidosa penghasil energi biohidrogen"
      ],
      "answer": 2,
      "explanation": "Gen cry dari Bacillus thuringiensis disisipkan ke kapas sehingga tanaman memproduksi sendiri protein Bt yang mematikan larva hama ulat."
    },
    {
      "id": "b8-14",
      "type": "pg",
      "stem": "Mengapa pemakaian insulin hasil DNA rekombinan pada penderita diabetes lebih unggul dibandingkan ekstraksi insulin dari pankreas hewan ternak?",
      "options": [
        "Insulin rekombinan tidak memerlukan kontrol suhu penyimpanan",
        "Bakteri E. coli tidak pernah membutuhkan nutrisi saat tumbuh",
        "Ekstraksi hewan menghasilkan insulin seratus kali lebih murni",
        "Diproduksi cepat, massal, murni, dan minim risiko alergi",
        "Insulin rekombinan hanya dapat bekerja saat tubuh tidur malam"
      ],
      "answer": 3,
      "explanation": "Insulin rekombinan identik dengan insulin manusia, lebih murni, menekan risiko reaksi alergi, serta dapat diproduksi massal dalam bioreaktor."
    },
    {
      "id": "b8-15",
      "type": "pg",
      "stem": "Manakah risiko EKOLOGIS yang paling sering diwaspadai dari penanaman masif tanaman transgenik (GMO) tanpa pengawasan ketat?",
      "options": [
        "Meningkatnya jumlah spesies hutan hujan sepuluh kali lipat",
        "Turunnya seluruh kadar nitrogen bebas di atmosfer bumi",
        "Hilangnya kebutuhan air tanah pada semua pohon di bumi",
        "Berhentinya seluruh proses fotosintesis di permukaan daun",
        "Erosi plasma nutfah dan potensi munculnya gulma super kebal"
      ],
      "answer": 4,
      "explanation": "Dominasi satu varietas transgenik berisiko menggeser varietas lokal (erosi plasma nutfah) dan persilangan liar dapat memicu gulma/hama resisten."
    },
    {
      "id": "b8-16",
      "type": "pg",
      "stem": "Salah satu kekhawatiran KESEHATAN yang wajib diuji secara ketat sebelum produk pangan transgenik (GMO) dilepas ke pasar konsumen adalah...",
      "options": [
        "Potensi munculnya reaksi alergi baru akibat protein asing",
        "Kemampuan buah transgenik menghasilkan gelombang suara bising",
        "Pengurangan total energi matahari yang menyinari kebun",
        "Kemungkinan biji berubah menjadi logam berat di lambung",
        "Pelepasan gas CFC perusak ozon ketika buah dikupas segar"
      ],
      "answer": 0,
      "explanation": "Gen asing yang disisipkan dapat mengode protein baru sehingga wajib diuji keamanan pangan dan potensi alergenitasnya."
    },
    {
      "id": "b8-17",
      "type": "pg",
      "stem": "Mengapa kloning reproduktif pada manusia ditolak secara luas di berbagai negara dalam kajian bioetika bioteknologi?",
      "options": [
        "Karena tidak ada satu pun sel tubuh manusia yang bisa membelah",
        "Melanggar nilai etika, martabat kemanusiaan, dan risiko kelainan",
        "Karena tubuh manusia tidak mampu menerima enzim ligase sama sekali",
        "Karena kloning manusia menurunkan kadar oksigen di atmosfer",
        "Karena sel manusia tidak memiliki kromosom DNA di dalam inti"
      ],
      "answer": 1,
      "explanation": "Kloning reproduktif manusia memicu persoalan bioetika serius menyangkut identitas, martabat manusia, serta risiko medis kelainan perkembangan."
    },
    {
      "id": "b8-18",
      "type": "pg",
      "stem": "Perbedaan fungsi paling utama antara vaksin modern rekombinan dan antibiotik penisilin adalah...",
      "options": [
        "Antibiotik mengobati seluruh virus, vaksin menggumpalkan susu",
        "Vaksin membunuh jamur, antibiotik mengubah DNA tumbuhan",
        "Vaksin melatih sistem imun mencegah, antibiotik basmi bakteri",
        "Vaksin hanya diberikan sesudah sembuh, antibiotik saat sehat",
        "Keduanya sama-sama memotong plasmid di dalam laboratorium"
      ],
      "answer": 2,
      "explanation": "Vaksin merangsang pembentukan kekebalan (pencegahan infeksi virus atau bakteri tertentu), sedangkan antibiotik membunuh atau menghambat bakteri penyebab infeksi."
    },
    {
      "id": "b8-19",
      "type": "pg",
      "stem": "Pada tahap penyisipan DNA rekombinan, proses memasukkan plasmid rekombinan kembali ke dalam sel bakteri inang (misalnya E. coli) disebut...",
      "options": [
        "Sedimentasi karena mengendapkan sel di dasar wadah kaca",
        "Aklimatisasi karena menyesuaikan tanaman ke udara terbuka",
        "Oksidasi karena menambahkan gas belerang ke dalam tangki",
        "Transformasi agar bakteri dapat mengekspresikan gen baru",
        "Enukleasi karena mengosongkan seluruh isi sel telur induk"
      ],
      "answer": 3,
      "explanation": "Transformasi adalah tahap masuknya plasmid rekombinan ke dalam sel bakteri inang agar gen target dapat digandakan dan diekspresikan."
    },
    {
      "id": "b8-20",
      "type": "pg",
      "stem": "Sebuah bioreaktor menumbuhkan 2.000 sel bakteri rekombinan dengan waktu generasi 30 menit. Setelah 2 jam (120 menit), jumlah sel menjadi...",
      "options": [
        "16.000 sel setelah melewati tiga generasi pembelahan biner",
        "4.000 sel karena pertumbuhan terhenti setiap satu jam",
        "8.000 sel setelah melewati dua generasi pembelahan biner",
        "64.000 sel setelah melewati lima generasi pembelahan biner",
        "32.000 sel setelah melewati empat generasi pembelahan biner"
      ],
      "answer": 4,
      "explanation": "n = 120 / 30 = 4 generasi. Jumlah akhir = 2.000 x 2^4 = 2.000 x 16 = 32.000 sel."
    },
    {
      "id": "b8-21",
      "type": "pg",
      "stem": "Mengapa kondisi peralatan dan media agar pada kultur jaringan tumbuhan wajib disterilkan sebelum penanaman eksplan?",
      "options": [
        "Mencegah kontaminasi bakteri atau jamur pesaing yang mematikan",
        "Menghilangkan seluruh unsur hara mineral dari dalam agar",
        "Meningkatkan kecepatan pertumbuhan rumput gulma di botol",
        "Mendorong mutasi genetik acak pada setiap daun yang tumbuh",
        "Membuat hormon tumbuh berhenti bekerja selama tiga bulan"
      ],
      "answer": 0,
      "explanation": "Media agar kaya gula dan nutrisi sehingga bila tidak steril, bakteri dan jamur liar akan tumbuh sangat cepat mengalahkan dan mematikan eksplan."
    },
    {
      "id": "b8-22",
      "type": "pg",
      "stem": "Pernyataan mana yang secara tepat menggambarkan organisme transgenik atau GMO (Genetically Modified Organism)?",
      "options": [
        "Organisme yang tumbuh liar di hutan hujan tanpa campur tangan",
        "Organisme yang DNA-nya disisipi gen dari spesies lain secara terarah",
        "Organisme hasil fermentasi sederhana seperti tempe dan tape",
        "Organisme yang selalu punah setelah satu hari ditanam di tanah",
        "Organisme hasil penyaringan fisik air limbah di bak pasir"
      ],
      "answer": 1,
      "explanation": "Transgenik/GMO adalah organisme yang materi genetiknya telah dimodifikasi melalui penyisipan gen asing agar memiliki sifat unggul tertentu."
    },
    {
      "id": "b8-23",
      "type": "pg",
      "stem": "Dalam proses fusi sel pembuatan antibodi monoklonal, istilah untuk menyatukan dua sel berbeda sehingga memadukan sifat unggul keduanya disebut...",
      "options": [
        "Aklimatisasi untuk melatih bibit muda tahan cahaya luar",
        "Bioleaching dengan memanfaatkan bakteri bijih tembaga",
        "Hibridoma menghasilkan sel abadi penghasil antibodi seragam",
        "Denitrifikasi untuk melepas nitrogen bebas ke atmosfer",
        "Eutrofikasi akibat menumpuknya pupuk fosfat di kolam"
      ],
      "answer": 2,
      "explanation": "Teknologi fusi sel antara limfosit B dan mieloma disebut hibridoma dan menghasilkan antibodi monoklonal."
    },
    {
      "id": "b8-24",
      "type": "pg",
      "stem": "Mengapa rekayasa genetika mampu memindahkan gen manusia (seperti gen insulin) ke dalam bakteri dan bakteri tetap mampu memproduksi protein yang sama?",
      "options": [
        "Karena hormon insulin tidak tersusun dari urutan asam amino",
        "Karena bakteri memiliki paru-paru dan pankreas kecil sendiri",
        "Karena plasmid bakteri menghapus seluruh informasi gen asing",
        "Karena kode genetik DNA bersifat universal bagi makhluk hidup",
        "Karena manusia dan bakteri sama-sama berasal dari tanaman"
      ],
      "answer": 3,
      "explanation": "Kode genetik (kodon DNA) bersifat universal sehingga mesin sintesis protein bakteri dapat membaca instruksi gen insulin manusia."
    },
    {
      "id": "b8-25",
      "type": "pg",
      "stem": "Jika sebuah perusahaan ingin melestarikan satu jenis anggrek langka hampir punah tanpa merusak induk aslinya di alam, teknik paling tepat digunakan adalah...",
      "options": [
        "Menyalurkan limbah pabrik ke tanah sekitar pohon inang",
        "Menyemprotkan pestisida kimia sintetis ke seluruh bunga",
        "Membakar habis habitat asli agar tumbuh lumut kerak baru",
        "Membuat kolam biogas anaerob dari sisa akar anggrek tua",
        "Kultur jaringan dari sedikit jaringan eksplan induk anggrek"
      ],
      "answer": 4,
      "explanation": "Kultur jaringan hanya membutuhkan sedikit jaringan eksplan sehingga mampu memperbanyak spesies langka tanpa merusak induk di habitat aslinya."
    },
    {
      "id": "b8-26",
      "type": "pg",
      "stem": "Salah satu tanda utama keberhasilan tahap awal pembentukan plasmid rekombinan adalah ketika segmen gen target dan plasmid yang telah dipotong oleh enzim restriksi sejenis disambungkan memakai...",
      "options": [
        "Enzim ligase yang menyatukan kembali ikatan tulang DNA",
        "Enzim pepsin yang memecah protein di dalam lambung hewan",
        "Enzim amilase yang memecah pati menjadi molekul glukosa",
        "Enzim katalase yang mengurai hidrogen peroksida di hati",
        "Enzim renin yang menggumpalkan protein kasein susu segar"
      ],
      "answer": 0,
      "explanation": "Enzim ligase berperan menyambungkan ujung potongan DNA asing dan plasmid vektor membentuk molekul DNA rekombinan utuh."
    },
    {
      "id": "b8-27",
      "type": "pg",
      "stem": "Keunggulan vaksin rekombinan (misal hepatitis B) dibandingkan vaksin klasik yang memakai patogen utuh dilemahkan adalah...",
      "options": [
        "Mampu memicu penyakit berat persis seperti patogen ganas",
        "Hanya memuat bagian protein target sehingga lebih aman",
        "Memerlukan bakteri Thiobacillus ferrooxidans untuk melarutkan",
        "Harus dibuat dari tanah gambut asam di hutan tropis",
        "Tidak mampu merangsang sistem imun membentuk antibodi"
      ],
      "answer": 1,
      "explanation": "Vaksin rekombinan mengekspresikan protein antigen tertentu saja tanpa membawa keseluruhan patogen hidup sehingga risiko efek samping lebih rendah."
    },
    {
      "id": "b8-28",
      "type": "pg",
      "stem": "Tindakan petani yang terus menanam satu varietas jagung transgenik unggul sambil meninggalkan seluruh benih jagung lokal asli berpotensi menimbulkan dampak negatif berupa...",
      "options": [
        "Terbentuknya hutan hujan tropis baru di bekas kebun jagung",
        "Menurunnya populasi lebah akibat kelebihan produksi vitamin",
        "Berkurangnya keragaman plasma nutfah varietas lokal asli",
        "Hilangnya kebutuhan jagung terhadap unsur air dan cahaya",
        "Meningkatnya keanekaragaman gen jagung di tingkat nasional"
      ],
      "answer": 2,
      "explanation": "Ketergantungan penuh pada satu varietas unggul menyebabkan varietas lokal punah tergeser sehingga terjadi erosi plasma nutfah."
    },
    {
      "id": "b8-29",
      "type": "pg",
      "stem": "Pada diagram kultur jaringan anggrek, fase sebelum terbentuknya bibit planlet lengkap yang menyerupai struktur embrio kecil disebut...",
      "options": [
        "Lindi hasil rembesan air hujan di tempat sampah akhir",
        "Whey hasil pemisahan cairan dadih susu sapi murni",
        "Hibridoma hasil fusi sel kanker dan sel darah putih",
        "PLB atau Protocorm-Like Bodies sebelum tumbuh jadi planlet",
        "Sludge hasil endapan lumpur aktif di bak IPAL pabrik"
      ],
      "answer": 3,
      "explanation": "Sesuai slide kultur jaringan anggrek, urutan fasenya adalah eksplan -> kalus -> PLB (Protocorm-Like Bodies) -> planlet."
    },
    {
      "id": "b8-30",
      "type": "pg",
      "stem": "Dalam perbandingan dampak positif dan negatif bioteknologi modern, pasangan pernyataan yang akurat adalah...",
      "options": [
        "Keduanya sama-sama melarang pembuatan vaksin dan obat baru",
        "Positif gulma super kebal, negatif mengatasi kekurangan gizi",
        "Positif memicu alergi baru, negatif memproduksi insulin murah",
        "Positif erosi plasma nutfah, negatif melestarikan spesies langka",
        "Positif obat dan bibit unggul, negatif risiko alergi dan etika"
      ],
      "answer": 4,
      "explanation": "Dampak positif mencakup ketersediaan obat/vaksin dan bibit unggul; dampak negatif meliputi risiko alergi, erosi plasma nutfah, dan isu bioetika."
    },
    {
      "id": "b8-31",
      "type": "pg",
      "stem": "Apa alasan para ahli menyarankan pelabelan jelas pada produk pangan yang mengandung bahan transgenik (GMO) di supermarket?",
      "options": [
        "Memberi hak informasi konsumen serta kewaspadaan alergi",
        "Mempercepat penguraian plastik pembungkus makanan kering",
        "Mengubah rasa buah segar menjadi asam seperti yoghurt baru",
        "Mengurangi kebutuhan air bersih dalam proses pengolahan pabrik",
        "Menyembunyikan jenis tanaman yang digunakan produsen besar"
      ],
      "answer": 0,
      "explanation": "Pelabelan mendukung transparansi, hak pilihan konsumen, serta membantu individu yang memiliki riwayat alergi protein tertentu."
    },
    {
      "id": "b8-32",
      "type": "pg",
      "stem": "Dari keempat teknik berikut, manakah yang secara khusus dirancang untuk memperbanyak satu jenis protein antibodi identik dalam jumlah besar guna diagnosis penyakit?",
      "options": [
        "Fermentasi anaerob kotoran ternak memakai Methanobacterium",
        "Teknologi hibridoma penghasil antibodi monoklonal spesifik",
        "Pengomposan limbah sayuran pasar di lahan terbuka warga",
        "Kultur jaringan meristem pada botol agar berisi hormon",
        "Bioleaching bijih tembaga memakai Thiobacillus ferrooxidans"
      ],
      "answer": 1,
      "explanation": "Hibridoma menghasilkan antibodi monoklonal yang seragam dan sangat spesifik untuk diagnosis maupun terapi penyakit."
    },
    {
      "id": "b8-33",
      "type": "pgk",
      "stem": "Identifikasi teknik-teknik yang termasuk ke dalam BIOTEKNOLOGI MODERN:",
      "options": [
        "Pembuatan tempe tradisional memakai jamur Rhizopus",
        "Fusi sel hibridoma penghasil antibodi monoklonal",
        "Teknologi plasmid atau DNA rekombinan (misal insulin)",
        "Kultur jaringan tumbuhan berbasis totipotensi sel"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Pembuatan tempe adalah contoh klasik bioteknologi konvensional."
    },
    {
      "id": "b8-34",
      "type": "pgk",
      "stem": "Tahapan berurutan dalam KULTUR JARINGAN tumbuhan yang tepat meliputi...",
      "options": [
        "Pengambilan eksplan dari jaringan muda steril",
        "Penggabungan sel limfosit B dengan sel kanker mieloma",
        "Pembentukan planlet lengkap diikuti aklimatisasi ke tanah",
        "Pembentukan kalus dan PLB atau tunas pada media agar"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Penggabungan limfosit B dan sel mieloma adalah tahapan teknologi hibridoma, bukan kultur jaringan."
    },
    {
      "id": "b8-35",
      "type": "pgk",
      "stem": "Pernyataan yang BENAR mengenai teknologi DNA REKOMBINAN untuk produksi insulin:",
      "options": [
        "Enzim ligase menyambungkan gen insulin ke plasmid bakteri",
        "Enzim restriksi memotong DNA pada urutan basa tertentu",
        "Enzim renin digunakan untuk memotong rantai DNA pankreas",
        "Plasmid rekombinan dimasukkan ke bakteri inang seperti E. coli"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Enzim renin berfungsi menggumpalkan kasein susu pada pembuatan keju, bukan memotong DNA."
    },
    {
      "id": "b8-36",
      "type": "pgk",
      "stem": "Manakah fakta akurat mengenai proses KLONING HEWAN (contoh: Domba Dolly)?",
      "options": [
        "Sifat genetik inti anakan identik dengan pendonor inti sel",
        "Enukleasi adalah pengangkatan inti sel dari ovum penerima",
        "Menggunakan teknik transfer inti sel somatik ke sel telur enukleasi",
        "Sifat genetik inti anakan selalu berasal dari induk pengganti rahim"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Induk pengganti hanya berperan mengandung dan melahirkan; DNA inti berasal dari pendonor inti sel somatik."
    },
    {
      "id": "b8-37",
      "type": "pgk",
      "stem": "Pilih manfaat atau contoh penerapan positif bioteknologi modern:",
      "options": [
        "Peningkatan erosi plasma nutfah akibat hilangnya varietas lokal",
        "Vaksin rekombinan yang lebih aman tanpa patogen hidup utuh",
        "Golden Rice kaya provitamin A untuk membantu atasi defisiensi gizi",
        "Kapas Bt yang tahan serangan larva ulat hama tertentu"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Erosi plasma nutfah adalah dampak negatif bioteknologi modern, bukan manfaat positif."
    },
    {
      "id": "b8-38",
      "type": "pgk",
      "stem": "Risiko dan persoalan bioetika yang perlu diawasi dalam bioteknologi modern adalah...",
      "options": [
        "Munculnya gulma super atau resistensi hama di pertanian",
        "Penyempitan keanekaragaman hayati atau erosi plasma nutfah",
        "Potensi reaksi alergi baru pada pangan hasil rekayasa genetika",
        "Bertambahnya produksi oksigen alami dari hutan tropis lindung"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Peningkatan produksi oksigen hutan tropis adalah proses alami positif, bukan risiko bioteknologi."
    },
    {
      "id": "b8-39",
      "type": "pgk",
      "stem": "Pernyataan yang tepat tentang HIBRIDOMA dan ANTIBODI MONOKLONAL:",
      "options": [
        "Menggabungkan sel limfosit B dan sel mieloma (kanker)",
        "Menghasilkan sel hibrid yang mampu membelah cepat terus-menerus",
        "Antibodi monoklonal sangat spesifik mengenali satu jenis antigen",
        "Sel hibridoma ditanam langsung di media tanah kebun terbuka"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Sel hibridoma dikulturkan dalam medium laboratorium steril, bukan di tanah kebun."
    },
    {
      "id": "b8-40",
      "type": "pgk",
      "stem": "Keunggulan kultur jaringan dalam bidang pertanian dan konservasi adalah...",
      "options": [
        "Membantu memperbanyak tanaman langka bebas penyakit",
        "Tidak tergantung pada musim untuk perbanyakan tanaman",
        "Membutuhkan biji hasil penyerbukan silang acak setiap panen",
        "Menghasilkan bibit dalam jumlah besar dan seragam"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Kultur jaringan adalah perbanyakan vegetatif dari eksplan sehingga tidak bergantung pada biji hasil penyerbukan."
    },
    {
      "id": "b8-41",
      "type": "pgk",
      "stem": "Perbedaan konsep antara TERAPI GEN dan VAKSINASI meliputi...",
      "options": [
        "Terapi gen memperbaiki atau mengganti gen cacat penyebab penyakit",
        "Vaksinasi melatih sistem imun mengenali antigen patogen",
        "Vaksinasi mengganti seluruh kromosom tubuh manusia menjadi plasmid",
        "Keduanya memanfaatkan kemajuan ilmu biologi molekuler modern"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Vaksinasi tidak mengganti kromosom tubuh menjadi plasmid."
    },
    {
      "id": "b8-42",
      "type": "pgk",
      "stem": "Alasan mengapa kode genetik DNA rekombinan dapat bekerja lintas spesies adalah...",
      "options": [
        "Kode genetik (kodon) bersifat universal bagi hampir semua makhluk hidup",
        "Struktur dasar DNA tersusun atas basa nukleotida yang serupa",
        "Bakteri selalu membakar gen asing menjadi air dan gas nitrogen",
        "Plasmid bakteri mampu digandakan cepat saat bakteri membelah"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Bakteri tidak membakar gen asing, melainkan mengekspresikannya menggunakan mesin sintesis proteinnya."
    },
    {
      "id": "b8-43",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah mengenai kultur jaringan tumbuhan:",
      "statements": [
        {
          "text": "Totipotensi adalah kemampuan sel tumbuhan berkembang menjadi individu utuh.",
          "answer": true
        },
        {
          "text": "Tahap aklimatisasi dilakukan sebelum eksplan pertama kali diambil dari induk.",
          "answer": false
        },
        {
          "text": "Botol media kultur jaringan harus dijaga steril untuk mencegah kontaminasi.",
          "answer": true
        }
      ],
      "explanation": "Aklimatisasi adalah tahap terakhir setelah planlet lengkap terbentuk, untuk adaptasi ke lingkungan luar."
    },
    {
      "id": "b8-44",
      "type": "pgkbs",
      "stem": "Evaluasi pernyataan tentang enzim dalam DNA rekombinan:",
      "statements": [
        {
          "text": "Enzim restriksi berfungsi memotong DNA pada urutan basa spesifik.",
          "answer": true
        },
        {
          "text": "Enzim ligase berfungsi menyambungkan potongan DNA asing ke plasmid.",
          "answer": true
        },
        {
          "text": "Plasmid adalah rantai lemak yang ditemukan di luar dinding sel tumbuhan.",
          "answer": false
        }
      ],
      "explanation": "Plasmid adalah cincin DNA kecil di luar kromosom utama sel bakteri."
    },
    {
      "id": "b8-45",
      "type": "pgkbs",
      "stem": "Periksa pernyataan mengenai kloning Domba Dolly:",
      "statements": [
        {
          "text": "Enukleasi dilakukan untuk mengeluarkan inti sel dari ovum penerima.",
          "answer": true
        },
        {
          "text": "Sifat genetik inti Dolly identik dengan pendonor inti sel somatik.",
          "answer": true
        },
        {
          "text": "Kloning reproduktif manusia diterima bebas tanpa persoalan bioetika.",
          "answer": false
        }
      ],
      "explanation": "Kloning reproduktif manusia ditolak luas karena persoalan bioetika dan risiko medis."
    },
    {
      "id": "b8-46",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah terkait hibridoma dan antibodi monoklonal:",
      "statements": [
        {
          "text": "Sel hibridoma dibentuk dari penggabungan limfosit B dan sel mieloma.",
          "answer": true
        },
        {
          "text": "Antibodi monoklonal digunakan untuk diagnosis spesifik maupun terapi kanker.",
          "answer": true
        },
        {
          "text": "Limfosit B tanpa fusi sel mieloma mampu hidup abadi dan membelah cepat di cawan.",
          "answer": false
        }
      ],
      "explanation": "Limfosit B berumur pendek di kultur; kemampuan membelah abadi berasal dari sel mieloma."
    },
    {
      "id": "b8-47",
      "type": "pgkbs",
      "stem": "Nilai kebenaran pernyataan terkait tanaman transgenik (GMO):",
      "statements": [
        {
          "text": "Golden Rice direkayasa untuk meningkatkan kandungan provitamin A.",
          "answer": true
        },
        {
          "text": "Kapas Bt membawa gen toksin dari Bacillus thuringiensis untuk tahan hama ulat.",
          "answer": true
        },
        {
          "text": "Pangan transgenik tidak memerlukan pengujian keamanan maupun alergi.",
          "answer": false
        }
      ],
      "explanation": "Seluruh produk pangan transgenik wajib melalui pengujian ketat terkait keamanan pangan dan potensi alergen."
    },
    {
      "id": "b8-48",
      "type": "pgkbs",
      "stem": "Evaluasi setiap pernyataan mengenai dampak bioteknologi modern:",
      "statements": [
        {
          "text": "Erosi plasma nutfah dapat terjadi jika varietas lokal tergeser satu kultivar unggul.",
          "answer": true
        },
        {
          "text": "Insulin hasil rekayasa genetika lebih berisiko memicu alergi daripada ekstrak hewan.",
          "answer": false
        },
        {
          "text": "Kultur jaringan membantu konservasi tanaman langka dengan sedikit eksplan.",
          "answer": true
        }
      ],
      "explanation": "Insulin rekombinan identik dengan insulin manusia sehingga justru meminimalkan risiko alergi."
    },
    {
      "id": "b8-49",
      "type": "pgkbs",
      "stem": "Periksa pernyataan mengenai pertumbuhan bakteri rekombinan:",
      "statements": [
        {
          "text": "Pembelahan biner bakteri mengikuti pola pertumbuhan eksponensial 2 pangkat n.",
          "answer": true
        },
        {
          "text": "Jika waktu generasi 20 menit, dalam 1 jam (60 menit) terjadi 3 kali pembelahan.",
          "answer": true
        },
        {
          "text": "Proses masuknya plasmid rekombinan ke sel bakteri disebut aklimatisasi.",
          "answer": false
        }
      ],
      "explanation": "Masuknya plasmid rekombinan ke bakteri disebut transformasi, bukan aklimatisasi."
    },
    {
      "id": "b8-50",
      "type": "pgkbs",
      "stem": "Tentukan status Benar atau Salah mengenai terapi gen dan vaksin:",
      "statements": [
        {
          "text": "Terapi gen bertujuan memperbaiki atau mengganti gen cacat penyebab penyakit.",
          "answer": true
        },
        {
          "text": "Vaksin rekombinan merangsang sistem imun menggunakan komponen antigen tertentu.",
          "answer": true
        },
        {
          "text": "Antibiotik penisilin bekerja dengan cara mengubah susunan DNA virus influenza.",
          "answer": false
        }
      ],
      "explanation": "Antibiotik hanya efektif terhadap bakteri, bukan virus seperti influenza."
    }
  ]
};
  root.RBKX_QUESTIONS = root.RBKX_QUESTIONS || {};
  root.RBKX_QUESTIONS["bab8"] = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
