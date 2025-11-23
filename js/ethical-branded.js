// Ethical Branded Products Modal Handler
document.addEventListener('DOMContentLoaded', function() {
    // Product data with details
    const productDetails = {
        'acenia': {
            name: 'Acenia',
            category: 'Branded Medication',
            image: '../assets/Ethical Branded/Acenia.png',
            description: 'Acenia adalah obat branded berkualitas premium yang diformulasikan khusus dengan standar farmasi tinggi. Diproduksi dengan teknologi modern dan quality control ketat untuk memastikan efikasi dan keamanan optimal.',
            composition: 'Sesuai standar farmakope dan formula proprietary',
            indication: 'Sesuai indikasi spesifik dan petunjuk dokter',
            dosage: 'Dosis harus disesuaikan dengan kondisi pasien dan petunjuk dokter. Konsultasikan dengan tenaga medis profesional',
            packaging: 'Kemasan standar farmasi',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'ambronia': {
            name: 'Ambronia',
            category: 'Respiratory Care',
            image: '../assets/Ethical Branded/Ambronia.png',
            description: 'Ambronia adalah obat mukolitik branded yang mengandung ambroxol untuk membantu mengencerkan dahak dan melancarkan saluran pernapasan. Formula premium dengan onset kerja cepat dan durasi aksi panjang.',
            composition: 'Ambroxol HCl 30mg per tablet',
            indication: 'Gangguan saluran pernapasan akut dan kronik dengan dahak kental dan sulit dikeluarkan, bronkitis akut dan kronik, asma bronkial, bronkiektasis',
            dosage: 'Dewasa: 1 tablet 3 kali sehari. Diminum sesudah makan. Perbanyak minum air putih untuk membantu mengencerkan dahak',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'amenia-infuse': {
            name: 'Amenia Infuse',
            category: 'IV Therapy',
            image: '../assets/Ethical Branded/AmeniaInfuse.jpg',
            description: 'Amenia Infuse adalah larutan infus premium untuk terapi intravena yang diformulasikan khusus untuk memenuhi kebutuhan cairan dan elektrolit. Diproduksi dengan standar sterilitas tinggi dan quality control ketat.',
            composition: 'Komposisi elektrolit seimbang dalam larutan steril',
            indication: 'Terapi cairan dan elektrolit parenteral, dehidrasi, hipovolemia, pemeliharaan keseimbangan cairan',
            dosage: 'Dosis dan kecepatan infus disesuaikan dengan kebutuhan klinis pasien. Harus diberikan oleh tenaga medis profesional di fasilitas kesehatan',
            packaging: 'Botol/kantong infus steril',
            storage: 'Simpan pada suhu 20-25°C, jangan dibekukan, lindungi dari cahaya langsung'
        },
        'calcium-forte-infuse': {
            name: 'Calcium Forte Infuse',
            category: 'Mineral Supplement',
            image: '../assets/Ethical Branded/CalciumForteInfuse.png',
            description: 'Calcium Forte Infuse adalah larutan kalsium intravena dosis tinggi untuk terapi hipokalsemia akut dan kondisi yang memerlukan suplementasi kalsium cepat. Formula forte dengan konsentrasi optimal untuk efek terapeutik maksimal.',
            composition: 'Calcium Gluconate 10% dalam larutan steril',
            indication: 'Hipokalsemia akut, tetani hipokalsemia, hipoparatiroidisme, terapi adjuvan pada henti jantung, hiperkalemia berat',
            dosage: 'Dewasa: 10-20ml larutan 10% melalui injeksi IV lambat. Dosis dan kecepatan pemberian harus disesuaikan dengan kondisi klinis. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul 10ml',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya'
        },
        'calgunia': {
            name: 'Calgunia',
            category: 'Calcium Supplement',
            image: '../assets/Ethical Branded/Calgunia.png',
            description: 'Calgunia adalah suplemen kalsium branded dengan formula advanced untuk kesehatan tulang dan gigi. Mengandung kalsium dengan bioavailabilitas tinggi yang mudah diserap tubuh, diperkaya dengan vitamin D untuk penyerapan optimal.',
            composition: 'Calcium Carbonate 1500mg (setara 600mg elemental calcium), Vitamin D3 400 IU per tablet',
            indication: 'Membantu memenuhi kebutuhan kalsium, mencegah dan membantu pengobatan osteoporosis, memelihara kesehatan tulang dan gigi',
            dosage: 'Dewasa: 1-2 tablet per hari sesudah makan atau sesuai anjuran dokter. Untuk hasil optimal, konsumsi bersama makanan',
            packaging: 'Botol isi 30 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'ceflexia': {
            name: 'Ceflexia',
            category: 'Cephalosporin Antibiotic',
            image: '../assets/Ethical Branded/Ceflexia.png',
            description: 'Ceflexia adalah antibiotik cephalosporin branded dengan formula advanced dan standar kualitas internasional. Efektif untuk berbagai infeksi bakteri dengan profil keamanan yang baik dan toleransi tinggi.',
            composition: 'Cephalexin monohydrate setara Cephalexin 500mg per kapsul',
            indication: 'Infeksi saluran pernapasan, infeksi saluran kemih, infeksi kulit dan jaringan lunak, otitis media, infeksi tulang dan sendi',
            dosage: 'Dewasa: 500mg setiap 6-8 jam. Anak: 25-50mg/kgBB/hari dibagi 4 dosis. Diminum dengan atau tanpa makanan. Habiskan antibiotik sesuai resep dokter',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu 15-30°C, dalam wadah tertutup rapat, terlindung dari kelembaban'
        },
        'ceftrina': {
            name: 'Ceftrina',
            category: 'Injectable Antibiotic',
            image: '../assets/Ethical Branded/Ceftrina.png',
            description: 'Ceftrina adalah antibiotik cephalosporin generasi ketiga injectable premium untuk terapi infeksi berat. Memiliki spektrum luas dengan penetrasi jaringan yang sangat baik, stabil terhadap beta-laktamase.',
            composition: 'Ceftriaxone sodium 1g per vial (serbuk injeksi steril)',
            indication: 'Infeksi berat: septikemia, meningitis, infeksi saluran pernapasan bawah, infeksi intra-abdomen, infeksi saluran kemih komplikasi, gonore, penyakit Lyme',
            dosage: 'Dewasa: 1-2g sekali sehari atau 0.5-1g setiap 12 jam melalui injeksi IV atau IM dalam. Infeksi berat: hingga 4g per hari. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Vial 1g (serbuk untuk injeksi)',
            storage: 'Simpan pada suhu di bawah 25°C, lindungi dari cahaya. Setelah dilarutkan, gunakan segera'
        },
        'cetikap': {
            name: 'Cetikap',
            category: 'Antihistamine',
            image: '../assets/Ethical Branded/Cetikap.png',
            description: 'Cetikap adalah antihistamin generasi kedua yang tidak menyebabkan kantuk berlebihan. Efektif untuk mengatasi berbagai kondisi alergi dengan onset kerja cepat dan durasi aksi panjang hingga 24 jam.',
            composition: 'Cetirizine dihydrochloride 10mg per tablet',
            indication: 'Rhinitis alergi (hay fever), urtikaria kronik, gatal-gatal karena alergi, dermatitis atopik',
            dosage: 'Dewasa dan anak >6 tahun: 1 tablet (10mg) sekali sehari. Anak 2-6 tahun: 5mg sekali sehari. Dapat diminum dengan atau tanpa makanan',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'clareeye-eye-drops': {
            name: 'ClareEye Eye Drops',
            category: 'Ophthalmic Solution',
            image: '../assets/Ethical Branded/ClareEye-EyeDrops.png',
            description: 'ClareEye adalah tetes mata premium dengan formula advanced untuk mengatasi berbagai kondisi mata. Steril dan pH balanced untuk kenyamanan optimal, tidak menyebabkan iritasi atau rasa perih.',
            composition: 'Sodium Chloride 0.9% dalam larutan buffer steril dengan pengawet',
            indication: 'Mata kering, iritasi mata ringan, membersihkan mata dari debu atau kotoran, sebagai pelarut untuk obat mata lain',
            dosage: 'Dewasa dan anak: 1-2 tetes pada mata yang sakit 3-4 kali sehari atau sesuai kebutuhan. Jangan menyentuh ujung botol pada permukaan apapun',
            packaging: 'Botol tetes 10ml steril',
            storage: 'Simpan pada suhu 15-25°C. Buang 28 hari setelah dibuka'
        },
        'desoximenia-salep': {
            name: 'Desoximenia Salep',
            category: 'Topical Ointment',
            image: '../assets/Ethical Branded/Desoximenia-Salep.jpg',
            description: 'Desoximenia adalah salep kortikosteroid topikal potensi tinggi untuk kondisi kulit inflamasi yang memerlukan terapi steroid kuat. Formula non-greasy dengan penetrasi kulit yang baik dan efek anti-inflamasi maksimal.',
            composition: 'Desoximetasone 0.25% dalam basis salep',
            indication: 'Dermatosis yang responsif terhadap kortikosteroid: psoriasis, dermatitis atopik, eksim, lichen planus, lupus eritematosus diskoid',
            dosage: 'Dewasa dan anak >12 tahun: Oleskan tipis pada area yang sakit 2 kali sehari. Jangan digunakan pada wajah atau area lipatan. Maksimal 2 minggu penggunaan',
            packaging: 'Tube 10g',
            storage: 'Simpan pada suhu di bawah 30°C, tutup rapat setelah digunakan'
        },
        'dexsaline-infuse': {
            name: 'Dexsaline Infuse',
            category: 'Saline Solution',
            image: '../assets/Ethical Branded/DexsalineInfuse.jpg',
            description: 'Dexsaline Infuse adalah larutan infus kombinasi dextrose dan saline premium yang memberikan hidrasi optimal sekaligus sumber energi. Diproduksi dengan teknologi aseptik tinggi untuk memastikan sterilitas dan keamanan.',
            composition: 'Dextrose 5%, Sodium Chloride 0.9% dalam air untuk injeksi',
            indication: 'Dehidrasi dengan kebutuhan kalori, pemeliharaan cairan dan elektrolit, pembawa obat untuk pemberian intravena',
            dosage: 'Dosis dan kecepatan infus disesuaikan dengan umur, berat badan, kondisi klinis, dan kebutuhan cairan pasien. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Kantong/botol infus steril 500ml',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari pembekuan dan cahaya ekstrem'
        },
        'gentamia': {
            name: 'Gentamia',
            category: 'Aminoglycoside Antibiotic',
            image: '../assets/Ethical Branded/Gentamia.jpg',
            description: 'Gentamia adalah antibiotik aminoglikosida potensi tinggi untuk infeksi bakteri gram negatif yang serius. Bakterisidal dengan penetrasi jaringan yang baik, efektif untuk infeksi yang resisten terhadap antibiotik lain.',
            composition: 'Gentamicin sulfate setara Gentamicin 80mg per 2ml ampul',
            indication: 'Infeksi berat yang disebabkan bakteri gram negatif: septikemia, infeksi saluran kemih komplikasi, infeksi tulang dan sendi, pneumonia nosokomial',
            dosage: 'Dewasa: 3-5mg/kgBB/hari dibagi setiap 8 jam melalui injeksi IM atau IV. Perlu monitoring fungsi ginjal dan pendengaran. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul 2ml (80mg)',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya'
        },
        'glucodrip-infuse': {
            name: 'Glucodrip Infuse',
            category: 'Glucose Solution',
            image: '../assets/Ethical Branded/GlucodripInfuse.png',
            description: 'Glucodrip Infuse adalah larutan dextrose premium untuk terapi cairan dan sumber kalori intravena. Tersedia dalam berbagai konsentrasi untuk memenuhi kebutuhan klinis yang berbeda, dari hidrasi hingga nutrisi parenteral.',
            composition: 'Dextrose 5%, 10%, atau 40% dalam air untuk injeksi steril',
            indication: 'Sumber kalori dan cairan, hipoglikemia, dehidrasi, terapi cairan pemeliharaan, pembawa obat intravena',
            dosage: 'Dosis dan konsentrasi disesuaikan dengan kebutuhan kalori, kadar gula darah, dan kondisi klinis. Harus diberikan oleh tenaga medis profesional dengan monitoring',
            packaging: 'Botol/kantong infus steril 500ml',
            storage: 'Simpan pada suhu 20-25°C, jangan dibekukan'
        },
        'harmodrop-plus': {
            name: 'Harmodrop Plus',
            category: 'Eye Drops',
            image: '../assets/Ethical Branded/HarmodropPlus-TetesMata.jpg',
            description: 'Harmodrop Plus adalah tetes mata premium dengan formula plus yang mengandung bahan aktif untuk mengatasi mata merah, iritasi, dan infeksi ringan. Efek soothing dan cooling yang memberikan kenyamanan instan.',
            composition: 'Kombinasi dekongestan dan astringen dalam larutan steril',
            indication: 'Mata merah karena iritasi ringan, mata lelah, konjungtivitis ringan, mata gatal karena alergi',
            dosage: 'Dewasa dan anak: 1-2 tetes pada mata yang sakit 3-4 kali sehari. Jangan gunakan lebih dari 3 hari tanpa konsultasi dokter',
            packaging: 'Botol tetes steril 10ml',
            storage: 'Simpan pada suhu 15-25°C. Buang 28 hari setelah dibuka'
        },
        'harmonia-d40': {
            name: 'Harmonia-D40',
            category: 'Dextrose 40% Solution',
            image: '../assets/Ethical Branded/Harmonia-D40.jpg',
            description: 'Harmonia-D40 adalah larutan dextrose hipertonik 40% untuk terapi hipoglikemia berat dan sebagai sumber kalori konsentrat. Formula premium dengan osmolaritas tinggi untuk efek terapeutik cepat.',
            composition: 'Dextrose 40% (400mg/ml) dalam air untuk injeksi',
            indication: 'Hipoglikemia berat, peningkat osmolaritas plasma, sumber kalori konsentrat pada nutrisi parenteral',
            dosage: 'Dewasa: 20-50ml melalui injeksi IV lambat, dosis dan kecepatan disesuaikan dengan kadar gula darah. Harus diberikan oleh tenaga medis profesional dengan monitoring ketat',
            packaging: 'Vial 25ml steril',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya'
        },
        'harmosoco': {
            name: 'Harmosoco',
            category: 'Eye Drops',
            image: '../assets/Ethical Branded/Harmosoco-Tetesmata.jpg',
            description: 'Harmosoco adalah tetes mata pelembab premium dengan formula advanced untuk mengatasi sindrom mata kering. Mengandung sodium hyaluronate yang memberikan hidrasi tahan lama dan meningkatkan stabilitas air mata.',
            composition: 'Sodium Hyaluronate 0.1% atau 0.3% dalam larutan buffer steril tanpa pengawet',
            indication: 'Mata kering (dry eye syndrome), iritasi mata karena lingkungan (AC, angin, debu), kelelahan mata, mata kering karena penggunaan lensa kontak',
            dosage: 'Dewasa: 1 tetes pada mata yang sakit 3-6 kali sehari atau sesuai kebutuhan. Dapat digunakan jangka panjang',
            packaging: 'Botol tetes 10ml steril tanpa pengawet',
            storage: 'Simpan pada suhu 15-25°C. Buang 3 bulan setelah dibuka'
        },
        'klorenia': {
            name: 'Klorenia',
            category: 'Injectable Solution',
            image: '../assets/Ethical Branded/Klorenia.jpg',
            description: 'Klorenia adalah larutan injeksi premium untuk terapi parenteral dengan formula yang diformulasikan khusus. Diproduksi dengan standar GMP internasional untuk memastikan kualitas, kemurnian, dan keamanan optimal.',
            composition: 'Komposisi sesuai formula proprietary dalam larutan steril',
            indication: 'Sesuai indikasi spesifik yang ditetapkan dalam informasi produk lengkap',
            dosage: 'Dosis dan cara pemberian harus sesuai dengan petunjuk dokter dan informasi produk. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul steril',
            storage: 'Simpan pada suhu yang dianjurkan, lindungi dari cahaya'
        },
        'lansonile': {
            name: 'Lansonile',
            category: 'Proton Pump Inhibitor',
            image: '../assets/Ethical Branded/Lansonile.png',
            description: 'Lansonile adalah proton pump inhibitor (PPI) generasi baru dengan efikasi tinggi untuk mengatasi gangguan lambung. Formula enteric-coated yang tahan asam lambung, memberikan proteksi maksimal terhadap asam lambung berlebih.',
            composition: 'Lansoprazole 30mg per kapsul enteric-coated',
            indication: 'Tukak lambung dan duodenum, GERD (gastroesophageal reflux disease), esofagitis erosif, sindrom Zollinger-Ellison, eradikasi H. pylori (kombinasi dengan antibiotik)',
            dosage: 'Dewasa: 30mg sekali sehari sebelum makan pagi. Kapsul ditelan utuh, jangan dikunyah atau dihancurkan. Lama terapi 4-8 minggu',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat, lindungi dari kelembaban'
        },
        'moxiclear-eye-drops': {
            name: 'MoxiClear Eye Drops',
            category: 'Antibiotic Eye Drops',
            image: '../assets/Ethical Branded/MoxiClear-EyeDrops.png',
            description: 'MoxiClear adalah tetes mata antibiotik fluoroquinolone generasi keempat dengan spektrum luas untuk infeksi mata bakteri. Formula clear dengan penetrasi kornea excellent dan konsentrasi intraokular tinggi.',
            composition: 'Moxifloxacin hydrochloride 0.5% dalam larutan steril',
            indication: 'Konjungtivitis bakterial, keratitis bakterial, profilaksis infeksi pasca operasi mata',
            dosage: 'Dewasa dan anak >1 tahun: 1 tetes 3 kali sehari selama 7 hari. Untuk infeksi berat, dapat ditingkatkan sesuai anjuran dokter',
            packaging: 'Botol tetes steril 5ml',
            storage: 'Simpan pada suhu 15-25°C. Buang 28 hari setelah dibuka'
        },
        'moxiflon': {
            name: 'Moxiflon',
            category: 'Ophthalmic Solution',
            image: '../assets/Ethical Branded/Moxiflon-tetesMara.jpg',
            description: 'Moxiflon adalah tetes mata fluoroquinolone premium untuk terapi dan profilaksis infeksi mata. Memiliki aktivitas bakterisidal kuat dengan resiko resistensi rendah, efektif untuk berbagai patogen okular.',
            composition: 'Moxifloxacin HCl 0.5% dalam larutan buffer steril',
            indication: 'Infeksi mata bakterial, konjungtivitis, keratitis, blepharitis, profilaksis infeksi sebelum dan sesudah operasi mata',
            dosage: 'Dewasa: 1 tetes 3 kali sehari. Untuk kasus berat: 1 tetes setiap 2 jam pada hari pertama, kemudian 4 kali sehari',
            packaging: 'Botol tetes steril 5ml',
            storage: 'Simpan pada suhu 15-25°C, jangan dibekukan. Buang 28 hari setelah dibuka'
        },
        'omeran': {
            name: 'Omeran',
            category: 'Proton Pump Inhibitor',
            image: '../assets/Ethical Branded/Omeran.png',
            description: 'Omeran adalah proton pump inhibitor (PPI) yang telah terbukti efektif untuk terapi jangka pendek dan pemeliharaan gangguan asam lambung. Formula delayed-release yang memberikan proteksi optimal sepanjang hari.',
            composition: 'Omeprazole 20mg per kapsul delayed-release',
            indication: 'Tukak lambung dan duodenum, GERD, esofagitis erosif, sindrom dispepsia, pencegahan tukak akibat NSAID, eradikasi H. pylori',
            dosage: 'Dewasa: 20mg sekali sehari sebelum makan. Untuk kondisi berat: 40mg per hari. Kapsul ditelan utuh, jangan dibuka atau dikunyah',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu di bawah 25°C, dalam wadah tertutup rapat, lindungi dari kelembaban'
        },
        'phenerina': {
            name: 'Phenerina',
            category: 'Pain Relief',
            image: '../assets/Ethical Branded/Phenerina.png',
            description: 'Phenerina adalah analgesik-antipiretik branded dengan formula advanced untuk meredakan berbagai jenis nyeri dan menurunkan demam. Onset kerja cepat dengan durasi aksi panjang, gentle on stomach.',
            composition: 'Paracetamol 500mg per tablet',
            indication: 'Nyeri ringan hingga sedang: sakit kepala, sakit gigi, nyeri otot, nyeri haid, nyeri pasca operasi. Menurunkan demam',
            dosage: 'Dewasa: 1-2 tablet setiap 4-6 jam sesuai kebutuhan. Maksimal 8 tablet (4g) per hari. Anak 6-12 tahun: ½-1 tablet sesuai kebutuhan',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'predinia-methylprednisolone': {
            name: 'Predinia Methylprednisolone',
            category: 'Corticosteroid Injection',
            image: '../assets/Ethical Branded/Predinia-Methylpredniso.png',
            description: 'Predinia Methylprednisolone adalah kortikosteroid injeksi potensi tinggi untuk kondisi inflamasi dan alergi berat yang memerlukan terapi sistemik cepat. Formula depot untuk efek terapeutik yang sustained.',
            composition: 'Methylprednisolone acetate 40mg atau 80mg per ml (suspensi injeksi)',
            indication: 'Kondisi alergi berat, penyakit reumatik, lupus eritematosus sistemik, asma berat, kondisi dermatologi berat, injeksi intra-artikular untuk artritis',
            dosage: 'Dosis bervariasi 4-120mg tergantung kondisi dan respons pasien, diberikan melalui injeksi IM dalam atau intra-artikular. Harus diberikan oleh dokter',
            packaging: 'Vial 1ml atau 2ml',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya, jangan dibekukan. Kocok sebelum digunakan'
        },
        'predinia-syrup': {
            name: 'Predinia Syrup',
            category: 'Corticosteroid Syrup',
            image: '../assets/Ethical Branded/Predinia-Syrup.jpg',
            description: 'Predinia Syrup adalah kortikosteroid oral dalam bentuk sirup dengan rasa yang disukai anak-anak. Formulasi pediatrik yang memudahkan pemberian dan penyesuaian dosis untuk anak, efektif untuk kondisi inflamasi dan alergi.',
            composition: 'Prednisolone 5mg per 5ml sirup',
            indication: 'Asma bronkial pada anak, kondisi alergi, penyakit reumatik pediatrik, sindrom nefrotik, kolitis ulseratif',
            dosage: 'Dosis individual sesuai kondisi dan berat badan anak. Umumnya 0.5-2mg/kgBB/hari dibagi 2-4 dosis. Harus sesuai resep dokter. Diminum sesudah makan',
            packaging: 'Botol 60ml',
            storage: 'Simpan pada suhu di bawah 30°C, lindungi dari cahaya. Kocok sebelum digunakan'
        },
        'predinia-tablet': {
            name: 'Predinia Tablet',
            category: 'Corticosteroid Tablet',
            image: '../assets/Ethical Branded/Predinia-Tablet.png',
            description: 'Predinia Tablet adalah kortikosteroid oral untuk berbagai kondisi inflamasi dan autoimun. Tablet dengan scoring memudahkan penyesuaian dosis, absorpsi cepat dengan efek anti-inflamasi dan imunosupresan yang kuat.',
            composition: 'Prednisolone 5mg per tablet',
            indication: 'Penyakit reumatik, kondisi alergi berat, penyakit kulit, asma, PPOK eksaserbasi akut, kondisi hematologi, penyakit ginjal, lupus eritematosus',
            dosage: 'Dewasa: 5-60mg per hari tergantung kondisi, dibagi 2-4 dosis. Diminum sesudah makan. Tapering off bertahap saat menghentikan. Harus sesuai resep dokter',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'purec-infuse': {
            name: 'PureC Infuse',
            category: 'Vitamin C Infusion',
            image: '../assets/Ethical Branded/PureCInfuse.png',
            description: 'PureC Infuse adalah vitamin C dosis tinggi untuk pemberian intravena, memberikan efek antioksidan maksimal dan bioavailabilitas 100%. Digunakan untuk kondisi yang memerlukan vitamin C dosis tinggi dengan absorpsi optimal.',
            composition: 'Ascorbic Acid (Vitamin C) 1000mg atau 5000mg per ampul',
            indication: 'Defisiensi vitamin C berat (scurvy), terapi adjuvan pada infeksi berat, peningkatan sistem imun, terapi antioksidan dosis tinggi, kondisi stress oksidatif',
            dosage: 'Dewasa: 500mg-2g per hari melalui injeksi IV lambat atau infus. Dosis dapat ditingkatkan hingga 5-10g untuk kondisi tertentu. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul 5ml atau 10ml',
            storage: 'Simpan pada suhu 15-30°C, lindungi dari cahaya. Jangan gunakan jika larutan berubah warna'
        },
        'salbena': {
            name: 'Salbena',
            category: 'Bronchodilator',
            image: '../assets/Ethical Branded/Salbena.png',
            description: 'Salbena adalah bronkodilator beta-2 agonis selektif untuk melegakan saluran pernapasan. Onset kerja cepat untuk relief gejala akut asma dan PPOK, dapat digunakan sebagai terapi pemeliharaan atau rescue medication.',
            composition: 'Salbutamol sulfate 2mg atau 4mg per tablet',
            indication: 'Asma bronkial, bronkospasme reversibel, PPOK, profilaksis asma yang dipicu oleh olahraga atau alergen',
            dosage: 'Dewasa: 2-4mg 3-4 kali sehari. Anak 2-6 tahun: 1-2mg 3-4 kali sehari. Anak 6-12 tahun: 2mg 3-4 kali sehari. Dosis dapat ditingkatkan bertahap',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'thrombex': {
            name: 'Thrombex',
            category: 'Anticoagulant',
            image: '../assets/Ethical Branded/Thrombex.png',
            description: 'Thrombex adalah antikoagulan oral untuk pencegahan dan terapi trombosis. Membantu mencegah pembentukan bekuan darah berbahaya dengan cara menghambat faktor pembekuan, memerlukan monitoring INR regular.',
            composition: 'Warfarin sodium 2mg atau 5mg per tablet',
            indication: 'Pencegahan dan terapi trombosis vena dalam, emboli paru, pencegahan stroke pada fibrilasi atrial, pencegahan tromboemboli pada pasien dengan katup jantung prostetik',
            dosage: 'Dosis individual disesuaikan dengan hasil INR target. Awal: 2-5mg per hari, maintenance: 2-10mg per hari. Diminum pada waktu yang sama setiap hari. Monitoring INR regular wajib',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat, lindungi dari cahaya'
        }
    };

    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="" alt="" id="modalProductImage">
                </div>
                <div class="modal-details">
                    <div class="modal-header">
                        <h2 id="modalProductName"></h2>
                        <span class="modal-category" id="modalProductCategory"></span>
                    </div>
                    <div class="modal-description">
                        <h3><i class="fas fa-info-circle"></i> Deskripsi</h3>
                        <p id="modalProductDescription"></p>
                    </div>
                    <div class="modal-composition">
                        <h3><i class="fas fa-flask"></i> Komposisi</h3>
                        <p id="modalProductComposition"></p>
                    </div>
                    <div class="modal-indication">
                        <h3><i class="fas fa-heartbeat"></i> Indikasi</h3>
                        <p id="modalProductIndication"></p>
                    </div>
                    <div class="modal-dosage">
                        <h3><i class="fas fa-pills"></i> Dosis & Cara Penggunaan</h3>
                        <p id="modalProductDosage"></p>
                    </div>
                    <div class="modal-packaging">
                        <h3><i class="fas fa-box"></i> Kemasan</h3>
                        <p id="modalProductPackaging"></p>
                    </div>
                    <div class="modal-storage">
                        <h3><i class="fas fa-warehouse"></i> Penyimpanan</h3>
                        <p id="modalProductStorage"></p>
                    </div>
                    <div class="modal-footer">
                        <button class="modal-btn-primary">
                            <i class="fas fa-shopping-cart"></i> Pesan Sekarang
                        </button>
                        <button class="modal-btn-secondary">
                            <i class="fas fa-phone"></i> Hubungi Kami
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Get all view details buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalCloseBtn = modal.querySelector('.modal-close');

    // Function to show modal
    function showModal(productId) {
        const product = productDetails[productId];
        
        if (product) {
            // Populate modal with product data
            document.getElementById('modalProductImage').src = product.image;
            document.getElementById('modalProductImage').alt = product.name;
            document.getElementById('modalProductName').textContent = product.name;
            document.getElementById('modalProductCategory').textContent = product.category;
            document.getElementById('modalProductDescription').textContent = product.description;
            document.getElementById('modalProductComposition').textContent = product.composition;
            document.getElementById('modalProductIndication').textContent = product.indication;
            document.getElementById('modalProductDosage').textContent = product.dosage;
            document.getElementById('modalProductPackaging').textContent = product.packaging;
            document.getElementById('modalProductStorage').textContent = product.storage;

            // Show modal with animation
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Function to hide modal
    function hideModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Add click event to all view details buttons
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productItem = this.closest('.product-item');
            const productName = productItem.querySelector('h3').textContent.toLowerCase();
            
            // Convert product name to ID format
            let productId = productName
                .replace(/\s+/g, '-')
                .replace(/[()]/g, '')
                .toLowerCase();
            
            showModal(productId);
        });
    });

    // Close modal when clicking close button
    modalCloseBtn.addEventListener('click', hideModal);

    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', hideModal);

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            hideModal();
        }
    });

    // Prevent modal content click from closing modal
    modal.querySelector('.modal-content').addEventListener('click', function(e) {
        e.stopPropagation();
    });
});
