/**
 * Rengga Nur Ardiyansah - Skrip Interaktif Portofolio
 */

document.addEventListener('DOMContentLoaded', () => {
  // Gulir Halus untuk Tautan Navigasi
  const navLinks = document.querySelectorAll('.nav-link, .scroll-to');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
          const navHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Tutup menu navbar seluler jika terbuka
          const navbarToggler = document.querySelector('.navbar-toggler');
          const navbarCollapse = document.querySelector('.navbar-collapse');
          if (navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
          }
        }
      }
    });
  });

  // Penanda Menu Navigasi Aktif saat Menggulir
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    const navHeight = document.querySelector('.navbar').offsetHeight;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - navHeight - 100;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.navbar-nav a[href*=${sectionId}]`);

      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  });

  // Fitur Salin Alamat Surel ke Papan Klip
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'renggaardy22@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = '<i class="fas fa-check me-2"></i>Surel Disalin!';
        copyEmailBtn.classList.add('btn-success');
        copyEmailBtn.classList.remove('btn-outline-custom');

        setTimeout(() => {
          copyEmailBtn.innerHTML = originalText;
          copyEmailBtn.classList.remove('btn-success');
          copyEmailBtn.classList.add('btn-outline-custom');
        }, 2500);
      }).catch(err => {
        console.error('Gagal menyalin surel: ', err);
      });
    });
  }

  // Data Modal Detail Proyek
  const projectData = {
    proj1: {
      title: "Repositori Templat Surat DISKOMINFOTIK Riau",
      type: "Proyek Magang",
      highlight: "Magang / Sistem Administrasi Nyata",
      description: "Situs repositori dokumen yang dikembangkan untuk membantu penyimpanan, pengelolaan, dan akses templat dokumen administrasi perkantoran pada Dinas Komunikasi, Informatika, dan Statistik Provinsi Riau.",
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP Native", "MySQL", "XAMPP"],
      problem: "Pengelolaan dan pencarian berkas templat surat resmi perkantoran secara manual sering memakan waktu dan berisiko kehilangan arsip.",
      solution: "Mengembangkan platform repositori terpusat yang memudahkan pencarian, pengelompokan, dan pengunduhan templat surat resmi dengan hak akses terstruktur.",
      learned: "Pengalaman praktis pengembangan aplikasi web PHP native, manajemen basis data MySQL, pemahaman alur administrasi instansi pemerintahan, serta integrasi antarmuka responsif dengan Bootstrap."
    },
    proj2: {
      title: "Toko Ponsel Samsung",
      type: "Proyek Pengembangan Web",
      highlight: "Pengembangan Antarmuka (Frontend)",
      description: "Situs toko ponsel pintar Samsung yang dikembangkan sebagai proyek pembelajaran pengembangan web dengan menerapkan konsep antarmuka berbasis komponen, pengelolaan state, dan pengolahan data.",
      technologies: ["Vue.js", "Vite", "Pinia", "JSON Server", "Vitest"],
      problem: "Memahami cara aplikasi frontend modern mengelola state global, siklus komponen, serta komunikasi data secara asinkron.",
      solution: "Membangun antarmuka e-dagang modern dengan fitur keranjang belanja, katalog produk interaktif, penyaring kategori, serta pengujian komponen dengan Vitest.",
      learned: "Penerapan Single Page Application (SPA) berbasis Vue 3, pengelolaan state menggunakan Pinia, penyediaan REST API tiruan via JSON Server, dan pengujian unit dengan Vitest."
    },
    proj3: {
      title: "Situs Ucapan Ulang Tahun Interaktif",
      type: "Proyek Web Pribadi",
      highlight: "Proyek Web Kreatif",
      description: "Situs interaktif yang dibuat sebagai proyek pribadi dengan konsep visual menarik serta pengalaman pengguna yang lebih personal.",
      technologies: ["HTML", "CSS", "JavaScript"],
      problem: "Membuat ucapan digital yang menarik, unik, dan berkesan dengan memanfaatkan animasi web modern tanpa bergantung pada kerangka kerja berat.",
      solution: "Merancang tata letak interaktif dengan musik latar, efek animasi balik kartu, dan transisi pesan visual yang memikat.",
      learned: "Eksplorasi mendalam mengenai animasi CSS, manipulasi DOM dengan JavaScript murni, serta prinsip dasar interaksi mikro."
    },
    proj4: {
      title: "Tempat Sampah Pintar",
      type: "Proyek IoT / Arduino",
      highlight: "IoT & Perangkat Keras",
      description: "Purwarupa tempat sampah pintar berbasis Arduino yang dibuat untuk mempelajari konsep Internet of Things (IoT), sensor, dan otomatisasi.",
      technologies: ["Arduino", "C/C++", "Sensor"],
      problem: "Pentingnya menjaga kebersihan tanpa sentuhan langsung guna meminimalkan penyebaran kuman dan bakteri.",
      solution: "Membangun sistem tutup tempat sampah otomatis menggunakan sensor ultrasonik HC-SR04 dan motor Servo berbasis mikrokontroler Arduino.",
      learned: "Pemrograman mikrokontroler dengan C/C++, integrasi sensor jarak, kendali aktuator motor Servo, dan pengelolaan daya komponen IoT."
    },
    proj5: {
      title: "Chatbot AI / NLP",
      type: "Proyek AI / NLP",
      highlight: "Kecerdasan Buatan & Pemrosesan Bahasa Alami",
      description: "Proyek chatbot berbasis Pemrosesan Bahasa Alami (NLP) yang mengeksplorasi konsep RAG, embeddings, dan basis data vektor untuk meningkatkan kemampuan sistem dalam memahami dan mengambil informasi.",
      technologies: ["Python", "NLP", "RAG", "Embeddings", "Pinecone"],
      problem: "Model bahasa umum sering mengalami halusinasi dan tidak memiliki konteks dokumen spesifik secara waktu nyata.",
      solution: "Mengintegrasikan Retrieval-Augmented Generation (RAG) dengan memanfaatkan model text embedding dan basis data vektor Pinecone.",
      learned: "Prinsip dasar Pemrosesan Bahasa Alami (NLP), pembuatan vector embeddings dari dokumen teks, pengindeksan data pada Pinecone Vector Search, serta alur kerja RAG dengan Python."
    }
  };

  const projectModal = document.getElementById('projectModal');
  if (projectModal) {
    projectModal.addEventListener('show.bs.modal', function(event) {
      const button = event.relatedTarget;
      const projectId = button.getAttribute('data-project-id');
      const data = projectData[projectId];

      if (data) {
        document.getElementById('modalProjectTitle').textContent = data.title;
        document.getElementById('modalProjectType').textContent = data.type;
        document.getElementById('modalProjectHighlight').textContent = data.highlight;
        document.getElementById('modalProjectDesc').textContent = data.description;
        document.getElementById('modalProjectProblem').textContent = data.problem;
        document.getElementById('modalProjectSolution').textContent = data.solution;
        document.getElementById('modalProjectLearned').textContent = data.learned;

        // Render Tech Badges
        const techContainer = document.getElementById('modalProjectTech');
        techContainer.innerHTML = '';
        data.technologies.forEach(tech => {
          const badge = document.createElement('span');
          badge.className = 'tech-badge me-1 mb-1 d-inline-block';
          badge.textContent = tech;
          techContainer.appendChild(badge);
        });
      }
    });
  }
});
