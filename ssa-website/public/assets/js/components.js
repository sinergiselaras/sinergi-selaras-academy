/* =====================================================================
   components.js — HEADER, FOOTER, dan tombol WhatsApp melayang
   Header & footer ditulis SEKALI di file ini, lalu tampil di semua halaman.
   Menu diatur di assets/data/site-data.js (bagian "nav").

   Catatan teknis:
   - Script ini dimuat langsung setelah <header> agar tidak ada lompatan layout
     (tinggi header sudah dipesan lewat CSS).
   - Bila JavaScript gagal, HTML tiap halaman punya <noscript> dengan tautan penting.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.SSA_SITE || {};
  var SSA = (window.SSA = window.SSA || {});
  var SPRITE = '/assets/img/icons/sprite.svg';
  var review = !!(S.review && S.review.showPlaceholders);

  document.documentElement.classList.add('js');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, extra) {
    return '<svg class="icon' + (extra ? ' ' + extra : '') + '" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#i-' + name + '"></use></svg>';
  }
  /* Penanda placeholder: hanya tampil bila review.showPlaceholders = true */
  function ph(text) {
    return review ? '<span class="ph">[PLACEHOLDER: ' + esc(text) + ']</span>' : '';
  }
  function isUrl(u) { return /^https?:\/\//i.test(String(u || '')); }

  SSA.esc = esc; SSA.icon = icon; SSA.ph = ph; SSA.review = review; SSA.isUrl = isUrl;

  var path = location.pathname.replace(/index\.html$/, '');
  function isCurrent(href) {
    return href === '/' ? path === '/' : path.indexOf(href) === 0;
  }
  var NAV = S.nav || [];
  var waUrl = 'https://wa.me/' + ((S.whatsapp && S.whatsapp.number) || '');

  function navItems() {
    return NAV.map(function (n) {
      var cur = isCurrent(n.href);
      return '<li><a href="' + esc(n.href) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a></li>';
    }).join('');
  }

  /* ---------------- HEADER ---------------- */
  var header = document.getElementById('site-header');
  if (header) {
    header.innerHTML =
      '<div class="container site-header__inner">' +
        '<a class="brand" href="/"><img src="/assets/img/brand/logo-ssa.png" width="134" height="44" alt="Sinergi Selaras Academy"></a>' +
        '<nav class="main-nav" aria-label="Navigasi utama"><ul>' + navItems() + '</ul></nav>' +
        '<div class="site-header__actions">' +
          '<div class="language-switch" role="group" aria-label="Pilih bahasa" data-language-switch>' +
            '<button type="button" class="language-switch__option is-active" data-language-choice="id" aria-pressed="true">ID</button>' +
            '<button type="button" class="language-switch__option" data-language-choice="en" aria-pressed="false">EN</button>' +
          '</div>' +
          '<a class="btn btn--primary btn--sm header-cta" href="' + waUrl + '" data-wa="umum">' + icon('wa', 'icon--fill') + '<span class="header-cta__text">Hubungi via WhatsApp</span></a>' +
          '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu">' + icon('menu') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="mobile-menu" id="mobile-menu" hidden>' +
        '<nav aria-label="Navigasi seluler"><ul>' + navItems() + '</ul></nav>' +
        '<a class="btn btn--wa btn--block" href="' + waUrl + '" data-wa="umum">' + icon('wa', 'icon--fill') + 'Hubungi via WhatsApp</a>' +
      '</div>';

    var toggle = header.querySelector('.menu-toggle');
    var menu = header.querySelector('#mobile-menu');
    var setMenu = function (open) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      toggle.innerHTML = icon(open ? 'close' : 'menu');
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1240 && !menu.hidden) setMenu(false); });

    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (SSA.upgradeWaLinks) SSA.upgradeWaLinks(header);
  }

  /* ---------------- LANGUAGE SWITCHER (ID / EN) ---------------- */
  function initLanguageSwitcher() {
    if (document.documentElement.dataset.languageReady === 'true') return;
    document.documentElement.dataset.languageReady = 'true';

    var idToEn = {
      'Lewati ke konten utama':'Skip to main content',
      'Buka menu':'Open menu','Tutup menu':'Close menu',
      'Beranda':'Home','Tentang Kami':'About Us','Program Pelatihan':'Training Programs',
      'Kelas Publik':'Public Classes','Webinar':'Webinars','Lihat Kelas':'View Class','Artikel':'Insights','Trainer':'Trainers',
      'Testimoni':'Testimonials','Kontak':'Contact','Hubungi via WhatsApp':'Contact via WhatsApp',
      'Navigasi':'Navigation','Ikuti kami':'Follow Us',
      'Penyedia pelatihan dan pengembangan SDM untuk perusahaan dan profesional.':'A training and human resource development provider for companies and professionals.',
      'Semua hak dilindungi.':'All rights reserved.',
      'Pelatihan & Pengembangan SDM':'Training & Human Resource Development',
      'Pengembangan SDM yang Dirancang Sesuai Kebutuhan Anda':'Human Resource Development Designed Around Your Needs',
      'Kami membantu perusahaan dan profesional mengembangkan kompetensi melalui pelatihan tatap muka maupun online, dengan metode yang menekankan diskusi dan praktik.':'We help companies and professionals build their capabilities through in-person and online training that emphasizes discussion and practical application.',
      'Konsultasi Pelatihan Perusahaan':'Corporate Training Consultation',
      'Lihat Kelas Publik':'Explore Public Classes',
      'Tatap muka & online':'In-person & online','In-house & kelas publik':'In-house & public classes','Tersedia LMS':'LMS available',
      'Pilih Sesuai Kebutuhan Anda':'Choose What Fits Your Needs',
      'Untuk Perusahaan':'For Companies',
      'Program in-house yang disusun berdasarkan kebutuhan kompetensi tim Anda, tatap muka atau online.':'In-house programs tailored to your team’s competency needs, delivered in person or online.',
      'Pelajari In-House Training':'Explore In-House Training',
      'Untuk Profesional':'For Professionals',
      'Ikuti kelas publik untuk mengembangkan keterampilan kerja Anda. Lihat jadwal, lalu daftar melalui formulir.':'Join public classes to strengthen your professional skills. Check the schedule and register through the online form.',
      'Bidang Pelatihan':'Training Areas',
      'Program kami mencakup kepemimpinan, pengembangan SDM, penjualan, hingga teknis otomotif.':'Our programs cover leadership, people development, sales, and automotive technical skills.',
      'Pengembangan SDM':'People Development',
      'Komunikasi, presentasi, kerja sama tim, manajemen waktu, dan pengembangan trainer.':'Communication, presentation, teamwork, time management, and trainer development.',
      'Pelatihan penjualan, pemasaran, dan layanan pelanggan.':'Sales, marketing, and customer service training.',
      'Pelatihan teknis untuk bengkel dan industri otomotif, antara lain Training Overhaul atau Turun Mesin, Sparepart Management Otomotif, dan Annual Bengkel Plan 2026 Bangkok.':'Technical training for workshops and the automotive industry, including Overhaul Training, Automotive Spare Parts Management, and Annual Workshop Plan 2026 Bangkok.',
      'Pembelajaran online melalui Learning Management System.':'Online learning through a Learning Management System.',
      'Program Kustom':'Customized Programs',
      'Materi dan durasi dapat disesuaikan dengan kebutuhan perusahaan.':'Content and duration can be tailored to your company’s needs.',
      'Lihat Semua Program':'View All Programs',
      'Simak penjelasan Muhammad Ashar tentang cara kami melatih SDM.':'Watch Muhammad Ashar explain our approach to people development.',
      'Cara Kami Mengembangkan SDM':'Our People Development Approach',
      'Setiap program berawal dari diskusi kebutuhan dan ditutup dengan evaluasi hasil kelas.':'Every program starts with a needs discussion and concludes with an evaluation of the training outcomes.',
      'Diskusi Bisnis':'Business Discussion','Identifikasi Kompetensi':'Competency Identification',
      'Perancangan Program Pengembangan':'Program Design','Pelaksanaan di Kelas (offline atau online)':'Training Delivery (in person or online)',
      'Pelaksanaan di Kelas':'Training Delivery','Penugasan atau Proyek':'Assignments or Projects','Evaluasi Hasil Kelas':'Training Evaluation',
      'Cara Belajar di Kelas Kami':'How We Learn',
      'Pelatihan kami menekankan keterlibatan peserta.':'Our training emphasizes active participant engagement.',
      'Partisipatif':'Participative','Peserta terlibat aktif dalam diskusi, latihan, dan proses pembelajaran.':'Participants actively engage in discussions, exercises, and the learning process.',
      'Praktik':'Practical Application','Peserta tidak hanya memahami konsep, tetapi juga menerapkannya melalui simulasi dan latihan.':'Participants do more than understand concepts. They apply them through simulations and practical exercises.',
      'Keluar dari Zona Nyaman':'Step Outside Your Comfort Zone',
      'Peserta didorong untuk mencoba pendekatan baru dan mengembangkan kemampuan di luar kebiasaan.':'Participants are encouraged to try new approaches and develop capabilities beyond their usual routines.',
      'Ukur Kompetensi Teknisi Bengkel Anda':'Assess Your Workshop Technicians’ Competencies',
      'Assessment ini membantu memetakan kompetensi teknisi dari aspek teknis dan profesional. Isi penilaian berdasarkan kemampuan dan kondisi aktual.':'This assessment helps map technicians’ technical and professional competencies. Complete it based on their actual skills and performance.',
      'Formulir online':'Online form',
      'Jawaban dikirim langsung ke sistem assessment Sinergi Selaras Academy.':'Responses are sent directly to the Sinergi Selaras Academy assessment system.',
      'Lihat kelas yang tersedia dan daftar melalui formulir online.':'Explore available classes and register through the online form.',
      'Jadwal Kelas':'Class Schedule','Seluruh kelas yang tercantum saat ini berstatus Pendaftaran Ditutup.':'Registration is currently closed for all listed classes.','Informasi Pendaftaran':'Registration Information','Pendaftaran Dibuka':'Registration Open','Pendaftaran ditutup':'Registration Closed','Daftar':'Register Now','Detail Kelas':'Class Details','Navigasi seluler':'Mobile navigation','Segera Hadir':'Coming Soon','Pendaftaran Ditutup':'Registration Closed','Anda dapat mendaftar melalui formulir online.':'You can register using the online form.','Kelas akan segera dibuka. Hubungi kami untuk informasi.':'Registration will open soon. Contact us for more information.','Pendaftaran sudah ditutup. Tanyakan jadwal berikutnya.':'Registration has closed. Ask us about the next schedule.','Seluruh kelas yang tercantum saat ini tidak menerima pendaftaran baru.':'Registration is currently closed for all listed classes.','Tanyakan jadwal berikutnya':'Ask About the Next Schedule','Pantau pembaruan':'Stay Updated','Informasi kelas publik berikutnya akan diperbarui melalui website SSA.':'Updates about upcoming public classes will be posted on the SSA website.','Arti status kelas':'Class Status Guide','Dokumentasi Kelas':'Class Documentation','Cuplikan dokumentasi dari kelas pelatihan SSA.':'Highlights from SSA training sessions.','Butuh Pelatihan untuk Tim Anda?':'Need Training for Your Team?','Kami dapat menyusun program in-house sesuai kebutuhan perusahaan.':'We can design an in-house program to meet your company’s needs.','Pilih bahasa':'Choose language','Navigasi utama':'Main navigation','Navigasi footer':'Footer navigation','Jadwal kelas terbaru segera diumumkan':'The latest class schedule will be announced soon',
      'Hubungi kami untuk informasi kelas publik.':'Contact us for information about public classes.',
      'Tanya via WhatsApp':'Ask via WhatsApp','Tanya Jadwal Berikutnya':'Ask About the Next Schedule','Lihat Semua Kelas Publik':'View All Public Classes',
      'Pembelajaran Online dengan LMS':'Online Learning with an LMS',
      'Learning Management System (LMS) membantu perusahaan mengatur materi yang dipelajari karyawan, mengembangkan materi bersama trainer, dan memantau hasil pelatihan.':'A Learning Management System (LMS) helps companies manage employee learning materials, develop content with trainers, and monitor training outcomes.',
      'Kontrol':'Control','Perusahaan mengatur materi yang perlu dipelajari karyawan.':'Companies manage the learning materials employees need to complete.',
      'Keterlibatan':'Engagement','Materi dapat dikembangkan oleh trainer Anda, atau kami bantu menyusunnya.':'Your trainers can develop the materials, or our team can help create them.',
      'Hasil':'Results','Hasil pelatihan dapat dipantau oleh HR atau atasan.':'Training outcomes can be monitored by HR or supervisors.',
      'Komponen pembelajaran di LMS':'LMS Learning Components','Materi slide':'Slide materials','Kuis dan ujian':'Quizzes and exams',
      'Video pembelajaran':'Learning videos','Penugasan':'Assignments','Tanyakan tentang LMS':'Ask About Our LMS',
      'Tentang Sinergi Selaras Academy':'About Sinergi Selaras Academy',
      'Penyedia pelatihan dan pengembangan SDM untuk individu, profesional, dan organisasi di berbagai industri.':'A training and people development provider for individuals, professionals, and organizations across industries.',
      'Lihat Program Pelatihan':'Explore Training Programs','Siapa Kami':'Who We Are',
      'Sinergi Selaras Academy (SSA) adalah penyedia pelatihan dan pengembangan SDM yang berbasis di Bandung. Kami menyediakan solusi pembelajaran bagi individu, profesional, dan organisasi di berbagai industri.':'Sinergi Selaras Academy (SSA) is a Bandung-based training and people development provider. We deliver learning solutions for individuals, professionals, and organizations across industries.',
      'Pelatihan kami dapat dilaksanakan secara tatap muka maupun online, dalam bentuk in-house training untuk perusahaan dan kelas publik untuk peserta individu. Untuk pembelajaran online, tersedia dukungan Learning Management System (LMS).':'Our training is available in person and online, through in-house programs for companies and public classes for individual participants. Online learning is supported by a Learning Management System (LMS).',
      'Sejarah Kami':'Our Story','Sejak 2019':'Since 2019','Sinergi Selaras Academy (SSA) telah hadir sejak tahun 2019 sebagai penyedia jasa pelatihan dan pengembangan sumber daya manusia. SSA membantu individu maupun organisasi meningkatkan kompetensi dan kinerja melalui program pembelajaran yang relevan dengan kebutuhan dunia kerja.':'Sinergi Selaras Academy (SSA) has been providing training and human resource development services since 2019. We help individuals and organizations improve their competencies and performance through learning programs relevant to today’s workplace.','Didukung oleh pengalaman praktis di berbagai industri, SSA menghadirkan program pelatihan yang menggabungkan pemahaman konsep, pengalaman lapangan, dan penerapan langsung dalam pekerjaan.':'Drawing on practical experience across industries, SSA delivers training programs that combine conceptual understanding, field experience, and direct workplace application.','Melalui pendekatan pembelajaran yang terstruktur dan relevan dengan kebutuhan organisasi, SSA berkomitmen membantu perusahaan mengembangkan potensi SDM serta mencapai kinerja yang lebih optimal.':'Through structured learning tailored to organizational needs, SSA is committed to helping companies develop their people and achieve stronger performance.','Siklus perubahan yang kami dorong':'The Change Cycle We Encourage','Sikap':'Attitude','Pengetahuan':'Knowledge','Latihan':'Practice','Kebiasaan baru':'New Habits','Konsultasi Pelatihan Perusahaan':'Corporate Training Consultation','Lihat Semua Program':'View All Programs',
      'Penyedia jasa pelatihan dan pengembangan sumber daya manusia':'Training and human resource development provider',
      'Visi dan Misi':'Vision and Mission','Visi':'Vision',
      'Menjadi mitra terpercaya dalam pengembangan sumber daya manusia yang mampu mendorong peningkatan kompetensi, produktivitas, dan kinerja organisasi.':'To become a trusted people development partner that drives stronger competencies, productivity, and organizational performance.',
      'Misi':'Mission',
      'Menyediakan program pelatihan yang relevan dengan kebutuhan dan tantangan dunia kerja.':'Provide training programs relevant to workplace needs and challenges.',
      'Mengembangkan kompetensi individu melalui pembelajaran yang praktis, terstruktur, dan aplikatif.':'Develop individual competencies through practical, structured, and applicable learning.',
      'Menghadirkan trainer dan praktisi berpengalaman dari berbagai industri.':'Bring in experienced trainers and practitioners from various industries.',
      'Mendukung organisasi dalam meningkatkan produktivitas dan mencapai kinerja terbaik.':'Support organizations in improving productivity and achieving stronger performance.',
      'Membangun hubungan kemitraan jangka panjang melalui layanan pengembangan SDM yang berkualitas.':'Build long-term partnerships through high-quality people development services.',
      'Layanan Kami':'Our Services','Kami menyediakan pelatihan untuk kebutuhan perusahaan maupun individu.':'We provide training solutions for both companies and individuals.',
      'Kelas terbuka bagi profesional yang ingin mengembangkan keterampilan kerja.':'Open classes for professionals looking to strengthen their workplace skills.',
      'Pelajari LMS':'Explore LMS','Cara Kami Bekerja':'How We Work',
      'Enam tahap yang kami jalankan bersama Anda, dari diskusi kebutuhan hingga evaluasi hasil kelas.':'Six steps we take with you, from understanding your needs to evaluating training outcomes.',
      'Memahami kebutuhan bisnis Anda.':'Understand your business needs.','Menentukan kompetensi yang perlu dikembangkan.':'Identify the competencies to be developed.',
      'Menyusun program sesuai hasil diskusi.':'Design a program based on our discussion.',
      'Pelatihan berlangsung secara offline atau online.':'Training is delivered in person or online.',
      'Peserta menerapkan materi melalui tugas atau proyek.':'Participants apply what they learn through assignments or projects.',
      'Hasil kelas dievaluasi.':'Evaluate the training outcomes.','Di dalam kelas':'In the Classroom',
      'Dipandu oleh Muhammad Ashar':'Led by Muhammad Ashar',
      'Perjalanan kariernya mencakup posisi di bidang penjualan, layanan pelanggan, learning center, dan HR, termasuk di Toyota-Astra Motor, Auto2000, dan Kalla Toyota.':'His career includes roles in sales, customer service, learning centers, and HR at organizations including Toyota-Astra Motor, Auto2000, and Kalla Toyota.',
      'Lihat Profil Lengkap':'View Full Profile','Mulai dari Diskusi Kebutuhan Anda':'Start with a Discussion About Your Needs',
      'Hubungi kami untuk membahas program pelatihan yang sesuai.':'Contact us to discuss a training program that fits your needs.',
      'Hubungi via WhatsApp':'Contact via WhatsApp',
      'Hubungi Kami':'Contact Us','Pilih keperluan Anda, lalu hubungi kami melalui WhatsApp.':'Choose what you need and contact us through WhatsApp.',
      'Chat via WhatsApp':'Chat on WhatsApp','Pilih Keperluan Anda':'Choose What You Need',
      'Setiap tombol membuka WhatsApp dengan pesan pembuka yang sesuai.':'Each button opens WhatsApp with a relevant introductory message.',
      'Diskusikan kebutuhan pelatihan tim atau perusahaan Anda.':'Discuss your team’s or company’s training needs.',
      'Informasi Kelas Publik':'Public Class Information','Tanyakan jadwal dan pendaftaran kelas publik.':'Ask about public class schedules and registration.',
      'Online Learning & LMS':'Online Learning & LMS','Tanyakan tentang LMS untuk perusahaan Anda.':'Ask about an LMS for your company.',
      'Pertanyaan Umum':'General Questions','Ada pertanyaan lain? Hubungi kami.':'Have another question? Get in touch.',
      'Informasi Kontak':'Contact Information','Lokasi':'Location',
      'Program kami mencakup soft skills dan hard skills yang dapat dilaksanakan tatap muka maupun online. Materi dan durasi dapat disesuaikan dengan kebutuhan perusahaan.':'Our programs cover both soft and hard skills and can be delivered in person or online. Content and duration can be tailored to your company’s needs.',
      'INTERNATIONAL TRAINING':'INTERNATIONAL TRAINING','Training Beyond Borders':'Training Beyond Borders',
      'Professional training for organizations and teams, delivered across borders. Explore selected programs conducted in Timor-Leste, Malaysia and Thailand.':'Professional training for organizations and teams, delivered across borders. Explore selected programs conducted in Timor-Leste, Malaysia, and Thailand.',
      'SELECTED INTERNATIONAL TRAINING DOCUMENTATION':'SELECTED INTERNATIONAL TRAINING DOCUMENTATION',
      'Contoh program pada tiap bidang berasal dari dokumentasi kelas SSA.':'Program examples in each area are drawn from SSA training documentation.',
      'Program untuk manajer dan supervisor, mencakup kepemimpinan, coaching & counseling, serta pengambilan keputusan.':'Programs for managers and supervisors, covering leadership, coaching and counseling, and decision-making.',
      'Topik':'Topics','Contoh program terdokumentasi':'Documented Program Examples','Dokumentasi':'Documentation',
      'Pengembangan keterampilan kerja dan komunikasi, serta pengembangan trainer.':'Workplace and communication skills development, as well as trainer development.',
      'Pelatihan penjualan, pemasaran, dan layanan pelanggan.':'Sales, marketing, and customer service training.',
      'Pelatihan teknis untuk bengkel dan industri otomotif.':'Technical training for workshops and the automotive industry.',
      'Pelatihan keterampilan teknis dan bisnis.':'Technical and business skills training.',
      'Program terkait BNSP':'BNSP-Related Programs','Pembelajaran online melalui Learning Management System (LMS).':'Online learning through a Learning Management System (LMS).',
      'Dengan LMS':'With an LMS','perusahaan mengatur materi yang perlu dipelajari karyawan.':'companies manage the materials employees need to learn.',
      'materi dapat dikembangkan oleh trainer Anda, atau kami bantu menyusunnya.':'materials can be developed by your trainers, or we can help create them.',
      'Program pelatihan yang disusun berdasarkan kebutuhan kompetensi perusahaan Anda, dilaksanakan tatap muka atau online.':'Training programs tailored to your company’s competency needs, delivered in person or online.',
      'Yang Dapat Disesuaikan':'What Can Be Customized',
      'Program in-house dirancang bersama Anda, bukan paket yang sama untuk semua perusahaan.':'In-house programs are designed with you, not offered as a one-size-fits-all package.',
      'Kompetensi':'Competencies','Topik dan fokus pelatihan mengikuti kompetensi yang perlu dikembangkan di tim Anda.':'Training topics and focus areas follow the competencies your team needs to develop.',
      'Metode':'Delivery Method','Pelatihan dapat berlangsung tatap muka (offline) atau online.':'Training can be delivered in person or online.',
      'Materi dan durasi':'Content and Duration',
      'Dukungan LMS':'LMS Support','Untuk pembelajaran online, tersedia dukungan Learning Management System.':'Learning Management System support is available for online learning.',
      'Alur Kerja Sama':'Our Collaboration Process','Mulai Diskusi via WhatsApp':'Start a Discussion on WhatsApp',
      'Kami memahami kebutuhan bisnis perusahaan Anda.':'We understand your company’s business needs.',
      'Pelatihan dijalankan secara offline atau online.':'Training is delivered in person or online.',
      'Topik yang Dapat Dipilih':'Available Training Areas','Pilih dari bidang pelatihan kami, atau diskusikan kebutuhan lain.':'Choose from our training areas or discuss another need.',
      'Informasi yang Membantu Diskusi':'Information That Helps Us Get Started',
      'Anda tidak perlu menyiapkan semuanya. Kami dapat memulai dari diskusi singkat. Informasi berikut akan membantu kami memahami kebutuhan Anda.':'You do not need to prepare everything. We can start with a brief discussion. The following information can help us understand your needs.',
      'Tujuan atau tantangan yang ingin diatasi':'Goals or challenges to address',
      'Posisi atau jabatan peserta':'Participants’ roles or positions','Kompetensi yang ingin dikembangkan':'Competencies to develop',
      'Perkiraan jumlah peserta':'Estimated number of participants','Metode yang diinginkan: tatap muka atau online':'Preferred method: in person or online',
      'Perkiraan waktu pelaksanaan':'Preferred training timeline','Dokumentasi Program':'Program Documentation',
      'Contoh dokumentasi program yang dirancang untuk kebutuhan perusahaan.':'Examples of programs designed around company needs.',
      'Diskusikan Kebutuhan Pelatihan Anda':'Discuss Your Training Needs',
      'Ceritakan tantangan tim Anda. Kami akan membantu menyusun program yang sesuai.':'Tell us about your team’s challenges. We will help design a suitable program.',
      'Trainer':'Trainers','Peserta dipandu oleh Muhammad Ashar, Founder & Director Sinergi Selaras Academy.':'Participants are guided by Muhammad Ashar, Founder & Director of Sinergi Selaras Academy.',
      'Diskusikan Program Pelatihan':'Discuss a Training Program','Riwayat profesional':'Professional Experience',
      'Penghargaan':'Recognition','Instruktur Pasca Karyawan Terbaik 2021':'Outstanding Post-Employment Instructor 2021',
      'Trainer dari Berbagai Industri':'Trainers Across Industries',
      'Sinergi Selaras Academy didukung oleh jaringan trainer dan praktisi berpengalaman dari berbagai latar belakang industri. Dengan demikian, program pelatihan dapat disesuaikan dengan kebutuhan, karakteristik, dan tantangan masing-masing industri.':'Sinergi Selaras Academy is supported by a network of experienced trainers and practitioners from diverse industries. This allows each training program to reflect the needs, characteristics, and challenges of the industry.',
      'Diskusikan Program Pelatihan Bersama Kami':'Discuss a Training Program With Us',
      'Ceritakan kebutuhan pengembangan SDM Anda. Kami akan membantu menyusun program yang sesuai.':'Tell us about your people development needs. We will help design a suitable program.',
      'Penilaian dan kesan peserta setelah mengikuti pelatihan SSA, berdasarkan formulir After Class Evaluation.':'Participant feedback and impressions after attending SSA training, based on the After Class Evaluation form.',
      'Apa Kata Peserta Kami?':'What Do Our Participants Say?',
      'Penilaian peserta terhadap pertanyaan “Secara Keseluruhan, Training ini…” pada formulir evaluasi setelah kelas.':'Participants’ ratings for the question “Overall, this training…” in the post-class evaluation form.',
      'Hasil evaluasi peserta: Secara Keseluruhan, Training ini...':'Participant Evaluation Results: Overall, This Training...',
      'Kelas':'Class','Responden':'Respondents','Lebih dari Harapan Saya':'Exceeded My Expectations',
      'Sesuai dengan Harapan Saya':'Met My Expectations','Kurang dari Harapan Saya':'Below My Expectations',
      'Persentase dibulatkan. Responden adalah peserta yang mengisi formulir evaluasi pada masing-masing kelas.':'Percentages are rounded. Respondents are participants who completed the evaluation form for each class.',
      'Kesan Peserta':'Participant Feedback','Kutipan dari jawaban peserta setelah mengikuti pelatihan.':'Excerpts from participant responses after training.',
      'Kutipan berasal dari formulir evaluasi peserta; identitas peserta tidak ditampilkan. Perbaikan hanya pada ejaan dan tanda baca.':'Quotes are taken from participant evaluation forms. Participant identities are not shown. Only spelling and punctuation have been edited.',
      'Kami percaya, keberhasilan pelatihan diukur dari dampak nyata yang dirasakan klien.':'We believe training success is measured by the real impact experienced by our clients.',
      'Direktur Sinergi Selaras Academy':'Director of Sinergi Selaras Academy',
      'Rasakan Manfaat Pelatihan untuk Tim Anda':'Bring the Benefits of Training to Your Team',
      'Artikel & Wawasan Pengembangan SDM':'People Development Insights',
      'Ide, panduan, dan pembahasan praktis seputar pengembangan manusia di dunia kerja. Disusun untuk membantu profesional dan organisasi memahami tantangan kerja serta menemukan pendekatan yang lebih tepat.':'Ideas, guides, and practical discussions on people development at work. Created to help professionals and organizations understand workplace challenges and find better approaches.',
      'Topik yang Akan Dibahas':'Topics We Cover',
      'Kami membahas persoalan yang dekat dengan kebutuhan kerja sehari-hari, bukan sekadar teori.':'We explore real workplace challenges, not just theory.',
      'Kepemimpinan, komunikasi tim, delegasi, coaching, dan pengambilan keputusan.':'Leadership, team communication, delegation, coaching, and decision-making.',
      'Pengembangan kompetensi, kebutuhan pelatihan, evaluasi pembelajaran, dan pengelolaan SDM.':'Competency development, training needs, learning evaluation, and people management.',
      'Keterampilan penjualan, komunikasi pelanggan, negosiasi, dan peningkatan kualitas layanan.':'Sales skills, customer communication, negotiation, and service quality improvement.',
      'Pembelajaran teknis, peningkatan proses kerja, dan pengembangan kompetensi operasional.':'Technical learning, process improvement, and operational competency development.',
      'Artikel Terbaru':'Latest Articles',
      'Panduan yang dapat digunakan HR, manajer, dan pemimpin tim untuk mengambil keputusan pengembangan kompetensi.':'Guides for HR professionals, managers, and team leaders making competency development decisions.',
      'PILIH BAHASA ARTIKEL':'CHOOSE ARTICLE LANGUAGE','Temukan wawasan dalam bahasa yang paling nyaman untuk Anda.':'Explore insights in the language you are most comfortable with.',
      'Menampilkan artikel berbahasa Indonesia':'Showing articles in Indonesian'
    };
    var enToId = {};
    Object.keys(idToEn).forEach(function (key) { enToId[idToEn[key]] = key; });
    var current = 'id';
    var buttons = document.querySelectorAll('[data-language-choice]');
    var excluded = 'SCRIPT,STYLE,NOSCRIPT,IFRAME,TEXTAREA,INPUT,SELECT,OPTION,[data-article-list],.testimonial-quote,blockquote,.class-card__title,.class-card__summary,.class-card__meta,.class-card__media';

    function isAllowed(node) {
      var parent = node.parentElement;
      if (!parent || (parent.closest(excluded) && !parent.closest('.closing-quote'))) return false;
      var card = parent.closest('.class-card');
      if (card && !parent.closest('.badge,.class-card__actions')) return false;
      return true;
    }
    function translateTextNode(node, lang) {
      if (!node || node.nodeType !== 3 || !isAllowed(node)) return;
      var raw = node.nodeValue;
      var trimmed = raw.trim();
      if (!trimmed) return;
      var replacement = lang === 'en' ? idToEn[trimmed] : enToId[trimmed];
      if (replacement && replacement !== trimmed) {
        node.nodeValue = raw.replace(trimmed, replacement);
      }
    }
    function translateAttributes(lang) {
      var map = lang === 'en' ? idToEn : enToId;
      var nodes = document.querySelectorAll('[aria-label],[title]');
      nodes.forEach(function (node) {
        ['aria-label','title'].forEach(function (attr) {
          var value = node.getAttribute(attr);
          if (value && map[value]) node.setAttribute(attr, map[value]);
        });
      });
    }
    function applyLanguage(lang) {
      current = lang === 'en' ? 'en' : 'id';
      document.documentElement.lang = current;
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) translateTextNode(node, current);
      translateAttributes(current);
      buttons.forEach(function (button) {
        var active = button.getAttribute('data-language-choice') === current;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      try { localStorage.setItem('ssa-language', current); } catch (e) {}
      document.documentElement.dataset.language = current;
    }
    buttons.forEach(function (button) {
      button.addEventListener('click', function () { applyLanguage(button.getAttribute('data-language-choice')); });
    });
    var saved = 'id';
    try { saved = localStorage.getItem('ssa-language') || 'id'; } catch (e) {}
    applyLanguage(saved);
    var observer = new MutationObserver(function (mutations) {
      if (current !== 'en') return;
      mutations.forEach(function (mutation) {
        if (mutation.type === 'characterData') translateTextNode(mutation.target, current);
        mutation.addedNodes && mutation.addedNodes.forEach(function (added) {
          if (added.nodeType === 3) translateTextNode(added, current);
          else if (added.nodeType === 1) {
            var walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
            var child;
            while ((child = walker.nextNode())) translateTextNode(child, current);
          }
        });
      });
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
    SSA.setLanguage = applyLanguage;
  }

  /* ---------------- FOOTER + WA MELAYANG (setelah DOM siap) ---------------- */
  function buildFooter() {
    var footer = document.getElementById('site-footer');
    var W = S.whatsapp || {};

    if (review) document.body.classList.add('review-mode');

    if (footer) {
      var social = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['facebook', 'Facebook']].map(function (p) {
        var url = S.social && S.social[p[0]];
        if (isUrl(url)) return '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + p[1] + '</a></li>';
        return review ? '<li>' + ph('URL ' + p[1]) + '</li>' : '';
      }).join('');

      var email = S.email
        ? '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></li>'
        : (review ? '<li>' + ph('email') + '</li>' : '');
      var address = '<li>' + (S.address ? esc(S.address) : 'Bandung, Indonesia') + '</li>' +
        (!S.address && review ? '<li>' + ph('alamat lengkap') + '</li>' : '');

      footer.innerHTML =
        '<div class="container footer__grid">' +
          '<div class="footer__brand">' +
            '<a class="footer__logo" href="/"><img src="/assets/img/brand/logo-ssa.png" width="134" height="44" alt="Sinergi Selaras Academy" loading="lazy"></a>' +
            '<p class="footer__tagline">' + esc(S.tagline || '') + '</p>' +
            '<p class="footer__about">Penyedia pelatihan dan pengembangan SDM untuk perusahaan dan profesional.</p>' +
          '</div>' +
          '<nav class="footer__col" aria-label="Navigasi footer"><h2 class="footer__title">Navigasi</h2><ul>' + navItems() + '</ul></nav>' +
          '<div class="footer__col"><h2 class="footer__title">Kontak</h2><ul>' +
            '<li><a href="' + waUrl + '" data-wa="umum">WhatsApp ' + esc(W.display || '') + '</a></li>' + email + address +
          '</ul></div>' +
          (social ? '<div class="footer__col"><h2 class="footer__title">Ikuti kami</h2><ul>' + social + '</ul></div>' : '') +
        '</div>' +
        '<div class="container footer__bottom"><p>&copy; ' + new Date().getFullYear() + ' Sinergi Selaras Academy. Semua hak dilindungi.</p></div>';
    }

    var float = document.createElement('a');
    float.className = 'wa-float';
    float.href = waUrl;
    float.setAttribute('data-wa', 'umum');
    float.setAttribute('aria-label', 'Chat WhatsApp Sinergi Selaras Academy');
    float.innerHTML = icon('wa', 'icon--fill');
    document.body.appendChild(float);

    if (review) {
      var tag = document.createElement('div');
      tag.className = 'review-banner';
      tag.textContent = 'Mode review: bagian bertanda kuning belum resmi';
      document.body.appendChild(tag);
    }

    if (SSA.upgradeWaLinks) SSA.upgradeWaLinks(document);
    initLanguageSwitcher();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildFooter);
  else buildFooter();
})();
