/* Bank soal Bab 3 (50 soal bank + 5 kuis mini HOTS, kunci sudah diseimbangkan). */
(function (root) {
  const data = {
  "mini": [
    {
      "id": "m3-1",
      "type": "pg",
      "stem": "Seorang petani menanam kedelai berselang-seling dengan padi untuk menghemat pupuk nitrogen. Akar tanaman kedelai memiliki bintil yang dihuni bakteri khusus pengikat gas N2 langsung dari udara. Bakteri yang dimaksud adalah...",
      "options": [
        "Rhizobium yang bersimbiosis pada bintil akar tanaman legum",
        "Clostridium yang hanya hidup bebas di dasar danau anaerob",
        "Nitrobacter yang mengoksidasi nitrit menjadi ion nitrat tanah",
        "Pseudomonas yang mengubah nitrat menjadi gas nitrogen bebas",
        "Nitrosomonas yang mengubah amonia menjadi ion nitrit beracun"
      ],
      "answer": 0,
      "explanation": "Rhizobium bersimbiosis pada bintil akar Leguminosae (seperti kedelai atau kacang tanah) untuk memfiksasi N2 bebas dari udara menjadi amonia/amonium yang menyuburkan tanah."
    },
    {
      "id": "m3-2",
      "type": "pg",
      "stem": "Dua lahan seluas satu hektare menerima hujan deras 500 m3. Lahan A berhutan menyerap 60% ke tanah dan menguapkan 15%, sedangkan lahan B berbeton menyerap 10% dan menguapkan 5%. Selisih air run off antara lahan B dan lahan A adalah...",
      "options": [
        "425 m3 lebih tinggi pada lahan A karena akar menahan limpasan",
        "300 m3 lebih tinggi pada lahan B akibat turunnya resapan tanah",
        "125 m3 lebih tinggi pada lahan A yang ditutupi pohon rindang",
        "250 m3 lebih tinggi pada lahan B karena tidak ada infiltrasi",
        "75 m3 lebih rendah pada lahan B akibat penguapan aspal panas"
      ],
      "answer": 1,
      "explanation": "Run off lahan A = (100% - 75%) x 500 = 125 m3. Run off lahan B = (100% - 15%) x 500 = 425 m3. Selisihnya = 425 - 125 = 300 m3 lebih tinggi di lahan B."
    },
    {
      "id": "m3-3",
      "type": "pg",
      "stem": "Mengapa ketersediaan unsur fosfor bagi pertanian sering menjadi jauh lebih terbatas dan lambat pulih dibandingkan unsur nitrogen maupun karbon di atmosfer?",
      "options": [
        "Fosfor hanya dihasilkan dari letusan gunung api aktif tahunan",
        "Fosfor mudah menguap menjadi gas di lapisan ozon teratas",
        "Daur fosfor tidak memiliki fase gas atmosfer dan lambat di batuan",
        "Bakteri Rhizobium menghancurkan cadangan fosfat setiap kemarau",
        "Seluruh tanaman hijau menolak menyerap ion fosfat anorganik"
      ],
      "answer": 2,
      "explanation": "Berbeda dari nitrogen dan karbon, daur fosfor adalah daur sedimen yang tidak melewati fase gas atmosfer. Sumber utamanya pelapukan batuan dan sebagian besar terbawa ke laut mengendap sebagai sedimen."
    },
    {
      "id": "m3-4",
      "type": "pg",
      "stem": "Kawasan industri yang membakar batu bara berkadar belerang tinggi memicu hujan asam di ladang sekitarnya hingga pH tanah merosot tajam. Senyawa yang paling berperan membentuk hujan asam tersebut adalah...",
      "options": [
        "Gas O2 murni yang bereaksi dengan garam laut di permukaan",
        "Gas N2 bebas yang mengendap langsung tanpa bantuan air hujan",
        "Uap air bersih yang tidak tercampur emisi cerobong pabrik",
        "Gas SO2 yang teroksidasi di udara membentuk asam sulfat",
        "Ion PO4 yang menguap dari permukaan batuan kapur pegunungan"
      ],
      "answer": 3,
      "explanation": "Pembakaran bahan bakar fosil dan aktivitas industri melepas SO2. Di atmosfer SO2 bereaksi dengan oksigen dan air membentuk asam sulfat (H2SO4) yang jatuh sebagai hujan asam (SO4^2-)."
    },
    {
      "id": "m3-5",
      "type": "pg",
      "stem": "Pada lahan sawah yang terus tergenang dan sangat miskin oksigen, petani mendapati efisiensi pupuk nitrat menurun tajam akibat nitrogen kembali terlepas ke udara sebagai gas N2. Proses ini dilakukan bakteri anaerob bernama...",
      "options": [
        "Nitrobacter yang menyempurnakan pembentukan ion nitrat tanah",
        "Nitrosococcus melalui proses oksidasi amonia menjadi nitrit",
        "Anabaena yang hidup mengapung di permukaan kolam persawahan",
        "Azotobacter yang memfiksasi nitrogen pada tanah kaya oksigen",
        "Pseudomonas melalui proses denitrifikasi dalam kondisi anaerob"
      ],
      "answer": 4,
      "explanation": "Denitrifikasi adalah pengubahan nitrat (NO3-) kembali menjadi gas N2 bebas oleh bakteri anaerob seperti Pseudomonas pada tanah miskin oksigen."
    }
  ],
  "bank": [
    {
      "id": "b3-01",
      "type": "pg",
      "stem": "Motor penggerak utama yang membuat seluruh proses siklus hidrologi terus berlangsung dari laut ke atmosfer lalu kembali ke daratan adalah...",
      "options": [
        "Pemanasan air oleh sinar matahari sehingga terjadi penguapan",
        "Pengendapan fosfat organik oleh cacing tanah di lapisan humus",
        "Pelepasan gas nitrogen bebas oleh bakteri di dasar perairan",
        "Tekanan gas karbon dioksida dari hasil pembakaran hutan kota",
        "Gaya gesek akar pohon terhadap lapisan batuan di bawah tanah"
      ],
      "answer": 0,
      "explanation": "Pemanasan sinar matahari menguapkan air (evaporasi dan transpirasi) yang memicu naiknya uap air ke atmosfer sehingga siklus hidrologi terus berputar."
    },
    {
      "id": "b3-02",
      "type": "pg",
      "stem": "Penguapan air ke udara dalam daur hidrologi tidak hanya berasal dari laut dan sungai, melainkan juga dari permukaan daun tumbuhan serta tubuh hewan. Istilah khusus proses tersebut adalah...",
      "options": [
        "Sedimentasi yang mengendapkan lumpur di muara sungai",
        "Transpirasi sebagai pelepasan uap air dari makhluk hidup",
        "Kondensasi yang menyatukan uap air menjadi awan hujan",
        "Presipitasi yang menjatuhkan titik air ke atas permukaan",
        "Infiltrasi yang menembus celah pori batuan bawah permukaan"
      ],
      "answer": 1,
      "explanation": "Evaporasi adalah penguapan dari permukaan air/tanah, sedangkan transpirasi adalah penguapan uap air dari makhluk hidup (tumbuhan, hewan, dan manusia)."
    },
    {
      "id": "b3-03",
      "type": "pg",
      "stem": "Setelah uap air mencapai ketinggian tertentu dan suhunya mendingin hingga jenuh, uap berubah menjadi titik-titik air membentuk awan. Tahapan daur air tersebut dinamakan...",
      "options": [
        "Amonifikasi karena dekomposer melepaskan uap air hangat",
        "Evaporasi karena air menyerap panas terik di lautan luas",
        "Kondensasi karena uap air mengembun menjadi awan jenuh",
        "Perkolasi karena cairan menembus lapisan pasir di pantai",
        "Run off karena aliran air bergerak cepat ke daerah lembah"
      ],
      "answer": 2,
      "explanation": "Kondensasi adalah perubahan uap air di atmosfer menjadi titik-titik air membentuk awan. Bila awan jenuh, air jatuh sebagai presipitasi."
    },
    {
      "id": "b3-04",
      "type": "pg",
      "stem": "Sebagian air hujan turun ke daratan berupa salju, kabut, atau hujan deras lalu masuk perlahan melewati pori-pori tanah menuju muka air tanah. Proses peresapan tersebut disebut...",
      "options": [
        "Transpirasi karena air langsung keluar kembali lewat stomata",
        "Mineralisasi karena batuan larut menjadi senyawa fosfat",
        "Evaporasi karena air menghilang menjadi gas sebelum jatuh",
        "Infiltrasi atau perkolasi melalui pori tanah dan batuan",
        "Denitrifikasi karena air melepaskan nitrogen bebas ke udara"
      ],
      "answer": 3,
      "explanation": "Infiltrasi atau perkolasi adalah peresapan air ke dalam pori tanah dan batuan menuju sistem air tanah."
    },
    {
      "id": "b3-05",
      "type": "pg",
      "stem": "Berdasarkan catatan hidrologi, kondisi lahan manakah yang menghasilkan aliran air permukaan (run off) paling besar saat terjadi hujan lebat?",
      "options": [
        "Lahan gambut basah yang ditumbuhi tanaman rawa lebat",
        "Padang rumput berakar serabut yang menjaga pori tanah",
        "Hutan hujan berkanopi rapat dengan lapisan humus tebal",
        "Taman resapan berpasir yang dilengkapi lubang biopori aktif",
        "Permukaan tanah padat berpori sedikit dan sangat landai"
      ],
      "answer": 4,
      "explanation": "Apabila tanah tidak mampu melakukan infiltrasi akibat sedikit pori-pori atau sudah jenuh, air langsung mengalir di permukaan sebagai run off kembali ke sungai atau laut."
    },
    {
      "id": "b3-06",
      "type": "pg",
      "stem": "Kadar gas CO2 di atmosfer terus merangkak naik di kawasan perkotaan padat. Manakah kelompok aktivitas berikut yang seluruhnya merupakan sumber pelepas CO2 ke udara?",
      "options": [
        "Respirasi, erupsi vulkanik, pembakaran batu bara, dan asap pabrik",
        "Fotosintesis daun, pengendapan kerang kapur, dan hujan es",
        "Kerja bakteri Rhizobium, Nitrobacter, dan ganggang hijau-biru",
        "Asimilasi nitrat, pelapukan fosfat, dan pembentukan humus",
        "Fiksasi nitrogen, transpirasi stomata, dan infiltrasi hujan"
      ],
      "answer": 0,
      "explanation": "CO2 dilepas oleh respirasi makhluk hidup, letusan gunung berapi, pembakaran bahan bakar fosil (batu bara), serta emisi asap pabrik."
    },
    {
      "id": "b3-07",
      "type": "pg",
      "stem": "Peran paling utama tumbuhan hijau serta fitoplankton dalam menjaga keseimbangan daur karbon dan oksigen di bumi adalah...",
      "options": [
        "Melepaskan gas karbon dioksida selama proses penguraian kayu",
        "Menyerap CO2 untuk fotosintesis dan melepaskan gas oksigen",
        "Menghentikan seluruh proses respirasi seluler hewan darat",
        "Membakar sisa batu bara menjadi senyawa protein di akar",
        "Mengubah gas oksigen bebas menjadi batuan kapur di daratan"
      ],
      "answer": 1,
      "explanation": "Fotosintesis menyerap CO2 dari udara atau air untuk membentuk bahan organik dan menghasilkan O2 bagi respirasi organisme."
    },
    {
      "id": "b3-08",
      "type": "pg",
      "stem": "Jasad hewan dan tumbuhan purba yang tertimbun jutaan tahun di dalam kerak bumi mengalami tekanan dan panas hingga membentuk bahan bakar fosil seperti batu bara. Dampak pembakaran batu bara terhadap daur karbon adalah...",
      "options": [
        "Mengurangi kandungan karbon dioksida udara secara drastis",
        "Mempercepat penyerapan fosfat oleh akar tumbuhan legum",
        "Melepaskan kembali karbon tersimpan ke udara sebagai CO2",
        "Mengubah karbon atmosfer langsung menjadi air tanah bersih",
        "Menghilangkan kebutuhan tumbuhan terhadap sinar matahari"
      ],
      "answer": 2,
      "explanation": "Batu bara merupakan cadangan karbon jangka panjang. Membakarnya kembali sebagai bahan bakar melepaskan CO2 dalam jumlah besar ke atmosfer."
    },
    {
      "id": "b3-09",
      "type": "pg",
      "stem": "Di udara bebas terdapat sekitar 78,09% gas nitrogen, tetapi tanaman jagung tidak dapat langsung menghirupnya lewat daun untuk membuat protein. Penyebab utamanya adalah...",
      "options": [
        "Gas nitrogen beracun bagi seluruh jaringan hijau di daratan",
        "Tumbuhan tidak membutuhkan unsur nitrogen dalam sel hidupnya",
        "Daun tanaman jagung tidak memiliki stomata untuk pertukaran gas",
        "Ikatan molekul gas N2 sangat stabil sehingga sulit bereaksi",
        "Nitrogen hanya dapat ditemukan di lapisan dasar laut dalam"
      ],
      "answer": 3,
      "explanation": "Ikatan rangkap tiga pada molekul gas N2 sangat stabil sehingga sulit berinteraksi secara langsung. Harus difiksasi dulu oleh bakteri atau energi petir menjadi amonia atau nitrat."
    },
    {
      "id": "b3-10",
      "type": "pg",
      "stem": "Selain melalui aktivitas bakteri, nitrogen bebas di atmosfer juga dapat terikat secara abiotik menjadi senyawa nitrat yang turun bersama air hujan. Agen abiotik yang dimaksud adalah...",
      "options": [
        "Tiupan angin sepoi-sepoi di pesisir pantai berpasir",
        "Tekanan arus sungai saat membawa lumpur ke muara",
        "Cahaya bulan purnama yang menyinari padang rumput",
        "Hembusan uap air hangat dari atas permukaan danau",
        "Energi loncatan listrik kilat atau petir di atmosfer"
      ],
      "answer": 4,
      "explanation": "Energi tinggi dari kilat atau petir membantu nitrogen bebas bereaksi dengan hidrogen dan oksigen di udara sehingga membentuk nitrat."
    },
    {
      "id": "b3-11",
      "type": "pg",
      "stem": "Pasangan bakteri tanah bebas yang mampu mengikat gas nitrogen langsung dari udara, beserta sifat kebutuhan oksigennya yang benar, adalah...",
      "options": [
        "Azotobacter bersifat aerob dan Clostridium bersifat anaerob",
        "Nitrosococcus bersifat anaerob dan Nitrobacter anaerob",
        "Nitrobacter bersifat aerob dan Rhizobium bersifat anaerob",
        "Pseudomonas bersifat aerob dan Clostridium bersifat aerob",
        "Nitrosomonas bersifat anaerob dan Azotobacter anaerob"
      ],
      "answer": 0,
      "explanation": "Sesuai catatan daur nitrogen: bakteri tanah bebas pengikat N2 adalah Azotobacter sp. (aerob) dan Clostridium sp. (anaerob)."
    },
    {
      "id": "b3-12",
      "type": "pg",
      "stem": "Kelompok ganggang hijau-biru (Cyanobacteria) yang mampu menambat nitrogen bebas dari udara di lahan sawah basah adalah...",
      "options": [
        "Nitrosomonas dan Nitrobacter yang hidup di akar jagung",
        "Nostoc dan Anabaena yang hidup di lingkungan perairan",
        "Pseudomonas dan Escherichia coli di saluran pencernaan",
        "Rhizobium dan Azotobacter di dalam bongkahan batu kapur",
        "Jamur saprofit dan cacing tanah di tumpukan daun kering"
      ],
      "answer": 1,
      "explanation": "Nostoc sp. dan Anabaena sp. adalah contoh ganggang hijau-biru (Cyanobacteria) yang mampu memfiksasi gas nitrogen bebas."
    },
    {
      "id": "b3-13",
      "type": "pg",
      "stem": "Ketika bangkai hewan dan sisa urine terurai oleh bakteri dan jamur menjadi amonia (NH3) atau amonium (NH4+), tahapan daur nitrogen tersebut dinamakan...",
      "options": [
        "Nitrifikasi karena langsung menghasilkan ion nitrat tanah",
        "Asimilasi karena diserap langsung oleh stomata daun padi",
        "Amonifikasi sebagai penguraian senyawa nitrogen organik",
        "Denitrifikasi karena mengembalikan gas nitrogen ke udara",
        "Fiksasi karena menangkap gas N2 murni dari atmosfer bebas"
      ],
      "answer": 2,
      "explanation": "Amonifikasi adalah proses penguraian sisa organisme mati dan hasil ekskresi (urine) oleh dekomposer menjadi amonia atau amonium."
    },
    {
      "id": "b3-14",
      "type": "pg",
      "stem": "Perhatikan dua langkah oksidasi dalam nitrifikasi:\nLangkah 1: NH3 / NH4+ -> NO2-\nLangkah 2: NO2- -> NO3-\nPasangan bakteri yang menjalankan Langkah 1 dan Langkah 2 secara berurutan adalah...",
      "options": [
        "Anabaena pada langkah pertama dan Pseudomonas pada langkah kedua",
        "Pseudomonas pada langkah pertama dan Rhizobium pada langkah kedua",
        "Nitrobacter pada langkah pertama dan Nitrosomonas pada langkah kedua",
        "Nitrosomonas pada langkah pertama dan Nitrobacter pada langkah kedua",
        "Azotobacter pada langkah pertama dan Clostridium pada langkah kedua"
      ],
      "answer": 3,
      "explanation": "Nitritasi (amonia -> nitrit) dilakukan oleh Nitrosomonas atau Nitrosococcus. Nitratasi (nitrit -> nitrat) dilakukan oleh Nitrobacter."
    },
    {
      "id": "b3-15",
      "type": "pg",
      "stem": "Tahap ketika akar tanaman menyerap ion nitrat (NO3-) atau amonium (NH4+) dari tanah lalu memakainya untuk membangun asam amino dan protein tubuh tumbuhan disebut...",
      "options": [
        "Presipitasi sebagai jatuhnya senyawa nitrat bersama salju",
        "Kondensasi sebagai pengembunan gas amonia menjadi awan",
        "Amonifikasi sebagai penguraian bangkai hewan di dasar tanah",
        "Denitrifikasi sebagai pelepasan gas nitrogen bebas ke udara",
        "Asimilasi sebagai penyerapan nitrogen anorganik oleh tumbuhan"
      ],
      "answer": 4,
      "explanation": "Asimilasi adalah penyerapan nitrat atau amonium dari tanah oleh akar tumbuhan untuk membentuk senyawa organik berupa asam amino dan protein."
    },
    {
      "id": "b3-16",
      "type": "pg",
      "stem": "Urutan paling tepat perpindahan unsur nitrogen dari dalam tanah menuju tubuh hewan karnivora melalui sistem ekologi adalah...",
      "options": [
        "Nitrat diserap tumbuhan jadi protein lalu dimakan herbivora dan karnivora",
        "Gas N2 langsung dihirup karnivora lalu diubah menjadi nitrat di otot",
        "Amonia dimakan langsung oleh karnivora tanpa melewati akar tumbuhan",
        "Protein hewan diubah menjadi petir lalu diserap langsung oleh awan hujan",
        "Nitrit menguap ke udara lalu diikat kembali oleh tulang hewan predator"
      ],
      "answer": 0,
      "explanation": "Tumbuhan menyerap nitrat/amonium untuk menyusun protein, lalu protein berpindah ke herbivora saat memakan tumbuhan dan berlanjut ke karnivora."
    },
    {
      "id": "b3-17",
      "type": "pg",
      "stem": "Pada daur sulfur, bau busuk menyerupai telur busuk di sekitar rawa atau bangkai organisme yang sedang diurai bakteri disebabkan oleh pelepasan gas...",
      "options": [
        "Gas oksigen murni hasil fotosintesis ganggang hijau rawa",
        "Gas hidrogen sulfida hasil penguraian bahan organik mati",
        "Gas nitrogen bebas hasil kerja bakteri pada bintil akar",
        "Gas neon stabil hasil pelapukan batuan granit di pegunungan",
        "Gas uap air bersih hasil penguapan permukaan tanah basah"
      ],
      "answer": 1,
      "explanation": "Bangkai hewan dan tumbuhan yang diurai bakteri dan jamur pengurai menghasilkan gas berbau busuk hidrogen sulfida (H2S)."
    },
    {
      "id": "b3-18",
      "type": "pg",
      "stem": "Bentuk senyawa sulfur (belerang) terlarut di dalam tanah yang paling umum diserap oleh akar tumbuhan untuk menyusun protein adalah...",
      "options": [
        "Asam sulfat pekat yang menghancurkan seluruh sel rambut akar",
        "Gas metana berbau tajam hasil fermentasi limbah domestik",
        "Ion sulfat terlarut yang berasal dari oksidasi senyawa sulfur",
        "Batu belerang padat yang masuk utuh lewat pori akar serabut",
        "Gas sulfur murni yang langsung menempel di ujung daun muda"
      ],
      "answer": 2,
      "explanation": "Tumbuhan menyerap sulfur dari dalam tanah dalam bentuk ion sulfat (SO4^2-) lewat akar lalu menggunakannya untuk menyusun asam amino dan protein."
    },
    {
      "id": "b3-19",
      "type": "pg",
      "stem": "Di lingkungan anaerob (miskin oksigen) di dasar rawa, ion sulfat (SO4^2-) direduksi kembali menjadi H2S. Peran bakteri kemolitotrof dalam kelanjutan daur sulfur adalah...",
      "options": [
        "Menghalangi akar tanaman menyerap air dari permukaan tanah",
        "Membekukan gas nitrogen menjadi batu bara di lapisan dalam",
        "Menghapus seluruh unsur belerang dari protein tubuh hewan",
        "Mengoksidasi senyawa sulfida kembali menjadi sulfur atau sulfat",
        "Mengubah uap air hujan menjadi ion fosfat bagi batuan laut"
      ],
      "answer": 3,
      "explanation": "Menurut catatan daur sulfur, reduksi anaerob mengubah SO4^2- menjadi H2S, lalu bakteri kemolitotrof mengoksidasi sulfida kembali menjadi sulfur sehingga siklus berlanjut."
    },
    {
      "id": "b3-20",
      "type": "pg",
      "stem": "Di dalam tubuh makhluk hidup, unsur fosfor sangat vital karena menjadi bagian penyusun struktur dan molekul energi berikut, KECUALI...",
      "options": [
        "Penyusun bagian tertentu senyawa protein di dalam jaringan",
        "Penyusun rantai asam nukleat DNA dan RNA di dalam inti sel",
        "Penyusun ikatan kimia berenergi tinggi pada molekul ATP",
        "Penyusun jaringan keras tulang dan gigi pada vertebrata",
        "Penyusun utama gas atmosfer terbanyak sebesar tujuh puluh delapan persen"
      ],
      "answer": 4,
      "explanation": "Fosfor menyusun tulang, gigi, protein, DNA/RNA, dan ATP. Gas yang menyusun 78,09% atmosfer adalah nitrogen, bukan fosfor."
    },
    {
      "id": "b3-21",
      "type": "pg",
      "stem": "Sumber utama pelepasan fosfor anorganik ke dalam ekosistem daratan sebelum diserap tumbuhan berasal dari...",
      "options": [
        "Pelapukan batuan serta sisa penguraian makhluk hidup di tanah",
        "Loncatan petir saat hujan deras di atas permukaan lautan",
        "Pembakaran bahan bakar fosil dari cerobong pabrik peleburan",
        "Penangkapan gas fosfat bebas langsung oleh stomata daun lebar",
        "Fiksasi udara oleh bakteri bintil akar tanaman kacang tanah"
      ],
      "answer": 0,
      "explanation": "Daur fosfor dimulai dari pelapukan batuan mineral fosfat dan mineralisasi sisa organisme mati atau kotoran hewan menjadi fosfat anorganik di tanah."
    },
    {
      "id": "b3-22",
      "type": "pg",
      "stem": "Mengapa sebagian besar senyawa fosfor di ekosistem darat lama-kelamaan hilang dari jangkauan pertanian bila tidak dikelola dengan baik?",
      "options": [
        "Tumbuhan mengubah seluruh atom fosfor menjadi gas karbon dioksida",
        "Fosfat tererosi aliran sungai lalu mengendap menjadi batuan laut",
        "Bakteri Nitrobacter memecah fosfat menjadi gas nitrogen bebas",
        "Fosfat langsung menguap menembus atmosfer menuju luar angkasa",
        "Cahaya matahari menguraikan seluruh fosfat padat menjadi air"
      ],
      "answer": 1,
      "explanation": "Fosfor mudah terbawa aliran air permukaan (erosi) menuju sungai dan laut, lalu mengalami sedimentasi menjadi batuan sedimen di dasar perairan."
    },
    {
      "id": "b3-23",
      "type": "pg",
      "stem": "Dalam daur fosfor, istilah \"mineralisasi\" merujuk pada tahapan penting ketika...",
      "options": [
        "Batuan gunung api meleleh kembali di dalam kerak bumi",
        "Herbivora membuang seluruh air hujan lewat keringat kulit",
        "Pengurai merombak fosfat organik bangkai menjadi fosfat anorganik",
        "Tumbuhan hijau mengubah fosfat tanah menjadi tulang hewan",
        "Air laut menguap membentuk awan yang kaya garam mineral"
      ],
      "answer": 2,
      "explanation": "Dekomposisi dan mineralisasi terjadi ketika hewan atau tanaman mati serta kotorannya diurai oleh bakteri pengurai sehingga fosfat organik kembali menjadi fosfat anorganik."
    },
    {
      "id": "b3-24",
      "type": "pg",
      "stem": "Pasangan unsur dan fase utama yang membedakan daur GAS dari daur SEDIMEN secara tepat adalah...",
      "options": [
        "Nitrogen adalah daur sedimen, sedangkan sulfur hanya di batuan",
        "Fosfor adalah daur gas, sedangkan karbon termasuk daur sedimen",
        "Seluruh unsur kimia termasuk daur gas tanpa melewati batuan",
        "Nitrogen dan karbon adalah daur gas, sedangkan fosfor daur sedimen",
        "Oksigen adalah daur sedimen, sedangkan fosfor beredar di awan"
      ],
      "answer": 3,
      "explanation": "Karbon, oksigen, dan nitrogen memiliki cadangan besar di atmosfer (daur gas). Fosfor tidak memiliki fase gas atmosfer sehingga tergolong daur sedimen."
    },
    {
      "id": "b3-25",
      "type": "pg",
      "stem": "Seorang siswa mencatat urutan ringkas daur nitrogen: N2 -> NH3 -> NO2- -> NO3- -> Protein -> NH4+. Tahap dari N2 menjadi NH3 disebut fiksasi, sedangkan tahap perubahan NO2- menjadi NO3- disebut...",
      "options": [
        "Nitritasi oleh bakteri tanah pengubah amonia jadi nitrit",
        "Asimilasi oleh akar tanaman padi di musim tanam hujan",
        "Amonifikasi oleh jamur saprofit di lapisan serasah hutan",
        "Denitrifikasi oleh bakteri anaerob di lahan berawa basah",
        "Nitratasi oleh bakteri Nitrobacter yang mengoksidasi nitrit"
      ],
      "answer": 4,
      "explanation": "Perubahan nitrit (NO2-) menjadi nitrat (NO3-) adalah tahap nitratasi yang dijalankan oleh bakteri Nitrobacter."
    },
    {
      "id": "b3-26",
      "type": "pg",
      "stem": "Akibat letusan gunung api besar, berton-ton gas SO2 dilepaskan ke atmosfer. Selain memengaruhi kualitas udara, dampak lanjutan langsung bagi ekosistem danau di lereng gunung adalah...",
      "options": [
        "Terjadinya hujan asam yang menurunkan pH perairan dan tanah",
        "Penghentian total seluruh proses evaporasi dari muka danau",
        "Peningkatan drastis populasi ikan akibat air menjadi lebih basa",
        "Perubahan langsung gas SO2 menjadi fosfat anorganik padat",
        "Penambahan gas oksigen bebas lima kali lipat di dasar danau"
      ],
      "answer": 0,
      "explanation": "SO2 di atmosfer bereaksi dengan oksigen dan air membentuk asam sulfat (H2SO4). Saat turun sebagai hujan asam, pH air dan tanah turun sehingga mengganggu organisme."
    },
    {
      "id": "b3-27",
      "type": "pg",
      "stem": "Seorang petani sering membuang kotoran ternak segar ke lahan tanam sebagai pupuk organik. Sebelum unsur nitrogen dalam kotoran dapat diserap sebagai nitrat oleh tanaman, proses berurutan yang harus dilalui adalah...",
      "options": [
        "Denitrifikasi lalu fotosintesis lalu evaporasi di atas daun",
        "Amonifikasi lalu nitrifikasi menjadi nitrit dan ion nitrat",
        "Sedimentasi lalu pelapukan batuan lalu kondensasi uap air",
        "Oksidasi belerang lalu pembentukan hujan asam di permukaan",
        "Fiksasi petir lalu reduksi anaerob menjadi gas hidrogen"
      ],
      "answer": 1,
      "explanation": "Nitrogen organik pada kotoran/urine diurai terlebih dahulu menjadi amonia/amonium (amonifikasi), lalu dioksidasi menjadi nitrit dan nitrat (nitrifikasi) agar mudah diserap akar."
    },
    {
      "id": "b3-28",
      "type": "pg",
      "stem": "Pada diagram siklus hidrologi, sebuah kawasan menerima curah hujan 800 m3. Jika infiltrasi tercatat 320 m3 dan evapotranspirasi 180 m3, maka volume air yang menjadi run off adalah...",
      "options": [
        "480 m3 karena evapotranspirasi selalu menambah volume sungai",
        "620 m3 karena infiltrasi tidak memengaruhi air permukaan",
        "300 m3 dari selisih total hujan dikurangi resapan dan uap",
        "140 m3 karena sebagian besar hujan terserap ke dalam batuan",
        "500 m3 karena infiltrasi dihitung sebagai limpasan permukaan"
      ],
      "answer": 2,
      "explanation": "Run off = Presipitasi - (Infiltrasi + Evapotranspirasi) = 800 - (320 + 180) = 800 - 500 = 300 m3."
    },
    {
      "id": "b3-29",
      "type": "pg",
      "stem": "Mengapa pemeliharaan kelangsungan daur biogeokimia menjadi kunci untuk menjaga keseimbangan ekosistem menurut catatan biologi?",
      "options": [
        "Agar air hujan berhenti turun di kawasan dataran rendah pesisir",
        "Agar seluruh spesies karnivora dapat berubah menjadi produsen",
        "Agar seluruh gas oksigen di atmosfer berubah menjadi gas SO2",
        "Agar ketersediaan unsur hara esensial bagi biotik selalu terjaga",
        "Agar jumlah energi panas matahari di dalam tanah terus bertambah"
      ],
      "answer": 3,
      "explanation": "Daur biogeokimia memastikan unsur hara penting (air, C, N, S, P) terus berputar dari abiotik ke biotik dan kembali lagi sehingga keseimbangan ekosistem tetap terjaga."
    },
    {
      "id": "b3-30",
      "type": "pg",
      "stem": "Dua zat kimia berikut dihasilkan langsung oleh proses fotosintesis dan respirasi secara berpasangan sehingga membentuk keseimbangan di atmosfer:",
      "options": [
        "Ion fosfat anorganik dan uap asam sulfat di permukaan daun",
        "Gas belerang dioksida dan gas nitrogen bebas di awan tinggi",
        "Ion nitrit tanah dan gas metana dari dasar rawa gambut",
        "Asam amino kompleks dan batuan kapur di dasar lautan",
        "Gas oksigen dan karbon dioksida dalam daur respirasi-fotosintesis"
      ],
      "answer": 4,
      "explanation": "Fotosintesis menyerap CO2 dan menghasilkan O2, sedangkan respirasi menyerap O2 dan melepaskan CO2 sehingga keduanya saling menyeimbangkan."
    },
    {
      "id": "b3-31",
      "type": "pg",
      "stem": "Seorang siswa melihat kerang laut dan cangkang hewan laut di pesisir. Hubungan cangkang kerang tersebut dengan daur karbon jangka panjang adalah...",
      "options": [
        "Menyimpan karbon terlarut sebagai endapan kapur di dasar laut",
        "Menghilangkan seluruh nitrogen terlarut di perairan dangkal",
        "Mengubah seluruh garam laut menjadi glukosa untuk ikan besar",
        "Menghasilkan gas SO2 yang memicu terbentuknya hujan asam",
        "Melepaskan gas CO2 beracun dalam jumlah besar setiap pagi"
      ],
      "answer": 0,
      "explanation": "Organisme laut bercangkang mengikat CO2 terlarut untuk membentuk cangkang karbonat; saat mati, cangkang mengendap menjadi batuan kapur sebagai penyimpan karbon jangka panjang."
    },
    {
      "id": "b3-32",
      "type": "pg",
      "stem": "Apa perbedaan utama peran bakteri Nitrosomonas dan bakteri Pseudomonas dalam daur nitrogen?",
      "options": [
        "Keduanya sama-sama bekerja pada tanah tergenang tanpa oksigen",
        "Nitrosomonas membantu nitrifikasi, sedangkan Pseudomonas denitrifikasi",
        "Nitrosomonas mengurai bangkai, sedangkan Pseudomonas mengikat petir",
        "Nitrosomonas memfiksasi N2, sedangkan Pseudomonas membuat protein",
        "Pseudomonas membentuk nitrit, sedangkan Nitrosomonas melepas N2"
      ],
      "answer": 1,
      "explanation": "Nitrosomonas melakukan nitritasi (bagian dari nitrifikasi, NH3 -> NO2-). Pseudomonas menjalankan denitrifikasi (NO3- -> N2) pada kondisi anaerob."
    },
    {
      "id": "b3-33",
      "type": "pgk",
      "stem": "Manakah tahapan yang termasuk ke dalam DAUR HIDROLOGI (siklus air)?",
      "options": [
        "Evaporasi dan transpirasi akibat pemanasan cahaya matahari",
        "Presipitasi berupa hujan, salju, es, atau kabut ke bumi",
        "Nitratasi ion nitrit menjadi ion nitrat oleh bakteri tanah",
        "Kondensasi uap air di atmosfer membentuk gumpalan awan"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Evaporasi, transpirasi, kondensasi, dan presipitasi (ditambah infiltrasi dan run off) adalah tahap daur air. Nitratasi adalah tahap daur nitrogen."
    },
    {
      "id": "b3-34",
      "type": "pgk",
      "stem": "Kelompok organisme berikut yang mampu melakukan FIKSASI nitrogen bebas (N2) dari atmosfer adalah...",
      "options": [
        "Pseudomonas pada proses denitrifikasi tanah rawa anaerob",
        "Rhizobium pada bintil akar tanaman kacang-kacangan",
        "Nostoc dan Anabaena dari kelompok Cyanobacteria",
        "Azotobacter dan Clostridium sebagai bakteri tanah bebas"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Rhizobium, Azotobacter, Clostridium, Nostoc, dan Anabaena semuanya mampu memfiksasi N2. Pseudomonas justru melepas kembali N2 melalui denitrifikasi."
    },
    {
      "id": "b3-35",
      "type": "pgk",
      "stem": "Pilih pernyataan yang BENAR mengenai bentuk nitrogen yang terlibat dalam daur nitrogen:",
      "options": [
        "Gas N2 udara diserap langsung seluruhnya oleh akar tanpa bantuan bakteri",
        "Ion nitrit (NO2-) merupakan produk antara tahap nitritasi",
        "Protein tersusun dari asam amino yang mengandung unsur nitrogen",
        "Tumbuhan menyerap nitrogen terutama sebagai NO3- atau NH4+"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Ikatan N2 terlalu stabil sehingga tidak dapat diserap langsung oleh akar tumbuhan tanpa difiksasi dulu menjadi NH3/NH4+/NO3-."
    },
    {
      "id": "b3-36",
      "type": "pgk",
      "stem": "Sumber pelepasan gas karbon dioksida (CO2) ke atmosfer yang tercantum dalam catatan daur C dan O2 adalah...",
      "options": [
        "Pembakaran batu bara serta emisi asap pabrik industri",
        "Respirasi manusia, hewan, dan organisme lain",
        "Erupsi vulkanik atau letusan gunung berapi aktif",
        "Proses fotosintesis yang dijalankan tumbuhan hijau di siang hari"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Fotosintesis justru menyerap CO2 dari udara, bukan melepaskannya."
    },
    {
      "id": "b3-37",
      "type": "pgk",
      "stem": "Manakah pernyataan yang akurat mengenai DAUR SULFUR (belerang)?",
      "options": [
        "Dekomposisi bangkai menghasilkan gas berbau busuk hidrogen sulfida",
        "Gas SO2 dapat bereaksi dengan air dan oksigen memicu hujan asam",
        "Sulfur merupakan unsur penting penyusun asam amino dan protein",
        "Daur sulfur sama sekali tidak pernah melewati fase atmosfer"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Daur sulfur jelas melewati atmosfer melalui gas SO2 dan H2S. Unsur yang tidak melewati fase atmosfer adalah fosfor."
    },
    {
      "id": "b3-38",
      "type": "pgk",
      "stem": "Mengapa FOSFOR dikatakan esensial sekaligus terbatas persediaannya di ekosistem daratan?",
      "options": [
        "Dihasilkan bebas setiap hari oleh proses evaporasi air laut",
        "Tidak memiliki fase gas di atmosfer seperti nitrogen dan karbon",
        "Sebagian besar terhanyut ke perairan lalu mengendap menjadi batuan",
        "Diperlukan untuk menyusun tulang, gigi, DNA/RNA, serta ATP"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Fosfor tidak menguap bersama air laut; pasokannya terbatas karena bergantung pada pelapukan batuan dan rentan mengendap di dasar laut."
    },
    {
      "id": "b3-39",
      "type": "pgk",
      "stem": "Dampak apa saja yang muncul bila lahan hutan kota berpori diubah seluruhnya menjadi lapangan parkir berbeton kedap air?",
      "options": [
        "Transpirasi lokal berkurang akibat hilangnya vegetasi pohon",
        "Laju infiltrasi atau perkolasi air hujan ke tanah turun tajam",
        "Cadangan air tanah dalam terisi dua kali lebih cepat dari semula",
        "Volume limpasan permukaan (run off) meningkat drastis saat hujan"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Permukaan beton kedap menghambat infiltrasi sehingga pengisian air tanah justru berkurang drastis, bukan bertambah cepat."
    },
    {
      "id": "b3-40",
      "type": "pgk",
      "stem": "Pilih pasangan bakteri dan perannya dalam daur nitrogen yang seluruhnya TEPAT:",
      "options": [
        "Nitrosomonas mengubah amonia menjadi ion nitrit (nitritasi)",
        "Rhizobium mengubah ion sulfat menjadi gas hidrogen sulfida",
        "Pseudomonas mengubah ion nitrat menjadi gas N2 bebas (denitrifikasi)",
        "Nitrobacter mengubah ion nitrit menjadi ion nitrat (nitratasi)"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Rhizobium memfiksasi gas N2 di bintil akar legum, bukan mengolah ion sulfat."
    },
    {
      "id": "b3-41",
      "type": "pgk",
      "stem": "Pernyataan yang benar terkait proses AMONIFIKASI dan ASIMILASI dalam daur nitrogen:",
      "options": [
        "Amonifikasi menguraikan bangkai dan urine menjadi amonia atau amonium",
        "Amonifikasi dapat dijalankan oleh jamur serta bakteri pengurai",
        "Asimilasi mengubah nitrat langsung menjadi gas N2 ke atmosfer",
        "Asimilasi dilakukan tumbuhan dengan menyerap nitrat atau amonium lewat akar"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Mengubah nitrat menjadi gas N2 ke atmosfer adalah denitrifikasi, bukan asimilasi."
    },
    {
      "id": "b3-42",
      "type": "pgk",
      "stem": "Manakah persamaan dan perbedaan yang tepat antara daur materi dan aliran energi?",
      "options": [
        "Fosfor dan karbon berhenti berputar ketika tidak ada cahaya matahari malam",
        "Daur biogeokimia melibatkan reaksi kimia di lingkungan abiotik",
        "Daur biogeokimia mengalirkan unsur dari abiotik ke biotik lalu kembali lagi",
        "Aliran energi tidak membentuk siklus tertutup karena lepas sebagai panas"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Proses dekomposisi, respirasi, dan pelapukan tetap berlangsung sepanjang waktu tanpa berhenti setiap malam."
    },
    {
      "id": "b3-43",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah untuk pernyataan mengenai daur air (hidrologi):",
      "statements": [
        {
          "text": "Semakin landai suatu lahan dan semakin sedikit pori-pori tanahnya, aliran permukaan (run off) semakin besar.",
          "answer": true
        },
        {
          "text": "Transpirasi hanya terjadi pada permukaan laut dan sungai tanpa melibatkan tumbuhan.",
          "answer": false
        },
        {
          "text": "Presipitasi terjadi ketika titik-titik air di awan jenuh jatuh sebagai hujan, salju, es, atau kabut.",
          "answer": true
        }
      ],
      "explanation": "Penguapan dari laut/sungai adalah evaporasi; transpirasi berasal dari makhluk hidup termasuk tumbuhan."
    },
    {
      "id": "b3-44",
      "type": "pgkbs",
      "stem": "Evaluasi kebenaran pernyataan terkait daur nitrogen berikut:",
      "statements": [
        {
          "text": "Nitrifikasi terdiri atas proses nitritasi dan nitratasi dengan bantuan bakteri.",
          "answer": true
        },
        {
          "text": "Bakteri denitrifikasi seperti Pseudomonas bekerja paling optimal di tanah kering kaya oksigen.",
          "answer": false
        },
        {
          "text": "Kilat atau petir dapat membantu nitrogen bebas bereaksi membentuk nitrat secara abiotik.",
          "answer": true
        }
      ],
      "explanation": "Pseudomonas adalah bakteri anaerob sehingga aktif pada kondisi tanah miskin oksigen (tergenang)."
    },
    {
      "id": "b3-45",
      "type": "pgkbs",
      "stem": "Periksa pernyataan berikut tentang daur fosfor:",
      "statements": [
        {
          "text": "Daur fosfor memiliki tahap penguapan gas fosfat dalam jumlah besar ke atmosfer.",
          "answer": false
        },
        {
          "text": "Fosfor sangat penting dalam pembentukan ikatan kimia berenergi tinggi pada ATP.",
          "answer": true
        },
        {
          "text": "Kotoran hewan (urine dan feses) turut mengembalikan fosfat organik untuk diurai menjadi anorganik.",
          "answer": true
        }
      ],
      "explanation": "Daur fosfor tidak melewati fase gas atmosfer; ia bergerak lewat litosfer, hidrosfer, dan biosfer."
    },
    {
      "id": "b3-46",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah mengenai daur sulfur (belerang):",
      "statements": [
        {
          "text": "Gas SO2 yang bereaksi dengan oksigen dan air membentuk asam sulfat pemicu hujan asam.",
          "answer": true
        },
        {
          "text": "Tumbuhan menyerap belerang terutama dalam bentuk gas H2S langsung lewat akar.",
          "answer": false
        },
        {
          "text": "Di dalam tubuh organisme, sulfur merupakan salah satu unsur penyusun protein.",
          "answer": true
        }
      ],
      "explanation": "Tumbuhan menyerap sulfur dalam bentuk ion sulfat (SO4^2-), bukan gas H2S."
    },
    {
      "id": "b3-47",
      "type": "pgkbs",
      "stem": "Nilai kebenaran pernyataan terkait daur karbon dan oksigen:",
      "statements": [
        {
          "text": "Tumbuhan menyerap oksigen sebagai bahan baku utama untuk menyusun glukosa dalam fotosintesis.",
          "answer": false
        },
        {
          "text": "Pembakaran bahan bakar fosil seperti batu bara menambah kadar CO2 di udara.",
          "answer": true
        },
        {
          "text": "Respirasi hewan dan manusia melepaskan CO2 kembali ke atmosfer.",
          "answer": true
        }
      ],
      "explanation": "Fotosintesis menyerap CO2 dan H2O untuk menyusun glukosa lalu melepaskan O2."
    },
    {
      "id": "b3-48",
      "type": "pgkbs",
      "stem": "Tentukan status Benar atau Salah dari pernyataan mengenai bakteri tanah:",
      "statements": [
        {
          "text": "Azotobacter sp. merupakan bakteri tanah pengikat nitrogen yang bersifat aerob.",
          "answer": true
        },
        {
          "text": "Clostridium sp. hanya mampu mengikat nitrogen pada lingkungan yang sangat kaya oksigen bebas.",
          "answer": false
        },
        {
          "text": "Nostoc dan Anabaena termasuk ganggang biru yang mampu menambat nitrogen.",
          "answer": true
        }
      ],
      "explanation": "Clostridium sp. adalah bakteri pengikat nitrogen bebas yang bersifat anaerob."
    },
    {
      "id": "b3-49",
      "type": "pgkbs",
      "stem": "Evaluasi setiap pernyataan terkait perubahan air hujan menjadi air tanah:",
      "statements": [
        {
          "text": "Di dalam tanah, air bergerak baik secara vertikal maupun horizontal hingga kembali ke sistem air permukaan.",
          "answer": true
        },
        {
          "text": "Infiltrasi adalah nama lain dari proses pembekuan awan menjadi butiran salju.",
          "answer": false
        },
        {
          "text": "Pori-pori tanah yang baik membantu memperbesar volume air resapan.",
          "answer": true
        }
      ],
      "explanation": "Infiltrasi adalah peresapan air ke dalam pori tanah, bukan pembekuan awan."
    },
    {
      "id": "b3-50",
      "type": "pgkbs",
      "stem": "Periksa pernyataan penutup mengenai daur biogeokimia secara umum:",
      "statements": [
        {
          "text": "Daur biogeokimia hanya melibatkan komponen biotik tanpa reaksi kimia abiotik.",
          "answer": false
        },
        {
          "text": "Menjaga kelangsungan daur biogeokimia membantu menjaga keseimbangan ekosistem.",
          "answer": true
        },
        {
          "text": "Dekomposisi jasad mati berperan mengembalikan unsur hara ke lingkungan abiotik.",
          "answer": true
        }
      ],
      "explanation": "Daur biogeokimia selalu melibatkan reaksi kimia pada lingkungan abiotik sekaligus aktivitas organisme biotik."
    }
  ]
};
  root.RBKX_QUESTIONS = root.RBKX_QUESTIONS || {};
  root.RBKX_QUESTIONS["bab3"] = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
