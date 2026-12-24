/* Bank soal Bab 7 (50 soal bank + 5 kuis mini HOTS, kunci sudah diseimbangkan). */
(function (root) {
  const data = {
  "mini": [
    {
      "id": "m7-1",
      "type": "pg",
      "stem": "Perajin tempe merebus kedelai, mendinginkannya, lalu menaburkan ragi berisi spora jamur Rhizopus oligosporus. Proses ini tergolong bioteknologi konvensional karena...",
      "options": [
        "Memanfaatkan mikroorganisme utuh secara langsung tanpa ubah DNA",
        "Membutuhkan mesin pemisah kromosom berskala laboratorium tinggi",
        "Menggunakan enzim restriksi untuk memotong kromosom kedelai",
        "Menggabungkan sel kanker mieloma dengan spora jamur kedelai",
        "Menyisipkan gen insulin manusia ke dalam plasmid jamur tempe"
      ],
      "answer": 0,
      "explanation": "Bioteknologi konvensional menggunakan agen biologi atau mikroorganisme secara utuh dan langsung lewat fermentasi sederhana tanpa rekayasa genetika."
    },
    {
      "id": "m7-2",
      "type": "pg",
      "stem": "Seorang peternak mengolah 100 kg kotoran sapi segar per hari menggunakan digester kedap udara berisi bakteri Methanobacterium sp. Jika 1 kg menghasilkan 0,04 m3 biogas, potensi biogas per hari adalah...",
      "options": [
        "40 m3 gas metana karena bakteri membelah sepuluh kali lipat",
        "4,0 m3 gas metana hasil fermentasi anaerob kotoran ternak",
        "2,5 m3 gas oksigen murni hasil fotosintesis ganggang hijau",
        "0,4 m3 gas metana karena sebagian besar menguap ke tanah",
        "10 m3 gas karbon dioksida murni sisa pembakaran terbuka"
      ],
      "answer": 1,
      "explanation": "Volume biogas = 100 kg x 0,04 m3/kg = 4,0 m3/hari. Methanobacterium sp. bekerja anaerob menghasilkan gas metana (CH4)."
    },
    {
      "id": "m7-3",
      "type": "pg",
      "stem": "Pada industri pertambangan tembaga berkadar rendah, perusahaan memanfaatkan bakteri Thiobacillus ferrooxidans untuk melarutkan logam dari bijih sulfida. Metode ini dikenal sebagai...",
      "options": [
        "Kloning transfer inti yang menggandakan satu induk hewan",
        "Kultur jaringan yang menumbuhkan kalus pada media agar steril",
        "Bioleaching untuk mengekstrak logam secara biologis sejak 1957",
        "Bioremediasi minyak menggunakan bakteri pengurai hidrokarbon",
        "Hibridoma yang menyatukan sel kanker dan sel limfosit darah"
      ],
      "answer": 2,
      "explanation": "Bioleaching adalah teknik pemisahan atau ekstraksi logam dari bijih berkadar rendah menggunakan bakteri Thiobacillus ferrooxidans."
    },
    {
      "id": "m7-4",
      "type": "pg",
      "stem": "Sebuah perusahaan farmasi ingin memproduksi antibiotik penisilin dalam skala tangki fermentasi besar. Jamur yang tepat dikulturkan untuk menghasilkan zat tersebut adalah...",
      "options": [
        "Rhizopus oryzae yang biasa dipakai membuat tempe kedelai",
        "Aspergillus niger yang menghasilkan asam sitrat makanan",
        "Saccharomyces cerevisiae yang mengembangkan adonan roti manis",
        "Penicillium chrysogenum yang menghasilkan antibiotik penisilin",
        "Acetobacter xylinum yang membentuk lapisan nata de coco"
      ],
      "answer": 3,
      "explanation": "Penisilin diperoleh dari jamur Penicillium chrysogenum atau P. notatum. Pilihan lain berperan di bidang pangan dan asam organik."
    },
    {
      "id": "m7-5",
      "type": "pg",
      "stem": "Untuk mengendalikan hama ulat daun tanpa meninggalkan residu pestisida kimia berbahaya bagi tanah, petani menyemprotkan biopestisida berisi kristal protein toksik dari bakteri...",
      "options": [
        "Pseudomonas putida yang mengurai limbah tumpahan minyak laut",
        "Alcaligenes eutrophus yang menghasilkan bioplastik mudah urai",
        "Corynebacterium glutamicum yang memproduksi MSG penyedap",
        "Gluconobacter sp. yang membantu sintesis vitamin C industri",
        "Bacillus thuringiensis yang menghasilkan toksin Bt pembasmi ulat"
      ],
      "answer": 4,
      "explanation": "Bacillus thuringiensis menghasilkan protein kristal (Bt) yang selektif membunuh larva hama ulat tanpa mencemari lingkungan."
    }
  ],
  "bank": [
    {
      "id": "b7-01",
      "type": "pg",
      "stem": "Menurut definisi OECD yang tercantum dalam materi bioteknologi, inti dari bioteknologi adalah penerapan prinsip sains dan rekayasa dalam pengolahan bahan menggunakan...",
      "options": [
        "Agen biologi untuk menghasilkan barang dan jasa bermanfaat",
        "Mesin tambang baja untuk menggali batu bara lebih cepat",
        "Bahan kimia sintetis keras tanpa melibatkan sel hidup",
        "Gelombang suara ultrasonik untuk memotong lapisan batu",
        "Reaksi nuklir bertekanan tinggi untuk peleburan logam"
      ],
      "answer": 0,
      "explanation": "OECD mendefinisikan bioteknologi sebagai penerapan prinsip sains dan rekayasa pengolahan bahan memakai agen biologi untuk menghasilkan barang dan jasa."
    },
    {
      "id": "b7-02",
      "type": "pg",
      "stem": "Pada pembuatan keju, penambahan enzim renin ke dalam susu bertujuan untuk...",
      "options": [
        "Menghasilkan gas karbon dioksida agar susu mengembang cepat",
        "Menggumpalkan protein kasein menjadi dadih dan cairan whey",
        "Menurunkan kadar air susu hingga menjadi bubuk kering halus",
        "Mengubah warna susu putih menjadi merah muda cerah alami",
        "Membunuh seluruh bakteri asam laktat sebelum proses dimulai"
      ],
      "answer": 1,
      "explanation": "Dalam pembuatan keju, enzim renin menggumpalkan protein kasein susu menjadi bagian padat (dadih) dan memisahkannya dari cairan (whey)."
    },
    {
      "id": "b7-03",
      "type": "pg",
      "stem": "Pasangan produk pangan fermentasi tradisional dan mikroorganisme utamanya yang tepat adalah...",
      "options": [
        "Nata de coco oleh Penicillium dan keju oleh Methanobacterium",
        "Roti oleh Pseudomonas dan tempe oleh Lactobacillus bulgaricus",
        "Tempe oleh Rhizopus sp. dan tape oleh Saccharomyces cerevisiae",
        "Yoghurt oleh Thiobacillus dan kecap oleh Bacillus thuringiensis",
        "Tempe oleh Aspergillus niger dan roti oleh Rhizopus oryzae"
      ],
      "answer": 2,
      "explanation": "Tempe memakai Rhizopus oligosporus atau R. oryzae, sedangkan tape dan roti memakai ragi Saccharomyces cerevisiae."
    },
    {
      "id": "b7-04",
      "type": "pg",
      "stem": "Produksi minuman segar berbahan air kelapa menjadi lapisan kenyal nata de coco memanfaatkan aktivitas bakteri...",
      "options": [
        "Zymomonas mobilis yang memfermentasi gula menjadi bioetanol",
        "Clostridium butyricum yang menghasilkan biohidrogen anaerob",
        "Streptomyces griseus yang menghasilkan antibiotik streptomisin",
        "Acetobacter xylinum yang menyintesis selulosa air kelapa",
        "Propionibacterium shermanii yang membentuk vitamin B12"
      ],
      "answer": 3,
      "explanation": "Acetobacter xylinum mengubah gula dalam air kelapa menjadi lapisan selulosa kenyal bernama nata de coco."
    },
    {
      "id": "b7-05",
      "type": "pg",
      "stem": "Dua jenis bakteri yang digunakan industri pangan untuk memproduksi asam amino MSG (asam glutamat) dan lisin secara berurutan adalah...",
      "options": [
        "Chlorella pyrenoidosa dan Ashbya gossypii secara berurutan",
        "Pseudomonas putida dan Cladosporium resinae secara berurutan",
        "Thiobacillus ferrooxidans dan Bacillus polymyxa secara berurutan",
        "Aspergillus niger dan Penicillium chrysogenum secara berurutan",
        "Corynebacterium glutamicum dan Brevibacterium flavum berurutan"
      ],
      "answer": 4,
      "explanation": "Sesuai SlideShare_Presentation.pdf, asam glutamat/MSG diproduksi Corynebacterium glutamicum, sedangkan lisin oleh Brevibacterium flavum."
    },
    {
      "id": "b7-06",
      "type": "pg",
      "stem": "Industri minuman ringan sering memakai asam sitrat sebagai pengatur rasa asam segar. Mikroorganisme yang umum digunakan memproduksi asam sitrat adalah...",
      "options": [
        "Aspergillus niger melalui proses fermentasi karbohidrat",
        "Rhizobium sp. melalui simbiosis bintil akar kacang tanah",
        "Acetobacter aceti melalui proses oksidasi etanol murni",
        "Nitrobacter sp. melalui oksidasi nitrit menjadi ion nitrat",
        "Methanobacterium sp. melalui pengolahan limbah cair ternak"
      ],
      "answer": 0,
      "explanation": "Asam sitrat diproduksi oleh jamur Aspergillus niger, sedangkan asam asetat (cuka) dihasilkan oleh Acetobacter aceti."
    },
    {
      "id": "b7-07",
      "type": "pg",
      "stem": "Pasangan asam organik dan bakteri penghasilnya dalam produksi cuka dapur yang benar adalah...",
      "options": [
        "Asam glutamat dihasilkan oleh jamur Penicillium notatum",
        "Asam asetat dihasilkan oleh bakteri Acetobacter aceti",
        "Asam sitrat dihasilkan oleh bakteri Lactobacillus bulgaricus",
        "Asam sulfat dihasilkan oleh ragi Saccharomyces cerevisiae",
        "Asam nukleat dihasilkan oleh bakteri Thiobacillus sp."
      ],
      "answer": 1,
      "explanation": "Acetobacter aceti mengoksidasi alkohol/etanol menjadi asam asetat (cuka)."
    },
    {
      "id": "b7-08",
      "type": "pg",
      "stem": "Seorang siswa mencatat mikroorganisme penghasil vitamin B2 (riboflavin) dan vitamin C industri. Pasangan yang tepat sesuai materi PDF adalah...",
      "options": [
        "Methanobacterium dan Pseudomonas putida secara berurutan",
        "Rhizopus oryzae dan Cephalosporium sp. secara berurutan",
        "Ashbya gossypii dan Gluconobacter sp. secara berurutan",
        "Saccharomyces dan Thiobacillus ferrooxidans berurutan",
        "Bacillus polymyxa dan Streptomyces griseus secara berurutan"
      ],
      "answer": 2,
      "explanation": "Sesuai slide Bioteknologi: riboflavin (vitamin B2) oleh Ashbya gossypii, vitamin C oleh Gluconobacter sp., dan vitamin B12 oleh Pseudomonas denitrificans serta Propionibacterium shermanii."
    },
    {
      "id": "b7-09",
      "type": "pg",
      "stem": "Manakah dua mikroorganisme yang sama-sama mampu menghasilkan vitamin B12 (kobalamin) dalam bioteknologi?",
      "options": [
        "Acetobacter xylinum dan Zymomonas mobilis di cairan gula",
        "Rhizopus oligosporus dan Aspergillus niger di media kedelai",
        "Penicillium notatum dan Cephalosporium sp. di media agar",
        "Pseudomonas denitrificans dan Propionibacterium shermanii",
        "Chlorella pyrenoidosa dan Alcaligenes eutrophus di kolam"
      ],
      "answer": 3,
      "explanation": "Vitamin B12 dihasilkan secara industri menggunakan Pseudomonas denitrificans dan Propionibacterium shermanii."
    },
    {
      "id": "b7-10",
      "type": "pg",
      "stem": "Selain penisilin, antibiotik streptomisin dan sefalosporin diproduksi masing-masing oleh mikroorganisme...",
      "options": [
        "Ashbya gossypii dan Gluconobacter sp. pada substrat gula",
        "Bacillus thuringiensis dan Acetobacter aceti dalam tanah",
        "Methanobacterium dan Nitrobacter dalam tangki tanpa udara",
        "Saccharomyces dan Rhizopus sp. dalam fermentasi kedelai",
        "Streptomyces griseus dan Cephalosporium sp. secara berurutan"
      ],
      "answer": 4,
      "explanation": "Streptomisin dihasilkan oleh Streptomyces griseus, sedangkan sefalosporin oleh jamur Cephalosporium sp. (dan polimiksin oleh Bacillus polymyxa)."
    },
    {
      "id": "b7-11",
      "type": "pg",
      "stem": "Bakteri yang dikenal menghasilkan antibiotik polimiksin adalah...",
      "options": [
        "Bacillus polymyxa sebagai penghasil antibiotik golongan peptida",
        "Corynebacterium glutamicum sebagai penghasil penyedap MSG",
        "Nitrosomonas sebagai pengubah amonia menjadi ion nitrit",
        "Pseudomonas putida sebagai pengurai tumpahan minyak laut",
        "Thiobacillus ferrooxidans sebagai pelarut bijih tembaga"
      ],
      "answer": 0,
      "explanation": "Sesuai slide antibiotik Bioteknologi, Bacillus polymyxa menghasilkan polimiksin."
    },
    {
      "id": "b7-12",
      "type": "pg",
      "stem": "Sebuah negara mengembangkan bahan bakar bioetanol dari tetes tebu dan pati singkong. Mikroorganisme yang umum dipakai dalam fermentasi bioetanol adalah...",
      "options": [
        "Thiobacillus ferrooxidans dan Penicillium chrysogenum",
        "Zymomonas mobilis dan Saccharomyces cerevisiae",
        "Bacillus thuringiensis dan Cladosporium resinae",
        "Alcaligenes eutrophus dan Aureobasidium pullulans",
        "Aspergillus niger dan Propionibacterium shermanii"
      ],
      "answer": 1,
      "explanation": "Zymomonas mobilis dan ragi Saccharomyces cerevisiae mampu memfermentasi gula/pati menjadi etanol (bioetanol)."
    },
    {
      "id": "b7-13",
      "type": "pg",
      "stem": "Energi bersih masa depan berupa biohidrogen dapat dihasilkan secara biologis dengan memanfaatkan aktivitas ganggang dan bakteri yaitu...",
      "options": [
        "Pseudomonas denitrificans dan Nitrobacter pada tanah",
        "Penicillium notatum dan Streptomyces griseus pada agar",
        "Chlorella pyrenoidosa dan Clostridium butyricum",
        "Rhizopus oryzae dan Acetobacter xylinum pada air kelapa",
        "Corynebacterium glutamicum dan Brevibacterium flavum"
      ],
      "answer": 2,
      "explanation": "Sesuai SlideShare_Presentation.pdf, biohidrogen dihasilkan oleh Chlorella pyrenoidosa dan bakteri Clostridium butyricum."
    },
    {
      "id": "b7-14",
      "type": "pg",
      "stem": "Ketika terjadi kecelakaan kapal tanker yang menumpahkan minyak mentah di laut, metode bioremediasi dapat memanfaatkan pasangan mikroba pengurai hidrokarbon yaitu...",
      "options": [
        "Methanobacterium sp. dan Zymomonas mobilis",
        "Streptomyces griseus dan Bacillus polymyxa",
        "Rhizopus oligosporus dan Lactobacillus bulgaricus",
        "Pseudomonas putida dan Cladosporium resinae",
        "Ashbya gossypii dan Saccharomyces cerevisiae"
      ],
      "answer": 3,
      "explanation": "Pseudomonas putida (bakteri) dan Cladosporium resinae (jamur) mampu mendegradasi senyawa hidrokarbon pada tumpahan minyak."
    },
    {
      "id": "b7-15",
      "type": "pg",
      "stem": "Salah satu solusi mengurangi sampah plastik sulit terurai adalah membuat bioplastik PHB (polihidroksibutirat) dan pullulan yang memiliki titik leleh sekitar 130 derajat C. Mikroorganisme penghasilnya adalah...",
      "options": [
        "Saccharomyces cerevisiae dan Acetobacter aceti di dapur",
        "Penicillium chrysogenum dan Cephalosporium sp. di lab",
        "Bacillus thuringiensis dan Thiobacillus ferrooxidans",
        "Corynebacterium glutamicum dan Ashbya gossypii",
        "Alcaligenes eutrophus dan Aureobasidium pullulans"
      ],
      "answer": 4,
      "explanation": "PHB dihasilkan oleh bakteri Alcaligenes eutrophus dan pullulan oleh jamur Aureobasidium pullulans sebagai bioplastik ramah lingkungan."
    },
    {
      "id": "b7-16",
      "type": "pg",
      "stem": "Konsep Protein Sel Tunggal (PST) dikembangkan untuk mengatasi kekurangan pangan berprotein tinggi karena mikroorganisme seperti Spirulina dan Chlorella memiliki keunggulan berupa...",
      "options": [
        "Pertumbuhan sangat cepat, protein tinggi, tidak perlu lahan luas",
        "Menghasilkan gas rumah kaca sepuluh kali lipat dari sapi",
        "Hanya dapat dipanen satu kali setiap lima belas tahun sekali",
        "Tidak mengandung air dan vitamin sama sekali di dalam sel",
        "Mengubah plastik styrofoam langsung menjadi daging sapi segar"
      ],
      "answer": 0,
      "explanation": "PST (Single Cell Protein) memanfaatkan mikroba berkadar protein tinggi dengan laju pembelahan cepat dan kebutuhan lahan jauh lebih kecil dibanding peternakan konvensional."
    },
    {
      "id": "b7-17",
      "type": "pg",
      "stem": "Alasan utama bakteri Escherichia coli tidak cocok dijadikan sumber Protein Sel Tunggal (PST) langsung untuk konsumsi manusia adalah...",
      "options": [
        "Tidak mampu tumbuh pada media cair bersuhu ruang hangat",
        "Kandungan asam nukleat tinggi dan risiko racun bila tak dimurnikan",
        "Ukurannya sebesar buah kelapa sehingga sulit dikeringkan",
        "Selnya mengandung klorofil terlalu pekat sehingga pahit",
        "Menghasilkan antibiotik penisilin dalam dosis sangat pekat"
      ],
      "answer": 1,
      "explanation": "Beberapa bakteri mengandung asam nukleat terlalu tinggi (berisiko memicu asam urat) serta potensi toksin sehingga perlu pemilihan spesies aman seperti Spirulina atau Chlorella."
    },
    {
      "id": "b7-18",
      "type": "pg",
      "stem": "Apa perbedaan utama antara sifat fermentasi pada pembuatan yoghurt oleh Lactobacillus bulgaricus dengan pembuatan roti oleh Saccharomyces cerevisiae?",
      "options": [
        "Roti membentuk dadih kasein, yoghurt menghasilkan gas metana",
        "Yoghurt menghasilkan alkohol tinggi, roti menghasilkan antibiotik",
        "Yoghurt membentuk asam laktat, roti melepas CO2 agar mengembang",
        "Yoghurt memakai jamur benang, roti memakai bakteri tanah",
        "Keduanya membutuhkan sinar matahari langsung tanpa substrat gula"
      ],
      "answer": 2,
      "explanation": "Lactobacillus mengubah laktosa menjadi asam laktat (rasa asam dan tekstur kental yoghurt); ragi Saccharomyces menghasilkan gas CO2 yang mengembangkan adonan roti."
    },
    {
      "id": "b7-19",
      "type": "pg",
      "stem": "Cairan sisa berwarna kekuningan yang terpisah setelah protein kasein susu digumpalkan oleh enzim renin dalam proses pembuatan keju disebut...",
      "options": [
        "Plasmid sirkular pembawa gen asing pada bakteri usus",
        "Kalus yang belum terdiferensiasi pada kultur jaringan",
        "Bioslurry yang keluar dari ujung pipa digester biogas",
        "Whey yang masih mengandung laktosa serta protein larut",
        "Lindi yang merembes dari dasar tumpukan sampah TPA"
      ],
      "answer": 3,
      "explanation": "Penggumpalan kasein susu menghasilkan dadih padat (curd) untuk diolah menjadi keju dan cairan sisa bernama whey."
    },
    {
      "id": "b7-20",
      "type": "pg",
      "stem": "Mengapa proses pembuatan biogas oleh Methanobacterium sp. wajib dilakukan di dalam reaktor tertutup yang kedap udara?",
      "options": [
        "Agar kotoran sapi cepat mengering menjadi batu bara padat",
        "Agar bakteri asam asetat mengubah metana menjadi cuka dapur",
        "Agar cahaya matahari mudah masuk memicu fotosintesis alga",
        "Agar gas nitrogen bebas langsung berubah menjadi glukosa",
        "Karena bakteri penghasil metana bekerja secara anaerob murni"
      ],
      "answer": 4,
      "explanation": "Methanobacterium adalah bakteri anaerob sehingga proses metanogenesis memerlukan kondisi kedap oksigen di dalam digester."
    },
    {
      "id": "b7-21",
      "type": "pg",
      "stem": "Selain menghasilkan gas metana untuk memasak, sisa padatan atau lumpur hasil fermentasi digester biogas (bioslurry) paling tepat dimanfaatkan sebagai...",
      "options": [
        "Pupuk organik kaya unsur hara bagi lahan pertanian warga",
        "Bahan baku pembuatan wadah styrofoam sekali pakai harian",
        "Pengganti garam dapur dalam proses pembuatan keju segar",
        "Limbah B3 infeksius yang harus dibakar di insinerator",
        "Pestisida kimia sintetik keras untuk membunuh ikan sungai"
      ],
      "answer": 0,
      "explanation": "Bioslurry dari digester biogas aman, tidak berbau tajam, dan kaya unsur hara sehingga sangat baik sebagai pupuk organik."
    },
    {
      "id": "b7-22",
      "type": "pg",
      "stem": "Pemanfaatan jamur Rhizopus dalam pembuatan tempe meningkatkan nilai gizi kedelai bagi pencernaan manusia karena...",
      "options": [
        "Menggantikan seluruh air rebusan kedelai dengan etanol",
        "Enzim jamur memecah protein kompleks menjadi lebih mudah cerna",
        "Mengubah lemak kedelai seluruhnya menjadi serat plastik",
        "Menghasilkan gas hidrogen sulfida berbau tajam di permukaan",
        "Menghilangkan seluruh protein kedelai agar rendah kalori"
      ],
      "answer": 1,
      "explanation": "Hifa Rhizopus mengeluarkan enzim protease dan amilase yang memecah protein serta karbohidrat kompleks kedelai menjadi senyawa lebih sederhana yang mudah diserap usus."
    },
    {
      "id": "b7-23",
      "type": "pg",
      "stem": "Apabila adonan tape ketan dibiarkan terbuka terlalu lama sehingga terpapar oksigen berlebih, rasa manis dan sedikit alkoholnya berubah menjadi sangat asam. Hal ini terjadi karena...",
      "options": [
        "Bakteri Methanobacterium menghasilkan gas metana di panci",
        "Jamur Rhizopus tumbuh menggantikan seluruh ragi ketan",
        "Bakteri asam asetat mengoksidasi etanol menjadi cuka asam",
        "Suhu udara ruang mengubah pati ketan menjadi protein murni",
        "Saccharomyces berubah menjadi alga hijau penghasil oksigen"
      ],
      "answer": 2,
      "explanation": "Saat oksigen masuk, bakteri seperti Acetobacter mengoksidasi etanol hasil fermentasi ragi menjadi asam asetat sehingga tape berasa asam."
    },
    {
      "id": "b7-24",
      "type": "pg",
      "stem": "Keunggulan utama teknologi bioleaching memakai Thiobacillus ferrooxidans dibandingkan peleburan bijih logam konvensional bersuhu ekstrem adalah...",
      "options": [
        "Menghasilkan emisi sulfur dioksida jauh lebih pekat ke udara",
        "Mengubah logam tembaga menjadi bioplastik mudah terurai",
        "Hanya dapat mengekstrak logam dari batu bara murni hitam",
        "Mampu mengolah bijih berkadar rendah dengan polusi lebih kecil",
        "Membutuhkan suhu pembakaran di atas dua ribu derajat Celsius"
      ],
      "answer": 3,
      "explanation": "Bioleaching memungkinkan ekstraksi logam dari bijih berkadar rendah dengan energi lebih hemat dan pencemaran udara lebih rendah dibanding peleburan panas tinggi."
    },
    {
      "id": "b7-25",
      "type": "pg",
      "stem": "Sebuah desa memiliki 4 ekor sapi perah yang masing-masing menghasilkan 25 kg kotoran per hari. Dengan faktor 0,04 m3 biogas/kg, volume biogas harian total adalah...",
      "options": [
        "0,4 m3 biogas karena setengah bagian hilang lewat uap air",
        "10 m3 biogas karena faktor konversi dikali seratus langsung",
        "1,0 m3 biogas karena satu sapi hanya menyumbang seperempat",
        "16 m3 biogas karena bakteri menggandakan massa dua kali lipat",
        "4,0 m3 biogas dari seratus kg kotoran sapi per hari"
      ],
      "answer": 4,
      "explanation": "Total kotoran = 4 x 25 = 100 kg/hari. Volume biogas = 100 x 0,04 = 4,0 m3 biogas/hari."
    },
    {
      "id": "b7-26",
      "type": "pg",
      "stem": "Penerapan bioteknologi konvensional berikut yang berkaitan langsung dengan upaya mengatasi pencemaran plastik sekali pakai adalah...",
      "options": [
        "Pengembangan bioplastik PHB oleh bakteri Alcaligenes eutrophus",
        "Produksi antibiotik penisilin oleh jamur Penicillium notatum",
        "Pembuatan MSG penyedap oleh Corynebacterium glutamicum",
        "Pemisahan dadih kasein susu memakai enzim renin alami",
        "Produksi cuka dapur menggunakan bakteri Acetobacter aceti"
      ],
      "answer": 0,
      "explanation": "Bioplastik PHB (polihidroksibutirat) dari Alcaligenes eutrophus dapat terurai secara hayati sehingga ramah lingkungan dibanding plastik fosil."
    },
    {
      "id": "b7-27",
      "type": "pg",
      "stem": "Pernyataan mana yang membedakan dengan paling jelas antara bioteknologi konvensional dan bioteknologi modern?",
      "options": [
        "Modern hanya menghasilkan tempe dan roti, konvensional vaksin",
        "Konvensional memakai mikroba utuh, modern memanipulasi gen",
        "Konvensional memakai rekayasa plasmid, modern hanya fermentasi",
        "Konvensional selalu bersuhu seribu derajat, modern di udara",
        "Konvensional tidak butuh agen biologi, modern memakai mesin"
      ],
      "answer": 1,
      "explanation": "Bioteknologi konvensional menggunakan mikroba secara utuh melalui fermentasi sederhana; bioteknologi modern memanipulasi materi genetik (DNA) atau kultur sel steril."
    },
    {
      "id": "b7-28",
      "type": "pg",
      "stem": "Ketika roti dipanggang di dalam oven, aroma sedikit alkohol dari ragi menghilang sementara tekstur roti tetap berpori empuk. Penyebab munculnya rongga pori tersebut adalah...",
      "options": [
        "Bakteri asam laktat menggumpalkan garam menjadi kristal besar",
        "Tepung terigu melepaskan gas nitrogen murni ketika dingin",
        "Gas CO2 hasil fermentasi ragi terperangkap di adonan gluten",
        "Oksigen dari luar oven mengubah gula langsung menjadi air",
        "Jamur tempe membentuk jaringan hifa putih di dalam roti"
      ],
      "answer": 2,
      "explanation": "Ragi Saccharomyces cerevisiae memfermentasi gula menjadi etanol dan CO2. Gelembung gas CO2 yang terperangkap dalam jaringan gluten membuat adonan mengembang berpori."
    },
    {
      "id": "b7-29",
      "type": "pg",
      "stem": "Mikroorganisme penghasil enzim selulosa pada air kelapa (nata de coco) dan penghasil asam asetat pada cuka sama-sama berasal dari genus...",
      "options": [
        "Genus Rhizopus yang menumbuhkan hifa putih di atas kedelai",
        "Genus Streptomyces yang umum ditemukan di tanah kering",
        "Genus Methanobacterium yang hidup di lingkungan tanpa oksigen",
        "Genus Acetobacter yang berperan dalam fermentasi pangan",
        "Genus Penicillium yang banyak hidup pada buah jeruk busuk"
      ],
      "answer": 3,
      "explanation": "Nata de coco menggunakan Acetobacter xylinum, sedangkan cuka dapur menggunakan Acetobacter aceti; keduanya satu genus Acetobacter."
    },
    {
      "id": "b7-30",
      "type": "pg",
      "stem": "Pemanfaatan biopestisida Bacillus thuringiensis dinilai lebih aman bagi ekosistem sawah dibandingkan pestisida kimia sintetis spektrum luas karena...",
      "options": [
        "Menurunkan kesuburan bakteri pengikat nitrogen di akar padi",
        "Mengubah ulat daun langsung menjadi gas karbon dioksida",
        "Membunuh seluruh burung, katak, serta ikan di sungai sekitar",
        "Mencemari air tanah dengan logam berat selama ratusan tahun",
        "Toksinnya bekerja selektif pada larva hama sasaran tertentu"
      ],
      "answer": 4,
      "explanation": "Protein kristal (Bt) bekerja spesifik di saluran pencernaan larva hama target sehingga jauh lebih ramah bagi predator alami dan organisme non-target."
    },
    {
      "id": "b7-31",
      "type": "pg",
      "stem": "Suhu yang terlalu panas (misalnya 70 derajat C) saat mencampur ragi ke adonan tape atau roti akan menggagalkan fermentasi karena...",
      "options": [
        "Enzim serta sel ragi rusak dan mati akibat panas berlebih",
        "Gas oksigen terlepas sepuluh kali lipat membekukan tepung",
        "Gula dalam adonan berubah menjadi plastik PHB tahan panas",
        "Enzim renin langsung menggumpalkan tepung menjadi keju keras",
        "Bakteri Rhizopus akan mendominasi adonan dalam lima detik"
      ],
      "answer": 0,
      "explanation": "Mikroorganisme fermentasi hidup optimal pada suhu hangat-ruang tertentu; suhu terlalu tinggi mendenaturasi enzim dan mematikan sel ragi."
    },
    {
      "id": "b7-32",
      "type": "pg",
      "stem": "Dari catatan bioteknologi lingkungan, mengapa produk bioplastik dari Aureobasidium pullulans dan Alcaligenes eutrophus menarik dikembangkan industri kemasan?",
      "options": [
        "Karena mengandung racun pestisida untuk mengusir serangga",
        "Karena bersifat mudah terurai alami dan ramah lingkungan",
        "Karena tidak dapat dihancurkan bakteri selama seribu tahun",
        "Karena meleleh pada suhu kamar lima belas derajat Celsius",
        "Karena hanya bisa dibuat dari minyak bumi murni dan styrofoam"
      ],
      "answer": 1,
      "explanation": "Bioplastik seperti PHB dan pullulan dapat terurai secara hayati (biodegradable) oleh mikroorganisme sehingga mengurangi pencemaran plastik jangka panjang."
    },
    {
      "id": "b7-33",
      "type": "pgk",
      "stem": "Identifikasi ciri-ciri utama BIOTEKNOLOGI KONVENSIONAL:",
      "options": [
        "Wajib menggunakan teknik enzim restriksi dan ligase pada plasmid",
        "Menggunakan mikroorganisme atau agen biologi secara utuh",
        "Menerapkan teknik fermentasi sederhana dan biaya relatif rendah",
        "Tidak mengubah atau menyisipkan susunan DNA antar spesies"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Penggunaan enzim restriksi, ligase, dan plasmid merupakan ciri bioteknologi modern (DNA rekombinan)."
    },
    {
      "id": "b7-34",
      "type": "pgk",
      "stem": "Pilih pasangan produk pangan fermentasi dan mikroba yang BENAR:",
      "options": [
        "Tempe menggunakan Rhizopus oligosporus atau R. oryzae",
        "Yoghurt menggunakan Thiobacillus ferrooxidans",
        "Nata de coco menggunakan Acetobacter xylinum",
        "Tape dan roti menggunakan Saccharomyces cerevisiae"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Thiobacillus ferrooxidans digunakan untuk bioleaching logam, bukan yoghurt (yoghurt memakai bakteri asam laktat seperti Lactobacillus bulgaricus)."
    },
    {
      "id": "b7-35",
      "type": "pgk",
      "stem": "Manakah antibiotik dan penghasilnya yang sesuai SlideShare_Presentation.pdf?",
      "options": [
        "Penisilin dari Penicillium chrysogenum atau P. notatum",
        "Polimiksin dari Rhizopus oligosporus",
        "Sefalosporin dari Cephalosporium sp.",
        "Streptomisin dari Streptomyces griseus"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Polimiksin dihasilkan oleh Bacillus polymyxa, bukan Rhizopus oligosporus."
    },
    {
      "id": "b7-36",
      "type": "pgk",
      "stem": "Pasangan vitamin industri dan mikroorganismenya yang TEPAT adalah...",
      "options": [
        "Vitamin C menggunakan Gluconobacter sp.",
        "Vitamin C menggunakan Methanobacterium sp.",
        "Vitamin B2 (riboflavin) menggunakan Ashbya gossypii",
        "Vitamin B12 menggunakan Propionibacterium shermanii"
      ],
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Methanobacterium menghasilkan biogas metana, bukan vitamin C."
    },
    {
      "id": "b7-37",
      "type": "pgk",
      "stem": "Energi alternatif terbarukan hasil bioteknologi konvensional beserta agennya meliputi...",
      "options": [
        "Batu bara hitam oleh Bacillus thuringiensis",
        "Biogas (metana) oleh Methanobacterium sp.",
        "Biohidrogen oleh Chlorella pyrenoidosa dan Clostridium butyricum",
        "Bioetanol oleh Zymomonas mobilis dan Saccharomyces"
      ],
      "answers": [
        1,
        2,
        3
      ],
      "explanation": "Batu bara adalah bahan bakar fosil purba, sedangkan Bacillus thuringiensis menghasilkan biopestisida Bt."
    },
    {
      "id": "b7-38",
      "type": "pgk",
      "stem": "Pilih pernyataan yang BENAR mengenai bioremediasi minyak dan bioplastik:",
      "options": [
        "Alcaligenes eutrophus menghasilkan bioplastik PHB",
        "Cladosporium resinae merupakan jamur pengurai hidrokarbon minyak",
        "Thiobacillus ferrooxidans digunakan membuat tempe kedelai",
        "Pseudomonas putida membantu menguraikan tumpahan minyak"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Thiobacillus ferrooxidans digunakan dalam bioleaching ekstraksi logam, bukan pembuatan tempe."
    },
    {
      "id": "b7-39",
      "type": "pgk",
      "stem": "Keunggulan pemanfaatan biogas dari kotoran ternak bagi desa peternakan adalah...",
      "options": [
        "Mengurangi pencemaran bau dan timbunan limbah organik",
        "Menghasilkan bahan bakar alternatif ramah lingkungan untuk memasak",
        "Menghasilkan bioslurry yang berguna sebagai pupuk organik",
        "Menghilangkan seluruh gas oksigen di wilayah sekitar kandang"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Biogas tidak menghilangkan oksigen udara di sekitar kandang."
    },
    {
      "id": "b7-40",
      "type": "pgk",
      "stem": "Asam organik dan asam amino berikut diproduksi oleh mikroorganisme secara tepat:",
      "options": [
        "Asam glutamat (MSG) oleh Corynebacterium glutamicum",
        "Asam sitrat oleh Aspergillus niger",
        "Asam asetat oleh Acetobacter aceti",
        "Lisin oleh Penicillium notatum"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Lisin dihasilkan oleh Brevibacterium flavum, sedangkan Penicillium notatum menghasilkan penisilin."
    },
    {
      "id": "b7-41",
      "type": "pgk",
      "stem": "Pernyataan yang benar tentang pembuatan KEJU dan PROTEIN SEL TUNGGAL (PST):",
      "options": [
        "Spirulina dan Chlorella dapat dimanfaatkan sebagai PST kaya protein",
        "Cairan sisa penggumpalan kasein susu disebut whey",
        "Enzim renin menggumpalkan kasein susu menjadi dadih",
        "PST wajib membutuhkan lahan hutan ribuan hektare seperti sapi"
      ],
      "answers": [
        0,
        1,
        2
      ],
      "explanation": "Keunggulan utama PST justru tidak membutuhkan lahan luas."
    },
    {
      "id": "b7-42",
      "type": "pgk",
      "stem": "Manakah aplikasi yang termasuk BIOTEKNOLOGI KONVENSIONAL bidang pertanian dan pertambangan?",
      "options": [
        "Pupuk organik cair hasil fermentasi bioslurry anaerob",
        "Biopestisida kristal protein dari Bacillus thuringiensis",
        "Penyuntikan inti sel somatik domba ke sel telur enukleasi",
        "Bioleaching logam menggunakan Thiobacillus ferrooxidans"
      ],
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Transfer inti sel somatik (kloning hewan) adalah bioteknologi modern, bukan konvensional."
    },
    {
      "id": "b7-43",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah mengenai prinsip dasar bioteknologi konvensional:",
      "statements": [
        {
          "text": "Bioteknologi konvensional memanfaatkan mikroorganisme secara langsung tanpa rekayasa genetika.",
          "answer": true
        },
        {
          "text": "Seluruh produk bioteknologi konvensional selalu lebih mahal dan rumit daripada teknologi DNA rekombinan.",
          "answer": false
        },
        {
          "text": "OECD mendefinisikan bioteknologi sebagai pemanfaatan agen biologi untuk barang dan jasa.",
          "answer": true
        }
      ],
      "explanation": "Bioteknologi konvensional justru relatif sederhana dan berbiaya lebih rendah dibanding bioteknologi modern."
    },
    {
      "id": "b7-44",
      "type": "pgkbs",
      "stem": "Evaluasi setiap pernyataan terkait mikroorganisme pangan:",
      "statements": [
        {
          "text": "Rhizopus oligosporus dan R. oryzae digunakan dalam pembuatan tempe.",
          "answer": true
        },
        {
          "text": "Gas CO2 dari Saccharomyces cerevisiae membuat adonan roti mengembang.",
          "answer": true
        },
        {
          "text": "Acetobacter xylinum dipakai untuk memproduksi antibiotik streptomisin.",
          "answer": false
        }
      ],
      "explanation": "Acetobacter xylinum menghasilkan nata de coco; streptomisin berasal dari Streptomyces griseus."
    },
    {
      "id": "b7-45",
      "type": "pgkbs",
      "stem": "Periksa pernyataan mengenai antibiotik dan vitamin:",
      "statements": [
        {
          "text": "Penicillium chrysogenum adalah jamur penghasil antibiotik penisilin.",
          "answer": true
        },
        {
          "text": "Ashbya gossypii digunakan untuk memproduksi vitamin B2 (riboflavin).",
          "answer": true
        },
        {
          "text": "Bacillus polymyxa menghasilkan bioplastik PHB tahan panas.",
          "answer": false
        }
      ],
      "explanation": "Bacillus polymyxa menghasilkan antibiotik polimiksin; PHB berasal dari Alcaligenes eutrophus."
    },
    {
      "id": "b7-46",
      "type": "pgkbs",
      "stem": "Tentukan Benar atau Salah tentang biogas dan bioetanol:",
      "statements": [
        {
          "text": "Methanobacterium sp. bekerja secara anaerob (tanpa oksigen) membentuk biogas.",
          "answer": true
        },
        {
          "text": "Zymomonas mobilis dapat digunakan dalam produksi bioetanol.",
          "answer": true
        },
        {
          "text": "Sisa lumpur digester biogas wajib dibakar karena tidak bisa jadi pupuk.",
          "answer": false
        }
      ],
      "explanation": "Bioslurry hasil fermentasi digester biogas sangat baik dimanfaatkan sebagai pupuk organik."
    },
    {
      "id": "b7-47",
      "type": "pgkbs",
      "stem": "Nilai kebenaran pernyataan terkait lingkungan dan pertambangan:",
      "statements": [
        {
          "text": "Thiobacillus ferrooxidans dimanfaatkan dalam proses bioleaching logam.",
          "answer": true
        },
        {
          "text": "Pseudomonas putida membantu bioremediasi tumpahan minyak bumi.",
          "answer": true
        },
        {
          "text": "Bioplastik PHB dan pullulan sama sekali tidak dapat diurai mikroorganisme tanah.",
          "answer": false
        }
      ],
      "explanation": "PHB dan pullulan adalah bioplastik ramah lingkungan yang justru mudah terurai secara biologis."
    },
    {
      "id": "b7-48",
      "type": "pgkbs",
      "stem": "Evaluasi setiap pernyataan mengenai enzim renin dan keju:",
      "statements": [
        {
          "text": "Enzim renin berfungsi menggumpalkan kasein dalam susu.",
          "answer": true
        },
        {
          "text": "Bagian cair yang terpisah dari dadih susu disebut whey.",
          "answer": true
        },
        {
          "text": "Asam sitrat industri keju dan minuman dihasilkan oleh Pseudomonas putida.",
          "answer": false
        }
      ],
      "explanation": "Asam sitrat dihasilkan oleh jamur Aspergillus niger."
    },
    {
      "id": "b7-49",
      "type": "pgkbs",
      "stem": "Periksa pernyataan mengenai Protein Sel Tunggal (PST) dan biopestisida:",
      "statements": [
        {
          "text": "Bacillus thuringiensis menghasilkan protein kristal toksik (Bt) pembasmi larva ulat.",
          "answer": true
        },
        {
          "text": "Spirulina dan Chlorella dapat dibudidayakan sebagai sumber protein alternatif.",
          "answer": true
        },
        {
          "text": "Biopestisida Bt lebih merusak rantai makanan dibanding pestisida kimia sintetis luas.",
          "answer": false
        }
      ],
      "explanation": "Biopestisida Bt bersifat selektif terhadap hama sasaran sehingga lebih aman bagi lingkungan."
    },
    {
      "id": "b7-50",
      "type": "pgkbs",
      "stem": "Tentukan status Benar atau Salah mengenai asam amino dan biohidrogen:",
      "statements": [
        {
          "text": "Corynebacterium glutamicum digunakan memproduksi asam glutamat atau MSG.",
          "answer": true
        },
        {
          "text": "Brevibacterium flavum menghasilkan asam amino lisin.",
          "answer": true
        },
        {
          "text": "Chlorella pyrenoidosa tidak pernah dikaitkan dengan pengembangan energi biohidrogen.",
          "answer": false
        }
      ],
      "explanation": "Chlorella pyrenoidosa dan Clostridium butyricum tercantum dalam pengembangan biohidrogen."
    }
  ]
};
  root.RBKX_QUESTIONS = root.RBKX_QUESTIONS || {};
  root.RBKX_QUESTIONS["bab7"] = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
