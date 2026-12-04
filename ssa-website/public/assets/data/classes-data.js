/* =====================================================================
   classes-data.js  —  DAFTAR KELAS PUBLIK SSA
   ---------------------------------------------------------------------
   INI FILE YANG PALING SERING ANDA EDIT.
   Satu blok { ... } = satu kelas. Daftar ini dipakai di Beranda, halaman
   Kelas Publik, dan halaman program. Jangan menulis data kelas di file HTML.

   CARA MENAMBAH KELAS BARU
   1. Salin SATU blok contoh di bagian "TEMPLATE" di bawah (dari { sampai },).
   2. Tempel di dalam tanda [ ] di bagian "DAFTAR KELAS" (di bawah tulisan
      "DAFTAR KELAS"). Salin hanya barisnya, bukan tanda komentar di sekitarnya.
   3. Ubah isinya. Simpan file. Selesai.

   ATURAN PENTING (agar website tidak rusak)
   - Setiap blok diakhiri koma  },
   - Teks selalu di dalam tanda kutip: 'seperti ini'
   - Bila ada tanda kutip di dalam teks, tulis dengan \'  atau gunakan tanda kutip ganda.
   - Informasi yang belum ada boleh DIKOSONGKAN ('') atau barisnya dihapus.
     Bagian yang kosong tidak akan tampil dan tidak merusak tampilan.
   - Jika satu blok salah tulis, blok lain tetap tampil. Pesan kesalahan
     muncul di Console browser (tekan F12 > Console), diawali "[SSA kelas]".
   - Teks yang mengandung kata "PLACEHOLDER" dianggap kosong dan tidak ditampilkan.

   PENJELASAN ISI
   slug              WAJIB. Nama pendek untuk alamat halaman: huruf kecil, angka, tanda hubung.
                     Contoh: 'effective-leadership'. Tidak boleh sama dengan kelas lain.
   title             WAJIB. Judul kelas.
   status            WAJIB. Pilih salah satu:
                       'segera-hadir'  -> tombol "Tanya via WhatsApp"
                       'dibuka'        -> tombol "Daftar Sekarang" (ke Google Form)
                       'ditutup'       -> tombol "Pendaftaran Ditutup"
   summary           Ringkasan 1-2 kalimat (tampil di kartu).
   description       Deskripsi lengkap untuk halaman program. Bisa beberapa paragraf:
                     ['Paragraf pertama.', 'Paragraf kedua.']
   category          Opsional. Contoh: 'leadership', 'sdm', 'sales', 'otomotif'.
   poster            Alamat file poster, contoh: '/assets/img/posters/effective-leadership.webp'
   posterAlt         Deskripsi poster untuk pembaca layar.
   startDate         Tanggal mulai, format TAHUN-BULAN-TANGGAL, contoh: '2026-12-03'
   endDate           Tanggal selesai (kosongkan bila hanya satu hari).
   timeText          Jam, teks bebas. Contoh: '08.30 - 16.30 WIB'
   venue             Nama tempat. Contoh: 'Nama hotel / gedung'
   city              Kota. Contoh: 'Bandung'
   mode              'offline', 'online', atau 'hybrid'
   price             Harga, teks bebas. Contoh: 'Rp 3.000.000'. Kosong = "Hubungi kami untuk informasi harga"
   priceNote         Catatan harga. Contoh: 'per peserta'
   registrationUrl   Link Google Form (harus diawali https://). Dipakai bila status 'dibuka'.
                     Bila kosong, tombol otomatis beralih ke WhatsApp (tidak ada tautan rusak).
   featured          true = diprioritaskan tampil di Beranda. false = biasa.
   visible           true = tampil. false = disembunyikan tanpa menghapus datanya.
   hasLandingPage    true HANYA bila halaman /programs/<slug>/ sudah dibuat (Tahap 3C).
                     Bila false, tidak ada tombol "Lihat detail".
   whatsappMessage   Opsional. Pesan WhatsApp khusus untuk kelas ini.
   ===================================================================== */

/* ------------------------- TEMPLATE (salin satu blok) -------------------------
{
  slug: 'isi-nama-pendek-kelas',
  title: 'Judul Kelas',
  status: 'segera-hadir',
  summary: '',
  description: [],
  category: '',
  poster: '',
  posterAlt: '',
  startDate: '',
  endDate: '',
  timeText: '',
  venue: '',
  city: 'Bandung',
  mode: 'offline',
  price: '',
  priceNote: '',
  registrationUrl: '',
  featured: false,
  visible: true,
  hasLandingPage: false
},
----------------------------------------------------------------------------- */

window.SSA_CLASSES = [

  /* ------------------------- DAFTAR KELAS ------------------------- */
  {
    slug: 'pelatihan-overhaul-batch-december',
    title: 'Pelatihan Overhaul Batch December',
    status: 'ditutup',
    summary: 'Tingkatkan kemampuan teknis dalam melakukan pekerjaan overhaul mesin.',
    description: [],
    category: 'otomotif',
    poster: '/assets/img/posters/Pelatihan%20Overhaul%20Batch%20December.jpeg',
    posterAlt: 'Poster Pelatihan Overhaul Batch December',
    startDate: '2026-12-01',
    endDate: '2026-12-04',
    timeText: '',
    venue: 'Training Center Toyota Smart Service, Jatiasih',
    city: 'Bekasi',
    mode: 'offline',
    price: 'Rp3.499.000',
    priceNote: 'di luar penginapan',
    registrationUrl: 'https://forms.gle/Qx9XozKVwgxU9cT8A',
    featured: true,
    visible: true,
    hasLandingPage: false,
    whatsappMessage: 'Halo SSA, saya ingin bertanya dan mendaftar Pelatihan Overhaul Batch December.'
  },
  {
    slug: 'annual-plan-budgeting-bengkel-2027',
    title: 'Annual Plan & Budgeting Bengkel 2027',
    status: 'ditutup',
    summary: 'Pelajari penyusunan rencana kerja dan anggaran tahunan untuk operasional bengkel.',
    description: [],
    category: 'otomotif',
    poster: '/assets/img/posters/Annual%20Bengkel%20Plan%20.jpeg',
    posterAlt: 'Poster Annual Plan & Budgeting Bengkel 2027',
    startDate: '2026-11-30',
    endDate: '2026-12-01',
    timeText: '',
    venue: 'Hotel Horison Bekasi',
    city: 'Bekasi',
    mode: 'offline',
    price: 'Rp2.750.000',
    priceNote: '',
    registrationUrl: 'https://forms.gle/nkrQsTw6FZcoXfK67',
    featured: true,
    visible: true,
    hasLandingPage: false,
    whatsappMessage: 'Halo SSA, saya ingin bertanya dan mendaftar Annual Plan & Budgeting Bengkel 2027.'
  },
  {
    slug: 'becoming-an-effective-leader',
    title: 'Becoming an Effective Leader',
    status: 'ditutup',
    summary: 'Latihan praktis untuk mengembangkan kemampuan memimpin, delegasi, komunikasi, dan pengambilan keputusan.',
    description: [],
    category: 'leadership',
    poster: '/assets/img/posters/Becoming%20an%20Effective%20Leader.jpeg',
    posterAlt: 'Poster Becoming an Effective Leader',
    startDate: '2026-12-10',
    endDate: '2026-12-11',
    timeText: '',
    venue: 'Hotel UTC Dago',
    city: 'Bandung',
    mode: 'offline',
    price: 'Rp2.000.000',
    priceNote: 'promo hingga 20 November 2026',
    registrationUrl: 'https://forms.gle/uwA3CH56eJ8T23UZ8',
    featured: true,
    visible: true,
    hasLandingPage: false,
    whatsappMessage: 'Halo SSA, saya ingin bertanya dan mendaftar Becoming an Effective Leader.'
  },
  {
    "slug": "webinar-profit-bengkel-bocor-di-mana",
    "title": "Webinar Gratis: Profit Bengkel Bocor di Mana? Cara Nemu dan Tutup Kebocoran Laba Bengkel",
    "status": "ditutup",
    "summary": "Webinar online yang membahas cara mengenali potensi kebocoran laba pada bengkel.",
    "description": [
      "Webinar ini membahas topik kebocoran laba pada operasional bengkel."
    ],
    "category": "Otomotif & Bengkel",
    "poster": "/assets/img/posters/Webinar.png",
    "posterAlt": "Poster Webinar Gratis Profit Bengkel Bocor di Mana?",
    "startDate": "2025-06-13",
    "endDate": "2025-06-13",
    "timeText": "08.00–12.00 WIB",
    "venue": "Online via Zoom",
    "city": "",
    "mode": "online",
    "price": "Gratis",
    "priceNote": "",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "empowering-eq-for-woman",
    "title": "Empowering EQ for Woman",
    "status": "ditutup",
    "summary": "Program pengembangan kecerdasan emosional selama 2 hari untuk membantu perempuan mengelola stres, membangun komunikasi asertif, dan memperkuat ketangguhan diri di lingkungan kerja.",
    "description": [
      "Pelatihan ini dirancang untuk membekali peserta perempuan dengan kemampuan mengelola emosi secara sehat di tengah tekanan pekerjaan dan tuntutan peran ganda.",
      "Kompetensi yang dikembangkan meliputi kesadaran diri (self-awareness), regulasi emosi di bawah tekanan, komunikasi asertif dan empatik, serta ketangguhan mental (resilience).",
      "Materi pembelajaran mencakup pengenalan kekuatan personal, pengelolaan emosi saat menghadapi perubahan, serta penerapan kecerdasan emosional dalam pengambilan keputusan dan pengembangan karier."
    ],
    "category": "Self Development & EQ",
    "poster": "/assets/img/posters/EQ%20WOMAN.png",
    "posterAlt": "Poster Empowering EQ for Woman",
    "startDate": "2026-04-21",
    "endDate": "2026-04-22",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "training-for-trainers-tot-kkni-level-4",
    "title": "Training for Trainers (TOT): KKNI Level 4",
    "status": "ditutup",
    "summary": "Program pelatihan dan sertifikasi BNSP selama 3 hari untuk mempersiapkan trainer, instruktur, dan praktisi HRD agar kompeten merancang serta memfasilitasi pelatihan berstandar nasional.",
    "description": [
      "Program ini bertujuan membekali calon maupun praktisi trainer dengan metodologi pelatihan terstruktur sesuai standar KKNI dan SKKNI Level 4 serta mempersiapkan peserta menghadapi uji kompetensi BNSP.",
      "Peserta akan mengembangkan kompetensi dalam menerapkan prinsip pembelajaran orang dewasa (andragogy), melakukan analisis kebutuhan pelatihan (TNA), menyusun modul, serta teknik presentasi dan evaluasi.",
      "Kegiatan berlangsung selama tiga hari yang terdiri dari dua hari pembekalan materi fundamental trainer dan satu hari pelaksanaan uji kompetensi sertifikasi oleh asesor BNSP."
    ],
    "category": "Training of Trainers (TOT)",
    "poster": "/assets/img/posters/TOT%20LV%204.png",
    "posterAlt": "Poster Training for Trainers (TOT): KKNI Level 4",
    "startDate": "2026-04-22",
    "endDate": "2026-04-24",
    "timeText": "",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 7.500.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "becoming-an-effective-leader-for-supervisor-jakarta",
    "title": "Becoming an Effective Leader for Supervisor (Jakarta)",
    "status": "ditutup",
    "summary": "Pelatihan kepemimpinan 2 hari di Jakarta yang membekali supervisor dengan keterampilan komunikasi efektif, delegasi tim, serta pengambilan keputusan operasional.",
    "description": [
      "Pelatihan ini bertujuan memperkuat peran supervisor sebagai pemimpin tim di tingkat operasional agar mampu mengarahkan anggota tim dalam mencapai target kinerja.",
      "Kompetensi yang dikembangkan meliputi pola pikir kepemimpinan yang bertanggung jawab, pemberian arahan dan umpan balik konstruktif, manajemen delegasi, serta penyelesaian masalah harian.",
      "Materi pembelajaran disusun untuk melatih peserta mengelola prioritas kerja, membina anggota tim, dan mengambil keputusan dasar secara tepat di lingkungan kerja operasional."
    ],
    "category": "Leadership",
    "poster": "/assets/img/posters/Jakarta%20SPV%20Leadership.png",
    "posterAlt": "Poster Becoming an Effective Leader for Supervisor Jakarta",
    "startDate": "2026-05-07",
    "endDate": "2026-05-08",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Jakarta",
    "mode": "offline",
    "price": "Rp 4.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "becoming-an-effective-leader-for-manager-bandung",
    "title": "Becoming an Effective Leader for Manager (Bandung)",
    "status": "ditutup",
    "summary": "Program kepemimpinan strategis 3 hari di Bandung bagi manajer untuk meningkatkan kolaborasi tim, delegasi tugas, dan pengambilan keputusan manajerial.",
    "description": [
      "Pelatihan ini bertujuan membekali manajer dan calon manajer dengan pemahaman strategis dalam memimpin unit kerja serta membangun kinerja tim yang solid.",
      "Peserta akan mengasah kompetensi kepemimpinan strategis, komunikasi dan umpan balik efektif, pendelegasian tugas untuk meningkatkan keterlibatan tim, serta pemecahan masalah operasional.",
      "Pembelajaran difokuskan pada pengelolaan prioritas kerja, pembangunan kepercayaan dan kolaborasi tim, serta pengambilan keputusan manajerial yang bertanggung jawab."
    ],
    "category": "Leadership",
    "poster": "/assets/img/posters/Bandung%20M%20Leadership.png",
    "posterAlt": "Poster Becoming an Effective Leader for Manager Bandung",
    "startDate": "2026-06-03",
    "endDate": "2026-06-05",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 5.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "sales-skills-to-achieve-target",
    "title": "Sales: Skills to Achieve Target",
    "status": "ditutup",
    "summary": "Pelatihan penjualan 2 hari yang dirancang untuk mengasah pola pikir berorientasi pelanggan, komunikasi persuasif, analisis kebutuhan, dan teknik closing efektif.",
    "description": [
      "Program ini bertujuan membantu tenaga penjual dan pemilik bisnis meningkatkan efektivitas penjualan guna mencapai target secara konsisten.",
      "Kompetensi yang dikembangkan mencakup pembentukan sales mindset yang berfokus pada solusi pelanggan, penggalian kebutuhan (needs analysis), penyampaian value proposition, serta penanganan keberatan (objection handling).",
      "Materi pelatihan membahas teknik membangun kredibilitas sejak awal presentasi, penyusunan storytelling penjualan yang persuasif, hingga strategi menutup penjualan secara profesional."
    ],
    "category": "Sales & Marketing",
    "poster": "/assets/img/posters/Sales.png",
    "posterAlt": "Poster Sales: Skills to Achieve Target",
    "startDate": "2026-06-18",
    "endDate": "2026-06-19",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "parts-basic-training",
    "title": "Parts Basic Training",
    "status": "ditutup",
    "summary": "Pelatihan manajemen suku cadang selama 3 hari di Purwokerto untuk staf bengkel, gudang, dan teknisi agar mampu mengelola inventori spare parts secara terukur.",
    "description": [
      "Pelatihan ini bertujuan memberikan pemahaman komprehensif mengenai alur kerja dan tata kelola suku cadang (spare parts) di lingkungan bengkel otomotif.",
      "Peserta akan mengembangkan kompetensi dalam mengidentifikasi, mengklasifikasikan, menyimpan, mengendalikan inventori, serta melakukan pemesanan suku cadang sesuai prosedur.",
      "Materi pembelajaran mencakup peran staf parts, penerapan dasar aktivitas Kaizen (Muda, Mura, Muri), perbedaan suku cadang genuine dan non-genuine fast moving, sistem penomoran spare parts, serta manajemen inventori."
    ],
    "category": "Otomotif & Bengkel",
    "poster": "/assets/img/posters/Parts%20Basic%20Training.png",
    "posterAlt": "Poster Parts Basic Training",
    "startDate": "2026-06-29",
    "endDate": "2026-07-01",
    "timeText": "08.00–17.00 WIB",
    "venue": "SMK Aryasatya Teknologi Patikraja (Jl. Raya Rawalo - Purwokerto, Kec. Patikraja, Kab. Banyumas, Prov. Jawa Tengah)",
    "city": "Purwokerto",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang (tanpa penginapan) | Rp 3.800.000 / orang (termasuk penginapan)",
    "priceNote": "Sudah termasuk modul training, training kit, sertifikat, dan coffee break.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "problem-solving-and-decision-making",
    "title": "Problem Solving & Decision Making: Competent & Creative Thinking",
    "status": "ditutup",
    "summary": "Program pelatihan 2 hari untuk membekali pemimpin tim dengan metode analisis akar masalah (root cause analysis) dan pengambilan keputusan bisnis berbasis data.",
    "description": [
      "Pelatihan ini bertujuan meningkatkan kemampuan manajerial dalam mengidentifikasi permasalahan nyata di tempat kerja serta merumuskan solusi yang sistematis dan kreatif.",
      "Peserta akan mengembangkan kompetensi berpikir terstruktur, melakukan analisis akar penyebab masalah, mengambil keputusan secara logis berbasis data, serta menyusun rencana tindakan dengan mempertimbangkan risiko.",
      "Materi pembelajaran mencakup tahapan identifikasi masalah, teknik root cause analysis, pemilihan solusi bisnis, penyampaian solusi kepada pemangku kepentingan, hingga penyusunan rencana implementasi."
    ],
    "category": "Management & Problem Solving",
    "poster": "/assets/img/posters/Problem%20Solving%20%26%20Decision%20making.png",
    "posterAlt": "Poster Problem Solving & Decision Making: Competent & Creative Thinking",
    "startDate": "2026-07-16",
    "endDate": "2026-07-17",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "lean-mindset-kerja-cerdas-efisien",
    "title": "Lean Mindset: Kerja Cerdas Efisien, Eliminate Waste, Fokus Perbaikan Berkelanjutan",
    "status": "ditutup",
    "summary": "Pelatihan 2 hari untuk membangun budaya kerja efisien melalui penerapan prinsip Lean Management, identifikasi pemborosan (waste), dan perbaikan proses berkelanjutan.",
    "description": [
      "Program ini bertujuan membekali peserta dengan pendekatan Lean Management untuk meningkatkan efektivitas dan produktivitas alur kerja di perusahaan.",
      "Kompetensi yang dikembangkan meliputi pemetaan aliran nilai (value stream mapping), identifikasi waste atau penghambat produktivitas, analisis akar masalah, serta penerapan manajemen kinerja berbasis KPI.",
      "Aktivitas pembelajaran selama dua hari mencakup pemahaman prinsip dasar Lean Thinking, pendekatan PDCA, simulasi virtual genba/management walkthrough, penerapan 5S dan visual management, hingga penyusunan rencana perbaikan."
    ],
    "category": "Operations & Lean Management",
    "poster": "/assets/img/posters/Lean%20management.png",
    "posterAlt": "Poster Lean Mindset: Kerja Cerdas Efisien, Eliminate Waste, Fokus Perbaikan Berkelanjutan",
    "startDate": "2026-07-30",
    "endDate": "2026-07-31",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "tot-metodologi-pelatihan-kkni-level-3-edisi-mahasiswa",
    "title": "TOT | Metodologi Pelatihan KKNI Level 3 (Edisi Mahasiswa)",
    "status": "ditutup",
    "summary": "Program pelatihan dan sertifikasi kompetensi BNSP KKNI Level 3 secara online khusus bagi mahasiswa aktif untuk mempersiapkan karier sebagai trainer atau pendidik profesional.",
    "description": [
      "Program ini bertujuan membekali mahasiswa aktif semester 5–8 maupun mahasiswa yang berminat di bidang HR, L&D, dan pelatihan dengan standar kompetensi trainer profesional yang diakui secara nasional oleh BNSP.",
      "Peserta akan mempelajari 9 unit kompetensi inti, mulai dari identifikasi standar kompetensi, perencanaan penyajian materi, pelaksanaan pelatihan tatap muka, penerapan K3, hingga penilaian kemajuan peserta.",
      "Pembelajaran dilaksanakan secara daring melalui Zoom selama tiga hari yang dilanjutkan dengan sesi asesmen dan sertifikasi kompetensi oleh asesor BNSP pada hari terpisah."
    ],
    "category": "Training of Trainers (TOT)",
    "poster": "/assets/img/posters/MAHASISWA%20KKNI%20LEVEL%203.png",
    "posterAlt": "Poster TOT Metodologi Pelatihan KKNI Level 3 Edisi Mahasiswa",
    "startDate": "2026-08-26",
    "endDate": "2026-08-31",
    "timeText": "19.00–22.00 WIB (Khusus Sabtu 10.00–16.00 WIB)",
    "venue": "Full Online via Zoom",
    "city": "",
    "mode": "online",
    "price": "Rp 1.650.000 / orang",
    "priceNote": "Harga promo dari harga normal Rp 3.000.000. Training 26-28 Agustus 2026, Asesmen + Sertifikasi 31 Agustus 2026. Sudah termasuk materi, asesmen, dan sertifikat pelatihan.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "tot-metodologi-pelatihan-kkni-level-3",
    "title": "TOT | Metodologi Pelatihan KKNI Level 3",
    "status": "ditutup",
    "summary": "Pelatihan dan sertifikasi BNSP KKNI Level 3 secara online bagi trainer, instruktur, fasilitator, dan praktisi HRD untuk menguasai metodologi pelatihan berstandar nasional.",
    "description": [
      "Pelatihan ini dirancang untuk meningkatkan kompetensi para trainer, coach, fasilitator, dan staf Learning & Development agar mampu menyelenggarakan pelatihan sesuai standar nasional BNSP.",
      "Peserta akan menguasai 9 kompetensi utama pelatihan, meliputi perencanaan materi, pelaksanaan pelatihan tatap muka, komunikasi di tempat kerja, pengelolaan bahan dan peralatan, serta evaluasi peserta.",
      "Metode pembelajaran memadukan pemaparan materi, studi kasus, diskusi, microteaching, praktik langsung, serta umpan balik selama 3 hari pelatihan dan 1 hari asesmen sertifikasi BNSP."
    ],
    "category": "Training of Trainers (TOT)",
    "poster": "/assets/img/posters/KKNI%20LEVEL%203.png",
    "posterAlt": "Poster TOT Metodologi Pelatihan KKNI Level 3",
    "startDate": "2026-08-26",
    "endDate": "2026-08-31",
    "timeText": "19.00–22.00 WIB (Khusus Sabtu 10.00–16.00 WIB)",
    "venue": "Full Online via Zoom",
    "city": "",
    "mode": "online",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Harga promo dari harga normal Rp 4.200.000 (diskon 45% sebelum 17 Agustus). Training 26-28 Agustus 2026, Asesmen + Sertifikasi 31 Agustus 2026. Sudah termasuk materi, asesmen, dan sertifikat pelatihan.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "becoming-an-effective-leader-for-supervisor-bandung",
    "title": "Becoming an Effective Leader for Supervisor (Bandung)",
    "status": "ditutup",
    "summary": "Pelatihan kepemimpinan 2 hari di Bandung yang membantu supervisor mengasah kemampuan komunikasi tim, pendelegasian tugas, dan pemecahan masalah operasional.",
    "description": [
      "Pelatihan ini bertujuan mempersiapkan calon maupun supervisor senior agar mampu menjalankan peran kepemimpinan tim secara efektif di level operasional.",
      "Kompetensi yang dikembangkan meliputi pola pikir kepemimpinan yang bertanggung jawab, komunikasi dan umpan balik konstruktif, delegasi tugas untuk meningkatkan keterlibatan anggota tim, serta pengambilan keputusan harian.",
      "Materi pembelajaran berfokus pada pengelolaan tugas, waktu, dan prioritas kerja, serta teknik membina dan menangani permasalahan tim secara tepat."
    ],
    "category": "Leadership",
    "poster": "/assets/img/posters/Bandung%20SPV%20Leadership.png",
    "posterAlt": "Poster Becoming an Effective Leader for Supervisor Bandung",
    "startDate": "2026-09-14",
    "endDate": "2026-09-15",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "training-for-trainers-tot-kkni-level-6",
    "title": "Training for Trainers (TOT): KKNI Level 6",
    "status": "ditutup",
    "summary": "Program pelatihan lanjutan dan sertifikasi BNSP KKNI Level 6 selama 3 hari bagi master trainer, manajer, dan praktisi L&D untuk merancang program pelatihan terintegrasi.",
    "description": [
      "Pelatihan tingkat lanjutan ini bertujuan membekali trainer senior, praktisi HRD/L&D, serta manajer dengan kemampuan merancang dan mengevaluasi program pelatihan terintegrasi sesuai standar KKNI dan SKKNI Level 6.",
      "Kompetensi yang dikembangkan mencakup analisis kesenjangan kompetensi, pengembangan Integrated Training Need Analysis (TNA), penyusunan program pelatihan lanjutan, serta evaluasi melalui coaching, mentoring, FGD, dan simulasi bisnis.",
      "Program berlangsung selama tiga hari di Bandung, terdiri dari dua hari pendalaman materi fundamental trainer lanjutan dan satu hari uji kompetensi bersama asesor BNSP."
    ],
    "category": "Training of Trainers (TOT)",
    "poster": "/assets/img/posters/TOT%20LV%206.png",
    "posterAlt": "Poster Training for Trainers (TOT): KKNI Level 6",
    "startDate": "2026-10-07",
    "endDate": "2026-10-09",
    "timeText": "",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 10.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "business-presentation-class",
    "title": "Business Presentation Class",
    "status": "ditutup",
    "summary": "Pelatihan presentasi bisnis 2 hari dengan model kelas paralel untuk melatih kemampuan menyusun proposal persuasif, menyampaikan data kompleks, dan mengelola sesi tanya jawab.",
    "description": [
      "Pelatihan ini bertujuan meningkatkan keterampilan profesional dalam menyusun dan menyampaikan presentasi bisnis yang jelas, persuasif, dan berdampak di hadapan klien maupun pemangku kepentingan.",
      "Peserta akan mengembangkan kompetensi dalam menyederhanakan informasi kompleks, membangun rasa percaya diri saat berbicara, mempresentasikan profil atau proposal perusahaan secara profesional, serta menangani sesi Q&A secara efektif.",
      "Metode pembelajaran menggunakan model kelas paralel (Parallel Class) yang menggabungkan sesi materi utama (Main Class) dengan sesi ulasan dan pendampingan langsung oleh trainer (Review Class)."
    ],
    "category": "Communication & Presentation",
    "poster": "/assets/img/posters/Business%20Presentation%20Class.png",
    "posterAlt": "Poster Business Presentation Class",
    "startDate": "2026-10-15",
    "endDate": "2026-10-16",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 3.000.000 / orang",
    "priceNote": "Sudah termasuk modul, coffee break, lunch, sertifikat, training & coaching.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "becoming-an-effective-leader-for-manager-jakarta",
    "title": "Becoming an Effective Leader for Manager (Jakarta)",
    "status": "ditutup",
    "summary": "Program kepemimpinan 3 hari di Jakarta bagi manajer untuk memperkuat pengarahan tim, pendelegasian efektif, kolaborasi lintas anggota, dan pengambilan keputusan.",
    "description": [
      "Pelatihan ini bertujuan mengembangkan kapasitas kepemimpinan strategis para manajer agar mampu mengarahkan tim dan unit kerja menuju pencapaian hasil yang optimal.",
      "Kompetensi yang dikembangkan meliputi pembentukan pola pikir kepemimpinan yang berorientasi hasil, komunikasi dan umpan balik konstruktif, delegasi tugas, serta pemecahan masalah operasional.",
      "Materi pembelajaran berfokus pada pengelolaan tugas dan prioritas kerja, pembangunan kepercayaan dan kolaborasi tim, serta penyelesaian masalah tim secara tepat dan bertanggung jawab."
    ],
    "category": "Leadership",
    "poster": "/assets/img/posters/Jakarta%20M%20Leadership.png",
    "posterAlt": "Poster Becoming an Effective Leader for Manager Jakarta",
    "startDate": "2026-11-04",
    "endDate": "2026-11-06",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Jakarta",
    "mode": "offline",
    "price": "Rp 6.000.000 / orang",
    "priceNote": "Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  },
  {
    "slug": "public-speaking-class-youth-public-speaker-program",
    "title": "Public Speaking Class: Youth Public Speaker Program",
    "status": "ditutup",
    "summary": "Program pelatihan public speaking yang dirancang untuk membangun kepercayaan diri, komunikasi asertif, dan pengelolaan rasa gugup bagi remaja dan young adults.",
    "description": [
      "Pelatihan ini bertujuan membekali peserta, khususnya kalangan remaja dan dewasa muda, dengan keterampilan berbicara di depan umum secara percaya diri, terstruktur, dan meyakinkan.",
      "Kompetensi yang dikembangkan meliputi pembentukan pola pikir positif, penerapan komunikasi asertif verbal maupun non-verbal, serta teknik pengendalian emosi dan pernapasan untuk mengatasi kecemasan berbicara.",
      "Materi pembelajaran mencakup empat modul utama, yaitu pembentukan rasa percaya diri, interaksi positif dan komunikasi asertif, pengelolaan stres saat berbicara, serta penyampaian pesan yang efektif."
    ],
    "category": "Communication & Public Speaking",
    "poster": "/assets/img/posters/Public%20Speaking.png",
    "posterAlt": "Poster Public Speaking Class: Youth Public Speaker Program",
    "startDate": "",
    "endDate": "",
    "timeText": "08.00–17.00 WIB",
    "venue": "",
    "city": "Bandung",
    "mode": "offline",
    "price": "Rp 2.000.000 / orang",
    "priceNote": "Jadwal tercantum: Setiap Sabtu di bulan Juli 2026 (tanggal spesifik tidak tercantum). Promo diskon 20% untuk 5 pendaftar pertama. Sudah termasuk coffee break, makan siang, sertifikat, dll.",
    "registrationUrl": "",
    "featured": false,
    "visible": true,
    "hasLandingPage": false
  }

];
