// Ethical Generic Products Modal Handler
document.addEventListener('DOMContentLoaded', function() {
    // Product data with details
    const productDetails = {
        'alkavita-infuse': {
            name: 'AlkaVita Infuse',
            category: 'Alkaline Infusion Solution',
            image: '../assets/Ethical-Generic/AlkaVita Infuse.png',
            description: 'AlkaVita Infuse adalah larutan infus alkali yang digunakan untuk koreksi asidosis metabolik dan membantu mengembalikan keseimbangan asam-basa dalam tubuh. Mengandung natrium bikarbonat yang bekerja sebagai buffer untuk menetralkan kelebihan asam dalam darah.',
            composition: 'Sodium Bicarbonate 8.4% (1 mEq/ml) dalam larutan steril',
            indication: 'Koreksi asidosis metabolik, alkalinisasi urin, ketoasidosis diabetik, keracunan obat (overdosis aspirin, barbiturat)',
            dosage: 'Dewasa: Dosis disesuaikan berdasarkan tingkat keparahan asidosis dan hasil analisis gas darah. Umumnya 50-100 mEq melalui infus IV perlahan. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Botol infus 100ml, 500ml',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya, jangan dibekukan'
        },
        'amoxicillin': {
            name: 'Amoxicillin',
            category: 'Beta-Lactam Antibiotic',
            image: '../assets/Ethical-Generic/Amoxicillin.png',
            description: 'Amoxicillin adalah antibiotik golongan penisilin spektrum luas yang efektif untuk mengobati berbagai infeksi bakteri. Bekerja dengan menghambat sintesis dinding sel bakteri sehingga menyebabkan kematian bakteri.',
            composition: 'Amoxicillin trihydrate setara dengan Amoxicillin 500mg per kaplet',
            indication: 'Infeksi saluran pernapasan (bronkitis, pneumonia), infeksi saluran kemih, infeksi kulit dan jaringan lunak, otitis media, infeksi gigi',
            dosage: 'Dewasa: 500mg setiap 8 jam atau 875mg setiap 12 jam. Anak: 20-40mg/kgBB/hari dibagi 3 dosis. Diminum sesudah makan, lanjutkan hingga habis meskipun sudah merasa sembuh',
            packaging: 'Strip isi 10 kaplet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat, terlindung dari cahaya dan kelembaban'
        },
        'cefadroxile': {
            name: 'Cefadroxile',
            category: 'First Generation Cephalosporin',
            image: '../assets/Ethical-Generic/Cefadroxile.png',
            description: 'Cefadroxile adalah antibiotik cephalosporin generasi pertama yang efektif melawan bakteri gram positif dan beberapa gram negatif. Memiliki spektrum aktivitas yang baik untuk infeksi kulit dan saluran kemih.',
            composition: 'Cefadroxil monohydrate setara dengan Cefadroxil 500mg per kapsul',
            indication: 'Infeksi saluran kemih, infeksi kulit dan jaringan lunak, faringitis dan tonsilitis yang disebabkan oleh Streptococcus pyogenes',
            dosage: 'Dewasa: 1-2g per hari dalam dosis tunggal atau terbagi 2 dosis. Anak: 30mg/kgBB/hari dibagi 2 dosis. Diminum dengan atau tanpa makanan',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu di bawah 25°C, terlindung dari cahaya dan kelembaban'
        },
        'cefixime': {
            name: 'Cefixime',
            category: 'Third Generation Cephalosporin',
            image: '../assets/Ethical-Generic/Cefixime.png',
            description: 'Cefixime adalah antibiotik cephalosporin generasi ketiga dengan spektrum luas yang sangat efektif terhadap bakteri gram negatif. Dapat diminum sekali sehari dan memiliki bioavailabilitas oral yang baik.',
            composition: 'Cefixime trihydrate setara dengan Cefixime 100mg atau 200mg per kapsul',
            indication: 'Infeksi saluran pernapasan, infeksi saluran kemih tanpa komplikasi, gonore tanpa komplikasi, otitis media',
            dosage: 'Dewasa: 200mg sekali sehari atau 100mg dua kali sehari. Anak >6 bulan: 8mg/kgBB sekali sehari atau 4mg/kgBB dua kali sehari. Diminum dengan atau tanpa makanan',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'cefotaxime': {
            name: 'Cefotaxime',
            category: 'Third Generation Cephalosporin (Injectable)',
            image: '../assets/Ethical-Generic/Cefotaxime.png',
            description: 'Cefotaxime adalah antibiotik cephalosporin generasi ketiga injeksi dengan spektrum luas yang sangat efektif untuk infeksi berat. Sangat stabil terhadap beta-laktamase dan memiliki penetrasi jaringan yang baik.',
            composition: 'Cefotaxime sodium 1g per vial (serbuk injeksi)',
            indication: 'Infeksi berat: septikemia, meningitis, infeksi saluran pernapasan bawah, infeksi intra-abdomen, infeksi saluran kemih komplikasi, gonore',
            dosage: 'Dewasa: 1-2g setiap 8-12 jam melalui injeksi IV atau IM. Infeksi berat: hingga 2g setiap 4 jam. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Vial 1g (serbuk untuk injeksi)',
            storage: 'Simpan pada suhu di bawah 25°C, lindungi dari cahaya. Setelah dilarutkan, gunakan segera atau simpan di kulkas maksimal 24 jam'
        },
        'cefuroxime': {
            name: 'Cefuroxime',
            category: 'Second Generation Cephalosporin',
            image: '../assets/Ethical-Generic/Cefuroxime.png',
            description: 'Cefuroxime adalah antibiotik cephalosporin generasi kedua yang memiliki aktivitas lebih baik terhadap bakteri gram negatif dibanding generasi pertama. Efektif untuk berbagai infeksi bakteri dan tersedia dalam bentuk oral dan injeksi.',
            composition: 'Cefuroxime axetil 500mg per tablet (oral) atau Cefuroxime sodium 750mg per vial (injeksi)',
            indication: 'Infeksi saluran pernapasan atas dan bawah, infeksi saluran kemih, infeksi kulit dan jaringan lunak, gonore, penyakit Lyme stadium awal',
            dosage: 'Oral - Dewasa: 250-500mg dua kali sehari sesudah makan. Injeksi - 750mg-1.5g setiap 8 jam melalui IV atau IM',
            packaging: 'Strip isi 10 tablet (oral) atau Vial 750mg (injeksi)',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'cephalexin': {
            name: 'Cephalexin',
            category: 'First Generation Cephalosporin',
            image: '../assets/Ethical-Generic/Cephalexin.png',
            description: 'Cephalexin adalah antibiotik cephalosporin generasi pertama yang sangat efektif melawan bakteri gram positif. Antibiotik ini banyak digunakan untuk infeksi kulit, saluran pernapasan, dan saluran kemih.',
            composition: 'Cephalexin monohydrate setara dengan Cephalexin 500mg per kapsul',
            indication: 'Infeksi saluran pernapasan, infeksi saluran kemih, infeksi kulit dan jaringan lunak, otitis media, infeksi tulang',
            dosage: 'Dewasa: 250-500mg setiap 6 jam atau 500mg-1g setiap 12 jam. Anak: 25-50mg/kgBB/hari dibagi 4 dosis. Diminum dengan atau tanpa makanan',
            packaging: 'Strip isi 10 kapsul',
            storage: 'Simpan pada suhu 15-30°C, dalam wadah tertutup rapat'
        },
        'dexamethasone-sodium-ampul': {
            name: 'Dexamethasone Sodium Ampul',
            category: 'Corticosteroid Injection',
            image: '../assets/Ethical-Generic/Dexamethasone Sodium Ampul.png',
            description: 'Dexamethasone Sodium Phosphate adalah kortikosteroid sintetik dengan efek anti-inflamasi dan imunosupresan yang sangat kuat. Digunakan untuk kondisi inflamasi akut dan berat yang memerlukan terapi kortikosteroid sistemik.',
            composition: 'Dexamethasone sodium phosphate setara dengan Dexamethasone 5mg per ml',
            indication: 'Reaksi alergi berat, edema serebral, status asmatikus, syok, penyakit autoimun, kondisi inflamasi akut berat',
            dosage: 'Dewasa: 0.5-20mg per hari melalui injeksi IV atau IM, dosis disesuaikan dengan tingkat keparahan kondisi. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul 1ml (5mg/ml)',
            storage: 'Simpan pada suhu 15-30°C, lindungi dari cahaya, jangan dibekukan'
        },
        'dexsaline-infuse': {
            name: 'Dexsaline Infuse',
            category: 'Dextrose-Saline Solution',
            image: '../assets/Ethical-Generic/Dexsaline Infuse.png',
            description: 'Dexsaline Infuse adalah larutan infus kombinasi glukosa dan elektrolit yang digunakan untuk hidrasi, pemberian kalori, dan koreksi ketidakseimbangan elektrolit. Mengandung dextrose sebagai sumber energi dan natrium klorida sebagai elektrolit.',
            composition: 'Dextrose 5%, Sodium Chloride 0.9% dalam air untuk injeksi',
            indication: 'Dehidrasi, hipovolemia, sumber kalori dan cairan parenteral, pembawa obat untuk pemberian intravena',
            dosage: 'Dosis dan kecepatan infus disesuaikan dengan kebutuhan cairan, status hidrasi, dan kondisi klinis pasien. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Kantong/botol infus 500ml',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari pembekuan dan suhu ekstrem'
        },
        'furosemide-ampul': {
            name: 'Furosemide Ampul',
            category: 'Loop Diuretic Injection',
            image: '../assets/Ethical-Generic/Furosemide Ampul.png',
            description: 'Furosemide adalah diuretik kuat golongan loop yang bekerja di tubulus ginjal untuk meningkatkan ekskresi air dan elektrolit. Digunakan untuk edema akut dan kondisi yang memerlukan diuresis cepat.',
            composition: 'Furosemide 10mg per ml (ampul 2ml = 20mg)',
            indication: 'Edema akut paru, edema karena gagal jantung kongestif, hipertensi emergensi, edema karena penyakit ginjal atau hati',
            dosage: 'Dewasa: 20-40mg melalui injeksi IV atau IM, dapat diulang atau ditingkatkan sesuai respons. Dosis maksimal 600mg per hari. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Ampul 2ml (20mg)',
            storage: 'Simpan pada suhu 15-30°C, lindungi dari cahaya'
        },
        'lidocaine-hcl-2': {
            name: 'Lidocaine HCl 2%',
            category: 'Local Anesthetic',
            image: '../assets/Ethical-Generic/Lidocaine HCl 2%.png',
            description: 'Lidocaine HCl adalah anestesi lokal yang bekerja dengan memblokir konduksi impuls saraf. Digunakan untuk anestesi infiltrasi, blok saraf regional, dan anestesi permukaan. Onset kerja cepat dengan durasi sedang.',
            composition: 'Lidocaine Hydrochloride 20mg per ml (2%)',
            indication: 'Anestesi lokal untuk prosedur bedah minor, penjahitan luka, ekstraksi gigi, anestesi infiltrasi dan blok saraf',
            dosage: 'Dosis maksimal tanpa epinefrin: 4.5mg/kgBB atau 300mg. Dengan epinefrin: 7mg/kgBB atau 500mg. Harus diberikan oleh tenaga medis terlatih',
            packaging: 'Vial 20ml (2%)',
            storage: 'Simpan pada suhu 20-25°C, lindungi dari cahaya'
        },
        'nacl-0-9': {
            name: 'NaCl 0.9%',
            category: 'Isotonic Saline Solution',
            image: '../assets/Ethical-Generic/NaCl 0.9%.png',
            description: 'Sodium Chloride 0.9% atau Normal Saline adalah larutan infus isotonik yang paling sering digunakan untuk rehidrasi dan sebagai pelarut obat intravena. Memiliki osmolaritas yang sama dengan plasma darah.',
            composition: 'Sodium Chloride 9mg per ml (0.9%) dalam air untuk injeksi',
            indication: 'Dehidrasi, penggantian cairan, pelarut untuk obat intravena, irigasi luka, pembilasan mata',
            dosage: 'Dosis dan kecepatan infus disesuaikan dengan kebutuhan cairan dan kondisi klinis pasien. Umumnya 1-3 liter per hari untuk dewasa. Harus diberikan oleh tenaga medis profesional',
            packaging: 'Kantong/botol infus 100ml, 500ml, 1000ml',
            storage: 'Simpan pada suhu 20-25°C, jangan dibekukan'
        },
        'tramexamic-acid': {
            name: 'Tranexamic Acid',
            category: 'Antifibrinolytic Agent',
            image: '../assets/Ethical-Generic/Tramexamic Acid.png',
            description: 'Tranexamic Acid adalah obat antifibrinolitik yang bekerja dengan menghambat aktivasi plasminogen menjadi plasmin, sehingga mencegah pemecahan bekuan darah. Efektif untuk mengurangi perdarahan pada berbagai kondisi.',
            composition: 'Tranexamic Acid 500mg per tablet atau 100mg/ml injeksi',
            indication: 'Perdarahan menstruasi berlebihan (menorrhagia), perdarahan pasca operasi, perdarahan pada hemofilia, epistaksis berulang',
            dosage: 'Oral - Dewasa: 1-1.5g 3-4 kali sehari. Injeksi - 10mg/kgBB 2-3 kali sehari melalui IV lambat. Harus diberikan sesuai indikasi oleh dokter',
            packaging: 'Strip isi 10 tablet (oral) atau Ampul 5ml (injeksi)',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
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
                .replace(/[()%]/g, '')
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
