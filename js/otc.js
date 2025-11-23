// OTC Products Modal Handler
document.addEventListener('DOMContentLoaded', function() {
    // Product data with details
    const productDetails = {
        'antania': {
            name: 'Antania',
            category: 'Antacid Suspension',
            image: '../assets/OTC/Antania.png',
            description: 'Antania adalah suspensi antasida yang efektif untuk meredakan gejala maag, gastritis, dan gangguan pencernaan. Mengandung kombinasi aluminium hidroksida dan magnesium hidroksida yang bekerja cepat menetralkan asam lambung.',
            composition: 'Aluminium Hidroksida 200mg, Magnesium Hidroksida 200mg per 5ml',
            indication: 'Meredakan gejala kelebihan asam lambung seperti mual, nyeri ulu hati, kembung, dan gangguan pencernaan',
            dosage: 'Dewasa: 1-2 sendok takar (5-10ml) 3-4 kali sehari, diminum 1 jam setelah makan dan menjelang tidur',
            packaging: 'Botol 100ml, 200ml',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'brainmarine': {
            name: 'BrainMarine',
            category: 'Brain Health Supplement',
            image: '../assets/OTC/BrainMarine.png',
            description: 'BrainMarine adalah suplemen kesehatan otak yang mengandung omega-3 DHA dari minyak ikan laut dalam berkualitas tinggi. Membantu meningkatkan fungsi kognitif, konsentrasi, dan daya ingat.',
            composition: 'DHA 200mg, EPA 100mg, Vitamin E 10IU per softgel',
            indication: 'Membantu memelihara kesehatan otak, meningkatkan konsentrasi dan daya ingat, mendukung fungsi kognitif optimal',
            dosage: 'Dewasa: 1-2 kapsul per hari sesudah makan',
            packaging: 'Box isi 30 softgel',
            storage: 'Simpan di tempat sejuk dan kering, terlindung dari cahaya matahari langsung'
        },
        'd-smart': {
            name: 'D-Smart',
            category: 'Vitamin D3 Supplement',
            image: '../assets/OTC/D-Smart.png',
            description: 'D-Smart adalah suplemen vitamin D3 (cholecalciferol) dosis tinggi yang membantu memenuhi kebutuhan vitamin D harian. Penting untuk kesehatan tulang, sistem imun, dan fungsi tubuh optimal.',
            composition: 'Vitamin D3 (Cholecalciferol) 1000 IU per tablet',
            indication: 'Membantu memenuhi kebutuhan vitamin D, memelihara kesehatan tulang dan gigi, mendukung sistem kekebalan tubuh',
            dosage: 'Dewasa: 1 tablet per hari sesudah makan atau sesuai petunjuk dokter',
            packaging: 'Box isi 30 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'elura-collagen': {
            name: 'Elura Collagen',
            category: 'Beauty Supplement',
            image: '../assets/OTC/Elura Collagen.png',
            description: 'Elura Collagen adalah suplemen kecantikan dengan kandungan collagen peptide, vitamin C, dan antioksidan untuk membantu menjaga kesehatan dan kecantikan kulit dari dalam. Membantu mengurangi tanda penuaan dan meningkatkan elastisitas kulit.',
            composition: 'Collagen Peptide 5000mg, Vitamin C 100mg, Vitamin E 15IU, Ekstrak Anggur per sachet',
            indication: 'Membantu menjaga kesehatan kulit, mengurangi kerutan dan garis halus, meningkatkan elastisitas dan kelembaban kulit',
            dosage: 'Dewasa: 1 sachet per hari, larutkan dalam 150ml air dingin, konsumsi sebelum tidur',
            packaging: 'Box isi 15 sachet @10g',
            storage: 'Simpan di tempat sejuk dan kering'
        },
        'gastrova': {
            name: 'Gastrova',
            category: 'Digestive Health',
            image: '../assets/OTC/Gastrova.png',
            description: 'Gastrova adalah suplemen probiotik dengan kandungan bakteri baik yang membantu menjaga kesehatan sistem pencernaan. Mengandung Lactobacillus dan Bifidobacterium yang membantu mengembalikan keseimbangan flora usus.',
            composition: 'Lactobacillus acidophilus 1x10⁹ CFU, Bifidobacterium longum 1x10⁹ CFU per kapsul',
            indication: 'Membantu memelihara kesehatan saluran pencernaan, mengatasi diare, konstipasi, dan gangguan pencernaan lainnya',
            dosage: 'Dewasa: 1-2 kapsul per hari sesudah makan',
            packaging: 'Box isi 30 kapsul',
            storage: 'Simpan pada suhu 2-8°C (di dalam lemari pendingin)'
        },
        'lumine-derma': {
            name: 'Lumine Derma',
            category: 'Skin Brightening',
            image: '../assets/OTC/Lumine Derma.png',
            description: 'Lumine Derma adalah suplemen pemutih kulit yang mengandung glutathione, vitamin C, dan antioksidan untuk membantu mencerahkan kulit, mengurangi hiperpigmentasi, dan memberikan kulit tampak lebih bercahaya.',
            composition: 'Glutathione 500mg, Vitamin C 100mg, Vitamin E 50IU, Alpha Lipoic Acid 50mg per kapsul',
            indication: 'Membantu mencerahkan kulit, mengurangi flek hitam dan hiperpigmentasi, memberikan efek anti-aging',
            dosage: 'Dewasa: 1 kapsul 2 kali sehari sesudah makan',
            packaging: 'Box isi 30 kapsul',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'natur-c': {
            name: 'Natur-C',
            category: 'Vitamin C Supplement',
            image: '../assets/OTC/Natur-C.png',
            description: 'Natur-C adalah suplemen vitamin C dosis tinggi yang membantu meningkatkan daya tahan tubuh dan melindungi sel dari kerusakan akibat radikal bebas. Diperkaya dengan bioflavonoid untuk penyerapan optimal.',
            composition: 'Vitamin C 1000mg, Bioflavonoid 50mg per tablet',
            indication: 'Membantu memelihara daya tahan tubuh, sebagai antioksidan, membantu proses penyembuhan luka',
            dosage: 'Dewasa: 1 tablet per hari sesudah makan',
            packaging: 'Box isi 30 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'neurovita': {
            name: 'Neurovita',
            category: 'Neurotropic Supplement',
            image: '../assets/OTC/Neurovita.png',
            description: 'Neurovita adalah suplemen neurotropik yang mengandung vitamin B kompleks untuk membantu memelihara kesehatan sistem saraf, mengurangi kesemutan, dan meningkatkan metabolisme energi.',
            composition: 'Vitamin B1 100mg, B6 100mg, B12 5000mcg per tablet',
            indication: 'Membantu memelihara kesehatan sistem saraf, mengatasi neuropati perifer, kesemutan, baal',
            dosage: 'Dewasa: 1 tablet per hari sesudah makan',
            packaging: 'Box isi 30 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya dan kelembaban'
        },
        'paramol': {
            name: 'Paramol',
            category: 'Pain & Fever Relief',
            image: '../assets/OTC/Paramol.png',
            description: 'Paramol adalah obat pereda nyeri dan penurun demam yang mengandung paracetamol. Efektif untuk meredakan sakit kepala, sakit gigi, nyeri otot, dan menurunkan demam.',
            composition: 'Paracetamol 500mg per tablet',
            indication: 'Meredakan nyeri ringan hingga sedang seperti sakit kepala, sakit gigi, nyeri haid, nyeri otot. Menurunkan demam',
            dosage: 'Dewasa: 1-2 tablet 3-4 kali sehari. Maksimal 8 tablet per hari. Anak 6-12 tahun: ½-1 tablet 3-4 kali sehari',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'paramol-syrup': {
            name: 'Paramol Syrup',
            category: 'Pain & Fever Relief (Pediatric)',
            image: '../assets/OTC/Paramol Syrup.png',
            description: 'Paramol Syrup adalah sirup paracetamol dengan rasa yang disukai anak-anak, efektif untuk menurunkan demam dan meredakan nyeri pada anak. Formula lembut dan aman untuk lambung.',
            composition: 'Paracetamol 120mg per 5ml',
            indication: 'Menurunkan demam dan meredakan nyeri ringan hingga sedang pada anak',
            dosage: 'Anak 1-2 tahun: 2.5ml, 3-4 kali sehari. Anak 2-6 tahun: 5ml, 3-4 kali sehari. Anak 6-12 tahun: 5-10ml, 3-4 kali sehari',
            packaging: 'Botol 60ml',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'radiance-e': {
            name: 'Radiance-E',
            category: 'Vitamin E Supplement',
            image: '../assets/OTC/Radiance-E.png',
            description: 'Radiance-E adalah suplemen vitamin E dosis tinggi yang berfungsi sebagai antioksidan kuat untuk melindungi sel tubuh dari kerusakan. Membantu menjaga kesehatan kulit dan memperlambat penuaan.',
            composition: 'Vitamin E (d-alpha tocopherol) 400 IU per softgel',
            indication: 'Sebagai antioksidan, membantu menjaga kesehatan kulit, meningkatkan kesuburan, mendukung sistem kekebalan tubuh',
            dosage: 'Dewasa: 1 kapsul per hari sesudah makan',
            packaging: 'Box isi 30 softgel',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'azenova': {
            name: 'Azenova Nasal Spray',
            category: 'Nasal Decongestant',
            image: '../assets/OTC/Limited/Azenova Nasal Spray.png',
            description: 'Azenova adalah semprotan hidung yang mengandung oxymetazoline untuk meredakan hidung tersumbat dengan cepat. Efektif untuk mengatasi gejala pilek, rhinitis alergi, dan sinusitis.',
            composition: 'Oxymetazoline HCl 0.05% per semprot',
            indication: 'Meredakan hidung tersumbat akibat pilek, flu, rhinitis alergi, sinusitis',
            dosage: 'Dewasa dan anak >6 tahun: 2-3 semprot pada setiap lubang hidung, 2 kali sehari. Tidak boleh digunakan lebih dari 3 hari berturut-turut',
            packaging: 'Botol semprot 15ml',
            storage: 'Simpan pada suhu 15-25°C'
        },
        'geniovelle': {
            name: 'GenioVelle',
            category: 'Multivitamin Supplement',
            image: '../assets/OTC/Limited/GenioVelle.png',
            description: 'GenioVelle adalah suplemen multivitamin dan mineral lengkap yang diformulasikan khusus untuk wanita. Mengandung kombinasi vitamin, mineral, dan antioksidan untuk mendukung kesehatan optimal.',
            composition: 'Multivitamin (A, B complex, C, D, E), Kalsium, Zat Besi, Zinc, Asam Folat',
            indication: 'Membantu memenuhi kebutuhan vitamin dan mineral harian wanita, meningkatkan stamina dan vitalitas',
            dosage: 'Dewasa: 1 tablet per hari sesudah makan',
            packaging: 'Box isi 30 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, dalam wadah tertutup rapat'
        },
        'mefenia': {
            name: 'Mefenia',
            category: 'Pain Relief (NSAID)',
            image: '../assets/OTC/Limited/Mefenia.png',
            description: 'Mefenia adalah obat anti-inflamasi non-steroid (NSAID) yang mengandung mefenamic acid untuk meredakan nyeri ringan hingga sedang, terutama nyeri haid, sakit kepala, dan nyeri pasca operasi.',
            composition: 'Mefenamic Acid 500mg per kaplet',
            indication: 'Meredakan nyeri ringan hingga sedang seperti nyeri haid, sakit kepala, sakit gigi, nyeri otot, nyeri pasca operasi',
            dosage: 'Dewasa: 1 kaplet 3 kali sehari sesudah makan. Maksimal 7 hari',
            packaging: 'Strip isi 10 kaplet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'oxynasal': {
            name: 'Oxynasal',
            category: 'Nasal Decongestant',
            image: '../assets/OTC/Limited/Oxynasal.png',
            description: 'Oxynasal adalah obat tetes hidung dekongestan yang bekerja cepat untuk melegakan hidung tersumbat. Mengandung oxymetazoline yang menyempitkan pembuluh darah di hidung.',
            composition: 'Oxymetazoline HCl 0.025% (pediatric), 0.05% (adult)',
            indication: 'Melegakan hidung tersumbat karena pilek, flu, alergi, sinusitis',
            dosage: 'Dewasa: 2-3 tetes pada setiap lubang hidung, 2 kali sehari. Anak 2-6 tahun: 1-2 tetes, 2 kali sehari. Tidak lebih dari 3 hari',
            packaging: 'Botol tetes 10ml',
            storage: 'Simpan pada suhu 15-25°C'
        },
        'profenops-drops': {
            name: 'Profenops Drops',
            category: 'Pain Relief (Pediatric)',
            image: '../assets/OTC/Limited/Profenops (drops).png',
            description: 'Profenops Drops adalah obat tetes oral yang mengandung ibuprofen untuk menurunkan demam dan meredakan nyeri pada bayi dan anak. Formula tetes memudahkan pemberian pada bayi.',
            composition: 'Ibuprofen 100mg per ml',
            indication: 'Menurunkan demam, meredakan nyeri ringan hingga sedang pada bayi dan anak',
            dosage: 'Bayi 6-12 bulan: 2.5ml, 3-4 kali sehari. Anak 1-2 tahun: 2.5-5ml, 3-4 kali sehari. Diberikan setelah makan',
            packaging: 'Botol tetes 15ml dengan pipet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'profenops-tablet': {
            name: 'Profenops Tablet',
            category: 'Pain Relief (NSAID)',
            image: '../assets/OTC/Limited/Profenops (tablet).png',
            description: 'Profenops Tablet adalah obat anti-inflamasi yang mengandung ibuprofen untuk meredakan nyeri, menurunkan demam, dan mengurangi peradangan. Efektif untuk berbagai jenis nyeri.',
            composition: 'Ibuprofen 400mg per tablet',
            indication: 'Meredakan nyeri ringan hingga sedang, menurunkan demam, mengurangi peradangan pada kondisi rematik ringan',
            dosage: 'Dewasa: 1 tablet 3-4 kali sehari sesudah makan. Maksimal 6 tablet per hari',
            packaging: 'Strip isi 10 tablet',
            storage: 'Simpan pada suhu di bawah 30°C, terlindung dari cahaya'
        },
        'rubivita': {
            name: 'Rubivita',
            category: 'Multivitamin with Ginseng',
            image: '../assets/OTC/Limited/Rubivita.png',
            description: 'Rubivita adalah suplemen multivitamin yang diperkaya dengan ekstrak ginseng untuk membantu meningkatkan stamina, vitalitas, dan daya tahan tubuh. Cocok untuk mengatasi kelelahan dan meningkatkan performa.',
            composition: 'Multivitamin (B complex, C, E), Ginseng Extract 100mg, Zinc, Selenium per kapsul',
            indication: 'Membantu meningkatkan stamina dan vitalitas, mengatasi kelelahan, meningkatkan daya tahan tubuh',
            dosage: 'Dewasa: 1 kapsul per hari sesudah makan pagi',
            packaging: 'Box isi 30 kapsul',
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
                .replace(/[()]/g, '')
                .toLowerCase();
            
            // Handle special cases
            if (productId === 'elura-collagen') productId = 'elura-collagen';
            if (productId === 'lumine-derma') productId = 'lumine-derma';
            if (productId === 'natur-c') productId = 'natur-c';
            if (productId === 'paramol-syrup') productId = 'paramol-syrup';
            if (productId === 'radiance-e') productId = 'radiance-e';
            if (productId === 'azenova-nasal-spray') productId = 'azenova';
            if (productId === 'profenops-drops') productId = 'profenops-drops';
            if (productId === 'profenops-tablet') productId = 'profenops-tablet';
            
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
