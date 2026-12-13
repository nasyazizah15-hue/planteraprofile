/* ============================================================
   PLANTERA HOUSE — Default Content & Persistence Store
   Menggunakan file JSON di folder content/ saat berjalan di server,
   dan menyimpan perubahan manual pengguna di localStorage.
============================================================ */

const STORAGE_KEYS = {
  site: 'plantera_site_config_v2',
  greenhouse: 'plantera_greenhouse_v2',
  innovations: 'plantera_innovations_v2',
  plants: 'plantera_plants_v2'
};

const AVAILABLE_IMAGES = [
  { label: 'Eksterior Greenhouse Utama', path: 'images/hero-greenhouse.jpg' },
  { label: 'Sistem Hidroponik NFT', path: 'images/hydroponic-system.jpg' },
  { label: 'Panel Kontrol & Tandon Nutrisi', path: 'images/facility-control.jpg' },
  { label: 'Struktur Sebelum Rekonstruksi', path: 'images/innovation-before.jpg' },
  { label: 'Struktur Setelah Rekonstruksi', path: 'images/innovation-after.jpg' },
  { label: 'Selada Hijau (Romaine & Butterhead)', path: 'images/plant-lettuce.jpg' },
  { label: 'Sweet Basil & Herbal', path: 'images/plant-basil.jpg' },
  { label: 'Placeholder Greenhouse', path: 'images/placeholder-greenhouse.svg' },
  { label: 'Placeholder Fasilitas', path: 'images/placeholder-facility.svg' },
  { label: 'Placeholder Inovasi', path: 'images/placeholder-innovation.svg' },
  { label: 'Placeholder Tanaman', path: 'images/placeholder-plant.svg' }
];

function getDefaultSiteConfig() {
  return {
    business: {
      name: 'Plantera House',
      tagline: 'Modern Greenhouse. Innovative Agriculture.',
      shortDescription: 'Plantera House berfokus pada pengembangan greenhouse modern, inovasi rekayasa lingkungan tumbuh, dan budidaya tanaman berkualitas.',
      established: '2022',
      location: 'Jawa Barat, Indonesia',
      whatsappNumber: '',
      whatsappLink: '',
      email: '',
      instagramUrl: '',
      tiktokUrl: '',
      officialWebsite: '',
      publicAddress: '',
      phoneRequired: false,
      formEndpoint: '',
      copyrightYear: '2026'
    },
    hero: {
      eyebrow: 'Modern Greenhouse · Innovation · Agriculture',
      title: 'Plantera House —',
      highlight: 'Growing the Future',
      titleSuffix: 'Through Greenhouse Innovation',
      description: 'Greenhouse modern tempat pertanian berpadu dengan inovasi. Temukan bagaimana Plantera House memadukan lingkungan tumbuh terkendali dengan rekonstruksi inovatif untuk membudidayakan tanaman berkualitas.',
      image: 'images/hero-greenhouse.jpg',
      primaryCtaLabel: 'Explore Our Greenhouse',
      secondaryCtaLabel: 'Discover Our Innovation'
    },
    welcome: {
      title: 'Welcome to Plantera House',
      description: 'Plantera House adalah greenhouse modern yang memadukan praktik pertanian, lingkungan tumbuh terkendali, dan inovasi teknis. Kami berfokus pada pengembangan dan penyempurnaan fasilitas greenhouse melalui rekonstruksi terencana serta sistem budidaya yang terukur.',
      image: 'images/hydroponic-system.jpg',
      features: [
        { icon: '🌿', title: 'Modern Greenhouse', description: 'Lingkungan budidaya terstruktur yang dirancang untuk menjaga kestabilan pertumbuhan tanaman.' },
        { icon: '💡', title: 'Innovation-Driven', description: 'Rekonstruksi dan pengembangan fasilitas yang didorong oleh solusi praktis dan perbaikan berkelanjutan.' },
        { icon: '🌱', title: 'Quality Cultivation', description: 'Tanaman dibudidayakan secara terawat di dalam sistem hidroponik dan ruang tumbuh yang terpantau.' }
      ]
    },
    about: {
      status: 'PUBLISHED',
      introTitle: 'About Plantera House',
      introText: 'Kenali Plantera House lebih dekat—mulai dari latar belakang, fokus kegiatan, hingga arah pengembangan greenhouse dan budidaya tanaman.',
      mainPhoto: 'images/hero-greenhouse.jpg',
      storyTitle: 'Our Story',
      backgroundStory: 'Plantera House berawal dari gagasan untuk menghadirkan ruang budidaya tanaman yang lebih teratur, bersih, dan adaptif terhadap perubahan cuaca. Sejak tahun 2022, Plantera House menjalankan kegiatan yang berfokus pada budidaya tanaman hortikultura berbasis lingkungan terkendali dan pengujian sistem tanam hidroponik.\n\nDalam perkembangannya, Plantera House melakukan pembenahan menyeluruh pada infrastruktur serta tata kelola ruang tanam. Salah satu bagian pengembangan tersebut adalah proyek rekonstruksi struktur atap, sistem ventilasi, dan jalur irigasi greenhouse guna mengatasi suhu berlebih serta meningkatkan efisiensi sirkulasi air.\n\nSaat ini, Plantera House berfokus pada optimalisasi budidaya tanaman di dalam greenhouse modern dan terus mengembangkan pendekatan inovasi teknis untuk mendukung ketahanan dan kualitas hasil tanam secara berkelanjutan.',
      storyMeta: {
        yearEstablished: '2022',
        location: 'Jawa Barat, Indonesia',
        founders: 'Tim Pengembang Plantera House'
      },
      storyPhotos: [
        { src: 'images/innovation-before.jpg', caption: 'Dokumentasi kondisi awal greenhouse sebelum rekonstruksi' },
        { src: 'images/innovation-after.jpg', caption: 'Perkembangan struktur greenhouse pasca rekonstruksi' },
        { src: 'images/hydroponic-system.jpg', caption: 'Kondisi ruang budidaya Plantera House saat ini' }
      ],
      profileTitle: 'Who We Are',
      whoWeAre: 'Unit usaha dan pusat budidaya hortikultura berbasis greenhouse modern yang berorientasi pada inovasi.',
      whatWeDo: 'Membudidayakan tanaman sayuran daun dan herbal serta mengembangkan sistem pendukung greenhouse.',
      mainFocus: 'Pengelolaan lingkungan tumbuh terkendali, hidroponik, dan rekonstruksi fasilitas greenhouse.',
      mainApproach: 'Pendekatan terukur melalui evaluasi masalah di lapangan, rekayasa struktur, dan pemantauan lingkungan.',
      scopeOfActivity: 'Budidaya tanaman di greenhouse, pengelolaan sistem hidroponik, dan dokumentasi inovasi pengembangan fasilitas.',
      profileParagraph: 'Plantera House adalah unit budidaya pertanian modern yang bergerak di bidang pengembangan greenhouse dan produksi tanaman hortikultura. Kegiatan utama kami meliputi budidaya tanaman berbasis sistem hidroponik serta penyempurnaan sarana prasarana greenhouse, dengan fokus pada kualitas lingkungan tumbuh dan efisiensi sumber daya. Dalam menjalankan kegiatan tersebut, kami menerapkan pendekatan teknis bertahap yang berbasis pada kebutuhan nyata tanaman dan kondisi operasional di lapangan.',
      visionTitle: 'Our Vision',
      vision: 'Menjadi fasilitas greenhouse modern yang rujukan dalam budidaya tanaman berkualitas melalui integrasi rekayasa lingkungan tumbuh dan inovasi pertanian berkelanjutan.',
      missionTitle: 'Our Mission',
      missionList: [
        'Menyelenggarakan budidaya tanaman hortikultura di dalam lingkungan greenhouse yang bersih, terpantau, dan terstruktur.',
        'Mengembangkan dan merekonstruksi sistem pendukung greenhouse untuk meningkatkan efisiensi air, nutrisi, dan sirkulasi udara.',
        'Mendokumentasikan setiap inovasi teknis secara transparan sebagai dasar perbaikan operasional yang berkelanjutan.',
        'Membangun komunikasi terbuka dan kolaborasi yang kredibel dengan mitra, komunitas, serta pihak yang tertarik pada pertanian modern.'
      ]
    },
    milestones: [
      { id: 1, phase: 'Establishment', year: '2022', title: 'Pendirian & Pemulaian Kegiatan', description: 'Inisiasi Plantera House dan pembangunan unit greenhouse tahap awal untuk uji coba budidaya tanaman hortikultura.', isPlan: false, photo: 'images/innovation-before.jpg' },
      { id: 2, phase: 'Greenhouse Development', year: '2023', title: 'Pengembangan Sistem Tanam', description: 'Penerapan instalasi hidroponik dasar, penataan meja tanam, serta pengorganisasian zona budidaya dan pengairan.', isPlan: false, photo: 'images/hydroponic-system.jpg' },
      { id: 3, phase: 'Reconstruction', year: '2024', title: 'Rekonstruksi Struktur & Ventilasi', description: 'Pembaruan rangka atap, pemasangan plastik UV dan insect net, serta penataan ulang sirkulasi udara dan saluran nutrisi.', isPlan: false, photo: 'images/innovation-after.jpg' },
      { id: 4, phase: 'Innovation Development', year: '2025', title: 'Pengembangan Inovasi Lingkungan', description: 'Integrasi panel kontrol pengairan, sistem monitoring suhu-kelembapan harian, dan optimalisasi efisiensi air tertutup.', isPlan: false, photo: 'images/facility-control.jpg' },
      { id: 5, phase: 'Future Development', year: '2026–2027 (Rencana)', title: 'Rencana Pengembangan Lanjutan', description: 'Rencana perluasan zona tanaman varietas baru serta penyempurnaan pencatatan data iklim mikro secara otomatis.', isPlan: true, photo: 'images/hero-greenhouse.jpg' }
    ],
    highlights: [
      { id: 1, icon: '🌿', title: 'Modern Greenhouse', description: 'Struktur greenhouse yang dirancang rapi dengan pelindung UV dan jaring anti-serangga untuk menjaga kebersihan area tanam.' },
      { id: 2, icon: '🌡️', title: 'Controlled Growing Environment', description: 'Sirkulasi udara, pencahayaan, dan kelembapan dikelola melalui kombinasi ventilasi alami dan kontrol lingkungan.' },
      { id: 3, icon: '🔧', title: 'Innovative Reconstruction', description: 'Pembaruan infrastruktur greenhouse dilakukan berdasarkan evaluasi kendala nyata guna meningkatkan fungsi ruang budidaya.' },
      { id: 4, icon: '🤖', title: 'Smart Agriculture Approach', description: 'Pengelolaan pengairan, nutrisi, dan pemantauan kondisi ruang tanam dijalankan secara terstruktur dan terukur.' },
      { id: 5, icon: '🌱', title: 'Quality Plant Cultivation', description: 'Setiap tanaman dirawat dalam sistem hidroponik yang bersih untuk mendukung pertumbuhan yang sehat dan seragam.' }
    ],
    footer: {
      description: 'Plantera House berfokus pada pengelolaan greenhouse modern dan budidaya tanaman terkendali, dengan kegiatan yang mencakup pengembangan greenhouse, inovasi, dan budidaya tanaman berdasarkan informasi resmi perusahaan.'
    }
  };
}

function getDefaultGreenhouse() {
  return {
    overview: {
      title: 'Our Greenhouse',
      intro: 'Greenhouse Plantera House menjadi lingkungan untuk kegiatan budidaya tanaman dan pengembangan sistem pendukungnya. Halaman ini memperkenalkan gambaran greenhouse, fasilitas, sistem hidroponik, dan kondisi lingkungan berdasarkan informasi aktual.',
      mainPhoto: 'images/hero-greenhouse.jpg',
      photos: [
        { src: 'images/hero-greenhouse.jpg', caption: 'Tampak luar greenhouse Plantera House' },
        { src: 'images/hydroponic-system.jpg', caption: 'Tampak dalam area budidaya dan jalur hidroponik' },
        { src: 'images/innovation-after.jpg', caption: 'Struktur atap galvanis dan ventilasi puncak' }
      ],
      location: 'Jawa Barat, Indonesia (Area Budidaya Plantera House)',
      type: 'Greenhouse Rangka Galvanis Atap Polikarbonat/UV & Insect Net',
      dimensions: '± 400 m² (Zona Budidaya & Utilitas)',
      purpose: 'Mendukung budidaya tanaman hortikultura secara bersih dan terkendali serta menjadi ruang pengembangan inovasi infrastruktur pertanian.',
      constructionYear: 'Dibangun 2022 · Direkonstruksi 2024',
      description: 'Greenhouse Plantera House dirancang sebagai lingkungan budidaya terlindung yang memisahkan tanaman dari paparan hujan berlebih dan serangan hama langsung. Dengan tata letak zona tanam, instalasi air, serta panel pengendali yang terorganisir, aktivitas pemeliharaan tanaman dan pengujian perbaikan sistem dapat berlangsung secara konsisten sepanjang tahun.',
      characteristics: [
        'Struktur rangka baja galvanis tahan karat dengan atap pelindung UV transparan',
        'Dinding sekeliling dilengkapi jaring serangga (insect screen) untuk perlindungan hama',
        'Sistem ventilasi atap dan sirkulasi udara silang guna mengurangi akumulasi panas',
        'Pemisahan jelas antara zona budidaya, instalasi tandon nutrisi, dan area persiapan'
      ]
    },
    facilities: [
      {
        id: 1,
        slug: 'zona-budidaya-hidroponik',
        published: true,
        status: 'AKTIF',
        category: 'Area Budidaya',
        name: 'Zona Budidaya Hidroponik & Meja Tanam',
        locationInGreenhouse: 'Area Utama Bagian Tengah Greenhouse',
        photo: 'images/hydroponic-system.jpg',
        shortDescription: 'Area utama tempat penempatan instalasi meja tanam hidroponik dan bedeng budidaya sayuran daun serta herbal.',
        functionDetail: 'Menjadi pusat pertumbuhan tanaman dari fase pindah tanam hingga masa panen dalam lingkungan yang bersih dan tertata.',
        usageDetail: 'Meja tanam disusun sejajar dengan jalur akses selebar 1 meter agar memudahkan inspeksi harian, penyulaman, serta pembersihan saluran.',
        detailedDescription: 'Zona budidaya merupakan bagian terbesar dari greenhouse Plantera House. Meja tanam ditinggikan dari permukaan lantai untuk menjaga kebersihan akar, meminimalkan risiko kontaminasi tanah, dan mempermudah ergonomi kerja tim budidaya.'
      },
      {
        id: 2,
        slug: 'instalasi-tandon-nutrisi',
        published: true,
        status: 'AKTIF',
        category: 'Instalasi Air & Nutrisi',
        name: 'Stasiun Tandon Air & Pencampuran Nutrisi',
        locationInGreenhouse: 'Sisi Barat Zona Utilitas',
        photo: 'images/facility-control.jpg',
        shortDescription: 'Unit penyimpanan air baku, pencampuran larutan nutrisi, dan distribusi aliran ke seluruh jalur tanam.',
        functionDetail: 'Menyediakan pasokan air bersih dan larutan nutrisi terukur yang disirkulasikan secara berkala ke jalur hidroponik.',
        usageDetail: 'Air baku disaring melalui filter sedimen sebelum masuk ke tandon nutrisi. Tim mengecek nilai EC/PPM dan pH secara rutin sebelum pompa mengalirkan larutan ke meja tanam.',
        detailedDescription: 'Stasiun ini terdiri dari tandon air tertutup untuk mencegah pertumbuhan lumut, pompa sirkulasi, saringan partikel halus, dan jalur pipa manifold pembagi.'
      },
      {
        id: 3,
        slug: 'panel-kontrol-monitoring',
        published: true,
        status: 'AKTIF',
        category: 'Panel Kontrol',
        name: 'Panel Kontrol Irigasi & Pemantauan Lingkungan',
        locationInGreenhouse: 'Ruang Utilitas Pintu Masuk',
        photo: 'images/innovation-after.jpg',
        shortDescription: 'Pusat pengaturan jadwal pompa irigasi, bukaan ventilasi atap, serta pembacaan sensor kondisi ruang.',
        functionDetail: 'Mengatur waktu nyala-mati pompa nutrisi, sistem ventilasi atap, dan menampilkan indikator suhu serta kelembapan ruang.',
        usageDetail: 'Operator memeriksa panel setiap pagi dan sore, menyesuaikan jadwal irigasi serta ventilasi sesuai fase pertumbuhan tanaman dan kondisi cuaca luar.',
        detailedDescription: 'Panel kontrol mengintegrasikan timer otomatis untuk pompa distribusi dan aktuator ventilasi atap dengan pengaman kelistrikan area lembap.'
      },
      {
        id: 4,
        slug: 'area-persiapan-penyimpanan',
        published: true,
        status: 'DALAM PENGEMBANGAN',
        category: 'Area Penyimpanan & Persiapan',
        name: 'Area Penyemaian & Penyimpanan Peralatan',
        locationInGreenhouse: 'Sisi Timur Dekat Zona Akses',
        photo: 'images/hero-greenhouse.jpg',
        shortDescription: 'Ruang khusus untuk penyemaian benih awal, penyimpanan media tanam, serta perlengkapan perawatan harian.',
        functionDetail: 'Menjaga bahan baku semai (rockwool, benih, tray) tetap kering dan higienis sebelum dipindahkan ke jalur hidroponik utama.',
        usageDetail: 'Bibit disemai di rak khusus berpeneduh selama 10–14 hari hingga perakaran kuat sebelum pindah tanam ke zona budidaya.',
        detailedDescription: 'Area ini sedang dalam penyempurnaan penataan rak penyimpanan tertutup dan meja kerja penyemaian agar alur kerja dari benih hingga pindah tanam semakin ringkas.'
      }
    ],
    hydroponicSystem: {
      title: 'Hydroponic System',
      systemType: 'NFT (Nutrient Film Technique) Sirkulasi Tertutup',
      waterSource: 'Air baku bersih yang melalui proses filtrasi sedimen sebelum ditampung di tandon utama',
      nutrientManagement: 'Larutan nutrisi AB Mix yang diracik dan dikontrol konsentrasinya sesuai kebutuhan tiap fase tanaman',
      mainComponents: 'Gully/pipa tanam food-grade, tandon nutrisi tertutup, pompa sirkulasi, filter sedimen, serta jaringan pipa distribusi',
      supportedPlants: 'Selada Hijau (Romaine & Butterhead), Sweet Basil, dan Sayuran Daun Hidroponik',
      overview: 'Plantera House menggunakan sistem hidroponik NFT (Nutrient Film Technique) untuk mendukung budidaya sayuran daun dan tanaman herbal yang bersih dan terukur. Dalam sistem ini, larutan air dan nutrisi dialirkan tipis secara kontinu melalui kemiringan gully menuju akar tanaman, lalu kembali ke tandon penampungan untuk disirkulasikan ulang.',
      howItSupports: 'Sistem dipilih karena mampu menghemat penggunaan air secara signifikan dibandingkan penanaman konvensional di tanah terbuka, menjaga kebersihan hasil panen, serta memudahkan penyesuaian nutrisi secara tepat. Operasionalnya didukung oleh pompa sirkulasi berjadwal, penyaring air ganda, manifold pembagi tekanan, dan tandon tertutup guna menjaga kestabilan larutan.',
      benefits: [
        'Sirkulasi air dan nutrisi tertutup mengurangi pemborosan air harian',
        'Area perakaran bersih dan terhindar dari gulma maupun patogen tular tanah',
        'Pertumbuhan tanaman lebih seragam karena distribusi nutrisi merata di setiap jalur',
        'Mempermudah pemeliharaan harian, pembersihan saluran, dan panen'
      ],
      photos: [
        { src: 'images/hydroponic-system.jpg', caption: 'Jalur tanam hidroponik NFT di Plantera House' },
        { src: 'images/facility-control.jpg', caption: 'Unit tandon nutrisi, manifold, dan kontrol aliran air' }
      ]
    },
    conditions: [
      { id: 1, parameter: 'Suhu Lingkungan (Temperature)', value: '24°C – 30°C (Rentang Pemantauan Operasional)', measurementTime: 'Pemantauan rutin pagi, siang, dan sore hari', toolSource: 'Thermo-hygrometer digital di zona tengah greenhouse', managementNote: 'Dikelola melalui bukaan ventilasi atap, sirkulasi udara silang, dan penggunaan jaring peneduh saat intensitas matahari siang tinggi.', icon: '🌡️' },
      { id: 2, parameter: 'Kelembapan Udara (Humidity)', value: '60% – 75% RH', measurementTime: 'Pemantauan bersamaan dengan suhu ruangan setiap hari', toolSource: 'Sensor kelembapan digital ruang budidaya', managementNote: 'Sirkulasi udara dijaga agar kelembapan tidak mengendap berlebihan pada malam atau musim hujan untuk menekan risiko jamur daun.', icon: '💧' },
      { id: 3, parameter: 'Intensitas Cahaya & Naungan', value: 'Atap UV + Shading Net 55%', measurementTime: 'Penyesuaian mekanis sesuai kondisi cuaca musiman', toolSource: 'Inspeksi visual dan lapisan peneduh atap', managementNote: 'Atap polikarbonat/UV meneruskan cahaya fotosintesis secara optimal sekaligus menyaring radiasi berlebih dan melindungi tanaman dari terpaan hujan langsung.', icon: '☀️' },
      { id: 4, parameter: 'Sirkulasi & Perlindungan Hama', value: 'Ventilasi Atap + Insect Net Rapat', measurementTime: 'Kontrol struktur berkelanjutan sepanjang siklus tanam', toolSource: 'Pemeriksaan fisik jaring keliling dan panel ventilasi', managementNote: 'Kombinasi insect screen pada dinding samping dan ventilasi atas memastikan pertukaran udara tetap lancar sekaligus menghalau serangga pengganggu.', icon: '🌬️' }
    ]
  };
}

function getDefaultInnovations() {
  return {
    categories: ['Greenhouse Structure', 'Environmental Control', 'Hydroponic System', 'Irrigation', 'Monitoring', 'Automation', 'Energy Efficiency', 'Sustainability', 'Other'],
    innovations: [
      {
        id: 1,
        slug: 'rekonstruksi-struktur-atap-ventilasi',
        published: true,
        name: 'Rekonstruksi Struktur Atap & Ventilasi Silang',
        category: 'Greenhouse Structure',
        shortDescription: 'Pembaruan rangka baja galvanis, atap polikarbonat UV, serta sistem ventilasi atas untuk mengatasi penumpukan panas dan kebocoran pada struktur lama.',
        fullDescription: '<h3>Latar Belakang & Tujuan</h3><p>Pada struktur greenhouse awal, rangka konvensional dan naungan lama mengalami pelapukan serta tidak memiliki jalur pembuangan udara panas yang memadai. Kondisi ini menyebabkan suhu di dalam ruang tanam meningkat tajam pada siang hari dan memengaruhi keseragaman pertumbuhan tanaman.</p><h3>Konsep & Cara Kerja Rekonstruksi</h3><p>Rekonstruksi dilakukan dengan mengganti rangka utama menggunakan baja galvanis anti-karat berdesain atap tinggi yang dilengkapi bukaan ventilasi atas bermotor/mekanis. Dinding samping dipasangi <em>insect screen</em> rapat sehingga udara segar dapat masuk dari samping dan udara panas terdorong keluar melalui celah atap.</p><h3>Bagian Greenhouse yang Diubah</h3><ul><li>Rangka utama dan kuda-kuda atap di seluruh zona budidaya</li><li>Penutup atap dari material lama ke panel polikarbonat/plastik UV ketebalan standar pertanian</li><li>Pemasangan jaring serangga menyeluruh pada perimeter dinding samping</li></ul>',
        mainPhoto: 'images/innovation-after.jpg',
        additionalPhotos: [
          { src: 'images/innovation-before.jpg', caption: 'Kondisi sebelum rekonstruksi — struktur lama dan peneduh tidak merata' },
          { src: 'images/innovation-after.jpg', caption: 'Kondisi setelah rekonstruksi — rangka galvanis baru dan ventilasi atap' },
          { src: 'images/hydroponic-system.jpg', caption: 'Hasil akhir tata ruang budidaya pasca rekonstruksi' },
          { src: 'images/hero-greenhouse.jpg', caption: 'Tampak eksterior greenhouse setelah selesai direkonstruksi' }
        ],
        challenge: {
          previousCondition: 'Greenhouse menggunakan rangka sederhana dengan jarak atap rendah dan penutup yang mulai mengalami kerusakan akibat cuaca.',
          identifiedProblem: 'Sirkulasi udara panas terperangkap di bagian atas tanaman pada siang hari dan muncul kebocoran air hujan di beberapa titik sambungan.',
          limitations: 'Tanaman daun mudah mengalami stres panas dan area kerja menjadi lembap tidak merata saat hujan turun.',
          reasonForImprovement: 'Diperlukan struktur yang lebih kokoh, kedap bocor, dan mampu membuang panas secara efektif demi menjaga kestabilan lingkungan budidaya.'
        },
        solution: {
          whatItIs: 'Rekonstruksi menyeluruh menggunakan rangka pipa baja galvanis dengan ventilasi atap terintegrasi dan dinding insect net.',
          whySelected: 'Desain ventilasi puncak memanfaatkan konveksi alami sehingga efektif menurunkan penumpukan panas dengan konsumsi energi minimal.',
          howImplemented: 'Pembongkaran bertahap atap lama, pemasangan pondasi serta rangka galvanis baru, instalasi panel atap UV, lalu penutupan perimeter dengan insect screen.',
          affectedArea: 'Seluruh bangunan utama greenhouse zona budidaya (area ± 400 m²).',
          howItWorks: 'Udara luar masuk melalui dinding berjaring, menyerap panas ruang tanam, lalu naik dan keluar secara kontinu melalui bukaan ventilasi puncak atap.',
          photos: ['images/innovation-after.jpg']
        },
        benefits: [
          { icon: '🌬️', text: 'Sirkulasi udara lebih lancar berkat jalur konveksi panas di puncak atap' },
          { icon: '🛡️', text: 'Perlindungan fisik lebih baik dari hujan langsung dan serangan serangga' },
          { icon: '☀️', text: 'Distribusi pencahayaan lebih merata ke seluruh meja tanam di dalam ruangan' }
        ],
        technicalInfo: {
          enabled: true,
          fields: [
            { label: 'Material Rangka', value: 'Pipa Baja Galvanis Hot-Dip Anti-Karat' },
            { label: 'Penutup Atap', value: 'Panel Polikarbonat / Plastik UV Pertanian' },
            { label: 'Dinding Samping', value: 'Insect Screen Net Kerapatan Tinggi' },
            { label: 'Tipe Ventilasi', value: 'Ventilasi Puncak Atap dengan Mekanisme Penggerak' },
            { label: 'Metode Instalasi', value: 'Sistem sambungan baut & klem tanpa pengelasan berlebih di atas area tanam' }
          ]
        },
        beforeAfter: {
          enabled: true,
          beforePhoto: 'images/innovation-before.jpg',
          afterPhoto: 'images/innovation-after.jpg',
          description: 'Perbandingan visual menunjukkan perubahan signifikan dari struktur rangka lama yang rendah dan mulai berkarat menjadi struktur baja galvanis kokoh dengan pencahayaan merata dan ventilasi puncak.'
        },
        timeline: {
          enabled: true,
          steps: [
            { phase: 'Problem', title: 'Identifikasi Masalah Struktur Lama', date: 'Awal 2024', description: 'Audit kondisi atap bocor, akumulasi panas siang hari, dan keterbatasan perlindungan hama.', photo: 'images/innovation-before.jpg' },
            { phase: 'Design', title: 'Perancangan Desain Ventilasi Atap', date: 'Pertengahan 2024', description: 'Penyusunan desain rangka galvanis dengan bukaan ventilasi atas dan perhitungan aliran udara silang.', photo: '' },
            { phase: 'Reconstruction', title: 'Proses Rekonstruksi Rangka', date: 'Pertengahan 2024', description: 'Pembongkaran atap lama, pemasangan kolom serta rangka atap baru di zona utama.', photo: '' },
            { phase: 'Implementation', title: 'Pemasangan Atap UV & Insect Net', date: 'Akhir 2024', description: 'Instalasi lapisan penutup UV, klem pengunci, dan penutupan dinding samping dengan jaring serangga.', photo: 'images/innovation-after.jpg' },
            { phase: 'Result', title: 'Greenhouse Siap Beroperasi Optimal', date: 'Akhir 2024', description: 'Zona budidaya kembali beroperasi dengan lingkungan ruang yang lebih sejuk, terang, dan bersih.', photo: 'images/hero-greenhouse.jpg' }
          ]
        },
        additionalInfo: 'Seluruh proses rekonstruksi didokumentasikan secara internal untuk menjadi acuan perawatan jangka panjang Plantera House.',
        order: 1
      },
      {
        id: 2,
        slug: 'integrasi-hidroponik-sirkulasi-tertutup',
        published: true,
        name: 'Integrasi Sistem Sirkulasi Hidroponik NFT Tertutup',
        category: 'Hydroponic System',
        shortDescription: 'Penataan ulang meja tanam NFT dengan sistem resirkulasi tertutup dan filtrasi ganda untuk efisiensi air serta kestabilan suplai nutrisi tanaman daun.',
        fullDescription: '<h3>Konsep Sistem Resirkulasi</h3><p>Sistem hidroponik di Plantera House dirancang agar larutan nutrisi yang telah melewati perakaran tanaman di setiap jalur gully tidak terbuang, melainkan ditampung kembali pada pipa pengumpul dan dialirkan menuju tandon utama melalui saringan.</p><h3>Optimalisasi Aliran & Kebersihan</h3><p>Kemiringan meja tanam diatur seragam agar aliran larutan nutrisi tipis (<em>nutrient film</em>) tidak menggenang dan kadar oksigen terlarut tetap terjaga sepanjang saluran tanam.</p>',
        mainPhoto: 'images/hydroponic-system.jpg',
        additionalPhotos: [
          { src: 'images/hydroponic-system.jpg', caption: 'Jalur tanam NFT dengan jarak tanam rapi dan bersih' },
          { src: 'images/facility-control.jpg', caption: 'Panel dan sistem pendukung tandon sirkulasi' }
        ],
        challenge: {
          previousCondition: 'Jalur pengairan sebelumnya masih terpisah-pisah per meja tanpa sistem penyaringan terpadu pada aliran balik.',
          identifiedProblem: 'Debu dan sisa akar halus berpotensi menyumbat selang distribusi kecil dan membuat aliran ke ujung meja menjadi tidak merata.',
          limitations: 'Diperlukan pengecekan manual yang lebih sering pada setiap ujung selang dan pergantian air lebih boros.',
          reasonForImprovement: 'Menghadirkan sistem sirkulasi tertutup yang lebih efisien dalam pemakaian air sekaligus mudah dibersihkan.'
        },
        solution: {
          whatItIs: 'Instalasi meja NFT dengan pipa manifold bertekanan merata, filter sedimen sebelum masuk saluran, serta saluran balik tertutup ke tandon.',
          whySelected: 'Sirkulasi tertutup menjaga larutan nutrisi tetap terpakai optimal dan mencegah kontaminasi cahaya yang memicu lumut.',
          howImplemented: 'Penyetelan kemiringan rangka meja tanam, pemasangan gully food-grade berpenutup rapat, serta integrasi manifold dan filter.',
          affectedArea: 'Zona Budidaya Sayuran Daun di bagian tengah greenhouse.',
          howItWorks: 'Pompa mendorong larutan nutrisi melalui filter menuju pipa distribusi bagian hulu tiap gully, mengalir tipis melewati akar, lalu kembali ke tandon.',
          photos: ['images/hydroponic-system.jpg']
        },
        benefits: [
          { icon: '💧', text: 'Penggunaan air lebih hemat karena larutan disirkulasikan kembali dalam jalur tertutup' },
          { icon: '🌱', text: 'Pasokan oksigen dan nutrisi ke akar lebih merata dari hulu hingga hilir meja tanam' },
          { icon: '🧹', text: 'Saluran gully mudah dibuka dan dibersihkan di setiap pergantian siklus tanam' }
        ],
        technicalInfo: {
          enabled: true,
          fields: [
            { label: 'Metode Tanam', value: 'NFT (Nutrient Film Technique) Sirkulasi Tertutup' },
            { label: 'Material Gully', value: 'PVC / UPVC Food-Grade Putih Anti-Lumut' },
            { label: 'Filtrasi', value: 'Filter sedimen inline sebelum jalur distribusi' },
            { label: 'Komponen Utama', value: 'Tandon tertutup, pompa sirkulasi, pipa manifold, gully tanam' }
          ]
        },
        beforeAfter: { enabled: false, beforePhoto: null, afterPhoto: null, description: '' },
        timeline: {
          enabled: true,
          steps: [
            { phase: 'Problem', title: 'Evaluasi Ketidakmerataan Aliran', date: '2024', description: 'Ditemukan penyumbatan partikel halus pada jalur distribusi meja lama.', photo: '' },
            { phase: 'Design', title: 'Desain Ulang Manifold & Kemiringan', date: '2024', description: 'Penentuan titik pembagi aliran dan penambahan unit filter inline.', photo: '' },
            { phase: 'Implementation', title: 'Pemasangan Gully & Sistem Balik', date: '2025', description: 'Instalasi NFT baru pada meja utama zona budidaya.', photo: 'images/hydroponic-system.jpg' },
            { phase: 'Result', title: 'Aliran Stabil & Efisien', date: '2025', description: 'Sirkulasi berjalan konsisten mendukung pertumbuhan sayuran daun harian.', photo: '' }
          ]
        },
        additionalInfo: '',
        order: 2
      },
      {
        id: 3,
        slug: 'sistem-kontrol-irigasi-pemantauan-lingkungan',
        published: true,
        name: 'Sistem Kontrol Irigasi & Pemantauan Lingkungan Terpusat',
        category: 'Environmental Control',
        shortDescription: 'Sentralisasi kontrol timer pengairan, manifold nutrisi, dan alat ukur lingkungan dalam satu panel operasional guna mempermudah pemantauan harian greenhouse.',
        fullDescription: '<h3>Mengapa Kontrol Terpusat Diperlukan</h3><p>Sebelumnya, pengoperasian pompa pengairan dan pemeriksaan kondisi ruang dilakukan secara terpisah di beberapa titik. Dengan sentralisasi ke satu panel operasional, tim budidaya dapat mengontrol jadwal irigasi serta memantau parameter lingkungan secara jauh lebih cepat dan teratur.</p><h3>Integrasi Operasional</h3><p>Panel menggabungkan sistem pewaktu otomatis untuk sirkulasi hidroponik dan dosing pompa dengan proteksi kelistrikan khusus area lembap.</p>',
        mainPhoto: 'images/facility-control.jpg',
        additionalPhotos: [
          { src: 'images/facility-control.jpg', caption: 'Panel kontrol irigasi, manifold, dan pemantauan lingkungan' },
          { src: 'images/hydroponic-system.jpg', caption: 'Area budidaya yang terhubung dengan sistem kontrol' }
        ],
        challenge: {
          previousCondition: 'Pengoperasian pompa dan pengecekan kelistrikan tersebar di beberapa titik tanpa penjadwalan terpusat.',
          identifiedProblem: 'Risiko keterlambatan jadwal penyiraman atau ketidakteraturan tekanan aliran antar jalur.',
          limitations: 'Konsistensi waktu pengairan dan pemantauan kondisi ruang sulit dijaga secara manual.',
          reasonForImprovement: 'Dibutuhkan kontrol terpusat yang aman, rapi, dan dilengkapi indikator tekanan serta sensor terpadu.'
        },
        solution: {
          whatItIs: 'Pemasangan panel kontrol HMI terpusat berisi pengatur jadwal otomatis, pompa dosing, pressure gauge, serta pembacaan sensor lingkungan.',
          whySelected: 'Menghadirkan keandalan jadwal irigasi dan kemudahan inspeksi dalam satu titik kontrol yang aman dari percikan air.',
          howImplemented: 'Penarikan jalur kabel tertutup melalui konduit rapi menuju kabinet kontrol utama dan manifold baja/PVC di ruang utilitas.',
          affectedArea: 'Ruang Utilitas & seluruh jalur distribusi irigasi greenhouse.',
          howItWorks: 'Panel mengatur pompa sesuai jadwal yang ditetapkan, manometer memantau tekanan pipa, dan sensor menampilkan suhu serta kelembapan harian.',
          photos: ['images/facility-control.jpg']
        },
        benefits: [
          { icon: '⏱️', text: 'Jadwal pengairan lebih konsisten tanpa bergantung sepenuhnya pada sakelar manual' },
          { icon: '⚡', text: 'Penataan kelistrikan jauh lebih aman dan terlindung dari kelembapan area tanam' },
          { icon: '📊', text: 'Mempermudah pencatatan harian kondisi lingkungan dan tekanan aliran oleh tim operasional' }
        ],
        technicalInfo: {
          enabled: true,
          fields: [
            { label: 'Fungsi Kontrol', value: 'Kontrol HMI, Timer Irigasi & Dosing Nutrisi' },
            { label: 'Pelindung Panel', value: 'Kabinet Panel Tertutup Tahan Percikan' },
            { label: 'Parameter Dipantau', value: 'Suhu Ruang, Kelembapan Udara, Tekanan & Flow Meter' }
          ]
        },
        beforeAfter: { enabled: false, beforePhoto: null, afterPhoto: null, description: '' },
        timeline: { enabled: false, steps: [] },
        additionalInfo: '',
        order: 3
      }
    ]
  };
}

function getDefaultPlants() {
  return {
    plants: [
      {
        id: 1,
        slug: 'selada-hijau-romaine-butterhead',
        published: true,
        name: 'Selada Hijau (Romaine & Butterhead)',
        scientificName: 'Lactuca sativa',
        shortDescription: 'Sayuran daun bertekstur renyah dan segar yang dibudidayakan secara bersih pada saluran hidroponik NFT Plantera House.',
        mainPhoto: 'images/plant-lettuce.jpg',
        additionalPhotos: [
          { src: 'images/plant-lettuce.jpg', caption: 'Pertumbuhan selada Romaine dan Butterhead pada jalur hidroponik' },
          { src: 'images/hydroponic-system.jpg', caption: 'Sistem saluran NFT tempat budidaya selada' }
        ],
        description: 'Selada hijau varietas Romaine dan Butterhead merupakan tanaman daun utama yang dibudidayakan di Plantera House. Tumbuh di dalam lingkungan greenhouse yang terlindung dari hujan deras dan serangga, daun selada berkembang bersih dengan warna hijau segar dan tekstur renyah.',
        growingInformation: 'Sistem / Metode Budidaya: Hidroponik NFT (Nutrient Film Technique) sirkulasi tertutup.\nMedia Tanam: Rockwool pada tahap semai sebelum dipindahkan ke netpot saluran NFT.\nKebutuhan Lingkungan: Pencahayaan merata dengan sirkulasi udara baik agar daun tidak mengalami tip-burn.\nKarakteristik Pertumbuhan: Membentuk roset daun bertahap dengan perakaran putih bersih di dalam aliran tipis larutan nutrisi.\nCatatan Perawatan: Pengecekan kestabilan aliran nutrisi, kebersihan gully, serta kontrol hama preventif melalui insect net.',
        environmentalRequirements: {
          temperature: 'Area budidaya sejuk–sedang (dipantau harian di ruang tanam)',
          humidity: 'Kelembapan terjaga dengan sirkulasi udara silang yang baik',
          lighting: 'Cahaya matahari tersaring melalui atap UV & naungan paranet',
          growingEnvironment: 'Saluran Hidroponik NFT Tertutup dalam Greenhouse',
          generalCharacteristics: 'Tanaman daun siklus cepat dengan kebutuhan air dan nutrisi teratur'
        },
        additionalInfo: 'Informasi ini bersifat pengenalan profil tanaman yang dibudidayakan di Plantera House dan bukan penawaran penjualan.',
        order: 1
      },
      {
        id: 2,
        slug: 'sweet-basil-herbal',
        published: true,
        name: 'Sweet Basil & Herbal Aromatik',
        scientificName: 'Ocimum basilicum',
        shortDescription: 'Tanaman herbal aromatik berdaun lebar dan harum yang tumbuh optimal di zona budidaya hidroponik Plantera House.',
        mainPhoto: 'images/plant-basil.jpg',
        additionalPhotos: [
          { src: 'images/plant-basil.jpg', caption: 'Daun Sweet Basil dan herbal segar di jalur hidroponik' },
          { src: 'images/hydroponic-system.jpg', caption: 'Suasana ruang budidaya tanaman Plantera House' }
        ],
        description: 'Sweet Basil bersama tanaman herbal pendamping merupakan komoditas aromatik yang dibudidayakan di Plantera House. Lingkungan greenhouse yang bersih menjadikan helaian daun tumbuh utuh, beraroma kuat, serta bebas dari kotoran tanah maupun gigitan serangga.',
        growingInformation: 'Sistem / Metode Budidaya: Hidroponik sirkulasi tertutup.\nMedia Tanam: Rockwool / media tanam porus bersih.\nKebutuhan Lingkungan: Paparan cahaya merata dan aliran nutrisi seimbang.\nKarakteristik Pertumbuhan: Tumbuh merimbun dengan percabangan aktif ketika dilakukan pemangkasan pucuk secara berkala.\nCatatan Perawatan: Pemangkasan bunga awal agar energi tanaman tetap terfokus pada pertumbuhan daun aromatik.',
        environmentalRequirements: {
          temperature: 'Suhu ruang hangat–sedang yang stabil',
          humidity: 'Kelembapan sedang dengan aliran udara baik di sekitar daun',
          lighting: 'Cahaya terang merata dari atap greenhouse UV',
          growingEnvironment: 'Zona Budidaya Hidroponik Terkendali',
          generalCharacteristics: 'Tanaman herbal aromatik dengan percabangan daun lebat'
        },
        additionalInfo: '',
        order: 2
      },
      {
        id: 3,
        slug: 'sayuran-daun-hidroponik-terpadu',
        published: true,
        name: 'Sayuran Daun Hidroponik (Zona Produksi)',
        scientificName: 'Brassica rapa & Lactuca spp.',
        shortDescription: 'Beragam komoditas sayuran daun hijau yang dibudidayakan secara bertahap dan terukur pada meja tanam NFT Plantera House.',
        mainPhoto: 'images/hydroponic-system.jpg',
        additionalPhotos: [
          { src: 'images/hydroponic-system.jpg', caption: 'Barisan saluran hidroponik dengan tanaman sayuran daun' },
          { src: 'images/plant-lettuce.jpg', caption: 'Detail pertumbuhan tanaman daun di meja tanam' }
        ],
        description: 'Zona produksi sayuran daun di Plantera House mengelola penanaman bergilir agar proses penyemaian, pindah tanam, pemeliharaan, hingga pemanenan berjalan berkesinambungan dalam kondisi lingkungan greenhouse yang terkendali.',
        growingInformation: 'Sistem / Metode Budidaya: Hidroponik NFT bertahap (rotasi zona semai dan pembesaran).\nMedia Tanam: Rockwool steril.\nKebutuhan Lingkungan: Suplai larutan nutrisi terjaga dan ventilasi ruang optimal.\nKarakteristik Pertumbuhan: Kanopi daun tumbuh seragam di atas saluran gully putih.\nCatatan Perawatan: Penjadwalan pembersihan gully pasca panen dan pemantauan kestabilan aliran air.',
        environmentalRequirements: {
          temperature: 'Suhu operasional greenhouse terpantau harian',
          humidity: 'Kelembapan seimbang dengan ventilasi atap',
          lighting: 'Cahaya merata sepanjang zona meja tanam',
          growingEnvironment: 'Meja Tanam NFT Sirkulasi Tertutup',
          generalCharacteristics: 'Budidaya terstruktur dengan siklus rotasi teratur'
        },
        additionalInfo: 'Seluruh tanaman dipantau kebersihan dan kondisi tumbuhnya tanpa penggunaan tanah terbuka.',
        order: 3
      }
    ]
  };
}
