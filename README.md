# Rengga Nur Ardiyansah - Personal Portfolio Website

Portfolio web modern, responsive, dan profesional untuk personal branding sebagai mahasiswa Teknik Informatika sekaligus Beginner Developer.

## 📌 Identitas
- **Nama:** Rengga Nur Ardiyansah
- **Status:** Informatics Student | Beginner Developer
- **Universitas:** Universitas Islam Riau (Semester 7)
- **Asal:** Ponorogo
- **GitHub:** [Rengganurardiyansah092003](https://github.com/Rengganurardiyansah092003)
- **Instagram:** [@mhdrenggaardynsh_](https://instagram.com/mhdrenggaardynsh_)
- **Email:** renggaardy22@gmail.com

---

## 🛠️ Tech Stack & Dependencies
- **HTML5 & CSS3** (Custom variable system with dark theme & glassmorphism)
- **JavaScript (Vanilla)**
- **Bootstrap 5.3.2** (Responsive grid & navbar component)
- **FontAwesome 6.4.2** (Icons)
- **AOS (Animate On Scroll)** (Subtle visual animations)

---

## 🚀 Cara Menjalankan Website Secara Lokal

### Opsi 1: Direct File / Browser
1. Clone / download folder project ini.
2. Buka file `index.html` langsung di browser favorit Anda (Google Chrome, Firefox, Edge, Safari).

### Opsi 2: Live Server (VS Code Extension)
1. Buka folder `rengga-portfolio` di Visual Studio Code.
2. Pastikan ekstensi **Live Server** sudah terpasang.
3. Klik kanan pada file `index.html` dan pilih **Open with Live Server**.

### Opsi 3: Local Web Server (XAMPP / PHP / Node / Python)
- **PHP Built-in Server:**
  ```bash
  php -S localhost:8000
  ```
  Buka `http://localhost:8000` di browser.
- **Node.js (`npx serve`):**
  ```bash
  npx serve .
  ```

---

## 🌐 Cara Deploy Ke Web Hosting Gratis (Netlify / Vercel)

### Deploy ke Netlify (Drag & Drop / GitHub):
1. Buat akun di [Netlify](https://www.netlify.com/).
2. Ke menu **Sites** -> **Add new site**.
3. **Pilihan A (Drag & Drop):** Tarik (drag) seluruh folder `rengga-portfolio` ke area upload Netlify.
4. **Pilihan B (GitHub):** Connect repository GitHub `Rengganurardiyansah092003/portfolio`, pilih branch `main`, lalu Deploy.

### Deploy ke Vercel:
1. Push folder project ini ke repository GitHub Anda.
2. Login ke [Vercel](https://vercel.com/) menggunakan akun GitHub.
3. Klik **Add New...** -> **Project** -> Impor repository `portfolio`.
4. Klik **Deploy** (Vercel akan otomatis mendeteksi HTML/CSS static site).

---

## 📁 Struktur Directory
```text
rengga-portfolio/
│
├── index.html                  # Main entry point website
├── README.md                   # Dokumentasi project & instruksi deploy
│
└── assets/
    ├── css/
    │   └── style.css           # Custom styling & design system
    ├── js/
    │   └── script.js           # Interaktivitas & modal project detail
    └── img/
        ├── profile/            # Folder foto profil (dapat disesuaikan)
        └── projects/           # Folder gambar/thumbnail project
```

---

## 📝 Catatan Pengeditan Untuk Beginner Developer
- **Foto Profil / Project:** Anda bisa menaruh foto terbaru di folder `assets/img/` dan mengganti tag `<svg>` di `index.html` dengan tag `<img>`.
- **Menambah Project Baru:** Cukup salin 1 block `col-md-6 col-lg-4` pada section `#projects` di `index.html` serta tambahkan data pendukungnya pada objek `projectData` di file `assets/js/script.js`.
